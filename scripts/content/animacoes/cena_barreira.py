"""Barreira na triagem (M36.01). Uso igual ao de cena_inverso.py: blender -b -P cena_barreira.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-barreira/q'][len(arg):])[:4]
FIM, PAUSAS = 288, [(78, 96), (182, 200), (268, 288)]
B, FURO, FORA, ESP = 1.35, .525, .95, .22      # altura da esteira; raios do aro; espessura. Esfera de diâmetro 1, cubo de aresta 1
X0, ENTRA, VAO = -5.15, -4.55, 3.0             # começo da esteira, onde as peças pousam, distância entre centros (duas larguras livres)
FRENTE = -ESP / 2                              # face do aro que recebe as peças
R = .17; X1 = FRENTE - .02 - R                 # rolete e fim do trecho plano da esteira
CX, CY, CH, CP = (.72, 3.05), .78, .5, .13     # caixa: x interno, meia largura interna, altura da parede, altura do piso
assert .5 < FURO < math.hypot(.5, 1 - FURO) and math.hypot(.5, FURO) < FORA   # a esfera passa; os cantos do cubo caem sobre o aro

POUSO, BATE = 15, 240
def mola(t): return .5 * t + .5 * suave(t)
def correia(f):                                # quanto a correia já andou
    s = 3.45 * mola(prog(f, 17, 76)) + 1.4 * mola(prog(f, 97, 150))
    return s + (FRENTE - .5 - ENTRA + VAO - 3.45 - 1.4) * prog(f, 201, BATE) ** 1.25
CAI = next(f for f in range(17, 77) if correia(f) >= VAO)   # o cubo pousa quando a esfera já abriu o vão

def esfera_em(f):
    """x e z do centro, e o ângulo de rolagem."""
    if f <= 97:
        z = B + .5 + (.62 * (1 - prog(f, 3, POUSO) ** 2) if f < POUSO else quique(f - POUSO, .16, 10))
        return ENTRA + correia(f), z, 0
    x0 = ENTRA + correia(97); sai_, dur = .34, 32; d = sai_ - x0; v = 1.6 * d / dur       # rola mais depressa que a correia e passa
    q = f - 97
    if q <= dur: x = x0 + d * (q / dur) ** 1.6; return x, B + .5, (x - ENTRA - correia(f)) / .5
    q -= dur; cai, chao = 14, CP + .5
    ang = (sai_ - ENTRA - correia(97 + dur)) / .5
    if q <= cai: x, z = sai_ + v * q, chao + (B + .5 - chao) * (1 - (q / cai) ** 2)
    else:
        p = q - cai; x1 = sai_ + v * cai; resto = CX[1] - .5 - x1; n = 2 * resto / v
        x = x1 + resto * (1 - (1 - min(1, p / n)) ** 2); z = chao + quique(p, .3, 13) + quique(p - 13, .07, 7)
    return x, z, ang + (x - sai_) / .5

def cubo_em(f):
    """x da face dianteira, z da base, recuo e inclinação (gira na aresta dianteira de baixo)."""
    q = f - CAI
    if q < 0: return ENTRA + .5, B + 1.95 * (1 - prog(f, CAI - 15, CAI) ** 2) + .05 * math.sin(f / 7) * (1 - prog(f, CAI - 25, CAI - 15)), 0
    k = f - BATE; tomba = math.radians(7) * abs(math.sin(math.pi * min(k, 20) / 10)) * (.35 if k > 10 else 1) if k > 0 else 0
    return ENTRA + .5 + min(correia(f), correia(BATE)) - VAO - 1.02 * math.sin(tomba), B + quique(q, .14, 9), tomba

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((-.5, 0, 1.4))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)
borracha, friso = material('borracha', cor('#262c3d'), .55), material('friso', cor('#7583ad'), .5)
trilho, esc = material('trilho', cor('#E9EDF7'), .28, 0, .6), material('pe esteira', cor('#2a3042'), .35, 0, .5)
faixa = material('faixa esteira', AZUL, .3, 0, .6)

bordas = []
def dissolve(m):
    """Quando a câmera se aproxima, a esteira some no fundo antes da borda esquerda em vez de ser cortada por ela."""
    n, l = m.node_tree.nodes, m.node_tree.links
    jan, mr, em, mix = n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeMapRange'), n.new('ShaderNodeEmission'), n.new('ShaderNodeMixShader')
    l.new(n.new('ShaderNodeTexCoord').outputs['Window'], jan.inputs[0]); l.new(jan.outputs['X'], mr.inputs['Value']); mr.interpolation_type = 'SMOOTHERSTEP'
    for k, v in {'From Min': 0, 'From Max': .001, 'To Min': 1, 'To Max': 0}.items(): mr.inputs[k].default_value = v
    em.inputs[0].default_value = FUNDO; l.new(mr.outputs[0], mix.inputs[0]); l.new(n['Principled BSDF'].outputs[0], mix.inputs[1]); l.new(em.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], n['Material Output'].inputs[0]); bordas.append(mr.inputs['From Max'])
for m in (borracha, friso, trilho, esc, faixa): dissolve(m)

def anel(nome, ri, re, esp, loc, mat, chanfro=.03, n=128):
    """Coroa circular com eixo em X."""
    v = [(x, r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n)) for x, r in ((-esp / 2, ri), (-esp / 2, re), (esp / 2, re), (esp / 2, ri)) for i in range(n)]
    f = [(a * n + i, b * n + i, b * n + (i + 1) % n, a * n + (i + 1) % n) for a, b in ((0, 1), (1, 2), (2, 3), (3, 0)) for i in range(n)]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); me.update(); me.validate()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o); o.location = loc
    return _pronto_(o, mat, chanfro)
def _pronto_(o, mat, chanfro):
    import kit_radiant; o = kit_radiant._pronto(o, mat, chanfro, 4)
    import bmesh; b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free()
    return o

# esteira: a correia dá a volta nos roletes, e os frisos andam com ela
larg = 1.02; meio = (X0 + X1) / 2; comp = X1 - X0; ZR = B - R
caixa('correia', (comp, larg, 2 * R), (meio, 0, ZR), borracha, 0)
for x in (X0, X1): cilindro('rolete', R, larg, (x, 0, ZR), borracha, 'Y', 0); cilindro('eixo', .07, larg + .5, (x, 0, ZR), aco if x == X1 else esc, 'Y', .02)
volta = 2 * comp + 2 * math.pi * R; NF = round(volta / .42); frisos = [caixa('friso', (.05, larg - .16, .016), (0, 0, 0), friso, .006) for _ in range(NF)]
def na_correia(u):
    u %= volta
    if u < comp: return X0 + u, B, 0
    u -= comp
    if u < math.pi * R: a = u / R; return X1 + R * math.sin(a), ZR + R * math.cos(a), a
    u -= math.pi * R
    if u < comp: return X1 - u, B - 2 * R, math.pi
    a = (u - comp) / R; return X0 - R * math.sin(a), ZR - R * math.cos(a), math.pi + a
for lado in (-1, 1):
    y = lado * (larg / 2 + .09)
    caixa('longarina', (comp + .16, .13, .36), (meio - .04, y, ZR - .02), trilho, .05, seg=6)
    caixa('longarina faixa', (comp - .3, .03, .09), (meio - .04, y + lado * .06, ZR - .02), faixa, .012)
    caixa('guia', (comp + .02, .07, .1), (meio - .04, lado * (larg / 2 + .05), B + .13), faixa, .03)     # guia baixa: segura o eixo sem tapar a peça
    for x in (X0 + .5, meio, X1 - .55): cilindro('haste guia', .025, .12, (x, lado * (larg / 2 + .05), B + .04), esc, 'Z', 0)
for x in (X0 + .7, X1 - 1.05):
    for lado in (-1, 1):
        cilindro('perna', .075, ZR - .2, (x, lado * .5, (ZR - .2) / 2 + .05), esc, 'Z', .02)
    caixa('sapata', (.5, 1.5, .1), (x, 0, .05), esc, .045); caixa('sapata faixa', (.38, 1.38, .06), (x, 0, .12), faixa, .025)

# aro preso ao piso, ponto mais baixo do furo rente à esteira
ZA = B + FURO
anel('aro', FURO + .03, FORA, ESP, (0, 0, ZA), casca, .05)
anel('aro borda', FORA - .03, FORA + .06, ESP + .08, (0, 0, ZA), azul, .035)
anel('aro boca', FURO, FURO + .05, ESP + .03, (0, 0, ZA), azul, .015)
led = material('led aro', cor('#173052'), .3, 0, 0, CIANO, .5)
luzes = tubo('aro luz', (lambda p: p + p[:1])([(FRENTE - .005, .84 * math.cos(2 * math.pi * i / 96), ZA + .84 * math.sin(2 * math.pi * i / 96)) for i in range(96)]), .022, led)
for lado in (-1, 1):
    cilindro('coluna aro', .09, ZA - .35, (0, lado * .74, (ZA - .35) / 2), aco, 'Z', .02)
    cilindro('pe aro', .2, .12, (0, lado * .74, .22), azul, 'Z', .04)
caixa('base aro', (.62, 2.1, .16), (0, 0, .08), grafite, .06)

# caixa de coleta: cabe mais uma peça, e o lugar fica vazio
mx = sum(CX) / 2; cl = CX[1] - CX[0]; E = .11
forro = material('forro', cor('#1c2540'), .6)
caixa('fundo', (cl + E, 2 * CY + E, CP), (mx, 0, CP / 2), forro, .03)
for lado in (-1, 1):
    caixa('parede', (cl + 2 * E, E, CH), (mx, lado * (CY + E / 2), CH / 2), casca, .045)
    caixa('parede curta', (E, 2 * CY + 2 * E, CH), (CX[0] - E / 2 if lado < 0 else CX[1] + E / 2, 0, CH / 2), casca, .045)
borda = [(x + mx, y, CH) for x, _, y in retangulo_redondo(cl + E, 2 * CY + E, .1)]; tubo('borda caixa', borda + borda[:1], .075, azul)
interno = luz_area('luz da caixa', (mx, 0, 2.6), (mx, 0, 0), 1.6, 45, cor('#CFE0FF'))

# as duas peças são irmãs: mesma cinta clara, formas diferentes
branco = material('cinta', BRANCO, .3, 0, .5)
bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=90, radius=.5); esfera = bpy.context.object; esfera.name = 'esfera'
esfera.data.transform(Matrix.Rotation(math.pi / 2, 4, 'Y')); esfera.data.materials.append(material('esfera azul', cor('#2F66FF'), .25, 0, .7)); esfera.data.materials.append(branco)
for p in esfera.data.polygons: p.use_smooth = True; p.material_index = int(abs(p.center.x) < .085)
giro_esfera = vazio('esfera raiz'); esfera.parent = giro_esfera; esfera.rotation_euler.z = math.radians(28)   # a cinta fica à vista enquanto rola
cubo = vazio('cubo raiz'); caixa('cubo', (1, 1, 1), (-.5, 0, .5), material('cubo ambar', AMBAR, .3, 0, .6), .055, cubo, 6)
caixa('cubo cinta', (.17, 1.006, 1.006), (-.5, 0, .5), branco, .055, cubo, 6)

# onde os cantos encostam: cantoneiras de luz na face do aro
toque = material('toque', cor('#FFD28A'), .3, 0, 0, cor('#FFC25A'), 0); cantos = []
for lado in (-1, 1):
    y, z = lado * .565, B + 1.065
    cantos.append(tubo('canto', [(FRENTE - .03, y, z - .26), (FRENTE - .03, y, z - .05), (FRENTE - .03, y - lado * .015, z - .015), (FRENTE - .03, y - lado * .05, z), (FRENTE - .03, y - lado * .26, z)], .032, toque))
clarao = luz_area('clarao', (-1.1, -1.5, 3.1), (FRENTE, 0, B + .8), .7, 0, AMBAR)

cam = camera(s, fstop=2.8)
POSES = [(1, (-1.15, 0, 1.95), 38, 11, 17.6), (72, (-1.22, 0, 1.45), 33, 14, 17), (96, (-1.22, 0, 1.45), 33, 14, 17),
         (168, (-.12, 0, 1.25), 25, 17, 15.2), (200, (-.12, 0, 1.25), 25, 17, 15.2), (258, (.62, 0, 1.33), 40, 17, 11.9), (288, (.62, 0, 1.33), 40, 17, 11.9)]

PASSA = next(f for f in range(97, 140) if esfera_em(f)[0] >= 0)
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f); u = correia(f)
    for b in bordas: b.default_value = .001 + .1 * suave(prog(f, 97, 112)) + .12 * suave(prog(f, 205, 250)); b.keyframe_insert('default_value')
    for i, o in enumerate(frisos): x, z, a = na_correia(i * volta / NF + u); o.location = (x, 0, z); o.rotation_euler = (0, a, 0); chave(o, 'location', 'rotation_euler')
    x, z, a = esfera_em(f); z += .04 * math.sin(f / 7) * (1 - prog(f, 1, 5)); giro_esfera.location = (x, 0, z); giro_esfera.rotation_euler = (0, a, 0); chave(giro_esfera, 'location', 'rotation_euler')
    x, z, a = cubo_em(f); cubo.location = (x, 0, z); cubo.rotation_euler = (0, a, 0); chave(cubo, 'location', 'rotation_euler')
    passa, para = math.sin(math.pi * prog(f, PASSA - 9, PASSA + 15)), sai(prog(f, BATE, BATE + 6)); bate = impacto(f - BATE, 20) ** 2 if f >= BATE else 0
    anima(forca(led), .5 + 2.2 * passa + 1.0 * para + 2.5 * bate); anima(soquete(led, 'Emission Color'), AMBAR if f >= BATE else CIANO)
    g = sai(prog(f, BATE, BATE + 12)); anima(forca(toque), 1.6 * g + 3 * bate)
    for o in cantos: o.hide_render = g == 0; o.data.bevel_factor_start, o.data.bevel_factor_end = .5 - .5 * g, .5 + .5 * g; chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_start'); o.data.keyframe_insert('bevel_factor_end')
    clarao.data.energy = 40 * bate + 8 * g; clarao.data.keyframe_insert('energy')

confere_pausas(s, PAUSAS)
def onde(o, f): s.frame_set(f); return [round(v, 3) for v in o.matrix_world.translation]
print('ESFERA', [onde(giro_esfera, a) for a, _ in PAUSAS], 'CUBO (face dianteira)', [onde(cubo, a) for a, _ in PAUSAS], 'pousa', CAI, 'passa', PASSA)
assert abs(onde(giro_esfera, 78)[0] - onde(cubo, 78)[0] + .5 - VAO) < 2e-3                     # duas larguras livres entre as peças
assert onde(giro_esfera, 268)[2] == round(CP + .5, 3) and CX[0] < onde(giro_esfera, 268)[0] < CX[1]   # a esfera está na caixa
assert abs(onde(cubo, 268)[0] - FRENTE) < 2e-3                                                 # a face do cubo encosta na face do aro
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'barreira-na-triagem.blend'), compress=True)
renderizar(s, quais, pasta)
