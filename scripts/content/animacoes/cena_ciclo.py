"""Ciclo de testes (M32.01). Uso igual ao de cena_inverso.py: blender -b -P cena_ciclo.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]

O aparelho fica à esquerda; a linha do tempo sai dele. Acima de cada marco, no mostrador, está a leitura daquele teste.
1. Marco grande âmbar: o aparelho dispara, a leitura sobe, e da altura dela nasce a linha de referência, presa nas pontas.
2. Marcos pequenos: a mesma medida, duas vezes; as leituras param na linha.
3. Terceiro marco pequeno: o feixe sai mais fraco e a leitura para abaixo da linha.
4. A chave gira a porca do aparelho e vai marcar a manutenção na linha do tempo; no marco médio a leitura volta à linha."""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-ciclo/q'][len(arg):])[:4]
FIM, PAUSAS = 330, [(70, 88), (152, 170), (206, 224), (312, 330)]
AZ_MARCO, CIANO_MARCO = cor('#3D74FF'), cor('#6FE0F2')
# x, raio (proporção 38:27:13 da figura ciclo-de-testes), cor, leitura; quadros: linha do tempo chega, feixe liga, leitura sobe, feixe apaga
TESTES = [dict(x=-.72, r=.78, c=AMBAR, v=1, anda=(2, 10), liga=18, sobe=(25, 40), apaga=88),
          dict(x=.5, r=.28, c=AZ_MARCO, v=1, anda=(90, 97), liga=101, sobe=(106, 118), apaga=119),
          dict(x=1.16, r=.28, c=AZ_MARCO, v=1, anda=(121, 128), liga=132, sobe=(137, 149), apaga=170),
          dict(x=1.82, r=.28, c=AZ_MARCO, v=.55, anda=(172, 179), liga=183, sobe=(188, 202), apaga=224),
          dict(x=3.42, r=.56, c=CIANO_MARCO, v=1, anda=(272, 281), liga=288, sobe=(294, 308), apaga=999)]
NASCE_REF, PRENDE = (41, 58), (57, 66)                                   # linha de referência e as presilhas das pontas
ENTRA, GIRA, VAI = (225, 241), (243, 260), (262, 277)                     # chave: até a porca, volta, até a linha do tempo
XE, COL, F, K, S, D_JAN = -2.95, -4.2, 4.42, 1, .16, .9                 # eixo do feixe, coluna, foco, escala do cabeçote, abertura, janela
MESA, SENSOR = .86, 1.2
D_SEN = F - SENSOR
AX, X_FIM = 1.08, 4.46                                                     # altura e fim da linha do tempo
XP, LP, Z0, AP, ZB, H = 1.42, 5.75, 2.42, 2.8, 2.72, 1.78                 # mostrador: centro, largura, base, altura; pé e altura de referência das leituras

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((.2, 0, 2)); bpy.data.lights['contra ciano'].energy = 110
luz_area('frente', (1.5, -9, 4), (1.4, 0, 1.2), 4, 330, cor('#FFF8EE'))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca, azul = material('porcelana cena', cor('#E9EDF7'), .28, 0, .6), material('azul cena', AZUL, .3, 0, .6)
escuro, aco = material('grafite cena', cor('#2a3042'), .35, 0, .5), material('aco', cor('#D5DCEA'), .28, .35, .3)
tinta = material('tinta', cor('#14204a'), .5)
def so_emissao(nome, c, f=1):            # não pega a luz do estúdio: o brilho é o dado
    m = material(nome, (0, 0, 0, 1), 1, 0, 0, c, f); soquete(m, 'Specular IOR Level').default_value = 0; return m

# aparelho: cabeçote do kit apontado para baixo, preso à coluna, sobre a mesa com o medidor
cab, janela = cabecote(F); cab.location.x = XE; cab.rotation_euler.y = math.pi / 2; cab.scale = [K] * 3
for o in list(cab.children):
    if o.name.split('.')[0] in ('coluna', 'base', 'base aro'): bpy.data.objects.remove(o)
cilindro('braco', .11, XE - COL, ((COL + XE) / 2, 0, F + .08), escuro, 'X', .02)
cilindro('coluna cena', .13, F + .4, (COL, 0, (F + .4) / 2), escuro, 'Z', .04); cilindro('luva coluna', .22, .5, (COL, 0, F + .08), azul, 'Z', .06)
cilindro('base cena', .42, .14, (COL, 0, .07), escuro, 'Z', .05); cilindro('base aro cena', .33, .08, (COL, 0, .16), azul, 'Z', .025)
caixa('mesa', (1.62, 1.7, .16), (XE, 0, MESA - .08), escuro, .06); caixa('mesa faixa', (1.64, 1.72, .05), (XE, 0, MESA - .08), azul, .015)
cilindro('perna', .16, MESA - .1, (XE, 0, (MESA - .1) / 2), escuro, 'Z', .02); caixa('sapata', (1.1, 1.2, .1), (XE, 0, .05), azul, .04)
caixa('medidor', (1.36, 1.3, SENSOR - MESA - .02), (XE, 0, (SENSOR + MESA) / 2 - .01), casca, .08); caixa('medidor faixa', (1.38, 1.32, .07), (XE, 0, MESA + .1), azul, .02)
APAGADO = cor('#141a2a'); sensor = so_emissao('sensor', APAGADO)
caixa('sensor moldura', (1.18, 1.12, .04), (XE, 0, SENSOR - .025), escuro, .015); caixa('sensor', (2 * S * D_SEN, 2 * S * D_SEN, .04), (XE, 0, SENSOR - .012), sensor, .012)

# feixe: pirâmide com vértice no foco
v = [(x * S * d, y * S * d, -d) for d in (D_JAN, D_SEN) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [(0, 1, 2, 3), (7, 6, 5, 4)] + [(i, 4 + i, 4 + (i + 1) % 4, (i + 1) % 4) for i in range(4)])
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.location = (XE, 0, F)
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); me.materials.append(mf); N = nt.nodes.new
def conta(op, a, b=0):
    m = N('ShaderNodeMath'); m.operation = op
    for i, k in enumerate((a, b)):
        if hasattr(k, 'links'): nt.links.new(k, m.inputs[i])
        else: m.inputs[i].default_value = k
    return m.outputs[0]
sep, emi, out = N('ShaderNodeSeparateXYZ'), N('ShaderNodeEmission'), N('ShaderNodeOutputMaterial'); vfrente, vliga = (N('ShaderNodeValue').outputs[0] for _ in range(2))
nt.links.new(N('ShaderNodeTexCoord').outputs['Object'], sep.inputs[0]); d = conta('MULTIPLY', sep.outputs[2], -1)
nt.links.new(conta('MULTIPLY', conta('MULTIPLY', conta('DIVIDE', 1.3, d), conta('LESS_THAN', d, vfrente)), vliga), emi.inputs[1]); emi.inputs[0].default_value = AMBAR
nt.links.new(emi.outputs[0], out.inputs['Volume'])

# mostrador: uma leitura acima de cada marco
for x in (XP - 2.2, XP + 2.2): cilindro('haste mostrador', .1, Z0, (x, .35, Z0 / 2), escuro, 'Z', .02)
cartao('mostrador moldura', LP, AP, .26, (XP, .3, Z0 + AP / 2), casca, .28, None, .06)
cartao('mostrador face', LP - .22, AP - .22, .06, (XP, .17, Z0 + AP / 2), material('face', cor('#0c1226'), .4), .19, None, .02)
cartao('chao das leituras', LP - .5, .035, .03, (XP, .12, ZB - .03), so_emissao('risco', cor('#5a6687')), .01, None, .002)
YB = .11

# linha do tempo: trilho com seta, apoiado numa base, e a parte já percorrida acesa
X_INI = -1.66
caixa('base linha', (X_FIM - X_INI + .1, .8, .16), ((X_INI + X_FIM) / 2, -.35, .08), escuro, .05); caixa('base linha faixa', (X_FIM - X_INI + .12, .82, .05), ((X_INI + X_FIM) / 2, -.35, .08), azul, .015)
cinza = material('trilho', cor('#5b6684'), .4, .2, .2)
cilindro('trilho', .055, X_FIM - .3 - X_INI, ((X_INI + X_FIM - .3) / 2, -.35, AX), cinza, 'X', .01)
bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=.17, radius2=.01, depth=.34, location=(X_FIM - .15, -.35, AX), rotation=(0, math.pi / 2, 0)); bpy.context.object.data.materials.append(cinza)
for x in (X_INI, X_FIM - .42): cilindro('poste', .06, AX, (x, -.35, AX / 2), cinza, 'Z', .01)
XT = X_FIM - .42
percurso = tubo('percurso', [(X_INI + (XT - X_INI) * i / 100, -.35, AX) for i in range(101)], .072, so_emissao('percurso', cor('#DCE6FF'), .8))

for i, t in enumerate(TESTES):
    r, n = t['r'], f'marco {i + 1}'
    t['mat'] = material(n, t['c'], .3, 0, .6, t['c'], .25)
    t['marco'] = m = vazio(n, (t['x'], -.35, AX))
    cilindro(n + ' aro', r, .26, (0, 0, 0), casca, 'Y', .05, m); cilindro(n + ' face', r * .86, .1, (0, -.11, 0), t['mat'], 'Y', .025, m)
    t['leitura'] = b = vazio(f'leitura {i + 1}', (t['x'], YB, ZB))
    cartao(f'coluna {i + 1}', .4, H, .07, (0, 0, H / 2), so_emissao(f'coluna {i + 1}', t['c'], .95), .05, b, .008)
visto = tubo('visto', [(-.27, -.2, .0), (-.08, -.2, -.21), (.29, -.2, .24)], .065, tinta, pai=TESTES[0]['marco'])

# linha de referência: sai do topo da leitura do marco grande, para os dois lados, e é presa nas pontas
XR = (XP - LP / 2 + .3, XP + LP / 2 - .3); ZR = ZB + H; x0 = TESTES[0]['x']
corref = so_emissao('referencia', cor('#FFF3DC'), 1.05)
ref = [tubo('referencia ' + n, [(x0 + (x - x0) * i / 40, YB - .1, ZR) for i in range(41)], .04, corref) for n, x in (('esq', XR[0]), ('dir', XR[1]))]
presas = []
for x in XR: o = cilindro('presilha', .11, .16, (x, YB - .1, ZR), material('presilha', AMBAR, .3, 0, .6, AMBAR, .3), 'Y', .03); presas.append(o)

# cabo do medidor ao mostrador e o sinal que corre nele
P0, P1 = Vector((XE + .66, -.3, MESA + .16)), Vector((XP - LP / 2 + .12, .1, Z0 + .3))
rota = [(1 - u) ** 3 * P0 + 3 * u * (1 - u) ** 2 * (P0 + Vector((.55, -.1, -.05))) + 3 * u * u * (1 - u) * (P1 + Vector((-.55, -.1, 0))) + u ** 3 * P1 for u in [i / 40 for i in range(41)]]
tubo('cabo medidor', rota, .05, casca); sinal = tubo('sinal', rota, .068, so_emissao('sinal', AMBAR, 1.3))

# porca na tampa da ampola e chave de boca com o contorno da figura ciclo-de-testes; origem da chave = centro da boca
YP = -.92 * K - .1; PORCA = Vector((XE, YP, F + .1 * K)); E = .025
bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=6 * E / math.cos(math.pi / 6), depth=.2, location=PORCA, rotation=(math.pi / 2, 0, 0)); porca = bpy.context.object; porca.name = 'porca'; porca.data.materials.append(escuro); bpy.ops.object.transform_apply(location=False)
a0 = math.acos(6.6 / 14); cab_ = [(14 * math.cos(a), 14 * math.sin(a)) for a in [math.pi - a0 + (math.pi / 2 + a0 - .37) * i / 24 for i in range(25)]]
cabo = [(-5, -44)] + [(5 * math.cos(a), -44 + 5 * math.sin(a)) for a in [math.pi + math.pi * i / 12 for i in range(1, 12)]] + [(5, -44)]
pts = [(-6.6, 0)] + cab_ + cabo + [(-x, z) for x, z in cab_[::-1]] + [(6.6, 0), (3.8, -3.6), (-3.8, -3.6)]
c = bpy.data.curves.new('chave', 'CURVE'); c.dimensions, c.fill_mode, c.extrude, c.bevel_depth, c.bevel_resolution = '2D', 'BOTH', .045, .02, 3
sp = c.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
for p, (x, z) in zip(sp.points, pts): p.co = (x * E, (z - 3) * E, 0, 1)
c.materials.append(aco); forma = bpy.data.objects.new('chave forma', c); bpy.context.collection.objects.link(forma); forma.rotation_euler.x = math.pi / 2
ferr = vazio('chave'); forma.parent = ferr
XC = 2.52; NO_EIXO = Vector((XC + .3, -.45, AX + 1.06)); G0, G1, GF = math.radians(115), math.radians(-5), math.radians(-45)     # giro em Y: + leva o cabo para a esquerda
pingos = []
for i in range(3): o = cilindro('pontilhado', .035, .05, (XC, -.35, AX + .13 + .1 * i), so_emissao('pontilhado', cor('#DCE6FF'), .8), 'Z', .01); pingos.append(o)

cam = camera(s, fstop=5.6)
POSES = [(1, (.12, 0, 2.6), -12, 9, 18.6), (70, (.12, 0, 2.6), -8, 8, 18.2), (FIM, (.12, 0, 2.6), -8, 8, 18.2)]

def ligado(f):
    """Força do feixe, quadros desde o disparo e teste em curso."""
    t = [k for k in TESTES if f >= k['liga']]
    if not t: return 0, 0, False
    t = t[-1]; return t['v'] * sai(prog(f, t['liga'], t['liga'] + 4)) * (1 - suave(prog(f, t['apaga'], t['apaga'] + 4))), f - t['liga'], f > t['apaga']

estado = {}
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    g, q, off = ligado(f); frente = D_JAN + (D_SEN + .1 - D_JAN) * (1 if off else prog(q, 0, 6))
    luz = g ** 2.5                       # o olho comprime o brilho: a queda precisa aparecer no feixe, não só na leitura
    anima(vliga, luz); anima(vfrente, frente); estado[f] = (round(g, 4), round(frente, 4)); fx.hide_render = g == 0; chave(fx, 'hide_render')
    anima(forca(janela), 5 * luz); anima(soquete(sensor, 'Emission Color'), (*mistura(APAGADO[:3], AMBAR[:3], luz * (1 if off else prog(q, 4, 8))), 1))
    p = 0 if off else prog(q, 5, 13); sinal.hide_render = not 0 < p < 1; chave(sinal, 'hide_render')
    sinal.data.bevel_factor_start, sinal.data.bevel_factor_end = max(0, p * 1.4 - .4), min(1, max(.001, p * 1.4))
    for k in ('start', 'end'): sinal.data.keyframe_insert('bevel_factor_' + k)
    x = X_INI
    for a, b, alvo in sorted([(*t['anda'], t['x']) for t in TESTES] + [(*VAI, XC)]): x += (alvo - x) * suave(prog(f, a, b))
    percurso.data.bevel_factor_end = (x - X_INI) / (XT - X_INI); percurso.hide_render = f <= 2; percurso.data.keyframe_insert('bevel_factor_end'); chave(percurso, 'hide_render')
    for t in TESTES:
        k = salta(prog(f, t['anda'][1] - 2, t['anda'][1] + 9), 1.4); t['marco'].scale = [max(.001, k)] * 3; chave(t['marco'], 'scale')
        for o in t['marco'].children: o.hide_render = k == 0; chave(o, 'hide_render')
        anima(forca(t['mat']), .25 + .5 * math.sin(math.pi * prog(f, *t['sobe'])))
        k = t['v'] * suave(prog(f, *t['sobe'])); t['leitura'].scale.z = max(.001, k); chave(t['leitura'], 'scale'); t['leitura'].children[0].hide_render = k == 0; chave(t['leitura'].children[0], 'hide_render')
    k = suave(prog(f, *NASCE_REF))
    for o in ref: o.data.bevel_factor_end = k; o.data.keyframe_insert('bevel_factor_end'); o.hide_render = k == 0; chave(o, 'hide_render')
    k = salta(prog(f, *PRENDE), 1.6)
    for o in presas: o.scale = [max(.001, k)] * 3; o.hide_render = k == 0; chave(o, 'scale', 'hide_render')
    # chave: entra pela direita, encaixa na porca, gira com ela e pousa na linha do tempo
    e, g, w = suave(prog(f, *ENTRA)), suave(prog(f, *GIRA)), suave(prog(f, *VAI))
    boca = PORCA + Vector((0, -.02, 0)); fora = Vector((1.2, -2.4, 7.2)); giro = G0 + (G1 - G0) * g
    if w == 0: ferr.location = fora.lerp(boca, e) + Vector((0, -.35 * math.sin(math.pi * e), 0))
    else: ferr.location = boca.lerp(NO_EIXO, w) + Vector((0, -1.2 * math.sin(math.pi * w), .3 * math.sin(math.pi * w)))
    ferr.rotation_euler.y = -(giro + (GF - G1) * w); ferr.scale = [1 - .24 * w] * 3; forma.hide_render = f < ENTRA[0]; chave(ferr, 'location', 'rotation_euler', 'scale'); chave(forma, 'hide_render')
    porca.rotation_euler.y = -(G1 - G0) * g; chave(porca, 'rotation_euler')
    for i, o in enumerate(pingos): k = sai(prog(f, VAI[1] - 3 + 2 * i, VAI[1] + 3 + 2 * i)); o.scale = [max(.001, k)] * 3; o.hide_render = k == 0; chave(o, 'scale', 'hide_render')

confere_pausas(s, PAUSAS)
from bpy_extras.object_utils import world_to_camera_view as na_tela
for n, (a, b) in enumerate(PAUSAS):      # os nós do feixe não passam pelo Principled
    assert all(estado[f] == estado[a] for f in range(a, b + 1)) and estado[a][0] == [1, 1, .55, 1][n], f'feixe errado na pausa {a}-{b}: {estado[a]}'
    s.frame_set(a); feitos = [1, 3, 4, 5][n]
    assert [round(t['leitura'].scale.z, 4) for t in TESTES] == [t['v'] if i < feitos else .001 for i, t in enumerate(TESTES)]
    c = [na_tela(s, cam, o.matrix_world @ Vector(k)) for o in s.objects if o.type in ('MESH', 'CURVE') and not o.hide_render and o.name not in ('piso', 'feixe') for k in o.bound_box]
    print('PASSO', n + 1, 'quadro x', round(min(p.x for p in c), 3), round(max(p.x for p in c), 3), 'y', round(min(p.y for p in c), 3), round(max(p.y for p in c), 3))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'ciclo-de-testes.blend'), compress=True)
renderizar(s, quais, pasta)
