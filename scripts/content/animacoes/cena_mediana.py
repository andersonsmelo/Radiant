"""Mediana em fila (M33.01). Uso igual ao de cena_inverso.py: blender -b -P cena_mediana.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-mediana/q'][len(arg):])[:4]
VALORES = [40, 40, 90, 150, 220]          # o índice é a posição final na fila
P, BASE, FIM = 1.26, .16, 288             # passo entre pedestais; altura do pedestal; quadros
PAUSAS = [(64, 82), (174, 192), (270, 288)]
assert VALORES == sorted(VALORES) and VALORES[0] == VALORES[1] and len(set(VALORES)) == 4
assert not set(VALORES) & {14, 10, 30, 17, 20, 8, 4, 24, 11}   # valores das perguntas da aula

# momento 1: quadro de pouso; momento 2: (sai, pousa); momento 3: contagem dos extremos para o centro
CAI = {0: 18, 2: 25, 3: 32, 4: 39, 1: 48}
SALTA = {4: (90, 108), 3: (97, 115), 2: (104, 122), 1: (120, 148)}
CONTA = {0: 200, 4: 200, 1: 211, 3: 211}
COLUNA = {0: 0, 1: 0, 2: 1, 3: 2, 4: 3}   # casa de cada pixel no histograma
ANEL = (222, 246)

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (2 * P, 0), True); estudio((2 * P, 0, 1))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4
grafite = material('pedestal', cor('#20242f'), .35, 0, .5)

pix, ped, moe = [], [], []
for i, v in enumerate(VALORES):
    pix.append(pixel(f'pixel {i}', v))
    r = vazio(f'pedestal {i}')
    caixa('base', (1.16, 1.16, .1), (0, 0, .05), grafite, .045, r)
    aro = material(f'aro {i}', AZUL, .55, 0, 0, CIANO, 0)
    caixa('base aro', (1.04, 1.04, .06), (0, 0, .13), aro, .025, r)
    ped.append((r, aro)); moe.append(moeda(str(v), (0, 0, 0), (0, 0, 0)))

pontos = []                                # a trilha do app entre as moedas
for k in range(4):
    for j in (.42, .58):
        mt = material('ponto', cor('#2a2e3a'), .5, 0, 0, CIANO, 0); x = (k + j) * P
        cilindro('ponto', .06, .06, (x, -1.3, .03), mt, 'Z', .025); pontos.append((x, mt, bpy.context.object))

ambar = material('anel', AMBAR, .3, 0, 0, AMBAR, 1.1)
ciano = material('colchete', CIANO, .3, 0, 0, CIANO, 1.6)
branco = material('numero', BRANCO, .35, 0, 0, BRANCO, .8)
SOBE = .42                                 # quanto o pixel do meio levita
anel = tubo('anel', (lambda p: p + p[:1])(retangulo_redondo(1.4, 1.4, .42)), .05, ambar)   # aberto: curva cíclica ignora bevel_factor
colch = []
for c in (.5, 3.5):
    w, h, r = P + .8, .3, .16
    pts = [(-w / 2, 0, -h)] + [(-w / 2 + r - r * math.cos(a), 0, r * math.sin(a) - r) for a in [math.pi / 2 * i / 10 for i in range(11)]]
    pts += [(-x, y, z) for x, y, z in reversed(pts)]
    o = tubo('colchete', pts, .04, ciano); o.location = (c * P, 0, BASE + 1.62)
    colch.append((o, texto('2', .6, branco, (c * P, 0, BASE + 2.12))))
halo = luz_area('halo', (2 * P, -.9, 1.1), (2 * P, -1.6, 0), 1, 0, AMBAR)
luz_area('preenche', (4 * P + 4, -9, 4), (3 * P, -1, .4), 4, 260, cor('#DCE6FF'))
cam = camera(s, fstop=2)
POSES = [  # quadro, alvo, azimute, elevação, distância
    (1, (1.5 * P, 0, 1.62), 36, 8, 13.6), (62, (1.5 * P, 0, .98), 20, 14, 11.8), (82, (1.5 * P, 0, .98), 20, 14, 11.8),
    (158, (2.06 * P, -.3, .66), -26, 18, 13.3), (192, (2.06 * P, -.3, .66), -26, 18, 13.3),
    (262, (2 * P, -.2, 1.12), -10, 13, 13.6), (288, (2 * P, -.2, 1.12), -10, 13, 13.6)]

def mistura(a, b, t): return tuple(p + (q - p) * t for p, q in zip(a, b))
def troca(a, b, t): return mistura(a, BRANCO, 2 * t) if t < .5 else mistura(BRANCO, b, 2 * t - 1)   # passa por um clarão, não por rosa
def na_frente(x, y): return x + .85 * y * (cam.location.x - x) / cam.location.y   # na linha de visada: a moeda fica sob o seu pixel, não sob o vizinho
def chave(o, *props):
    for p in props: o.keyframe_insert(p)
def anima(sock, v): sock.default_value = v; sock.keyframe_insert('default_value')
def base(m): return m.node_tree.nodes['Principled BSDF'].inputs['Base Color']
def impacto(q, dur=16): return math.exp(-q / 4.5) * math.cos(q * .8) * (1 - prog(q, 0, dur)) if 0 <= q < dur else 0
def quique(q, h=.13, dur=9): return 4 * h * (q / dur) * (1 - q / dur) if 0 < q < dur else 0
def agacha(f, a): return math.sin(math.pi * prog(f, a - 8, a + 1))

def estado(i, f):
    """x, altura acima do pedestal, giro e achatamento do pixel i no quadro f."""
    x, z, g, sz, vira = COLUNA[i] * P, 1.0 * (i == 1), 0, 1, 0
    c = CAI[i]
    if f < c:                                                       # os cinco já pairam à vista no quadro 1
        solta = prog(f, c - 13, c); z += (1.15 + .16 * COLUNA[i] + .15 * (i == 1) + .05 * math.sin(f / 7 + i * 2)) * (1 - solta ** 2)
        sz += .1 * solta; vira = .5 * (1 - suave(prog(f, c - 13, c - 2))) * (-1) ** i
    else: z += quique(f - c); sz -= .17 * impacto(f - c)
    if i == 0: sz -= .1 * impacto(f - CAI[1])                       # a pilha sente o segundo pixel
    if i in SALTA:
        a, b = SALTA[i]; t = prog(f, a, b); x1 = i * P
        sz -= .15 * agacha(f, a)
        if t > 0:
            alto = 1.24 if i == 1 else .62
            x += (x1 - x) * t; z = (1 - t) * (i == 1) + 4 * alto * t * (1 - t) + quique(f - b)
            sz += .09 * math.sin(math.pi * t) - .17 * impacto(f - b); g = 2 * math.pi * suave(prog(t, 0, .8)) if i == 1 else 0
    if i == 0: sz += .07 * impacto(f - SALTA[1][0])          # alívio quando o de cima sai
    if i in CONTA:
        a = CONTA[i]; sz -= .12 * agacha(f, a); z += quique(f - a, .3, 14); sz -= .12 * impacto(f - a - 14)
    if i == 2: z += SOBE * salta(prog(f, ANEL[0] - 4, ANEL[1] - 2), 1.6)
    return x, z, g, sz, vira

for f in range(1, FIM + 1):
    s.frame_set(f)
    for (a, pa, *ra), (b, pb, *rb) in zip(POSES, POSES[1:]):
        if a <= f <= b:
            t = suave(prog(f, a, b)) ** (.5 if a == 82 else 1)
            az, el, di = mistura(ra, rb, t); pose_camera(cam, mistura(pa, pb, t), az, el, di + 1.7 * math.sin(math.pi * t) * (a == 82))   # recua para a fila que cresce caber
    chave(cam, 'location', 'rotation_euler'); cam.data.dof.keyframe_insert('focus_distance')
    centro = sai(prog(f, ANEL[1] - 6, ANEL[1] + 6))
    for i in range(5):
        x, z, g, sz, vira = estado(i, f); r, giro, casca, lz = pix[i]
        r.location = (x, 0, BASE + z); r.scale = (sz ** -.5, sz ** -.5, sz); giro.rotation_euler = (vira * .5, g, vira)
        chave(r, 'location', 'scale'); chave(giro, 'rotation_euler')
        # pedestal e moeda deslizam sob o pixel; os do segundo pixel brotam na casa que se abriu
        surge = salta(prog(f, 110, 130), 1.1) if i == 1 else 1
        px = P if i == 1 else x
        rp, aro = ped[i]; rp.location = (px, 0, -.3 * (1 - surge)); rp.scale = [max(.001, surge)] * 3; chave(rp, 'location', 'scale')
        mr, face, borda, tx = moe[i]
        k = .66 * max(.001, surge); mr.scale = (k,) * 3; mr.location = (na_frente(px, -1.42), -1.42, .37 * surge)
        rola = -2 * math.pi * prog(f, *SALTA[i]) if i in (2, 3, 4) else 0
        mr.rotation_euler = (Matrix.Rotation(cam.rotation_euler.z * .6, 4, 'Z') @ Matrix.Rotation(math.radians(66), 4, 'X') @ Matrix.Rotation(rola, 4, 'Z')).to_euler('XYZ', mr.rotation_euler)
        chave(mr, 'location', 'scale', 'rotation_euler')
        ch = SALTA[1][1] if i == 1 else CAI[i]
        z1 = sai(prog(f, ch, ch + 10))
        m2 = prog(f, ANEL[1] - 3, ANEL[1] + 9) if i == 2 else 0
        for mt, frio, quente, fim in ((face, CINZA, cor('#3D6BFF'), AMBAR), (borda, cor('#262b3a'), AZUL_ESC, cor('#C87400'))):
            b = base(mt); b.default_value = troca(mistura(frio, quente, z1), fim, m2); b.keyframe_insert('default_value')
        for m, azul in ((casca, AZUL_ESC), (aro, AZUL)):
            b = base(m); b.default_value = troca(azul, AMBAR, m2); b.keyframe_insert('default_value')
        clarao = .8 * impacto(f - CAI[i], 16) + (.8 * impacto(f - SALTA[i][1], 16) if i in SALTA else 0)
        if i in CONTA: clarao += .45 * sai(prog(f, CONTA[i], CONTA[i] + 6)) + 1.1 * math.sin(math.pi * prog(f, CONTA[i], CONTA[i] + 18))
        anima(forca(casca), max(0, clarao)); anima(forca(aro), max(0, clarao))
    # a fila se lê da esquerda para a direita: a trilha acende em ordem
    frente = 4.2 * P * suave(prog(f, 140, 170))
    for x, mt, o in pontos:
        anima(forca(mt), .9 * suave(prog(frente, x, x + .3))); o.location.x = na_frente(x, o.location.y); chave(o, 'location')
    t = prog(f, *ANEL); fecha = salta(t, 1.1)
    k = 1 + .9 * (1 - fecha); anel.scale = [k] * 3; risca = suave(prog(f, ANEL[0] - 2, ANEL[0] + 9))
    anel.hide_render = risca == 0; anel.data.bevel_factor_end = max(.001, risca); chave(anel, 'hide_render'); anel.data.keyframe_insert('bevel_factor_end')
    meio = Vector((2 * P, 0, BASE + .5 + SOBE * salta(prog(f, ANEL[0] - 4, ANEL[1] - 2), 1.6)))
    anel.location = meio + (cam.location - meio).normalized() * 3.2 * (1 - suave(t)); anel.rotation_euler = (0, math.pi / 2 * (1 - sai(t)), 0)
    chave(anel, 'scale', 'location', 'rotation_euler')
    anima(forca(ambar), 1.1 + 1.6 * math.sin(math.pi * prog(f, ANEL[1] - 4, ANEL[1] + 12)))
    halo.data.energy = 55 * centro; halo.data.keyframe_insert('energy')
    d = sai(prog(f, 220, 240)); n = salta(prog(f, 230, 248), 1.6)
    for o, num in colch:
        o.data.bevel_factor_start, o.data.bevel_factor_end = .5 - .5 * d, .5 + .5 * d
        o.data.keyframe_insert('bevel_factor_start'); o.data.keyframe_insert('bevel_factor_end')
        o.hide_render = d == 0; o.keyframe_insert('hide_render')
        num.scale = [max(.001, n)] * 3; num.rotation_euler = cam.rotation_euler; chave(num, 'scale', 'rotation_euler')

for a, b in PAUSAS:   # na pausa nada se move: o app pode parar em qualquer quadro dela
    vistos = []
    for q in range(a, b + 1):
        s.frame_set(q)
        vistos.append([tuple(round(k, 4) for l in o.matrix_world for k in l) for o in s.objects] + [round(forca(m).default_value, 4) for m in bpy.data.materials if m.node_tree and 'Principled BSDF' in m.node_tree.nodes])
    mexe = [i for i, v in enumerate(vistos) if v != vistos[0]]
    assert not mexe, f'pausa {a}-{b} se move em {[a + i for i in mexe]}: {[o.name for o, p, q in zip(s.objects, vistos[0], vistos[-1]) if p != q]}'
    print('PAUSA', a, b, 'imóvel')
s.frame_set(FIM); xs = [round(r.matrix_world.translation.x / P, 3) for r, *_ in pix]
assert xs == [0, 1, 2, 3, 4], xs           # fila única em ordem, dois de cada lado do anel
s.frame_set(PAUSAS[0][0]); assert [round(r.matrix_world.translation.x / P) for r, *_ in pix] == [0, 0, 1, 2, 3]
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'mediana.blend'), compress=True)
os.makedirs(os.path.join(PASTA, pasta), exist_ok=True)
alvo = os.path.join(PASTA, pasta, 'q')
if quais == 'tudo' or '-' in quais:
    if '-' in quais: s.frame_start, s.frame_end = map(int, quais.split('-'))
    s.render.filepath = alvo; bpy.ops.render.render(animation=True)
elif quais:
    for f in map(int, quais.split(',')):
        s.frame_set(f); s.render.filepath = f'{alvo}{f:04d}.png'; bpy.ops.render.render(write_still=True)
