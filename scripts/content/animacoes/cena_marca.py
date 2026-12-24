"""Marca na matriz (M37.03). Uso igual ao de cena_inverso.py: blender -b -P cena_marca.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-marca/q'][len(arg):])[:4]
FIM, PAUSAS = 288, [(76, 94), (166, 184), (268, 288)]
N, P = 12, .3                                  # células por lado e passo da grade
LADO, ZC, YP = N * P + .42, 2.3, -.45         # lado da placa, altura do eixo, recuo da placa em relação ao eixo
TOPO, FACE = LADO / 2, YP - .15                # borda de cima e face da frente da placa
LINHAS = {1: 1, 2: 3, 3: 5, 4: 3, 5: 1}        # o losango: fileira -> número de células, a uma célula das bordas do canto
MARCA = [(l, c) for l, n in LINHAS.items() for c in range(3 - n // 2, 3 + n // 2 + 1)]
def celula(l, c): return (c + .5 - N / 2) * P, (N / 2 - l - .5) * P
XM, ZM = celula(3, 3)                          # centro da marca, e a presilha fica acima dele
assert len(MARCA) == 13

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4
bpy.data.lights['contra ciano'].energy = 60                                      # de costas para a placa ela só deixava uma mancha no piso
luz_area('rasante', (-6, -3.2, 3.6), (0, YP, 2.4), 1.6, 260, cor('#DCE6FF'))     # de lado: a junta entre as pastilhas aparece

casca, azul = material('porcelana', cor('#E9EDF7'), .45, 0, .2), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)
fundo = material('fundo da grade', cor('#141826'), .8)
tons = [material(f'pastilha {i}', cor(h), .62) for i, h in enumerate(('#56617F', '#5E6A8A', '#667396'))]
ambar = material('ambar', AMBAR, .5, 0, .1, AMBAR, .12)

# suporte: base, coluna e rótula; a placa gira na rótula
Y0 = .45
cilindro('base', 2.4, .16, (0, Y0, .08), grafite, 'Z', .06); cilindro('base aro', 2.18, .1, (0, Y0, .18), azul, 'Z', .035); cilindro('base tampo', 1.95, .06, (0, Y0, .23), grafite, 'Z', .02)
cilindro('coluna', .13, ZC - .2, (0, Y0, ZC / 2 + .05), aco, 'Z', .02); cilindro('colar', .24, .2, (0, Y0, .3), grafite, 'Z', .05)
bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=.27, location=(0, Y0, ZC)); b = bpy.context.object; b.data.materials.append(azul); bpy.ops.object.shade_smooth()
eixo = vazio('placa eixo', (0, Y0, ZC))
cartao('placa', LADO, LADO, .3, (0, YP, 0), casca, .2, eixo, .06)
cartao('placa costas', LADO - .5, LADO - .5, .1, (0, YP + .18, 0), azul, .16, eixo)
cartao('fundo da grade', N * P + .1, N * P + .1, .06, (0, FACE, 0), fundo, .06, eixo, .01)

moldes = [caixa('pastilha', (P * .9, .14, P * .9), (0, 0, -50), m, .032, None, 3) for m in (*tons, ambar)]
marcas = []
for l in range(N):
    for c in range(N):
        x, z = celula(l, c); na = (l, c) in MARCA
        o = moldes[3 if na else (5 * l + 7 * c + l * c) % 3].copy(); bpy.context.collection.objects.link(o)
        o.parent = eixo; o.location = (x, FACE - .07, z)
        if na: marcas.append((l, c, o))
for m in moldes: m.hide_render = True

# presilha na borda de cima e a etiqueta que ela segura
LE, AE = 1.5, 1.26                            # etiqueta: largura e altura
caixa('presilha costas', (1.06, .1, .46), (XM, YP + .13, TOPO + .19), aco, .035, eixo)
caixa('presilha pe', (1.06, .34, .1), (XM, YP, TOPO + .03), aco, .03, eixo)
mandibula = vazio('mandibula', (XM, YP - .14, TOPO + .09)); mandibula.parent = eixo
cartao('mandibula chapa', 1.0, .36, .08, (0, 0, .18), casca, .1, mandibula, .03); cilindro('mandibula eixo', .055, 1.12, (0, 0, 0), aco, 'X', .015, mandibula)
cartao('mandibula friso', .56, .07, .03, (0, -.045, .24), azul, .03, mandibula, .01)
etiqueta = vazio('etiqueta'); etiqueta.parent = eixo
cartao('etiqueta cartao', LE, AE, .12, (0, 0, AE / 2), material('etiqueta', AZUL, .42, 0, .25), .2, etiqueta, .04)
aba = material('etiqueta borda', cor('#7FB2FF'), .4)
tubo('etiqueta filete', (lambda p: p + p[:1])([(x, -.062, z + AE / 2) for x, _, z in retangulo_redondo(LE - .2, AE - .2, .13)[1:]]), .014, aba, pai=etiqueta)
los = cartao('etiqueta losango', .52, .52, .09, (0, -.07, .8), ambar, .05, etiqueta, .02); los.rotation_euler.y = math.pi / 4
ENC = TOPO + .09                               # base da etiqueta encaixada, na placa

cam = camera(s, fstop=4)
POSES = [(1, (.1, 0, 2.86), 5, 13, 18), (70, (0, 0, 2.62), 0, 12, 16.9), (120, (0, 0, 2.62), 0, 12, 16.9), (160, (0, 0, 2.22), 0, 12, 14.6), (184, (0, 0, 2.22), 0, 12, 14.6),
         (250, (-.3, 0, 3.0), 0, 2, 10.9), (288, (-.3, 0, 3.0), 0, 2, 10.9)]
GIRO, TOMBO = math.radians(29), math.radians(-20)
CHEGA = {(l, c): 6 + 3 * i for i, (l, c) in enumerate(sorted(MARCA, key=lambda k: (k[0] + k[1], k[0])))}      # cada pastilha âmbar entra no seu lugar
ONDA = {k: 236 + 2.2 * (k[0] + k[1] - 4) for k in MARCA}
FECHA, ABRE, SOBE = 58, 97, 108

def etiqueta_z(f):
    if f < SOBE: return .4 * (1 - suave(prog(f, 18, 50))) + .035 * math.sin(f / 6) * (1 - prog(f, 10, 20))
    return -.05 * math.sin(math.pi * prog(f, SOBE, SOBE + 8)) + 4.6 * prog(f, SOBE + 6, 146) ** 2.1

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    v = suave(prog(f, 186, 244)); eixo.rotation_euler = (TOMBO * (1 - v), 0, GIRO * (1 - v)); chave(eixo, 'rotation_euler')
    for l, c, o in marcas:
        q = f - CHEGA[l, c]; x, z = celula(l, c); t = prog(q, 0, 15)
        fora = 1.15 * (1 - t ** 2.2) + .04 * math.sin(f / 6 + l + c) * (1 - prog(q, -8, 0)); k = f - ONDA[l, c]
        o.location = (x, FACE - .07 - fora - (.05 * impacto(q - 15, 14) if q >= 15 else 0) * (q < 40) - .13 * math.sin(math.pi * prog(k, 0, 13)), z)
        o.rotation_euler = (0, 0, 0); chave(o, 'location')
    etiqueta.location = (XM, YP, ENC + etiqueta_z(f)); chave(etiqueta, 'location')
    a = 58 * (1 - sai(prog(f, FECHA, FECHA + 7))) if f < ABRE else 58 * salta(prog(f, ABRE, ABRE + 11), 1.1)
    mandibula.rotation_euler = (math.radians(a), 0, 0); chave(mandibula, 'rotation_euler')

confere_pausas(s, PAUSAS)
def onde(o, f): s.frame_set(f); return [round(v, 3) for v in o.matrix_world.translation]
P1, P2, P3 = (a for a, _ in PAUSAS)
for a in (P1 + 1, 100, 130, P2): assert onde(marcas[0][2], a) == onde(marcas[0][2], P1)      # a placa e as células não se mexem enquanto a etiqueta sai
s.frame_set(P3); assert max(abs(v) for v in eixo.rotation_euler) < 1e-6                         # de frente
from bpy_extras.object_utils import world_to_camera_view
s.frame_set(P2); pe = world_to_camera_view(s, cam, etiqueta.matrix_world.translation); assert pe.y > 1.02, pe    # a etiqueta saiu do quadro
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'marca-na-matriz.blend'), compress=True)
renderizar(s, quais, pasta)
