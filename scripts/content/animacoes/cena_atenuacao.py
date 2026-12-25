"""Atenuação do feixe (M04.03). Uso igual ao de cena_inverso.py: blender -b -P cena_atenuacao.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math, random
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-atenuacao/q'][len(arg):])[:4]
H, SAIDA, P, S = 2.1, .9, 5.3, .245              # altura do eixo; face do colimador; x do detector; meia abertura do feixe (tangente)
X0, LAMINA = 2.5, .55                           # face de entrada e espessura de uma lâmina
ALT, PROF = S * (X0 + 2 * LAMINA) + .03, 2 * S * (X0 + 2 * LAMINA) + .06   # o bloco cobre toda a metade de baixo do feixe
# Só relações: a lâmina deixa passar metade; o dobro de espessura, ou o dobro de densidade, metade da metade.
PASSOS = [  # início do passo, disparo, espessura no caminho, fração que passa
    dict(b=0, tiro=8, esp=0, passa=1), dict(b=67, tiro=92, esp=LAMINA, passa=1 / 2),
    dict(b=151, tiro=176, esp=2 * LAMINA, passa=1 / 4), dict(b=235, tiro=262, esp=LAMINA, passa=1 / 4)]
VOO, FIM = 26, 322                               # quadros da janela ao detector
PAUSAS = [(49, 67), (133, 151), (217, 235), (303, FIM)]
V = (P - .1 - SAIDA) / VOO                       # avanço por quadro

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (2.5, 0), True); estudio((2.6, 0, 1.5))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4
_, janela = cabecote(H)

# detector: 4 x 4 quadrados na seção exata do feixe; a metade de baixo recebe a sombra
esc, azul = material('moldura', cor('#2a2f3f'), .35, 0, .5), material('azul peca', AZUL, .3, 0, .6)
APAGADO = cor('#1a2030')
def so_emissao(nome):                            # não pega a luz do estúdio: a fração de brilho é exata
    m = material(nome, (0, 0, 0, 1), 1, 0, 0, APAGADO, 1); soquete(m, 'Specular IOR Level').default_value = 0; return m
def acende(m, k, liga): anima(soquete(m, 'Emission Color'), (*mistura(APAGADO[:3], [c * k for c in AMBAR[:3]], liga), 1))
livre, sombra = so_emissao('detector livre'), so_emissao('detector sombra')
L = 2 * S * P; q = L / 4
placa('detector', L + .16, .1, (P + .07, 0, H), esc, .16)
for i in range(4):
    for j in range(4): placa('celula', q * .94, .12, (P, (i - 1.5) * q, H + (j - 1.5) * q), livre if j > 1 else sombra, .09)
def pedestal(x, topo):
    cilindro('haste', .08, topo, (x, 0, topo / 2), esc, 'Z', .01); cilindro('pe', .5, .1, (x, 0, .05), esc, 'Z', .04); cilindro('pe aro', .4, .06, (x, 0, .12), azul, 'Z', .02)
pedestal(P + .07, H - L / 2 - .05)
retorno = luz_area('retorno', (P - .15, 0, H), (0, 0, H), 2, 0, AMBAR)
caixa('mesa', (2 * LAMINA + .1, PROF, .1), (X0 + LAMINA, 0, H - ALT - .05), azul, .035); pedestal(X0 + LAMINA, H - ALT - .1)

# lâminas translúcidas: os grãos são o material; densa = o dobro de grãos no mesmo volume
def vidro(nome, tom, alfa):
    m = material(nome, tom, .2, 0, .8); soquete(m, 'Alpha').default_value = alfa; m.surface_render_method = 'BLENDED'; m.use_transparency_overlap = False; return m
leve, denso = vidro('material leve', cor('#5B8CFF'), .3), vidro('material denso', cor('#1B3FC4'), .42)
grao = material('grao', cor('#A9C2FF'), .35, 0, .4, cor('#7FA6FF'), .4)
aresta = material('aresta', cor('#8FB0FF'), .3, 0, .5, cor('#6C98FF'), .5)
def lamina(nome, mat, nx, nz, ny=6, k=1, prof=PROF):
    """Origem no meio da base."""
    r = vazio(nome); caixa(nome + ' corpo', (LAMINA * k - .012, prof, ALT * k), (0, 0, ALT * k / 2), mat, .05 * k, r)
    o = caixa(nome + ' arestas', (LAMINA * k - .02, prof, ALT * k), (0, 0, ALT * k / 2), aresta, 0, r); w = o.modifiers.new('arame', 'WIREFRAME'); w.thickness, w.offset = .035 * k ** .5, -1
    for i in range(nx):
        for j in range(nz):
            for y in range(ny):
                bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=.076 * k, location=(LAMINA * k * ((i + .5) / nx - .5), prof * ((y + .5) / ny - .5), ALT * k * (j + .5) / nz))
                o = bpy.context.object; o.name = nome + ' grao'; o.parent = r; o.data.materials.append(grao); bpy.ops.object.shade_smooth()
    return r
A, B, C = lamina('A', leve, 2, 3), lamina('B', leve, 2, 3), lamina('C', denso, 3, 4)
ENTRA = {'A': (71, 87, 1), 'B': (155, 171, 1), 'C': (249, 263, .45)}   # começa a cair, pousa, força do quique
SAI = (241, 251)

# registros: miniatura do bloco sobre uma lâmpada com o mesmo brilho da sombra
registros = []
for n, pecas in enumerate(([(leve, 2, 3)], [(leve, 2, 3)] * 2, [(denso, 3, 4)])):
    r = vazio(f'registro {n + 1}'); lz = so_emissao(f'lampada {n + 1}'); K = .66
    caixa('registro corpo', (.98, .3, .62), (0, 0, .36), esc, .07, r); caixa('registro pe', (1.06, .4, .1), (0, 0, .05), azul, .04, r)
    cartao('lampada', .8, .4, .06, (0, -.15, .38), lz, .08, r, .012)
    for i, (m, nx, nz) in enumerate(pecas):
        o = lamina(f'mini {n}{i}', m, nx, nz, 1, K, .22); o.parent = r; o.location = ((i - (len(pecas) - 1) / 2) * LAMINA * K, 0, .67)
    registros.append((r, lz))

# feixe: volume emissivo em pirâmide; atrás do bloco sobra só a fração que passou
x1 = P - .06
v = [(x, sy * x * S, sz * x * S) for x in (SAIDA, x1) for sy, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)])
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.location = (0, 0, H)
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); me.materials.append(mf)
N = nt.nodes.new
def conta(op, *ent):
    m = N('ShaderNodeMath'); m.operation = op
    for i, k in enumerate(ent):
        if hasattr(k, 'links'): nt.links.new(k, m.inputs[i])
        else: m.inputs[i].default_value = k
    return m.outputs[0]
tc, sep, emi, out = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeEmission'), N('ShaderNodeOutputMaterial')
vfrente, vliga, vmu, vesp = (N('ShaderNodeValue').outputs[0] for _ in range(4))
nt.links.new(tc.outputs['Object'], sep.inputs[0]); X, Z = sep.outputs[0], sep.outputs[2]
corte = N('ShaderNodeMapRange'); corte.interpolation_type = 'SMOOTHSTEP'; corte.inputs['From Max'].default_value = .15
nt.links.new(conta('SUBTRACT', vfrente, X), corte.inputs['Value'])
dentro = conta('MINIMUM', conta('MAXIMUM', conta('SUBTRACT', X, X0), 0), vesp)          # quanto de material o raio já cruzou
resta = conta('EXPONENT', conta('MULTIPLY', conta('MULTIPLY', dentro, conta('LESS_THAN', Z, 0)), conta('MULTIPLY', vmu, -1)))
brilho = conta('MULTIPLY', conta('DIVIDE', .16, conta('POWER', conta('DIVIDE', X, 3), 1.2)), resta)
nt.links.new(conta('MULTIPLY', conta('MULTIPLY', brilho, corte.outputs[0]), vliga), emi.inputs[1]); emi.inputs[0].default_value = AMBAR
nt.links.new(emi.outputs[0], out.inputs['Volume'])

# fótons: 32 por disparo, 16 em cada metade; os 16 de baixo têm destino sorteado, com a conta exata por passo
def esfera(nome, r, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=r); o = bpy.context.object; o.name = nome; o.data.materials.append(mat); bpy.ops.object.shade_smooth(); return o
mfot = material('foton', BRANCO, .3, 0, 0, cor('#FFF3D6'), 6)
mabs = material('foton absorvido', AMBAR, .4, 0, 0, AMBAR, 1.6)
mesp = material('foton espalhado', CIANO, .3, 0, 0, cor('#6FE0F2'), 2.2)
RUMOS = [(-.55, -.5, .75), (.35, -.85, .55), (-.35, -.9, -.1), (.5, -.35, .85), (-.85, -.35, .3), (.65, -.75, -.25)]   # todas as direções, à vista
fotons = []
for n, p in enumerate(PASSOS):
    sorte = random.Random(40 + n); passam = round(16 * p['passa']); perdidos = 16 - passam
    baixo = [(i, j, c) for j in range(2) for i in range(4) for c in range(2)]
    fica = [k for k in range(16) if (k % 2 == (k // 2) % 2 if passam == 8 else k % 4 == (k // 8) * 2 if passam == 4 else True)]
    assert len(fica) == passam
    cai = [k for k in range(16) if k not in fica]; sorte.shuffle(cai)
    for k, (i, j, c) in enumerate(baixo + [(i, j + 2, c) for i, j, c in baixo]):
        y, z = ((i - 1.5) + (c - .5) * .5) / 2 * S, ((j - 1.5) + (c - .5) * .5) / 2 * S
        d = dict(passo=n, y=y, z=z, atraso=sorte.random() * 4, xi=None, rumo=None)
        if k in cai:
            o = cai.index(k); d['xi'] = X0 + p['esp'] * (.12 + .76 * (o + .5) / perdidos)
            if o % 2: d['rumo'] = Vector(RUMOS[o // 2]).normalized()
        d['ob'] = esfera('foton', .045, mfot)
        if d['xi']:
            pi = Vector((d['xi'], d['y'] * d['xi'], H + d['z'] * d['xi'])); d['pi'] = pi
            d['fim'] = esfera('fim', .055, mesp if d['rumo'] else mabs)
            if d['rumo']: d['rastro'] = tubo('rastro', [pi, pi + d['rumo'] * 1.35], .017, mesp)
        fotons.append(d)

cam = camera(s, fstop=2.8)
AZ, REG = math.radians(20), (2.05, -3.0)            # registros em fila paralela ao quadro
POSES = [(1, (2.3, 0, 1.6), 6, 10, 16.2), (49, (2.3, 0, 1.5), 17, 12, 15.9), (67, (2.3, 0, 1.5), 17, 12, 15.9), (128, (2.33, 0, 1.45), 20, 13, 15.9), (FIM, (2.33, 0, 1.45), 20, 13, 15.9)]

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    n = max(i for i, p in enumerate(PASSOS) if f > p['b']) if f > 0 else 0; p = PASSOS[n]
    t = f - p['tiro']; velho = PASSOS[n - 1] if n and t < 0 else p                       # enquanto apaga, ainda vale o passo anterior
    apaga = 1 - suave(prog(f, p['b'], p['b'] + 8)) if n and t < 0 else 1
    chega = sai(prog(t, VOO, VOO + 5)) if t >= 0 else (1 if n else 0)
    anima(vfrente, SAIDA + V * min(t, VOO + 2) if t >= 0 else P + .2 if n else SAIDA)
    if n and t < 0 and apaga == 0: anima(vfrente, SAIDA)
    anima(vliga, apaga if n or t >= 0 else 0)
    anima(vesp, velho['esp']); anima(vmu, -math.log(velho['passa']) / velho['esp'] if velho['esp'] else 0)
    anima(forca(janela), 9 * (sai(prog(t, -4, 3)) if t >= -4 else apaga if n else 0))
    clarao = 1 + .5 * math.sin(math.pi * prog(t, VOO, VOO + 13)) if t >= 0 else 1
    acende(livre, clarao, chega * apaga); acende(sombra, clarao * velho['passa'], chega * apaga)
    retorno.data.energy = 45 * chega * apaga * (1 + velho['passa']) / 2; retorno.data.keyframe_insert('energy')
    for k, (r, xl) in {'A': (A, X0 + LAMINA / 2), 'B': (B, X0 + 1.5 * LAMINA), 'C': (C, X0 + LAMINA / 2)}.items():
        a, b, peso = ENTRA[k]; z = 3.6 * (1 - prog(f, a, b) ** 2) + quique(f - b, .16 * peso, 8)
        if k != 'C' and f > SAI[0]: z = 3.6 * prog(f, *SAI) ** 2
        r.location = (xl, 0, H - ALT + z); r.hide_render = not a <= f or (k != 'C' and f >= SAI[1]); chave(r, 'location')
        for o in r.children: o.hide_render = r.hide_render; chave(o, 'hide_render')
    for d in fotons:
        t = f - PASSOS[d['passo']]['tiro'] - d['atraso']; prox = PASSOS[d['passo'] + 1]['b'] if d['passo'] < 3 else 999
        some = 1 - suave(prog(f, prox, prox + 6)); o = d['ob']; xf = P - .1
        x = min(SAIDA - .1 + V * max(0, t), d['xi'] or xf)
        o.location = (x, d['y'] * x, H + d['z'] * x); vivo = t > 0 and some > 0 and not (d['xi'] and x >= d['xi'])
        o.scale = [max(.001, some)] * 3; o.hide_render = not vivo; chave(o, 'location', 'scale', 'hide_render')
        if d['xi']:
            u = t - (d['xi'] - SAIDA + .1) / V; e = d['fim']; anda = sai(prog(u, 0, 16)); g = u >= 0 and some > 0
            e.location = d['pi'] + d['rumo'] * 1.35 * anda if d['rumo'] else d['pi']
            e.scale = [max(.001, some * (1.15 if d['rumo'] else 1 + 1.4 * math.sin(math.pi * prog(u, 0, 10))))] * 3; e.hide_render = not g; chave(e, 'location', 'scale', 'hide_render')
            if d['rumo']: c = d['rastro']; c.data.bevel_factor_end = max(.001, anda); c.data.bevel_factor_start = min(.999, 1 - some) if some < 1 else 0; c.hide_render = not g; chave(c, 'hide_render'); c.data.keyframe_insert('bevel_factor_end'); c.data.keyframe_insert('bevel_factor_start')
    for i, (r, lz) in enumerate(registros):
        c = PASSOS[i + 1]['tiro'] + VOO; e = salta(prog(f, c - 3, c + 11), 1.3); r.scale = [max(.001, e)] * 3; r.location = (REG[0] + 1.36 * (i - 1) * math.cos(AZ), REG[1] - 1.36 * (i - 1) * math.sin(AZ), 0)
        r.rotation_euler = (0, 0, cam.rotation_euler.z); chave(r, 'scale', 'location', 'rotation_euler'); acende(lz, PASSOS[i + 1]['passa'], sai(prog(f, c, c + 10)))

confere_pausas(s, PAUSAS)
for a, b in PAUSAS:   # os valores do volume não passam pelo Principled
    r = []
    for q_ in (a, (a + b) // 2, b): s.frame_set(q_); r.append([round(k.default_value, 4) for k in (vfrente, vliga, vmu, vesp)])
    assert r[0] == r[1] == r[2], f'feixe muda na pausa {a}: {r}'
for n, p in enumerate(PASSOS):   # a contagem de fótons bate com o brilho do detector
    s.frame_set(PAUSAS[n][0]); chegou = sum(1 for d in fotons if d['passo'] == n and not d['ob'].hide_render and d['z'] < 0)
    assert chegou == 16 * p['passa'] and abs(soquete(sombra, 'Emission Color').default_value[0] / soquete(livre, 'Emission Color').default_value[0] - p['passa']) < 1e-4; print('PASSO', n + 1, 'chegam', chegou, 'de 16')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'feixe-atenuando.blend'), compress=True)
renderizar(s, quais, pasta)
