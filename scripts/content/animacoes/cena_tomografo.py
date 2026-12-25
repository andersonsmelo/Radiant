"""Cadeia de aquisição da TC (M10.03). Uso igual ao de cena_inverso.py: blender -b -P cena_tomografo.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, bmesh, sys, os, math
from bpy_extras.object_utils import world_to_camera_view
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *
from kit_radiant import _pronto

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-tomografo/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(60, 78), (152, 170), (253, 271), (312, 330)]
# o plano do feixe é x = 0; a mesa anda em X e leva o fantoma para a câmera (-X)
H, RF, LF = 2.36, .52, 1.9                     # altura do eixo; raio e comprimento do fantoma
FOCO, DET = 1.5, 2.85                          # raio do ponto focal; distância do foco à face dos detectores
LEQUE = math.radians(24.5)                     # meia abertura: cobre o fantoma inteiro
FAIXA = .75                                    # as marcas de início e fim ficam a ±FAIXA do centro do fantoma
LOCAL, HELI = (7, 46), (95, 151)
VOLTAS = 2                                     # voltas da hélice; o passo largo a separa dos três anéis do axial
GIROS, PASSOS = [(187, 204), (211, 228), (235, 252)], [(204, 211), (228, 235)]
CORTES = [.5, 0, -.5]                          # posição da mesa em cada giro axial
RAPIDO = [(78, 93), (170, 185)]                # a mesa volta ao começo com o feixe apagado
DADOS, PILHA, VOXEL = (271, 288), (282, 302), (298, 311)
assert FOCO * math.sin(LEQUE) > RF + .05

def mola(t): return .5 * t + .5 * suave(t)
def mesa_em(f):
    if f <= HELI[0]: return 1.15 + (-.95 - 1.15) * mola(prog(f, *LOCAL)) + (FAIXA + .95) * suave(prog(f, *RAPIDO[0]))
    if f <= RAPIDO[1][0]: return FAIXA - 2 * FAIXA * mola(prog(f, *HELI))
    return -FAIXA + (CORTES[0] + FAIXA) * suave(prog(f, *RAPIDO[1])) + sum((b - a) * suave(prog(f, *p)) for a, b, p in zip(CORTES, CORTES[1:], PASSOS))
def giro_em(f):                                # em voltas
    return VOLTAS * mola(prog(f, *HELI)) + sum(mola(prog(f, *g)) for g in GIROS)
def feixe_em(f):
    v = suave(prog(f, 3, 8)) * (1 - prog(f, 78, 82)) + suave(prog(f, 91, 95)) * (1 - prog(f, 170, 174))
    return v + sum(prog(f, a, a + 2) * (1 - prog(f, b - 2, b) if b < 250 else 1 - prog(f, 271, 275)) for a, b in GIROS)

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4; s.eevee.shadow_ray_count, s.eevee.motion_blur_steps = 3, 3

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)
prato = material('prato', cor('#5a678f'), .45, .1, .2); escuro = material('fundo do anel', cor('#1a2032'), .5)

def torno(nome, perfil, mat, pai=None, n=160, chanfro=.02):
    """Sólido de revolução em torno de X; `perfil`: contorno de (x, raio)."""
    k = len(perfil); v = [(x, r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n)) for x, r in perfil for i in range(n)]
    f = [(a * n + i, (a + 1) % k * n + i, (a + 1) % k * n + (i + 1) % n, a * n + (i + 1) % n) for a in range(k) for i in range(n)]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    return _pronto(o, mat, chanfro, 4, pai)
def coroa(nome, x0, x1, r0, r1, mat, pai, chanfro=.02): return torno(nome, [(x0, r0), (x0, r1), (x1, r1), (x1, r0)], mat, pai, chanfro=chanfro)

# gantry aberto na frente: carcaça fixa; prato, tubo e detectores giram juntos
gan = vazio('gantry', (0, 0, H)); rotor = vazio('rotor', (0, 0, 0)); rotor.parent = gan
coroa('carcaca', -.2, .52, 1.95, 2.14, casca, gan, .06); coroa('carcaca friso', -.24, -.12, 1.93, 2.0, azul, gan, .025); coroa('carcaca cinta', .1, .26, 2.12, 2.17, azul, gan, .02)
coroa('fundo', .42, .5, .98, 1.97, escuro, gan); coroa('boca', .36, .56, .94, 1.02, casca, gan, .03)
coroa('prato', .26, .36, 1.05, 1.88, prato, rotor)
caixa('base', (1.3, 2.7, .2), (.05, 0, .1), grafite, .08); caixa('base faixa', (1.1, 2.5, .08), (.05, 0, .22), azul, .035)
for y in (-1, 1): caixa('calco', (.66, .5, .62), (.16, y * .85, .45), casca, .1)
cilindro('ampola', .29, .56, (-.03, 0, FOCO + .03), casca, 'X', .07, rotor, 8)
cilindro('ampola tampa', .2, .06, (-.32, 0, FOCO + .03), azul, 'X', .02, rotor); cilindro('ampola cinta', .305, .1, (.08, 0, FOCO + .03), azul, 'X', .03, rotor)
caixa('saida', (.36, .4, .16), (0, 0, FOCO - .3), grafite, .04, rotor)
sensor = material('sensor', cor('#1a3a66'), .3, 0, 0, cor('#6FE0F2'), 0)
for i in range(9):                              # arco de detectores focado no ponto focal
    a = LEQUE * 1.08 * (i - 4) / 4; d = Vector((0, math.sin(a), -math.cos(a)))
    m = caixa('modulo', (.5, .27, .17), Vector((0, 0, FOCO)) + d * (DET + .11), casca, .035, rotor); m.rotation_euler.x = a
    m = caixa('sensor', (.36, .22, .05), Vector((0, 0, FOCO)) + d * DET, sensor, .015, rotor); m.rotation_euler.x = a
for i in range(12):
    a = math.radians(30 * i + 15); p = (.25, 1.46 * math.sin(a), 1.46 * math.cos(a))
    if abs(math.sin(a)) > .6: cilindro('parafuso', .05, .05, p, aco, 'X', .015, rotor)

luz_area('frente do anel', (-7, -5, 4.5), (0, 0, H), 2.5, 420, cor('#DCE8FF'))

# leque do feixe: do colimador até os detectores
v = []
for x in (-.1, .1):
    v += [(x, (FOCO - 1.12) * math.tan(-LEQUE), 1.12), (x, (FOCO - 1.12) * math.tan(LEQUE), 1.12)]
    v += [(x, (DET - .03) * math.sin(LEQUE * (1 - i / 8)), FOCO - (DET - .03) * math.cos(LEQUE * (1 - i / 8))) for i in range(17)]
k = len(v) // 2; me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [tuple(range(k)), tuple(range(k, 2 * k))[::-1]] + [(i, k + i, k + (i + 1) % k, (i + 1) % k) for i in range(k)])
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.parent = rotor; fx.visible_shadow = False
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; mf.surface_render_method = 'BLENDED'; mf.use_transparency_overlap = True; me.materials.append(mf)
nt = mf.node_tree; nt.nodes.clear(); tr, em, mix, out = (nt.nodes.new('ShaderNode' + t) for t in ('BsdfTransparent', 'Emission', 'MixShader', 'OutputMaterial'))
em.inputs[0].default_value = AMBAR; nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], out.inputs[0]); FEIXE = mix.inputs[0]

# mesa: coluna fixa atrás do anel, tampo que anda com o fantoma
TZ = H - RF - .1; XP = 2.75
caixa('coluna mesa', (1.0, .72, TZ - .3), (XP, 0, (TZ - .3) / 2 + .1), casca, .1); caixa('coluna faixa', (.5, .74, .1), (XP, 0, 1.1), azul, .03)
caixa('coluna pe', (1.4, 1.1, .16), (XP, 0, .08), grafite, .06); caixa('trilho', (1.2, .66, .14), (XP, 0, TZ - .2), grafite, .04)
mesa = vazio('mesa', (0, 0, 0))
caixa('tampo', (5.0, .84, .12), (1.4, 0, TZ - .06), casca, .05, mesa, 6); caixa('tampo faixa', (4.8, .86, .035), (1.4, 0, TZ - .06), azul, .012, mesa)
for n in ('tampo', 'coluna mesa', 'trilho', 'coluna pe'):   # a contraluz deixava a mesa azul e o feixe, rosa
    c = bpy.data.collections['contra azul exclui']; c.objects.link(bpy.data.objects[n]); c.collection_objects[-1].light_linking.link_state = 'EXCLUDE'
# fantoma: cilindro com três insertos que atravessam o comprimento
fan = vazio('fantoma', (0, 0, H)); fan.parent = mesa
corpo = material('corpo fantoma', cor('#7281ba'), .35, 0, .5); claro = material('inserto claro', BRANCO, .35, 0, .4, BRANCO, .25); medio = material('inserto medio', cor('#141a30'), .4, 0, .4); vivo = material('inserto vivo', cor('#4FD8F2'), .35, 0, .4, cor('#4FD8F2'), .2)
cilindro('fantoma corpo', RF, LF, (0, 0, 0), corpo, 'X', .03, fan)
IC, IQ, IT = (0, .25, .14), (.23, -.12, .26), (-.22, -.13, .17)    # (u, z, tamanho); u cresce para a direita de quem olha
xf = -LF / 2 - .005
cilindro('inserto redondo', IC[2], .03, (xf, -IC[0], IC[1]), claro, 'X', .008, fan)
placa('inserto quadrado', IQ[2], .03, (xf, -IQ[0], IQ[1]), medio, .03, fan, .008)
bpy.ops.mesh.primitive_cylinder_add(vertices=3, radius=IT[2], depth=.03, location=(xf, -IT[0], IT[1]), rotation=(0, math.pi / 2, 0)); o = bpy.context.object; o.name = 'inserto triangular'
o.data.transform(Matrix.Rotation(math.radians(90), 4, 'Z')); _pronto(o, vivo, .008, 3, fan)
for x in (-.87, .87): caixa('apoio', (.1, .6, .3), (x, 0, -RF - .02), azul, .03, fan)
marcas = []
for x in (-FAIXA, FAIXA):
    m = material(f'marca {x}', cor('#4FD8F2'), .3, 0, 0, cor('#4FD8F2'), 1.4); marcas.append((torno('marca', [(x - .025, RF - .02), (x - .025, RF + .035), (x + .025, RF + .035), (x + .025, RF - .02)], m, fan, chanfro=.01), x))
# rastro: por onde o feixe entrou, no referencial do fantoma
rastro = material('rastro', AMBAR, .3, 0, 0, cor('#FFB02A'), 1.5)
def entrada(x, voltas): a = 2 * math.pi * voltas; return (x, -(RF + .015) * math.sin(a), (RF + .015) * math.cos(a))
helice = tubo('helice', [entrada(-FAIXA + 2 * FAIXA * i / 360, VOLTAS * i / 360) for i in range(361)], .042, rastro, pai=fan)
aneis = [tubo(f'anel {i}', [entrada(-c, j / 120) for j in range(121)], .042, rastro, pai=fan) for i, c in enumerate(CORTES)]

# monitor do computador, de frente para a câmera
mon = vazio('monitor', (-1.98, 1.98, 3.05)); mon.rotation_euler.z = math.radians(-36)
tela = material('tela', cor('#0c1226'), .25, 0, .3); LM, AM, EM = 1.95, 1.36, .78
cartao('monitor aro', LM, AM, .16, (0, 0, 0), casca, .16, mon, .05); cartao('monitor tela', LM - .2, AM - .2, .05, (0, -.075, 0), tela, .1, mon, .015)
cilindro('monitor haste', .075, 3.05 - .6, (0, .06, -.6 - (3.05 - .6) / 2 + .05), grafite, 'Z', .015, mon); cilindro('monitor pe', .5, .12, (0, .06, -2.98), grafite, 'Z', .04, mon); cilindro('monitor pe aro', .4, .08, (0, .06, -2.91), azul, 'Z', .025, mon)
def faixa_tela(nome, alt, z, c, y):             # projeção do fantoma: cresce da esquerda, com a mesa
    m = material(nome, (0, 0, 0, 1), .5, 0, 0, c, .9); o = cartao(nome, LF * EM, alt * EM, .012, (0, 0, 0), m, .03, mon, .003)
    o.data.transform(Matrix.Translation((LF * EM / 2, 0, 0))); o.location = (-LF * EM / 2, y, z * EM); return o
proj = [faixa_tela('projecao', 2 * RF, 0, cor('#5b6684'), -.108)] + [faixa_tela('projecao ' + n, t, z, c, -.12) for n, t, z, c in (('c', .2, 0, cor('#C9D2E8')), ('q', .2, -.27, cor('#2b3350')), ('t', .2, .27, cor('#8fa0c8')))]
linhas = [(cartao('linha', .045, 2 * RF * EM + .24, .02, (x * EM, -.14, 0), m, .02, mon, .004), x) for x, m in ((x, material(f'linha {x}', cor('#4FD8F2'), .3, 0, 0, cor('#4FD8F2'), 1.4)) for x in (-FAIXA, FAIXA))]

VIRA = math.radians(38)                         # a pilha fica quase paralela ao fantoma
# cortes reconstruídos: discos feitos de cubos, um cubo por pixel
G, L = 13, .14; VOX = (7, 2)                   # lado da grade, aresta do cubo, pixel que vira voxel (coluna, linha a partir de baixo)
tons = [material('voxel ' + n, cor(c), .4, 0, .3) for n, c in (('corpo', '#98a4c6'), ('claro', '#F2F5FC'), ('escuro', '#1d2338'), ('vivo', '#4FD8F2'))]
def tom_em(u, z):
    if math.hypot(u - IC[0], z - IC[1]) < IC[2]: return 1
    if max(abs(u - IQ[0]), abs(z - IQ[1])) < IQ[2] / 2: return 2
    h = z - (IT[1] - IT[2] / 2)
    return 3 if 0 <= h and h + abs(u - IT[0]) * math.sqrt(3) < 1.5 * IT[2] else 0
vm = material('voxel destacado', AMBAR, .3, 0, .6, AMBAR, .25)
def disco(nome, aceso=None):
    b = bmesh.new()
    for i in range(G):
        for j in range(G):
            x, z = i - G // 2, j - G // 2
            if math.hypot(x, z) > G / 2: continue
            r = bmesh.ops.create_cube(b, size=L * .9, matrix=Matrix.Translation((x * L, 0, z * L)))
            for f in {f for q in r['verts'] for f in q.link_faces}: f.material_index = 4 if (i, j) == aceso else tom_em(x * 2 * RF / G, z * 2 * RF / G)
    me = bpy.data.meshes.new(nome); b.to_mesh(me); b.free(); o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    for t in tons + [vm]: me.materials.append(t)
    m = o.modifiers.new('chanfro', 'BEVEL'); m.width, m.segments = .014, 2; return o
pilha = [disco(f'corte {i}', VOX if i == 2 else None) for i in range(3)]
voxel = caixa('voxel', (L * .9,) * 3, (0, 0, 0), vm, .014)
grao = material('dado', AMBAR, .3, 0, 0, cor('#FFB02A'), 2); dados = []
for i in range(9): bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=10, radius=.075); o = bpy.context.object; o.name = f'dado {i}'; o.data.materials.append(grao); bpy.ops.object.shade_smooth(); dados.append(o)

cam = camera(s, fstop=4)
A, B = ((-.2, .15, 2.2), 45, 11, 16.1), ((-.42, .22, 2.2), 46, 11, 15.9)
C = ((-.78, .28, 2.25), 45, 11, 15.8)
POSES = [(1, *A), (60, *B), (78, *B), (148, (-.4, .25, 2.2), 49, 12, 15.9), (170, (-.4, .25, 2.2), 49, 12, 15.9), (249, *B), (271, *B), (308, *C), (FIM, *C)]

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f); c, g, q = mesa_em(f), giro_em(f), feixe_em(f)
    mesa.location.x = c; chave(mesa, 'location'); rotor.rotation_euler.x = 2 * math.pi * g; chave(rotor, 'rotation_euler')
    anima(FEIXE, .3 * q); anima(forca(sensor), .15 + 1.5 * q); fx.hide_render = q <= 0; chave(fx, 'hide_render')
    # rastros: crescem com a varredura e se recolhem quando a mesa volta
    a, b = suave(prog(f, *RAPIDO[1])), mola(prog(f, *HELI)); helice.hide_render = b <= 0 or a >= 1; chave(helice, 'hide_render')
    helice.data.bevel_factor_start, helice.data.bevel_factor_end = min(.999, a), max(.001, b); [helice.data.keyframe_insert('bevel_factor_' + e) for e in ('start', 'end')]
    for o, gi in zip(aneis, GIROS): b = mola(prog(f, *gi)); o.hide_render = b <= 0; o.data.bevel_factor_end = max(.001, b); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end')
    # localizador: a imagem cresce com o que já passou pelo plano do feixe
    visto = min(1, max(0, (LF / 2 - c) / LF)) if f <= LOCAL[1] else 1; some = 1 - suave(prog(f, 280, 290))
    for o in proj: o.scale = (max(.001, visto), 1, max(.001, some)); o.hide_render = visto <= 0 or some <= 0; chave(o, 'scale', 'hide_render')
    for i, ((m, _), (l, x)) in enumerate(zip(marcas, linhas)):
        t = prog(f, 45 + 4 * i, 55 + 4 * i); e = salta(t, 1.6) if t else 0; m.scale = (1, 1 + .6 * (1 - suave(t)), 1 + .6 * (1 - suave(t))); m.hide_render = t <= 0
        l.location.z = .15 * (1 - suave(t)); l.scale = (1, 1, max(.001, e * some)); l.hide_render = t <= 0 or some <= 0
        chave(m, 'scale', 'hide_render'); chave(l, 'location', 'scale', 'hide_render')
    # medidas vão do arco de detectores ao computador, que devolve os cortes
    de, para = Vector((0, 0, H + FOCO - DET)), mon.matrix_world @ Vector((0, -.1, 0)); meio = Vector((-2.2, -1.1, 1.5))
    for i, o in enumerate(dados):
        t = suave(prog(f, DADOS[0] + i * .9, DADOS[1] - 8 + i * .9)); o.location = de * (1 - t) ** 2 + meio * 2 * t * (1 - t) + para * t * t; o.hide_render = not 0 < t < 1; chave(o, 'location', 'hide_render')
    for i, o in enumerate(pilha):
        t = prog(f, PILHA[0] + 3 * (2 - i), PILHA[1] - 6 + 3 * (2 - i)); e = suave(t)
        o.location = (Vector((.22, -.75, .06)) + .6 * i * Vector((-math.sin(VIRA), -math.cos(VIRA), 0))) * e; o.scale = [max(.001, (.55 + .45 * e) * min(1, t * 4))] * 3; o.rotation_euler = (0, 0, -VIRA * e); o.hide_render = t <= 0; o.parent = mon
        chave(o, 'location', 'scale', 'rotation_euler', 'hide_render')
    ult = pilha[2]; t = suave(prog(f, *VOXEL)); furo = Vector(((VOX[0] - G // 2) * L, 0, (VOX[1] - G // 2) * L)); R = Matrix.Rotation(ult.rotation_euler.z, 3, 'Z')
    voxel.parent = mon; voxel.location = ult.location + R @ (furo * ult.scale.x) + t * (R @ Vector((.12, -.62, -.1)))
    voxel.rotation_euler = (0, 0, ult.rotation_euler.z); voxel.scale = [ult.scale.x * (1 + 1.5 * t)] * 3; voxel.hide_render = ult.hide_render; chave(voxel, 'location', 'rotation_euler', 'scale', 'hide_render')
    anima(soquete(vm, 'Base Color'), mistura(cor('#98a4c6'), AMBAR, prog(t, 0, .25))); anima(forca(vm), .25 * prog(t, 0, .25))

confere_pausas(s, PAUSAS)
def em(f): s.frame_set(f); return round(mesa.matrix_world.translation.x, 4), round(giro_em(f), 4), round(FEIXE.default_value, 4)
for a, b in PAUSAS: assert em(a) == em(b), f'mesa, giro ou feixe mudam na pausa {a}-{b}'     # confere_pausas não lê o soquete do feixe
assert all(em(f)[1] == 0 for f in range(1, 79))                                              # localizador: conjunto parado
assert all(mesa_em(f + 1) < mesa_em(f) for f in range(*HELI)) and all(giro_em(f + 1) > giro_em(f) for f in range(*HELI))   # helicoidal: os dois andam juntos, sem parar
for (a, b), c in zip(GIROS, CORTES): assert all(abs(mesa_em(f) - c) < 1e-6 for f in range(a, b + 1))                       # axial: mesa parada em cada giro
for p in PASSOS: assert giro_em(p[0]) == giro_em(p[1])                                       # e giro parado enquanto a mesa avança
s.frame_set(120); u = 2 * math.pi * giro_em(120); x = -mesa.location.x                         # a ponta da hélice está sob o tubo, no plano do feixe
assert (Vector(entrada(-FAIXA + 2 * FAIXA * helice.data.bevel_factor_end, VOLTAS * helice.data.bevel_factor_end)) - Vector(entrada(x, giro_em(120)))).length < 1e-3
for a, _ in [(1, 0)] + PAUSAS:
    s.frame_set(a); p = [world_to_camera_view(s, cam, o.matrix_world @ Vector(c)) for o in s.objects if o.type == 'MESH' and not o.hide_render and o.name != 'piso' for c in o.bound_box]
    print('QUADRO', a, 'x', round(min(q.x for q in p), 3), round(max(q.x for q in p), 3), 'y', round(min(q.y for q in p), 3), round(max(q.y for q in p), 3))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'corte-tomografico-girando.blend'), compress=True)
renderizar(s, quais, pasta)
