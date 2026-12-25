"""TR e TE (M29.02). Uso igual ao de cena_inverso.py: blender -b -P cena_trte.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]

1. O pulso de excitação, a barra amarela, sobe no começo da linha do tempo.
2. O relógio corre: o sinal começa a se desfazer, e as duas chaves se abrem a partir do pulso.
3. O sinal volta a crescer; no centro do eco, a chave curta se fecha: TE.
4. O relógio segue; só quando o pulso seguinte sobe a chave longa se fecha: TR."""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-trte/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(36, 54), (84, 102), (160, 178), (312, 330)]
PULSO1, PULSO2 = 10, 277                              # quadro em que cada barra começa a subir
W, H, Z0, X1, TE, TR = 9.5, 2.9, .42, .85, 3, 7.8     # eixo do tempo, altura do sinal, zero, x do primeiro pulso, os dois intervalos
BARRA, LB = 3.35, .44                                 # altura e largura da barra do pulso
ZTE, ZTR, GANCHO = 4.35, 6.05, .3                     # altura de cada chave e do gancho
RELOGIO = [(54, 0), (82, 1.3), (102, 1.3), (138, TE), (178, TE), (278, TR)]   # (quadro, tempo): mesma velocidade em todos os trechos, a menos de 5%
def tempo(f):
    if f <= RELOGIO[0][0]: return 0
    for (a, p), (b, q) in zip(RELOGIO, RELOGIO[1:]):
        if f <= b: return p + (q - p) * prog(f, a, b)
    return TR
FECHA_TE, FECHA_TR = 138, 284
def sinal(t): return .95 * math.exp(-max(0, t - LB / 2) / .5) + .68 * math.exp(-.5 * ((t - TE) / .4) ** 2)

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (W / 2, 0), True); estudio((W / 2, 0, 2.4))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4; s.eevee.shadow_ray_count = 3
luz_area('frente', (W / 2, -11, 6), (W / 2, 0, 2.5), 9, 520, cor('#F3F6FF'))
bpy.data.objects['contra ciano'].light_linking.receiver_collection = bpy.data.collections['contra azul exclui']   # sem mancha azul no piso

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
grafite = material('grafite', cor('#2a3042'), .35, 0, .5)
guia = material('guia', cor('#8A94B4'), .4, 0, .2, cor('#8A94B4'), .35)
onda = material('sinal', cor('#2F6BFF'), .45, 0, .15, cor('#2F6BFF'), .45)
AMARELO = cor('#FFBE1F')                              # a aula diz "a barra amarela"
ambar = [material(f'pulso {i}', AMARELO, .35, 0, .5, AMARELO, .35) for i in (1, 2)]
mat = {'TE': material('chave TE', CIANO, .35, 0, .3, CIANO, .6), 'TR': material('chave TR', BRANCO, .35, 0, .3, BRANCO, .5)}

# bandeja e eixos, como em cena_relaxacao.py: tempo na frente, intensidade no fundo
caixa('bandeja', (W + .55, 1.75, .26), (W / 2, 0, .23), grafite, .07); caixa('bandeja base', (W + .7, 1.9, .12), (W / 2, 0, .06), azul, .05)
cilindro('eixo tempo', .055, W + .25, (W / 2 + .05, -.72, Z0), casca, 'X', .01); cilindro('eixo altura', .055, H + .75, (-.08, .72, Z0 + H / 2 + .35), casca, 'Z', .01)
for loc, rot in (((W + .27, -.72, Z0), (0, math.pi / 2, 0)), ((-.08, .72, Z0 + H + .85), (0, 0, 0))):
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.16, radius2=.01, depth=.36, location=loc, rotation=rot); bpy.context.object.data.materials.append(casca); bpy.ops.object.shade_auto_smooth()

def esfera(nome, r):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r); o = bpy.context.object; o.name = nome; o.data.materials.append(casca); bpy.ops.object.shade_smooth(); return o
def coluna(nome, r, m):                               # cresce da base para cima com scale.z
    o = cilindro(nome, r, 1, (0, 0, 0), m, chanfro=0); o.data.transform(Matrix.Translation((0, 0, .5))); return o
def barra(i, x):
    r = vazio(f'pulso {i}', (x, 0, Z0 - .06)); caixa('barra', (LB, .95, BARRA), (0, 0, BARRA / 2), ambar[i - 1], .09, r, 8)
    return r, luz_area(f'clarao {i}', (x, -1.6, 1.6), (x, 0, .3), 1.2, 0, AMBAR)
barras = [barra(1, X1), barra(2, X1 + TR)]

N = 480; pts = [(X1 + TR * i / N, Z0 + .05 + H * sinal(TR * i / N)) for i in range(N + 1)]
curva = fita('sinal', pts, .62, .13, onda)
ac = [0]
for a, b in zip(pts, pts[1:]): ac.append(ac[-1] + math.dist(a, b))
conta, eco = esfera('conta', .17), esfera('centro do eco', .2)
cursor, guia1, guia_eco, guia2 = (coluna(n, r, m) for n, r, m in (('cursor', .03, casca), ('guia pulso 1', .025, guia), ('guia eco', .025, guia), ('guia pulso 2', .025, guia)))

class Chave:
    """Chave deitada que se abre a partir do pulso. O gancho da direita e o bico do meio só existem depois de fechada."""
    def __init__(self, nome, z, comp):
        self.nome, self.z, self.comp, m = nome, z, comp, mat[nome]; r, n = GANCHO, 12
        arco = [(r - r * math.cos(math.pi / 2 * i / n), -r + r * math.sin(math.pi / 2 * i / n)) for i in range(n + 1)]     # gancho: da ponta de baixo à barra
        bico = lambda i: (-(r - .02) * (1 - math.sin(math.pi / 2 * i / n)), r - r * math.cos(math.pi / 2 * i / n))
        # cada ponto é base + comprimento * fração + gancho direito + bico: tudo linear, então cabe em shape keys
        esq = [((x, zz), 0, 0, (0, 0)) for x, zz in arco] + [((-.02 * (1 - i / n), 0), .5, 0, bico(i)) for i in range(n + 1)]
        dir_ = [((.02 * (1 - i / n), 0), .5, 0, (-bico(i)[0], bico(i)[1])) for i in range(n, -1, -1)] + [((-x, 0), 1, zz, (0, 0)) for x, zz in arco[::-1]]
        self.partes = []
        for lado in (esq, dir_):
            o = tubo('chave ' + nome, [(X1 + x, 0, z + zz) for (x, zz), *_ in lado], .075, m); o.shape_key_add(name='base')
            for k, d in (('comprimento', lambda p: (comp * p[1], 0, 0)), ('gancho', lambda p: (0, 0, p[2])), ('bico', lambda p: (p[3][0], 0, p[3][1]))):
                sk = o.shape_key_add(name=k)
                for q, p in zip(sk.data, lado): q.co = Vector((X1 + p[0][0], 0, z + p[0][1])) + Vector(d(p))
            self.partes.append(o)
        self.sigla = texto(nome, 1.05, m, (X1 + comp / 2, 0, z + GANCHO + .58), prof=.07); self.sigla.rotation_euler.x = math.pi / 2
    def poe(self, t, fecha, sig):
        for o in self.partes:
            e = min(1, t / (2 * GANCHO + .1)); o.scale.x = max(.001, e); o.location.x = X1 * (1 - o.scale.x)     # curta demais para os dois arcos: nasce espremida no pulso
            o.hide_render = t <= 0; chave(o, 'hide_render', 'scale', 'location')
            for k, v in (('comprimento', min(1, max(t, 2 * GANCHO + .1) / self.comp)), ('gancho', fecha), ('bico', fecha)):
                b = o.data.shape_keys.key_blocks[k]; b.slider_max = 1.5; b.value = v; b.keyframe_insert('value')
        self.sigla.scale = [max(.001, sig)] * 3; self.sigla.hide_render = sig <= 0; chave(self.sigla, 'scale', 'hide_render')
chaves = [(Chave('TE', ZTE, TE), FECHA_TE), (Chave('TR', ZTR, TR), FECHA_TR)]

# a contraluz azul deixa o âmbar rosado e mancha a bandeja
fora = bpy.data.collections['contra azul exclui']
for o in [o for o in s.objects if o.name.startswith(('bandeja', 'barra'))]: fora.objects.link(o)
for c in fora.collection_objects: c.light_linking.link_state = 'EXCLUDE'

cam = camera(s, fstop=4)
A, B, C, D = ((1.2, 0, 2.3), 16, 10, 12.5), ((1.35, 0, 3.15), 14, 9, 16.8), ((2.1, 0, 3.2), 10, 8, 17.3), ((4.75, 0, 3.6), 6, 8, 22.8)
POSES = [(1, *A), (54, *A), (72, *B), (102, *B), (142, *C), (178, *C), (262, *D), (330, *D)]

def estica(o, x, a, b):                               # coluna de z=a até z=b
    o.location, o.scale = (x, 0, a), (1, 1, max(.001, b - a)); o.hide_render = b - a < .02; chave(o, 'location', 'scale', 'hide_render')
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    for (r, lz), q0, m in zip(barras, (PULSO1, PULSO2), ambar):
        e = salta(prog(f, q0, q0 + 13), 1); r.scale.z = max(.001, e); chave(r, 'scale'); r.children[0].hide_render = f <= q0; chave(r.children[0], 'hide_render')
        c = sai(prog(f, q0, q0 + 6)) * (1 - suave(prog(f, q0 + 8, q0 + 26))); anima(forca(m), .35 + .8 * c); lz.data.energy = 90 * c; lz.data.keyframe_insert('energy')
    t = tempo(f); x = X1 + t; i = min(int(t / TR * N), N - 1); fr = ac[i] + (ac[i + 1] - ac[i]) * (t / TR * N - i)
    curva.hide_render = t <= 0; chave(curva, 'hide_render'); curva.data.bevel_factor_end = max(.0001, fr / ac[-1]); curva.data.keyframe_insert('bevel_factor_end')
    vivo = suave(prog(f, 54, 62)) * (1 - suave(prog(f, PULSO2, PULSO2 + 5)))        # o relógio some dentro do pulso seguinte
    conta.location = (x, -.38, Z0 + .05 + H * sinal(t)); conta.scale = [max(.001, vivo)] * 3; conta.hide_render = vivo < .02; chave(conta, 'location', 'scale', 'hide_render')
    estica(cursor, x, Z0, Z0 + (ZTR - Z0) * suave(prog(f, 54, 64)) if f < PULSO2 + 5 else Z0)
    estica(guia1, X1, Z0 + BARRA, Z0 + BARRA + (ZTR - GANCHO - Z0 - BARRA) * suave(prog(f, 54, 64)))
    topo = Z0 + .05 + H * sinal(TE)
    estica(guia_eco, X1 + TE, topo, topo + (ZTE - GANCHO - topo) * (f >= FECHA_TE)); estica(guia2, X1 + TR, Z0 + BARRA, Z0 + BARRA + (ZTR - GANCHO - Z0 - BARRA) * sai(prog(f, FECHA_TR - 2, FECHA_TR + 8)))
    e = salta(prog(f, FECHA_TE, FECHA_TE + 12), 1.6); eco.location = (X1 + TE, -.38, topo); eco.scale = [max(.001, e)] * 3; eco.hide_render = f <= FECHA_TE; chave(eco, 'location', 'scale', 'hide_render')
    for c, q0 in chaves:
        c.poe(t, salta(prog(f, q0, q0 + 12), 1), salta(prog(f, q0 + 4, q0 + 17), 1.4) if f > q0 + 4 else 0)
        brilho = sai(prog(f, q0, q0 + 5)) * (1 - suave(prog(f, q0 + 6, q0 + 18))); anima(forca(mat[c.nome]), {'TE': .6, 'TR': .5}[c.nome] + .9 * brilho)

confere_pausas(s, PAUSAS)
assert all(tempo(q0) == c.comp for c, q0 in chaves) and FECHA_TR > PULSO2       # cada chave só se fecha quando o evento dela já aconteceu
assert max(range(100, 780), key=lambda i: sinal(i / 100)) == TE * 100           # o TE termina no centro do eco
v = [(q - p) / (b - a) for (a, p), (b, q) in zip(RELOGIO, RELOGIO[1:]) if q > p]; assert max(v) < 1.05 * min(v), v     # o tempo na horizontal corre sempre igual
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'linha-do-tempo-tr-te.blend'), compress=True)
renderizar(s, quais, pasta)
