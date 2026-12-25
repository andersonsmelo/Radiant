"""Campo de luz e campo de radiação (M32.03). Uso igual ao de cena_inverso.py: blender -b -P cena_coincidencia.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-coincidencia/q'][len(arg):])[:4]
FIM, PAUSAS = 324, [(58, 76), (132, 150), (212, 230), (306, 324)]
D, H, CAB = 5.2, 2.2, .82                # distância do foco à face do receptor; altura do eixo; escala do cabeçote
LX, LZ, DESVIO = 1.25, 1.0, .75          # meia largura e meia altura dos dois campos (iguais); desvio lateral do segundo teste
FX, FZ, CEL = 2.25, 1.625, .25           # meia face do receptor e célula da grade: o desvio vale três células
BOCA, BX, BZ = .76, .16, .13             # saída do colimador e meia seção do feixe ali
LUZ, TIRO1, TIRO2 = (14, 42), (160, 184), (246, 270)      # partida e chegada de cada feixe
APAGA, MEDE1, MEDE2 = (231, 243), (190, 204), (276, 298)
assert LX + DESVIO < FX                  # o campo deslocado ainda cabe no receptor

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (3, 0), True); estudio((3, 0, 1.8))
s.render.resolution_percentage = int(escala)
raiz_cab, janela = cabecote(H / CAB); raiz_cab.scale = [CAB] * 3; raiz_cab.location.z = H   # menor, para o receptor mandar no quadro

def valor(nt, v=0):
    n = nt.nodes.new('ShaderNodeValue'); n.outputs[0].default_value = v; return n.outputs[0]
def conta(nt, op, a, b=0):
    m = nt.nodes.new('ShaderNodeMath'); m.operation = op
    for i, k in enumerate((a, b)):
        if hasattr(k, 'links'): nt.links.new(k, m.inputs[i])
        else: m.inputs[i].default_value = k
    return m.outputs[0]
def degrau(nt, x, a, b):
    n = nt.nodes.new('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'; nt.links.new(x, n.inputs['Value'])
    n.inputs['From Min'].default_value, n.inputs['From Max'].default_value = a, b; return n.outputs[0]

# receptor em pé, de frente para o cabeçote. No referencial dele: x = direita de quem olha da fonte, z = alto, -y = fonte
rec = vazio('receptor', (D, 0, H)); rec.rotation_euler.z = -math.pi / 2
casca, azul = material('receptor casca', cor('#E9EDF7'), .28, 0, .6), material('receptor azul', AZUL, .3, 0, .6)
escuro = material('receptor pe', cor('#2a3042'), .35, 0, .5)
cartao('caixa', 2 * FX + .34, 2 * FZ + .34, .26, (0, .15, 0), casca, .26, rec, .07)
tela = material('tela', cor('#1a2031'), .5)
cartao('face', 2 * FX, 2 * FZ, .06, (0, .03, 0), tela, .14, rec, .015)
cartao('puxador', 1.1, .2, .16, (0, .15, FZ + .24), azul, .09, rec, .03)
cilindro('poste', .13, H - .1, (0, .42, -H / 2 - .05), escuro, 'Z', .02, rec); caixa('garra', (.7, .2, .5), (0, .36, -.9), azul, .06, rec)
cilindro('pe', .85, .16, (0, .42, .08 - H), escuro, 'Z', .06, rec)

# a face mostra os dois campos: âmbar onde há luz, azul onde há radiação; onde há os dois, o azul por cima do âmbar
nt = tela.node_tree; sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(nt.nodes.new('ShaderNodeTexCoord').outputs['Object'], sep.inputs[0])
X, Z = sep.outputs[0], sep.outputs[2]
v_luz, v_rad, v_dx = valor(nt), valor(nt), valor(nt)
def dentro(x0):                          # distância até a borda do campo, positiva do lado de dentro
    return conta(nt, 'MINIMUM', conta(nt, 'SUBTRACT', LX, conta(nt, 'ABSOLUTE', conta(nt, 'SUBTRACT', X, x0))), conta(nt, 'SUBTRACT', LZ, conta(nt, 'ABSOLUTE', Z)))
def grade(e):                            # 1 perto de uma linha da grade
    return conta(nt, 'LESS_THAN', conta(nt, 'PINGPONG', conta(nt, 'ADD', e, 10), CEL / 2), .008)
linha = conta(nt, 'MAXIMUM', grade(X), grade(Z))
def camada(base, c, fator):
    n = nt.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; nt.links.new(fator, n.inputs['Factor'])
    a, b = (k for k in n.inputs if k.type == 'RGBA')
    if hasattr(base, 'links'): nt.links.new(base, a)
    else: a.default_value = base
    b.default_value = c; return next(k for k in n.outputs if k.type == 'RGBA')
dl, dr = dentro(0), dentro(v_dx)
c = camada((0, 0, 0, 1), cor('#3b4666'), conta(nt, 'MULTIPLY', linha, .5))
c = camada(c, cor('#C27A10'), conta(nt, 'MULTIPLY', degrau(nt, dl, 0, .012), v_luz))
c = camada(c, cor('#FFC25A'), conta(nt, 'MULTIPLY', conta(nt, 'MULTIPLY', degrau(nt, dl, 0, .012), v_luz), conta(nt, 'MULTIPLY', linha, .3)))
cheio = conta(nt, 'MULTIPLY', degrau(nt, dr, 0, .012), v_rad)
c = camada(c, cor('#2A5CFF'), conta(nt, 'MULTIPLY', cheio, .88))
c = camada(c, cor('#7FB2FF'), conta(nt, 'MULTIPLY', cheio, conta(nt, 'MULTIPLY', linha, .35)))
c = camada(c, cor('#8FD0FF'), conta(nt, 'MULTIPLY', cheio, conta(nt, 'SUBTRACT', 1, degrau(nt, dr, .05, .062))))
nt.links.new(c, soquete(tela, 'Emission Color')); forca(tela).default_value = 1

# contorno do campo de luz e marcadores brancos: ficam com a luz, nunca com a radiação
amb = material('contorno', AMBAR, .4, 0, 0, AMBAR, 0)
q = [(-LX, -LZ), (LX, -LZ), (LX, LZ), (-LX, LZ)]
contorno = tubo('contorno', [(x, -.02, z) for x, z in q], .035, amb, True, rec)
branco = material('marcador', BRANCO, .35, 0, .3, BRANCO, .55); marcas = []
for x, z in q[::-1]:
    m = vazio('marca'); m.parent = rec; a, b = -math.copysign(1, x), -math.copysign(1, z); marcas.append((m, x, z))
    caixa('braco', (.42, .09, .11), (a * .155, 0, 0), branco, .03, m); caixa('braco', (.11, .09, .42), (0, 0, b * .155), branco, .03, m)
m = vazio('marca centro'); m.parent = rec; marcas.append((m, 0, 0))
caixa('braco', (.44, .09, .1), (0, 0, 0), branco, .03, m); caixa('braco', (.1, .09, .44), (0, 0, 0), branco, .03, m)

# medida: um traço âmbar na borda da luz, um traço ciano na borda da radiação e a cota branca entre os dois
t_luz, t_rad = material('traco luz', AMBAR, .4, 0, 0, AMBAR, .9), material('traco radiacao', cor('#8FD0FF'), .4, 0, 0, cor('#8FD0FF'), .9)
cota_m = material('cota', BRANCO, .4, 0, 0, BRANCO, .9); medidas = []
for lado in (-1, 1):
    a = caixa('traco luz', (.07, .07, .24), (0, 0, .12), t_luz, .02, rec); b = caixa('traco rad', (.07, .05, .46), (0, 0, .23), t_rad, .02, rec)
    for o in (a, b): o.data.transform(Matrix.Translation((0, 0, o.location.z)))
    cota = vazio('cota'); cota.parent = rec; hz = caixa('haste cota', (DESVIO - .3, .05, .06), (0, 0, 0), cota_m, .015, cota)
    for p in (-1, 1):
        bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.11, radius2=0, depth=.19, location=(p * (DESVIO / 2 - .035 - .095), 0, 0), rotation=(0, p * math.pi / 2, 0))
        k = bpy.context.object; k.name = 'ponta'; k.scale.y = .4; k.parent = cota; k.data.materials.append(cota_m)
    medidas.append((lado, a, b, cota))

def feixe(nome, c, dx):
    """Tronco de pirâmide do colimador até o campo no receptor. Devolve frente (x) e ganho animáveis."""
    fim = D - .05
    v = [(x, y0 - dx * t, z) for x, hx, hz, t in ((BOCA, BX, BZ, .04), (fim, LX, LZ, 1)) for y0, z in ((-hx, -hz), (hx, -hz), (hx, hz), (-hx, hz))]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)])
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o); o.location = (0, 0, H)
    m = bpy.data.materials.new(nome); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); me.materials.append(m)
    sp, emi, out = t.nodes.new('ShaderNodeSeparateXYZ'), t.nodes.new('ShaderNodeEmission'), t.nodes.new('ShaderNodeOutputMaterial')
    t.links.new(t.nodes.new('ShaderNodeTexCoord').outputs['Object'], sp.inputs[0]); fr, g = valor(t, BOCA), valor(t)
    corte = degrau(t, conta(t, 'SUBTRACT', fr, sp.outputs[0]), 0, .12); cai = conta(t, 'POWER', conta(t, 'DIVIDE', 2, sp.outputs[0]), 1.6)
    t.links.new(conta(t, 'MULTIPLY', conta(t, 'MULTIPLY', cai, g), corte), emi.inputs[1]); emi.inputs[0].default_value = c; t.links.new(emi.outputs[0], out.inputs['Volume'])
    return o, fr, g
feixes = [(feixe('feixe de luz', AMBAR, 0), LUZ), (feixe('radiacao 1', cor('#2F66FF'), 0), TIRO1), (feixe('radiacao 2', cor('#2F66FF'), DESVIO), TIRO2)]

# a radiação sai como um pulso de fótons; a luz, não
mfot = material('foton', BRANCO, .3, 0, 0, cor('#BFE0FF'), 5); fotons = []
for i in range(5):
    for j in range(4):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=.04); o = bpy.context.object; o.name = 'foton'; o.data.materials.append(mfot); bpy.ops.object.shade_smooth()
        fotons.append((o, (i - 2) / 2.5, (j - 1.5) / 2))
volta = luz_area('retorno', (D - .3, 0, H), (0, 0, H - 1), 2, 0, AMBAR)

cam = camera(s, fstop=2.8)
POSES = [(1, (2.75, 0, 1.7), 36, 11, 16.4), (54, (2.95, 0, 1.75), 42, 11, 15.6), (76, (2.95, 0, 1.75), 42, 11, 15.6), (128, (3.05, 0, 1.78), 45, 11, 15.3), (150, (3.05, 0, 1.78), 45, 11, 15.3),
         (206, (3.05, 0, 1.78), 47, 11, 15.3), (240, (3.05, 0, 1.78), 47, 11, 15.3), (302, (D, 0, 2.02), 55, 8, 12.4), (324, (D, 0, 2.02), 55, 8, 12.4)]

def some_com_filhos(o, some):            # esconder o vazio não esconde os filhos dele
    for k in o.children: k.hide_render = some; chave(k, 'hide_render')

estado = {}
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    tl, t1, t2 = (prog(f, *k) for _, k in feixes)
    apaga, perto = suave(prog(f, *APAGA)), suave(prog(f, 262, 300))
    il = sai(prog(f, LUZ[1] - 1, LUZ[1] + 8)); r1 = sai(prog(f, TIRO1[1] - 1, TIRO1[1] + 8)) * (1 - apaga); r2 = sai(prog(f, TIRO2[1] - 1, TIRO2[1] + 8))
    pulso = sum(math.sin(math.pi * prog(f, b - 2, b + 18)) for b in (TIRO1[1], TIRO2[1]))
    dx = DESVIO if f > APAGA[1] else 0
    for sock, v in ((v_luz, .92 * il), (v_rad, r1 + r2), (v_dx, dx)): anima(sock, v)
    anima(forca(amb), 1.1 * il); contorno.hide_render = il == 0; chave(contorno, 'hide_render')
    # com a radiação no ar, o cone de luz recua para os dois não virarem um borrão só
    recua = max(suave(prog(f, TIRO1[0] - 8, TIRO1[0] + 6)) * (1 - apaga), suave(prog(f, TIRO2[0] - 3, TIRO2[0] + 6)))
    ganhos = (.15 * (1 - .85 * recua) * (1 - .85 * perto), .2 * (1 - apaga) * (1 + pulso), .2 * (1 - .85 * perto) * (1 + pulso))
    for ((o, fr, g), (a, b)), v in zip(feixes, ganhos):
        x = BOCA + (D - BOCA) * suave(prog(f, a, b)); v = v if f > a else 0; o.hide_render = v == 0; chave(o, 'hide_render'); anima(fr, x); anima(g, v)
    estado[f] = [round(k, 4) for k in (il, r1, r2, dx, *ganhos, tl, t1, t2)]
    anima(forca(janela), 7 * sai(prog(f, LUZ[0] - 6, LUZ[0] + 2)))
    for o, u, w in fotons:
        tiro = next((k for k in (TIRO1, TIRO2) if k[0] < f < k[1]), None); o.hide_render = tiro is None; chave(o, 'hide_render')
        if tiro:
            t = suave(prog(f, *tiro)); lx, lz = BX + (LX - BX) * t, BZ + (LZ - BZ) * t
            o.location = (BOCA + (D - .1 - BOCA) * t, -(u * lx + (DESVIO * t if tiro is TIRO2 else 0)), H + w * lz)
        else: o.location = (BOCA, 0, H)
        chave(o, 'location')
    for n, (m, x, z) in enumerate(marcas):
        a = 77 + 7 * n; t = prog(f, a, a + 13); k = suave(t); fora = 1.25 * (1 - k)
        m.location = (x * (1 + .25 * (1 - k)), -.06 - fora, z * (1 + .25 * (1 - k)) + .25 * (1 - k)); e = max(.001, sai(prog(f, a, a + 7)) * (1 + .22 * impacto(f - a - 13, 14)))
        m.scale = [e] * 3; some_com_filhos(m, f <= a); chave(m, 'location', 'scale')
    for lado, a, b, cota in medidas:
        k1, k2, some = salta(prog(f, *MEDE1), 1), salta(prog(f, MEDE2[0], MEDE2[0] + 12), 1), 1 - apaga
        a.location = (lado * LX, -.07, LZ + .1); a.scale = (1, 1, max(.001, k1))
        b.location = (lado * LX + dx, -.055, LZ + .1); b.scale = (1, 1, max(.001, k1 * some + (k2 if f > MEDE2[0] else 0)))
        k = sai(prog(f, MEDE2[0] + 8, MEDE2[1])); cota.location = (lado * LX + dx * k / 2, -.07, LZ + .1 + .13); cota.scale = (max(.001, k), 1, max(.001, k)); some_com_filhos(cota, k == 0)
        for o in (a, b): o.hide_render = o.scale.z < .01; chave(o, 'location', 'scale', 'hide_render')
        chave(cota, 'location', 'scale')
    volta.data.energy = 14 * il * (1 - .6 * max(r1, r2)) + 26 * max(r1, r2) + 40 * pulso; volta.data.keyframe_insert('energy')
    volta.data.color = mistura(AMBAR, cor('#4A7CFF'), max(r1, r2))[:3]; volta.data.keyframe_insert('color')

confere_pausas(s, PAUSAS)                # objetos, luzes e soquetes; os campos e os cones moram em nós de valor, conferidos abaixo
for a, b in PAUSAS: assert all(estado[f] == estado[a] for f in range(a, b + 1)), f'campo ou cone muda na pausa {a}-{b}'
assert estado[PAUSAS[2][0]][3] == 0 and estado[PAUSAS[3][0]][3] == DESVIO      # primeiro teste coincide; segundo, desviado
for lado, a, b, _ in medidas:
    s.frame_set(PAUSAS[2][0]); assert abs(a.location.x - b.location.x) < 1e-6
    s.frame_set(PAUSAS[3][0]); assert abs(b.location.x - a.location.x - DESVIO) < 1e-6
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'coincidencia-de-campo.blend'), compress=True)
renderizar(s, quais, pasta)
