"""Tubo de raios X emitindo (M19.03). Uso igual ao de cena_inverso.py: blender -b -P cena_tubo.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, bmesh, sys, os, math, random
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *
from kit_radiant import _pronto

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-tubo/q'][len(arg):])[:4]
FIM, PAUSAS = 326, [(1, 20), (86, 104), (196, 214), (306, 326)]     # a primeira pausa é o quadro limpo, tudo frio
H, TOMBA = 3.1, math.radians(33)              # altura do eixo; quanto a janela vira do chão para a câmera
W = Vector((0, -math.sin(TOMBA), -math.cos(TOMBA)))   # do eixo para a janela
R0, R1, ALVO = .72, 1.12, math.radians(25)     # pista do ânodo e ângulo do alvo (exagerado: o real vai de 7 a 17 graus)
RF, XD = .94, .42                              # raio do ponto focal; x da face plana do disco
FOCO = Vector((XD + (RF - R0) * math.tan(ALVO), 0, H)) + W * RF
XK = -1.42                                     # filamento
ABRE = math.radians(18)                        # meia abertura do feixe: menor que o ângulo do alvo, então o disco não o corta
RV = 1.6                                       # raio da ampola no trecho largo
ACENDE, NUVEM, LIGA, SOLTA, MAIS = (24, 58), (44, 80), (128, 150), 144, (218, 250)
N1, N2, VOO, ESPERA = 18, 24, 36, .3           # elétrons no passo 3, os que o filamento mais quente acrescenta, quadros por ciclo, parte do ciclo na nuvem
MA1 = .36; MA2 = MA1 * (N1 + N2) / N1          # o ponteiro sobe na proporção dos elétrons
assert ABRE < ALVO and MA2 < .95

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2.4))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4; s.eevee.shadow_ray_count, s.eevee.motion_blur_steps = 3, 3

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)
corpo, tungst = material('corpo do disco', cor('#39425c'), .42, .2, .3), material('tungstenio', cor('#CBD3E6'), .34, .3)

def torno(nome, perfil, mat, pai=None, n=160, fechado=True, chanfro=.02):
    """Sólido de revolução em torno de X; `perfil`: contorno de (x, raio)."""
    k = len(perfil); v = [(x, r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n)) for x, r in perfil for i in range(n)]
    f = [(a * n + i, (a + 1) % k * n + i, (a + 1) % k * n + (i + 1) % n, a * n + (i + 1) % n) for a in range(k if fechado else k - 1) for i in range(n)]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    return _pronto(o, mat, chanfro, 4, pai)

def esfera(nome, r, loc, mat, pai=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=r, location=loc); o = bpy.context.object
    o.name = nome; o.data.materials.append(mat); o.parent = pai; bpy.ops.object.shade_smooth(); return o

# ampola: casca fina que deixa ver o interior, com reflexo das luzes e contorno claro
eixo = vazio('eixo do tubo', (0, 0, H))
vidro = bpy.data.materials.new('vidro'); vidro.use_nodes = True; vidro.surface_render_method = 'BLENDED'; vidro.use_transparency_overlap = True
nt = vidro.node_tree; nt.nodes.clear(); N, L = nt.nodes.new, nt.links.new
tr, gl, em, lw, pw, mu, a1, a2, out = (N('ShaderNode' + t) for t in ('BsdfTransparent', 'BsdfGlossy', 'Emission', 'LayerWeight', 'Math', 'Math', 'AddShader', 'AddShader', 'OutputMaterial'))
tr.inputs[0].default_value = (.93, .95, 1, 1); gl.inputs['Roughness'].default_value = .16
geo, cg = N('ShaderNodeNewGeometry'), N('ShaderNodeMix'); cg.data_type = 'RGBA'; cc = [i for i in cg.inputs if i.type == 'RGBA']; cc[0].default_value, cc[1].default_value = (.2, .23, .3, 1), (0, 0, 0, 1)
L(geo.outputs['Backfacing'], cg.inputs['Factor']); L(next(o for o in cg.outputs if o.type == 'RGBA'), gl.inputs['Color'])   # só a parede da frente brilha: o reflexo da de trás parecia um fio entre o cátodo e o ânodo
em.inputs[0].default_value = CIANO; pw.operation, mu.operation = 'POWER', 'MULTIPLY'; pw.inputs[1].default_value, mu.inputs[1].default_value = 3.2, .55
L(lw.outputs['Facing'], pw.inputs[0]); L(pw.outputs[0], mu.inputs[0]); L(mu.outputs[0], em.inputs[1])
L(tr.outputs[0], a1.inputs[0]); L(gl.outputs[0], a1.inputs[1]); L(a1.outputs[0], a2.inputs[0]); L(em.outputs[0], a2.inputs[1]); L(a2.outputs[0], out.inputs['Surface'])
PV = [(-2.95, .46), (-2.8, .5), (-2.62, .8), (-2.36, 1.24), (-2.05, 1.5), (-1.6, RV), (-1.1, RV), (-.3, RV), (.6, RV), (1.0, 1.53), (1.3, 1.3), (1.52, 1.0), (1.8, .84), (2.3, .8), (2.7, .74), (2.95, .5)]
def alisa(p, m=8):
    q = [p[0]] + p + [p[-1]]; r = []
    for a, b, c, d in zip(q, q[1:], q[2:], q[3:]):
        for i in range(m): t = i / m; r.append(tuple(.5 * (2 * y + (z - x) * t + (2 * x - 5 * y + 4 * z - w) * t * t + (3 * y - x - 3 * z + w) * t ** 3) for x, y, z, w in zip(a, b, c, d)))
    return r + [p[-1]]
ampola = torno('ampola', alisa(PV), vidro, eixo, fechado=False, chanfro=0); ampola.visible_shadow = False
# o vidro não recebe a luz principal, que faria uma bola branca no meio: só uma faixa comprida, própria dele
fora = bpy.data.collections.new('principal exclui'); fora.objects.link(ampola); fora.collection_objects[0].light_linking.link_state = 'EXCLUDE'
bpy.data.objects['principal'].light_linking.receiver_collection = fora
so = bpy.data.collections.new('so o vidro'); so.objects.link(ampola)
faixa = luz_area('faixa do vidro', (-1.5, .6, 11), (-.6, 0, H + 1), 9, 110, cor('#DCE8FF')); faixa.data.shape = 'RECTANGLE'; faixa.data.size_y = .7; faixa.light_linking.receiver_collection = so

# pontas, com o anel que acende quando a alta tensão entra, e as duas colunas
led = material('anel de alta tensao', cor('#16285e'), .3, 0, 0, cor('#4B78FF'), 0)
for x in (-1, 1):
    cilindro('ponta', .56, .42, (x * 3.08, 0, 0), casca, 'X', .1, eixo, 8); cilindro('ponta anel', .585, .12, (x * 3.02, 0, 0), led, 'X', .035, eixo)
    cilindro('coluna', .12, H - .45, (x * 3.12, 0, (H - .45) / 2), grafite, 'Z', .02)
    cilindro('base', .62, .15, (x * 3.12, 0, .075), grafite, 'Z', .05); cilindro('base aro', .5, .1, (x * 3.12, 0, .16), azul, 'Z', .03)

# ânodo: face plana, pista inclinada, haste e rotor; o corpo gira, a pista é lisa
disco = vazio('disco', (0, 0, 0)); disco.parent = eixo; xa = (R1 - R0) * math.tan(ALVO)
torno('prato', [(XD, .16), (XD, R0), (XD + xa, R1 - .015), (XD + xa + .16, R1 - .015), (XD + .5, .8), (XD + .5, .16)], corpo, disco)
torno('pista', [(XD - .015, R0), (XD + xa - .015, R1), (XD + xa + .09, R1), (XD + .06, R0)], tungst, disco)
for i in range(6):
    a = math.radians(60 * i + 30); o = placa('marca', .24, .05, (XD - .005, .46 * math.cos(a), .46 * math.sin(a)), casca if i == 2 else azul, .08, disco, .015); o.rotation_euler.x = a
cilindro('cubo', .2, .14, (XD - .02, 0, 0), aco, 'X', .04, disco)
cilindro('haste', .13, .6, (XD + .7, 0, 0), aco, 'X', .02, disco)
cilindro('rotor', .54, 1.0, (1.95, 0, 0), casca, 'X', .09, disco, 8); cilindro('rotor cinta', .565, .16, (1.72, 0, 0), azul, 'X', .04, disco)
for i in range(8): a = math.pi * i / 4; caixa('ranhura', (.46, .05, .02), (2.15, .535 * math.cos(a), .535 * math.sin(a)), grafite, .008, disco).rotation_euler.x = a + math.pi / 2
cilindro('haste fixa', .15, .7, (2.7, 0, 0), aco, 'X', .02, eixo)

# cátodo: braço que sai da ponta e leva o copo à frente do ponto focal; o fio fica à vista
k = vazio('catodo', (XK, FOCO.y, FOCO.z)); k.rotation_euler.x = -TOMBA
cilindro('corpo catodo', .4, .5, (-.56, 0, 0), casca, 'X', .1, k, 8); cilindro('cinta catodo', .425, .13, (-.56, 0, 0), azul, 'X', .04, k)
cilindro('copo', .47, .2, (-.24, 0, 0), grafite, 'X', .05, k)
for z in (-.36, .36): cilindro('poste', .045, .2, (-.07, 0, z), aco, 'X', .012, k)
fil = material('filamento', cor('#8d7a67'), .4, .3, 0, cor('#FF7A1E'), 0)
tubo('mola', [(.03 + .13 * math.cos(2 * math.pi * 5 * t), .13 * math.sin(2 * math.pi * 5 * t), -.36 + .72 * t) for t in [i / 200 for i in range(201)]], .04, fil, pai=k)
tubo('braco', alisa([(-2.95, 0, 0), (-2.65, 0, 0), (-2.46, W.y * .2, W.z * .2), (-2.36, W.y * .66, W.z * .66), (-2.2, W.y * RF, W.z * RF), (-2.0, W.y * RF, W.z * RF)]), .1, aco, pai=eixo)
luz_fil = luz_area('luz filamento', (XK + .3, FOCO.y - .35, FOCO.z), (XK - .3, FOCO.y, FOCO.z), .3, 0, cor('#FFB060')); luz_fil.data.specular_factor = 0

# janela: colar no vidro, embaixo do ponto focal
jan = vazio('janela', Vector((FOCO.x, 0, H)) + W * (RV + .06)); jan.rotation_euler = W.to_track_quat('X', 'Y').to_euler()
torno('colar', [(-.14, .4), (-.14, .56), (.12, .56), (.12, .4)], azul, jan, 96, chanfro=.04)
torno('labio', [(.1, .39), (.1, .5), (.17, .5), (.17, .39)], casca, jan, 96, chanfro=.025)
torno('forro', [(-.15, .37), (-.15, .41), (.16, .41), (.16, .37)], grafite, jan, 96, chanfro=.01)   # por dentro é escuro: o azul tingia o feixe de rosa

# ponto focal e feixe
ponto = material('ponto focal', cor('#B4BED6'), .35, 0, 0, cor('#FFD9A0'), 0)
pf = esfera('ponto focal', .12, FOCO, ponto); nf = Vector((-math.cos(ALVO), 0, 0)) + W * math.sin(ALVO)
pf.rotation_euler = nf.to_track_quat('Z', 'Y').to_euler(); pf.scale = (1, 1, .22)
luz_foco = luz_area('luz do foco', FOCO + nf * .5, FOCO, .25, 0, cor('#FFB35A')); luz_foco.data.specular_factor = 0
lado = Vector((1, 0, 0)); frente = W.cross(lado); v, n = [], 72
for i in range(n):
    a = 2 * math.pi * i / n; d = (W + math.tan(ABRE) * (lado * math.cos(a) + frente * math.sin(a))); v += [d * .1, d * ((.015 - FOCO.z) / d.z)]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [tuple(range(0, 2 * n, 2)), tuple(range(1, 2 * n, 2))] + [(2 * i, 2 * i + 1, (2 * i + 3) % (2 * n), (2 * i + 2) % (2 * n)) for i in range(n)])
b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.location = FOCO
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); me.materials.append(mf); N, L = nt.nodes.new, nt.links.new
tc, dist, ini, cai, m1, m2, em, out = (N('ShaderNode' + t) for t in ('TexCoord', 'VectorMath', 'MapRange', 'Math', 'Math', 'Math', 'Emission', 'OutputMaterial'))
dist.operation = 'LENGTH'; m1.operation = m2.operation = 'MULTIPLY'; L(tc.outputs['Object'], dist.inputs[0]); L(dist.outputs['Value'], ini.inputs['Value']); L(dist.outputs['Value'], cai.inputs[0]); cai.operation, cai.inputs[1].default_value = 'POWER', -1.7   # o feixe abre e enfraquece
for no, vs in ((ini, (0, .01, 1, 0)),):
    for nome, val in zip(('From Min', 'From Max', 'To Min', 'To Max'), vs): no.inputs[nome].default_value = val
L(ini.outputs[0], m1.inputs[0]); L(cai.outputs[0], m1.inputs[1]); L(m1.outputs[0], m2.inputs[0]); L(m2.outputs[0], em.inputs[1]); em.inputs[0].default_value = AMBAR; L(em.outputs[0], out.inputs['Volume'])
BRILHO = m2.inputs[1]
luz_piso = luz_area('luz do piso', FOCO + W * 1.2, FOCO + W * 3, .5, 0, AMBAR); luz_piso.data.spread = math.radians(70); luz_piso.data.specular_factor = .3

# mostradores: kV (o que acelera) e mA (os elétrons que cruzam)
def mostrador(rotulo, loc, c):
    r = vazio('mostrador ' + rotulo, loc); arco = [(.5 * math.cos(math.radians(210 - 240 * i / 60)), -.13, .5 * math.sin(math.radians(210 - 240 * i / 60)) + .06) for i in range(61)]
    cilindro('aro', .78, .2, (0, 0, 0), casca, 'Y', .07, r, 6); cilindro('face', .68, .1, (0, -.07, 0), material('face ' + rotulo, cor('#0c1226'), .4), 'Y', .02, r)
    tubo('escala', arco, .045, material('escala ' + rotulo, cor('#39415a'), .5), pai=r); aceso = tubo('escala acesa', [(x, y - .02, z) for x, y, z in arco], .062, material('aceso ' + rotulo, c, .4, 0, 0, c, 1.1), pai=r)
    branco = material('claro ' + rotulo, BRANCO, .4, 0, 0, BRANCO, .7); eix = vazio('ponteiro ' + rotulo, (0, -.17, .06)); eix.parent = r
    caixa('ponteiro', (.4, .03, .055), (.2, 0, 0), branco, .012, eix); cilindro('pino', .075, .06, (0, 0, 0), branco, 'Y', .015, eix)
    texto(rotulo, .3, branco, (0, -.14, -.4), r, .012).rotation_euler.x = math.pi / 2
    cilindro('pe', .1, .3, (0, .02, -.86), grafite, 'Z', .02, r); cilindro('pe base', .42, .12, (0, .02, -1.0), azul, 'Z', .04, r)
    return r, eix, aceso
KV, MA = mostrador('kV', (-1.75, -1.75, 1.06), cor('#4B78FF')), mostrador('mA', (2.35, -1.75, 1.06), cor('#4FD8F2'))

# elétrons: saem do fio, esperam em nuvem e são puxados até o ponto focal; o ciclo os repõe na nuvem
ciano = material('eletron', cor('#0a3a48'), .3, 0, 0, cor('#4FD8F2'), 1.5); rnd = random.Random(7); eletrons = []
while len(eletrons) < N1 + N2:                 # posições na nuvem, sem encostar uma na outra
    p = Vector((rnd.uniform(.28, .98), rnd.uniform(-.3, .3), rnd.uniform(-.42, .42)))
    if min(((p - q).length for _, q, _ in eletrons), default=1) > (.2 if len(eletrons) < N1 else .13): eletrons.append((esfera(f'eletron {len(eletrons)}', .066, (0, 0, 0), ciano), p, rnd.uniform(0, 6.28)))
GK = Matrix.Rotation(-TOMBA, 3, 'X'); BK = Vector((XK, FOCO.y, FOCO.z)); CHEGA = FOCO + nf * .06

def ritmo(f):                                  # 1 = velocidade normal; 0 nas pausas
    v = 1
    for a, b in PAUSAS: v *= max(1 - suave(prog(f, a - 14, a)), suave(prog(f, b, b + 10)))
    return v
tempo, fluxo, giro = [0], [0], [0]
for f in range(1, FIM + 1):
    q = ritmo(f); tempo.append(tempo[-1] + q); fluxo.append(fluxo[-1] + (q / VOO if f > SOLTA else 0)); giro.append(giro[-1] + 8 * q * suave(prog(f, 108, 134)))
BATE = next(f for f, c in enumerate(fluxo) if c >= 1 - ESPERA)
EXTRA = fluxo[MAIS[0] + 14]

cam = camera(s, fstop=4)
PERTO, CHEIO = ((-.08, 0, 2.38), 22, 9, 16.6), ((-.05, 0, 2.12), 19, 10, 17.3)
POSES = [(1, *PERTO), (20, *PERTO), (80, (-.1, 0, 2.42), 20, 9, 16.2), (104, (-.1, 0, 2.42), 20, 9, 16.2), (130, *CHEIO), (214, *CHEIO), (290, (-.03, 0, 2.12), 17, 10, 17.2), (FIM, (-.03, 0, 2.12), 17, 10, 17.2)]

def leitura(f): return MA1 * suave(prog(f, BATE - 3, BATE + 24)) + (MA2 - MA1) * suave(prog(f, MAIS[0] + 24, MAIS[1] + 34))
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    disco.rotation_euler.x = math.radians(giro[f]); chave(disco, 'rotation_euler')
    q1, q2 = suave(prog(f, *ACENDE)), suave(prog(f, *MAIS))
    anima(forca(fil), 1.25 * q1 + 2.6 * q2); anima(soquete(fil, 'Emission Color'), mistura(cor('#FF7A1E'), cor('#FFC766'), q2)); luz_fil.data.energy = 7 * q1 + 14 * q2; luz_fil.data.keyframe_insert('energy')
    for i, (o, p, fase) in enumerate(eletrons):
        extra = i >= N1; j, n = (i - N1, N2) if extra else (i, N1)
        a = (MAIS[0] + 8 + 20 * j / n) if extra else (NUVEM[0] + (NUVEM[1] - NUVEM[0] - 12) * j / n)
        nasce = suave(prog(f, a, a + 12)); t = fluxo[f] - (EXTRA if extra else 0) - ((j * 7) % n) / n; v, e = 0, nasce
        w = tempo[f] / 9; de = BK + GK @ (p * (.25 + .75 * nasce) + .03 * Vector((math.sin(w + fase), math.sin(1.3 * w + 2 * fase), math.cos(1.1 * w + fase))))
        if t > 0:
            c = (t + ESPERA) % 1; v = prog(c, ESPERA, 1); e *= min(suave(prog(c, .02, .12)), 1 - prog(c, .95, .99))
        x = .22 * v + .78 * v * v; g = 1 - (1 - x) ** 2.2   # fecha em jato antes de chegar
        o.location = (de.x + (CHEGA.x - de.x) * x, de.y + (CHEGA.y - de.y) * g, de.z + (CHEGA.z - de.z) * g); o.scale = [max(.001, e)] * 3; o.hide_render = e < .02; chave(o, 'location', 'scale', 'hide_render')
    bate = suave(prog(f, BATE, BATE + 8)); nivel = leitura(f) / MA1
    pf.hide_render = f <= BATE; chave(pf, 'hide_render'); anima(forca(ponto), 3 * bate + 1.5 * q2); luz_foco.data.energy = 5 * bate * (1 + .6 * q2); luz_foco.data.keyframe_insert('energy')
    fr = 3.6 * suave(prog(f, BATE, BATE + 16)); anima(ini.inputs['From Min'], fr - .3); anima(ini.inputs['From Max'], fr)
    fx.hide_render = f <= BATE; chave(fx, 'hide_render'); anima(BRILHO, .72 * (.75 * bate + .25 * min(1, nivel) + .75 * max(0, nivel - 1)))
    luz_piso.data.energy = 60 * prog(fr, 2, 3.6) * max(.6, nivel); luz_piso.data.keyframe_insert('energy')
    kv = .7 * suave(prog(f, *LIGA)); anima(forca(led), 1.8 * kv / .7)
    for j, ((r, eix, aceso), x) in enumerate(((KV, kv), (MA, leitura(f)))):
        g = max(.001, salta(prog(f, 114 + 5 * j, 130 + 5 * j), 1.1)); r.scale = [g] * 3; r.location.z = 1.06 * g; r.rotation_euler.z = cam.rotation_euler.z * .8; chave(r, 'scale', 'location', 'rotation_euler')
        eix.rotation_euler.y = -math.radians(210 - 240 * x); chave(eix, 'rotation_euler'); aceso.hide_render = x < .005; aceso.data.bevel_factor_end = max(.001, x); aceso.data.keyframe_insert('bevel_factor_end'); chave(aceso, 'hide_render')

confere_pausas(s, PAUSAS)
def feixe(f): s.frame_set(f); return round(BRILHO.default_value, 4), round(ini.inputs['From Max'].default_value, 4)
for a, b in PAUSAS: assert feixe(a) == feixe(b), f'o feixe muda na pausa {a}-{b}'   # confere_pausas não lê estes soquetes
def visiveis(f): s.frame_set(f); return sum(not o.hide_render for o, _, _ in eletrons)
print('ELETRONS', [visiveis(a) for a, _ in PAUSAS], 'FEIXE', [feixe(a) for a, _ in PAUSAS], 'mA', [round(leitura(a), 2) for a, _ in PAUSAS], 'bate', BATE)
assert leitura(PAUSAS[1][0]) == 0 and feixe(PAUSAS[1][0])[0] == 0                              # nuvem sem alta tensão: nada cruza, nada sai
for a in (PAUSAS[0][0], PAUSAS[2][0], PAUSAS[3][0]):                                            # peças grandes dentro da margem de 6%
    s.frame_set(a); from_view = [__import__('bpy_extras.object_utils', fromlist=['x']).world_to_camera_view(s, cam, o.matrix_world @ Vector(c)) for o in s.objects if o.type == 'MESH' and o.name.split('.')[0] in ('ampola', 'ponta', 'base', 'aro', 'pe base') and not (o.parent and o.parent.scale.x < .01) for c in o.bound_box]
    print('QUADRO', a, 'x', round(min(p.x for p in from_view), 3), round(max(p.x for p in from_view), 3), 'y', round(min(p.y for p in from_view), 3), round(max(p.y for p in from_view), 3))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'tubo-emitindo.blend'), compress=True)
renderizar(s, quais, pasta)
