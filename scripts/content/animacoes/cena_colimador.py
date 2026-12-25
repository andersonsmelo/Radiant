"""Abrir menos, sem cortar o alvo (M06.04). Uso igual ao de cena_inverso.py: blender -b -P cena_colimador.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-colimador/q'][len(arg):])[:4]
FIM, PAUSAS = 286, [(62, 80), (156, 174), (268, 286)]
F, K = 4.1, .8                           # altura do foco; escala do cabeçote
# distâncias medidas do foco para baixo
D_JAN, D_LT, D_LB, D_TOPO, D_DET = .71, .99, 1.15, 2.85, 3.69   # janela; face de cima e de baixo das lâminas; topo do bloco; face do receptor
M = (.48, .13, .27)                      # abertura (meia largura / distância): larga demais, estreita demais, justa. A profundidade é fixa, como na aula
MY, MP = .27, .52                        # abertura fixa na profundidade e abertura da janela, antes das lâminas
AX, AY, AZ, D_ALVO = .72, .5, .2, 3.27   # meias medidas do alvo e distância do centro dele
MUDA = [(88, 114), (182, 208)]           # as lâminas só andam com o feixe apagado
FEIXE = [(12, 32, 999, 999), (116, 130, 81, 88), (210, 224, 175, 182)]    # liga e chega ao receptor; início e fim do apagar anterior
SELO = (246, 260)
assert M[0] * D_DET < 2.0 and M[2] * (D_ALVO - AZ) > AX > M[1] * (D_ALVO + AZ)   # largo cabe no receptor; justo contém o alvo; estreito corta
assert MY * (D_ALVO - AZ) > AY and M[0] < MP

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 1.9))
s.render.resolution_percentage = int(escala)

def valor(nt, v=0):
    n = nt.nodes.new('ShaderNodeValue'); n.outputs[0].default_value = v; return n.outputs[0]
def conta(nt, op, a, b=0):
    m = nt.nodes.new('ShaderNodeMath'); m.operation = op
    for i, k in enumerate((a, b)):
        if hasattr(k, 'links'): nt.links.new(k, m.inputs[i])
        else: m.inputs[i].default_value = k
    return m.outputs[0]
def degrau(nt, x, a, b):
    n = nt.nodes.new('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'; nt.links.new(x, n.inputs['Value'])
    n.inputs['From Min'].default_value, n.inputs['From Max'].default_value = a, b; return n.outputs[0]
def camada(nt, base, c, fator):
    n = nt.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; nt.links.new(fator, n.inputs['Factor'])
    a, b = (k for k in n.inputs if k.type == 'RGBA')
    if hasattr(base, 'links'): nt.links.new(base, a)
    else: a.default_value = base
    b.default_value = c; return next(k for k in n.outputs if k.type == 'RGBA')
def campo(nt, m):
    """Distância até a borda do feixe no ponto do mundo que está sendo pintado; positiva dentro dele."""
    p = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(nt.nodes.new('ShaderNodeNewGeometry').outputs['Position'], p.inputs[0])
    d = conta(nt, 'SUBTRACT', F, p.outputs[2])
    return conta(nt, 'MINIMUM', conta(nt, 'SUBTRACT', conta(nt, 'MULTIPLY', d, m), conta(nt, 'ABSOLUTE', p.outputs[0])),
                 conta(nt, 'SUBTRACT', conta(nt, 'MULTIPLY', d, MY), conta(nt, 'ABSOLUTE', p.outputs[1])))

casca, azul = material('porcelana cena', cor('#E9EDF7'), .28, 0, .6), material('azul cena', AZUL, .3, 0, .6)
escuro, aco = material('grafite cena', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)

# cabeçote do kit apontado para baixo; caixa e janela maiores, para o feixe mais aberto caber nelas; braço no lugar da coluna
raiz_cab, janela = cabecote(F); raiz_cab.rotation_euler.y = math.pi / 2; raiz_cab.scale = [K] * 3
for o in list(raiz_cab.children):
    n = o.name.split('.')[0]
    if n in ('coluna', 'base', 'base aro', 'moldura', 'janela'): bpy.data.objects.remove(o)
    elif n == 'colimador': o.scale = (1, 1.24, 1.24)
    elif n in ('led', 'manipulo'): o.location.y -= .105
def saida(nome, folga, z, esp, mat, ch): return caixa(nome, (2 * MP * D_JAN + folga, 2 * MY * D_JAN + folga, esp), (0, 0, z), mat, ch)
saida('moldura saida', .1, F - D_JAN + .035, .07, azul, .03); saida('vidro saida', 0, F - D_JAN + .02, .05, janela, .01)
COL = -2.75
cilindro('braco', .11, abs(COL) - .35, ((COL - .35) / 2, 0, F + .08), escuro, 'X', .02)
cilindro('luva cabos', .19, .3, (-.86, 0, F + .08), azul, 'X', .05)      # os cabos entram no braço por aqui
cilindro('coluna cena', .13, F + .45, (COL, 0, (F + .45) / 2), escuro, 'Z', .04); cilindro('luva coluna', .23, .5, (COL, 0, F + .08), azul, 'Z', .06)
cilindro('base cena', .62, .14, (COL, 0, .07), escuro, 'Z', .05); cilindro('base aro cena', .5, .08, (COL, 0, .16), azul, 'Z', .025)

# trilho e lâminas, fora da caixa para serem vistos: a borda de baixo de cada lâmina é que recorta o feixe
ZL = F - (D_LT + D_LB) / 2; PONTA = 1.62
for y in (-.42, .42):
    cilindro('guia', .04, 2 * PONTA, (0, y, ZL), aco, 'X', .01)
    caixa('travessa', (2 * PONTA + .1, .09, .11), (0, y * 1.24, F - D_JAN + .1), casca, .035)
for x in (-PONTA, PONTA):
    caixa('apoio', (.12, 1.1, .2), (x, 0, ZL), casca, .045)
    for y in (-.52, .52): caixa('montante', (.12, .09, .42), (x, y, ZL + .2), casca, .035)
m_lam = material('lamina', cor('#7C8BB5'), .6, 0, 0, AMBAR, 1); nt = m_lam.node_tree        # onde o feixe bate na lâmina ela acende, e ele para ali
g_lam = valor(nt); nt.links.new(conta(nt, 'MULTIPLY', degrau(nt, campo(nt, MP), 0, .03), g_lam), soquete(m_lam, 'Emission Strength'))
laminas = []
for lado in (-1, 1):
    r = vazio('lamina raiz', (0, 0, ZL)); laminas.append((lado, r))       # a origem é a aresta que recorta
    caixa('lamina', (.94, 1.0, D_LB - D_LT), (lado * .47, 0, 0), m_lam, .02, r)
    caixa('lamina pega', (.12, 1.04, .26), (lado * .88, 0, 0), azul, .04, r)

# bloco transparente com o alvo dentro, sobre o receptor
Z0, Z1 = F - D_DET, F - D_TOPO
caixa('receptor', (4.5, 2.9, .24), (0, 0, Z0 - .13), casca, .08); caixa('receptor faixa', (4.3, 2.93, .06), (0, 0, Z0 - .13), azul, .02)
caixa('mesa', (4.9, 3.3, .16), (0, 0, .08), escuro, .06)
tela = material('tela', cor('#1a2031'), .5); nt = tela.node_tree; m_tela, g_tela = valor(nt, M[0]), valor(nt)
nt.links.new(camada(nt, (0, 0, 0, 1), cor('#FFA114'), conta(nt, 'MULTIPLY', degrau(nt, campo(nt, m_tela), 0, .012), g_tela)), soquete(tela, 'Emission Color')); forca(tela).default_value = .9
caixa('tela', (4.2, 2.6, .03), (0, 0, Z0 - .012), tela, .01)

vidro = bpy.data.materials.new('bloco'); vidro.use_nodes = True; vidro.surface_render_method = 'BLENDED'; vidro.use_transparency_overlap = False
nt = vidro.node_tree; nt.nodes.clear(); m_vid, g_vid = valor(nt, M[0]), valor(nt)
dv = campo(nt, m_vid); dentro = conta(nt, 'MULTIPLY', degrau(nt, dv, 0, .012), g_vid); orla = conta(nt, 'MULTIPLY', dentro, conta(nt, 'SUBTRACT', 1, degrau(nt, dv, .035, .047)))
geo = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(nt.nodes.new('ShaderNodeNewGeometry').outputs['Normal'], geo.inputs[0])
topo = degrau(nt, geo.outputs[2], .8, .95); dentro, orla = conta(nt, 'MULTIPLY', dentro, topo), conta(nt, 'MULTIPLY', orla, topo)
emi, tra, mix, out = (nt.nodes.new('ShaderNode' + k) for k in ('Emission', 'BsdfTransparent', 'MixShader', 'OutputMaterial'))
nt.links.new(camada(nt, camada(nt, cor('#6F8FD8'), AMBAR, dentro), cor('#FFD98A'), orla), emi.inputs[0])
nt.links.new(conta(nt, 'ADD', conta(nt, 'ADD', conta(nt, 'ADD', .13, conta(nt, 'MULTIPLY', topo, .05)), conta(nt, 'MULTIPLY', dentro, .12)), conta(nt, 'MULTIPLY', orla, .6)), mix.inputs[0])
nt.links.new(tra.outputs[0], mix.inputs[1]); nt.links.new(emi.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], out.inputs[0])
BX, BY = 2.1, 1.3
bloco = caixa('bloco', (2 * BX, 2 * BY, Z1 - Z0 - .01), (0, 0, (Z0 + Z1) / 2 + .005), vidro, 0); bloco.visible_shadow = False
aresta = material('aresta', cor('#9DB8F5'), .3, 0, 0, cor('#9DB8F5'), .55)
for z in (Z0 + .02, Z1): tubo('aresta', [(-BX, -BY, z), (BX, -BY, z), (BX, BY, z), (-BX, BY, z)], .018, aresta, True)
for x in (-BX, BX):
    for y in (-BY, BY): tubo('aresta', [(x, y, Z0), (x, y, Z1)], .018, aresta)

alvo = material('alvo', cor('#2B4FC4'), .35, 0, .4); nt = alvo.node_tree; m_alvo, g_alvo = valor(nt, M[0]), valor(nt)
nt.links.new(conta(nt, 'MULTIPLY', degrau(nt, campo(nt, m_alvo), 0, .015), g_alvo), forca(alvo)); soquete(alvo, 'Emission Color').default_value = cor('#FFD27A')
caixa('alvo', (2 * AX, 2 * AY, 2 * AZ), (0, 0, F - D_ALVO), alvo, .1, seg=8)

def feixe(nome, d0, d1, ganho_bloco):
    """Pirâmide com vértice no foco e meia largura igual à distância: a escala em X é a abertura. Devolve objeto, frente e ganho."""
    v = [(x * d, y * MY * d, -d) for d in (d0, d1) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], [(0, 1, 2, 3), (7, 6, 5, 4)] + [(i, 4 + i, 4 + (i + 1) % 4, (i + 1) % 4) for i in range(4)])
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o); o.location.z = F
    m = bpy.data.materials.new(nome); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); me.materials.append(m)
    sp, em, ou = t.nodes.new('ShaderNodeSeparateXYZ'), t.nodes.new('ShaderNodeEmission'), t.nodes.new('ShaderNodeOutputMaterial')
    t.links.new(t.nodes.new('ShaderNodeTexCoord').outputs['Object'], sp.inputs[0]); fr, g = valor(t, d0), valor(t); d = conta(t, 'MULTIPLY', sp.outputs[2], -1)
    perfil = conta(t, 'ADD', conta(t, 'POWER', conta(t, 'DIVIDE', 1.6, d), 1.2), conta(t, 'MULTIPLY', degrau(t, d, D_TOPO - .02, D_TOPO + .02), ganho_bloco))
    t.links.new(conta(t, 'MULTIPLY', conta(t, 'MULTIPLY', perfil, g), degrau(t, conta(t, 'SUBTRACT', fr, d), 0, .1)), em.inputs[1]); em.inputs[0].default_value = AMBAR
    t.links.new(em.outputs[0], ou.inputs['Volume']); return o, fr, g
antes, fr_a, g_a = feixe('feixe na janela', D_JAN + .01, D_LT, 0); antes.scale.x = MP
depois, fr_d, g_d = feixe('feixe util', D_LT, D_DET, .9)

# espalhamento: cada seta nasce num ponto do bloco e só existe se o feixe passa por ele; pontos igualmente espaçados, logo o número segue a largura irradiada
m_esp = material('espalhado', cor('#6FE0F2'), .4, 0, 0, cor('#6FE0F2'), 1.1); setas = []
for i in range(8):
    for lado in (-1, 1):
        u = .03 + .06 * i; n = 2 * i + (lado > 0); frente = -1 if (i + (lado > 0)) % 2 else 1
        r = vazio('seta', (lado * u * D_TOPO, frente * (.35 + .1 * (i % 3)), Z1 - .12))
        tomb = math.radians(16 + 7.5 * i); direc = Vector((lado * math.sin(tomb), frente * .45, math.cos(tomb)))
        r.rotation_euler = direc.to_track_quat('Z', 'Y').to_euler(); comp = (.82, 1.0, .9)[n % 3]
        cilindro('haste seta', .026, comp - .16, (0, 0, (comp - .16) / 2), m_esp, 'Z', 0, r)
        bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=.085, radius2=0, depth=.2, location=(0, 0, comp - .1)); k = bpy.context.object; k.name = 'ponta seta'; k.parent = r; k.data.materials.append(m_esp); bpy.ops.object.shade_smooth()
        setas.append((u, n, r))
def quantas(m): return sum(u < m for u, _, _ in setas)
assert [quantas(m) for m in M] == [16, 4, 8]

selo = vazio('selo', (2.4, -.5, 2.72))
claro, face = material('selo claro', BRANCO, .3, 0, .3, BRANCO, .5), material('selo azul', AZUL, .3, 0, .5, AZUL, .3)
cilindro('selo aro', .46, .16, (0, 0, 0), claro, 'Y', .05, selo); cilindro('selo face', .38, .1, (0, -.06, 0), face, 'Y', .03, selo)
tubo('selo certo', [(-.17, -.14, 0), (-.05, -.14, -.13), (.19, -.14, .14)], .05, claro, pai=selo)
retorno = luz_area('retorno', (0, -1.6, 2.6), (0, -2.6, 0), 1.6, 0, AMBAR)

cam = camera(s, fstop=2.8)
POSES = [(1, (-.45, 0, 2.05), -30, 15, 17.6), (58, (-.45, 0, 2.02), -22, 18, 17), (80, (-.45, 0, 2.02), -22, 18, 17), (148, (-.35, 0, 1.97), -14, 21, 16.7), (174, (-.35, 0, 1.97), -14, 21, 16.7),
         (258, (-.3, 0, 1.99), -20, 20, 16.8), (286, (-.3, 0, 1.99), -20, 20, 16.8)]

estado = {}
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    m = M[0] + (M[1] - M[0]) * suave(prog(f, *MUDA[0])) + (M[2] - M[1]) * suave(prog(f, *MUDA[1]))
    for lado, r in laminas: r.location.x = lado * m * D_LB; chave(r, 'location')
    p = max(i for i in range(3) if i == 0 or f >= FEIXE[i][2]); a, b, *_ = FEIXE[p]
    apagando = 1 - suave(prog(f, *FEIXE[p][2:])) if f <= FEIXE[p][3] and p else 0
    liga = max(prog(f, a, a + 5), apagando); d = D_JAN + (D_DET + .1 - D_JAN) * (1 if apagando else suave(prog(f, a, b)))
    bate = lambda dist: liga * sai(prog(d, dist, dist + .12)); clarao = math.sin(math.pi * prog(f, b - 2, b + 18))
    for o in (antes, depois): o.hide_render = liga == 0; chave(o, 'hide_render')
    depois.scale.x = m; chave(depois, 'scale')
    vals = [(fr_a, d), (fr_d, d), (g_a, .5 * liga), (g_d, .2 * liga * (1 + .5 * clarao)), (g_lam, 1.3 * bate(D_LT)), (m_tela, m), (m_vid, m), (m_alvo, m),
            (g_tela, bate(D_DET - .05)), (g_vid, bate(D_TOPO)), (g_alvo, .72 * bate(D_ALVO))]
    for sock, v in vals: anima(sock, v)
    estado[f] = [round(v, 4) for _, v in vals]
    anima(forca(janela), 6 * liga)
    for u, n, r in setas:
        t = b - 2 + (n * 7) % 16; k = apagando if apagando else sai(prog(f, t, t + 14)); k = k if u < m else 0
        r.scale = [max(.001, k)] * 3; chave(r, 'scale')
        for o in r.children: o.hide_render = k == 0; chave(o, 'hide_render')
    e = max(.001, salta(prog(f, *SELO), 1.8)); selo.scale = [e] * 3; selo.rotation_euler = (math.radians(-12), 0, cam.rotation_euler.z); chave(selo, 'scale', 'rotation_euler')
    for o in selo.children: o.hide_render = f <= SELO[0]; chave(o, 'hide_render')
    retorno.data.energy = 30 * m / M[0] * bate(D_TOPO); retorno.data.keyframe_insert('energy')

confere_pausas(s, PAUSAS)                # objetos, luzes e soquetes; os nós de valor são conferidos aqui
for (a, b), m in zip(PAUSAS, M):
    assert all(estado[f] == estado[a] for f in range(a, b + 1)), f'campo ou feixe muda na pausa {a}-{b}'
    s.frame_set(a); vivas = sum(r.scale.x > .99 for _, _, r in setas); assert vivas == quantas(m) and abs(laminas[1][1].location.x - m * D_LB) < 1e-6
    print('CAMPO', a, 'abertura', m, 'área relativa', round(m / M[0], 2), 'setas', vivas)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'colimador-abrindo.blend'), compress=True)
renderizar(s, quais, pasta)
