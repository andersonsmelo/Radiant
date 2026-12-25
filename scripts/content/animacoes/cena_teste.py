"""Testar o feixe (M32.02). Uso igual ao de cena_inverso.py: blender -b -P cena_teste.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-teste/q'][len(arg):])[:4]
FIM, PAUSAS = 318, [(44, 62), (126, 144), (208, 226), (300, 318)]
# Três lâminas iguais somam uma camada semirredutora: cada uma deixa passar a mesma fração, e as três juntas, metade.
FR = [.5 ** (n / 3) for n in range(4)]
TIRO = [8, 90, 172, 254]                 # o feixe só liga com a lâmina já parada; apaga antes de a próxima entrar
APAGA = [(b, b + 7) for _, b in PAUSAS[:3]]
GIRA = [(b + 4, b + 27) for _, b in PAUSAS[:3]]
DESCE, SOBE, META = 9, (12, 32), (284, 299)   # feixe até o medidor; barra; marca da metade e da espessura
F, K, S, D_JAN = 4.05, .8, .17, .71      # altura do foco, escala do cabeçote, abertura do feixe (tangente), distância da janela
MESA, SENSOR = .72, 1.06                 # tampo; face sensível do medidor
COL, ESP, PASSO, ZL = -2.35, .12, .17, 2.3    # coluna; espessura, passo e altura da lâmina de baixo
LADO = 1.0
D_SEN, D_LAM = F - SENSOR, F - ZL
assert S * D_LAM < LADO / 2 - .1 and S * D_SEN < .55

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((.2, 0, 1.9)); bpy.data.lights['contra ciano'].energy = 110   # a 260 estourava as lâminas à espera
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca, azul = material('porcelana cena', cor('#E9EDF7'), .28, 0, .6), material('azul cena', AZUL, .3, 0, .6)
escuro, alum = material('grafite cena', cor('#2a3042'), .35, 0, .5), material('aluminio', cor('#D5DCEA'), .32, .55, .2)

# cabeçote do kit apontado para baixo, preso por um braço à coluna (como na cena do colimador)
cab, janela = cabecote(F); cab.rotation_euler.y = math.pi / 2; cab.scale = [K] * 3
for o in list(cab.children):
    if o.name.split('.')[0] in ('coluna', 'base', 'base aro'): bpy.data.objects.remove(o)
cilindro('braco', .11, abs(COL) - .35, ((COL - .35) / 2, 0, F + .08), escuro, 'X', .02); cilindro('luva cabos', .19, .3, (-.86, 0, F + .08), azul, 'X', .05)
cilindro('coluna cena', .13, F + .4, (COL, 0, (F + .4) / 2), escuro, 'Z', .04); cilindro('luva coluna', .23, .5, (COL, 0, F + .08), azul, 'Z', .06)
cilindro('base cena', .56, .14, (COL, 0, .07), escuro, 'Z', .05); cilindro('base aro cena', .45, .08, (COL, 0, .16), azul, 'Z', .025)

# mesa, medidor e cabo
caixa('mesa', (4.9, 1.9, .16), (1.12, 0, MESA - .08), escuro, .06); caixa('mesa faixa', (4.92, 1.92, .05), (1.12, 0, MESA - .08), azul, .015)
for x in (-.75, 3.0): cilindro('perna', .13, MESA - .1, (x, 0, (MESA - .1) / 2), escuro, 'Z', .02); caixa('sapata', (.36, 1.5, .1), (x, 0, .05), azul, .04)
caixa('medidor', (1.4, 1.3, SENSOR - MESA - .02), (0, 0, (SENSOR + MESA) / 2 - .01), casca, .08); caixa('medidor faixa', (1.42, 1.32, .07), (0, 0, MESA + .1), azul, .02)
def so_emissao(nome, c, f=1):            # não pega a luz do estúdio: o brilho é o dado
    m = material(nome, (0, 0, 0, 1), 1, 0, 0, c, f); soquete(m, 'Specular IOR Level').default_value = 0; return m
APAGADO = cor('#141a2a'); sensor = so_emissao('sensor', APAGADO)
caixa('sensor moldura', (1.18, 1.1, .04), (0, 0, SENSOR - .025), escuro, .015); caixa('sensor', (2 * S * D_SEN, 2 * S * D_SEN, .04), (0, 0, SENSOR - .012), sensor, .012)

# lâminas: pousam uma sobre a outra, e a pilha engrossa; esperam giradas para trás da coluna
laminas = []
for i in range(3):
    r = vazio(f'lamina {i + 1}', (COL, 0, ZL + PASSO * i)); laminas.append(r); L = abs(COL)
    caixa('lamina', (LADO, LADO, ESP), (L, 0, 0), alum, .02, r)
    caixa('lamina braco', (L - LADO / 2 + .06, .13, .08), ((L - LADO / 2 + .06) / 2, 0, 0), azul, .025, r); cilindro('lamina cubo', .22, PASSO - .02, (0, 0, 0), azul, 'Z', .02, r)
ESPERA = [math.radians(a) for a in (84, 88, 92)]

# feixe: pirâmide com vértice no foco; abaixo da lâmina sobra só a fração que passou
v = [(x * S * d, y * S * d, -d) for d in (D_JAN, D_SEN) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [(0, 1, 2, 3), (7, 6, 5, 4)] + [(i, 4 + i, 4 + (i + 1) % 4, (i + 1) % 4) for i in range(4)])
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.location.z = F
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); me.materials.append(mf); N = nt.nodes.new
def conta(op, a, b=0):
    m = N('ShaderNodeMath'); m.operation = op
    for i, k in enumerate((a, b)):
        if hasattr(k, 'links'): nt.links.new(k, m.inputs[i])
        else: m.inputs[i].default_value = k
    return m.outputs[0]
sep, emi, out = N('ShaderNodeSeparateXYZ'), N('ShaderNodeEmission'), N('ShaderNodeOutputMaterial'); vfrente, vliga, vpassa = (N('ShaderNodeValue').outputs[0] for _ in range(3))
nt.links.new(N('ShaderNodeTexCoord').outputs['Object'], sep.inputs[0]); d = conta('MULTIPLY', sep.outputs[2], -1); abaixo = conta('GREATER_THAN', d, D_LAM)
fator = conta('ADD', conta('SUBTRACT', 1, abaixo), conta('MULTIPLY', abaixo, vpassa))
nt.links.new(conta('MULTIPLY', conta('MULTIPLY', conta('MULTIPLY', conta('DIVIDE', .85, d), fator), conta('LESS_THAN', d, vfrente)), vliga), emi.inputs[1]); emi.inputs[0].default_value = AMBAR
nt.links.new(emi.outputs[0], out.inputs['Volume'])

# mostrador: uma barra por leitura, sobre o número de lâminas que estava no feixe; altura = fração que passou
tela = vazio('mostrador', (2.42, -.1, MESA)); LT, AT, X0, ZB, H = 2.5, 2.46, -.32, .82, 1.3
cilindro('tela pe', .5, .1, (0, 0, .05), azul, 'Z', .04, tela); cilindro('tela haste', .13, .3, (0, 0, .2), escuro, 'Z', .02, tela)
cartao('tela moldura', LT, AT, .26, (0, 0, .22 + AT / 2), casca, .26, tela, .06); cartao('tela face', LT - .2, AT - .2, .06, (0, -.12, .22 + AT / 2), material('face', cor('#0c1226'), .4), .18, tela, .02)
claro, meta = so_emissao('claro', BRANCO, .8), so_emissao('meta', cor('#5FC4FF'), .75)
risco, ambar = so_emissao('risco', cor('#5a6687')), so_emissao('barra', AMBAR, .95); mini = so_emissao('mini lamina', cor('#C9D3E8'), .75); barras, pilhas = [], []
for n in range(4):
    x = X0 + .37 * n
    b = vazio(f'barra {n}', (x, -.17, ZB)); b.parent = tela; barras.append(b); cartao('barra', .27, H, .05, (0, 0, H / 2), ambar, .04, b, .008)
    p = vazio(f'pilha {n}', (x, -.165, ZB - .29)); p.parent = tela; pilhas.append(p)      # as lâminas que estavam no feixe naquela leitura
    for i in range(n): cartao(f'mini {n}', .28, .055, .03, (0, 0, .085 * i), mini, .015, p, .004)
cartao('base barras', 1.44, .03, .03, (X0 + .555, -.16, ZB - .02), risco, .01, tela, .002)
for corpo, h, m in (('1', H, claro), ('1/2', H / 2, meta)):
    texto(corpo, .36, m, (-.84, -.17, ZB + h - (.04 if h == H else 0)), tela, .012).rotation_euler.x = math.pi / 2
    for i in range(10): cartao('tracejado ' + corpo, .09, .03 if h == H else .045, .02, (X0 - .15 + .15 * i, -.215, ZB + h), m if h != H else risco, .01, tela, .002)

xc = lambda t: Vector((.7, -.25, MESA + .12)).lerp(Vector((1.95, -.2, MESA + .1)), t) + Vector((0, -.38 * math.sin(math.pi * t), -.06 * math.sin(math.pi * t)))
rota = [xc(i / 40) for i in range(41)]; tubo('cabo medidor', rota, .05, casca)
sinal = tubo('sinal', rota, .064, so_emissao('sinal', AMBAR, 1.3))

# espessura da pilha: colchete da cor da marca da metade
z0, z1, xb = ZL - ESP / 2, ZL + 2 * PASSO + ESP / 2, LADO / 2 + .1
colchete = tubo('colchete', [(xb, -LADO / 2, z0), (xb + .18, -LADO / 2, z0), (xb + .18, -LADO / 2, z1), (xb, -LADO / 2, z1)], .042, meta)

cam = camera(s, fstop=4)
A, B = ((.45, 0, 2.2), -20, 14, 15.6), ((.5, 0, 2.2), -13, 12, 15.3)
POSES = [(1, *A), (44, (.45, 0, 2.2), -17, 13, 15.4), (62, (.45, 0, 2.2), -17, 13, 15.4), (110, *B), (FIM, *B)]
tela.rotation_euler.z = math.radians(-B[1] * .8)

estado = {}
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    n = sum(f > a[1] for a in APAGA); t = f - TIRO[n]; off = next((1 - suave(prog(f, *a)) for a in APAGA if a[0] < f <= a[1]), 0)
    liga = off or (sai(prog(t, 0, 4)) if t > 0 else 0); frente = D_JAN + (D_SEN + .1 - D_JAN) * (1 if off else prog(t, 0, DESCE)); chega = off or sai(prog(t, DESCE - 1, DESCE + 5))
    vals = [(vliga, liga), (vfrente, frente), (vpassa, FR[n])]
    for k, x in vals: anima(k, x)
    estado[f] = [round(x, 4) for _, x in vals]; fx.hide_render = liga == 0; chave(fx, 'hide_render')
    anima(forca(janela), 5 * liga); anima(soquete(sensor, 'Emission Color'), (*mistura(APAGADO[:3], [c * FR[n] for c in AMBAR[:3]], chega), 1))
    for i, r in enumerate(laminas):
        r.rotation_euler.z = ESPERA[i] * (1 - suave(prog(f, *GIRA[i]))); chave(r, 'rotation_euler')
    for i, b in enumerate(barras):
        g = FR[i] * suave(prog(f - TIRO[i], *SOBE)); b.scale.z = max(.001, g); b.children[0].hide_render = g == 0; chave(b, 'scale'); chave(b.children[0], 'hide_render')
    for i, k in enumerate(pilhas[1:]):
        g = salta(prog(f, GIRA[i][1] - 3, GIRA[i][1] + 9), 1.3); k.scale = [max(.001, g)] * 3; chave(k, 'scale')
        for o in k.children: o.hide_render = g == 0; chave(o, 'hide_render')
    p = prog(t, DESCE, SOBE[0] + 8) if t > 0 and not off else 0; sinal.hide_render = not 0 < p < 1
    sinal.data.bevel_factor_start, sinal.data.bevel_factor_end = max(0, p * 1.3 - .3), min(1, max(.001, p * 1.3)); chave(sinal, 'hide_render')
    for k in ('start', 'end'): sinal.data.keyframe_insert('bevel_factor_' + k)
    q = suave(prog(f, *META)); colchete.hide_render = q == 0; chave(colchete, 'hide_render')
    colchete.data.bevel_factor_start, colchete.data.bevel_factor_end = .5 - .5 * q, .5 + .5 * q
    for k in ('start', 'end'): colchete.data.keyframe_insert('bevel_factor_' + k)
    anima(forca(meta), .75 + .4 * q + 1.0 * math.sin(math.pi * q))

confere_pausas(s, PAUSAS)
from bpy_extras.object_utils import world_to_camera_view as na_tela
for n, (a, b) in enumerate(PAUSAS):      # os nós do feixe não passam pelo Principled
    assert all(estado[f] == estado[a] for f in range(a, b + 1)) and estado[a][0] == 1, f'feixe muda ou está apagado na pausa {a}-{b}'
    s.frame_set(a); alturas = [round(x.scale.z, 4) for x in barras]; dentro = sum(abs(r.rotation_euler.z) < 1e-6 for r in laminas)
    assert alturas == [round(FR[i], 4) if i <= n else .001 for i in range(4)] and dentro == n and estado[a][2] == round(FR[n], 4)
    c = [na_tela(s, cam, o.matrix_world @ Vector(k)) for o in s.objects if o.type == 'MESH' and o.name != 'piso' and o.name != 'feixe' for k in o.bound_box]
    print('PASSO', n + 1, 'lâminas', dentro, 'leitura', alturas[n], 'quadro x', round(min(p.x for p in c), 3), round(max(p.x for p in c), 3), 'y', round(min(p.y for p in c), 3), round(max(p.y for p in c), 3))
assert alturas[3] == .5
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'teste-de-feixe.blend'), compress=True)
renderizar(s, quais, pasta)
