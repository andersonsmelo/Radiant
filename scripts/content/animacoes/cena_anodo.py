"""Ânodo giratório e calor (M19.04). Uso igual ao de cena_inverso.py: blender -b -P cena_anodo.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, bmesh, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *
from kit_radiant import _pronto

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-anodo/q'][len(arg):])[:4]
FIM, PAUSAS = 294, [(78, 96), (166, 184), (274, 294)]
R1, R2, RM = 1.42, 1.92, 1.67                  # pista: raio interno, externo e médio
C = Vector((1.05, -.5, 2.5)); VIRA = math.radians(35)   # centro do disco; quanto a face vira do cátodo para a câmera
ACENDE, SOLTA, GIRA = (8, 30), 28, (185, 274)  # filamento, primeiro elétron, giro

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4; s.eevee.motion_blur_steps = 3

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
grafite, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)
corpo, tungst = material('corpo do disco', cor('#363e55'), .42, .2, .3), material('tungstenio', cor('#A3AEC8'), .38, .35)

def torno(nome, perfil, mat, pai, n=192):
    """Sólido de revolução em torno do Z local; `perfil`: contorno fechado de (raio, z)."""
    k = len(perfil); v = [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), z) for r, z in perfil for i in range(n)]
    f = [(a * n + i, (a + 1) % k * n + i, (a + 1) % k * n + (i + 1) % n, a * n + (i + 1) % n) for a in range(k) for i in range(n)]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    return _pronto(o, mat, .025, 4, pai)

# disco: Z local sai da face, X para a direita da tela, Y para cima. O corpo gira; a pista, lisa, fica no referencial parado
fixo = vazio('eixo do anodo', C)
nx = Vector((-math.cos(VIRA), -math.sin(VIRA), 0)); fixo.rotation_euler = Matrix((Vector((0, 0, 1)).cross(nx), (0, 0, 1), nx)).transposed().to_euler()
disco = vazio('disco'); disco.parent = fixo
torno('prato', [(.2, 0), (R1, 0), (R2 - .12, -.11), (R2 - .12, -.34), (1.5, -.46), (.2, -.46)], corpo, disco)
torno('pista', [(R1, .025), (R2, -.105), (R2, -.2), (R1, -.08)], tungst, fixo)
torno('friso', [(R1 - .07, -.03), (R1 - .07, .035), (R1 - .015, .035), (R1 - .015, -.03)], azul, disco)
for i in range(6):                             # marcas para o giro ser visto; uma é clara
    a = math.radians(60 * i + 30); o = placa('marca', .5, .06, (.93 * math.cos(a), .93 * math.sin(a), .015), casca if i == 2 else azul, .16, disco, .02)
    o.rotation_euler = (0, math.pi / 2, 0); o.rotation_euler = (Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'Y')).to_euler()
cilindro('cubo', .42, .16, (0, 0, .04), aco, 'Z', .05, disco); cilindro('cubo aro', .3, .12, (0, 0, .12), azul, 'Z', .04, disco)
bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=.19, depth=.14, location=(0, 0, .22)); _pronto(bpy.context.object, aco, .025, 3, disco)
cilindro('haste', .17, .7, (0, 0, -.75), aco, 'Z', .02, disco)
cilindro('rotor', .6, 1.3, (0, 0, -1.6), casca, 'Z', .1, fixo); cilindro('rotor cinta', .63, .2, (0, 0, -1.35), azul, 'Z', .05, fixo)
pe = C - nx * 1.6
cilindro('coluna rotor', .15, C.z - .5, (pe.x, pe.y, C.z / 2 - .2), grafite, 'Z', .02)
def base(x, y, r):
    cilindro('base', r, .16, (x, y, .08), grafite, 'Z', .06); cilindro('base aro', r * .8, .1, (x, y, .17), azul, 'Z', .03)
base(pe.x, pe.y, .95)

# cátodo: olha para o ponto focal; o filamento fica fora do copo, à vista de lado
FOCO = C + fixo.rotation_euler.to_matrix() @ Vector((-RM, 0, -.03)); XF = FOCO.x - 1.95   # filamento
k = vazio('catodo', (XF, FOCO.y, FOCO.z))
cilindro('corpo catodo', .56, .84, (-.88, 0, 0), casca, 'X', .12, k, 8); cilindro('cinta catodo', .59, .2, (-.94, 0, 0), azul, 'X', .05, k)
cilindro('copo', .5, .24, (-.4, 0, 0), grafite, 'X', .05, k)
for z in (-.36, .36): cilindro('poste', .045, .4, (-.14, 0, z), aco, 'X', .015, k)
fil = material('filamento', cor('#7d6a58'), .4, .3, 0, cor('#FF9A3C'), 0)
tubo('mola', [(.115 * math.cos(2 * math.pi * 6 * t), .115 * math.sin(2 * math.pi * 6 * t), -.36 + .72 * t) for t in [i / 240 for i in range(241)]], .032, fil, pai=k)
cilindro('coluna catodo', .13, FOCO.z - .6, (XF - .9, FOCO.y, FOCO.z / 2 - .2), grafite, 'Z', .02); base(XF - .9, FOCO.y, .72)
luz_fil = luz_area('luz filamento', (XF + .1, FOCO.y - .5, FOCO.z), (XF - .4, FOCO.y, FOCO.z), .3, 0, cor('#FFB060'))

# calor na pista: T(ângulo) = máximo entre mancha que anda com o disco, ponto focal parado no espaço e rastro
nt, lk = tungst.node_tree.nodes, tungst.node_tree.links
def conta(op, *e):
    m = nt.new('ShaderNodeMath'); m.operation = op
    for i, v in enumerate(e):
        if isinstance(v, (int, float)): m.inputs[i].default_value = v
        else: lk.new(v, m.inputs[i])
    return m.outputs[0]
def valor(nome): v = nt.new('ShaderNodeValue'); v.name = v.label = nome; return v.outputs[0]
GIRO, MANCHA, PONTO, RASTRO, LARG = map(valor, ('giro', 'mancha', 'ponto', 'rastro', 'largura'))
eixos = nt.new('ShaderNodeSeparateXYZ'); lk.new(nt.new('ShaderNodeTexCoord').outputs['Object'], eixos.inputs[0]); lx, ly = eixos.outputs['X'], eixos.outputs['Y']
atras = conta('SUBTRACT', math.pi, conta('ARCTAN2', ly, lx))          # 0 no ponto focal; cresce no sentido do giro
raio = conta('DIVIDE', conta('SUBTRACT', conta('SQRT', conta('ADD', conta('MULTIPLY', lx, lx), conta('MULTIPLY', ly, ly))), RM), .18)
def sino(d): q = conta('DIVIDE', conta('WRAP', d, math.pi, -math.pi), LARG); return conta('EXPONENT', conta('MULTIPLY', conta('MULTIPLY', q, q), -1))
faixa = conta('EXPONENT', conta('MULTIPLY', conta('POWER', conta('ABSOLUTE', raio), 4), -.55))
foi = nt.new('ShaderNodeMapRange'); foi.interpolation_type = 'SMOOTHSTEP'; lk.new(conta('SUBTRACT', GIRO, atras), foi.inputs['Value'])   # só esquenta o trecho que já passou
foi.inputs['From Min'].default_value, foi.inputs['From Max'].default_value = -.05, .15
T = conta('MULTIPLY', faixa, conta('MAXIMUM', conta('MAXIMUM', conta('MULTIPLY', sino(conta('SUBTRACT', atras, GIRO)), MANCHA), conta('MULTIPLY', sino(atras), PONTO)), conta('MULTIPLY', foi.outputs[0], RASTRO)))
rampa = nt.new('ShaderNodeValToRGB'); lk.new(T, rampa.inputs[0]); el = rampa.color_ramp.elements
el[0].color, el[1].position, el[1].color = (0, 0, 0, 1), 1, (1, .93, .78, 1)
for p, c in ((.18, (.12, .024, .001, 1)), (.3, (.3, .075, .003, 1)), (.45, (.85, .09, .004, 1)), (.66, (1, .3, .02, 1)), (.84, (1, .66, .18, 1))): el.new(p).color = c
lk.new(rampa.outputs[0], soquete(tungst, 'Emission Color')); lk.new(conta('ADD', 1, conta('MULTIPLY', conta('POWER', T, 4), 4)), soquete(tungst, 'Emission Strength'))
frio = nt.new('ShaderNodeMix'); frio.data_type = 'RGBA'; lk.new(conta('MINIMUM', conta('MULTIPLY', T, 3.1), .95), frio.inputs['Factor'])   # metal quente não devolve a luz fria do estúdio: sem isto o laranja vira rosa
c_ = [i for i in frio.inputs if i.type == 'RGBA']; c_[0].default_value = cor('#A3AEC8'); c_[1].default_value = (.03, .012, .003, 1)
lk.new(next(o for o in frio.outputs if o.type == 'RGBA'), soquete(tungst, 'Base Color')); lk.new(conta('SUBTRACT', .5, conta('MULTIPLY', frio.inputs['Factor'].links[0].from_socket, .42)), soquete(tungst, 'Specular IOR Level'))
frente = FOCO + nx * .55 + Vector((-.25, 0, 0))
luz_foco = luz_area('luz do foco', frente, FOCO, .35, 0, cor('#FF8A2A')); luz_anel = luz_area('luz do anel', C + nx * 1.6, C, 3.2, 0, cor('#FF6A1A'))

luz_foco.data.specular_factor = luz_anel.data.specular_factor = 0   # sem reflexo redondo no corpo do disco

# elétrons: um fio de contas, sempre no mesmo ritmo e sempre no mesmo lugar do espaço
ciano = material('eletron', cor('#0a3a48'), .3, 0, 0, cor('#4FD8F2'), 1.5); NE, VOO = 12, 24; contas = []
for i in range(NE):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=.082); o = bpy.context.object; o.name = f'eletron {i}'; o.data.materials.append(ciano); bpy.ops.object.shade_smooth(); contas.append(o)
def ritmo(f):                                  # 1 = velocidade normal; 0 nas pausas, com freio e arranque suaves
    v = 1
    for a, b in PAUSAS: v *= max(1 - suave(prog(f, a - 13, a)), suave(prog(f, b, b + 9)))
    return v
relogio = [0]
for f in range(1, FIM + 1): relogio.append(relogio[-1] + (ritmo(f) / VOO if f > SOLTA else 0))
BATE = next(f for f, c in enumerate(relogio) if c >= 1)

# seta do giro, no plano do disco
claro = material('seta', BRANCO, .35, 0, .3, BRANCO, .55); RS, A0, A1 = R2 + .27, math.radians(74), math.radians(-4)
seta = tubo('seta', [(RS * math.cos(A0 + (A1 - A0) * i / 60), RS * math.sin(A0 + (A1 - A0) * i / 60), -.1) for i in range(61)], .05, claro, pai=fixo)
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.17, radius2=0, depth=.36); ponta = _pronto(bpy.context.object, claro, .015, 3, fixo)

cam = camera(s, fstop=2.8)
A, B_, D = (-.34, -.03, 2.16), (-.3, -.05, 2.2), (-.1, -.13, 2.3)
POSES = [(1, A, 32, 8, 17), (72, A, 28, 10, 15.7), (96, A, 28, 10, 15.7), (158, B_, 23, 10, 15), (184, B_, 23, 10, 15), (228, D, 20, 10, 15.9), (FIM, D, 20, 10, 15.9)]

ang = [0]                                      # giro acumulado: arranca, corre e freia no mesmo quadro-congelado das contas
for f in range(1, FIM + 1): ang.append(ang[-1] + 9.6 * suave(prog(f, GIRA[0], GIRA[0] + 26)) * (1 - suave(prog(f, GIRA[1] - 16, GIRA[1]))))
for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f); g = math.radians(ang[f])
    disco.rotation_euler.z = -g; chave(disco, 'rotation_euler')
    q = sai(prog(f, *ACENDE)); anima(forca(fil), 2.6 * q); luz_fil.data.energy = 14 * q; luz_fil.data.keyframe_insert('energy')
    for i, o in enumerate(contas):
        u = relogio[f] - i / NE; v = u % 1; h = (0, 1, -1)[i % 3]
        t = .45 * v + .55 * v * v; de, ate = Vector((XF + .16, FOCO.y, FOCO.z + .25 * h)), FOCO + Vector((-.05, 0, .07 * h))
        o.location = de.lerp(ate, t); o.scale = [max(.001, min(1, v / .12, (1 - v) / .06)) if u > 0 else .001] * 3; o.hide_render = not 1 / VOO < v < 1 - 1 / VOO; chave(o, 'location', 'scale', 'hide_render')   # some na volta ao filamento: o borrão riscaria o caminho inverso
    quente = .56 * suave(prog(f, BATE, PAUSAS[0][0] - 1)) + .44 * suave(prog(f, PAUSAS[0][1] + 1, PAUSAS[1][0] - 4))
    esfria = suave(prog(ang[f], 0, 330))
    anima(GIRO, g); anima(LARG, .13 + .13 * suave(prog(f, PAUSAS[0][1] + 1, PAUSAS[1][0] - 4)) - .08 * esfria)
    anima(MANCHA, quente * (1 - esfria)); anima(PONTO, quente * (1 - .42 * suave(prog(ang[f], 0, 60)))); anima(RASTRO, .27 * min(1, prog(ang[f], 0, 25)))
    luz_foco.data.energy = 30 * quente ** 3 * (1 - .8 * suave(prog(ang[f], 0, 90))); luz_foco.data.keyframe_insert('energy')
    luz_anel.data.energy = 7 * suave(prog(ang[f], 60, 400)); luz_anel.data.keyframe_insert('energy')
    r = suave(prog(f, GIRA[0] + 6, GIRA[0] + 40)); a = A0 + (A1 - A0) * r
    seta.hide_render = ponta.hide_render = r < .015; seta.data.bevel_factor_end = max(.001, r); chave(seta, 'hide_render'); chave(ponta, 'hide_render'); seta.data.keyframe_insert('bevel_factor_end')
    ponta.location = (RS * math.cos(a), RS * math.sin(a), -.1); ponta.rotation_euler = (0, 0, 0)
    ponta.rotation_euler = Vector((math.sin(a), -math.cos(a), 0)).to_track_quat('Z', 'Y').to_euler(); ponta.scale = [max(.001, min(1, r * 12))] * 3; chave(ponta, 'location', 'rotation_euler', 'scale')

confere_pausas(s, PAUSAS)
def calor(f): s.frame_set(f); return [round(v.default_value, 4) for v in (GIRO, MANCHA, PONTO, RASTRO, LARG)]
for a, b in PAUSAS: assert calor(a) == calor(b), f'o calor muda na pausa {a}-{b}'   # confere_pausas não lê estes soquetes
print('CALOR', [calor(a) for a, _ in PAUSAS], 'bate', BATE, 'giro total', round(ang[-1]))
assert calor(PAUSAS[1][0])[0] == 0 and calor(PAUSAS[2][0])[0] > 2 * math.pi       # parado no passo 2; mais de uma volta no 3: o anel inteiro recebeu calor
assert max(calor(PAUSAS[2][0])[1:4]) < max(calor(PAUSAS[1][0])[1:4])              # espalhado é mais fraco
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'anodo-giratorio.blend'), compress=True)
renderizar(s, quais, pasta)
