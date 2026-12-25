"""Fluoroscopia pulsada (M26.03). Uso igual ao de cena_inverso.py: blender -b -P cena_pulsada.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-pulsada/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(74, 92), (166, 184), (258, 276), (312, 330)]
CORRE, DUR = [8, 100, 192], 66                 # as três fitas duram o mesmo tempo
LARG = 1 / 12                                  # duração de um pulso, em fração da fita; é a mesma nas duas pulsadas
# cada janela termina em pulso, para a pausa parar com o feixe aceso; 6 pulsos em 2,2 s ficam abaixo de 3 clarões por segundo
PULSOS = [[(0, 1)], [((k + 1) / 6 - LARG, (k + 1) / 6) for k in range(6)], [((k + 1) / 3 - LARG, (k + 1) / 3) for k in range(3)]]
SOLTA = 282                                    # o pedal sobe e o feixe apaga

def tempo(n, f): return prog(f, CORRE[n], CORRE[n] + DUR)
def ligado(f):
    if f >= SOLTA: return False
    n = max((i for i in range(3) if f > CORRE[i]), default=-1)
    if n < 0 or (n < 2 and f > PAUSAS[n][1]): return False
    return any(a + 1e-6 < tempo(n, f) <= b + 1e-6 for a, b in PULSOS[n])
def giro_obj(f): return math.radians(35 + 100 * sum(tempo(n, f) for n in range(3)) + 155 * suave(prog(f, SOLTA, 311)))

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2.4))
s.render.resolution_percentage = int(escala); s.eevee.shadow_ray_count = 3

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)

# arco em C: tubo embaixo, receptor em cima
CX, ZF, ZR, ZC, RC = -1.62, 1.78, 4.32, 3.1, 1.82      # eixo do feixe, foco, face do receptor, centro e meia altura do arco
ABRE = .98                                             # meia largura do feixe no receptor
def arco(d, ponta, q=1.2):                             # cantos bem redondos: um círculo cortaria a quina do receptor
    canto = lambda cz, a0: [(CX - RC + q + (q + d) * math.cos(math.radians(a0 + 3 * i)), cz + (q + d) * math.sin(math.radians(a0 + 3 * i))) for i in range(31)]
    return [(CX + ponta, ZC + RC + d)] + canto(ZC + RC - q, 90) + canto(ZC - RC + q, 180) + [(CX + ponta, ZC - RC - d)]
fita('arco', arco(0, .3), .56, .22, casca); fita('arco faixa', arco(.1, .2), .2, .1, azul)
caixa('garra', (.5, .84, .8), (CX - RC, 0, ZC), grafite, .1); caixa('garra faixa', (.3, .88, .16), (CX - RC, 0, ZC), azul, .04)
cilindro('coluna C', .16, ZC, (CX - RC, .55, ZC / 2), grafite, 'Z', .03); cilindro('base C', .7, .14, (CX - RC + .2, .55, .07), grafite, 'Z', .05)
cilindro('ampola', .43, 1.25, (CX, 0, ZF - .08), casca, 'Y', .09, seg=8)
for lado in (-1, 1):
    cilindro('cinta', .46, .12, (CX, lado * .36, ZF - .08), azul, 'Y', .04); cilindro('tampa', .36, .08, (CX, lado * .65, ZF - .08), azul, 'Y', .035)
    for k in range(6):
        a = math.radians(60 * k + 30); cilindro('parafuso', .035, .03, (CX + .26 * math.cos(a), lado * .695, ZF - .08 + .26 * math.sin(a)), casca, 'Y', .01)
caixa('colimador', (.74, .74, .3), (CX, 0, ZF + .42), casca, .08, seg=8)
janela = material('janela', cor('#0b0d14'), .1, 0, 1, AMBAR, 0); ZJ = ZF + .6
caixa('janela', (.42, .42, .05), (CX, 0, ZJ - .02), janela, .015)
cilindro('pescoco receptor', .3, .4, (CX, 0, ZR + .42), grafite, 'Z', .03)
caixa('receptor', (2.3, 2.1, .3), (CX, 0, ZR + .17), casca, .09, seg=8); caixa('receptor faixa', (2.32, 2.12, .07), (CX, 0, ZR + .17), azul, .02)
entrada = material('entrada', cor('#141a2a'), .3, 0, .4, AMBAR, 0); caixa('entrada', (2, 1.85, .05), (CX, 0, ZR), entrada, .015)

# mesa e objeto de teste: haltere com uma ponta redonda e outra quadrada
ZM = 3.08
caixa('tampo', (2.75, 1.1, .09), (CX + .5, 0, ZM), material('tampo', cor('#7f8fb8'), .35, 0, .5), .04)
caixa('tampo borda', (.2, 1.16, .16), (CX + 1.85, 0, ZM), azul, .05); cilindro('coluna mesa', .13, ZM, (CX + 1.72, .1, ZM / 2), grafite, 'Z', .02); cilindro('base mesa', .5, .14, (CX + 1.72, .1, .07), grafite, 'Z', .05)
ZO = ZM + .32
cilindro('prato', .16, .12, (CX, 0, ZM + .1), azul, 'Z', .03)
obj = vazio('objeto', (CX, 0, ZO)); RO = .38
cilindro('haste objeto', .065, 2 * RO, (0, 0, 0), aco, 'X', .01, obj); cilindro('eixo objeto', .05, .2, (0, 0, -.12), aco, 'Z', .01, obj)
bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=.2, location=(RO, 0, 0)); o = bpy.context.object; o.parent = obj; o.data.materials.append(casca); bpy.ops.object.shade_smooth()
caixa('ponta quadrada', (.32, .32, .32), (-RO, 0, 0), casca, .04, obj)

# feixe: volume emissivo em pirâmide a partir do foco
def meia(z): return ABRE * (z - ZF) / (ZR - ZF)
v = [(sx * meia(z), sy * meia(z), z) for z in (ZJ, ZR - .03) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)])
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.location.x = CX
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); me.materials.append(mf)
N = nt.nodes.new; tc, sep, mr, em, sai_ = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeMapRange'), N('ShaderNodeEmission'), N('ShaderNodeOutputMaterial')
vezes = N('ShaderNodeMath'); vezes.operation = 'MULTIPLY'; vf = vezes.inputs[1]
nt.links.new(tc.outputs['Object'], sep.inputs[0]); nt.links.new(sep.outputs[2], mr.inputs['Value'])
for k, x in {'From Min': ZJ, 'From Max': ZR, 'To Min': .75, 'To Max': .24}.items(): mr.inputs[k].default_value = x
nt.links.new(mr.outputs[0], vezes.inputs[0]); nt.links.new(vezes.outputs[0], em.inputs[1]); em.inputs[0].default_value = AMBAR; nt.links.new(em.outputs[0], sai_.inputs['Volume'])
banho = luz_area('banho', (CX, 0, ZR - .1), (CX, 0, 0), 1.6, 0, AMBAR)

# monitor
MX, MZ = 2.12, 3.62
mon = vazio('monitor', (MX, 0, MZ)); mon.rotation_euler.z = math.radians(-6)
moldura = material('contorno monitor', AZUL, .3, 0, .5, CIANO, 0)
cartao('contorno', 2.98, 2.42, .16, (0, .06, 0), moldura, .26, mon, .05); cartao('carcaca', 2.84, 2.28, .24, (0, 0, 0), casca, .2, mon, .05)
cartao('vidro', 2.6, 2.04, .06, (0, -.12, 0), material('vidro', cor('#0c1226'), .25, 0, .3), .12, mon, .015)
quadro = material('campo', (0, 0, 0, 1), 1, 0, 0, cor('#A9D2FF'), .85); soquete(quadro, 'Specular IOR Level').default_value = 0
sombra = material('sombra', (0, 0, 0, 1), 1, 0, 0, cor('#16264f'), 1); soquete(sombra, 'Specular IOR Level').default_value = 0
LADO = 1.8; E = LADO / 2 / meia(ZO)                   # a tela mostra o mesmo recorte que o feixe tem na altura do objeto
cartao('campo', LADO, LADO, .02, (0, -.16, 0), quadro, .1, mon, .004)
img = vazio('imagem', (0, -.175, 0)); img.parent = mon
cartao('img haste', 2 * RO * E, .13 * E, .008, (0, 0, 0), sombra, .02, img, 0); cartao('img quadrado', .32 * E, .32 * E, .01, (-RO * E, 0, 0), sombra, .04, img, 0)
cilindro('img circulo', .2 * E, .01, (RO * E, 0, 0), sombra, 'Y', 0, img)
cilindro('coluna monitor', .12, MZ - .9, (MX, .3, (MZ - .9) / 2), grafite, 'Z', .02); caixa('suporte monitor', (.5, .3, .5), (MX, .24, MZ - .9), grafite, .06)
cilindro('base monitor', .62, .14, (MX, .3, .07), grafite, 'Z', .05); cilindro('base monitor aro', .5, .08, (MX, .3, .15), azul, 'Z', .03)

# painel das três fitas: o mesmo comprimento é o mesmo tempo
PX, COMP, FAIXA = -.98, 4.4, .47
painel = vazio('painel', (PX, -1.9, .86)); painel.rotation_euler.x = math.radians(-18)
cartao('painel corpo', COMP + .36, 3 * FAIXA + .2, .2, (0, .1, 0), casca, .16, painel, .05); cartao('painel rodape', COMP + .5, .14, .34, (0, .1, -.84), azul, .06, painel, .03)
canal = material('canal', cor('#11151f'), .5); ambar = material('fita ambar', AMBAR, .35, 0, .3, AMBAR, .55)
blocos = []
for n in range(3):
    z = (1 - n) * FAIXA
    cartao('canal', COMP + .1, FAIXA - .09, .04, (0, -.01, z), canal, .07, painel, .01)
    for a, b in PULSOS[n]:
        w = (b - a) * COMP; o = caixa('bloco', (w, .16, FAIXA - .17), (-COMP / 2 + a * COMP, -.08, z), ambar, .035, painel); o.data.transform(Matrix.Translation((w / 2, 0, 0))); blocos.append((o, n, a, b))
marca = material('cursor', BRANCO, .3, 0, 0, BRANCO, 1); cursor = caixa('cursor', (.06, .24, FAIXA - .03), (0, -.1, 0), marca, .02, painel)

# pedal
ped = vazio('pedal', (2.5, -1.5, 0)); ped.rotation_euler.z = math.radians(-12)
caixa('pedal base', (1.3, 1.5, .24), (0, 0, .12), casca, .07, ped)
pisa = vazio('pisa', (0, -.52, .3)); pisa.parent = ped
caixa('pedal placa', (1, 1.15, .13), (0, .56, 0), azul, .05, pisa)
for k in range(4): caixa('pedal friso', (.74, .07, .05), (0, .2 + .24 * k, .075), casca, .02, pisa)
led = material('led pedal', cor('#2a2212'), .3, 0, 0, AMBAR, 0); cartao('led pedal', .8, .09, .04, (0, -.76, .12), led, .04, ped, .01)
caixa('pedal mola', (.6, .1, .3), (0, .45, .3), grafite, .03, ped)

cam = camera(s, fstop=4)
A0, A1 = (0, -.3, 2.2), (.04, -.3, 2.2)
POSES = [(1, A0, 9, 11, 17.8), (74, A0, 4, 11, 17.45), (92, A0, 4, 11, 17.45), (166, A0, 0, 11, 17.45), (184, A0, 0, 11, 17.45),
         (258, A0, -3, 11, 17.45), (276, A0, -3, 11, 17.45), (312, A1, -5, 11, 17.45), (330, A1, -5, 11, 17.45)]

visto, brilho = giro_obj(1), 0
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    liga = ligado(f); brilho = 1 if liga else 0 if f > PAUSAS[2][1] and f >= SOLTA + 3 else brilho * .25
    if brilho < .01: brilho = 0
    obj.rotation_euler.z = giro_obj(f); chave(obj, 'rotation_euler')
    if liga: visto = giro_obj(f)                       # a tela só muda com feixe; sem ele, guarda o último quadro
    img.rotation_euler.y = -visto; chave(img, 'rotation_euler')
    acesa = suave(prog(f, CORRE[0], CORRE[0] + 6)); anima(soquete(quadro, 'Emission Color'), mistura(cor('#0f1630'), cor('#A9D2FF'), acesa)); anima(soquete(sombra, 'Emission Color'), mistura(cor('#0f1630'), cor('#16264f'), acesa))   # sem feixe ainda não há imagem
    anima(vf, brilho); anima(forca(janela), 2.5 * brilho); anima(forca(entrada), 1.2 * brilho); banho.data.energy = 45 * brilho; banho.data.keyframe_insert('energy')
    for o, n, a, b in blocos:
        g = prog(tempo(n, f), a, b); o.hide_render = g == 0; o.scale.x = max(.001, g); chave(o, 'hide_render', 'scale')
    n = sum(f > PAUSAS[i][1] for i in range(2)); pula = suave(prog(f, PAUSAS[n - 1][1], CORRE[n])) if n else 1
    x = tempo(n, f) if pula == 1 else 1 - pula
    cursor.location = (-COMP / 2 + COMP * x, -.1 - .3 * math.sin(math.pi * pula), (2 - n - pula if n else 1) * FAIXA); chave(cursor, 'location')
    solto = suave(prog(f, SOLTA - 5, SOLTA + 5)); pressao = suave(prog(f, 1, 8)) * (1 - solto) - .12 * impacto(f - SOLTA - 5, 14)
    pisa.rotation_euler.x = math.radians(30 - 20 * pressao); chave(pisa, 'rotation_euler'); anima(forca(led), 1.5 * (1 if 6 < f < SOLTA else 0)); anima(forca(marca), 1 - .75 * solto)
    anima(forca(moldura), 1.5 * suave(prog(f, SOLTA + 6, 306)))

confere_pausas(s, PAUSAS)
assert all(ligado(q) for a, b in PAUSAS[:3] for q in range(a, b + 1)) and not any(ligado(q) for q in range(SOLTA, FIM + 1))   # aceso nas três primeiras pausas, apagado na última
acende = [sum(ligado(q) and not ligado(q - 1) for q in range(c, c + DUR + 1)) for c in CORRE]; assert acende == [1, 6, 3], acende
gira = lambda f: (s.frame_set(f), round(math.degrees(obj.rotation_euler.z + img.rotation_euler.y), 1))[1]
assert [gira(a) for a, _ in PAUSAS] == [0, 0, 0, 155], 'a tela tem de guardar o último quadro com feixe'
print('QUADROS COM FEIXE por fita', [sum(ligado(q) for q in range(c + 1, c + DUR + 1)) for c in CORRE])
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'fluoroscopia-pulsada.blend'), compress=True)
renderizar(s, quais, pasta)
