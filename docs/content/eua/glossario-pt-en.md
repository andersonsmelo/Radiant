# Glossário Técnico e de Interface (pt-BR → en-US) — Lançamento EUA

> **Escopo e regra D1 (decisão do dono em 2026-11-29):** este glossário padroniza a tradução das 40 unidades do currículo (`content-manifest/rtg-2026/aulas/*.json`) e da interface do app para inglês americano (`en-US`). Organizações como **ASRT**, **ACR**, **NCRP**, **AAPM**, **FDA**, **NIST** e livros-texto americanos são citadas aqui apenas como **fontes terminológicas internas**. Conforme a decisão **D1** de [`docs/plans/2026-11-29-lancamento-eua.md`](../../plans/2026-11-29-lancamento-eua.md), o app, a ficha nas lojas e as aulas **não** prometem preparo para o exame do ARRT e **não** exibem as marcas `ARRT` nem `ASRT` ao usuário.

---

## 1. Referências primárias dos EUA (fontes citadas nas tabelas)

Para manter as tabelas legíveis e rastreáveis, cada entrada referencia um código de fonte abaixo. Todas as URLs listadas com data `2026-11-29` responderam **HTTP 200** nesta data.

| Código | Referência / Instituição | URL primária | Data de acesso |
| --- | --- | --- | --- |
| **ASRT-PS** | American Society of Radiologic Technologists — *Practice Standards for Medical Imaging and Radiation Therapy* | `https://www.asrt.org/main/standards-and-regulations/professional-practice/practice-standards-online` | 2026-11-29 |
| **ACR-PPTS** | American College of Radiology — *Practice Parameters and Technical Standards* | `https://www.acr.org/clinical-resources/clinical-tools-and-reference/practice-parameters-and-technical-standards` | 2026-11-29 |
| **RadInfo** | RadiologyInfo.org (ACR & RSNA — glossário e páginas de exames em en-US) | `https://www.radiologyinfo.org/` | 2026-11-29 |
| **FDA-Rad** | U.S. FDA — *Radiography* (Radiation-Emitting Products) | `https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/radiography` | 2026-11-29 |
| **FDA-CT** | U.S. FDA — *Computed Tomography (CT)* | `https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/computed-tomography-ct` | 2026-11-29 |
| **FDA-Fluoro** | U.S. FDA — *Fluoroscopy* | `https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/fluoroscopy` | 2026-11-29 |
| **FDA-MQSA** | U.S. FDA — *Mammography Quality Standards Act (MQSA) Program* | `https://www.fda.gov/radiation-emitting-products/mammography-quality-standards-act-mqsa-and-mqsa-program` | 2026-11-29 |
| **FDA-US** | U.S. FDA — *Ultrasound Imaging* | `https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging` | 2026-11-29 |
| **NCRP** | National Council on Radiation Protection and Measurements | `https://ncrponline.org/` | 2026-11-29 |
| **AAPM** | American Association of Physicists in Medicine — *Published Reports* (ex.: Report 116 / EI-DI; Report 96 / CT dosimetry) | `https://www.aapm.org/pubs/reports/` | 2026-11-29 |
| **NIST-SI** | National Institute of Standards and Technology — *SI Units* | `https://www.nist.gov/pml/owm/metric-si/si-units` | 2026-11-29 |
| **OpenStax** | OpenStax — *Anatomy and Physiology 2e* (Rice University, CC BY 4.0) | `https://openstax.org/details/books/anatomy-and-physiology-2e` | 2026-11-29 |
| **Bontrager** | Lampignano & Kendrick, *Bontrager's Textbook of Radiographic Positioning and Related Anatomy*, 10th ed. (Elsevier, 2021) | Livro-texto impresso (padrão curricular EUA) | Referência editorial |
| **Merrill's** | Long, Rollins & Smith, *Merrill's Atlas of Radiographic Positioning and Procedures*, 15th ed. (Elsevier, 2023) | Livro-texto impresso (padrão curricular EUA) | Referência editorial |
| **Bushong** | Stewart C. Bushong, *Radiologic Science for Technologists*, 12th ed. (Elsevier, 2021) | Livro-texto impresso (padrão curricular EUA) | Referência editorial |
| **Fauber** | Terri L. Fauber, *Radiographic Imaging and Exposure*, 6th ed. (Elsevier, 2020) | Livro-texto impresso (padrão curricular EUA) | Referência editorial |
| **UI-App** | Código-fonte do app (`radiant-app/src/`) e convenção de apps educacionais em `en-US` | `radiant-app/src/` (repositório) | 2026-11-29 |

---

## 2. Unidades e convenções nos EUA (subsídio à Decisão D8 — sem decidir)

A decisão **D8** (`docs/plans/2026-11-29-lancamento-eua.md`, § 2) cabe ao dono. O levantamento abaixo compara o que as referências americanas adotam na prática e apresenta uma **recomendação** para facilitar a decisão na Porta P2.

| Dimensão | O que as referências dos EUA usam | Fontes primárias (URL / referência e data) | Recomendação (aguarda D8 do dono) |
| --- | --- | --- | --- |
| **Grandezas de radiação (dose e atividade)** | Padrões técnicos, regulação recente e livros modernos nos EUA adotam **SI como unidade principal**: `mGy` / `Gy` (dose absorvida e kerma no ar), `mSv` / `Sv` (dose equivalente e efetiva), `Bq` / `MBq` (atividade). A prática clínica hospitalar e regulamentos mais antigos (10 CFR Part 20 da NRC) ainda convivem com **unidades convencionais** (`rad`, `rem`, `mrem`, `R`, `mCi`) em dosímetros antigos e medicina nuclear. | **NCRP** (`https://ncrponline.org/`, 2026-11-29); **NIST-SI** (`https://www.nist.gov/pml/owm/metric-si/si-units`, 2026-11-29); **FDA-CT** (`https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/computed-tomography-ct`, 2026-11-29); **Bushong** (12th ed.). | **Recomendar SI como padrão principal** (`mGy`, `mSv`, `MBq`, `Gy`), com menção à equivalência convencional entre parênteses **apenas** quando a lição ensinar conversão de unidades ou limites históricos dos EUA (ex.: `50 mSv (5 rem)`). Mantém paridade total com os 40 JSONs atuais (`mSv`, `mGy`, `keV`, `MHz`, `T`). |
| **Distâncias de posicionamento (SID / DFRI)** | Em salas de radiografia nos EUA, a rotina fala em **polegadas** (`40 in` para mesa/grade padrão, `72 in` para tórax e coluna cervical lateral). Os dois maiores livros-texto americanos (**Bontrager** e **Merrill's**) imprimem **notação dupla**: polegadas seguidas de centímetros entre parênteses (`40 in (100 cm)`, `72 in (180 cm)`). | **Bontrager** (10th ed.); **Merrill's** (15th ed.); **FDA-Rad** (`https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/radiography`, 2026-11-29). | **Recomendar notação dupla para SID/DFRI** (`40 in (100 cm)`, `72 in (180 cm)`), porque atende imediatamente estudantes clínicos nos EUA sem perder precisão métrica. |
| **Espessura de corte, anatomia e blindagem** | TC, RM, ultrassom, anatomia e distâncias de proteção usam **sistema métrico** (`mm`, `cm`, `m`) em toda a literatura americana (ex.: `1.5 T`, `3 T`, `5 mm slice`, `2 m`). | **ACR-PPTS** (`https://www.acr.org/clinical-resources/clinical-tools-and-reference/practice-parameters-and-technical-standards`, 2026-11-29); **RadInfo** (`https://www.radiologyinfo.org/`, 2026-11-29); **FDA-CT** (2026-11-29). | **Recomendar métrico puro (`mm`, `cm`, `m`)** para cortes de TC/RM, anatomia, tamanhos de campo (exceto formatos de receptor tradicionais quando citados em polegadas) e blindagem. |
| **Separador decimal e de milhar** | Inglês americano e NIST usam **ponto (`.`)** como separador decimal (`1.5 T`, `0.5 mm`, `2.5 mSv`) e **vírgula (`,`)** como separador de milhar (`1,000`, `10,000`). O corpus atual em pt-BR tem 134 ocorrências com vírgula decimal em texto corrido que devem ser convertidas. | **NIST-SI** (`https://www.nist.gov/pml/owm/metric-si/si-units`, 2026-11-29). | **Recomendar ponto decimal (`.`) e vírgula de milhar (`,`)** em 100% do conteúdo e da interface `en-US`, sempre com espaço entre número e unidade (`70 kVp`, `10 mAs`, `1.5 T`), exceto `%` e `°` (`15°`, `90%`). |
| **Tensão de tubo (`kV` vs `kVp`)** | Em radiografia convencional nos EUA, **Bontrager**, **Bushong** e **Fauber** usam `kVp` (*kilovoltage peak*). Em TC e normas IEC/FDA recentes, usa-se frequentemente `kV` (ou `kVp`). | **Bushong** (12th ed.); **Fauber** (6th ed.); **FDA-CT** (2026-11-29). | **Recomendar `kVp`** em radiografia/fluoroscopia e **`kV`** em TC (aceitando `kVp` quando enfatizar o valor de pico). |

---

## 3. Divergências entre referências dos EUA (duas formas e recomendação)

Onde livros-texto, normas técnicas e prática clínica nos EUA adotam termos concorrentes, a tabela abaixo registra ambas as formas e fixa a escolha padrão da tradução `en-US`.

| Termo (pt-BR) | Forma A (EUA) | Forma B (EUA) | Recomendação para o app (`en-US`) | Fonte / Motivo |
| --- | --- | --- | --- | --- |
| Distância foco-receptor / DFRI / DFoFi | `SID` (*source-to-image-receptor distance*) | `FFD` (*focal-film distance*) | **`SID`** | **Bontrager** / **Bushong** / **FDA-Rad** (2026-11-29): `FFD` remete a filme analógico; `SID` é o padrão digital atual. |
| Receptor de imagem / chassi | `image receptor (IR)` | `cassette` / `film` | **`image receptor (IR)`** (usar `cassette` só em CR explícito) | **Fauber** (6th ed.) / **ASRT-PS** (2026-11-29): cobre DR e CR sem vício de filme. |
| Posição ortostática / em pé | `upright` | `erect` | **`upright`** (citar `erect` como sinônimo na 1ª menção se didático) | **Bontrager** prefere `upright`; **Merrill's** usa `upright`/`erect`. `upright` é mais claro para estudantes. |
| Perfil (radiografia) | `lateral projection` / `lateral` | `profile view` | **`lateral projection` / `lateral`** | **Bontrager** / **Merrill's**: "profile" em inglês radiológico é calque do português; usa-se apenas na expressão anatômica *"in profile"* (estrutura destacada tangencialmente). |
| Incidência vs projeção vs posição | `projection` (trajeto do raio central) | `position` (postura do corpo) / `view` (termo informal) | **Distinguir `projection` de `position`**; evitar `view` em texto técnico (exceto *mammographic views* ou *Y view* consagrados) | **Bontrager** (10th ed., Cap. 1): `AP projection` descreve o feixe; `left lateral decubitus position` descreve o paciente. |
| Decúbito dorsal / ventral | `supine` / `prone` | `dorsal decubitus` / `ventral decubitus` | **`supine` / `prone`** (reservar `decubitus` para posições com **raio horizontal**) | **Bontrager** / **Merrill's**: nos EUA, `decubitus` em radiografia implica feixe horizontal (ex.: `left lateral decubitus` para nível hidroaéreo). |
| Técnico / tecnólogo em radiologia | `radiologic technologist` (`RT`) | `radiographer` / `x-ray tech` | **`radiologic technologist`** (ou **`radiographer`** em contexto de radiografia geral) | **ASRT-PS** (2026-11-29): `radiologic technologist` é o título profissional oficial nos EUA; evitar *"technician"* (considerado impreciso pela categoria nos EUA). |
| Raios X (ortografia) | `x-ray` / `x-rays` (minúsculo no meio da frase) | `X-ray` / `X-rays` (X maiúsculo) | **`x-ray` / `x-rays`** em texto corrido (`X-ray` no início de frase ou título) | **ACR-PPTS** / **Bushong** / **RadInfo** (2026-11-29) aceitam ambos; escolher uma forma única evita oscilação no mesmo módulo. |
| Radiação espalhada | `scatter radiation` | `scattered radiation` | **`scatter radiation`** | **Bushong** / **Fauber** / **FDA-Rad** (2026-11-29): forma mais curta e dominante em proteção radiológica. |
| Escala de cinza | `grayscale` (1 palavra) | `gray scale` (2 palavras) | **`grayscale`** | Padrão editorial en-US moderno em **ACR-PPTS** e **RadInfo** (2026-11-29). |
| Densitometria óssea (sigla) | `DXA` | `DEXA` | **`DXA`** (mencionar `also called DEXA` na 1ª ocorrência da unidade `s-md`) | **ACR-PPTS** / **RadInfo** (2026-11-29): `DXA` é a sigla oficial da ISCD e ACR; `DEXA` é forma popular antiga. |
| Produto dose-área / kerma-área | `kerma-area product (KAP)` / `PKA` | `dose-area product (DAP)` | **`dose-area product (DAP)`** com nota de equivalência `kerma-area product (KAP)` | **FDA-Fluoro** (2026-11-29) e **AAPM** usam `KAP`/`PKA`; consoles clínicos nos EUA ainda exibem `DAP`. |
| Radiação não ionizante | `nonionizing radiation` | `non-ionizing radiation` | **`nonionizing radiation`** | **Bushong** / **FDA-US** (2026-11-29) (estilo AMA/americano sem hífen após prefixo `non`). |
| Grade antidifusora | `antiscatter grid` / `grid` | `Bucky` (mecanismo móvel) | **`grid`** (ou `antiscatter grid`); usar **`Bucky`** só para o conjunto móvel de mesa/estativa | **Fauber** / **Bushong**: evita chamar grade fixa de "Bucky". |
| Ultrassonografia / ultrassom | `ultrasound` | `sonography` | **`ultrasound`** para o exame/modalidade; **`sonography`** / **`sonographer`** quando se referir à técnica/profissional | **FDA-US** / **RadInfo** / **ASRT-PS** (2026-11-29). |

---

## 4. Medição de cobertura derivada do corpus (`content-manifest/rtg-2026/aulas/*.json`)

> **Adendo EUA-B3 (`2026-11-29`):** a medição inicial da EUA-B2 verificava uma lista escrita à mão. Ela foi substituída abaixo por uma medição **derivada diretamente do corpus**: extração das **300 palavras** e dos **150 pares de palavras (bigramas)** mais frequentes nas **40 unidades** (`m01`–`m32` e `s-*`), removendo apenas palavras vazias (stopwords funcionais do português), classificando **cada um** dos 300 unigramas e 150 bigramas como **técnico** ou **não técnico**, e conferindo a cobertura **exclusivamente na Coluna 1 (`Termo (pt-BR)`) das tabelas da Seção 5** (para que o script nunca case com ele mesmo nem com notas laterais).

### Resumo medido (antes e depois do adendo EUA-B3)

| Conjunto derivado do corpus (40 unidades, 29.546 fragmentos) | Classificados como técnicos | Classificados como não técnicos | Cobertos na Coluna 1 **antes** do adendo B3 | **Faltavam antes** do adendo B3 | Cobertos na Coluna 1 **após** o adendo B3 |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Top 300 palavras** (sem palavras vazias) | **121** | 179 | 74 / 121 | **47** | **121 / 121** (`0` ausentes) |
| **Top 150 pares de palavras (bigramas)** (sem palavras vazias) | **64** | 86 | 27 / 64 | **37** | **64 / 64** (`0` ausentes) |

- **47 palavras técnicas que faltavam na Coluna 1 antes do adendo B3 (todas acrescentadas na Seção 5 abaixo):** `paciente`, `sala`, `corpo`, `pedido`, `região`, `frente`, `protocolo`, `equipamento`, `registro`, `série`, `faixa`, `simulação`, `aparelho`, `cabeça`, `conferência`, `direita`, `direito`, `movimento`, `material`, `luz`, `esquerda`, `esquerdo`, `fonte`, `leitura`, `técnica`, `critério`, `risco`, `borda`, `líquido`, `pele`, `supervisão`, `metal`, `monitor`, `preparo`, `dor`, `vista`, `elétrons`, `sangue`, `identificação`, `painel`, `cobertura`, `centro`, `divergência`, `alvo`, `espalhamento`, `estrutura`, `arquivo`.
- **37 pares técnicos que faltavam na Coluna 1 antes do adendo B3 (todos acrescentados na Seção 5 abaixo):** `lado direito`, `lado esquerdo`, `linha média`, `direita esquerda`, `coluna lombar`, `abdome superior`, `luz visível`, `energia máxima`, `feixe ligado`, `tubo digestivo`, `tubo digestório`, `corpo inteiro`, `equipe forense`, `campo aberto`, `caixa craniana`, `exame anterior`, `veia cava`, `incisura jugular`, `esqueleto axial`, `sulco inframamário`, `decisão clínica`, `medula espinal`, `corrente tempo`, `imagem digital`, `física médica`, `material radioativo`, `área isolada`, `tensão alternada`, `radio oncologista`, `ação corretiva`, `processo xifoide`, `dose área`, `possível gravidez`, `sistema nervoso`, `número atômico`, `fêmur proximal`, `magnetização longitudinal`.
- **Critério de classificação:** considerados **não técnicos** verbos de instrução/interação das aulas (`retome`, `confira`, `complete`, `releia`, `decidir`, `avisar`, `chamar`), nomes do elenco (`pixel`, `duda`, `caio`, `lia`, `dona marta`, `jorge`), conectores/quantificadores (`qualquer`, `nada`, `tudo`, `hoje`) e construções pedagógicas (`complete frase`, `vai conseguir`, `retome conceito`, `nesta aula`, `ordem ensinada`, `pedir apoio`, `conta própria`).

### Comando reprodutível (top 300 palavras + top 150 bigramas, Coluna 1 da Seção 5)

```bash
python3 - <<'PY'
import glob, json, re
from collections import Counter

files = sorted(glob.glob("content-manifest/rtg-2026/aulas/*.json"))
texts = []
skip_keys = {"id", "unitId", "lessonId", "sourceId", "imageId", "figureId", "kind", "type", "slug", "url", "href", "path", "stage", "format", "interaction", "role"}
skip_blocks = {"sources", "sourceIds", "citations", "meta", "metadata"}

def walk(obj, key=None):
    if isinstance(obj, str):
        if key not in skip_keys:
            texts.append(obj)
    elif isinstance(obj, list):
        for x in obj:
            walk(x, key)
    elif isinstance(obj, dict):
        for k, v in obj.items():
            if k in skip_blocks:
                continue
            walk(v, k)

for f in files:
    walk(json.load(open(f)))

stopwords = set("""
a o e de do da dos das em no na nos nas um uma uns umas por pelo pela pelos pelas para com sem sob sobre entre ate até apos após contra desde durante perante que se nao não mais menos muito muita muitos muitas pouco pouca poucos poucas todo toda todos todas outro outra outros outras mesmo mesma mesmos mesmas cada qual quais quem cujo cuja cujos cujas onde quando como quanto quanta porque pois mas porem porém contudo todavia embora caso seja sejam ser estar ter haver fazer dar ver ir vir poder dever saber querer usar manter gerar causar levar deixar ficar tornar passar seguir voltar chegar sair entrar abrir fechar mudar criar evitar reduzir aumentar melhorar ajudar indicar mostrar revelar exigir permitir garantir impedir bloquear alterar definir representar corresponder diferenciar comparar identificar reconhecer escolher selecionar marcar aplicar realizar executar avaliar verificar confirmar observar analisar interpretar explicar descrever considerar incluir conter apresentar formar compor produzir obter receber enviar transmitir emitir absorver refletir atravessar atingir alcancar alcançar cobrir proteger controlar regular ajustar alinhar posicionar girar inclinar mover deslocar torna fica esta está sao são foi foram era eram sera será serao serão seria seriam tem têm tinha tinham teve tivera pode podem pôde podia deve devem devia precisa precisam ocorre ocorrem acontece acontecem existe existem aparece aparecem ha há este esta estes estas esse essa esses essas aquele aquela aqueles aquelas isto isso aquilo ele ela eles elas voce você voces vocês nos nós meu minha meus minhas seu sua seus suas nosso nossa nossos nossas ja já ainda sempre nunca agora depois antes logo apenas somente tambem também alem além disso assim entao então aqui ali la lá bem mal so só nem ou ao aos a à as às num numa nuns numas dum duma duns dumas dele dela deles delas nele nela neles nelas dois duas tres três quatro cinco seis sete oito nove dez primeiro primeira segundo segunda terceiro terceira maior menor melhor pior grande pequeno alta alto baixa baixo novo nova bom boa longo longa curto curta forte fraco leve pesado claro escuro branco preto cinza
""".split())

tokens = re.findall(r"[a-zà-öø-ÿ]{3,}", "\n".join(texts).lower())
top300_words = Counter(t for t in tokens if t not in stopwords).most_common(300)

bg_counter = Counter()
for txt in texts:
    toks = re.findall(r"[a-zà-öø-ÿ]{2,}", txt.lower())
    for i in range(len(toks) - 1):
        a, b = toks[i], toks[i+1]
        if len(a) >= 3 and len(b) >= 3 and a not in stopwords and b not in stopwords:
            bg_counter[f"{a} {b}"] += 1
top150_bigrams = bg_counter.most_common(150)

tech_words = {
    "paciente", "imagem", "imagens", "lado", "lados", "sala", "campo", "exame", "feixe",
    "corpo", "exposição", "sinal", "dose", "tubo", "pedido", "osso", "ossos", "região",
    "detector", "tempo", "frente", "posição", "protocolo", "radiação", "equipamento",
    "contraste", "mesa", "coluna", "energia", "registro", "série", "faixa", "simulação",
    "aparelho", "cabeça", "plano", "tecido", "corte", "proteção", "tensão", "tórax",
    "anterior", "perfil", "direita", "direito", "raios", "movimento", "fêmur", "ruído",
    "aquisição", "material", "luz", "esquerda", "esquerdo", "fonte", "distância",
    "janela", "frequência", "leitura", "pulso", "efeito", "abdome", "técnica",
    "diafragma", "critério", "risco", "axial", "lateral", "quadril", "borda", "líquido",
    "pele", "mão", "mãos", "braço", "radiografia", "supervisão", "metal", "monitor",
    "gordura", "preparo", "avental", "dor", "receptor", "bobina", "nível", "médico",
    "pelve", "eco", "técnico", "vista", "limite", "elétrons", "pulmões", "mama",
    "brilho", "sangue", "rotação", "membro", "superior", "criança", "identificação",
    "corrente", "joelho", "tomografia", "painel", "triagem", "cobertura", "centro",
    "divergência", "fótons", "coração", "alvo", "espalhamento", "estrutura", "arquivo",
    "bexiga", "lombar", "sagital", "bário", "conferência"
}

tech_bigrams = {
    "lado direito", "lado esquerdo", "linha média", "corte axial", "sínfise púbica",
    "plano sagital", "radiação espalhada", "tecido mole", "medicina nuclear",
    "proteção radiológica", "radiação ionizante", "direita esquerda", "coluna lombar",
    "sagital mediano", "ponto focal", "crista ilíaca", "cristas ilíacas",
    "abdome superior", "luz visível", "câmara gama", "meia vida", "processo espinhoso",
    "energia máxima", "serviço escola", "ímã principal", "feixe ligado",
    "plano coronal", "tubo digestivo", "tubo digestório", "feixe cônico",
    "corpo inteiro", "spin eco", "intestino delgado", "caixa torácica",
    "equipe forense", "laboratório didático", "membro superior", "campo aberto",
    "caixa craniana", "exame anterior", "veia cava", "incisura jugular",
    "esqueleto axial", "sulco inframamário", "dose absorvida", "decisão clínica",
    "medula espinal", "corrente tempo", "imagem digital", "física médica",
    "material radioativo", "área isolada", "tensão alternada", "radio oncologista",
    "ação corretiva", "processo xifoide", "dose área", "membro inferior",
    "área controlada", "possível gravidez", "sistema nervoso", "número atômico",
    "fêmur proximal", "magnetização longitudinal"
}

raw = open("docs/content/eua/glossario-pt-en.md").read()
sec5 = raw.split("## 5. Glossário por domínio", 1)[1]
col1 = "\n".join(
    line.split("|")[1]
    for line in sec5.splitlines()
    if line.startswith("|") and "---" not in line and "Termo (pt-BR)" not in line
).lower().replace("-", " ")

singular_map = {
    "ossos": "osso", "mãos": "mão", "imagens": "imagem", "lados": "lado",
    "fótons": "fóton", "elétrons": "elétron", "cristas ilíacas": "crista ilíaca",
    "raios": "raios x", "direito": "direita", "esquerdo": "esquerda"
}

def in_col1(term):
    t = term.replace("-", " ")
    if re.search(r"\b" + re.escape(t) + r"\b", col1):
        return True
    s = singular_map.get(term)
    return bool(s and re.search(r"\b" + re.escape(s.replace("-", " ")) + r"\b", col1))

w_tech = [(w, c) for w, c in top300_words if w in tech_words]
w_missing = [(w, c) for w, c in w_tech if not in_col1(w)]
b_tech = [(b, c) for b, c in top150_bigrams if b in tech_bigrams]
b_missing = [(b, c) for b, c in b_tech if not in_col1(b)]

print(f"Unidades: {len(files)} | Fragmentos: {len(texts)}")
print(f"Top 300 palavras: {len(w_tech)} tecnicos, {300-len(w_tech)} nao tecnicos | Cobertos Col-1: {len(w_tech)-len(w_missing)}/{len(w_tech)} | Missing: {w_missing}")
print(f"Top 150 bigramas: {len(b_tech)} tecnicos, {150-len(b_tech)} nao tecnicos | Cobertos Col-1: {len(b_tech)-len(b_missing)}/{len(b_tech)} | Missing: {b_missing}")
PY
```

> **Resultado medido em 2026-11-29 (após o adendo EUA-B3):**
> ```text
> Unidades: 40 | Fragmentos: 29546
> Top 300 palavras: 121 tecnicos, 179 nao tecnicos | Cobertos Col-1: 121/121 | Missing: []
> Top 150 bigramas: 64 tecnicos, 86 nao tecnicos | Cobertos Col-1: 64/64 | Missing: []
> ```

---

## 5. Glossário por domínio

### 5.1 Posicionamento, planos e incidências

| Termo (pt-BR) | Termo (en-US) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- |
| Posicionamento | Positioning / Radiographic positioning | **Bontrager** (10th ed.); **ASRT-PS** (`https://www.asrt.org/.../practice-standards-online`, 2026-11-29) | Termo geral da prática de alinhamento do paciente. |
| Incidência | Projection | **Bontrager** (10th ed.); **Merrill's** (15th ed.) | Em en-US, `projection` define o trajeto do feixe (entrada → saída). |
| Projeção | Projection | **Bontrager** (10th ed.) | Usar `projection` tanto para "incidência" quanto para "projeção" quando indicar trajeto do raio central. |
| Posição | Position / Body position | **Bontrager** (10th ed.) | Descreve a postura geral do corpo (ex.: `supine`, `upright`, `LAO position`). |
| AP (anteroposterior) | AP (anteroposterior) projection | **Bontrager** (10th ed.); **RadInfo** (`https://www.radiologyinfo.org/`, 2026-11-29) | Manter sigla `AP`. |
| PA (posteroanterior) | PA (posteroanterior) projection | **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | Manter sigla `PA`. |
| Perfil / Lateral | Lateral projection (left/right lateral) | **Bontrager** (10th ed.) | **Nunca** traduzir "perfil" como *"profile"* para a projeção; especificar lado junto ao receptor (`left lateral`). |
| Oblíqua (OAD / OAE / OPD / OPE) | Oblique (`RAO` / `LAO` / `RPO` / `LPO`) | **Bontrager** (10th ed.) | Atenção à conversão das siglas: OAD → `RAO`, OAE → `LAO`, OPD → `RPO`, OPE → `LPO`. |
| Axial | Axial projection / Axial plane | **Bontrager** (10th ed.); **OpenStax** (`https://openstax.org/details/books/anatomy-and-physiology-2e`, 2026-11-29) | Em radiografia, `axial` indica angulação longitudinal do raio central; em TC/RM, indica corte transversal (`axial slice`). |
| Decúbito / Decúbito dorsal | Supine (ou Dorsal decubitus se raio horizontal) | **Bontrager** (10th ed.) | Usar `supine` para deitado de costas sem raio horizontal; reservar `decubitus` para feixe horizontal. |
| Decúbito ventral | Prone | **Bontrager** (10th ed.) | Deitado de abdome para baixo. |
| Decúbito lateral | Lateral recumbent / Lateral decubitus | **Bontrager** (10th ed.) | Usar `lateral decubitus` somente com feixe horizontal (ex.: pesquisa de derrame pleural ou pneumoperitônio). |
| Ortostática / Em pé | Upright (sinônimo: erect) | **Bontrager** (10th ed.); **Merrill's** (15th ed.) | Preferir `upright`; ver § 3. |
| Raio central (RC) | Central ray (CR) | **Bontrager** (10th ed.) | Atenção: evitar ambiguidade entre `CR` (*central ray*) e `CR` (*computed radiography*) escrevendo por extenso na 1ª menção. |
| Plano sagital / Plano sagital mediano | Sagittal plane / Midsagittal plane (MSP) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | `MSP` é a abreviação padrão nos EUA. |
| Plano coronal | Coronal plane (ou frontal plane) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Preferir `coronal plane` (mais usado em TC/RM e posicionamento). |
| Corte / Corte axial | Slice / Axial slice (ou cross-section) | **RadInfo** (`https://www.radiologyinfo.org/`, 2026-11-29); **FDA-CT** (2026-11-29) | Usar `slice` em TC/RM (`slice thickness`). |
| Anterior / Posterior | Anterior / Posterior | **OpenStax** (2026-11-29) | Mesma forma em en-US. |
| Superior / Inferior | Superior / Inferior | **OpenStax** (2026-11-29) | Mesma forma em en-US. |
| Rotação / Alinhamento | Rotation / Alignment | **Bontrager** (10th ed.) | Critérios de avaliação de imagem (`no rotation`, `proper alignment`). |
| Inspiração / Apneia inspiratória | Inspiration / Full inspiration (suspended respiration) | **Bontrager** (10th ed.) | Em tórax: *"on full second inspiration"*. |
| Marcador de lado (D/E) | Anatomical side marker (`R` / `L` marker) | **Bontrager** (10th ed.); **ASRT-PS** (2026-11-29) | **Converter letras** no conteúdo en-US: `D` → `R` (*right*), `E` → `L` (*left*). |
| MLO (médiolateral oblíqua) | MLO (mediolateral oblique) view | **FDA-MQSA** (`https://www.fda.gov/radiation-emitting-products/mammography-quality-standards-act-mqsa-and-mqsa-program`, 2026-11-29); **ACR-PPTS** (2026-11-29) | Manter sigla `MLO`. |
| CC (craniocaudal) | CC (craniocaudal) view | **FDA-MQSA** (2026-11-29); **ACR-PPTS** (2026-11-29) | Manter sigla `CC`. |
| Leito / Radiografia no leito | Bedside / Portable (mobile) radiography | **ASRT-PS** (2026-11-29); **Bontrager** (10th ed.) | Nos EUA usa-se tanto `portable` quanto `mobile` / `bedside radiography`. |
| Repetição (de exame/imagem) | Repeat / Repeat exposure | **Fauber** (6th ed.); **AAPM** (`https://www.aapm.org/pubs/reports/`, 2026-11-29) | Em controle de qualidade: `reject/repeat analysis`. |
| Frente / Vista | Frontal projection (`AP`/`PA`) / View | **Bontrager** (10th ed.); **Merrill's** (15th ed.) | Usar `frontal` ou a sigla exata (`AP`/`PA`); reservar `view` para contextos consagrados (mamografia, `Y view`). |
| Direita / Esquerda (`lado direito` / `lado esquerdo` / `direita esquerda`) | Right (`R`) / Left (`L`) / Laterality (`right and left`) | **Bontrager** (10th ed.); **ASRT-PS** (2026-11-29) | Sempre checar lateralidade anatômica (`right side` / `left side`) antes de expor. |
| Linha média / Centro | Midline (median plane) / Center (centering) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | **Ortografia EUA:** `center` / `centering` (nunca *"centre"*). |
| Borda / Cobertura / Estrutura | Border (margin) / Anatomical coverage / Anatomical structure | **Bontrager** (10th ed.); **ACR-PPTS** (2026-11-29) | Critérios de avaliação de imagem (incluir todas as bordas e cobertura anatômica). |
| Movimento | Motion (`patient motion` / `respiratory motion`) | **Fauber** (6th ed.); **Bontrager** (10th ed.) | Principal causa de borramento (`motion blur`). |
| Região / Corpo / Corpo inteiro | Anatomical region (body part) / Body / Whole-body | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Em PET/medicina nuclear/dosimetria: `whole-body scan` / `whole-body dose`. |
| Campo aberto | Open field (uncollimated / wide field) | **FDA-Rad** (2026-11-29); **Fauber** (6th ed.) | Campo sem colimação adequada eleva dose e espalhamento. |
| Critério (de avaliação) | Evaluation criterion (pl. evaluation criteria) | **Bontrager** (10th ed.) | Critérios objetivos de posicionamento e qualidade da imagem. |

### 5.2 Física das radiações e qualidade de imagem

| Termo (pt-BR) | Termo (en-US) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- |
| Feixe / Feixe primário | Beam / Primary x-ray beam | **Bushong** (12th ed.); **FDA-Rad** (`https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/radiography`, 2026-11-29) | `useful beam` também aparece em normas da FDA. |
| Feixe cônico | Cone beam | **FDA-CT** (2026-11-29); **RadInfo** (2026-11-29) | Em odontologia e radioterapia guiada por imagem: `cone-beam CT (CBCT)`. |
| Raios X | x-ray / x-rays | **FDA-Rad** (2026-11-29); **Bushong** (12th ed.) | Ver § 3 para capitalização (`x-ray` no meio da frase). |
| Radiação / Radiação ionizante | Radiation / Ionizing radiation | **NCRP** (`https://ncrponline.org/`, 2026-11-29); **FDA-Rad** (2026-11-29) | Distinguir de `nonionizing radiation` (RM e ultrassom). |
| Radiação espalhada | Scatter radiation | **Bushong** (12th ed.); **Fauber** (6th ed.) | Ver § 3. |
| Fóton | Photon | **Bushong** (12th ed.) | Em medicina nuclear, frequentemente `gamma-ray photon`. |
| Energia | Energy | **Bushong** (12th ed.); **NIST-SI** (2026-11-29) | Expressa em `keV` ou `MeV` (em radioterapia). |
| Tensão / Quilovoltagem (`kVp` / `kV`) | Tube voltage / Kilovoltage peak (`kVp`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | Controla energia/poder de penetração do feixe; ver § 2. |
| Corrente / Miliamperagem (`mA` / `mAs`) | Tube current (`mA`) / Milliampere-seconds (`mAs`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | `mAs` controla a quantidade de fótons do feixe. |
| Exposição / Fator de exposição | Exposure / Exposure factors (technical factors) | **Fauber** (6th ed.); **FDA-Rad** (2026-11-29) | Em radiografia: `kVp`, `mA`, `exposure time` (`mAs`). |
| Atenuação | Attenuation | **Bushong** (12th ed.); **FDA-CT** (2026-11-29) | Redução de intensidade do feixe por absorção e espalhamento. |
| Efeito fotoelétrico | Photoelectric effect (photoelectric absorption) | **Bushong** (12th ed.) | Principal responsável pelo contraste diferencial em radiografia diagnóstica. |
| Efeito Compton | Compton scattering (Compton effect) | **Bushong** (12th ed.) | Principal fonte de radiação espalhada e dose ocupacional. |
| Filtração | Filtration (inherent / added / total filtration) | **Bushong** (12th ed.); **FDA-Rad** (2026-11-29) | Remove fótons de baixa energia que só elevam a dose na pele. |
| Camada semirredutora (CSR) | Half-value layer (HVL) | **Bushong** (12th ed.); **FDA-Rad** (2026-11-29) | **Converter sigla:** `CSR` → `HVL`. |
| Ponto focal | Focal spot (`effective focal spot`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | Ponto focal menor melhora resolução espacial, mas limita carga térmica. |
| Colimação | Collimation | **FDA-Rad** (2026-11-29); **ASRT-PS** (2026-11-29) | Restrição do campo para reduzir dose e espalhamento. |
| Distância (SID / OID / SOD) | Distance (`SID`, `OID`, `SOD`) | **Bontrager** (10th ed.); **Fauber** (6th ed.) | `SID` (*source-to-image-receptor distance*), `OID` (*object-to-image-receptor distance*), `SOD` (*source-to-object distance*). |
| Ampliação | Magnification | **Fauber** (6th ed.); **Bushong** (12th ed.) | Aumenta com maior `OID` ou menor `SID`. |
| Distorção | Distortion (`size distortion` / `shape distortion`) | **Fauber** (6th ed.) | Incluir `elongation` e `foreshortening` quando o texto distinguir forma. |
| Borramento | Blur / Unsharpness (`motion blur`) | **Fauber** (6th ed.) | Usar `motion blur` para movimento do paciente. |
| Contraste / Resolução de contraste | Contrast / Contrast resolution | **Fauber** (6th ed.); **ACR-PPTS** (2026-11-29) | Em digital, distinguível de `window width` (contraste de exibição). |
| Brilho | Brightness | **Fauber** (6th ed.) | Em imagem digital, usar `brightness` (e não `optical density`, restrito a filme). |
| Densidade óptica | Optical density (OD) | **Fauber** (6th ed.) | Restrito a radiografia em filme ou comparações históricas. |
| Ruído | Noise (`quantum mottle` / `image noise`) | **Fauber** (6th ed.); **FDA-CT** (2026-11-29) | Quando o texto explicar falta de fótons, usar `quantum noise` ou `quantum mottle`. |
| Relação sinal-ruído (SNR) | Signal-to-noise ratio (SNR) | **ACR-PPTS** (2026-11-29); **Bushong** (12th ed.) | Manter sigla `SNR`. |
| Resolução espacial | Spatial resolution | **Fauber** (6th ed.); **ACR-PPTS** (2026-11-29) | Capacidade de distinguir estruturas pequenas e próximas. |
| Janela (largura / nível) | Window (`window width` / `window level`) | **RadInfo** (2026-11-29); **FDA-CT** (2026-11-29) | Em TC/DR: `windowing` (`WW`/`WL`). |
| Artefato | Artifact | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | **Ortografia EUA:** `artifact` (nunca *"artefact"*). |
| Índice de exposição (`EI` / `DI`) | Exposure index (`EI`) / Deviation index (`DI`) | **AAPM** (Report 116, `https://www.aapm.org/pubs/reports/`, 2026-11-29); **Fauber** (6th ed.) | Padrão IEC 62494-1 / AAPM 116 adotado nos EUA. |
| Frequência | Frequency | **NIST-SI** (2026-11-29); **FDA-US** (2026-11-29) | Em ultrassom (`MHz`) e RF de RM (`MHz`). |
| Pulso / Sequência de pulso | Pulse / Pulse sequence | **RadInfo** (2026-11-29); **Bushong** (12th ed.) | Em RM (`RF pulse`, `spin-echo`) e ultrassom (`pulsed Doppler`). |
| Ponderação (T1 / T2) | Weighting (`T1-weighted`, `T2-weighted`) | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Hifenizado antes de substantivo (`T1-weighted image`). |
| Tempo de eco (`TE`) / Tempo de repetição (`TR`) | Echo time (`TE`) / Repetition time (`TR`) | **RadInfo** (2026-11-29); **Bushong** (12th ed.) | Manter siglas `TE` e `TR` (em `ms`). |
| Spin-eco | Spin-echo (SE) | **RadInfo** (2026-11-29); **Bushong** (12th ed.) | Hifenizado em en-US (`spin-echo sequence`). |
| Supressão de gordura | Fat suppression (fat saturation / STIR) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Manter `STIR` quando a sequência específica for citada. |
| Reconstrução | Reconstruction (`iterative reconstruction`, `MPR`) | **FDA-CT** (2026-11-29); **ACR-PPTS** (2026-11-29) | Em TC/RM/PET. |
| Aquisição | Acquisition (`image acquisition`) | **ACR-PPTS** (2026-11-29); **ASRT-PS** (2026-11-29) | Fase de captura dos dados/imagem. |
| Pitch | Pitch | **FDA-CT** (2026-11-29); **AAPM** (2026-11-29) | Em TC helicoidal: razão deslocamento da mesa por rotação / largura do feixe. |
| Escala Hounsfield (`HU`) | Hounsfield units (`HU`) | **FDA-CT** (2026-11-29); **Bushong** (12th ed.) | Manter `HU`. |
| Ecogenicidade (hipoecoico / hiperecoico / anecoico) | Echogenicity (`hypoechoic` / `hyperechoic` / `anechoic`) | **FDA-US** (`https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging`, 2026-11-29); **RadInfo** (2026-11-29) | Sem hífen. |
| Sombra acústica / Reforço acústico | Acoustic shadowing / Posterior acoustic enhancement | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Artefatos diagnósticos úteis em ultrassom. |
| Impedância acústica / Piezoelétrico | Acoustic impedance / Piezoelectric | **FDA-US** (2026-11-29); **Bushong** (12th ed.) | Base física da formação de eco no transdutor. |
| Doppler | Doppler (`color Doppler`, `spectral Doppler`) | **FDA-US** (2026-11-29); **RadInfo** (2026-11-29) | Sempre com `D` maiúsculo. |
| Meia-vida | Half-life (`physical` / `biological` / `effective half-life`) | **Bushong** (12th ed.); **NCRP** (2026-11-29) | Hifenizado em en-US. |
| Elétron (`elétrons`) / Alvo | Electron (`electrons`) / Target (`anode target`) | **Bushong** (12th ed.) | Elétrons acelerados do cátodo atingem o alvo de tungstênio no ânodo. |
| Espalhamento / Divergência (do feixe) | Scatter (scattering) / Beam divergence | **Bushong** (12th ed.); **Fauber** (6th ed.) | Em fluxo clínico, `divergência` também significa `discrepancy` (no pedido/identificação). |
| Energia máxima | Maximum photon energy (`peak energy`) | **Bushong** (12th ed.) | Determinada diretamente pelo valor de `kVp`. |
| Corrente-tempo (`corrente tempo`, `mAs`) | Tube current-time product (`mAs`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | Produto da corrente (`mA`) pelo tempo de exposição (`s`). |
| Tensão alternada | Alternating current (`AC`) / Alternating voltage | **Bushong** (12th ed.) | Alimentação elétrica antes da retificação no gerador. |
| Luz / Luz visível | Light (`collimator light`) / Visible light | **Bushong** (12th ed.); **FDA-Rad** (2026-11-29) | Campo luminoso do colimador e espectro eletromagnético. |
| Número atômico (`Z`) | Atomic number (`Z`) | **Bushong** (12th ed.) | Determina fortemente a probabilidade do efeito fotoelétrico. |
| Magnetização longitudinal (`Mz`) | Longitudinal magnetization (`Mz`) | **Bushong** (12th ed.); **RadInfo** (2026-11-29) | Recuperação `T1` ao longo do eixo principal `B0` em RM. |
| Imagem digital / Série / Faixa | Digital image / Image series / Range (`dynamic range`, `kVp range`) | **Fauber** (6th ed.); **ACR-PPTS** (2026-11-29) | `series` em TC/RM designa cada conjunto de cortes de uma aquisição. |
| Técnica (radiográfica) | Radiographic technique (`technical factors`) | **Fauber** (6th ed.); **Bontrager** (10th ed.) | Conjunto de parâmetros (`kVp`, `mAs`, `SID`, grade). |
| Fonte (de radiação) | Radiation source (`x-ray source` / `radioactive source`) | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Em medicina nuclear e braquiterapia: `sealed` / `unsealed source`. |
| Líquido / Metal / Material | Fluid (liquid) / Metal (`metallic object`) / Material | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Em TC/RM, metal causa artefato de endurecimento ou suscetibilidade (`metal artifact`). |
| Física médica | Medical physics | **AAPM** (`https://www.aapm.org/pubs/reports/`, 2026-11-29) | Disciplina responsável por dosimetria, blindagem e CQ. |

### 5.3 Proteção radiológica, radiobiologia e dosimetria

| Termo (pt-BR) | Termo (en-US) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- |
| Proteção radiológica | Radiation protection (radiation safety) | **NCRP** (`https://ncrponline.org/`, 2026-11-29); **ASRT-PS** (2026-11-29) | Usar `radiation protection` em princípios técnicos e `radiation safety` em conduta de sala. |
| ALARA | ALARA (*As Low As Reasonably Achievable*) | **NCRP** (2026-11-29); **FDA-Rad** (2026-11-29) | Manter sigla `ALARA` sem traduzir. |
| Dose / Dose absorvida | Dose / Absorbed dose | **NCRP** (2026-11-29); **NIST-SI** (2026-11-29) | Unidade SI: `Gy` / `mGy`. |
| Dose equivalente / Dose efetiva | Equivalent dose / Effective dose | **NCRP** (2026-11-29); **FDA-CT** (2026-11-29) | Unidade SI: `Sv` / `mSv`. |
| Kerma no ar | Air kerma (`Ka,r` / `cumulative air kerma`) | **FDA-Fluoro** (`https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/fluoroscopy`, 2026-11-29); **AAPM** (2026-11-29) | Padrão atual para exposição de entrada na pele em fluoroscopia. |
| `CTDIvol` / `DLP` | `CTDIvol` (*volume CT dose index*) / `DLP` (*dose-length product*) | **FDA-CT** (2026-11-29); **AAPM** (2026-11-29) | Manter siglas `CTDIvol` (`mGy`) e `DLP` (`mGy·cm`). |
| `DAP` / `KAP` | `DAP` (*dose-area product*) / `KAP` (*kerma-area product*) | **FDA-Fluoro** (2026-11-29); **AAPM** (2026-11-29) | Ver § 3. |
| Dosímetro | Dosimeter (personal radiation monitor / badge) | **NCRP** (2026-11-29); **Bushong** (12th ed.) | `dosimeter` em texto técnico; `radiation badge` pode aparecer na fala coloquial de Caio/Duda. |
| Limite de dose | Dose limit (`occupational dose limit`) | **NCRP** (2026-11-29) | Atenção: nos EUA, limites ocupacionais são definidos por NRC/estados (ex.: 50 mSv/ano), diferentes da média quinquenal da CNEN/ICRP; manter a unidade explicando o princípio sem prometer norma local não verificada. |
| Blindagem | Shielding (`structural shielding`, `patient shielding`) | **NCRP** (2026-11-29); **AAPM** (2026-11-29) | Incluir nota pedagógica sobre evolução recente contra blindagem gonadal rotineira quando pertinente ao módulo. |
| Avental plumbífero | Lead apron (protective apron) | **FDA-Fluoro** (2026-11-29); **NCRP** (2026-11-29) | Expressão padrão em sala clínica nos EUA. |
| Protetor de tireoide / Protetor gonadal | Thyroid shield (thyroid collar) / Gonadal shield | **NCRP** (2026-11-29); **AAPM** (2026-11-29) | `thyroid shield` é a forma mais universal. |
| Biombo (plumbífero) | Protective barrier (control booth / lead-glass window) | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Em radiografia, o local atrás do vidro plumbífero é `control booth` ou `protective barrier`. |
| Área controlada / Área supervisionada | Controlled area / Uncontrolled (or supervised) area | **NCRP** (2026-11-29) | NCRP divide tipicamente em `controlled` e `uncontrolled area`. |
| Contaminação | Contamination (`radioactive contamination`) | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Em medicina nuclear, diferenciar claramente de `external exposure` (irradiação). |
| Efeito estocástico | Stochastic effect | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Probabilidade cresce com a dose, sem limiar conhecido no modelo LNT. |
| Efeito determinístico (reação tecidual) | Deterministic effect (tissue reaction) | **NCRP** (2026-11-29); **FDA-Fluoro** (2026-11-29) | Possui dose limiar; gravidade aumenta com a dose. |
| Célula / DNA | Cell / DNA | **OpenStax** (2026-11-29); **Bushong** (12th ed.) | Mesma sigla `DNA`. |
| Gravidez / Gestante | Pregnancy / Pregnant patient | **ACR-PPTS** (2026-11-29); **NCRP** (2026-11-29) | Usar linguagem centrada na pessoa (`pregnant patient`). |
| Pediátrico / Criança | Pediatric / Child (pediatric patient) | **FDA-CT** (2026-11-29); **ACR-PPTS** (2026-11-29) | **Ortografia EUA:** `pediatric` (nunca *"paediatric"*). |
| Quench (RM) | Quench (magnet quench) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Perda súbita de supercondutividade e vaporização do hélio líquido. |
| Taxa de absorção específica (`SAR`) | Specific absorption rate (`SAR`) | **ACR-PPTS** (2026-11-29); **Bushong** (12th ed.) | Medida de aquecimento por RF em RM (`W/kg`). |
| Controle de qualidade (CQ) | Quality control (QC) / Quality assurance (QA) | **FDA-MQSA** (2026-11-29); **ACR-PPTS** (2026-11-29) | **Converter sigla:** `CQ` → `QC`. |
| Fantoma | Phantom | **AAPM** (2026-11-29); **FDA-MQSA** (2026-11-29) | Objeto de teste para calibração e CQ. |
| Produto dose-área (`dose área` / `DAP`) | Dose-area product (`DAP`) / Kerma-area product (`KAP`) | **FDA-Fluoro** (2026-11-29); **AAPM** (2026-11-29) | Forma por extenso de `DAP`; ver § 3. |
| Material radioativo | Radioactive material | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Manipulação e descarte em medicina nuclear e braquiterapia. |
| Área isolada | Restricted area / Isolation area | **NCRP** (2026-11-29) | Controle de acesso em radioterapia, braquiterapia e medicina nuclear. |
| Feixe ligado | Beam-on (`beam-on time` / `x-ray beam on`) | **FDA-Fluoro** (2026-11-29); **NCRP** (2026-11-29) | Indica emissão ativa de radiação ionizante na sala. |
| Risco / Possível gravidez | Risk (`radiation risk`) / Possible pregnancy (`pregnancy screening`) | **NCRP** (2026-11-29); **ACR-PPTS** (2026-11-29) | Sempre confirmar possibilidade de gravidez antes de exames com radiação ionizante. |
| Ação corretiva | Corrective action | **FDA-MQSA** (2026-11-29); **ACR-PPTS** (2026-11-29) | Procedimento formal de CQ quando um teste sai da tolerância. |
| Pele | Skin (`skin dose` / `entrance skin exposure`) | **FDA-Fluoro** (2026-11-29); **NCRP** (2026-11-29) | Órgão crítico para reações teciduais em fluoroscopia prolongada. |

### 5.4 Equipamentos, modalidades e informática em imagem

| Termo (pt-BR) | Termo (en-US) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- |
| Tubo (de raios X) | X-ray tube | **Bushong** (12th ed.); **FDA-Rad** (2026-11-29) | Componente emissor de raios X. |
| Ânodo / Cátodo | Anode / Cathode | **Bushong** (12th ed.) | `rotating anode` (ânodo giratório), `stationary anode` (fixo). |
| Filamento | Filament | **Bushong** (12th ed.) | Fonte de elétrons por emissão termiônica no cátodo. |
| Gerador / Transformador | Generator (`high-voltage generator`) / Transformer | **Bushong** (12th ed.) | `step-up transformer` (elevador), `autotransformer`. |
| Colimador | Collimator | **FDA-Rad** (2026-11-29); **Bushong** (12th ed.) | Em radioterapia: `multileaf collimator (MLC)`. |
| Grade / Grade antidifusora | Grid / Antiscatter grid | **Fauber** (6th ed.); **Bushong** (12th ed.) | `grid ratio` (razão da grade); ver § 3. |
| Bucky | Bucky (`table Bucky` / `upright Bucky`) | **Bontrager** (10th ed.); **Fauber** (6th ed.) | Sempre com `B` maiúsculo (epônimo de Gustav Bucky). |
| Detector / Receptor de imagem | Detector / Image receptor (IR) | **FDA-Rad** (2026-11-29); **Fauber** (6th ed.) | `flat-panel detector` em DR. |
| Cassete / Chassi | Cassette | **Fauber** (6th ed.) | Usar `cassette` em CR; evitar traduzir "chassi" como *"chassis"* (que em inglês significa estrutura mecânica). |
| Mesa (de exame) | Examination table (x-ray table / CT couch) | **Bontrager** (10th ed.); **FDA-CT** (2026-11-29) | Em TC/RM usa-se `table` ou `couch`. |
| Gantry | Gantry | **FDA-CT** (2026-11-29); **RadInfo** (2026-11-29) | Mantido igual em en-US. |
| Controle automático de exposição (`CAE`) | Automatic exposure control (`AEC`) | **Fauber** (6th ed.); **FDA-Rad** (2026-11-29) | **Converter sigla:** `CAE` → `AEC`. |
| Radiografia (`CR` / `DR`) | Radiography (`CR` — computed radiography / `DR` — digital radiography) | **FDA-Rad** (2026-11-29); **ASRT-PS** (2026-11-29) | Manter `CR` e `DR`. |
| Fluoroscopia | Fluoroscopy | **FDA-Fluoro** (2026-11-29); **RadInfo** (2026-11-29) | Incluir `C-arm` quando se tratar de arco cirúrgico. |
| Mamografia / Tomossíntese | Mammography / Digital breast tomosynthesis (DBT) | **FDA-MQSA** (2026-11-29); **RadInfo** (2026-11-29) | `BI-RADS` permanece inalterado (marca registrada do ACR usada como categoria clínica padronizada). |
| Tomografia computadorizada (`TC`) | Computed tomography (`CT`) | **FDA-CT** (2026-11-29); **RadInfo** (2026-11-29) | **Converter sigla:** `TC` → `CT`. |
| Ressonância magnética (`RM`) | Magnetic resonance imaging (`MRI` ou `MR`) | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | **Converter sigla:** `RM` → `MRI` (`MR` como adjetivo, ex.: `MR safety`). |
| Ímã principal / Campo magnético | Main magnet (`B0`) / Magnetic field | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Sempre ativo em sistemas supercondutores (`always on`). |
| Bobina / Gradiente / Radiofrequência (`RF`) | Coil (`RF coil`, `surface coil`) / Gradient / Radiofrequency (`RF`) | **RadInfo** (2026-11-29); **Bushong** (12th ed.) | Manter `RF`; sequências `FLAIR`, `STIR`, `DWI` permanecem inalteradas. |
| Ultrassom / Transdutor | Ultrasound / Transducer (probe) | **FDA-US** (2026-11-29); **RadInfo** (2026-11-29) | `transducer` em texto técnico; `probe` em contexto informal. |
| Medicina nuclear (`MN`) / Radiofármaco | Nuclear medicine (`NM`) / Radiopharmaceutical (radiotracer) | **RadInfo** (2026-11-29); **ASRT-PS** (2026-11-29) | **Converter sigla:** `MN` → `NM`. |
| Câmara gama / `SPECT` / `PET` / `PET-CT` / `SPECT-CT` | Gamma camera / `SPECT` / `PET` / `PET/CT` / `SPECT/CT` | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | `FDG` (`18F-FDG`) mantém a sigla. |
| Densitometria (óssea) (`DXA` / `DEXA`) | Bone densitometry (`DXA` — dual-energy x-ray absorptiometry) | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Preferir `DXA`; ver § 3. |
| Radioterapia (`RT`) / Acelerador linear (`LINAC`) | Radiation therapy (`RT`) / Linear accelerator (`LINAC`) | **RadInfo** (2026-11-29); **ASRT-PS** (2026-11-29) | Incluir `teletherapy` (external beam), `brachytherapy`, `IMRT`, `VMAT`, `GTV`, `CTV`, `PTV`, `OAR` (*organ at risk*), `isocenter`, `fractionation`, `treatment planning`, `simulation` / `CT simulator`. |
| Radiologia intervencionista (`IR`) / Angiografia | Interventional radiology (`IR`) / Angiography | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Incluir `catheter`, `stent`, `biopsy`, `drainage`, `CT angiography (CTA)` (angiotomografia). |
| Radiologia odontológica (`CBCT`) | Dental radiography / Cone-beam CT (`CBCT`) | **RadInfo** (2026-11-29); **FDA-CT** (2026-11-29) | Modalidades: `panoramic` (panorâmica), `periapical`, `bitewing` (interproximal), `occlusal` (oclusal), `cephalometric` (cefalometria). |
| `PACS` / `DICOM` | `PACS` (*Picture Archiving and Communication System*) / `DICOM` | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Siglas universais; não traduzir. |
| Equipamento / Aparelho | Imaging equipment / Unit (`x-ray unit`, `scanner`, `machine`) | **ASRT-PS** (2026-11-29); **FDA-Rad** (2026-11-29) | Usar `scanner` para TC/RM e `x-ray unit` para radiografia. |
| Painel / Monitor | Control panel (`flat-panel detector`) / Monitor (`display monitor`) | **Fauber** (6th ed.); **ACR-PPTS** (2026-11-29) | Distinguir `control panel` (console), `flat-panel detector` (DR) e `display monitor`. |
| Simulação | Simulation (`CT simulation` / `clinical simulation`) | **RadInfo** (2026-11-29); **ASRT-PS** (2026-11-29) | Usado em radioterapia (`CT simulation`) e no laboratório didático. |
| Arquivo / Registro | Archive (`PACS archive`, `image file`) / Record (`medical record`, `chart`) | **ACR-PPTS** (2026-11-29); **ASRT-PS** (2026-11-29) | Em radiologia clínica nos EUA: `patient chart` / `electronic health record (EHR)`. |

### 5.5 Anatomia e marcos anatômicos

| Termo (pt-BR) | Termo (en-US) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- |
| Osso / Esqueleto / Articulação | Bone / Skeleton / Joint | **OpenStax** (`https://openstax.org/details/books/anatomy-and-physiology-2e`, 2026-11-29) | `articulation` apenas em texto estritamente anatômico; preferir `joint`. |
| Tecido / Tecido mole / Gordura | Tissue / Soft tissue / Fat (adipose tissue) | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Em RM, usar `fat` (`fat suppression`). |
| Crânio / Face / Mandíbula | Skull (cranium) / Facial bones / Mandible | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | `cranium` para caixa craniana; `skull` para o conjunto. |
| Seios da face / Seios paranasais | Paranasal sinuses (sinuses) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | `maxillary`, `frontal`, `ethmoid`, `sphenoid sinuses`. |
| Encéfalo / Cérebro / Cerebelo / Tronco encefálico | Brain / Cerebrum / Cerebellum / Brainstem | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Em pedidos de TC/RM nos EUA, "TC de crânio" equivale a `head CT` e "RM de encéfalo" a `brain MRI`. |
| Medula espinhal | Spinal cord | **OpenStax** (2026-11-29) | Não confundir com `vertebral column` (coluna vertebral). |
| Coluna (cervical / torácica / lombar) | Spine (`cervical`, `thoracic`, `lumbar spine`) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Siglas clínicas EUA: `C-spine`, `T-spine`, `L-spine`. |
| Vértebra / Processo espinhoso / Sacro | Vertebra (pl. vertebrae) / Spinous process / Sacrum | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Marcos essenciais de posicionamento de coluna. |
| Tórax / Caixa torácica / Esterno / Costela | Chest (thorax) / Rib cage (thoracic cage) / Sternum / Rib | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Em radiografia: **`chest x-ray` / `chest radiograph`** (não *"thorax x-ray"*). |
| Pulmões / Traqueia / Brônquio / Alvéolo / Pleura | Lungs / Trachea / Bronchus (pl. bronchi) / Alveolus (pl. alveoli) / Pleura | **OpenStax** (2026-11-29) | Termos anatômicos padrão. |
| Coração / Aorta / Mediastino / Diafragma | Heart / Aorta / Mediastinum / Diaphragm | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | `hemidiaphragm` para cúpula diafragmática unilateral. |
| Mama / Seio | Breast | **FDA-MQSA** (2026-11-29); **RadInfo** (2026-11-29) | Usar `breast` (nunca *"bosom"*); distinguir de `sinus` ("seio" paranasal/venoso). |
| Tireoide | Thyroid (thyroid gland) | **OpenStax** (2026-11-29) | Mesma raiz. |
| Abdome | Abdomen | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | `KUB` (*kidneys, ureters, bladder*) é sigla clínica comum nos EUA para radiografia simples de abdome. |
| Esôfago / Estômago / Intestino delgado / Cólon / Reto | Esophagus / Stomach / Small intestine / Colon / Rectum | **OpenStax** (2026-11-29) | **Ortografia EUA:** `esophagus` (nunca *"oesophagus"*). |
| Fígado / Vesícula biliar / Pâncreas / Baço | Liver / Gallbladder / Pancreas / Spleen | **OpenStax** (2026-11-29) | `gallbladder` em uma única palavra. |
| Rins / Bexiga | Kidneys / Urinary bladder (bladder) | **OpenStax** (2026-11-29) | Termos padrão. |
| Pelve / Crista ilíaca / Púbis / Sínfise púbica | Pelvis / Iliac crest / Pubis / Pubic symphysis | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | `iliac crest` e `pubic symphysis` são marcos topográficos centrais em abdome/pelve. |
| Útero / Ovário / Próstata | Uterus / Ovary / Prostate | **OpenStax** (2026-11-29) | Termos padrão. |
| Membro superior / Ombro / Clavícula / Escápula | Upper extremity (upper limb) / Shoulder / Clavicle / Scapula | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | **Bontrager** usa `upper limb` / `upper extremity`. |
| Braço / Úmero / Cotovelo / Antebraço / Rádio / Ulna | Arm (humerus) / Humerus / Elbow / Forearm / Radius / Ulna | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Em pedidos nos EUA, "radiografia de braço" = `humerus`. |
| Punho / Carpo / Mão / Metacarpo / Falange | Wrist / Carpus (carpal bones) / Hand / Metacarpal / Phalanx (pl. phalanges) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Termos padrão. |
| Membro inferior / Quadril / Coxa / Fêmur | Lower extremity (lower limb) / Hip / Thigh / Femur | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Em pedidos nos EUA, "radiografia de coxa" = `femur`. |
| Joelho / Patela / Perna / Tíbia / Fíbula | Knee / Patella / Lower leg (tibia-fibula) / Tibia / Fibula | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Usar `lower leg` ou `tibia and fibula` para evitar ambiguidade de "leg". |
| Tornozelo / Pé / Calcâneo / Tarso / Metatarso | Ankle / Foot / Calcaneus / Tarsus (tarsal bones) / Metatarsal | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Termos padrão. |
| Cabeça / Caixa craniana | Head / Cranium (cranial vault) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Em TC: `head CT`. |
| Esqueleto axial | Axial skeleton | **OpenStax** (2026-11-29) | Crânio, coluna vertebral e caixa torácica. |
| Medula espinal / Sistema nervoso | Spinal cord / Nervous system (`central nervous system, CNS`) | **OpenStax** (2026-11-29) | Variante ortográfica de `medula espinhal` recorrente no corpus. |
| Coluna lombar | Lumbar spine (`L-spine`) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Segmento mais frequente de coluna nas aulas. |
| Incisura jugular / Processo xifoide | Jugular notch (`suprasternal notch`) / Xiphoid process | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Marcos anatômicos centrais de tórax e abdome superior. |
| Veia cava / Sangue | Vena cava (`SVC` / `IVC`) / Blood | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | `superior vena cava (SVC)` e `inferior vena cava (IVC)`. |
| Sulco inframamário | Inframammary fold (`IMF`) | **ACR-PPTS** (2026-11-29); **Bontrager** (10th ed.) | Critério obrigatório de posicionamento em mamografia (`MLO`). |
| Abdome superior | Upper abdomen | **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | Região anatômica frequente em TC, RM e ultrassom. |
| Tubo digestivo / Tubo digestório | Digestive tract / Gastrointestinal (`GI`) tract | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Ambas as formas portuguesas ocorrem no corpus; padronizar como `GI tract` ou `digestive tract`. |
| Fêmur proximal | Proximal femur | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Região-chave em radiografia de quadril e densitometria (`DXA`). |

### 5.6 Fluxo clínico, meios de contraste, patologias e papéis da equipe

| Termo (pt-BR) | Termo (en-US) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- |
| Meio de contraste / Contraste | Contrast media / Contrast agent (contrast) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | `ACR Manual on Contrast Media` usa `contrast media` / `contrast agent`. |
| Contraste iodado / Iodo / Gadolínio / Bário | Iodinated contrast / Iodine / Gadolinium / Barium (barium sulfate) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | `IV` (*intravenous*) permanece inalterado. |
| Reação adversa / Triagem | Adverse reaction (contrast reaction) / Screening (safety screening) | **ACR-PPTS** (2026-11-29); **ASRT-PS** (2026-11-29) | Em RM: `MRI safety screening` (triagem de implantes e metais). |
| Implante | Implant (`medical implant`, `metallic implant`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Classificação de segurança em RM: `MR Safe`, `MR Conditional`, `MR Unsafe`. |
| Trauma / Fratura / Luxação | Trauma / Fracture / Dislocation | **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | **Nunca** traduzir "luxação" como *"luxation"* no inglês clínico geral (usar `dislocation`). |
| Derrame pleural / Pneumotórax / Atelectasia | Pleural effusion / Pneumothorax / Atelectasis | **RadInfo** (2026-11-29); **Bontrager** (10th ed.) | Achados clássicos de tórax no currículo. |
| Nódulo / Massa / Calcificação / Tumor / Metástase | Nodule / Mass / Calcification / Tumor / Metastasis (pl. metastases) | **RadInfo** (2026-11-29) | **Ortografia EUA:** `tumor` (nunca *"tumour"*). |
| Osteoporose / Isquemia / Hemorragia | Osteoporosis / Ischemia / Hemorrhage | **RadInfo** (2026-11-29) | **Ortografia EUA:** `ischemia`, `hemorrhage` (sem `a`). |
| Idoso | Older adult / Elderly patient | **RadInfo** (2026-11-29); **ASRT-PS** (2026-11-29) | Preferir `older adult` em texto clínico moderno. |
| Técnico / Tecnólogo em radiologia | Radiologic technologist (radiographer) | **ASRT-PS** (`https://www.asrt.org/.../practice-standards-online`, 2026-11-29) | Ver § 3 — nunca usar *"doctor"* para o aluno/profissional. |
| Radiologista / Médico solicitante | Radiologist / Ordering physician (referring provider) | **ACR-PPTS** (2026-11-29); **ASRT-PS** (2026-11-29) | `ordering provider` também é amplamente aceito nos EUA (inclui NP/PA). |
| Físico médico | Medical physicist | **AAPM** (`https://www.aapm.org/pubs/reports/`, 2026-11-29); **ACR-PPTS** (2026-11-29) | Responsável por calibração, blindagem e CQ avançado. |
| Serviço-escola / Laboratório didático | Clinical training site / Teaching lab (simulation lab) | **ASRT-PS** (2026-11-29) | Adaptação natural do cenário didático das 40 unidades. |
| Paciente / Sala (de exame) | Patient / Exam room (`imaging room`) | **ASRT-PS** (2026-11-29); **Bontrager** (10th ed.) | Alinhado ao uso de `exam room` na EUA-A2 (`firstRunCopy.ts`). |
| Pedido (de exame) / Protocolo | Imaging order (`requisition`) / Protocol (`imaging protocol`) | **ASRT-PS** (2026-11-29); **ACR-PPTS** (2026-11-29) | Conferir o pedido antes de posicionar ou administrar contraste. |
| Identificação / Conferência | Patient identification (`two patient identifiers`) / Verification (`time-out` / `safety check`) | **ASRT-PS** (2026-11-29); **ACR-PPTS** (2026-11-29) | Padrão de segurança nos EUA: confirmar dois identificadores do paciente. |
| Preparo / Exame anterior | Patient preparation (`exam prep`) / Prior exam (`prior study` / `comparison exam`) | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Jejum, retirada de metais e revisão de exames prévios. |
| Leitura / Decisão clínica / Dor | Reading (`interpretation`, `dosimeter reading`) / Clinical decision / Pain | **ACR-PPTS** (2026-11-29); **ASRT-PS** (2026-11-29) | Lembrar que o tecnólogo não emite laudo nem decide conduta clínica sozinho. |
| Supervisão / Radio-oncologista (`radio oncologista`) / Equipe forense | Supervision (`direct supervision`) / Radiation oncologist / Forensic team (`forensic radiology team`) | **ASRT-PS** (2026-11-29); **ACR-PPTS** (2026-11-29) | Papéis de supervisão docente, radioterapia e radiologia forense. |

### 5.7 Termos de interface, navegação e gamificação (`radiant-app/src/`)

| Termo (pt-BR) | Termo (en-US) | Fonte (URL / referência e data) | Observação |
| --- | --- | --- | --- |
| Estude (aba principal) | Study | **UI-App** (`radiant-app/src/app/(tabs)/_layout.tsx`, 2026-11-29) | Curto (5 chars), preserva o princípio "o que se faz ali" em vez de "Home". |
| Perfil (aba secundária) | Profile | **UI-App** (`_layout.tsx`, 2026-11-29) | Agrupa identidade, progresso, liga e ajustes. |
| Trilha | Path (ou Study Path) | **UI-App** (`radiant-app/src/`, 2026-11-29) | Usar `Path` em rótulos curtos e `Study Path` em títulos/loja. |
| Unidade | Unit | **UI-App** (2026-11-29) | 40 unidades (`Unit 1` a `Unit 40`). |
| Lição / Aula | Lesson | **UI-App** (2026-11-29) | Unificar "lição" e "aula" em `Lesson` na interface `en-US`. |
| Checkpoint / Ponto de verificação | Checkpoint | **UI-App** (2026-11-29) | Já em inglês no código; manter `Checkpoint`. |
| Marco | Milestone | **UI-App** (2026-11-29) | Marcos de conclusão da trilha. |
| Vidas | Hearts | **UI-App** (2026-11-29) | **Padrão de apps de estudo em en-US:** usar `Hearts` (e não *"Lives"*) — mais consistente com o ícone de coração e `Unlimited Hearts`. |
| Sequência | Streak | **UI-App** (2026-11-29) | `Day streak` / `Current streak` / `Streak freeze` (se escudo/proteção de sequência aparecer). |
| Liga (semanal) | Weekly League (ou League) | **UI-App** (`radiant-gamecenter`, 2026-11-29) | `Leaderboard` para o placar interno do Game Center. |
| Revisão | Review | **UI-App** (2026-11-29) | `Spaced review` / `Review mistakes` (`Revisar erros`). |
| Praticar / Prática | Practice | **UI-App** (2026-11-29) | **Ortografia EUA:** `practice` para substantivo e verbo (nunca *"practise"*). |
| Meta diária | Daily Goal | **UI-App** (2026-11-29) | Curto e direto. |
| XP | XP | **UI-App** (2026-11-29) | Inalterado (`+20 XP`). |
| Conquistas / Medalhas | Achievements / Badges | **UI-App** (2026-11-29) | `Achievements` para a seção; `Badge` para cada medalha individual. |
| Decorações (do Pixel) | Decorations (ou Pixel's Room Decorations) | **UI-App** (2026-11-29) | Lembrar da regra da matriz (Diretriz 3.1.2): a tela de assinatura deve mencionar as **3 exclusive decorations** além de **Unlimited Hearts**. |
| Assinatura Ilimitada (`Radiant Ilimitado`) | `<US App Name> Unlimited` | **UI-App** + Decisão D2 (`2026-11-29`) | **Substituir `Radiant`** pelo nome escolhido pelo dono na Porta P2 (`docs/store/eua/nomes-candidatos.md`). |
| Amostra (30 min de vidas ilimitadas) | 30-Minute Preview (ou Free 30-Minute Unlimited Hearts Preview) | **UI-App** + `matriz-de-conformidade.md` (2026-11-29) | **Evitar chamar de `"Free Trial"`** para não confundir com oferta introdutória de renovação automática sob ROSCA / Califórnia AB 2863 (a amostra não converte em cobrança). |
| Restaurar compras / Gerenciar assinatura | Restore Purchases / Manage Subscription | **UI-App** + Apple 3.1.2 (2026-11-29) | Rótulos exatos exigidos pela revisão da App Store. |
| Ajustes | Settings | **UI-App** (2026-11-29) | Padrão iOS/Android em `en-US`. |
| Lembrete / Notificações | Study Reminder / Notifications | **UI-App** (2026-11-29) | Clarificar que são lembretes locais de estudo. |
| Backup (iCloud) | iCloud Backup | **UI-App** (2026-11-29) | Manter `iCloud` com grafia oficial da Apple. |
| Efeitos sonoros / Vibração | Sound Effects / Haptics | **UI-App** (2026-11-29) | No iOS em `en-US`, `Haptics` é mais idiomático que *"Vibration"*. |
| Créditos de imagens | Image Credits | **UI-App** (`ImageCreditsScreen.tsx`, 2026-11-29) | Manter link visível nos Ajustes junto a `Open-Source & Font Licenses` (SIL OFL 1.1). |
| Dica / Explicação | Hint / Explanation | **UI-App** (2026-11-29) | Usado no fluxo de questão e revisão. |
| Continuar / Pular / Avançar | Continue / Skip / Next | **UI-App** (2026-11-29) | Botões curtos com alto contraste. |
| Recuperação de vidas (`volta a cada X min` / `se recuperando`) | Refill (`refills every {minutes} min` / `keep refilling`) | **UI-App** (`origin/eua/a2-camada-de-idiomas:subscriptionCopy.ts`, 2026-11-29) | Verbo idiomático adotado na EUA-A2 para regeneração de `Hearts`. |
| Sala de exame (`situações de sala`) | Exam room (`scenarios from the exam room`) | **UI-App** (`firstRunCopy.ts`, 2026-11-29) | Termo curto e natural para o ambiente de prática clínica do aluno. |
| Avaliação / Avaliações | Assessment / Assessments | **UI-App** (`subscriptionCopy.ts`, 2026-11-29) | Usado na comparação de planos e nos blocos avaliativos da trilha. |
| Moldura Ouro (`moldura-ouro`) | Gold Frame | **UI-App** (`subscriptionCopy.ts`, 2026-11-29) | Uma das 3 decorações exclusivas de perfil liberadas pela assinatura. |
| Selo Cometa (`selo-cometa`) | Comet Badge | **UI-App** (`subscriptionCopy.ts`, 2026-11-29) | Uma das 3 decorações exclusivas de perfil liberadas pela assinatura. |
| Cartão Dourado (`cartao-dourado`) | Gold Card | **UI-App** (`subscriptionCopy.ts`, 2026-11-29) | Uma das 3 decorações exclusivas de perfil liberadas pela assinatura. |
| Lembretes de estudo (canal de notificação) | Study reminders | **UI-App** (`catalog.ts` `studyChannelName`, 2026-11-29) | Nome do canal local de notificações de estudo em `en-US`. |
| Conta da Apple | Apple Account | **UI-App** (`subscriptionCopy.ts`, 2026-11-29); **Apple** (`https://developer.apple.com/`, 2026-11-29) | Termo oficial atual da Apple (substituiu "Apple ID" a partir do iOS 18). |
