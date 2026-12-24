"""Tempo em comum (M38.06). Uso igual ao de cena_inverso.py: blender -b -P cena_tempo.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-tempo/q'][len(arg):])[:4]
FIM, PAUSAS = 285, [(74, 92), (164, 182), (265, 285)]
# 1 unidade em x = 1 min
AR, H, PROF = 1.32, 1.24, .8                   # topo da régua; altura e profundidade da barra
PISTA = {'azul': 1.78, 'ambar': 3.42}          # base de cada barra na sua pista; no fim as duas ficam em AR
FOLGA, YL = .018, .47                          # junta entre as peças; plano dos fios, atrás das barras

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (3, 0), True); estudio((3, 0, 1.8))
luz_area('frente', (1.5, -9, 5), (3.2, 0, 2.2), 4, 540, cor('#FFF8EE'))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca, azul = material('porcelana', cor('#E9EDF7'), .32, 0, .5), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)
tinta = material('tinta', cor('#14204a'), .5)
CORES = {'azul': cor('#2F66FF'), 'ambar': AMBAR}
corpo = {k: material('barra ' + k, c, .3, 0, .6) for k, c in CORES.items()}
meia = {k: material('meia ' + k, c, .3, 0, .6, mistura(c, BRANCO, .5), 0) for k, c in CORES.items()}     # o minuto compartilhado: clareia no fim

# régua
caixa('regua', (7.5, 1, .94), (3.25, 0, AR - .47), casca, .09, seg=8)
caixa('regua base', (7.7, 1.25, .26), (3.25, 0, .25), azul, .06); caixa('regua sola', (7.86, 1.42, .14), (3.25, 0, .07), grafite, .05)
for i in range(7):
    cartao('marca', .06, .24, .03, (i, -.5, AR - .19), tinta, .02, None, .005)
    texto(str(i), .5, tinta, (i, -.505, AR - .6)).rotation_euler.x = math.pi / 2
unidade = texto('min', .32, tinta, (6.57, -.505, AR - .62)); unidade.rotation_euler.x = math.pi / 2; unidade.data.bevel_depth = 0   # o pingo do i não se funde à haste
led = material('fio da regua', cor('#6FE0F2'), .3, 0, 0, cor('#6FE0F2'), 1.4)
fio = tubo('fio da regua', [(6 * i / 60, -.5, AR - .01) for i in range(61)], .028, led)

# portico: colunas e travessa descem pelo piso; cada barra tem o seu trilho atrás
portico = vazio('portico'); ZT, DESCE = PISTA['ambar'] + H + .34, 1.78
for x in (-.42, 6.92):
    cilindro('coluna', .085, 7, (x, .72, ZT - 3.2), aco, 'Z', .02, portico); cilindro('pe coluna', .2, .16, (x, .72, .3), azul, 'Z', .04)
caixa('travessa', (7.9, .46, .44), (3.25, .72, ZT), casca, .12, portico, 8); caixa('travessa faixa', (6.9, .04, .1), (3.25, .485, ZT), azul, .015, portico)
barras, pecas = {}, {}
for nome, ini, fim in (('azul', 0, 4), ('ambar', 3, 6)):
    r = barras[nome] = vazio('barra ' + nome); pecas[nome] = []
    dz = -.3 if nome == 'azul' else .3                                                       # meias alturas: um trilho não entra no outro quando as barras se juntam
    caixa('trilho ' + nome, (7.3, .1, .13), (3.25, .72, H / 2 + dz), grafite, .03, r)
    for m in range(ini, fim):
        junta = m == 3; o = vazio(f'{nome} {m}', (m + FOLGA / 2, 0, 0)); o.parent = r; pecas[nome].append((m, o))
        h = H / 2 - FOLGA / 2 if junta else H; z = H * .75 + FOLGA / 4 if junta and nome == 'ambar' else h / 2
        caixa(f'peca {nome} {m}', (1 - FOLGA, PROF, h), ((1 - FOLGA) / 2, 0, z), (meia if junta else corpo)[nome], .055, o, 6)

# fios das extremidades e o brilho entre 3 e 4: nascem no topo da régua e vão até a barra
risco = material('risco', BRANCO, .3, 0, 0, cor('#EAF4FF'), .95)
def em_pe(nome, x, larg, mat, y=YL):
    o = caixa(nome, (larg, .02, 1), (0, 0, 0), mat, 0); o.data.transform(Matrix.Translation((0, 0, .5))); o.location = (x, y, AR); o.visible_shadow = False
    return o
fios = {x: em_pe(f'extremo {x}', x, .035, risco) for x in (0, 3, 4, 6)}
veu = material('brilho', (0, 0, 0, 1), 1, 0, 0, cor('#A9CEFF'), .95); veu.surface_render_method = 'BLENDED'; soquete(veu, 'Alpha').default_value = 0
brilho = em_pe('brilho', 3.5, 1, veu, YL + .03)
clarao = luz_area('clarao', (3.5, -2.6, 3.4), (3.5, 0, 1.7), .8, 0, cor('#FFE9C4'))

cam = camera(s); cam.data.type = 'ORTHO'; cam.data.dof.use_dof = False
POSES = [(1, (3.25, 0, 2.62), 0, 11, 18, 8.6), (70, (3.25, 0, 2.6), 0, 11, 18, 8.4), (184, (3.25, 0, 2.6), 0, 11, 18, 8.4), (250, (3.25, 0, 1.75), 0, 11, 18, 8.1), (285, (3.25, 0, 1.75), 0, 11, 18, 8.1)]
RITMO, INICIO = 12.5, {'azul': 12, 'ambar': 96}                                                  # quadros por minuto da régua, igual nas duas barras
CAI = {'azul': (187, 205), 'ambar': (203, 224)}
JUNTA = CAI['ambar'][1]

def base(nome, f):
    a, b = CAI[nome]; z0 = PISTA[nome]
    if f < a: return z0
    return AR + (z0 - AR) * (1 - prog(f, a, b) ** 1.9) + quique(f - b, .07, 8)
def ponta(nome, f):
    """Até que minuto da régua a barra já cresceu."""
    ini, fim = (0, 4) if nome == 'azul' else (3, 6); return min(fim, ini + max(0, f - INICIO[nome]) / RITMO)

for f in range(1, FIM + 1):
    s.frame_set(f)
    for (a, *pa), (b, *pb) in zip(POSES, POSES[1:]):
        if a <= f <= b: cam.data.ortho_scale = pa[-1] + (pb[-1] - pa[-1]) * suave(prog(f, a, b))
    anima_camera(cam, [p[:-1] for p in POSES], f); cam.data.keyframe_insert('ortho_scale')
    for nome, r in barras.items():
        r.location = (0, 0, base(nome, f)); chave(r, 'location')
        for m, o in pecas[nome]:
            t = min(1, max(0, ponta(nome, f) - m)); o.scale = (max(t, .001), 1, 1); chave(o, 'scale'); o.children[0].hide_render = t == 0; chave(o.children[0], 'hide_render')
    desce = PISTA['ambar'] - base('ambar', f); portico.location.z = -DESCE * (desce / (PISTA['ambar'] - AR) if f < JUNTA else 1); chave(portico, 'location')
    # altura dos fios: do topo da régua até a barra que cada um mede
    baz, bam = base('azul', f) - AR, base('ambar', f) - AR
    nasce = {0: sai(prog(f, 4, 12)), 4: sai(prog(f, 62, 70)), 3: sai(prog(f, 88 + 4, 96)), 6: sai(prog(f, 134, 142))}
    alto = {0: baz, 3: bam, 4: baz + (bam + H - .1 - baz) * suave(prog(f, 138, 152)), 6: bam}
    alto[3] += (H - .1) * suave(prog(f, 138, 152))
    for x, o in fios.items():
        some = 1 - prog(f, JUNTA - 3, JUNTA) if x in (3, 4, 6) else 1 - prog(f, CAI['azul'][1] - 3, CAI['azul'][1])
        h = alto[x] * nasce[x] * some; o.scale.z = max(h, .001); o.hide_render = h < .01; chave(o, 'scale', 'hide_render')
    g = suave(prog(f, 140, 156)); brilho.scale.z = max(.001, (bam + H - .1) * (1 if f >= 140 else 0)); brilho.hide_render = g == 0 or f >= JUNTA + 8; chave(brilho, 'scale', 'hide_render')
    anima(soquete(veu, 'Alpha'), .3 * g * (1 - prog(f, JUNTA, JUNTA + 8)))
    c = suave(prog(f, JUNTA, JUNTA + 10)); bate = impacto(f - JUNTA, 20) ** 2 if f >= JUNTA else 0
    for k, m in meia.items(): anima(soquete(m, 'Base Color'), mistura(CORES[k], BRANCO, .72 * c)); anima(forca(m), .1 * g + .18 * c + .8 * bate)
    clarao.data.energy = 30 * bate + 10 * c; clarao.data.keyframe_insert('energy')
    p = suave(prog(f, JUNTA + 8, JUNTA + 34)); fio.data.bevel_factor_end = p; fio.hide_render = p == 0; fio.data.keyframe_insert('bevel_factor_end'); chave(fio, 'hide_render')

confere_pausas(s, PAUSAS)
def lado(nome, f):
    s.frame_set(f); bpy.context.view_layer.update(); pts = [o.children[0].matrix_world @ Vector(c) for _, o in pecas[nome] for c in o.children[0].bound_box]
    return [round(k(p[i] for p in pts), 2) for i in (0, 2) for k in (min, max)]
print('AZUL', [lado('azul', a) for a, _ in PAUSAS], 'AMBAR', [lado('ambar', a) for a, _ in PAUSAS[1:]])
assert lado('azul', 74)[:2] == [.01, 3.99] and lado('ambar', 164)[:2] == [3.01, 5.99]             # 0 a 4 e 3 a 6, menos a junta
assert lado('azul', 265)[2] == lado('ambar', 265)[2] - round(H / 2, 2) or lado('azul', 265)[2:] == lado('ambar', 265)[2:] == [AR, AR + H]   # mesma faixa
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'tempo-em-comum.blend'), compress=True)
renderizar(s, quais, pasta)
