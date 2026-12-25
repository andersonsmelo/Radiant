"""Relaxação T1 e T2 (M29.01). Uso igual ao de cena_inverso.py: blender -b -P cena_relaxacao.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *
from bpy_extras.object_utils import world_to_camera_view

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-relaxacao/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(56, 74), (160, 178), (246, 264), (310, 330)]
TOMBA, VOA, CORRE1 = (30, 52), (74, 102), (104, 154)          # pulso inclina; a parte transversal muda de estação; relógio do T1
CORRE2, RESTO, CORTA = (206, 240), (264, 286), (288, 304)     # relógio do T2 até o corte; o resto; o plano sobe
# mesmas curvas do diagrama relaxacao-t1-t2.ts
VAO, T1, T2, CORTE = 128, {'a': 18, 'z': 70}, {'a': 16, 'z': 80}, 48
def sobe(k, t): return 1 - math.exp(-t / T1[k])
def cai(k, t): return math.exp(-t / T2[k])
W, H, Z0 = 4, 4.7, .42                                        # tamanho do gráfico e altura do zero
GX = {'1': -5.05, '2': .7}; RX = {'1': -7.25, '2': 7.05}      # origem de cada gráfico; centro de cada par de mostradores
FAIXA = {'1': {'a': .3, 'z': -.35}, '2': {'z': .3, 'a': -.35}}   # a fita mais alta fica atrás: nenhuma cobre a outra
DZ, RAIO, L, N = {'z': 1.12, 'a': 3.75}, 1.35, 1.25, 9          # altura dos mostradores, raio, comprimento da seta cheia, setas do leque

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 1.8))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4; s.eevee.shadow_ray_count, s.eevee.motion_blur_steps = 3, 4
luz_area('frente', (0, -11, 6), (0, 0, 2), 9, 520, cor('#F3F6FF'))
bpy.data.objects['contra ciano'].light_linking.receiver_collection = bpy.data.collections['contra azul exclui']   # sem mancha azul no piso

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
grafite, tampo = material('grafite', cor('#2a3042'), .35, 0, .5), material('tampo', cor('#26304f'), .5, 0, .2)
guia = material('guia', cor('#8A94B4'), .4, 0, .2, cor('#8A94B4'), .15)
patamar = material('patamar', BRANCO, .4, 0, 0, BRANCO, .7)
VIVO = {'a': cor('#FFA114'), 'z': cor('#2F6BFF')}
tom = {k: material('tecido ' + k, c, .45, 0, .15, c, .4) for k, c in VIVO.items()}
fino = {k: material('leque ' + k, mistura(c, BRANCO, .1 if k == 'a' else .25), .45, 0, .1, c, .45) for k, c in VIVO.items()}

def seta(nome, r, mat, pai):
    """Seta da origem para +Z. Devolve uma função que ajusta o comprimento e grava a chave."""
    raiz = vazio(nome); raiz.parent = pai; cab = r * 4.4
    haste = cilindro(nome + ' haste', r, 1, (0, 0, 0), mat, chanfro=0, pai=raiz); haste.data.transform(Matrix.Translation((0, 0, .5)))
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r * 2.3, radius2=r * .25, depth=cab); cone = bpy.context.object; cone.name = nome + ' ponta'
    cone.data.transform(Matrix.Translation((0, 0, -cab / 2))); cone.parent = raiz; cone.data.materials.append(mat); bpy.ops.object.shade_auto_smooth()
    def mede(v):
        c = min(cab, .6 * v); haste.scale = (min(1, c / cab + .001),) * 2 + (max(.001, v - .95 * c),); cone.scale = [max(.001, c / cab)] * 3; cone.location.z = v
        for o in (haste, cone): o.hide_render = v < .02; chave(o, 'scale', 'location', 'hide_render')
    return raiz, mede

def abertura(v):
    """Meio-ângulo do leque de N setas igualmente espaçadas cuja soma vetorial vale `v` da soma inicial."""
    a, b = 0, math.pi * (N - 1) / N
    for _ in range(40):
        m = (a + b) / 2; soma = sum(math.cos(m * (2 * i / (N - 1) - 1)) for i in range(N)) / N
        a, b = (m, b) if soma > v else (a, m)
    return (a + b) / 2

# mostradores: disco = plano transversal; eixo com anel = direção do campo e a magnetização inteira
def mostrador(q, k):
    raiz = vazio(f'mostrador {q}{k}', (RX[q], -.1, DZ[k])); raiz.rotation_euler.x = math.radians(24)   # inclinado para a câmera ver o plano
    cilindro('disco', RAIO, .16, (0, 0, -.1), casca, chanfro=.06, pai=raiz); cilindro('disco aro', RAIO - .05, .06, (0, 0, -.01), tom[k], chanfro=.02, pai=raiz)
    cilindro('disco tampo', RAIO - .13, .06, (0, 0, .005), tampo, chanfro=.02, pai=raiz)
    cilindro('eixo', .022, L + .1, (0, 0, L / 2 + .05), guia, chanfro=0, pai=raiz)
    tubo('anel', [(.2 * math.cos(2 * math.pi * i / 48), .2 * math.sin(2 * math.pi * i / 48), L + .04) for i in range(48)], .028, guia, True, raiz)
    return raiz
mostra = {q + k: mostrador(q, k) for q in '12' for k in 'az'}
torres = {}
for q in '12':
    t = torres[q] = vazio('torre ' + q, (RX[q], .95, 0))
    caixa('torre base', (2.3, 1.9, .2), (0, -.7, .18), grafite, .07, t); caixa('torre base aro', (2.45, 2.05, .12), (0, -.7, .06), azul, .05, t)
    cilindro('torre', .12, 3.55, (0, 0, 1.85), casca, chanfro=.03, pai=t)
    for k in 'az': cilindro('torre braço', .07, 1.0, (0, -.45, DZ[k] - .2), casca, 'Y', .02, t); cilindro('torre anel', .16, .22, (0, 0, DZ[k] - .2), azul, chanfro=.05, pai=t)

PHI = math.radians(-32)                                       # para onde a magnetização tomba
longe, leque, soma, carro = {}, {}, {}, {}
for k in 'az':
    longe[k] = seta('longitudinal ' + k, .11, tom[k], mostra['1' + k])
    carro[k] = vazio('transversal ' + k); leque[k] = [seta(f'leque {k}{i}', .042, fino[k], carro[k]) for i in range(N)]; soma[k] = seta('soma ' + k, .11, tom[k], carro[k])

# o pulso: um trem de onda que chega aos dois mostradores ao mesmo tempo
onda = material('onda', CIANO, .3, 0, 0, CIANO, 1.6); ondas = []
for k in 'az':
    x0, x1 = RX['1'] - 4.6, RX['1'] - .15
    ondas.append(tubo('pulso ' + k, [(x0 + (x1 - x0) * i / 240, -.35, DZ[k] + .72 + .3 * math.sin(2 * math.pi * i / 40)) for i in range(241)], .05, onda))

# gráficos
class Grafico: pass
def grafico(q, f):
    g = Grafico(); g.raiz = vazio('grafico ' + q, (GX[q], 0, 0)); p = g.raiz
    caixa('bandeja', (W + .55, 1.75, .26), (W / 2, 0, .13 + .1), grafite, .07, p); caixa('bandeja base', (W + .7, 1.9, .12), (W / 2, 0, .06), azul, .05, p)
    # eixos: tempo na frente da bandeja, altura no fundo
    cilindro('eixo tempo', .045, W + .25, (W / 2 + .05, -.72, Z0), casca, 'X', .01, p); cilindro('eixo altura', .045, H + .3, (-.08, .72, Z0 + H / 2 + .15), casca, 'Z', .01, p)
    for loc, rot in (((W + .27, -.72, Z0), (0, math.pi / 2, 0)), ((-.08, .72, Z0 + H + .42), (0, 0, 0))):
        bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.13, radius2=.01, depth=.3, location=loc, rotation=rot); c = bpy.context.object; c.parent = p; c.data.materials.append(casca); bpy.ops.object.shade_auto_smooth()
    g.y = FAIXA[q]; g.f = f; g.fita, g.conta, g.haste = {}, {}, {}
    for k in 'az':
        pts = [(W * t / VAO, Z0 + H * f(k, t)) for t in range(VAO + 1)]
        g.fita[k] = fita(f'fita {q}{k}', pts, .46, .1, tom[k], g.y[k]); g.fita[k].parent = p
        ac = [0]
        for a, b in zip(pts, pts[1:]): ac.append(ac[-1] + math.dist(a, b))
        setattr(g, 'ac' + k, [v / ac[-1] for v in ac])
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=.15); c = g.conta[k] = bpy.context.object; c.name = f'conta {q}{k}'; c.parent = p; c.data.materials.append(casca); bpy.ops.object.shade_smooth()
        h = g.haste[k] = cilindro(f'coluna {q}{k}', .035, 1, (0, 0, 0), casca, chanfro=0, pai=p); h.data.transform(Matrix.Translation((0, 0, .5)))
    return g
def corre(g, t, contas):
    """Leva o relógio do gráfico ao tempo t; `contas` é o tamanho das contas e colunas."""
    for k in 'az':
        ac = getattr(g, 'ac' + k); i = min(int(t), VAO - 1); fr = ac[i] + (ac[i + 1] - ac[i]) * (t - i)
        o = g.fita[k]; o.hide_render = t <= 0; o.data.bevel_factor_end = max(.0001, fr); o.data.keyframe_insert('bevel_factor_end'); chave(o, 'hide_render')
        z = H * g.f(k, t); g.conta[k].location = (W * t / VAO, g.y[k] - .24, Z0 + z); g.conta[k].scale = [max(.001, contas)] * 3
        g.haste[k].location = (W * t / VAO, g.y[k] - .24, Z0 - .02); g.haste[k].scale = (max(.001, contas),) * 2 + (max(.001, z),)
        for o in (g.conta[k], g.haste[k]): o.hide_render = contas < .02; chave(o, 'hide_render')
        chave(g.conta[k], 'location', 'scale'); chave(g.haste[k], 'location', 'scale')
g1, g2 = grafico('1', sobe), grafico('2', cai)
for i in range(12): caixa('patamar', (.2, .05, .05), (.12 + i * (W - .1) / 11.5, .72, Z0 + H), patamar, .02, g1.raiz)

# o corte: mesmo instante nos dois gráficos
vidro = material('vidro', BRANCO, .3, 0, 0, BRANCO, .35); soquete(vidro, 'Alpha').default_value = .13; vidro.surface_render_method = 'BLENDED'
fio = material('fio', BRANCO, .3, 0, 0, BRANCO, .8); cortes = []; marcas = []
for g in (g1, g2):
    x = W * CORTE / VAO; r = vazio('corte', (x, 0, Z0)); r.parent = g.raiz; cortes.append(r); hh = H + .25
    placa_ = caixa('corte vidro', (.02, 1.35, hh), (0, 0, hh / 2), vidro, 0, r); placa_.visible_shadow = False
    tubo('corte fio', [(0, y, z) for y, z in ((-.68, 0), (-.68, hh), (.68, hh), (.68, 0))], .025, fio, True, r)
    for k in 'az':
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=.18, location=(x, g.y[k] - .24, Z0 + H * g.f(k, CORTE))); c = bpy.context.object; c.name = 'marca'; c.parent = g.raiz; c.data.materials.append(casca); bpy.ops.object.shade_smooth(); marcas.append(c)

# a contraluz azul deixava o âmbar rosado e manchava as bandejas
fora = bpy.data.collections['contra azul exclui']
for o in [o for o in s.objects if o.type in ('MESH', 'CURVE') and (o.name.startswith(('bandeja', 'torre base', 'disco')) or any(m.name in ('tecido a', 'leque a') for m in o.data.materials))]:
    fora.objects.link(o)
for c in fora.collection_objects: c.light_linking.link_state = 'EXCLUDE'

cam = camera(s, fstop=4)
A0, A, B, C, D = ((-8.2, 0, 2.6), 4, 9, 16.6), ((-7.2, 0, 2.55), 7, 11, 16), ((-4.7, 0, 2.6), 10, 9, 19.6), ((4.6, 0, 2.6), 10, 9, 19.6), ((-.4, 0, 2.6), 22, 10, 23)
POSES = [(1, *A0), (22, *A0), (56, *A), (74, *A), (106, *B), (178, *B), (206, *C), (264, *C), (298, *D), (330, *D)]

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    # pulso
    t = prog(f, 8, 48)
    for o in ondas: o.hide_render = not 0 < t < 1; o.data.bevel_factor_start, o.data.bevel_factor_end = max(0, 1.5 * t - .5), min(1, 1.5 * t); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_start'); o.data.keyframe_insert('bevel_factor_end')
    tomba, voa = suave(prog(f, *TOMBA)), prog(f, *VOA); t1 = VAO * prog(f, *CORRE1); t2 = CORTE * prog(f, *CORRE2) + (VAO - CORTE) * prog(f, *RESTO)
    for k in 'az':
        # a parte transversal vai para a outra estação; o que fica à esquerda recomeça do zero ao longo do campo
        a, b = mostra['1' + k], mostra['2' + k]; u = suave(voa); c = carro[k]
        a.location, b.location = (RX['1'], -.1, DZ[k]), (RX['2'], -.1, DZ[k])
        c.location = mistura(a.location, b.location, u); c.location.y -= 2.2 * math.sin(math.pi * u); c.location.z += .5 * math.sin(math.pi * u); c.rotation_euler = a.rotation_euler; chave(c, 'location', 'rotation_euler')
        v = cai(k, t2); ab = abertura(v)
        eixo = Matrix.Rotation(math.pi / 2 * tomba, 4, 'Y')
        for i, (raiz, mede) in enumerate(leque[k]):
            raiz.location.z = .1; raiz.rotation_euler = (Matrix.Rotation(PHI + ab * (2 * i / (N - 1) - 1), 4, 'Z') @ eixo).to_euler('XYZ', raiz.rotation_euler); chave(raiz, 'rotation_euler', 'location'); mede(L if t2 > 0 else 0)
        raiz, mede = soma[k]; raiz.location.z = .13; raiz.rotation_euler = (Matrix.Rotation(PHI, 4, 'Z') @ eixo).to_euler('XYZ', raiz.rotation_euler); chave(raiz, 'rotation_euler', 'location'); mede(L * v)
        longe[k][0].location.z = .04; chave(longe[k][0], 'location'); longe[k][1](L * sobe(k, t1))
    nasce = [salta(prog(f, 80, 102), .6), salta(prog(f, 182, 204), .6)]; some = 1 - suave(prog(f, 266, 286))
    for g, e, t in ((g1, nasce[0], t1), (g2, nasce[1], t2)):
        g.raiz.scale = (1, 1, max(.001, e)); chave(g.raiz, 'scale'); corre(g, t, min(1, max(0, e)) * some)
        for o in g.raiz.children_recursive:
            if not o.name.startswith(('fita', 'conta', 'coluna', 'corte')): o.hide_render = e <= .001; chave(o, 'hide_render')
    if some < 1:                                              # a estação encolhe inteira para o próprio pé
        for q, os_ in (('1', [mostra['1' + k] for k in 'az']), ('2', [mostra['2' + k] for k in 'az'] + list(carro.values()))):
            for o in os_: o.location = torres[q].location.lerp(o.location, some)
    for o in (*mostra.values(), *carro.values()): chave(o, 'location')
    for o in (*mostra.values(), *torres.values(), *carro.values()): o.scale = [max(.001, some)] * 3; chave(o, 'scale')
    if some < .02:                                            # sem poeira no quadro final
        for o in s.objects:
            if any(p in (*mostra.values(), *torres.values(), *carro.values()) for p in (o.parent, o.parent and o.parent.parent)): o.hide_render = True; chave(o, 'hide_render')
    elif f == 1:
        for o in s.objects:
            if any(p in (*mostra.values(), *torres.values()) for p in (o.parent, o.parent and o.parent.parent)): o.hide_render = False; chave(o, 'hide_render')
    p = sai(prog(f, *CORTA))
    for r in cortes:
        r.scale.z = max(.001, p); chave(r, 'scale')
        for o in r.children: o.hide_render = p == 0; chave(o, 'hide_render')
    for i, c in enumerate(marcas): c.scale = [max(.001, salta(prog(f, 294, 306), 1.6))] * 3; chave(c, 'scale')

confere_pausas(s, PAUSAS)
for k in 'az':                                                # a soma das setas do leque é a altura da fita, e o corte separa os tecidos como a aula diz
    for t in (0, 10, CORTE): m = abertura(cai(k, t)); assert abs(sum(math.cos(m * (2 * i / (N - 1) - 1)) for i in range(N)) / N - cai(k, t)) < 1e-3
assert sobe('a', CORTE) > sobe('z', CORTE) + .3 and cai('z', CORTE) > cai('a', CORTE) + .3
s.frame_set(FIM); bpy.context.view_layer.update()
for nome, g, k, t in (('T1 curto', g1, 'a', 16), ('T1 longo', g1, 'z', 84), ('Patamar', g1, None, 25), ('T2 curto', g2, 'a', 16), ('T2 longo', g2, 'z', 84)):   # posição para o item de rotular
    p = g.raiz.matrix_world @ Vector((W * t / VAO, g.y[k] - .2 if k else .72, Z0 + H * (g.f(k, t) if k else 1))); v = world_to_camera_view(s, cam, p); print(f'ROTULO {nome}: x={v.x:.4f} y={1 - v.y:.4f}')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'relaxacao-t1-t2.blend'), compress=True)
renderizar(s, quais, pasta)
