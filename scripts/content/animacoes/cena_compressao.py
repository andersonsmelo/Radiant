"""Compressão sem e com perda (M22.05). Uso igual ao de cena_inverso.py: blender -b -P cena_compressao.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]

Três estações iguais: a imagem (matriz de pixels) em cima, a barra do tamanho do arquivo embaixo, contra uma calha que marca o tamanho cheio.
1. O original chega fileira a fileira, e a barra enche.
2. Sem perda: uma cópia sai do original e é compactada; a barra cai para a metade.
3. A cópia volta, e cada pixel dela acende junto com o mesmo pixel do original: é idêntica.
4. Com perda forte: outra cópia; os vizinhos se juntam de 3 em 3 e ficam com um tom só, a barra cai muito mais, e na volta ficam os blocos, sem a linha clara."""
import bpy, sys, os, math
from statistics import median
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-compressao/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(54, 72), (132, 150), (200, 218), (312, 330)]
N, P, B = 9, .3, 3                             # pixels por lado, passo da grade, lado do bloco da versão com perda
XS, TAMPO = (-3.15, 0, 3.15), 2.72             # centro de cada estação; altura em que a imagem se apoia
Z0, HB = .3, 2.1                               # base e altura da barra cheia
APERTO = {1: .7, 2: .33}                       # lado da imagem compactada; a barra é a área dela: 49% e 11%
ORIGINAL = [[245 if l + c == N - 1 else round(18 + 5.2 * ((l - 4) ** 2 + (c - 4) ** 2)) for c in range(N)] for l in range(N)]    # degradê redondo e uma linha clara de um pixel
COM_PERDA = [[round(median(ORIGINAL[l // B * B + i][c // B * B + j] for i in range(B) for j in range(B))) for c in range(N)] for l in range(N)]
CELULAS = [(l, c) for l in range(N) for c in range(N)]

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2.6))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

# estações
porcelana, azul = material('porcelana', cor('#E9EDF7'), .3, 0, .5), material('azul app', AZUL, .3, 0, .6)
calha, ambar = material('calha', cor('#232a3d'), .6), material('barra', AMBAR, .4, 0, .3, AMBAR, .35)
barras, estacoes = [], []
for x in XS:
    e = vazio('estacao', (x, 0, 0)); estacoes.append(e)
    caixa('base', (2.1, 1.3, Z0), (0, 0, Z0 / 2), porcelana, .08, e); caixa('base friso', (2.12, 1.32, .07), (0, 0, .1), azul, .02, e)
    cartao('calha', 1.5, HB + .3, .2, (0, .2, Z0 + HB / 2), calha, .1, e)
    caixa('tampo', (N * P + .14, .8, .16), (0, 0, TAMPO - .08), porcelana, .06, e)
    barras.append(caixa('barra', (1.16, .5, HB), (x, -.12, 0), ambar, .06))

# um cubo-pixel do kit serve de molde; cada cópia leva a sua carcaça e o seu tom
molde, giro, _, lz = pixel('molde', 0, P * .94); bpy.data.objects.remove(lz); bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get(); inv = molde.matrix_world.inverted()
pecas = []                                                  # janela 18% maior que a do kit: na largura do celular a moldura azul encobria os blocos
for o in list(giro.children):
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(inv @ o.matrix_world @ Matrix.Scale(1 if 'corpo' in o.name else 1.18, 4)); pecas.append((me, 'corpo' in o.name)); bpy.data.objects.remove(o)
bpy.data.objects.remove(giro); bpy.data.objects.remove(molde)
def cubo(v, l, c, valor):
    raiz = vazio(f'pixel {v} {l}{c}')
    casca = material(raiz.name + ' casca', AZUL_ESC, .28, 0, .6, CIANO, 0)
    tom = material(raiz.name + ' tom', (0, 0, 0, 1), .3, 0, 0, cor('#%02x%02x%02x' % ((valor,) * 3)), 1); soquete(tom, 'Specular IOR Level').default_value = 0
    for me, corpo in pecas:
        o = bpy.data.objects.new(raiz.name, me); bpy.context.collection.objects.link(o); o.parent = raiz
        o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = casca if corpo else tom
    return raiz, casca, tom
cubos = {(v, l, c): cubo(v, l, c, ORIGINAL[l][c]) for v in range(3) for l, c in CELULAS}

cam = camera(s, fstop=4)
POSES = [(1, (-3.15, 0, 2.95), 14, 8, 17), (54, (-3.15, 0, 2.85), 6, 8, 15.2), (72, (-3.15, 0, 2.85), 6, 8, 15.2), (100, (-1.575, 0, 2.85), 2, 8, 15.4), (218, (-1.575, 0, 2.85), 2, 8, 15.4),
         (246, (0, 0, 2.85), 0, 8, 19.3), (330, (0, 0, 2.85), 0, 8, 19.3)]

SAI, VOO = {1: 74, 2: 220}, {1: 20, 2: 18}                 # a cópia deixa o original: primeira pastilha e duração do voo de cada uma
JUNTA = (248, 262)                                          # com perda: os vizinhos viram um tom só, à vista
APERTA, SOLTA = {1: (108, 128), 2: (262, 280)}, {1: (152, 172), 2: (286, 306)}
CONFERE = 174
SOBE = {1: (73, 90), 2: (219, 236)}                        # a estação da cópia sai do piso antes de a cópia chegar
pousa = lambda l: 10 + 4 * (N - 1 - l)                      # original: a fileira de baixo primeiro
parte = lambda v, l, c: SAI[v] + .5 * (l + c)
chega = lambda v, l, c: parte(v, l, c) + VOO[v]

def celula(l, c): return (c + .5 - N / 2) * P, (N - 1 - l) * P
def lugar(v, l, c, f):
    """x, y, z da base e escala do pixel."""
    x, z = celula(l, c)
    if v == 0:
        a = pousa(l); t = prog(f, a - 9, a)
        return XS[0] + x, 0, TAMPO + z + (.3 + .08 * (N - 1 - l)) * (1 - t * t) + quique(f - a, .05, 7), 1
    k = 1 + (APERTO[v] - 1) * suave(prog(f, *APERTA[v])) * (1 - suave(prog(f, *SOLTA[v])))
    if v == 2:                                              # os 3 x 3 se encostam antes do aperto
        g = .2 * suave(prog(f, *JUNTA)) * (1 - suave(prog(f, *SOLTA[2]))); cx, cz = celula(l // B * B + 1, c // B * B + 1)
        x, z = x + (cx - x) * g, z + (cz - z) * g
    t = suave(prog(f, parte(v, l, c), chega(v, l, c)))
    return XS[0] + x * k + (XS[v] - XS[0]) * t, -(.9 + .5 * (v == 2)) * math.sin(math.pi * t), TAMPO + z * k, k * (1 - .2 * (v == 2) * (g if v == 2 else 0))
def cheio(v, f):
    """Fração da barra: enche com os pixels que chegam e cai com a área da imagem compactada; a volta não mexe no arquivo."""
    if v == 0: return sum(sai(prog(f, pousa(l), pousa(l) + 5)) for l in range(N)) / N
    return sum(prog(f, chega(v, l, c) - 1, chega(v, l, c) + 3) for l, c in CELULAS) / N ** 2 * (1 + (APERTO[v] - 1) * suave(prog(f, *APERTA[v]))) ** 2

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    for v, (a, b) in SOBE.items(): estacoes[v].location.z = -2.9 * (1 - salta(prog(f, a, b), .6)); chave(estacoes[v], 'location')
    for v, b in enumerate(barras):                          # a barra vazia fica escondida dentro da base
        b.location.z = Z0 + HB * (cheio(v, f) - .5) - .04 * (cheio(v, f) == 0) + estacoes[v].location.z; chave(b, 'location')
    for (v, l, c), (raiz, casca, tom) in cubos.items():
        x, y, z, k = lugar(v, l, c, f); raiz.location, raiz.scale = (x, y, z), [k if v == 0 or f >= parte(v, l, c) else .001] * 3; chave(raiz, 'location', 'scale')
        brilho = 0 if v == 2 else 1.5 * math.sin(math.pi * prog(f, CONFERE + 1.1 * (l + c), CONFERE + 1.1 * (l + c) + 8))
        if v: brilho += .5 * math.sin(math.pi * prog(f, parte(v, l, c), chega(v, l, c)))
        anima(forca(casca), brilho)
        if v == 2: anima(soquete(tom, 'Emission Color'), cor('#%02x%02x%02x' % ((round(ORIGINAL[l][c] + (COM_PERDA[l][c] - ORIGINAL[l][c]) * suave(prog(f, *JUNTA))),) * 3)))

confere_pausas(s, PAUSAS)
def matriz(v, f):                                           # o que a cena mostra: posição na estação, tamanho e tom de cada pixel
    s.frame_set(f); r = {}
    for l, c in CELULAS:
        raiz, _, tom = cubos[v, l, c]; m = raiz.matrix_world
        r[l, c] = (round(m[0][3] - XS[v], 3), round(m[1][3], 3), round(m[2][3], 3), round(m[0][0], 3), tuple(round(q, 4) for q in soquete(tom, 'Emission Color').default_value))
    return r
for f in (*PAUSAS[2], FIM): assert matriz(1, f) == matriz(0, f), f                          # sem perda: volta idêntica, cubo a cubo
o, p = matriz(0, FIM), matriz(2, FIM)
assert all(o[k][:4] == p[k][:4] for k in o) and sum(o[k] != p[k] for k in o) > N ** 2 / 2   # com perda: mesma matriz, outros tons
assert all(p[l, c][4] == p[l // B * B, c // B * B][4] for l, c in CELULAS)                  # um tom por bloco
assert max(map(max, COM_PERDA)) < 245 - 50                                                  # a linha clara não volta
assert [round(cheio(v, FIM), 2) for v in range(3)] == [1, .49, .11] and all(cheio(v, APERTA[v][0]) > .999 for v in APERTA)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'compressao-de-imagem.blend'), compress=True)
renderizar(s, quais, pasta)
