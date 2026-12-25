"""Do raio X ao pixel, no painel de conversão indireta (M05.01). Uso igual ao de cena_inverso.py: blender -b -P cena_detector.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-detector/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(70, 88), (148, 166), (208, 226), (312, 330)]
SINAL = [[4, 2, 1, 3], [2, 3, 4, 1], [1, 4, 3, 2]]     # raios X por ponto; fileira 0 = a da frente, a que se vê em corte
POR_RAIO, VALOR = 2, 60                                # cada raio X vira 2 de luz, que viram 2 de carga; cada raio X vale 60 no pixel
CRU = {n: 68 + 16 * n for n in range(1, 5)}            # antes do processamento: cinzas próximos
TOM = {1: 28, 2: 95, 3: 165, 4: 235}                   # depois: a mesma ordem (mais sinal, mais claro), com o contraste aberto
assert all(a[n] < a[n + 1] for a in (CRU, TOM) for n in (1, 2, 3))
P, YF, DY = 1.1, -1.1, 1.1                             # passo das colunas, y da fileira da frente, passo das fileiras
CHAO, DIODO, CRI, TOPO = 1.42, 2.98, 3.98, 4.5         # piso do poço, topo do fotodiodo, base e topo do cintilador
FACE, RB = YF - .55, .165                              # face da frente do bloco e raio de uma carga
def col(i): return (i - 1.5) * P

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (1.6, 0), True); estudio((.8, 0, 2.4))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca, azul = material('porcelana', cor('#E9EDF7'), .3, 0, .5), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)
escuro = material('fundo do poco', cor('#10131d'), .8)

# bloco de leitura, poços da fileira da frente e fotodiodos por cima
L = 4 * P + .22
caixa('pe', (L + .3, 3.7, .2), (0, 0, .1), azul, .07); caixa('base', (L, 3.3, CHAO - .18), (0, 0, (CHAO + .18) / 2), casca, .06)
caixa('miolo', (L, 2.2, DIODO - CHAO - .1), (0, .55, (CHAO + DIODO) / 2 - .05), escuro, .02)
for i in range(5): caixa('parede', (.13 if 0 < i < 4 else .15, 1.08, DIODO - CHAO - .1), (col(i) - P / 2 + (.04 if i == 0 else -.04 if i == 4 else 0), YF, (CHAO + DIODO) / 2 - .05), casca, .03)
caixa('fotodiodo', (L, 3.3, .16), (0, 0, DIODO - .08), azul, .035)
diodos = {}
for r in range(3):
    for i in range(4):
        m = material(f'diodo {r}{i}', cor('#16224a'), .35, 0, .5, CIANO, 0); diodos[r, i] = m
        caixa('diodo', (P * .84, .9, .06), (col(i), YF + r * DY, DIODO + .01), m, .025)
for lado in (-1, 1):
    for y in (-1.5, 1.5): cilindro('coluna', .06, CRI - DIODO + .06, (lado * (L / 2 - .1), y, (CRI + DIODO) / 2), aco, 'Z', .01)

# cintilador: um cristal por ponto, numa bandeja vazada
for y in (-1.66, 1.66): caixa('trilho', (L + .1, .1, .12), (0, y, CRI - .02), azul, .03)
for x in (-1, 1): caixa('trilho', (.1, 3.42, .12), (x * (L / 2), 0, CRI - .02), azul, .03)
cristais = {}
for r in range(3):
    for i in range(4):
        m = material(f'cristal {r}{i}', cor('#6F86C6'), .12, 0, 1, cor('#DDF0FF'), 0); cristais[r, i] = m
        caixa('cristal', (P * .92, DY * .92, TOPO - CRI), (col(i), YF + r * DY, (TOPO + CRI) / 2 + .03), m, .09, seg=6)

# raios X: hastes âmbar retas. A fileira de trás é mais apagada para não confundir a contagem da frente
raio_m = [material(f'raio x {r}', AMBAR, .4, 0, 0, AMBAR, k) for r, k in enumerate((2.4, .5, .3))]
raios = []
for r in range(3):
    for i, n in enumerate(SINAL[r]):
        for k in range(n):
            dx = (k - (n - 1) / 2) * .235
            o = cilindro('raio x', .052 if r == 0 else .035, .62, (0, 0, 0), raio_m[r], 'Z', .04, None, 3); raios.append((o, col(i) + dx, YF + r * DY, 54 + (7 * k + 5 * i + 3 * r) % 11))
# luz: ondinhas brancas que se abrem do cristal ao fotodiodo
luz_m = material('luz', BRANCO, .4, 0, 0, cor('#F4FFFA'), 2.6); ondas, cargas, brilhos = [], [], []
carga_m = material('carga', CIANO, .25, 0, .6, CIANO, .75)
for i, n in enumerate(SINAL[0]):
    m = material(f'clarao {i}', (0, 0, 0, 1), 1, 0, 0, cor('#CFE6FF'), .9); soquete(m, 'Alpha').default_value = 0; m.surface_render_method = 'BLENDED'; brilhos.append((m, n))
    caixa('clarao', (P * .84, .86, CRI - DIODO - .06), (col(i), YF, (CRI + DIODO) / 2), m, 0).visible_shadow = False
    for j in range(n * POR_RAIO):
        k, d = divmod(j, POR_RAIO); dx = (k - (n - 1) / 2) * .235
        o = tubo('luz', [(.055 * math.sin(4 * math.pi * t / 24), 0, .3 * (t / 24 - .5)) for t in range(25)], .024, luz_m)
        ondas.append((o, col(i) + dx * .9, (-.05, .05)[d], (.2, -.22)[d], (k * 3 + d * 5) % 7))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=RB); b = bpy.context.object; b.name = 'carga'; b.data.materials.append(carga_m); bpy.ops.object.shade_smooth()
        cargas.append((b, i, j, CHAO + RB + 2 * RB * (j // POR_RAIO) + .01))

# visores do bloco: o número cresce com a carga lida
visor, digito = material('visor', cor('#0c1226'), .25, 0, .3), material('digito', BRANCO, .4, 0, 0, BRANCO, 1)
numeros = []
for i, n in enumerate(SINAL[0]):
    cartao('visor', .98, .66, .06, (col(i), FACE - .01, .8), visor, .13)
    for k in range(1, n + 1): t = texto(str(k * VALOR), .4, digito, (col(i), FACE - .05, .8), prof=.012); t.rotation_euler.x = math.pi / 2; numeros.append((t, i, k))

# monitor: 4 x 3 pixels. A fileira da frente é a de baixo
PX, ZM, XM = .98, 2.75, 4.98
tela = vazio('monitor'); cartao('monitor corpo', 4 * PX + .42, 3 * PX + .42, .3, (0, .17, 0), casca, .22, tela, .06); cartao('monitor fundo', 4 * PX + .14, 3 * PX + .14, .06, (0, 0, 0), visor, .1, tela, .01)
cilindro('monitor coluna', .13, ZM - .3, (0, .4, -ZM / 2 + .1), aco, 'Z', .02, tela); cilindro('monitor pe', 1.15, .16, (0, .4, .08 - ZM), grafite, 'Z', .05, tela); cilindro('monitor pe aro', .95, .08, (0, .4, .19 - ZM), azul, 'Z', .03, tela)
pixels = {}
for r in range(3):
    for i in range(4):
        n = SINAL[r][i]; m = material(f'pixel {r}{i}', (0, 0, 0, 1), 1, 0, 0, FUNDO, 1); soquete(m, 'Specular IOR Level').default_value = 0
        lugar = Vector((col(i) / P * PX, -.05, (r - 1) * PX)); cartao('pixel', PX * .94, PX * .94, .05, lugar, m, .1, tela, .012)
        tm = material(f'valor {r}{i}', (0, 0, 0, 1), 1, 0, 0, BRANCO, 1); soquete(tm, 'Specular IOR Level').default_value = 0; pixels[r, i] = (m, tm, texto(str(n * VALOR), .4, tm, prof=.008), lugar, n)
def cinza(v): return cor('#%02x%02x%02x' % ((v,) * 3))
barra_m = material('varredura', CIANO, .3, 0, 0, CIANO, 2.5); barra = cartao('varredura', .09, 3 * PX + .3, .1, (0, -.13, 0), barra_m, .04, tela, .02)
# o mesmo filete cerca os visores e a fileira do monitor que veio deles
filete_m = material('filete', CIANO, .3, 0, 0, CIANO, 1.3); filetes = []
for larg, alt, r, loc, pai in ((4 * P - .04, .84, .18, (0, FACE - .03, .8), None), (4 * PX, PX, .12, (0, -.085, -PX), tela)):
    c = [Vector(p) for p in retangulo_redondo(larg, alt, r)]; o = tubo('filete', c + c[:1], .024, filete_m, pai=pai); o.location = loc; filetes.append(o)
clarao = luz_area('clarao', (0, -2.4, 3.4), (0, -.6, 2.6), 1.6, 0, BRANCO)

cam = camera(s, fstop=4)
POSES = [(1, (0, 0, 2.48), 24, 16, 18), (60, (0, 0, 2.4), 20, 14, 17.8), (88, (0, 0, 2.4), 20, 14, 17.8), (134, (0, 0, 2.25), 14, 13, 16.6), (166, (0, 0, 2.25), 14, 13, 16.6),
         (198, (0, 0, 2.15), 10, 12, 16.2), (226, (0, 0, 2.15), 10, 12, 16.2), (266, (2.3, 0, 2.4), 5, 11, 22.2), (330, (2.3, 0, 2.4), 5, 11, 22.2)]
SOME, LE, RITMO = 89, 168, 4 * 2 * RB / 32             # raios entram no cristal; começa a leitura; quanto a carga desce por quadro
VARRE = (282, 304)
def pousa(i, j): return 118 + 2.8 * j + i                # quadro em que a carga chega ao lugar
def desce(f): return RITMO * max(0, f - LE) if f < 206 else 9
def lidas(i, f): return sum(z - desce(f) < CHAO - RB * .6 for _, c, _, z in cargas if c == i) // POR_RAIO

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f); giro = cam.rotation_euler.z
    for o, x, y, c in raios:
        t = prog(f, 1, c); z = TOPO - .06 + 2.2 * (1 - (.75 * t + .25 * sai(t))) - .9 * prog(f, SOME, SOME + 12) ** 1.5
        o.location = (x, y, z + .31); o.hide_render = f > SOME + 12; chave(o, 'location', 'hide_render')
    chegou = sai(prog(f, 50, 68))
    for (r, i), m in cristais.items():
        n = SINAL[r][i]; a = .2 * n * chegou * (1 + .8 * math.sin(math.pi * prog(f, SOME, SOME + 18))) * (1 - .93 * suave(prog(f, SOME + 14, SOME + 38))); anima(forca(m), a)
    for m, n in brilhos: anima(soquete(m, 'Alpha'), .075 * n * sai(prog(f, 54, 69)) * (1 - suave(prog(f, SOME + 8, SOME + 26))))
    for o, x, tomba, dz, d in ondas:
        t = sai(prog(f, 50 + d, 63 + d)); fim = prog(f, SOME + 2 + d, SOME + 11 + d); meio = (CRI + DIODO) / 2 + dz; z = CRI - .1 + (meio - CRI + .1) * t - (meio - DIODO - .1) * fim ** 1.4
        o.location = (x + tomba * t, YF - .25, z); o.rotation_euler = (0, tomba * 3, 0)
        o.scale = [max(.001, t * (1 - prog(f, SOME + 8 + d, SOME + 11 + d)))] * 3; chave(o, 'location', 'rotation_euler', 'scale')
    for (r, i), m in diodos.items():
        n = SINAL[r][i]; g = sai(prog(f, SOME + 10, SOME + 24)); anima(forca(m), (.07 * n * g + .12 * n * math.sin(math.pi * prog(f, SOME + 10, SOME + 34))) * (1 - .8 * suave(prog(f, LE, LE + 30))))
    for o, i, j, z in cargas:
        c = pousa(i, j); alto = DIODO - .16 - RB; cai = 10 * math.sqrt((alto - z) / (alto - CHAO - RB)); t = prog(f, c - cai, c)   # todas caem com a mesma aceleração
        y = z + (alto - z) * (1 - t * t) + (quique(f - c, .06, 7) if f >= c else 0) - desce(f)
        o.location = (col(i) + (-.2, .2)[j % 2], YF - .22, y); o.scale = [max(.001, sai(prog(f, c - cai - 4, c - cai + 1)))] * 3; o.hide_render = f < c - cai - 4 or y < CHAO - RB - .05; chave(o, 'location', 'scale', 'hide_render')
    for t, i, k in numeros:
        q = lidas(i, f); troca = next((d for d in range(8) if lidas(i, f - d) != q), 8); t.scale = [(1 + .16 * math.sin(math.pi * troca / 8)) if q == k else .001] * 3; chave(t, 'scale')

    # o monitor é outra peça: entra depois da leitura, recebe os números e só então ajusta os tons
    e = prog(f, 228, 248); tela.location = (XM + 7 * (1 - sai(e)), -.3, ZM); tela.rotation_euler = (0, 0, giro); tela.scale = [1 if f >= 228 else .001] * 3; chave(tela, 'location', 'rotation_euler', 'scale')
    xb = (-2.12 + 4.24 * suave(prog(f, *VARRE))) * PX; barra.location.x = xb; barra.scale = [math.sin(math.pi * prog(f, VARRE[0] - 3, VARRE[1] + 3)) ** .4 + .001] * 3; chave(barra, 'location', 'scale')
    for (r, i), (m, tm, t, lugar, n) in pixels.items():
        a = 242 + 9 * r + 2 * (3 - i); q = prog(f, a, a + 16); w = suave(q); y = YF + r * DY      # a fileira da frente sai dos visores; as outras, do lado do bloco
        de = Vector((col(i), FACE - .09, .8)) if r == 0 else Vector((L / 2 - .3, y, .8))
        alvo = Vector((XM, -.3, ZM)) + Matrix.Rotation(giro, 3, 'Z') @ (lugar + Vector((0, -.05, 0)))
        p = de.lerp(alvo, w); p.z += .5 * math.sin(math.pi * w); p.y -= .7 * math.sin(math.pi * w); t.location = p; t.rotation_euler = (math.pi / 2, 0, giro * w)
        passou = sai(prog(f, *(lambda c: (c, c + 7))(next(g for g in range(*VARRE) if (-2.12 + 4.24 * suave(prog(g, *VARRE))) * PX >= lugar.x - .1))))
        t.scale = [max(.001, sai(prog(f, a - 1, a + 3)) * (1 - passou))] * 3; chave(t, 'location', 'rotation_euler', 'scale')
        aceso = sai(prog(f, a + 14, a + 22)); anima(soquete(m, 'Emission Color'), mistura(mistura(cor('#1a2030'), cinza(CRU[n]), aceso), cinza(TOM[n]), passou))
    for o, ini in zip(filetes, (236, 258)):
        q = suave(prog(f, ini, ini + 18)); o.hide_render = q == 0; o.data.bevel_factor_end = max(.001, q); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end')
    clarao.data.energy = 35 * math.sin(math.pi * prog(f, SOME, SOME + 24)); clarao.data.keyframe_insert('energy')

confere_pausas(s, PAUSAS)
assert [lidas(i, PAUSAS[2][0]) for i in range(4)] == SINAL[0] and all(lidas(i, LE) == 0 for i in range(4))           # o visor soma exatamente a carga que desceu
assert max(pousa(i, j) for _, i, j, _ in cargas) + 7 <= PAUSAS[1][0]
assert CHAO + 2 * RB * 4 < DIODO - .16                                                                      # a pilha mais alta cabe no poço
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'detector-convertendo.blend'), compress=True)
renderizar(s, quais, pasta)
