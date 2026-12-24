"""Kit reaproveitável: cores do app, materiais, luz de estúdio, palco, câmera, cabeçote, moeda e texto."""
import bpy, math, os, sys
from mathutils import Vector, Matrix

AQUI = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(AQUI, '..', '..', '..', 'radiant-app')
PASTA = os.environ.get('SAIDA_ANIMACOES') or sys.exit('defina SAIDA_ANIMACOES: uma pasta fora do repositório para os quadros e o .blend')

def cor(hexa):  # sRGB -> linear
    v = [int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in v) + (1,)

FUNDO, AZUL, AZUL_ESC, CIANO = cor('#13151c'), cor('#2155FF'), cor('#1039BF'), cor('#4A9EFF')
AMBAR, BRANCO, GRAFITE, CINZA = cor('#FFA114'), cor('#EEF0F6'), cor('#1b1e27'), cor('#3a4054')

def limpar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene

def material(nome, base, rug=.35, metal=0, verniz=0, emissao=None, forca=0):
    m = bpy.data.materials.new(nome)
    m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = base
    p.inputs['Roughness'].default_value = rug
    p.inputs['Metallic'].default_value = metal
    p.inputs['Coat Weight'].default_value = verniz
    p.inputs['Coat Roughness'].default_value = .12
    if emissao:
        p.inputs['Emission Color'].default_value = emissao
        p.inputs['Emission Strength'].default_value = forca
    return m

def forca(m):  # soquete animável de emissão
    return m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']

def _pronto(ob, mat, chanfro=0, seg=5, pai=None):
    if mat: ob.data.materials.append(mat)
    if chanfro:
        b = ob.modifiers.new('chanfro', 'BEVEL')
        b.width, b.segments, b.limit_method, b.angle_limit = chanfro, seg, 'ANGLE', math.radians(40)
    for f in ob.data.polygons: f.use_smooth = True
    ob.modifiers.new('normais', 'WEIGHTED_NORMAL').keep_sharp = False
    if pai: ob.parent = pai
    return ob

def caixa(nome, dim, loc, mat, chanfro=.05, pai=None, seg=5):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object; o.name = nome
    o.data.transform(Matrix.Diagonal((*dim, 1)))
    return _pronto(o, mat, chanfro, seg, pai)

def placa(nome, lado, esp, loc, mat, raio=.12, pai=None, chanfro=.03):
    """Quadrado de cantos redondos no plano YZ, espessura em X."""
    n, p = 10, []
    r, h = raio, lado / 2
    for cy, cz, a0 in ((h - r, h - r, 0), (r - h, h - r, 90), (r - h, r - h, 180), (h - r, r - h, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); p.append((cy + r * math.cos(a), cz + r * math.sin(a)))
    k = len(p)
    v = [(-esp / 2, y, z) for y, z in p] + [(esp / 2, y, z) for y, z in p]
    f = [tuple(range(k))[::-1], tuple(range(k, 2 * k))] + [(i, (i + 1) % k, k + (i + 1) % k, k + i) for i in range(k)]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); me.update()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o); o.location = loc
    return _pronto(o, mat, chanfro, 4, pai)

def cilindro(nome, r, comp, loc, mat, eixo='Z', chanfro=.05, pai=None, seg=5):
    rot = {'X': (0, math.pi / 2, 0), 'Y': (math.pi / 2, 0, 0), 'Z': (0, 0, 0)}[eixo]
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=r, depth=comp, location=loc, rotation=rot)
    o = bpy.context.object; o.name = nome
    return _pronto(o, mat, chanfro, seg, pai)

def texto(corpo, tam, mat, loc=(0, 0, 0), pai=None, prof=.035):
    c = bpy.data.curves.new('txt ' + corpo, 'FONT')
    c.body, c.size, c.extrude, c.bevel_depth, c.bevel_resolution = corpo, tam, prof, .008, 3
    c.font = bpy.data.fonts.load(os.path.join(APP, 'node_modules', '@expo-google-fonts', 'sora', '800ExtraBold', 'Sora_800ExtraBold.ttf'), check_existing=True)
    c.align_x, c.align_y = 'CENTER', 'CENTER'
    o = bpy.data.objects.new('txt ' + corpo, c); bpy.context.collection.objects.link(o)
    o.location = loc; c.materials.append(mat)
    if pai: o.parent = pai
    return o

def vazio(nome, loc=(0, 0, 0)):
    o = bpy.data.objects.new(nome, None); bpy.context.collection.objects.link(o); o.location = loc
    return o

def luz_area(nome, loc, alvo, tam, watts, c):
    l = bpy.data.lights.new(nome, 'AREA'); l.shape = 'DISK'; l.size, l.energy, l.color = tam, watts, c[:3]
    o = bpy.data.objects.new(nome, l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(alvo) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o

def moeda(rotulo, loc, giro):
    """A 'moeda' da trilha: borda dupla e face rebaixada. Devolve raiz e materiais da face e da borda."""
    raiz = vazio('moeda ' + rotulo, loc); raiz.rotation_euler = giro
    face = material('moeda face ' + rotulo, CINZA, .5)
    borda = material('moeda borda ' + rotulo, GRAFITE, .5)
    tx = material('moeda texto ' + rotulo, BRANCO, .4, 0, 0, BRANCO, .5)
    cilindro('borda', .56, .2, (0, 0, -.06), borda, chanfro=.05, pai=raiz)
    cilindro('aro', .56, .1, (0, 0, .08), face, chanfro=.04, pai=raiz)
    cilindro('miolo', .43, .04, (0, 0, .125), borda, chanfro=.015, pai=raiz)
    texto(rotulo, .42, tx, (0, 0, .15), raiz, .02)
    return raiz, face, borda, tx

def cabecote(h):
    """Cabeçote de tubo estilizado; foco em (0,0,h), feixe em +X, saída do colimador em x=0,86."""
    r = vazio('cabecote', (0, 0, h))
    casca = material('porcelana', cor('#E9EDF7'), .28, 0, .6)
    azul = material('azul app', AZUL, .3, 0, .6)
    escuro = material('grafite', cor('#20242f'), .35, 0, .5)
    vidro = material('saida', cor('#0b0d14'), .1, 0, 1, AMBAR, 0)
    led = material('led', cor('#0b2a55'), .3, 0, 0, cor('#6FE0F2'), 3)
    cilindro('ampola', .5, 1.7, (-.1, 0, 0), casca, 'Y', .1, r, 8)
    for s in (-1, 1):
        cilindro('cinta', .53, .14, (-.1, s * .46, 0), azul, 'Y', .045, r)
        cilindro('tampa', .43, .1, (-.1, s * .86, 0), azul, 'Y', .045, r, 6)
        for k in range(6):
            a = math.radians(60 * k + 30)
            cilindro('parafuso', .04, .04, (-.1 + .31 * math.cos(a), s * .92, .31 * math.sin(a)), casca, 'Y', .012, r)
        # cabo de alta tensão: sai do topo e volta para a coluna
        cilindro('luva', .15, .24, (-.2, s * .46, .56), escuro, 'Z', .04, r)
        c = bpy.data.curves.new('cabo', 'CURVE'); c.dimensions, c.bevel_depth, c.bevel_resolution = '3D', .085, 8
        sp = c.splines.new('BEZIER'); sp.bezier_points.add(2)
        for bp, co, e, d in zip(sp.bezier_points, ((-.2, s * .46, .6), (-.92, s * .34, .1), (-.12, s * .06, -1.05)),
                                ((-.2, s * .46, .3), (-.92, s * .38, .75), (-.55, s * .12, -1.05)),
                                ((-.2, s * .46, 1.05), (-.92, s * .3, -.55), (0, 0, -1.05))):
            bp.co, bp.handle_left, bp.handle_right = co, e, d
        c.materials.append(escuro); o = bpy.data.objects.new('cabo', c); bpy.context.collection.objects.link(o); o.parent = r
    cilindro('pescoco', .36, .3, (.42, 0, 0), escuro, 'X', .03, r)
    caixa('colimador', (.46, .92, .92), (.62, 0, 0), casca, .13, r, 8)
    placa('moldura', .66, .08, (.85, 0, 0), azul, .16, r)
    placa('janela', .44, .08, (.875, 0, 0), vidro, .08, r, .015)
    for i in range(3): cilindro('led', .035, .03, (.5 + .12 * i, -.465, .28), led, 'Y', .008, r)
    cilindro('manipulo', .13, .14, (.62, -.5, -.08), azul, 'Y', .04, r)
    # coluna até o chão
    cilindro('coluna', .13, h - .4, (-.1, 0, -h / 2 - .2), escuro, 'Z', .02, r)
    cilindro('colar', .22, .2, (-.1, 0, -.56), azul, 'Z', .05, r)
    cilindro('base', .75, .16, (-.1, 0, -h + .08), escuro, 'Z', .06, r)
    cilindro('base aro', .6, .1, (-.1, 0, -h + .17), azul, 'Z', .03, r)
    return r, vidro

def palco(s, centro=(4, 0), some_na_borda=False):
    """Piso acetinado que se dissolve na cor de fundo do app, sem horizonte. `some_na_borda`: também nas bordas do quadro, para não haver emenda com a tela."""
    w = bpy.data.worlds.new('mundo'); s.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = FUNDO
    m = material('piso', cor('#1b2030'), .5)
    n, l = m.node_tree.nodes, m.node_tree.links
    geo, mp, ln = n.new('ShaderNodeNewGeometry'), n.new('ShaderNodeVectorMath'), n.new('ShaderNodeVectorMath')
    mp.operation, ln.operation = 'SUBTRACT', 'LENGTH'; mp.inputs[1].default_value = (*centro, 0)
    fx = n.new('ShaderNodeMapRange'); fx.interpolation_type = 'SMOOTHERSTEP'
    fx.inputs['From Min'].default_value, fx.inputs['From Max'].default_value = 4, 13
    em, mix = n.new('ShaderNodeEmission'), n.new('ShaderNodeMixShader'); em.inputs[0].default_value = FUNDO
    l.new(geo.outputs['Position'], mp.inputs[0]); l.new(mp.outputs[0], ln.inputs[0]); l.new(ln.outputs['Value'], fx.inputs['Value'])
    fim = fx.outputs[0]
    if some_na_borda:
        fica = n.new('ShaderNodeMath'); fica.operation = 'SUBTRACT'; fica.inputs[0].default_value = 1; l.new(fim, fica.inputs[1]); fim = fica.outputs[0]
        jan = n.new('ShaderNodeSeparateXYZ'); l.new(n.new('ShaderNodeTexCoord').outputs['Window'], jan.inputs[0])
        for eixo, a, b in (('X', 0, .3), ('X', 1, .7), ('Y', 0, .3)):   # esquerda, direita, base: fração do quadro em que o piso já sumiu e em que está inteiro; o produto arredonda os cantos
            mr, mx = n.new('ShaderNodeMapRange'), n.new('ShaderNodeMath'); mr.interpolation_type, mx.operation = 'SMOOTHERSTEP', 'MULTIPLY'
            for k, v in {'From Min': a, 'From Max': b, 'To Min': 0, 'To Max': 1}.items(): mr.inputs[k].default_value = v
            l.new(jan.outputs[eixo], mr.inputs['Value']); l.new(fim, mx.inputs[0]); l.new(mr.outputs[0], mx.inputs[1]); fim = mx.outputs[0]
        some = n.new('ShaderNodeMath'); some.operation = 'SUBTRACT'; some.inputs[0].default_value = 1; l.new(fim, some.inputs[1]); fim = some.outputs[0]
    l.new(fim, mix.inputs[0]); l.new(n['Principled BSDF'].outputs[0], mix.inputs[1]); l.new(em.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], n['Material Output'].inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=120, location=(*centro, 0)); bpy.context.object.name = 'piso'; bpy.context.object.data.materials.append(m)

def estudio(centro=(3.5, 0, 1.5)):
    luz_area('principal', (-3, -8, 9), centro, 5, 1000, cor('#F3F6FF'))
    luz_area('contra azul', (10, 7, 3.2), centro, 5, 800, cor('#3D6BFF'))
    # a contraluz recorta os objetos, mas não pinta o piso
    fora = bpy.data.collections.new('contra azul exclui'); fora.objects.link(bpy.data.objects['piso'])
    fora.collection_objects[0].light_linking.link_state = 'EXCLUDE'
    bpy.data.objects['contra azul'].light_linking.receiver_collection = fora
    luz_area('contra ciano', (-4, 6, 4), (0, 0, 2), 3.5, 260, cor('#6FA8FF'))

def configurar(s, larg, alt, quadros, amostras):
    r = s.render
    r.engine, r.resolution_x, r.resolution_y, r.fps = 'BLENDER_EEVEE', larg, alt, 30
    s.frame_start, s.frame_end = 1, quadros
    e = s.eevee
    e.taa_render_samples, e.use_raytracing = amostras, True
    e.volumetric_tile_size, e.volumetric_samples = '2', 128
    e.use_volume_custom_range = True; e.volumetric_start, e.volumetric_end = 3, 32
    s.view_settings.view_transform = 'Standard'
    r.image_settings.file_format = 'PNG'
    # brilho (bloom) no compositor
    g = bpy.data.node_groups.new('pos', 'CompositorNodeTree'); s.compositing_node_group = g
    g.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    rl, gl, out = g.nodes.new('CompositorNodeRLayers'), g.nodes.new('CompositorNodeGlare'), g.nodes.new('NodeGroupOutput')
    for k, v in {'Type': 'Bloom', 'Threshold': .9, 'Smoothness': .3, 'Strength': .35, 'Size': .55}.items(): gl.inputs[k].default_value = v
    g.links.new(rl.outputs['Image'], gl.inputs['Image']); g.links.new(gl.outputs['Image'], out.inputs[0])

def camera(s, lente=70, fstop=1.4):
    c = bpy.data.cameras.new('camera'); c.lens = lente; c.dof.use_dof, c.dof.aperture_fstop = True, fstop
    o = bpy.data.objects.new('camera', c); bpy.context.collection.objects.link(o); s.camera = o
    return o

def pose_camera(o, alvo, azim, elev, dist):
    """azim: 0 = de lado; positivo = do lado da fonte, vendo a face iluminada."""
    a, e = math.radians(azim), math.radians(elev)
    d = Vector((-math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    o.location = Vector(alvo) + d * dist
    o.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler('XYZ', o.rotation_euler)
    o.data.dof.focus_distance = dist

# curvas
def prog(f, a, b): return min(1, max(0, (f - a) / (b - a)))
def suave(t): return t * t * t * (t * (6 * t - 15) + 10)
def sai(t): return 1 - (1 - t) ** 4
def salta(t, s=1.3): return 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2

# --- acrescentado para a cena da mediana ---
def pixel(nome, valor, lado=1):
    """Cubo-pixel: carcaça azul e janelas que emitem exatamente o cinza `valor` (0-255).
    Raiz na base (posição e achatamento) > giro no centro. Devolve raiz, giro, carcaça e luz que cai no piso."""
    c = cor('#%02x%02x%02x' % ((valor,) * 3))
    raiz = vazio(nome); giro = vazio(nome + ' giro', (0, 0, lado / 2)); giro.parent = raiz
    casca = material(nome + ' casca', AZUL_ESC, .28, 0, .6, CIANO, 0)
    tom = material(nome + ' tom', (0, 0, 0, 1), .3, 0, 0, c, 1)
    tom.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0   # nada de reflexo: o cinza da janela é o dado
    caixa(nome + ' corpo', (lado,) * 3, (0, 0, 0), casca, .13 * lado, giro, 8)
    h, q = lado * .495, math.pi / 2
    for loc, rot in (((0, -h, 0), (0, 0, q)), ((0, h, 0), (0, 0, q)), ((h, 0, 0), (0, 0, 0)), ((-h, 0, 0), (0, 0, 0)), ((0, 0, h), (0, q, 0)), ((0, 0, -h), (0, q, 0))):
        placa(nome + ' janela', .74 * lado, .05, loc, tom, .15 * lado, giro, .02).rotation_euler = rot
    lz = luz_area(nome + ' luz', (0, -.62 * lado, .5 * lado), (0, -2.2 * lado, -.4 * lado), .9 * lado, 26 * c[0], BRANCO); lz.parent = raiz; lz.data.use_shadow = False
    return raiz, giro, casca, lz

def tubo(nome, pontos, raio, mat, fechado=False, pai=None):
    """Fio luminoso; anime `data.bevel_factor_start/end` para desenhá-lo."""
    c = bpy.data.curves.new(nome, 'CURVE'); c.dimensions, c.bevel_depth, c.bevel_resolution, c.use_fill_caps = '3D', raio, 6, True
    sp = c.splines.new('POLY'); sp.points.add(len(pontos) - 1); sp.use_cyclic_u = fechado
    for p, co in zip(sp.points, pontos): p.co = (*co, 1)
    c.bevel_factor_mapping_start = c.bevel_factor_mapping_end = 'SPLINE'
    c.materials.append(mat); o = bpy.data.objects.new(nome, c); bpy.context.collection.objects.link(o)
    if pai: o.parent = pai
    return o

def retangulo_redondo(larg, alt, r, n=12):
    """Pontos no plano XZ, centro na origem, começando no meio da base."""
    p = [(0, 0, -alt / 2)]
    for cx, cz, a0 in ((larg / 2 - r, r - alt / 2, -90), (larg / 2 - r, alt / 2 - r, 0), (r - larg / 2, alt / 2 - r, 90), (r - larg / 2, r - alt / 2, 180)):
        p += [(cx + r * math.cos(math.radians(a0 + 90 * i / n)), 0, cz + r * math.sin(math.radians(a0 + 90 * i / n))) for i in range(n + 1)]
    return p

# --- acrescentado para as cenas do aliasing e do circuito fechado ---
def mistura(a, b, t): return tuple(p + (q - p) * t for p, q in zip(a, b))
def chave(o, *props):
    for p in props: o.keyframe_insert(p)
def anima(sock, v): sock.default_value = v; sock.keyframe_insert('default_value')
def soquete(m, nome): return m.node_tree.nodes['Principled BSDF'].inputs[nome]
def impacto(q, dur=16): return math.exp(-q / 4.5) * math.cos(q * .8) * (1 - prog(q, 0, dur)) if 0 <= q < dur else 0
def quique(q, h=.13, dur=9): return 4 * h * (q / dur) * (1 - q / dur) if 0 < q < dur else 0

def anima_camera(cam, poses, f):
    """poses: (quadro, alvo, azimute, elevação, distância)."""
    for (a, pa, *ra), (b, pb, *rb) in zip(poses, poses[1:]):
        if a <= f <= b: t = suave(prog(f, a, b)); pose_camera(cam, mistura(pa, pb, t), *mistura(ra, rb, t))
    chave(cam, 'location', 'rotation_euler'); cam.data.dof.keyframe_insert('focus_distance')

def fita(nome, xz, larg, esp, mat, y=0):
    """Fita contínua: segue os pontos (x, z), com largura em Y e centro em `y`. Anime bevel_factor_* ou shape keys."""
    o = tubo(nome, [(x, z, 0) for x, z in xz], esp / 2, mat)
    o.data.extrude = max(0, (larg - esp) / 2); o.data.twist_mode = 'Z_UP'
    o.rotation_euler = (math.pi / 2, 0, 0); o.location.y = y
    return o

def confere_pausas(s, pausas):
    """Aborta se objeto, soquete de material, curva ou shape key mudar dentro de uma pausa."""
    def retrato():
        r = {o.name: [round(k, 4) for l in o.matrix_world for k in l] + [o.hide_render] for o in s.objects}
        r |= {'mat ' + m.name: [round(k, 4) for i in ('Emission Strength', 'Alpha') for k in [soquete(m, i).default_value]] + [round(k, 4) for i in ('Base Color', 'Emission Color') for k in soquete(m, i).default_value]
              for m in bpy.data.materials if m.node_tree and 'Principled BSDF' in m.node_tree.nodes}
        r |= {'curva ' + c.name: [round(c.bevel_factor_start, 4), round(c.bevel_factor_end, 4)] for c in bpy.data.curves}
        r |= {'luz ' + l.name: [round(l.energy, 3)] for l in bpy.data.lights}
        r |= {'forma ' + k.name: [round(b.value, 4) for b in k.key_blocks] for k in bpy.data.shape_keys}
        return r
    for a, b in pausas:
        s.frame_set(a); ref = retrato()
        for q in range(a + 1, b + 1):
            s.frame_set(q); agora = retrato(); mexe = [k for k in ref if ref[k] != agora[k]]
            assert not mexe, f'pausa {a}-{b} se move no quadro {q}: {mexe[:8]}'
        print('PAUSA', a, b, 'imóvel')

def renderizar(s, quais, pasta):
    """quais: '' (nada), 'tudo', '1-80' ou '20,60'."""
    alvo = os.path.join(PASTA, pasta, 'q'); os.makedirs(os.path.dirname(alvo), exist_ok=True)
    if quais == 'tudo' or '-' in quais:
        if '-' in quais: s.frame_start, s.frame_end = map(int, quais.split('-'))
        s.render.filepath = alvo; bpy.ops.render.render(animation=True)
    elif quais:
        for f in map(int, quais.split(',')):
            s.frame_set(f); s.render.filepath = f'{alvo}{f:04d}.png'; bpy.ops.render.render(write_still=True)

def cartao(nome, larg, alt, esp, loc, mat, raio=.12, pai=None, chanfro=.03):
    """Retângulo de cantos redondos no plano XZ (de frente para -Y), espessura em Y."""
    p = [(x, z) for x, _, z in retangulo_redondo(larg, alt, raio)[1:]]; k = len(p)
    v = [(x, -esp / 2, z) for x, z in p] + [(x, esp / 2, z) for x, z in p]
    f = [tuple(range(k)), tuple(range(k, 2 * k))[::-1]] + [(i, k + i, k + (i + 1) % k, (i + 1) % k) for i in range(k)]
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f); me.update()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o); o.location = loc
    return _pronto(o, mat, chanfro, 4, pai)

def recado(nome, papel, tinta, pai=None):
    """A mensagem: cartão claro com um ícone de lista. Raiz no centro; o ícone é igual em qualquer cópia."""
    r = vazio(nome)
    if pai: r.parent = pai
    cartao(nome + ' cartao', 1.2, 1, .16, (0, 0, 0), papel, .24, r, .05)
    for i, w in enumerate((.56, .4, .5)):
        z = .25 - .25 * i
        cilindro(nome + ' marca', .075, .07, (-.36, -.1, z), tinta, 'Y', .02, r)
        cartao(nome + ' linha', w, .11, .07, (-.18 + w / 2, -.1, z), tinta, .05, r, .02)
    return r

def robo(nome, tom):
    """Robozinho no espírito do mascote, de frente para -Y. Devolve raiz (chão), corpo (salto e achatamento), cabeça, braços,
    olhos abertos, olhos sorrindo, vaga do recado no peito e material da antena."""
    raiz, corpo = vazio(nome), vazio(nome + ' corpo', (0, 0, .3)); corpo.parent = raiz
    casca = material(nome + ' casca', cor('#E9EDF7'), .28, 0, .6); cor_ = material(nome + ' cor', tom, .3, 0, .6)
    vidro = material(nome + ' visor', cor('#0c1226'), .15, 0, .5); esc = material(nome + ' base', cor('#2a3042'), .35, 0, .5)
    luz = material(nome + ' olhos', cor('#6FE0F2'), .3, 0, 0, cor('#6FE0F2'), 1.6); ant = material(nome + ' antena', tom, .3, 0, .3, tom, .4)
    cilindro('base', .92, .14, (0, 0, .07), esc, 'Z', .05, raiz); cilindro('base aro', .78, .1, (0, 0, .16), cor_, 'Z', .03, raiz)
    caixa('tronco', (1.3, .95, 1.1), (0, 0, .58), casca, .32, corpo, 10); cilindro('cinto', .3, .16, (0, 0, .02), cor_, 'Z', .04, corpo)
    cartao('peito', .84, .72, .1, (0, -.46, .6), vidro, .18, corpo)
    vaga = vazio(nome + ' vaga', (0, -.55, .6)); vaga.parent = corpo
    cilindro('pescoco', .27, .3, (0, 0, 1.2), cor_, 'Z', .04, corpo)
    cab = vazio(nome + ' cabeca', (0, 0, 1.3)); cab.parent = corpo
    caixa('cranio', (1.7, 1.15, 1.2), (0, 0, .62), casca, .4, cab, 12)
    cartao('visor', 1.3, .8, .14, (0, -.55, .6), vidro, .3, cab, .05)
    for lado in (-1, 1):
        cilindro('orelha', .27, .2, (lado * .9, 0, .62), cor_, 'X', .07, cab)
    cilindro('mastro', .045, .34, (0, 0, 1.36), casca, 'Z', 0, cab)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=.13, location=(0, 0, 1.58)); b = bpy.context.object; b.parent = cab; b.data.materials.append(ant); bpy.ops.object.shade_smooth()
    abertos, sorriso = vazio(nome + ' abertos', (0, -.64, .64)), vazio(nome + ' sorriso', (0, -.64, .64)); abertos.parent = sorriso.parent = cab
    for lado in (-1, 1):
        cartao('olho', .17, .32, .04, (lado * .28, 0, 0), luz, .08, abertos, .01)
        tubo('olho feliz', [(lado * .28 + .15 * math.cos(a), 0, .17 * math.sin(a) - .06) for a in [math.pi * i / 16 for i in range(17)]], .042, luz, pai=sorriso)
    tubo('boca', [(.15 * math.cos(a), -.64, .44 + .1 * math.sin(a)) for a in [math.pi + math.pi * i / 16 for i in range(17)]], .028, luz, pai=cab)
    bracos = []
    for lado in (-1, 1):
        o = vazio(nome + ' ombro', (lado * .72, 0, .9)); o.parent = corpo; bracos.append(o)
        cilindro('braco', .13, .56, (0, 0, -.28), casca, 'Z', .06, o)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=.19, location=(0, 0, -.6)); m = bpy.context.object; m.parent = o; m.data.materials.append(cor_); bpy.ops.object.shade_smooth()
    return dict(raiz=raiz, corpo=corpo, cabeca=cab, bracos=bracos, abertos=abertos, sorriso=sorriso, vaga=vaga, antena=ant)
