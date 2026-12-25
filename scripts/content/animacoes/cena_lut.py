"""Histograma e curva de apresentação (M22.01). Uso igual ao de cena_inverso.py: blender -b -P cena_lut.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]

1. Os pixels caem na coluna do seu valor: pico à esquerda, grupo largo no meio, pico à direita (seta da frente = valor; seta de pé = quantos).
2. Os dois picos se apagam: ficam fora. O colchete azul abraça o grupo do meio, a faixa de interesse.
3. Sobe o painel do brilho (régua do escuro ao claro) e a curva em S se desenha sobre a mesma faixa.
4. Cada valor da faixa acende na altura da curva, desce à sua coluna e os cinzas, antes parecidos, abrem do escuro ao claro."""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-lut/q'][len(arg):])[:4]
FIM, PAUSAS = 324, [(88, 106), (156, 174), (222, 240), (306, 324)]
CONTAGENS = [6, 0, 1, 3, 4, 4, 4, 3, 1, 0, 5]          # pixels por valor: pico, vão, grupo largo, vão, pico
MEIO = range(2, 9)
A, P, PX, BASE = .7, .715, .8, .72                     # lado do cubo, passo da pilha, passo do eixo, topo da bandeja
LIM = 3.5 * PX + .06                                   # meia largura da faixa de interesse
Z0, ALT = 4.85, 2.35                                   # curva: altura do escuro e quanto sobe até o claro
def X(k): return (k - 5) * PX
def bruto(k): return 60 + 13 * k                       # cinza guardado: cresce por igual com o valor
def sig(u): return 1 / (1 + math.exp(-1.35 * u))
def curva(k): return (sig(k - 5) - sig(-3.6)) / (sig(3.6) - sig(-3.6))      # 0 a 1 na faixa
def brilho(k): return 16 + 232 * curva(k)
def cinza(v): return cor('#%02x%02x%02x' % ((round(v),) * 3))

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2.2))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

cubos = {}
for k, n in enumerate(CONTAGENS):
    for r in range(n):
        raiz, _, casca, lz = pixel(f'pixel {k}-{r}', bruto(k), A)
        bpy.data.objects.remove(lz); cubos[k, r] = (raiz, casca, bpy.data.materials[f'pixel {k}-{r} tom'])

porcelana, tinta = material('porcelana', cor('#E9EDF7'), .3, 0, .5), material('tinta', cor('#1b2338'), .45)
azul, grafite = material('azul app', AZUL, .3, 0, .5, AZUL, .15), material('grafite', cor('#2a3042'), .35, 0, .5)
def cone(loc, rot, mat, r=.17, h=.36, pai=None):
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=r, radius2=.01, depth=h, location=loc, rotation=rot); c = bpy.context.object
    c.data.materials.append(mat); bpy.ops.object.shade_auto_smooth(); c.parent = pai

# bandeja: o eixo do valor, com a seta na frente; a seta de pé é a contagem
LB = 11 * PX + .5
caixa('bandeja pe', (LB + .12, 1.4, .14), (0, 0, .07), azul, .05); caixa('bandeja', (LB, 1.24, .56), (0, 0, .4), porcelana, .09, seg=6)
cilindro('seta valor', .055, LB - 1.1, (-.15, -.63, .4), tinta, 'X', .01); cone((LB / 2 - .55, -.63, .4), (0, math.pi / 2, 0), tinta)
xa = -LB / 2 - .32; cilindro('seta contagem', .06, 4.95, (xa, 0, 2.48), porcelana, 'Z', .02); cilindro('seta contagem pe', .24, .14, (xa, 0, .07), azul, 'Z', .04); cone((xa, 0, 5.1), (0, 0, 0), porcelana)
for r in range(1, 7): cilindro('degrau', .035, .26, (xa + .1, 0, BASE + r * P), porcelana, 'X', .01)
assento = {}
for nome, a, b in (('fora esq', 0, 0), ('faixa', 2, 8), ('fora dir', 10, 10)):
    m = assento[nome] = material('assento ' + nome, AZUL, .3, 0, .5, AZUL, .15); caixa('assento ' + nome, ((b - a) * PX + .76, .92, .06), ((X(a) + X(b)) / 2, 0, BASE - .035), m, .02)

faixa = material('colchete', CIANO, .3, 0, 0, CIANO, 1.3)
zt = BASE + 4 * P + .22
colchete = tubo('colchete', [(-LIM, -.42, BASE + .04), (-LIM, -.42, zt), (LIM, -.42, zt), (LIM, -.42, BASE + .04)], .06, faixa)

# painel do brilho: sobe por trás das barras; a régua à esquerda dá o brilho de cada altura
YP = .72; painel = vazio('painel'); meio = Z0 + ALT / 2
cartao('painel moldura', 2 * LIM + 1.5, ALT + .75, .16, (-.35, YP, meio), azul, .24, painel, .05)
cartao('painel face', 2 * LIM + 1.36, ALT + .61, .1, (-.35, YP - .07, meio), material('painel face', cor('#141927'), .8), .19, painel)
for x in (-LIM + .3, LIM - .3): cilindro('painel haste', .09, 5, (x, YP + .1, 2.1), grafite, 'Z', .02, painel)
NR = 7
for i in range(NR):
    t = i / (NR - 1); m = material(f'regua {i}', (0, 0, 0, 1), .4, 0, 0, cinza(16 + 232 * t), 1); soquete(m, 'Specular IOR Level').default_value = 0
    cartao('regua', .44, ALT / (NR - 1) - .04, .1, (-LIM - .42, YP - .15, Z0 + ALT * t), m, .06, painel, .01)
ambar = material('curva', AMBAR, .35, 0, .3, AMBAR, .75)
pts = [(X(k), YP - .24, Z0 + ALT * curva(k)) for k in [1.4 + 7.2 * i / 96 for i in range(97)]]
esse = tubo('curva em S', pts, .085, ambar)

contas, fios = {}, {}
for k in MEIO:
    m = material(f'conta {k}', (0, 0, 0, 1), .3, 0, 0, cinza(brilho(k)), 1); soquete(m, 'Specular IOR Level').default_value = 0
    raiz = contas[k] = vazio(f'conta {k}', (X(k), YP - .4, Z0 + ALT * curva(k)))
    cilindro('conta aro', .2, .1, (0, .02, 0), ambar, 'Y', .03, raiz); cilindro('conta face', .14, .1, (0, -.03, 0), m, 'Y', .02, raiz)
    mf = material(f'fio {k}', CIANO, .3, 0, 0, CIANO, 1.6)
    fios[k] = tubo(f'fio {k}', [(X(k), YP - .4, Z0 + ALT * curva(k) - .2), (X(k), -.1, zt + .1), (X(k), -.1, BASE + CONTAGENS[k] * P)], .04, mf)

cam = camera(s, fstop=4)
A0, B0, C0 = ((-.3, 0, 2.75), 11, 9, 21.4), ((-.25, 0, 2.55), 5, 10, 20.4), ((-.25, 0, 3.75), 3, 7, 23.4)
POSES = [(1, *A0), (30, *A0), (84, *B0), (174, *B0), (208, *C0), (FIM, *C0)]

def pousa(k, r):                                       # primeiro o pico da esquerda, depois o grupo, depois o da direita
    return 16 + 5 * r if k == 0 else 32 + 9 * r + 2 * abs(k - 5) if k in MEIO else 54 + 5 * r
def cubo(k, r, f):
    c = pousa(k, r); z, sz = BASE + r * P, 1
    if f < c: z += 7.5 * (1 - prog(f, c - 16, c) ** 2)
    else: z += quique(f - c, .08, 7); sz -= .12 * max(0, impacto(f - c, 9))
    return z, sz
SAI = {0: (110, 126), 10: (118, 134)}
COLCH, SOBE, DESENHA = (128, 152), (176, 204), (196, 219)
def acende(k): return 244 + 6 * (k - 2)                # quadro em que a conta aparece
def muda(k, r): return acende(k) + 13 + 2 * (CONTAGENS[k] - 1 - r)        # a cor entra pelo cubo de cima
APAG, OFF = cor('#2b303e'), cor('#39404f')

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    dentro = suave(prog(f, *COLCH))
    for (k, r), (raiz, casca, tom) in cubos.items():
        z, sz = cubo(k, r, f); raiz.location, raiz.scale = (X(k), 0, z), (sz ** -.5, sz ** -.5, sz); chave(raiz, 'location', 'scale')
        for o in raiz.children_recursive: o.hide_render = f < pousa(k, r) - 16; chave(o, 'hide_render')
        clarao = .5 * max(0, impacto(f - pousa(k, r), 14))
        if k in SAI:
            q = suave(prog(f, *SAI[k])); anima(soquete(casca, 'Base Color'), mistura(AZUL_ESC, APAG, q)); anima(forca(tom), 1 - .85 * q)
        else:
            m = muda(k, r); q = suave(prog(f, m, m + 9)); clarao += .7 * math.sin(math.pi * prog(f, m - 2, m + 11)) + .35 * math.sin(math.pi * prog(f, 134, 154))
            anima(soquete(tom, 'Emission Color'), mistura(cinza(bruto(k)), cinza(brilho(k)), q))
        anima(forca(casca), clarao)
    for nome, m in assento.items():
        q = suave(prog(f, *SAI[0 if nome == 'fora esq' else 10])) if nome != 'faixa' else dentro; alvo = CIANO if nome == 'faixa' else OFF
        anima(soquete(m, 'Base Color'), mistura(AZUL, alvo, q)); anima(soquete(m, 'Emission Color'), mistura(AZUL, alvo, q)); anima(forca(m), .15 + (.45 * q if nome == 'faixa' else -.15 * q))
    for o, q in ((colchete, dentro), (esse, suave(prog(f, *DESENHA)))):
        o.hide_render = q == 0; o.data.bevel_factor_end = max(.001, q); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end')
    painel.location.z = -7.6 * (1 - sai(prog(f, *SOBE))); chave(painel, 'location')      # nasce de dentro do chão, por trás das barras
    for o in painel.children: o.hide_render = f <= SOBE[0]; chave(o, 'hide_render')
    for k in MEIO:
        a = acende(k); contas[k].scale = [max(.001, salta(prog(f, a, a + 8), 1.6))] * 3; chave(contas[k], 'scale')
        for o in contas[k].children: o.hide_render = f <= a; chave(o, 'hide_render')
        d = fios[k]; d.data.bevel_factor_end = max(.001, suave(prog(f, a + 3, a + 13))); d.data.bevel_factor_start = min(.999, suave(prog(f, a + 11, a + 21))); d.hide_render = not a + 3 < f < a + 21
        chave(d, 'hide_render'); d.data.keyframe_insert('bevel_factor_end'); d.data.keyframe_insert('bevel_factor_start')

confere_pausas(s, PAUSAS)
v = [round(brilho(k)) for k in MEIO]; c = [bruto(k) for k in MEIO]
assert v == sorted(v) and v[-1] - v[0] > 2.5 * (c[-1] - c[0]), v       # a curva abre os cinzas, sem trocar a ordem
assert max(muda(k, 0) + 11 for k in MEIO) <= PAUSAS[3][0] and max(pousa(k, r) + 14 for k, r in cubos) <= PAUSAS[0][0]
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'histograma-e-lut.blend'), compress=True)
renderizar(s, quais, pasta)
