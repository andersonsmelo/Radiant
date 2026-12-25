"""Produto dose-área (M21.04). Uso igual ao de cena_inverso.py: blender -b -P cena_dap.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]

1. Campo pequeno, saída fraca: o feixe atravessa a câmara presa ao colimador, e o mostrador sobe um bloco.
2. Mesma saída (uma lâmpada), campo aberto para quatro vezes a área: o mostrador sobe quatro blocos.
3. O campo volta ao tamanho pequeno e a saída sobe para quatro lâmpadas: o mostrador sobe os mesmos quatro blocos.
4. A linha une as duas leituras iguais, sobre campos opostos: grande e fraco, pequeno e forte.
Âmbar é radiação (brilho = quanto chega a cada ponto); ciano é o indicador do equipamento."""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-dap/q'][len(arg):])[:4]
FIM, PAUSAS = 322, [(46, 64), (146, 164), (260, 278), (304, 322)]
LADO, SAIDA = [1, 2, 1], [1, 1, 4]       # por exposição: lado do campo e saída do tubo, relativos à primeira
LEITURA = [l * l * q for l, q in zip(LADO, SAIDA)]
assert LEITURA == [1, 4, 4]              # mesma saída e campo maior: sobe; casos opostos: igual
TIRO = [10, 102, 222]                    # o feixe só liga com o campo e a saída já ajustados
APAGA, CAMPO, LIGA_SAIDA = [(64, 71), (164, 171)], [(75, 97), (175, 195)], 200
DESCE, SOBE, IGUAL = 9, (10, 34), (280, 298)
F, K, S, D_JAN = 4.05, .8, .142, .71     # altura do foco, escala do cabeçote, tangente do campo pequeno, distância da janela
MESA, PLACA, D_CAM = .72, .98, 1.02      # tampo; face da placa; distância do foco à câmara
COL, D_PL = -2.05, F - PLACA
assert 2 * S * D_PL < 1.0 and 2 * S * D_CAM < .45      # o campo grande cabe na placa e na câmara

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((.4, 0, 1.9)); bpy.data.lights['contra ciano'].energy = 110
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca, azul = material('porcelana cena', cor('#E9EDF7'), .28, 0, .6), material('azul cena', AZUL, .3, 0, .6)
escuro = material('grafite cena', cor('#2a3042'), .35, 0, .5)
def so_emissao(nome, c, f=1):            # não pega a luz do estúdio: o brilho é o dado
    m = material(nome, (0, 0, 0, 1), 1, 0, 0, c, f); soquete(m, 'Specular IOR Level').default_value = 0; return m
def tom(q): return (*[c * q for c in AMBAR[:3]], 1)    # brilho linear proporcional à saída

# cabeçote do kit apontado para baixo, preso por um braço à coluna (como na cena do teste do feixe)
cab, janela = cabecote(F); cab.rotation_euler.y = math.pi / 2; cab.scale = [K] * 3
for o in list(cab.children):
    n = o.name.split('.')[0]
    if n in ('coluna', 'base', 'base aro'): bpy.data.objects.remove(o)
    elif n in ('moldura', 'janela'): o.scale = (1, 1.2, 1.2)
cilindro('braco', .11, abs(COL) - .35, ((COL - .35) / 2, 0, F + .08), escuro, 'X', .02); cilindro('luva cabos', .19, .3, (-.86, 0, F + .08), azul, 'X', .05)
cilindro('coluna cena', .13, F + .4, (COL, 0, (F + .4) / 2), escuro, 'Z', .04); cilindro('luva coluna', .23, .5, (COL, 0, F + .08), azul, 'Z', .06)
cilindro('base cena', .5, .14, (COL, 0, .07), escuro, 'Z', .05); cilindro('base aro cena', .4, .08, (COL, 0, .16), azul, 'Z', .025)

# saída do tubo: painel de quatro lâmpadas preso ao cabeçote
PX = 1.42
cilindro('saida haste', .07, .7, (.65, -.1, F + .1), escuro, 'X', .01)
cartao('saida painel', 1.36, .46, .24, (PX, -.1, F + .1), casca, .16, None, .05); cartao('saida face', 1.22, .33, .04, (PX, -.23, F + .1), escuro, .12, None, .01)
APAGADO = cor('#0b0f1b'); lampadas = []
for i in range(4):
    m = so_emissao(f'lampada {i}', APAGADO); lampadas.append(m); cilindro('lampada', .105, .05, (PX - .435 + .29 * i, -.26, F + .1), m, 'Y', .015)

# câmara: moldura presa ao colimador por quatro hastes, com a lâmina que o feixe atravessa
ZC = F - D_CAM; L = 1.2
for k in (-1, 1):
    caixa('camara lado', (.13, L, .22), (k * (L - .13) / 2, 0, ZC), casca, .04); caixa('camara frente', (L, .13, .22), (0, k * (L - .13) / 2, ZC), casca, .04)
    for j in (-1, 1): cilindro('camara haste', .035, .4, (k * .33, j * .33, ZC + .22), azul, 'Z', .01)
lamina = material('camara lamina', cor('#6FE0F2'), .3, 0, 0, cor('#6FE0F2'), .12); lamina.surface_render_method = 'BLENDED'; soquete(lamina, 'Alpha').default_value = .55
caixa('camara lamina', (L - .24, L - .24, .03), (0, 0, ZC + .07), lamina, 0).visible_shadow = False

# mesa e placa
caixa('mesa', (5.4, 2.4, .16), (1.42, 0, MESA - .08), escuro, .06); caixa('mesa faixa', (5.42, 2.42, .05), (1.42, 0, MESA - .08), azul, .015)
for x in (-.6, 3.45): cilindro('perna', .13, MESA - .1, (x, 0, (MESA - .1) / 2), escuro, 'Z', .02); caixa('sapata', (.36, 1.9, .1), (x, 0, .05), azul, .04)
caixa('placa', (2.2, 2.2, PLACA - MESA - .02), (0, 0, (PLACA + MESA) / 2 - .01), casca, .07); caixa('placa face', (2.0, 2.0, .03), (0, 0, PLACA - .02), material('placa face', cor('#1a2031'), .55), .01)
luz_campo = so_emissao('campo', tom(1)); lado1 = 2 * S * D_PL
campo = caixa('campo', (lado1, lado1, .02), (0, 0, PLACA), luz_campo, 0)
borda = vazio('borda', (0, 0, PLACA + .015)); marca = so_emissao('marca', BRANCO, .75); fios = []
for k in range(4):                       # cantoneiras: mostram o tamanho do campo antes de o feixe ligar, sem engrossar ao abrir
    c = vazio('canto', (0, 0, 0)); c.parent = borda; c.rotation_euler.z = math.pi / 2 * k; fios.append(c)
    caixa('canto a', (.26, .04, .025), (-.11, 0, 0), marca, 0, c); caixa('canto b', (.04, .26, .025), (0, -.11, 0), marca, 0, c)

# feixe: pirâmide com vértice no foco; a escala em X e Y é a abertura
v = [(x * S * d, y * S * d, -d) for d in (D_JAN, D_PL) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [(0, 1, 2, 3), (7, 6, 5, 4)] + [(i, 4 + i, 4 + (i + 1) % 4, (i + 1) % 4) for i in range(4)])
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.location.z = F
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); me.materials.append(mf); N = nt.nodes.new
def conta(op, a, b=0):
    m = N('ShaderNodeMath'); m.operation = op
    for i, k in enumerate((a, b)):
        if hasattr(k, 'links'): nt.links.new(k, m.inputs[i])
        else: m.inputs[i].default_value = k
    return m.outputs[0]
sep, emi, out = N('ShaderNodeSeparateXYZ'), N('ShaderNodeEmission'), N('ShaderNodeOutputMaterial'); vfrente, vganho = (N('ShaderNodeValue').outputs[0] for _ in range(2))
nt.links.new(N('ShaderNodeTexCoord').outputs['Object'], sep.inputs[0]); d = conta('MULTIPLY', sep.outputs[2], -1)
nt.links.new(conta('MULTIPLY', conta('MULTIPLY', conta('DIVIDE', 1, d), conta('LESS_THAN', d, vfrente)), vganho), emi.inputs[1]); emi.inputs[0].default_value = AMBAR
nt.links.new(emi.outputs[0], out.inputs['Volume'])

# mostrador: uma coluna por exposição, quatro blocos de altura; embaixo, o campo que a produziu, no mesmo brilho
tela = vazio('mostrador', (2.78, .1, MESA)); LT, AT, ZB, U, PASSO = 2.7, 2.66, 1.17, .315, .82
cilindro('tela pe', .5, .1, (0, 0, .05), azul, 'Z', .04, tela); cilindro('tela haste', .13, .3, (0, 0, .2), escuro, 'Z', .02, tela)
cartao('tela moldura', LT, AT, .26, (0, 0, .22 + AT / 2), casca, .26, tela, .06); fundo = material('face', cor('#0c1226'), .4)
cartao('tela face', LT - .2, AT - .2, .06, (0, -.12, .22 + AT / 2), fundo, .18, tela, .02)
vaga, ciano, claro = so_emissao('vaga', cor('#1c2540')), so_emissao('leitura', cor('#4FD0F0'), .95), so_emissao('claro', BRANCO, .9); barras, icones = [], []
def pe_bloco(i): return ZB + i * (U + .05)
for n in range(3):
    x = PASSO * (n - 1); g = []
    for i in range(4):
        cartao('vaga', .46, U, .03, (x, -.155, pe_bloco(i) + U / 2), vaga, .05, tela, .004)
        b = vazio(f'bloco {n}{i}', (x, -.18, pe_bloco(i))); b.parent = tela; g.append(b); cartao('bloco', .46, U, .05, (0, 0, U / 2), ciano, .05, b, .008)
    barras.append(g)
    p = vazio(f'icone {n}', (x, -.17, .75)); p.parent = tela; icones.append(p); cartao('mini campo', .3 * LADO[n], .3 * LADO[n], .04, (0, 0, 0), so_emissao(f'mini {n}', tom(SAIDA[n] / 4)), .02, p, .004)
ZT = pe_bloco(3) + U + .06
igual = vazio('igual', (PASSO / 2, -.2, ZT)); igual.parent = tela; cartao('igual linha', PASSO + .5, .05, .04, (0, 0, 0), claro, .02, igual, .004)
sinal_igual = vazio('sinal igual', (PASSO / 2, -.2, pe_bloco(2) - .025)); sinal_igual.parent = tela
for k in (-1, 1): cartao('igual traco', .23, .065, .04, (0, 0, .065 * k), claro, .02, sinal_igual, .004)

ROT = math.radians(12); tela.rotation_euler.z = ROT
def curva(t): return Vector((L / 2, -.1, ZC)).lerp(Vector((1.62, -.12, 2.5)), t) + Vector((0, -.12 * math.sin(math.pi * t), -.3 * math.sin(math.pi * t)))
rota = [curva(i / 40) for i in range(41)]; tubo('cabo camara', rota, .05, casca)
sinal = tubo('sinal', rota, .066, so_emissao('sinal', cor('#4FD0F0'), 1.3))

cam = camera(s, fstop=4)
A, B = ((.75, 0, 2.2), -18, 25, 16.3), ((.78, 0, 2.17), -14, 23, 16)
POSES = [(1, *A), (64, *A), (100, *B), (FIM, *B)]

def abertura(f): return 1 + suave(prog(f, *CAMPO[0])) - suave(prog(f, *CAMPO[1]))
estado = {}
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    n = sum(f > a[1] for a in APAGA); t = f - TIRO[n]; q = SAIDA[n] / 4; a = abertura(f)
    off = next((1 - suave(prog(f, *a_)) for a_ in APAGA if a_[0] < f <= a_[1]), 0)
    liga = off or (sai(prog(t, 0, 4)) if t > 0 else 0); frente = D_JAN + (D_PL + .1 - D_JAN) * (1 if off else prog(t, 0, DESCE)); chega = off or sai(prog(t, DESCE - 1, DESCE + 5))
    vals = [(vfrente, frente), (vganho, 1.25 * liga * q)]
    for k, x in vals: anima(k, x)
    estado[f] = [round(x, 4) for _, x in vals]; fx.hide_render = liga == 0; fx.scale = (a, a, 1); chave(fx, 'hide_render', 'scale')
    campo.scale = (a, a, 1); campo.hide_render = chega == 0; chave(campo, 'scale', 'hide_render'); anima(soquete(luz_campo, 'Emission Color'), tom(q * chega))
    for k, c in enumerate(fios):
        h = a * lado1 / 2 + .035; ang = math.pi / 2 * k + math.pi / 4; c.location = (h * math.sqrt(2) * math.cos(ang), h * math.sqrt(2) * math.sin(ang), 0); chave(c, 'location')
    anima(forca(janela), 6 * liga * q); anima(forca(lamina), .12 + .5 * liga)
    for i, m in enumerate(lampadas):
        anima(soquete(m, 'Emission Color'), mistura(APAGADO, AMBAR, 1 if i == 0 else suave(prog(f, LIGA_SAIDA + 5 * (i - 1), LIGA_SAIDA + 5 * (i - 1) + 8))))
    for k, g in enumerate(barras):       # todas as exposições duram o mesmo: quem vale quatro sobe quatro vezes mais depressa
        h = LEITURA[k] * suave(prog(f - TIRO[k], *SOBE))
        for i, b in enumerate(g): e = prog(h, i, i + 1); b.scale.z = max(.001, e); b.children[0].hide_render = e == 0; chave(b, 'scale'); chave(b.children[0], 'hide_render')
        e = salta(prog(f - TIRO[k], DESCE, DESCE + 12), 1.2) if f > TIRO[k] + DESCE else 0
        e *= 1 + (.16 * math.sin(math.pi * prog(f, *IGUAL)) if k else 0)
        icones[k].scale = [max(.001, e)] * 3; icones[k].children[0].hide_render = e == 0; chave(icones[k], 'scale'); chave(icones[k].children[0], 'hide_render')
    e = suave(prog(f, *IGUAL)); igual.scale = (max(.001, e), 1, 1); igual.children[0].hide_render = e == 0; chave(igual, 'scale'); chave(igual.children[0], 'hide_render')
    e = salta(prog(f, IGUAL[1] - 10, IGUAL[1] + 2), 1.6); sinal_igual.scale = [max(.001, e)] * 3; chave(sinal_igual, 'scale')
    for o in sinal_igual.children: o.hide_render = f <= IGUAL[1] - 10; chave(o, 'hide_render')
    p = prog(t, 3, SOBE[0] + 10) if t > 0 and not off else 0; sinal.hide_render = not 0 < p < 1; chave(sinal, 'hide_render')
    sinal.data.bevel_factor_start, sinal.data.bevel_factor_end = max(0, p * 1.3 - .3), min(1, max(.001, p * 1.3))
    for k in ('start', 'end'): sinal.data.keyframe_insert('bevel_factor_' + k)

confere_pausas(s, PAUSAS)
from bpy_extras.object_utils import world_to_camera_view as na_tela
for n, (a, b) in enumerate(PAUSAS):      # os nós do feixe não passam pelo Principled
    k = min(n, 2); assert all(estado[f] == estado[a] for f in range(a, b + 1)) and estado[a][1] == round(1.25 * SAIDA[k] / 4, 4), f'feixe muda ou está apagado na pausa {a}-{b}'
    s.frame_set(a); lidas = [sum(round(x.scale.z, 3) for x in g if x.scale.z > .01) for g in barras]; acesas = sum(soquete(m, 'Emission Color').default_value[0] > .5 for m in lampadas)
    assert lidas == [LEITURA[i] if i <= k else 0 for i in range(3)] and acesas == SAIDA[k] and abs(campo.scale.x - LADO[k]) < 1e-5
    assert campo.scale.x * campo.scale.y * acesas == lidas[k]              # a conta do conceito: radiação vezes área
    c = [na_tela(s, cam, o.matrix_world @ Vector(q)) for o in s.objects if o.type == 'MESH' and o.name != 'piso' for q in o.bound_box]
    print('PASSO', n + 1, 'leituras', lidas, 'saída', acesas, 'quadro x', round(min(p.x for p in c), 3), round(max(p.x for p in c), 3), 'y', round(min(p.y for p in c), 3), round(max(p.y for p in c), 3))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'produto-dose-area.blend'), compress=True)
renderizar(s, quais, pasta)
