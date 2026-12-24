"""Padrão fantasma (M34.04). Uso igual ao de cena_inverso.py: blender -b -P cena_aliasing.py -- [quadros|tudo|"1-80"] [escala%] [amostras] [pasta]"""
import bpy, sys, os, math
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit_radiant import *

arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
quais, escala, amostras, pasta = (arg + ['', '100', '32', 'render-aliasing/q'][len(arg):])[:4]
L, A, Z0, FIM = 7.0, 1.12, 2.3, 292       # trecho, amplitude, altura do eixo da onda, quadros
CICLOS, N = 3, 4                          # ciclos reais e amostras por trecho
FALSA = abs(CICLOS - N)                   # |f - fs|
PAUSAS = [(62, 80), (166, 184), (274, 292)]
TOQUE = [109, 118, 127, 136]              # quadro em que cada sonda encosta
RISCO = (202, 246)                        # a onda falsa se desenha

T = [(k + .5) / N for k in range(N)]
def onda(ciclos, t): return A * math.cos(2 * math.pi * ciclos * (t - T[0]))
def xis(t): return (t - .5) * L
PONTOS = [(xis(t), Z0 + onda(CICLOS, t)) for t in T]
for t, (x, z) in zip(T, PONTOS):
    dif = Z0 + onda(FALSA, t) - z
    assert abs(dif) < 1e-9, f'a onda falsa erra o ponto t={t} por {dif}'
    print(f'AMOSTRA x={x:+.4f} real z={z:.6f} falsa z={Z0 + onda(FALSA, t):.6f}')
assert FALSA == 1 and {round(b[0] - a[0], 9) for a, b in zip(PONTOS, PONTOS[1:])} == {L / N}
FIM_REAL = T[0] + (CICLOS * (1 - T[0]) - .25) / CICLOS   # a onda real acaba descendo, na altura em que começa: até o fim do trecho sobrava um gancho
K = 480

s = limpar(); configurar(s, 1080, 810, FIM, int(amostras)); palco(s, (0, 0), True); estudio((0, 0, 2))
s.render.resolution_percentage = int(escala)
s.render.use_motion_blur, s.render.motion_blur_shutter = True, .4

casca = material('porcelana', cor('#E9EDF7'), .28, 0, .6)
azul = material('azul app', AZUL, .3, 0, .6)
grafite = material('grafite', cor('#2a3042'), .35, 0, .5)
aco = material('aco', cor('#B9C4DC'), .25, .6, .3)

# base e portal
caixa('base', (L + 1.5, 1.7, .12), (0, .3, .06), grafite, .05)
caixa('base aro', (L + 1.3, 1.5, .08), (0, .3, .15), azul, .035)
for lado in (-1, 1):
    x = lado * (L / 2 + .42)
    cilindro('coluna', .1, 5.5, (x, .45, 2.9), aco, 'Z', .03)
    cilindro('pe', .3, .16, (x, .45, .25), grafite, 'Z', .05); cilindro('pe aro', .22, .1, (x, .45, .35), azul, 'Z', .03)

# detector: barra que corre nas colunas e quatro sondas
barra = vazio('detector')
caixa('barra', (L + 1.3, .62, .56), (0, .2, 0), casca, .16, barra, 8)
caixa('faixa', (L - .2, .06, .12), (0, -.12, .1), azul, .025, barra)
for lado in (-1, 1): caixa('ponteira', (.34, .72, .66), (lado * (L / 2 + .42), .28, 0), azul, .12, barra, 8)
sondas = []
for k, (x, z) in enumerate(PONTOS):
    cilindro('luva', .25, .3, (x, 0, -.36), azul, 'Z', .06, barra); cilindro('luva aro', .19, .12, (x, 0, -.54), casca, 'Z', .03, barra)
    led = material(f'led {k}', cor('#0b2a55'), .3, 0, 0, cor('#6FE0F2'), 0)
    cilindro('led', .085, .06, (x, -.15, .1), led, 'Y', .015, barra)
    haste = cilindro(f'haste {k}', .065, 1, (x, 0, 0), aco, 'Z', 0)
    ponta = vazio(f'ponta {k}')
    cilindro('punho', .13, .3, (0, 0, .33), casca, 'Z', .04, ponta)
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.03, radius2=.13, depth=.2, location=(0, 0, .1)); _c = bpy.context.object; _c.parent = ponta; _c.data.materials.append(azul)
    for p in _c.data.polygons: p.use_smooth = len(p.vertices) == 4
    sondas.append((haste, ponta, led))

# as duas ondas: fita larga atrás e trilho luminoso na frente, no plano y = 0 das amostras
def par(nome, ciclos, c_fita, c_trilho, larg, r, fim=1):
    xz = [(xis(fim * i / K), Z0 + onda(ciclos, fim * i / K)) for i in range(K + 1)]
    mf = material(nome + ' fita', c_fita, .5, 0, .15, c_fita, .35); mt = material(nome + ' trilho', c_trilho, .3, 0, 0, c_trilho, 1.3)
    return xz, fita(nome + ' fita', xz, larg, .07, mf, larg / 2), tubo(nome + ' trilho', [(x, 0, z) for x, z in xz], r, mt), mf, mt
xz, fr, tr, mfr, mtr = par('real', CICLOS, AZUL, CIANO, .85, .075, FIM_REAL)
xzf, ff, tf, mff, mtf = par('falsa', FALSA, cor('#FF8A00'), AMBAR, 1.0, .1)

# a fita real nasce plana; cada janela da shape key ergue um pedaço dela
J = 13
def janela(j, t): d = abs(t * (J - 1) - j); return .5 + .5 * math.cos(math.pi * d) if d < 1 else 0
formas = []
for o, eixo in ((fr, 1), (tr, 2)):
    for p in o.data.splines[0].points: p.co[eixo] = Z0
    o.shape_key_add(name='plana')
    for j in range(J):
        kb = o.shape_key_add(name=f'j{j}', from_mix=False); kb.slider_min, kb.slider_max = -1, 2
        for i, d in enumerate(kb.data): c = list(d.co); c[eixo] = Z0 + janela(j, i / K) * (xz[i][1] - Z0); d.co = c
        formas.append((j, kb))

# amostras: ponto aceso, fio até a base, moeda numerada; pontos iguais entre as moedas mostram o passo igual
pts = []
for k, (x, z) in enumerate(PONTOS):
    mp = material(f'amostra {k}', BRANCO, .25, 0, .5, BRANCO, 0)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=.2, location=(x, 0, z)); b = bpy.context.object; b.name = f'amostra {k}'
    b.data.materials.append(mp); bpy.ops.object.shade_smooth()
    fio = cilindro(f'fio {k}', .028, 1, (x, 0, 0), mp, 'Z', 0)
    pts.append((b, fio, mp, moeda(str(k + 1), (x, -1.15, .5), (0, 0, 0)), luz_area(f'brilho {k}', (x, -.8, z), (x, 0, z), .5, 0, BRANCO)))
trilha = []
for k in range(N - 1):
    for j in (.32, .5, .68):
        x = PONTOS[k][0] + j * L / N; mt = material('ponto', cor('#2a2e3a'), .5, 0, 0, CIANO, 0)
        p = cilindro('ponto', .075, .07, (x, -1.15, .035), mt, 'Z', .025); trilha.append((p, TOQUE[k] + j * (TOQUE[k + 1] - TOQUE[k]) + 12, x, mt))
bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=.17); cabeca = bpy.context.object; cabeca.name = 'cabeca'
cabeca.data.materials.append(material('cabeca', AMBAR, .3, 0, 0, cor('#FFD28A'), 4)); bpy.ops.object.shade_smooth()

soquete(mff, 'Specular IOR Level').default_value = soquete(mff, 'Coat Weight').default_value = 0   # a contraluz azul deixava o laranja rosado
halo = luz_area('halo', (0, -1.0, 1.9), (0, -1.9, 0), 3.4, 0, AMBAR); halo.data.use_shadow = False
so_piso = bpy.data.collections.new('halo so no piso'); so_piso.objects.link(bpy.data.objects['piso']); halo.light_linking.receiver_collection = so_piso
comp = [0]                                # bevel_factor corre por comprimento: tabela para a cabeça e os pulsos casarem
for a, b in zip(xzf, xzf[1:]): comp.append(comp[-1] + math.dist(a, b))
def x_falsa(u):
    d = u * comp[-1]; i = max(1, next(i for i, c in enumerate(comp) if c >= d - 1e-9)); q = (d - comp[i - 1]) / (comp[i] - comp[i - 1])
    return mistura(xzf[i - 1], xzf[i], q)
def risco(f): return suave(prog(f, *RISCO)) * .5 + prog(f, *RISCO) * .5
CHEGA = [next(f for f in range(*RISCO) if x_falsa(risco(f))[0] >= x) for x, _ in PONTOS]

cam = camera(s, fstop=2.8)
POSES = [(1, (-.1, 0, 2.62), 30, 10, 19.4), (62, (0, 0, 2.55), 16, 11, 18.4), (80, (0, 0, 2.55), 16, 11, 18.4),
         (150, (0, 0, 2.5), -12, 13, 18.4), (184, (0, 0, 2.5), -12, 13, 18.4), (262, (0, 0, 2.55), 8, 12, 18.2), (292, (0, 0, 2.55), 8, 12, 18.2)]
def na_frente(x, y): return x + y * (cam.location.x - x) / cam.location.y   # na linha de visada: a moeda fica sob o seu fio
ALTO, BAIXO = 5.1, 4.75

for f in range(1, FIM + 1):
    s.frame_set(f); anima_camera(cam, POSES, f)
    for j, kb in formas:
        q = f - 3 - 2 * j
        kb.value = 0 if q <= 0 else 1 - math.exp(-q / 7) * math.cos(q * .42) * (1 - prog(f, 40, 60)); kb.keyframe_insert('value')
    zb = ALTO + (BAIXO - ALTO) * salta(prog(f, 81, 102), 1.4) + (ALTO - BAIXO) * salta(prog(f, 188, 210), 1.1) + sum(.07 * impacto(f - t) for t in TOQUE)
    barra.location.z = zb; chave(barra, 'location')
    some = suave(prog(f, 226, 256))       # a onda real esmaece
    for m, cheio, viva, apagada in ((mfr, .35, AZUL, cor('#2b3f85')), (mtr, 1.3, CIANO, cor('#4c6cb8'))):   # sem transparência: granula e pesa no MP4
        anima(soquete(m, 'Base Color'), mistura(viva, apagada, some)); anima(forca(m), cheio * (1 - some))
    r = risco(f); acesa = f > RISCO[0]
    for o in (ff, tf): o.hide_render = not acesa; o.data.bevel_factor_end = max(.001, r); chave(o, 'hide_render'); o.data.keyframe_insert('bevel_factor_end')
    cx, cz = x_falsa(r); cabeca.location = (cx, 0, cz); cabeca.scale = [max(.001, sai(prog(f, RISCO[0] - 6, RISCO[0])) * (1 - suave(prog(f, RISCO[1], RISCO[1] + 8))))] * 3; chave(cabeca, 'location', 'scale')
    halo.data.energy = 110 * r; halo.data.keyframe_insert('energy')
    fecha = math.sin(math.pi * prog(f, 248, 268)); anima(forca(mtf), 1.3 + 1.1 * fecha); anima(forca(mff), .35 + .3 * fecha)
    for k, ((x, z), (haste, ponta, led), (bola, fio, mp, (mr, face, borda, tx), lz)) in enumerate(zip(PONTOS, sondas, pts)):
        c, g = TOQUE[k], CHEGA[k]
        d = suave(prog(f, c - 17, c)) ** 1.6; volta = suave(prog(f, 184 + 2 * k, 202 + 2 * k)); d *= 1 - volta
        casa = zb - 1.0; zp = casa + (z + .12 - casa) * d + (.12 * abs(impacto(f - c - 1, 12)) if f > c else 0)
        ponta.location = (x, 0, zp); topo = zb - .3; haste.location = (x, 0, (topo + zp + .3) / 2); haste.scale.z = topo - zp - .3
        chave(ponta, 'location'); chave(haste, 'location', 'scale')
        anima(forca(led), 3 * sai(prog(f, 84 + 4 * k, 92 + 4 * k)))
        pop = salta(prog(f, c, c + 12), 2.2); troca = prog(f, g - 2, g + 8); pulsa = math.sin(math.pi * prog(f, g - 2, g + 14))
        bola.scale = [max(.001, pop * (1 + .45 * pulsa))] * 3; chave(bola, 'scale')
        anima(forca(mp), .4 * sai(prog(f, c, c + 4)) + 5 * impacto(f - c, 16) ** 2 + 3 * pulsa)
        lz.data.energy = 25 * impacto(f - c, 16) ** 2 + 25 * pulsa; lz.data.keyframe_insert('energy')
        h = (z - .19) * suave(prog(f, c + 3, c + 14)); fio.location = (x, 0, z - h / 2); fio.scale.z = max(.001, h); fio.hide_render = h == 0; chave(fio, 'location', 'scale', 'hide_render')
        q = f - c - 13; aceso = sai(prog(q, 0, 10)); quente = prog(f, g + 4, g + 16)
        mr.scale = [.86 * (1 + .16 * impacto(q))] * 3; mr.location.x = na_frente(x, -1.15); mr.location.z = .5 + quique(q, .22, 10)
        mr.rotation_euler = (Matrix.Rotation(cam.rotation_euler.z * .7, 4, 'Z') @ Matrix.Rotation(math.radians(70), 4, 'X') @ Matrix.Rotation(2 * math.pi * suave(prog(q, 0, 16)), 4, 'Y')).to_euler('XYZ', mr.rotation_euler)
        chave(mr, 'scale', 'location', 'rotation_euler')
        for mt, frio, vivo in ((face, CINZA, cor('#3D6BFF')), (borda, cor('#262b3a'), AZUL_ESC)): anima(soquete(mt, 'Base Color'), mistura(frio, vivo, aceso))
    for p, q, x, mt in trilha: p.location.x = na_frente(x, -1.15); chave(p, 'location'); anima(forca(mt), .9 * sai(prog(f, q, q + 8)))

confere_pausas(s, PAUSAS)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(PASTA, 'aliasing-em-fase.blend'), compress=True)
renderizar(s, quais, pasta)
