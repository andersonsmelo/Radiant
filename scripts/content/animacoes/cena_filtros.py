"""Realçar e suavizar (M22.02). Uso igual ao de cena_inverso.py: blender -b -P cena_filtros.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]

Uma estante com três prateleiras. Em cada uma, a borda aparece duas vezes: como imagem (a fileira de cubos-pixel) e como perfil
(a parede atrás e acima deles: posição na horizontal, valor do pixel na vertical). Os filtros são calculados de verdade sobre o original.
1. O original se monta na prateleira de cima: dois traços finos vizinhos, a transição curta e o granulado do patamar.
2. Uma cópia desce para a do meio e o realce a varre: a borda passa dos patamares dos dois lados e o granulado cresce.
3. Outra cópia desce para a de baixo e a suavização a varre: a rampa alarga, o granulado some e os dois traços viram um só.
4. A câmera abre nos três perfis e o âmbar marca o preço de cada filtro: o granulado no realce, os traços fundidos na suavização.
"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-filtros/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(62, 80), (160, 178), (258, 276), (312, 330)]
DESCE, VARRE = [None, (80, 110), (178, 208)], [(8, 42), (112, 143), (210, 241)]    # cópia; varredura (na de cima, a montagem)
MARCA = [None, (282, 298), (290, 306)]                                             # o âmbar corre pelo trecho que paga o preço

# o perfil, em valor de pixel de 0 a 1
ESCURO, CLARO, TRACO, RUIDO = .25, .71, .3, .045
TRACOS, BORDA = (2, 4), 9                                                          # os dois traços finos; o primeiro pixel do lado claro
GRAO = [0, .8, 0, 0, 0, .3, -.6, .5, 0, 0, .3, -.8, 1, -1, .9, -1, 1, -.8]
N = len(GRAO); NUCLEO = [n / 64 for n in (1, 6, 15, 20, 15, 6, 1)]; GANHO = 1.1
original = [(ESCURO if i < BORDA else CLARO) + TRACO * (i in TRACOS) + RUIDO * g for i, g in enumerate(GRAO)]
suave_ = [sum(p * original[min(N - 1, max(0, i + j - 3))] for j, p in enumerate(NUCLEO)) for i in range(N)]
realce = [o + GANHO * (o - b) for o, b in zip(original, suave_)]
FINAIS = [original, realce, suave_]
# os três perfis fazem o que a aula diz
def grao(v): return max(v[13:]) - min(v[13:])
def rampa(v): return sum(ESCURO + .04 < x < CLARO - .04 for x in v[BORDA - 2:BORDA + 2])
def vale(v): return min(v[TRACOS[0]], v[TRACOS[1]]) - v[3]
print('PERFIS', *([round(x, 3) for x in v] for v in FINAIS), sep='\n'); print('grao', *map(grao, FINAIS), 'rampa', *map(rampa, FINAIS), 'vale', *map(vale, FINAIS))
assert all(0 < x < 1 for v in FINAIS for x in v)
assert grao(realce) > 2 * grao(original) and grao(suave_) < .4 * grao(original)
assert rampa(original) == rampa(realce) == 0 and rampa(suave_) == 4
assert realce[BORDA] == max(realce) > CLARO + .12 and min(realce[7:9]) < ESCURO - .06     # sobe e desce além do patamar
assert vale(original) > .25 and vale(realce) > vale(original) and vale(suave_) <= 0                                # dois traços, depois um só

PRECO = [None, (11.6, N - 1), (.6, 5.4)]                                           # trecho em âmbar, em índice de pixel

P, A, ALT, PASSO = .56, .52, 1.86, 2.84                                            # passo e lado do pixel, altura do valor 1, entre prateleiras
LARG = N * P
ZP = [.55 + PASSO * (2 - k) for k in range(3)]                                     # topo de cada prateleira
Z0 = A + .1                                                                        # zero do perfil, acima do topo da prateleira
def xis(i): return (i - (N - 1) / 2) * P

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 3.4))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4
bpy.data.objects.remove(bpy.data.objects['contra ciano'])   # queimava a ponta esquerda das prateleiras
luz_area('frente', (0, -12, 7), (0, 0, 4), 9, 420, cor('#F3F6FF'))

grafite, azul = material('grafite', cor('#2a3042'), .35, 0, .5), material('azul app', AZUL, .3, 0, .6)
aco = material('aco', cor('#B9C4DC'), .3, .3, .3)
fantasma = material('fantasma', cor('#9FB0D8'), .5, 0, 0, cor('#9FB0D8'), .45)
portal = material('filtro', BRANCO, .3, 0, 0, cor('#BFE3FF'), 2.2)
vidro = material('vidro', BRANCO, .3, 0, 0, cor('#BFE3FF'), .5); soquete(vidro, 'Alpha').default_value = .16; vidro.surface_render_method = 'BLENDED'
ambar = material('ambar', AMBAR, .35, 0, .3, AMBAR, .75)

# a estante e os eixos: valor do pixel na vertical, posição na horizontal
XV, XF = -LARG / 2 - .2, LARG / 2 + .42
for lado in (-1, 1): caixa('poste', (.2, .2, ZP[0]), (lado * (LARG / 2 - .5), .62, ZP[0] / 2), grafite, .04)
for z in ZP:
    caixa('prateleira', (LARG + .9, 1.3, .16), (0, .05, z - .08), grafite, .05); caixa('prateleira filete', (LARG + .94, .06, .08), (0, -.6, z - .08), azul, .02)
    cilindro('eixo valor', .045, Z0 + ALT, (XV, .1, z + (Z0 + ALT) / 2), aco, 'Z', 0)
    cilindro('eixo posicao', .045, XF - XV, ((XF + XV) / 2, -.16, z + Z0), aco, 'X', 0)
    for loc, rot in (((XV, .1, z + Z0 + ALT + .1), (0, 0, 0)), ((XF + .08, -.16, z + Z0), (0, math.pi / 2, 0))):
        bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.13, radius2=.01, depth=.28, location=loc, rotation=rot); bpy.context.object.data.materials.append(aco); bpy.ops.object.shade_auto_smooth()

# a curva é linear nos valores dos pixels: cada pixel vira uma shape key
SUB = 10; XS = [i / SUB - .5 for i in range(N * SUB + 1)]
def pesos(x):
    """Quanto cada pixel pesa na altura da curva em x (índice): reta entre centros, quina arredondada, sem passar dos valores."""
    w = [0] * N
    for j in range(9):
        u = min(N - 1, max(0, x + (j - 4) * .05)); i = min(N - 2, int(u)); w[i] += (1 - u + i) / 9; w[i + 1] += (u - i) / 9
    return w
PESOS = [pesos(x) for x in XS]
def curva(v, w): return ALT * sum(a * b for a, b in zip(v, w))
def perfil(nome, de, ate, pai):
    """Parede sob a curva e trilho aceso na crista, os dois com uma shape key por pixel, de `de` até `ate`."""
    esp, n = .34, len(XS); alto = [curva(de, w) for w in PESOS]
    v = [p for x, h in zip(XS, alto) for p in ((xis(x), -esp / 2, 0), (xis(x), -esp / 2, h), (xis(x), esp / 2, h), (xis(x), esp / 2, 0))]
    fc = [(4 * i + a, 4 * i + 4 + a, 4 * i + 4 + b, 4 * i + b) for i in range(n - 1) for a, b in ((0, 1), (1, 2), (2, 3), (3, 0))] + [(0, 1, 2, 3), tuple(4 * n - 4 + j for j in (3, 2, 1, 0))]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], fc); me.update()
    parede = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(parede); me.materials.append(material(nome + ' parede', AZUL_ESC, .5, 0, .1, AZUL, .22))
    trilho = tubo(nome + ' trilho', [(xis(x), -esp / 2, h) for x, h in zip(XS, alto)], .07, material(nome + ' luz', CIANO, .3, 0, 0, CIANO, 1.3))
    formas = [[] for _ in range(N)]
    for o, passo, cristas in ((parede, 4, (1, 2)), (trilho, 1, (0,))):
        o.parent = pai; o.location.z = Z0; o.shape_key_add(name='base')
        for k in range(N):
            kb = o.shape_key_add(name=f'pixel {k}', from_mix=False); kb.slider_max = 2; formas[k].append(kb)
            for i, w in enumerate(PESOS):
                if w[k]:
                    for c in cristas: d = kb.data[passo * i + c]; q = list(d.co); q[2] += ALT * w[k] * (ate[k] - de[k]); d.co = q
    return formas

fileiras = []
for l, fim in enumerate(FINAIS):
    r = vazio(f'fileira {l}'); de = [0] * N if l == 0 else original; cubos = []
    for i in range(N):
        raiz, _, casca, lz = pixel(f'pixel {l}.{i}', 128, A); bpy.data.objects.remove(lz); raiz.parent = r; raiz.location = (xis(i), -.16, 0)
        cubos.append((raiz, casca, soquete(bpy.data.materials[f'pixel {l}.{i} tom'], 'Emission Color')))
    formas = perfil(f'perfil {l}', de, fim, r); sombra = marca = None
    if l:                                              # o original fica de referência; o trecho do preço espera para acender
        sombra = tubo(f'original {l}', [(xis(x), -.27, Z0 + curva(original, w)) for x, w in zip(XS, PESOS)], .022, fantasma, pai=r)
        a, b = PRECO[l]; marca = tubo(f'preco {l}', [(xis(x), -.18, Z0 + curva(fim, w)) for x, w in zip(XS, PESOS) if a <= x <= b], .092, ambar, pai=r)
    fileiras.append((r, de, fim, cubos, formas, sombra, marca))

filtro = vazio('filtro'); H = 2.4
arco = tubo('filtro arco', [(0, x, z + H / 2) for x, _, z in retangulo_redondo(1.1, H, .2)], .05, portal, True, filtro)
lamina = placa('filtro vidro', 1, .02, (0, 0, H / 2), vidro, .1, filtro, 0); lamina.scale = (1, 1.05, H - .05); lamina.visible_shadow = False

cam = camera(s, fstop=5.6)
ALTO, MEIO_, BAIXO, TODOS = ((0, 0, 5.75), 12, 7, 23.2), ((0, 0, 5.35), 9, 6, 24), ((0, 0, 4.4), -8, 7, 25.4), ((.05, 0, 4.42), 0, 6, 25.4)
POSES = [(1, *ALTO), (80, *ALTO), (112, *MEIO_), (178, *MEIO_), (210, *BAIXO), (276, *BAIXO), (306, *TODOS), (330, *TODOS)]

def cinza(v): return cor('#%02x%02x%02x' % ((round(255 * min(1, max(0, v))),) * 3))
def passa(l, i): a, b = VARRE[l]; return a + (b - a) * i / (N - 1)                 # quadro em que a varredura chega ao pixel
def muda(l, i, f): q = passa(l, i); return salta(prog(f, q, q + 13), 1.1)
def tinge(sock, a, t): anima(sock, mistura(a, CINZA, 2 * t) if t < .5 else mistura(CINZA, AMBAR, 2 * t - 1))   # do azul ao âmbar por um cinza: a mistura direta dá rosa

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    for l, (r, de, fim, cubos, formas, sombra, marca) in enumerate(fileiras):
        r.location = (0, 0, ZP[l])
        if l == 0: t = bpy.data.objects['perfil 0 trilho']; t.data.bevel_factor_end = min(1, max(.001, prog(f, VARRE[0][0] - 1, VARRE[0][1] + 2))); t.data.keyframe_insert('bevel_factor_end')
        if l:                                          # a cópia sai da prateleira de cima pela frente, desce e entra na sua
            t = prog(f, *DESCE[l]); r.location = (0, -1.75 * suave(prog(t, 0, .32)) * (1 - suave(prog(t, .68, 1))), ZP[0] + (ZP[l] - ZP[0]) * suave(prog(t, .14, .86)))
            for o in r.children_recursive: o.hide_render = f <= DESCE[l][0]; chave(o, 'hide_render')
            sombra.data.bevel_factor_end = max(.001, prog(f, *VARRE[l])); sombra.data.keyframe_insert('bevel_factor_end')
            if f <= VARRE[l][0]: sombra.hide_render = True; chave(sombra, 'hide_render')
            m = prog(f, *MARCA[l]); marca.hide_render = m == 0; marca.data.bevel_factor_end = max(.001, m); chave(marca, 'hide_render'); marca.data.keyframe_insert('bevel_factor_end')
        chave(r, 'location')
        for i, (raiz, casca, tom) in enumerate(cubos):
            q = passa(l, i); m = muda(l, i, f); sz = 1
            for kb in formas[i]: kb.value = m; kb.keyframe_insert('value')
            anima(tom, cinza(fim[i] if l == 0 else de[i] + (fim[i] - de[i]) * min(1, m)))
            if l == 0:                                 # na de cima, o pixel cai na prateleira e a parede sobe com ele
                raiz.location.z = 1.5 * (1 - prog(f, q - 7, q) ** 2) + quique(f - q, .08, 7); sz = max(.001, sai(prog(f, q - 7, q - 2))) if f < q else 1 - .13 * max(0, impacto(f - q, 14)); chave(raiz, 'location')
            else: sz = 1 + .1 * max(0, impacto(f - q, 14))
            raiz.scale = (sz,) * 3 if f < q else (sz ** -.5, sz ** -.5, sz); chave(raiz, 'scale')
            p = 0
            if l and PRECO[l][0] <= i <= PRECO[l][1]: a, b = MARCA[l]; c = a + (b - a) * (i - PRECO[l][0]) / (PRECO[l][1] - PRECO[l][0]); p = suave(prog(f, c - 3, c + 6))
            tinge(soquete(casca, 'Base Color'), AZUL_ESC, p); tinge(soquete(casca, 'Emission Color'), CIANO, p); anima(forca(casca), .6 * max(0, impacto(f - q)) + .15 * p)
    l = 2 if f > 178 else 1; a, b = VARRE[l]
    x = xis(0) + (xis(N - 1) - xis(0)) * (f - a) / (b - a)
    e = sai(prog(f, a - 8, a)) * (1 - suave(prog(f, b, b + 7)))
    filtro.location = (min(max(x, xis(-.6)), xis(N - .4)), 0, ZP[l] + .02); filtro.scale = (max(.001, e),) * 3; chave(filtro, 'location', 'scale')
    for o in filtro.children: o.hide_render = e < .01; chave(o, 'hide_render')

confere_pausas(s, PAUSAS)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'realce-e-suavizacao.blend'), compress=True)
renderizar(s, quais, pasta)
