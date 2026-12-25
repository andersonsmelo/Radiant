"""Amostra parada da medalha da trilha em 3D: 4 estados x 2 temas, PNG com fundo transparente. Não entra no app.
Renderizar: blender -b -P amostra_medalha.py -- [estado-tema,...|tudo] [amostras]
Montar as pranchas: uv run --no-project --with pillow --with resvg-py python amostra_medalha.py prancha
As duas etapas leem e gravam em SAIDA_ANIMACOES."""
import math, os, sys
sys.dont_write_bytecode = True   # nada de __pycache__ no repositório
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# medalColors de radiant-app/src/ui/theme.ts: face, lábio, miolo
PALETA = {'ouro': ('#FFC21A', '#C98A00', '#F2AE00'), 'azul': ('#2F6BFF', '#1846C9', '#275CEB'),
          'prata': ('#C9D1DE', '#8E99AE', '#B6BFCE'), 'bloqueada': ('#343947', '#22252f', '#2d313d')}
SILHUETA, TEMAS, LADO = '#4B5163', ('tubo', 'protecao'), 408
ORTO, ELEV, CENTRO = 2.17, math.radians(72), -.075     # quadro em raios da medalha, câmera, desvio vertical do centro

def cena(estado, tema, amostras):
    s = limpar(); r = s.render
    r.engine, r.resolution_x, r.resolution_y, r.film_transparent = 'CYCLES', LADO, LADO, True
    s.cycles.samples, s.cycles.use_denoising, s.cycles.max_bounces = amostras, True, 6
    s.view_settings.view_transform = 'Standard'
    r.image_settings.file_format, r.image_settings.color_mode, r.image_settings.compression = 'PNG', 'RGBA', 100
    apagada = estado == 'bloqueada'
    w = bpy.data.worlds.new('mundo'); s.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = cor('#D9CDB8' if estado == 'ouro' else '#AEB9D6'); w.node_tree.nodes['Background'].inputs[1].default_value = .55
    k = {'ouro': 1.05, 'azul': 1.3, 'prata': .85, 'bloqueada': .75}[estado]
    luz_area('principal', (-2.6, 2.6, 4.2), (0, 0, 0), 2.2, 125 * k, cor('#FFF8EC'))
    luz_area('frente', (.6, -4.2, 2.2), (0, 0, 0), 3, 95 * k, cor('#FFF1DC' if estado == 'ouro' else '#F3F6FF'))
    luz_area('recorte azul', (3.2, -.6, .7), (0, 0, 0), 1.6, 45 * k, cor('#FFD9A8' if estado == 'ouro' else '#5C86FF')   # azul sobre ouro daria verde
   )
    c = bpy.data.cameras.new('camera'); c.type, c.ortho_scale = 'ORTHO', ORTO
    cam = bpy.data.objects.new('camera', c); bpy.context.collection.objects.link(cam); s.camera = cam
    d = Vector((0, -math.cos(ELEV), math.sin(ELEV))); cima = Vector((0, math.sin(ELEV), math.cos(ELEV)))
    cam.location = d * 8 + cima * CENTRO; cam.rotation_euler = (math.pi / 2 - ELEV, 0, 0)
    corpo(estado); {'tubo': tubo_rx, 'protecao': escudo, 'corpo': bool}[tema](apagada)   # 'corpo': medalha vazia, para a avaliação numerada
    return s

def torno(nome, perfil, mat, chanfro=.03, n=256):
    """Sólido de revolução em Z; `perfil`: contorno fechado de (raio, z)."""
    k = len(perfil); v = [(q * math.cos(2 * math.pi * i / n), q * math.sin(2 * math.pi * i / n), z) for q, z in perfil for i in range(n)]
    f = [(a * n + i, a * n + (i + 1) % n, (a + 1) % k * n + (i + 1) % n, (a + 1) % k * n + i) for a in range(k) for i in range(n)]
    return malha(nome, v, f, mat, chanfro)

def malha(nome, v, f, mat, chanfro=0, pai=None):
    me = bpy.data.meshes.new(nome); me.from_pydata(v, [], f)
    b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    return _pronto(o, mat, chanfro, 6, pai)

def corpo(estado):
    """Moeda deitada no plano XY: lábio, aro alto e miolo rebaixado."""
    face, labio, miolo = map(cor, PALETA[estado])
    metal = {'ouro': 1, 'azul': .55, 'prata': .9, 'bloqueada': 0}[estado]; rug = .5 if estado == 'bloqueada' else .3
    v = 0 if estado == 'bloqueada' else .5
    m = [material('face', face, rug, metal, v), material('labio', labio, .55, 0, 0, labio, .1), material('miolo', miolo, rug + .1, metal, v)]   # lábio sem metal e com um pouco de luz própria: de lado, ele só refletiria o fundo escuro
    # metal torneado: o brilho vira um leque, como em moeda escovada
    for x in (m[0], m[2]):
        t = x.node_tree.nodes.new('ShaderNodeTangent'); t.direction_type, t.axis = 'RADIAL', 'Z'
        x.node_tree.links.new(t.outputs[0], soquete(x, 'Tangent')); soquete(x, 'Anisotropic').default_value = .6 if metal else 0
    torno('labio', [(.2, -.62), (.985, -.62), (.985, -.05), (.2, -.05)], m[1], .05)
    torno('aro', [(.79, -.06), (1, -.06), (1, .1), (.8, .1)], m[0], .045)
    torno('miolo', [(.0001, -.12), (.82, -.12), (.82, -.04), (.0001, -.04)], m[2], 0)

def tintas(apagada):
    """Materiais do tema; na bloqueada, tudo na cor da silhueta e sem luz."""
    if apagada:
        t = material('silhueta', cor(SILHUETA), .5); return dict.fromkeys(('casca', 'azul', 'grafite', 'luz', 'campo', 'amarelo'), t)
    return dict(casca=material('porcelana', cor('#F3F5FA'), .28, 0, .6), azul=material('azul app', AZUL, .3, 0, .6), grafite=material('grafite', cor('#2a3042'), .35, 0, .5),
                luz=material('luz', cor('#9BEBFF'), .4, 0, 0, cor('#9BEBFF'), .9), campo=material('campo', cor('#14879A'), .3, 0, .6), amarelo=material('amarelo', cor('#FFD23F'), .35, 0, .5))

def tubo_rx(apagada):
    """Cabeçote com os dois cabos, colimador, feixe e o detector embaixo: sem cabos e detector ele vira lanterna."""
    t = tintas(apagada); p = vazio('tubo', (.01, .1, .5)); p.scale = (.93,) * 3; p.rotation_euler = (math.radians(34), math.radians(13), 0)   # tomba para a câmera ver o objeto de cima
    cilindro('ampola', .235, .8, (0, 0, 0), t['casca'], 'X', .06, p, 8)
    for x in (-1, 1):
        cilindro('tampa', .25, .13, (x * .4, 0, 0), t['azul'], 'X', .04, p, 6)
        cilindro('luva', .085, .12, (x * .27, .24, 0), t['grafite'], 'Y', .02, p)
        tubo('cabo', [(x * (.27 + .13 * (1 - math.cos(a))), .27 + .17 * math.sin(a) - .3 * (a / math.pi) ** 3, -.75 * (a / math.pi) ** 2) for a in [math.pi * i / 24 for i in range(25)]], .055, t['grafite'], pai=p)
    caixa('colimador', (.4, .2, .34), (0, -.29, 0), t['casca'], .05, p, 6)
    caixa('moldura', (.46, .07, .38), (0, -.4, 0), t['azul'], .025, p, 6)
    caixa('detector', (.96, .1, .44), (0, -.86, 0), t['grafite'], .04, p, 6)
    if not apagada:
        caixa('detector aceso', (.8, .03, .34), (0, -.81, 0), t['luz'], .012, p)
        v = [(sx * q, y, sz * h) for q, h, y in ((.15, .1, -.42), (.36, .14, -.8)) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        m = material('feixe', cor('#C9F5FF'), .5, 0, 0, cor('#C9F5FF'), 1); n, l = m.node_tree.nodes, m.node_tree.links   # some em direção ao detector
        g, mr = n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeMapRange')
        for a, b in {'From Min': -.8, 'From Max': -.42, 'To Min': .3, 'To Max': .95}.items(): mr.inputs[a].default_value = b
        l.new(n.new('ShaderNodeTexCoord').outputs['Object'], g.inputs[0]); l.new(g.outputs['Y'], mr.inputs['Value']); l.new(mr.outputs[0], soquete(m, 'Alpha'))
        malha('feixe', v, [(0, 1, 2, 3), (4, 5, 6, 7)] + [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)], m, 0, p)

def escudo(apagada):
    t = tintas(apagada); p = vazio('escudo', (0, .01, .02))
    # meia silhueta, do topo à ponta; o outro lado é o espelho
    q = [(0, .56), (.16, .5), (.32, .46), (.47, .45), (.48, .2), (.46, -.02), (.39, -.22), (.27, -.4), (.13, -.52), (0, -.6)]
    meia = [tuple(.5 * (2 * b[i] + (c[i] - a[i]) * u + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * u * u + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * u ** 3) for i in (0, 1))
            for a, b, c, d in zip([q[0]] + q, q, q[1:], q[2:] + [q[-1]]) for u in (j / 8 for j in range(8))] + [q[-1]]
    borda = meia + [(-x, y) for x, y in meia[-2:0:-1]]; n, an = len(borda), 10
    v = [(x * j / an, y * j / an, .11 + .08 * (1 - (x * j / an / .48) ** 2)) for j in range(1, an + 1) for x, y in borda] + [(0, 0, .19)] + [(x, y, -.08) for x, y in borda]
    f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(an - 1) for i in range(n)]
    f += [(an * n, i, (i + 1) % n) for i in range(n)] + [((an - 1) * n + i, (an - 1) * n + (i + 1) % n, an * n + 1 + (i + 1) % n, an * n + 1 + i) for i in range(n)]
    malha('campo', v, f, t['campo'], 0, p)
    tubo('friso', [(x, y, .1 + .08 * (1 - (x / .48) ** 2)) for x, y in borda], .06, t['casca'], True, p)
    cilindro('trifolio centro', .07, .1, (0, .02, .23), t['amarelo'], 'Z', .02, p)
    for k in range(3):
        arco = [math.radians(120 * k + 60 * i / 16) for i in range(17)]
        pl = [(rr * math.cos(a), .02 + rr * math.sin(a)) for rr, aa in ((.115, arco), (.33, arco[::-1])) for a in aa]; m = len(pl)
        malha('pa', [(x, y, z) for z in (.12, .27) for x, y in pl], [tuple(range(m)), tuple(range(m, 2 * m))] + [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)], t['amarelo'], .018, p)

def pranchas():
    import io, re
    import resvg_py
    from PIL import Image, ImageDraw, ImageFont
    raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'); pasta = os.environ['SAIDA_ANIMACOES']
    fonte = lambda q: ImageFont.truetype(os.path.join(raiz, 'radiant-app/node_modules/@expo-google-fonts/sora/800ExtraBold/Sora_800ExtraBold.ttf'), q)
    nova = lambda e, t: Image.open(os.path.join(pasta, f'medalha-{e}-{t}.png')).convert('RGBA')

    def atual(estado, tema, lado):
        """A medalha de hoje, redesenhada com a geometria de JourneyMedal.tsx (raio 34) e o SVG do tema."""
        face, labio, miolo = PALETA[estado]; off = estado == 'bloqueada'; k = 34 / 46
        svg = open(os.path.join(raiz, f'radiant-app/assets/illustrations/src/{tema}.svg')).read()
        arte = re.search(r'<g transform="translate\(60 60\).*</g>', svg, re.S).group()
        if off:   # silhueta: some a luz e tudo vira uma cor
            arte = re.sub(r'<\w+ class="no-sil"[^>]*/>', '', arte)
            arte = re.sub(r'(fill|stroke)="#\w+"', rf'\1="{SILHUETA}"', arte)
        z = 68 * .72 / 120
        doc = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{lado}" height="{lado}" viewBox="-39 -35 78 78"><defs><clipPath id="c"><circle r="34"/></clipPath></defs>
<circle cy="8" r="34" fill="{labio}"/><circle r="34" fill="{face}"/><g clip-path="url(#c)" opacity="{.25 if off else 1}"><g transform="scale({k})" fill="#fff"><path d="M-60,30 L30,-60 L44,-60 L-46,30 Z" opacity=".16"/><path d="M-48,44 L42,-46 L48,-46 L-42,44 Z" opacity=".12"/></g></g>
<circle r="{37 * k}" fill="{miolo}"/><path transform="scale({k})" d="M-37,0 A37,37 0 0,1 37,0 A37,33 0 0,0 -37,0 Z" opacity=".1"/><g transform="translate(0 {-3 * k}) scale({z}) translate(-60 -60)">{arte}</g></svg>'''
        return Image.open(io.BytesIO(bytes(resvg_py.svg_to_bytes(svg_string=doc)))).convert('RGBA')

    m, topo, linha = 40, 150, LADO + 204 + 150
    folha = Image.new('RGB', (8 * (LADO + 16) + 2 * m, topo + 2 * linha), '#13151c'); d = ImageDraw.Draw(folha)
    nomes = {'ouro': 'concluída', 'azul': 'próxima', 'prata': 'neutra', 'bloqueada': 'bloqueada'}
    for l, (titulo, faz) in enumerate((('HOJE (vetor do código; na Home toda aula mostra o átomo)', atual), ('AMOSTRA (Blender)', lambda e, t, q: nova(e, t).resize((q, q), Image.LANCZOS)))):
        y = topo + l * linha; d.text((m, y - 62), titulo, '#EEF0F6', fonte(38))
        for i, (e, t) in enumerate((e, t) for t in TEMAS for e in PALETA):
            x = m + i * (LADO + 16)
            for q, dx, dy in ((LADO, 0, 0), (204, 102, LADO + 12)): a = faz(e, t, q); folha.paste(a, (x + dx, y + dy), a)
            if not l: d.text((x + LADO / 2, 40), nomes[e], '#9AA3B8', fonte(28), 'mm')
    folha.save(os.path.join(pasta, 'amostra-medalha.png'))

    # Home real: (captura, [(centro da face x, y, raio em px, estado, tema)]); a avaliação recebe o número por cima
    casos = (('docs/store/assets/screenshots-ios-67/01-home.png', [(436, 832, 102, 'ouro', 'tubo'), (854, 1376, 120, 'prata', 'corpo'), (436.5, 2063, 102, 'bloqueada', 'protecao')]),
             ('docs/evidence/2026-11-29-lancamento-eua/a4/m01-trilha.png', [(408.5, 1282, 120, 'azul', 'tubo'), (797, 1969, 102, 'bloqueada', 'corpo')]))
    telas = []
    for arq, medalhas in casos:
        antes = Image.open(os.path.join(raiz, arq)).convert('RGB'); depois = antes.copy(); d = ImageDraw.Draw(depois)
        for cx, cy, q, e, t in medalhas:
            f = antes.getpixel((int(cx - 1.6 * q), int(cy + 1.3 * q)))
            for dy in (0, 24): d.ellipse((cx - q - 2, cy + dy - q - 2, cx + q + 2, cy + dy + q + 2), f)
            lado = round(q * ORTO); a = nova(e, t).resize((lado, lado), Image.LANCZOS)
            y = cy + 12 - lado / 2; depois.paste(a, (round(cx - lado / 2), round(y)), a)
            if t == 'corpo': d.text((cx, y + lado * .455), '1', SILHUETA if e == 'bloqueada' else '#1F2430', fonte(round(q * .8)), 'mm')
        telas += [antes, depois]
    alt = 2600; telas = [x.resize((round(x.width * alt / x.height), alt), Image.LANCZOS) for x in telas]
    folha = Image.new('RGB', (sum(x.width + 40 for x in telas) + 40, alt + 140), '#05060a'); d = ImageDraw.Draw(folha); x = 40
    for i, a in enumerate(telas): folha.paste(a, (x, 100)); d.text((x, 30), ('AMOSTRA' if i % 2 else 'HOJE'), '#EEF0F6', fonte(44)); x += a.width + 40
    folha.save(os.path.join(pasta, 'amostra-na-home.png'))

if __name__ == '__main__' and 'prancha' in sys.argv: pranchas()
elif __name__ == '__main__':
    import bpy, bmesh
    from mathutils import Vector
    from kit_radiant import *
    from kit_radiant import _pronto
    arg = sys.argv[sys.argv.index('--') + 1:]; quais = arg[0] if arg else 'tudo'
    todas = [f'{e}-{t}' for e in PALETA for t in (*TEMAS, 'corpo')]
    for nome in todas if quais == 'tudo' else quais.split(','):
        assert nome in todas, f'{nome}: use um de {todas}'
        s = cena(*nome.split('-'), int(arg[1]) if len(arg) > 1 else 128)
        s.render.filepath = os.path.join(PASTA, f'medalha-{nome}.png'); bpy.ops.render.render(write_still=True)
