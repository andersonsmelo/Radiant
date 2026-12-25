"""Lei do inverso do quadrado. Uso: blender -b -P cena_inverso.py -- [quadros "60,140" | tudo | "1-132"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-inverso/q'][len(arg):])[:4]
D, H, FIM = 3.0, 2.05, 312               # 1 m em unidades; altura do eixo; quadros
SAIDA = .9                               # face do colimador
# frente do feixe: (quadro inicial, final, x inicial, x final)
VOO = [(14, 52, SAIDA, D * .74), (76, 102, D * .74, D), (148, 182, D, 2 * D), (226, 264, 2 * D, 3 * D)]
CHEGA = {1: 101, 2: 180, 3: 262}          # quadro do impacto em cada painel
SURGE = {1: 72, 2: 148, 3: 226}          # nunca antes do fim da pausa anterior
PAUSAS = [(54, 71), (130, 147), (208, 225), (292, 312)]

def frente(f):
    x = SAIDA
    for a, b, x0, x1 in VOO:
        if f >= a: x = x0 + (x1 - x0) * suave(prog(f, a, b))
    return x

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (4, 0), True); estudio()
s.render.resolution_percentage = int(escala)
raiz_cab, janela = cabecote(H)

# painéis: n x n quadrados de lado 1 = seção exata do feixe a n metros
paineis = {}
esc = material('moldura painel', cor('#2a2f3f'), .35, 0, .5)
branco = material('numero', BRANCO, .35, 0, 0, BRANCO, .8)
for n in (1, 2, 3):
    r = vazio(f'painel {n}', (n * D, 0, H))
    lum = material(f'quadrado {n} m', cor('#1d1408'), .45, 0, .15, AMBAR, 0)
    puro = material(f'amostra {n} m', (0, 0, 0, 1), 1, 0, 0, AMBAR, 0)   # só emissão: não pega a luz do estúdio
    puro.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0
    placa('moldura', n + .16, .1, (.07, 0, 0), esc, .2, r)
    for i in range(n):
        for j in range(n):
            placa('quadrado', .93, .12, (0, i - (n - 1) / 2, j - (n - 1) / 2), lum, .13, r)
    alt = H - n / 2 - .06
    cilindro('haste', .07, alt, (.09, 0, -n / 2 - .06 - alt / 2), esc, 'Z', .01, r)
    cilindro('pe', .42, .1, (.09, 0, -H + .05), esc, 'Z', .04, r)
    # etiqueta: um quadradinho com o mesmo brilho + a fração
    et = vazio(f'fracao {n}', (n * D, 0, H + n / 2 + .5 + .06 * n))
    q = placa('amostra', .5, .1, (0, 0, 0), puro, .08, et, .02); q.rotation_euler = (0, math.pi / 2, 0); q.location = (-.5, 0, 0)
    texto({1: '1', 2: '1/4', 3: '1/9'}[n], .62, branco, ({1: .02, 2: .42, 3: .42}[n], 0, 0), et)
    md = moeda(f'{n} m', (n * D, -n / 2 - .75, .42 + .07 * n), (0, 0, 0))
    lz = luz_area(f'retorno {n}', (n * D - .15, 0, H), (n * D - 3, 0, H), n, 0, AMBAR); lz.data.shape = 'SQUARE'
    paineis[n] = r, (lum, puro), et, md, lz

# trilha de pontos no piso, como a do app: acende conforme o feixe avança
trilha = []
for i in range(1, 15):
    if i % 5 == 0: continue
    mt = material(f'ponto {i}', cor('#2a2e3a'), .5, 0, 0, CIANO, 0)
    trilha.append((i * D / 5, mt)); cilindro('ponto', .1, .08, (i * D / 5, 0, .04), mt, 'Z', .03)

# feixe: volume emissivo em pirâmide, I ~ 1/x²
x1 = 3 * D - .06
v = [(x, sy * x / D / 2, sz * x / D / 2) for x in (SAIDA, x1) for sy, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)])
fx = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(fx); fx.location = (0, 0, H)
mf = bpy.data.materials.new('feixe'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); me.materials.append(mf)
N = nt.nodes.new
def conta(op, a, b):
    m = N('ShaderNodeMath'); m.operation = op
    for i, k in enumerate((a, b)):
        if hasattr(k, 'links'): nt.links.new(k, m.inputs[i])
        else: m.inputs[i].default_value = k
    return m.outputs[0]
tc, sep, vf, emi, out = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeValue'), N('ShaderNodeEmission'), N('ShaderNodeOutputMaterial')
nt.links.new(tc.outputs['Object'], sep.inputs[0]); X = sep.outputs[0]
corte = N('ShaderNodeMapRange'); corte.interpolation_type = 'SMOOTHSTEP'
nt.links.new(conta('SUBTRACT', vf.outputs[0], X), corte.inputs['Value']); corte.inputs['From Min'].default_value = 0; corte.inputs['From Max'].default_value = .12
GANHO = conta('DIVIDE', .17, conta('POWER', conta('DIVIDE', X, D), 2))
nt.links.new(conta('MULTIPLY', GANHO, corte.outputs[0]), emi.inputs[1]); emi.inputs[0].default_value = AMBAR
nt.links.new(emi.outputs[0], out.inputs['Volume'])

# 36 fótons: 36 em 1 quadrado, 9 em cada um dos 4, 4 em cada um dos 9
mfot = material('foton', BRANCO, .3, 0, 0, cor('#FFF3D6'), 7)
fotons = []
for i in range(6):
    for j in range(6):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=.036)
        o = bpy.context.object; o.name = 'foton'; o.data.materials.append(mfot); bpy.ops.object.shade_smooth()
        fotons.append((o, (i - 2.5) / 6, (j - 2.5) / 6))

cam = camera(s)
POSES = [  # quadro, alvo, azimute, elevação, distância
    (1, (.35, 0, 1.6), -44, 12, 10.5), (54, (.8, 0, 1.6), -14, 12, 10.5), (71, (.8, 0, 1.6), -14, 12, 10.5),
    (120, (1.35, 0, 1.8), 27, 14, 12.6), (147, (1.35, 0, 1.8), 27, 14, 12.6),
    (206, (3.05, 0, 1.65), 32, 15, 17), (225, (3.05, 0, 1.65), 32, 15, 17),
    (290, (4.55, 0, 1.6), 34, 16, 22.8), (312, (4.55, 0, 1.6), 34, 16, 22.8)]

def mistura(a, b, t): return tuple(p + (q - p) * t for p, q in zip(a, b))
def chave(o, *props):
    for p in props: o.keyframe_insert(p)

for f in range(1, FIM + 1):
    s.frame_set(f)
    for (a, pa, *ra), (b, pb, *rb) in zip(POSES, POSES[1:]):
        if a <= f <= b:
            t = suave(prog(f, a, b)); pose_camera(cam, mistura(pa, pb, t), *mistura(ra, rb, t))
    chave(cam, 'location', 'rotation_euler'); cam.data.dof.keyframe_insert('focus_distance')
    x = frente(f)
    vf.outputs[0].default_value = x; vf.outputs[0].keyframe_insert('default_value')
    forca(janela).default_value = 9 * sai(prog(f, 8, 16)); forca(janela).keyframe_insert('default_value')
    for o, u, w in fotons:
        xx = max(SAIDA - .1, x - .1) ; o.location = (xx, u * xx / D, H + w * xx / D); chave(o, 'location')
    for px, mt in trilha:
        forca(mt).default_value = .9 * suave(prog(x, px, px + .4)); forca(mt).keyframe_insert('default_value')
    for n, (r, lum, et, (mr, face, borda, tx), lz) in paineis.items():
        c = CHEGA[n]; k = 1 / n ** 2
        sobe = salta(prog(f, SURGE[n], c - 4), .8)
        r.location.z = H - (1 - sobe) * (H + n / 2 + .4)
        q = max(0, f - c); r.location.x = n * D + .16 * math.exp(-q / 5) * math.sin(q * .55); chave(r, 'location')
        i = sai(prog(f, c, c + 5)) * (1 + .9 * (1 - sai(prog(f, c + 3, c + 26))))   # clarão e acomodação
        
        for m in lum: forca(m).default_value = 1.9 * k * i; forca(m).keyframe_insert('default_value')
        lz.data.energy = 60 * i; lz.data.keyframe_insert('energy')
        e = salta(prog(f, c + 8, c + 24), 1.6); et.scale = [max(.001, e) * (.85 + .15 * n)] * 3; et.rotation_euler = cam.rotation_euler; chave(et, 'scale', 'rotation_euler')
        m = salta(prog(f, SURGE[n] + 5, c - 2), 1.2); mr.scale = [max(.001, m) * (.8 + .12 * n)] * 3; mr.rotation_euler = (math.radians(62), 0, cam.rotation_euler.z); chave(mr, 'scale', 'rotation_euler')
        z = sai(prog(f, c, c + 10))
        for mt, frio, quente in ((face, CINZA, cor('#3D6BFF')), (borda, cor('#262b3a'), AZUL_ESC)):
            b = mt.node_tree.nodes['Principled BSDF'].inputs['Base Color']; b.default_value = mistura(frio, quente, z); b.keyframe_insert('default_value')

assert 1 * (frente(102) / D) == 1 and abs(frente(264) / D - 3) < 1e-6  # o feixe cobre exatamente n x n
for a, b in PAUSAS:   # na pausa nada se move: o app pode parar em qualquer quadro dela
    inicio, fim = [], []
    for q, lista in ((a, inicio), (b, fim)):
        s.frame_set(q); lista += [tuple(round(k, 3) for l in o.matrix_world for k in l) for o in s.objects]
    print('PAUSA', a, b, 'imóvel' if inicio == fim else 'MOVE ' + str([o.name for o, i, j in zip(s.objects, inicio, fim) if i != j]))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'inverso-do-quadrado.blend'), compress=True)
os.makedirs(os.path.join(PASTA, pasta), exist_ok=True)
alvo = os.path.join(PASTA, pasta, 'q')
if quais == 'tudo' or '-' in quais:
    if '-' in quais: s.frame_start, s.frame_end = map(int, quais.split('-'))
    s.render.filepath = alvo; bpy.ops.render.render(animation=True)
elif quais:
    for f in map(int, quais.split(',')):
        s.frame_set(f); s.render.filepath = f'{alvo}{f:04d}.png'; bpy.ops.render.render(write_still=True)
