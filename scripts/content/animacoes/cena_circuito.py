"""Mensagem em circuito fechado (M35.03). Uso igual ao de cena_inverso.py: blender -b -P cena_circuito.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-circuito/q'][len(arg):])[:4]
FIM, PAUSAS = 284, [(78, 96), (162, 180), (266, 284)]
X, RA, RB, ZC, Y = 3.1, 1.22, 1.42, 2.66, -.35      # robôs em ±X; laço elíptico entre eles, no plano y = Y
IDA, VOLTA, CENTRO = (28, 58), (112, 142), (192, 212)
FECHA, SELO = (200, 228), (214, 236)
PULOS = {'e': [(8, 24, .3), (188, 203, .3), (236, 250, .38)], 'd': [(104, 117, .3), (238, 252, .38)]}   # decola, pousa, altura
TRANCO = {'e': [VOLTA[1]], 'd': [IDA[1]]}           # quadro em que a mensagem chega em cada um

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 1.6))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4; s.eevee.shadow_ray_count, s.eevee.motion_blur_steps = 3, 3   # um passo só duplica o ícone em voo

robos = {'e': robo('pede', AZUL), 'd': robo('recebe', AMBAR)}
for k, lado in (('e', -1), ('d', 1)): robos[k]['raiz'].location, robos[k]['raiz'].scale = (lado * X, 0, 0), [1.18] * 3
papel = material('papel', cor('#F2F5FC'), .35, 0, .4, BRANCO, .12); tinta = material('tinta', AZUL, .4, 0, .3)
msg = recado('recado', papel, tinta)
rabo = vazio('rabo'); rabo.parent = msg            # o bico do balão aponta para quem fala
tri = [(-.2, .06), (.2, .06), (.03, -.3)]
me = bpy.data.meshes.new('bico'); me.from_pydata([(x, y, z) for y in (-.075, .075) for x, z in tri], [], [(0, 2, 1), (3, 4, 5), (0, 1, 4, 3), (1, 2, 5, 4), (2, 0, 3, 5)])
o = bpy.data.objects.new('bico', me); bpy.context.collection.objects.link(o); o.location.z = -.5; b = o.modifiers.new('chanfro', 'BEVEL'); b.width, b.segments = .03, 3
o.parent = rabo; o.data.materials.append(papel)
copias = {k: recado('copia ' + k, papel, tinta, robos[k]['vaga']) for k in 'ed'}   # a mesma mensagem, em miniatura, no peito
for c in copias.values(): c.location = (0, -.02, 0)

def elipse(a): return Vector((RA * math.cos(a), Y, ZC + RB * math.sin(a)))
def no_laco(t, volta): return elipse(math.pi * (1 - t) if not volta else -math.pi * t)     # ida por cima, volta por baixo
pontos = []
for volta, c in ((0, CIANO), (1, AMBAR)):
    for i in range(1, 10):
        t = i / 10; mt = material(f'ponto {volta}{i}', cor('#39415a'), .5, 0, 0, c, 0); p = no_laco(t, volta)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=.07, location=p); bpy.context.object.data.materials.append(mt); bpy.ops.object.shade_smooth()
        pontos.append((volta, t, mt, c, bpy.context.object))
arcos = []                                          # os dois arcos partem de quem pediu e se encontram em quem recebeu
for nome, c, sinal in (('arco ida', CIANO, -1), ('arco volta', AMBAR, 1)):
    m = material(nome, c, .3, 0, 0, c, 1.2)
    arcos.append((tubo(nome, [elipse(math.pi + sinal * math.pi * i / 90) for i in range(91)], .085, m), m))

selo = vazio('selo')                                # confirmação
azul, claro = material('selo azul', AZUL, .3, 0, .5, AZUL, .3), material('selo claro', BRANCO, .3, 0, .3, BRANCO, .5)
cilindro('selo aro', .46, .16, (0, 0, 0), claro, 'Y', .05, selo); cilindro('selo face', .38, .1, (0, -.06, 0), azul, 'Y', .03, selo)
tubo('selo certo', [(-.17, -.14, 0), (-.05, -.14, -.13), (.19, -.14, .14)], .05, claro, pai=selo)
brilho = luz_area('brilho', (0, -1.6, 2.4), (0, 0, 2.3), 1.2, 0, BRANCO)

moedas = [moeda(str(n), (0, 0, 0), (0, 0, 0)) for n in (1, 2, 3)]
trilha = []
for k in (0, 1):
    for j in (.36, .5, .64):
        mt = material('ponto', cor('#2a2e3a'), .5, 0, 0, CIANO, 0); p = cilindro('ponto', .06, .06, (0, -1.75, .03), mt, 'Z', .02); trilha.append((p, (k + j - 1) * 1.45, k, mt, j))

cam = camera(s, fstop=2.8)
POSES = [(1, (-.35, 0, 1.58), 15, 8, 18.4), (72, (-.08, 0, 1.6), 7, 9, 18.3), (96, (-.08, 0, 1.6), 7, 9, 18.3),
         (156, (.08, 0, 1.6), -8, 10, 18.3), (180, (.08, 0, 1.6), -8, 10, 18.3), (258, (0, 0, 1.68), 0, 8, 18.2), (284, (0, 0, 1.68), 0, 8, 18.2)]
ACENDE = [IDA[1] + 2, VOLTA[1] + 2, SELO[1] + 1]

def salto(k, f):
    z, sz = 0, 1
    for a, b, h in PULOS[k]:
        t = prog(f, a, b); z += 4 * h * t * (1 - t); sz -= .12 * math.sin(math.pi * prog(f, a - 7, a + 1)); sz += .07 * math.sin(math.pi * t) - .13 * impacto(f - b, 14)
    for c in TRANCO[k]: sz -= .09 * impacto(f - c, 15)
    return z, sz
def fala(k, f):                                     # 0..1 enquanto fala
    return max(math.sin(math.pi * prog(f, a, b)) ** .5 for a, b in ({'e': [(12, 44), (186, 226)], 'd': [(102, 128), (102, 128)]}[k]))

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f); giro = cam.rotation_euler.z
    for k, lado in (('e', -1), ('d', 1)):
        r = robos[k]; z, sz = salto(k, f); v = fala(k, f)
        r['corpo'].location.z = .3 + z; r['corpo'].scale = (sz ** -.5, sz ** -.5, sz)
        tranco = sum(impacto(f - c, 16) for c in TRANCO[k])
        r['raiz'].rotation_euler.z = -lado * math.radians(26)
        r['corpo'].rotation_euler.x = math.radians(-7) * tranco
        aceno = sum(math.sin(math.pi * prog(f, c + 5, c + 17)) for c in TRANCO[k])       # assente ao receber
        r['cabeca'].rotation_euler = (math.radians(13) * aceno + math.radians(4) * v * math.sin(f * .9), 0, 0)
        chave(r['corpo'], 'location', 'scale', 'rotation_euler'); chave(r['raiz'], 'rotation_euler'); chave(r['cabeca'], 'rotation_euler')
        festa = math.sin(math.pi * prog(f, 236, 262))
        for br, l2 in zip(r['bracos'], (-1, 1)):
            de_dentro = l2 == -lado                 # o braço do lado do colega acompanha a fala
            br.rotation_euler.y = -l2 * math.radians(14 + (105 * v if de_dentro else 12 * v) + (95 if de_dentro else 40) * festa); chave(br, 'rotation_euler')
        feliz = f >= {'e': VOLTA[1] + 6, 'd': IDA[1] + 6}[k]
        r['abertos'].scale = [.001] * 3 if feliz else (1, 1, max(.08, 1 - math.sin(math.pi * prog(f, *{'e': (4, 10), 'd': (18, 24)}[k])))); r['sorriso'].scale = [1 if feliz else .001] * 3
        chave(r['abertos'], 'scale'); chave(r['sorriso'], 'scale')
        anima(forca(r['antena']), .4 + 3.5 * v + 2.5 * tranco ** 2)
    copias['e'].scale = [.56] * 3; copias['d'].scale = [max(.001, .56 * salta(prog(f, IDA[1] + 2, IDA[1] + 15), 1.8))] * 3
    for c in copias.values(): chave(c, 'scale')

    # a mensagem: nasce do peito de quem pede, vai por cima, volta por baixo e para no centro
    t1, t2, t3 = (.7 * suave(prog(f, *q)) + .3 * prog(f, *q) for q in (IDA, VOLTA, CENTRO))
    if f <= IDA[0]:
        n = suave(prog(f, 14, IDA[0])); de = Vector((-X + .35, -.9, 1.1)); p = de.lerp(no_laco(0, 0), n); p.z += .5 * math.sin(math.pi * n)
    elif f <= VOLTA[0]: p = no_laco(t1, 0)
    elif f <= CENTRO[0]: p = no_laco(t2, 1)
    else: p = elipse(math.pi).lerp(Vector((0, Y, ZC)), t3); p.z += .5 * math.sin(math.pi * t3)
    p.y = Y - .35; tam = .92 * max(.001, salta(prog(f, 14, 28), 1.5)); bate = impacto(f - IDA[1]) + impacto(f - VOLTA[1]) + impacto(f - CENTRO[1]) + 1.2 * impacto(f - SELO[1])
    msg.location = p; msg.scale = (tam * (1 + .09 * bate), tam, tam * (1 - .09 * bate))
    inclina = .3 * (math.sin(2 * math.pi * t1) - math.sin(2 * math.pi * t2)) * .6
    msg.rotation_euler = (0, inclina, giro * .8); chave(msg, 'location', 'scale', 'rotation_euler')
    lado_fala = -1 + 2 * suave(prog(f, 98, 110)) - 2 * suave(prog(f, 182, 192))
    rabo.location.x = .3 * lado_fala; rabo.scale = [max(.001, 1 - suave(prog(f, *CENTRO)))] * 3; chave(rabo, 'location', 'scale')

    risca = suave(prog(f, *FECHA)); trava = math.sin(math.pi * prog(f, FECHA[1] - 2, FECHA[1] + 24))
    for volta, t, mt, c, o in pontos:
        a = prog(t2 if volta else t1, t - .05, min(1, t + .04)); anima(forca(mt), 1.1 * a); anima(soquete(mt, 'Base Color'), mistura(cor('#39415a'), c, a))
        o.scale = [1 + .7 * math.sin(math.pi * prog(t2 if volta else t1, t - .06, min(1, t + .3)))] * 3; chave(o, 'scale')
    for o, m in arcos:
        o.hide_render = risca == 0; o.data.bevel_factor_end = max(.001, risca); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end'); anima(forca(m), 1.2 + 1.6 * trava)

    # o selo sai da mão de quem pediu e carimba o cartão
    q = prog(f, *SELO); n = suave(q); alvo = Vector((.52, Y - .62, ZC - .42)); de = Vector((-X + 1.15, -.8, 2.2))
    selo.location = de.lerp(alvo, n) + Vector((0, -.7 * math.sin(math.pi * n), .75 * math.sin(math.pi * n)))
    e = max(.001, sai(prog(f, SELO[0] - 6, SELO[0] + 6)) * (1 + .2 * math.sin(math.pi * n)) * (1 + .14 * impacto(f - SELO[1])))
    selo.scale = [e] * 3; selo.rotation_euler = (0, -.7 * math.sin(math.pi * n), giro * .8); chave(selo, 'location', 'scale', 'rotation_euler')
    brilho.data.energy = 14 * math.sin(math.pi * prog(f, SELO[1] - 2, SELO[1] + 16)); brilho.data.keyframe_insert('energy')

    def na_frente(x, y): return x + y * (cam.location.x - x) / cam.location.y
    for n, (mr, face, borda, tx) in enumerate(moedas):
        # a terceira acende na comemoração e só pula: girando, ficava de lado, sem o número
        c = ACENDE[n]; g = sai(prog(f, c, c + 10)); mr.scale = [.66 * (1 + .16 * impacto(f - c))] * 3
        mr.location = (na_frente((n - 1) * 1.45, -1.75), -1.75, .39 + quique(f - c, .25, 11))
        mr.rotation_euler = (Matrix.Rotation(giro * .7, 4, 'Z') @ Matrix.Rotation(math.radians(70), 4, 'X') @ Matrix.Rotation(2 * math.pi * suave(prog(f, c, c + 16)) * (n < 2), 4, 'Y')).to_euler('XYZ', mr.rotation_euler)
        chave(mr, 'scale', 'location', 'rotation_euler')
        for mt, frio, vivo in ((face, CINZA, cor('#3D6BFF')), (borda, cor('#262b3a'), AZUL_ESC)): anima(soquete(mt, 'Base Color'), mistura(frio, vivo, g))
    for p, x, k, mt, j in trilha:
        p.location.x = na_frente(x, -1.75); chave(p, 'location'); c = (VOLTA, FECHA)[k][0] + 24 * j; anima(forca(mt), .9 * sai(prog(f, c, c + 8)))

confere_pausas(s, PAUSAS)
fora = lambda f: (s.frame_set(f), msg.matrix_world.translation.x)[1]
assert abs(fora(PAUSAS[0][0]) - RA) < 1e-3 and abs(fora(PAUSAS[1][0]) + RA) < 1e-3 and abs(fora(PAUSAS[2][0])) < 1e-3   # foi, voltou, fechou no centro
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'confirmacao-em-circuito.blend'), compress=True)
renderizar(s, quais, pasta)
