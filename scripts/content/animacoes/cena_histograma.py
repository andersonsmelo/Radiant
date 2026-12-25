"""Barras que se agrupam (M33.05). Uso igual ao de cena_inverso.py: blender -b -P cena_histograma.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-histograma/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(80, 98), (144, 162), (254, 272), (312, 330)]
CONTAGENS, TONS = [5, 1, 4, 4], [45, 100, 160, 222]    # pixels por classe; cinza do meio de cada classe, em ordem crescente
A, P, BASE, L = .7, .715, 1.01, 1.5                    # lado do cubo, passo da pilha, topo da bandeja, largura de uma classe
S, C, H = 1.8, 2.1, L / 2 + .005                      # passo das classes soltas; centro de cada par; meia classe dentro do par
pares = [sum(CONTAGENS[:2]), sum(CONTAGENS[2:])]
assert CONTAGENS[0] == max(CONTAGENS) and CONTAGENS.count(max(CONTAGENS)) == 1 and pares[0] < pares[1]     # o pico fino acaba no par menos populoso

POUSA = [16, 25, 34, 43, 58]                           # quadro em que cada andar pousa
JUNTA, SOLDA, DESLIZA = (100, 128), 170, (172, 188)
SALTO = {(1, 0): (180, 198), (3, 3): (187, 204), (3, 2): (198, 215), (3, 1): (209, 226), (3, 0): (220, 237)}   # (classe, andar): sai, pousa; o de cima vai primeiro
ACENDE, CONTORNO = 278, (290, 308)
ANDAR = {(1, 0): 5, (3, 3): 4, (3, 2): 5, (3, 1): 6, (3, 0): 7}                                           # andar final na barra que recebe

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2.2))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

cubos = {}
for k, n in enumerate(CONTAGENS):
    for r in range(n):
        raiz, _, casca, lz = pixel(f'pixel {k}{r}', TONS[k] + (-7, 5, 0, 8, -3)[r], A)
        bpy.data.objects.remove(lz); cubos[k, r] = (raiz, casca)

porcelana, tinta = material('porcelana', cor('#E9EDF7'), .3, 0, .5), material('tinta', cor('#1b2338'), .45)
def bandeja(nome, larg):
    """Uma classe do eixo: quem alarga a classe alarga a bandeja."""
    r = vazio(nome); pe = material(nome + ' pe', AZUL, .3, 0, .5, AZUL, .15)
    caixa('pe', (larg, 1.3, .16), (0, 0, .08), pe, .05, r)
    caixa('corpo', (larg, 1.14, .8), (0, 0, .56), porcelana, .09, r, 6)
    caixa('assento', (larg - .3, .84, .06), (0, 0, .98), pe, .02, r)
    return r, pe
classes = [bandeja(f'classe {k}', L) for k in range(4)]
largas = [bandeja(f'classe larga {k}', 2 * L + .01) for k in range(2)]
def rotulos(nome, maior):
    o = [texto(str(n), .82, tinta, prof=.02) for n in range(maior + 1)]
    for t in o: t.rotation_euler.x = math.pi / 2
    return o
numeros = [rotulos(f'numero {k}', m) for k, m in enumerate((6, 1, 8, 4))]
fio = material('solda', CIANO, .3, 0, 0, CIANO, 2.2)
soldas = [tubo('solda', [(c, -.585, .2), (c, -.585, .94), (c, .4, .985)], .03, fio) for c in (-C, C)]

apagado = material('contorno', cor('#8a6430'), .4, 0, 0, AMBAR, .2); tracos = []                          # onde ficava o pico: tracejado sem brilho
w, h = A + .2, CONTAGENS[0] * P + .06
volta = [Vector(p) for p in retangulo_redondo(w, h, .16, 16)]; volta.append(volta[0])
acum = [0]
for a, b in zip(volta, volta[1:]): acum.append(acum[-1] + (b - a).length)
def no_contorno(d):
    i = next((i for i in range(len(acum) - 1) if acum[i + 1] >= d), len(acum) - 2)
    return volta[i].lerp(volta[i + 1], (d - acum[i]) / max(1e-6, acum[i + 1] - acum[i]))
NT = 30
for i in range(NT):
    t = tubo('traco', [no_contorno(acum[-1] * (i + .58 * j / 6) / NT) + Vector((-C, -A / 2 - .09, BASE + h / 2 + .01)) for j in range(7)], .034, apagado); tracos.append(t)
halo = luz_area('halo', (0, -1.3, 1.2), (0, -2.6, 0), 1.4, 0, AMBAR)

cam = camera(s, fstop=2.8)
POSES = [(1, (0, 0, 3.05), 18, 8, 19.6), (34, (0, 0, 3.05), 18, 8, 19.6), (74, (0, 0, 2.35), 13, 10, 16.6), (98, (0, 0, 2.35), 13, 10, 16.6), (136, (0, 0, 2.3), 3, 11, 16.4), (162, (0, 0, 2.3), 3, 11, 16.4),
         (236, (0, 0, 3.3), -8, 9, 21.4), (272, (0, 0, 3.3), -8, 9, 21.4), (306, (0, 0, 3.3), 0, 8, 21), (330, (0, 0, 3.3), 0, 8, 21)]

def lugar(k, f):                                       # x da classe k
    par = -C if k < 2 else C; t = suave(prog(f, *JUNTA)); lado = -1 if k % 2 == 0 else 1
    return (k - 1.5) * S * (1 - t) + (par + lado * H) * t + lado * .05 * math.sin(math.pi * prog(f, JUNTA[1], JUNTA[1] + 9))
def barra(k, f):                                       # x da pilha da classe k: a que recebe vai para o meio da classe larga
    return lugar(k, f) + (H * suave(prog(f, *DESLIZA)) if k % 2 == 0 else 0)
def cubo(k, r, f):
    """x, z da base e achatamento."""
    x, z, sz = barra(k, f), BASE + r * P, 1
    c = POUSA[r] + 2 * k * (r < 4)
    if f < c: z += (.7 + .24 * r + .04 * math.sin(f / 7 + k + r) * (1 - prog(f, c - 20, c - 12))) * (1 - prog(f, c - 12, c) ** 2)
    else: z += quique(f - c, .1, 8); sz -= .13 * max(0, impacto(f - c, 14))
    if (k, r) in SALTO:
        a, b = SALTO[k, r]; t = prog(f, a, b); z1 = BASE + ANDAR[k, r] * P; topo = z1 + .5
        if t: x += (barra(k - 1, f) - x) * suave(prog(t, .52, .88)); z = z + (topo - z) * suave(t / .55) if t < .55 else topo - .5 * prog(t, .55, 1) ** 2 + quique(f - b, .07, 7); sz -= .13 * max(0, impacto(f - b, 14))
    return x, z, sz
def pousados(k, f):                                    # quantos pixels a pilha da classe k tem agora
    n = sum(f >= POUSA[r] + 2 * k * (r < 4) for r in range(CONTAGENS[k]))
    n += sum(f >= b for (q, _), (a, b) in SALTO.items() if q == k + 1 and k % 2 == 0)
    return n - sum(f > a + 2 for (q, _), (a, b) in SALTO.items() if q == k)

def tom(sock, a, t, f):                                # do azul ao âmbar por um clarão; de volta, por um cinza apagado: a mistura direta dá rosa
    m = BRANCO if f > SOLDA + 20 or f < 100 else CINZA
    anima(sock, mistura(a, m, 2 * t) if t < .5 else mistura(m, AMBAR, 2 * t - 1))
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    pico = sai(prog(f, POUSA[4] + 2, POUSA[4] + 14)) * (1 - suave(prog(f, 163, 180)))                    # a mais alta, antes de somar
    onda = lambda n: sai(prog(f, ACENDE + 2 * n, ACENDE + 2 * n + 10))                                    # a mais alta, depois: acende de baixo para cima
    for (k, r), (raiz, casca) in cubos.items():
        x, z, sz = cubo(k, r, f); raiz.location, raiz.scale = (x, 0, z), (sz ** -.5, sz ** -.5, sz); chave(raiz, 'location', 'scale')
        andar = ANDAR.get((k, r), r); q = pico if k == 0 else onda(andar) if k > 1 else 0
        tom(soquete(casca, 'Base Color'), AZUL_ESC, q, f); tom(soquete(casca, 'Emission Color'), CIANO, q, f)
        c = [POUSA[r] + 2 * k * (r < 4)] + ([SALTO[k, r][1]] if (k, r) in SALTO else [])
        voa = math.sin(math.pi * prog(f, *SALTO[k, r])) if (k, r) in SALTO else 0
        anima(forca(casca), .5 * sum(max(0, impacto(f - b)) for b in c) + .35 * voa + .12 * q + (1.2 * math.sin(math.pi * prog(f, ACENDE + 2 * andar, ACENDE + 2 * andar + 12)) if k > 1 else 0))
    for k, (r, pe) in enumerate(classes):
        r.location.x = lugar(k, f); chave(r, 'location'); r.scale = [1 if f < SOLDA else .001] * 3; chave(r, 'scale')
        tom(soquete(pe, 'Base Color'), AZUL, pico * (k == 0), f); tom(soquete(pe, 'Emission Color'), AZUL, pico * (k == 0), f)
        anima(forca(pe), .15 + 1.2 * max(0, impacto(f - JUNTA[1])))
        for n, o in enumerate(numeros[k]):
            v = pousados(k, f); troca = next((q for q in range(12) if f - q < 1 or pousados(k, f - q) != v), 12)
            some = 1 - suave(prog(f, 163, SOLDA)) if k % 2 else 1             # classe unida, um rótulo só
            o.location = (barra(k, f), -.575, .55); o.scale = [max(.001, some * (1 + .22 * math.sin(math.pi * troca / 12))) if n == v else .001] * 3; chave(o, 'location', 'scale')
    for k, (r, pe) in enumerate(largas):
        q = onda(0) * k; r.location.x = (-C, C)[k]; r.scale = [1 if f >= SOLDA else .001] * 3; chave(r, 'location', 'scale')
        tom(soquete(pe, 'Base Color'), AZUL, q, f); tom(soquete(pe, 'Emission Color'), AZUL, q, f); anima(forca(pe), .15 + 1.6 * max(0, impacto(f - SOLDA)) if f >= SOLDA else .15)
    for o in soldas:
        o.data.bevel_factor_end = max(.001, suave(prog(f, 163, SOLDA))); o.data.bevel_factor_start = min(.999, suave(prog(f, SOLDA + 1, SOLDA + 9)))
        o.hide_render = not 163 < f < SOLDA + 9; chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end'); o.data.keyframe_insert('bevel_factor_start')
    for i, o in enumerate(tracos):
        a = CONTORNO[0] + (CONTORNO[1] - CONTORNO[0] - 4) * i / NT; q = prog(f, a, a + 4)
        o.hide_render = q == 0; o.data.bevel_factor_end = max(.001, q); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end')
    halo.location.x = barra(0, f) if f < 200 else C; halo.data.energy = 34 * (pico + onda(0)); chave(halo, 'location'); halo.data.keyframe_insert('energy')

confere_pausas(s, PAUSAS)
for f in range(1, FIM + 1):                            # nenhum pixel atravessa outro nem some
    v = [cubo(k, r, f)[:2] for k, r in cubos]
    for i, (x, z) in enumerate(v):
        for x2, z2 in v[:i]: assert abs(x - x2) > A - .01 or abs(z - z2) > A - .01, (f, x, z, x2, z2)
def pilhas(f): v = [round(cubo(k, r, f)[0], 2) for k, r in cubos]; return [v.count(x) for x in sorted(set(v))]
assert [pilhas(b) for _, b in PAUSAS] == [CONTAGENS, CONTAGENS, pares, pares], [pilhas(b) for _, b in PAUSAS]
assert [pousados(k, FIM) for k in (0, 2)] == pares and [pousados(k, 90) for k in range(4)] == CONTAGENS     # o algarismo diz a altura
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'histograma-em-cubos.blend'), compress=True)
renderizar(s, quais, pasta)
