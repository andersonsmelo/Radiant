"""Ponto focal e nitidez da borda (M06.01). Uso igual ao de cena_inverso.py: blender -b -P cena_penumbra.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-penumbra/q'][len(arg):])[:4]
FIM, PAUSAS = 312, [(76, 94), (150, 168), (218, 236), (292, 312)]
ZD, ZF = .5, 3.75                              # face do receptor e plano do ponto focal
ZO = (1.75, 2.45)                              # topo da peça: perto do receptor e, no último passo, longe dele
FOCO = (.07, .95)                               # diâmetro do ponto focal: pequeno e grande
BORDA, MX, MY = .72, 2.05, 1.2                 # x da borda reta da peça; meia largura e meia profundidade do receptor

def foco(f): return FOCO[0] + (FOCO[1] - FOCO[0]) * (suave(prog(f, 97, 146)) - suave(prog(f, 169, 214)))
def altura(f): return ZO[0] + (ZO[1] - ZO[0]) * suave(prog(f, 238, 287))
def pouso(x, f): return x + (BORDA - x) * (ZF - ZD) / (ZF - altura(f))      # onde o raio que sai de x e raspa a borda chega ao receptor
def penumbra(f): return foco(f) * (altura(f) - ZD) / (ZF - altura(f))       # semelhança de triângulos

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 1.6))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4
s.eevee.volumetric_start, s.eevee.volumetric_end = 8, 20
s.eevee.shadow_ray_count, s.eevee.shadow_step_count = 4, 12      # penumbra larga sem granulado

casca, azul = material('porcelana', cor('#E9EDF7'), .28, 0, .6), material('azul app', AZUL, .3, 0, .6)
escuro, aco = material('grafite', cor('#2a3042'), .35, 0, .5), material('aco', cor('#B9C4DC'), .25, .6, .3)

# receptor: a face só recebe a luz do ponto focal, então o que se vê nela é a sombra de verdade
tela = material('tela', cor('#E8E8E8'), 1); soquete(tela, 'Specular IOR Level').default_value = 0
caixa('receptor', (2 * MX + .3, 2 * MY + .75, .34), (0, -.16, ZD - .2), casca, .12, seg=8)
face = caixa('face', (2 * MX, 2 * MY, .06), (0, 0, ZD - .03), tela, .01)
caixa('receptor base', (2 * MX - .3, 2 * MY + .2, .18), (0, -.1, .09), azul, .06)
marca = material('tique', cor('#C6CEE4'), .5, 0, 0, BRANCO, .25)
caixa('regua', (2 * MX, .36, .02), (0, -MY - .24, ZD - .03), escuro, .008)
for i in range(-4, 5): caixa('tique', (.025, .09 if i % 2 else .15, .01), (i * .45, -MY - .33, ZD - .018), marca, 0)

# coluna de trás segura o tubo e a peça
YC = 1.75
cilindro('coluna', .12, ZF + .6, (0, YC, (ZF + .6) / 2), escuro, 'Z', .02); cilindro('coluna pe', .5, .14, (0, YC, .07), azul, 'Z', .05)
cilindro('braco tubo', .13, YC, (0, YC / 2, ZF + .74), escuro, 'Y', .02)
ZT = ZF + .78
cilindro('ampola', .4, 1.7, (0, 0, ZT), casca, 'X', .1, seg=8)
for lado in (-1, 1):
    cilindro('cinta', .43, .12, (lado * .5, 0, ZT), azul, 'X', .04); cilindro('tampa', .34, .1, (lado * .86, 0, ZT), azul, 'X', .04)
cilindro('bocal', .3, .16, (0, 0, ZF + .4), azul, 'Z', .04); cilindro('pescoco', .035, .3, (0, 0, ZF + .22), aco, 'Z', 0)   # o bocal fica alto para não tapar o ponto focal

# ponto focal: o disco que se vê tem o tamanho exato da luz de área que faz a sombra
brasa = material('foco', AMBAR, .4, 0, 0, cor('#FFE2A8'), 0)
disco = cilindro('ponto focal', .5, .09, (0, 0, ZF + .046), brasa, 'Z', 0)
fonte = luz_area('foco', (0, 0, ZF), (0, 0, 0), FOCO[0], 0, AMBAR)

# peça opaca: bloco de borda reta e dois dentes finos, unidos por uma travessa atrás
peca = vazio('peca'); pec = material('peca', AZUL, .35, 0, .4); ESP = .09; objs = []
for nome, x0, x1, y0, y1 in (('bloco', -.08, BORDA, -.45, .45), ('dente', -.34, -.22, -.45, .4), ('dente', -.6, -.48, -.45, .4), ('travessa', -.6, 0, .3, .45)):
    objs.append(caixa(nome, (x1 - x0, y1 - y0, ESP), ((x0 + x1) / 2, (y0 + y1) / 2, -ESP / 2), pec, .006, peca, 2))
haste = cilindro('haste', .05, YC - .4, (.3, (YC + .4) / 2, -ESP / 2), aco, 'Y', .01, peca); objs.append(haste)
caixa('garra', (.62, .34, .26), (.12, YC, -ESP / 2), azul, .06, peca)

# feixe: ar que espalha, só dentro do tronco que vai do ponto focal ao receptor
v = [(sx * (h if t else MX), sy * (h if t else MY), ZF - .005 if t else ZD) for t, h in ((0, 0), (1, FOCO[0] / 2)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
me = bpy.data.meshes.new('feixe'); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)])
feixe = bpy.data.objects.new('feixe', me); bpy.context.collection.objects.link(feixe); feixe.visible_shadow = False
feixe.shape_key_add(name='pequeno'); largo = feixe.shape_key_add(name='largo')
for i in range(4, 8): largo.data[i].co = [math.copysign(FOCO[1] / 2, c) if k < 2 else c for k, c in enumerate(me.vertices[i].co)]
mf = bpy.data.materials.new('ar'); mf.use_nodes = True; n = mf.node_tree.nodes; n.clear(); me.materials.append(mf)
esp, out = n.new('ShaderNodeVolumeScatter'), n.new('ShaderNodeOutputMaterial'); esp.inputs['Density'].default_value = .05; mf.node_tree.links.new(esp.outputs[0], out.inputs['Volume'])

# luzes: o estúdio não toca a face nem o ar; o ponto focal só alcança o que está no feixe
def lista(nome, objetos, estado):
    c = bpy.data.collections.new(nome)
    for o in objetos: c.objects.link(o)
    for co in c.collection_objects: co.light_linking.link_state = estado
    return c
so_estudio = lista('fora do estudio', [face], 'EXCLUDE'); bpy.data.collections['contra azul exclui'].objects.link(face)
sem_piso = lista('fora do ciano', [face, bpy.data.objects['piso']], 'EXCLUDE')
for co in bpy.data.collections['contra azul exclui'].collection_objects: co.light_linking.link_state = 'EXCLUDE'
for nome in ('principal', 'contra azul', 'contra ciano'):
    bpy.data.objects[nome].data.volume_factor = 0
    if nome != 'contra azul': bpy.data.objects[nome].light_linking.receiver_collection = so_estudio if nome == 'principal' else sem_piso
fonte.light_linking.receiver_collection = lista('no feixe', [face, feixe, *objs], 'INCLUDE')
fonte.light_linking.blocker_collection = lista('faz sombra', objs[:-1], 'INCLUDE')   # a haste é só apoio: a sombra dela confundiria a da peça

# os dois raios das pontas do ponto focal que raspam a borda, e a largura que eles marcam na régua
raio_m = material('raio', CIANO, .3, 0, 0, CIANO, 1.5); raios = [cilindro('raio', .014, 1, (0, 0, 0), raio_m, 'Z', 0) for _ in (0, 1)]
faixa = caixa('largura', (1, .13, .05), (0, 0, 0), raio_m, 0)
def estica(o, a, b, t):
    a, b = Vector(a), Vector(b); b = a.lerp(b, max(.001, t)); d = b - a
    o.location, o.rotation_euler, o.scale = (a + b) / 2, d.to_track_quat('Z', 'Y').to_euler(), (1, 1, d.length); chave(o, 'location', 'rotation_euler', 'scale')

cam = camera(s, fstop=5.6)
POSES = [(1, (0, 0, 2.1), -20, 20, 17.8), (72, (.05, 0, 2.12), -9, 25, 16.8), (312, (.05, 0, 2.12), -9, 25, 16.8)]   # câmera fixa depois da primeira pausa: as larguras se comparam

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f); d, z = foco(f), altura(f)
    liga = suave(prog(f, 12, 40))
    fonte.data.size, fonte.data.energy = d, 120 * liga; fonte.data.keyframe_insert('size'); fonte.data.keyframe_insert('energy')
    anima(forca(brasa), .1 + 1.5 * liga); disco.scale = (d, d, 1); chave(disco, 'scale')
    largo.value = (d - FOCO[0]) / (FOCO[1] - FOCO[0]); largo.keyframe_insert('value')
    peca.location.z = z; chave(peca, 'location')
    desce = suave(prog(f, 40, 66)); a, b = pouso(d / 2, f), pouso(-d / 2, f)
    for o, x, p in zip(raios, (d / 2, -d / 2), (a, b)): estica(o, (x, 0, ZF), (p, 0, ZD), desce); o.hide_render = desce == 0; chave(o, 'hide_render')
    faixa.location = ((a + b) / 2, -MY - .12, ZD + .01); faixa.scale = (max(.03, b - a), max(.001, sai(prog(f, 62, 74))), 1); faixa.hide_render = f < 62; chave(faixa, 'location', 'scale', 'hide_render')

confere_pausas(s, PAUSAS)
for a, b in PAUSAS:
    assert foco(a) == foco(b)
    print('PENUMBRA', a, 'foco', round(foco(a), 3), 'largura', round(penumbra(a), 3), 'ampliação', round((ZF - ZD) / (ZF - altura(a)), 2), 'borda em', round(pouso(0, a), 3))
    assert abs(pouso(-foco(a) / 2, a) - pouso(foco(a) / 2, a) - penumbra(a)) < 1e-9
assert pouso(-foco(150) / 2, 150) < MX and pouso(0, 292) < MX      # a borda da sombra cabe no receptor
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'foco-e-penumbra.blend'), compress=True)
renderizar(s, quais, pasta)
