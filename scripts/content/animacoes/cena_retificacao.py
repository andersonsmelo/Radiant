"""Elevar, retificar e alisar (M19.02). Uso igual ao de cena_inverso.py: blender -b -P cena_retificacao.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]

Uma onda só, sobre os eixos (tempo na horizontal, tensão na vertical); um ponto de luz sai de cada aparelho e a transforma.
1. A onda alternada pequena se desenha; o transformador (poucas espiras, muitas espiras) a eleva, meio ciclo a meio ciclo.
2. A ponte de diodos vira para cima os meios ciclos de baixo, girando em torno do eixo; a tensão ainda toca o zero.
3. A ondulação aparece medida: um bloco âmbar vai do vale ao pico.
4. O gerador de alta frequência ergue os vales: o bloco encolhe e a tensão fica quase constante, perto do mesmo pico.
"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-retificacao/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(100, 118), (194, 212), (244, 262), (312, 330)]
L, A, Z0 = 6.8, 1.45, 3.5                 # trecho, pico da tensão elevada, altura do zero
M, K, W = 4, 60, L / 4                    # meios ciclos, pontos por meio ciclo, largura de um meio ciclo
BAIXA, R, RAPIDA = .3, .15, 3             # tensão antes do transformador; ondulação final; ondinhas por meio ciclo (ímpar: o pico não muda)
DESENHA, ELEVA, VIRA, MEDE, ALISA = (4, 32), (58, 80), (138, 168), (214, 238), (284, 306)
LIGA = [36, 119, 263]                     # quadro em que cada aparelho acende
def seno(u): return math.sin(math.pi * u)
def lisa(u): return 1 - R + R * abs(math.sin(RAPIDA * math.pi * u))
def xis(k, u=0): return -L / 2 + (k + u) * W

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2.4))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca = material('porcelana', cor('#E9EDF7'), .28, 0, .6)
azul = material('azul app', AZUL, .3, 0, .6)
grafite = material('grafite', cor('#2a3042'), .35, 0, .5)
aco = material('aco', cor('#B9C4DC'), .25, .6, .3)
cobre = material('cobre', cor('#C4683A'), .3, .55, .4)
vidro = material('visor', cor('#0c1226'), .15, 0, .5)

# eixos: tensão na vertical, tempo na horizontal, na altura do zero
XV, XT = -L / 2 - .3, L / 2 + 1.25
cilindro('eixo tensao', .06, Z0 + 2, (XV, 0, (Z0 + 2) / 2), aco, 'Z', 0)
cilindro('pe', .4, .16, (XV, 0, .08), grafite, 'Z', .05); cilindro('pe aro', .28, .1, (XV, 0, .19), azul, 'Z', .03)
cilindro('eixo tempo', .06, XT - XV, ((XT + XV) / 2, 0, Z0), aco, 'X', 0)
for loc, rot in (((XV, 0, Z0 + 2.1), (0, 0, 0)), ((XT + .1, 0, Z0), (0, math.pi / 2, 0))):
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.17, radius2=.01, depth=.36, location=loc, rotation=rot); bpy.context.object.data.materials.append(aco)
    for p in bpy.context.object.data.polygons: p.use_smooth = len(p.vertices) == 4

# a onda: cada meio ciclo é uma fita com dois trilhos, presa a um eixo de giro na altura do zero
lobos = []
for k in range(M):
    sinal = 1 if k % 2 == 0 else -1
    pivo = vazio(f'meio ciclo {k}', (0, 0, Z0))
    mf, mt, ma = material(f'fita {k}', AZUL, .5, 0, .15, AZUL, .35), material(f'trilho {k}', CIANO, .3, 0, 0, CIANO, 1.3), material(f'trilho de tras {k}', AZUL, .5, 0, .15, AZUL, .35)
    us = [i / K for i in range(K + 1)]
    pecas = [(fita(f'fita {k}', [(xis(k, u), 0) for u in us], .8, .07, mf), 1)] + [(tubo(f'trilho {k} {y}', [(xis(k, u), y, 0) for u in us], .075, mt if (y < 0) == final else ma), 2) for y in (-.4, .4) for final in (sinal > 0,)]   # o trilho claro é o que acaba na frente
    formas = []
    for o, eixo in pecas:
        o.parent = pivo; o.shape_key_add(name='plana')
        for nome, curva in (('seno', seno), ('lisa', lisa)):
            kb = o.shape_key_add(name=nome, from_mix=False); kb.slider_max = 2
            for u, d in zip(us, kb.data): c = list(d.co); c[eixo] = sinal * A * curva(u); d.co = c
            formas.append((nome, kb))
    lobos.append((sinal, pivo, mf, mt, ma, [o for o, _ in pecas], formas))

# os três aparelhos, cada um no seu pedestal
aros, casas = [], []
for i, x in enumerate((-2.4, .3, 3)):
    r = vazio(f'aparelho {i}', (x, -1.2, 0)); aro = material(f'aro {i}', AZUL_ESC, .3, 0, .4, CIANO, 0)
    cilindro('pedestal', 1.02, .2, (0, 0, .1), grafite, 'Z', .06, r); cilindro('pedestal aro', .94, .1, (0, 0, .23), aro, 'Z', .03, r)
    corpo = vazio(f'corpo {i}', (0, 0, .28)); corpo.parent = r; aros.append(aro); casas.append(corpo)
trafo, ponte, gerador = casas
ferro = material('nucleo', cor('#6b7690'), .35, .5, .3)
for z in (.13, 1.27): caixa('nucleo', (1.5, .3, .26), (0, 0, z), ferro, .05, trafo)
for lado, n, r in ((-1, 3, .075), (1, 9, .043)):       # poucas espiras no primário, muitas no secundário
    caixa('perna', (.26, .3, 1.1), (lado * .6, 0, .7), ferro, .04, trafo)
    for j in range(n):
        bpy.ops.mesh.primitive_torus_add(major_radius=.29, minor_radius=r, major_segments=48, minor_segments=12, location=(lado * .6, 0, .7 + (j - (n - 1) / 2) * (.8 / n)))
        o = bpy.context.object; o.parent = trafo; o.data.materials.append(cobre); bpy.ops.object.shade_smooth()
cartao('placa', 1.62, 1.46, .16, (0, 0, .75), casca, .2, ponte, .04)
D = .54                                    # losango da ponte: as faixas (saída do diodo) ficam todas do lado direito
tubo('trilha', [(-D, -.1, .75), (0, -.1, .75 + D), (D, -.1, .75), (0, -.1, .75 - D)], .035, azul, True, ponte)
for sx in (-1, 1):
    for sz in (-1, 1):
        g = vazio('diodo', (sx * D / 2, -.17, .75 + sz * D / 2)); g.parent = ponte; g.rotation_euler.y = math.radians(45 * sx * sz)
        cilindro('diodo corpo', .125, .44, (0, 0, 0), vidro, 'X', .03, g); cilindro('diodo faixa', .131, .09, (.12, 0, 0), casca, 'X', .01, g)
for x, z in ((-D, .75), (D, .75), (0, .75 + D), (0, .75 - D)): cilindro('no', .085, .08, (x, -.12, z), azul, 'Y', .02, ponte)
caixa('gabinete', (1.5, .8, 1.46), (0, 0, .73), casca, .14, gerador, 8)
cartao('tela', 1.2, .72, .08, (0, -.4, .92), vidro, .1, gerador, .02)
luz_tela = material('tela onda', CIANO, .3, 0, 0, CIANO, .6)
tubo('onda rapida', [(-.5 + i / 160, -.46, .92 + .22 * math.sin(2 * math.pi * 9 * i / 160)) for i in range(161)], .022, luz_tela, pai=gerador)
for x in (-.42, -.18): cilindro('botao', .075, .08, (x, -.42, .32), azul, 'Y', .02, gerador)
caixa('fenda', (.5, .06, .08), (.3, -.4, .32), azul, .02, gerador)

# a ondulação: duas réguas (vale e pico) e o bloco entre elas
ambar = material('ambar', AMBAR, .35, 0, .3, AMBAR, .3)
XB, YB = L / 2 + .55, -.53
regua = [cilindro(n, .036, 1, (0, YB, Z0), ambar, 'X', 0) for n in ('vale', 'pico')]
bloco = caixa('bloco', (.5, .4, 1), (XB, YB, Z0), ambar, 0); bloco.visible_shadow = False   # a sombra apagava a seta do tempo

bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=.17); ponto = bpy.context.object; ponto.name = 'ponto'
ponto.data.materials.append(material('ponto', BRANCO, .3, 0, 0, cor('#BFE3FF'), 4)); bpy.ops.object.shade_smooth()

cam = camera(s, fstop=4)
POSES = [(1, (.2, 0, 2.72), 14, 7, 20.2), (100, (.2, 0, 2.72), 6, 8, 19.4), (118, (.2, 0, 2.72), 6, 8, 19.4), (190, (.35, 0, 2.72), -10, 10, 19.8), (212, (.35, 0, 2.72), -10, 10, 19.8),
         (242, (.2, 0, 2.72), -3, 8, 19.4), (262, (.2, 0, 2.72), -3, 8, 19.4), (308, (.2, 0, 2.72), 5, 8, 19.4), (330, (.2, 0, 2.72), 5, 8, 19.4)]

def passa(j, k): return j[0] + (j[1] - j[0]) * k / M            # quadro em que o ponto entra no meio ciclo k
def eleva(k, f): return BAIXA + (1 - BAIXA) * salta(prog(f, passa(ELEVA, k), passa(ELEVA, k) + 18), 1.1)
def vira(k, f): return suave(prog(f, passa(VIRA, k) + 2, passa(VIRA, k) + 24)) if k % 2 else 0
def alisa(f): return suave(prog(f, *ALISA))
def altura(k, u, f): t = alisa(f); return A * (eleva(k, f) * (1 - t) * seno(u) + t * lisa(u)) * (1 if k % 2 == 0 else -math.cos(math.pi * vira(k, f)))
def viaja(f, a, b, de, ate):
    t = suave(prog(f, a, b)); x, y, z = mistura(de, ate, t); return x, y - .5 * math.sin(math.pi * t), z
YP = -.75
def onde(f):                               # posição e tamanho do ponto de luz
    if f <= DESENHA[1] + 6:
        t = prog(f, *DESENHA) * M; k = min(M - 1, int(t)); return (xis(k, t - k), -.4, Z0 + altura(k, t - k, 1)), sai(prog(f, 1, 4)) * (1 - prog(f, DESENHA[1], DESENHA[1] + 6))
    for i, j in ((0, ELEVA), (1, VIRA)):
        a = LIGA[i] + 6
        if a <= f <= j[1] + 8:
            p = viaja(f, a, j[0], (casas[i].parent.location.x, YP - .9, 1.9), (xis(0), YP, Z0)) if f < j[0] else (xis(0) + L * prog(f, *j), YP, Z0)
            return p, sai(prog(f, a, a + 6)) * (1 - prog(f, j[1], j[1] + 8))
    a = LIGA[2] + 5
    return viaja(f, a, ALISA[0], (casas[2].parent.location.x, YP - .9, 1.9), (XB, YB - .3, Z0)), sai(prog(f, a, a + 6)) * (1 - prog(f, ALISA[0], ALISA[0] + 5)) if f >= a else 0

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    for k, (sinal, pivo, mf, mt, ma, pecas, formas) in enumerate(lobos):
        d = prog(f, passa(DESENHA, k), passa(DESENHA, k + 1)); v = vira(k, f); t = alisa(f)
        for o in pecas: o.hide_render = d == 0; o.data.bevel_factor_end = max(.001, d); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end')
        for nome, kb in formas: kb.value = eleva(k, f) * (1 - t) if nome == 'seno' else t; kb.keyframe_insert('value')
        pivo.rotation_euler.x = -math.pi * v; chave(pivo, 'rotation_euler')   # o de baixo sobe pela frente
        c = v if sinal < 0 else 1                                             # sentido invertido: branco; sentido único: azul
        for m, frio, vivo, q in ((mf, cor('#AEB8D0'), AZUL, .35), (mt, BRANCO, CIANO, 1.3), (ma, BRANCO, AZUL, .35 + .95 * (1 - c))):
            anima(soquete(m, 'Base Color'), mistura(frio, vivo, c)); anima(soquete(m, 'Emission Color'), mistura(frio, vivo, c)); anima(forca(m), q * (.45 + .55 * c))
    for i, (aro, corpo) in enumerate(zip(aros, casas)):
        q = f - LIGA[i]; fica = sai(prog(q, 0, 8)) * (1 - suave(prog(f, LIGA[i + 1] - 1, LIGA[i + 1] + 10)) if i < 2 else 1)
        anima(forca(aro), 1.6 * fica + 2 * max(0, impacto(q))); sz = 1 - .1 * impacto(q); corpo.scale = (sz ** -.5, sz ** -.5, sz); chave(corpo, 'scale')
    p, tam = onde(f); ponto.location = p; ponto.scale = [max(.001, tam)] * 3; chave(ponto, 'location', 'scale')
    m = suave(prog(f, MEDE[0], MEDE[0] + 14)); sobe = suave(prog(f, MEDE[0] + 8, MEDE[1])); vale = Z0 + A * (1 - R) * alisa(f); pico = Z0 + A * sobe
    for o, z in zip(regua, (vale, pico)):    # no fim, a régua recua para a onda aparecer
        x0 = xis(0) + (L + .06) * alisa(f); comp = (XB - x0) * m; o.scale.z = max(.001, comp); o.location = (x0 + comp / 2, YB, z); o.hide_render = m == 0; chave(o, 'location', 'scale', 'hide_render')
    h = max(.001, pico - vale) if sobe else .001; bloco.scale = (1, 1, h); bloco.location.z = vale + h / 2; bloco.hide_render = sobe == 0; chave(bloco, 'location', 'scale', 'hide_render')

confere_pausas(s, PAUSAS)
def faixa(f): v = [altura(k, i / K, f) / A for k in range(M) for i in range(K + 1)]; return [round(min(v), 3) + 0, round(max(v), 3)]
esperado = [[-1, 1], [0, 1], [0, 1], [1 - R, 1]]           # alternada; um só sentido, com zero; a mesma, medida; quase constante, mesmo pico
assert faixa(1) == [-BAIXA, BAIXA] and [faixa(b) for _, b in PAUSAS] == esperado, [faixa(b) for _, b in PAUSAS]
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'retificacao-de-onda.blend'), compress=True)
renderizar(s, quais, pasta)
