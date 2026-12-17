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

## 2. Unidades e convenções nos EUA (Decisão D8 do dono em 2026-11-30)

> **Estado da convenção (atualizado em 2026-11-30):** a convenção abaixo **deixou de ser provisória por decisão do dono em `2026-11-30`** (Decisão **D8**: **SI** como padrão principal, **distância de posicionamento nas duas formas** como `40 in (100 cm)` e **ponto decimal `.`**) e **segue sujeita à revisão do tecnólogo dos EUA (D5)** antes da publicação final.

| Dimensão | O que as referências dos EUA usam | Fontes primárias (URL / referência e data) | Decisão vigente (dono, 2026-11-30; sujeita à revisão do tecnólogo) |
| --- | --- | --- | --- |
| **Grandezas de radiação (dose e atividade)** | Padrões técnicos, regulação recente e livros modernos nos EUA adotam **SI como unidade principal**: `mGy` / `Gy` (dose absorvida e kerma no ar), `mSv` / `Sv` (dose equivalente e efetiva), `Bq` / `MBq` (atividade). A prática clínica hospitalar e regulamentos mais antigos (10 CFR Part 20 da NRC) ainda convivem com **unidades convencionais** (`rad`, `rem`, `mrem`, `R`, `mCi`) em dosímetros antigos e medicina nuclear. | **NCRP** (`https://ncrponline.org/`, 2026-11-29); **NIST-SI** (`https://www.nist.gov/pml/owm/metric-si/si-units`, 2026-11-29); **FDA-CT** (`https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/computed-tomography-ct`, 2026-11-29); **Bushong** (12th ed.). | **Adotado SI como padrão principal** (`mGy`, `Gy`, `mSv`, `Sv`, `Bq`, `MBq`), com menção à equivalência convencional entre parênteses **apenas** quando a lição ensinar conversão de unidades ou limites históricos dos EUA (ex.: `50 mSv (5 rem)`). Mantém paridade total com os 40 JSONs atuais (`mSv`, `mGy`, `keV`, `MHz`, `T`). *Sujeito à revisão do tecnólogo (D5).* |
| **Distâncias de posicionamento (SID / DFRI)** | Em salas de radiografia nos EUA, a rotina fala em **polegadas** (`40 in` para mesa/grade padrão, `72 in` para tórax e coluna cervical lateral). Os dois maiores livros-texto americanos (**Bontrager** e **Merrill's**) imprimem **notação dupla**: polegadas seguidas de centímetros entre parênteses (`40 in (100 cm)`, `72 in (180 cm)`). | **Bontrager** (10th ed.); **Merrill's** (15th ed.); **FDA-Rad** (`https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/radiography`, 2026-11-29). | **Adotada notação dupla para SID/DFRI** (`40 in (100 cm)`, `72 in (180 cm)`), atendendo estudantes clínicos nos EUA sem perder precisão métrica. *Sujeito à revisão do tecnólogo (D5).* |
| **Espessura de corte, anatomia e blindagem** | TC, RM, ultrassom, anatomia e distâncias de proteção usam **sistema métrico** (`mm`, `cm`, `m`) em toda a literatura americana (ex.: `1.5 T`, `3 T`, `5 mm slice`, `2 m`). | **ACR-PPTS** (`https://www.acr.org/clinical-resources/clinical-tools-and-reference/practice-parameters-and-technical-standards`, 2026-11-29); **RadInfo** (`https://www.radiologyinfo.org/`, 2026-11-29); **FDA-CT** (2026-11-29). | **Adotado métrico puro (`mm`, `cm`, `m`)** para cortes de TC/RM, anatomia, tamanhos de campo (exceto formatos de receptor tradicionais quando citados em polegadas) e blindagem. *Sujeito à revisão do tecnólogo (D5).* |
| **Separador decimal e de milhar** | Inglês americano e NIST usam **ponto (`.`)** como separador decimal (`1.5 T`, `0.5 mm`, `2.5 mSv`) e **vírgula (`,`)** como separador de milhar (`1,000`, `10,000`). O corpus atual em pt-BR tem 134 ocorrências com vírgula decimal em texto corrido que devem ser convertidas. | **NIST-SI** (`https://www.nist.gov/pml/owm/metric-si/si-units`, 2026-11-29). | **Adotado ponto decimal (`.`) e vírgula de milhar (`,`)** em 100% do conteúdo e da interface `en-US`, sempre com espaço entre número e unidade (`70 kVp`, `10 mAs`, `1.5 T`), exceto `%` e `°` (`15°`, `90%`). *Sujeito à revisão do tecnólogo (D5).* |
| **Tensão de tubo (`kV` vs `kVp`)** | Em radiografia convencional nos EUA, **Bontrager**, **Bushong** e **Fauber** usam `kVp` (*kilovoltage peak*). Em TC e normas IEC/FDA recentes, usa-se frequentemente `kV` (ou `kVp`). | **Bushong** (12th ed.); **Fauber** (6th ed.); **FDA-CT** (2026-11-29). | **Adotado `kVp`** em radiografia/fluoroscopia e **`kV`** em TC (aceitando `kVp` quando enfatizar o valor de pico). *Sujeito à revisão do tecnólogo (D5).* |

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

---

### 5.8 Adendo EUA-B5 — dúvidas da `m01` (EUA-A4) e termos novos de `m17` a `m24` (`2026-11-30`)

> **Escopo do adendo:** registra (a) as **6 dúvidas terminológicas levantadas na tradução piloto da `m01`** (`docs/handoff/lancamento-eua/EUA-A4-retorno.md`) e (b) os **termos técnicos novos encontrados na tradução de `m17` a `m24`**. Cada entrada cita explicitamente a(s) unidade(s) onde apareceu. Termos sem referência terminológica exclusiva dos EUA ou com preferência estilística em aberto estão marcados como **`a confirmar pelo tecnólogo`**.

#### 5.8.1 Seis dúvidas da `m01` (registradas no retorno da EUA-A4)

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Técnico em radiologia / tecnólogo (forma curta em aula) | `radiologic technologist` (forma curta: `technologist`; `radiographer` só no papel geral) | `m01` | **ASRT-PS** (2026-11-29) | Confirmar se a alternância `radiologic technologist` / `technologist` (vs. `radiographer`) soa natural ao estudante dos EUA (**a confirmar pelo tecnólogo**). |
| Laudo médico / laudar | `radiology report` / `interpret the image` | `m01` | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Evita `diagnosis` quando se refere especificamente ao documento formal do radiologista (**a confirmar pelo tecnólogo**). |
| Pedido médico / solicitação de exame | `exam order` (também `imaging order`) | `m01` | **ASRT-PS** (2026-11-29) | Padrão clínico nos EUA; evitar `prescription` (reservado a medicamentos). Confirmar preferência entre `exam order` e `imaging order` (**a confirmar pelo tecnólogo**). |
| Prontuário | `medical record` (ou `patient chart` em fala informal) | `m01` | **ACR-PPTS** (2026-11-29); **ASRT-PS** (2026-11-29) | Confirmar uso alternado `medical record` / `patient chart` nas cenas de sala (**a confirmar pelo tecnólogo**). |
| Acompanhante | `companion` / `family member` | `m01` | **a confirmar pelo tecnólogo** | Usado conforme contexto de sala de espera/exame; sem termo padronizado único em fonte dos EUA (**a confirmar pelo tecnólogo**). |
| Unidade (módulo do currículo) e nomes do elenco (`Prof. Lia`, `Dr. Carlos`) | `unit`; nomes próprios `Pixel`, `Prof. Lia`, `Dr. Carlos` | `m01` | **UI-App** (2026-11-29); **a confirmar pelo tecnólogo** | `unit` na UI/títulos; confirmar se `Prof. Lia` (para `clinical instructor` / supervisora) e `Dr. Carlos` soam naturais em ambiente clínico dos EUA (**a confirmar pelo tecnólogo**). |

#### 5.8.2 Termos novos de `m17` — Segurança do paciente na sala

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Pulseira (de identificação) | `ID wristband` / `wristband` | `m17` | OpenStax *Clinical Nursing Skills* (fonte da `m17`) | Conferida com dois identificadores do paciente. |
| Maca | `stretcher` | `m17` | **Bontrager** (10th ed.); OpenStax *Clinical Nursing Skills* | Termo clínico padrão nos EUA (sinônimo: `gurney`). |
| Prancha de transferência | `transfer board` | `m17` | OpenStax *Clinical Nursing Skills* | Ponte sobre o vão entre maca e mesa durante transferência lateral (também `slide board`). |
| Grade lateral (da maca) | `side rail` / `stretcher rail` | `m17` | OpenStax *Clinical Nursing Skills* | Barra lateral de proteção contra quedas. |
| Soro / Linha de soro / Acesso | `IV line` / `IV tubing` / `IV access` | `m17` | **ACR-PPTS** (2026-11-29); OpenStax *Clinical Nursing Skills* | Manter sigla `IV`; conferir folga antes de mover o paciente. |
| Sonda / Bolsa de sonda | `catheter` / `catheter bag` | `m17` | OpenStax *Clinical Nursing Skills* | Dispositivo com linha/bolsa conduzido pela equipe clínica na transferência. |
| Dreno | `drain` / `surgical drain` | `m17` | OpenStax *Clinical Nursing Skills* | Linha cirúrgica que exige cuidado e apoio da equipe. |
| Cadeira de rodas | `wheelchair` | `m17` | **Bontrager** (10th ed.); OpenStax *Clinical Nursing Skills* | Freios travados antes de qualquer deslocamento de peso. |
| Apoio de queixo | `chin rest` | `m17` | **Bontrager** (10th ed.) | Superfície de contato direto em estativa vertical/odontologia. |
| Suporte de tórax / Apoio do receptor vertical | `upright chest board` / `upright receptor handgrip` | `m17` | **Bontrager** (10th ed.); **a confirmar pelo tecnólogo** | Confirmar rótulo mais comum em salas dos EUA (`chest board` vs. `wall Bucky` / `upright receptor`). |
| Manopla do tubo | `x-ray tube handle` | `m17` | **a confirmar pelo tecnólogo** | Superfície de alto toque do operador higienizada entre pacientes. |
| Teclado do comando | `control console keyboard` | `m17` | **a confirmar pelo tecnólogo** | Superfície de alto toque do operador sujeita a contaminação cruzada pelas mãos. |
| Tempo de ação (desinfetante) | `contact time` | `m17` | **a confirmar pelo tecnólogo** | Tempo úmido mínimo de ação do desinfetante (também `dwell time`); confirmar preferência clínica EUA. |
| Desinfecção | `disinfection` | `m17` | **ACR-PPTS** (2026-11-29) | Higienização entre pacientes (ex.: transdutores e superfícies de sala). |
| Sala de comando / Interfone | `control room` / `intercom` | `m17` | **Bontrager** (10th ed.); **FDA-CT** (2026-11-29) | Área do operador e comunicação bidirecional com a sala de exame. |
| Carrinho de emergência | `crash cart` | `m17` | OpenStax *Clinical Nursing Skills* | Termo hospitalar padrão nos EUA (sinônimo: `code cart`); operado pela equipe de emergência. |
| Saída de oxigênio | `oxygen outlet` | `m17` | **a confirmar pelo tecnólogo** | Ponto de parede de gás medicinal na sala de exame. |
| Botão de chamada | `call button` | `m17` | **a confirmar pelo tecnólogo** | Acionador de chamada de emergência/enfermagem na parede da sala. |
| Convulsão / Palidez / Falta de ar | `seizure` / `pallor` / `shortness of breath` | `m17` | **OpenStax** (2026-11-29); *Am J Crit Care* (fonte da `m17`) | Sinais clínicos de alerta que exigem pausa imediata e acionamento da equipe. |

#### 5.8.3 Termos novos de `m18` e `m24` — Esqueleto, articulações, marcos e membro inferior/pelve/coluna

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Esqueleto apendicular | `appendicular skeleton` | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Par de `esqueleto axial` (§ 5.5). |
| Cintura escapular / Cintura pélvica | `pectoral girdle` (`shoulder girdle`) / `pelvic girdle` | `m18` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | `pectoral girdle` alinha ao termo principal do OpenStax 7.1. |
| Osso do quadril | `hip bone` (`coxal bone`) | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Fusão de ílio, ísquio e púbis. |
| Cóccix | `coccyx` | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Segmento terminal fundido da coluna vertebral. |
| Medial / Distal | `medial` / `distal` | `m18` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Termos direcionais fundamentais de anatomia e posicionamento. |
| Osso longo / curto / plano / irregular / sesamoide | `long` / `short` / `flat` / `irregular` / `sesamoid bone` | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Classificação morfológica dos ossos (`patella` como maior sesamoide em `m24`). |
| Diáfise / Epífise (proximal / distal) | `diaphysis` (`shaft`) / `epiphysis` (`proximal` / `distal`) | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Regiões do osso longo (`femoral shaft` em `m24`). |
| Cavidade medular / Osso esponjoso | `medullary cavity` / `spongy bone` | `m18` | **OpenStax** (2026-11-29) | `spongy bone` é o termo primário no OpenStax (sinônimos: `trabecular` / `cancellous`). |
| Cartilagem articular | `articular cartilage` | `m18` | **OpenStax** (2026-11-29) | Reveste as epífises nas articulações sinoviais. |
| Placa de crescimento / Linha epifisial | `growth plate` (`epiphyseal plate`) / `epiphyseal line` | `m18` | **OpenStax** (2026-11-29) | Preserva clareza didática para estudantes iniciantes. |
| Curva sacrococcígea | `sacrococcygeal curve` | `m18` | **OpenStax** (2026-11-29) | Curvatura primária da coluna vertebral. |
| Articulação fibrosa / cartilagínea / sinovial | `fibrous` / `cartilaginous` / `synovial joint` | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Classificação estrutural das articulações. |
| Articulação bola e soquete / em dobradiça | `ball-and-socket joint` / `hinge joint` | `m24` | **OpenStax** (2026-11-29) | Tipos funcionais de articulações sinoviais (quadril, joelho). |
| Sutura (do crânio) | `skull suture` (`cranial suture`) | `m18` | **OpenStax** (2026-11-29) | Exemplo clássico de articulação fibrosa. |
| Disco intervertebral | `intervertebral disc` | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Grafia `disc` (padrão OpenStax e Bontrager em anatomia espinhal). |
| Cápsula articular / Cavidade articular | `articular capsule` / `joint cavity` | `m18` | **OpenStax** (2026-11-29) | Componentes da articulação sinovial. |
| Membrana sinovial / Líquido sinovial | `synovial membrane` / `synovial fluid` | `m18` | **OpenStax** (2026-11-29) | Lubrificação intra-articular. |
| Ligamento / Tendão | `ligament` / `tendon` | `m18`, `m24` | **OpenStax** (2026-11-29) | Osso-osso vs. músculo-osso (`patellar tendon` / `quadriceps tendon` em `m24`). |
| Flexão / Extensão / Abdução / Adução | `flexion` / `extension` / `abduction` / `adduction` | `m18` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Movimentos articulares básicos. |
| Marcos de superfície | `surface landmarks` (`topographic landmarks`) | `m18` | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Referências ósseas palpáveis para posicionamento. |
| Margem costal (inferior) | `costal margin` (`inferior costal margin`) | `m18` | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Limite inferior da caixa torácica. |
| Espinha ilíaca ântero-superior | `anterior superior iliac spine` | `m18` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Escrito por extenso na prosa da aula (evita caixa alta `ASIS` no lint). |
| Trocânter maior / Trocânter menor | `greater trochanter` / `lesser trochanter` | `m18`, `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Marcos do fêmur proximal. |
| Tálus / Navicular / Cuboide / Cuneiformes | `talus` / `navicular` / `cuboid` / `cuneiforms` (`cuneiform bones`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Ossos do tarso (além de `calcaneus`, já em § 5.5). |
| Hálux | `great toe` (`hallux`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Primeiro dedo do pé (duas falanges). |
| Maléolo (`maléolo medial` / `lateral`) | `malleolus` (`medial` / `lateral malleolus`, pl. `malleoli`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Projeções distais de tíbia e fíbula no tornozelo. |
| Côndilo (`medial` / `lateral`) / Sulco patelar | `condyle` (`medial` / `lateral condyle`) / `patellar groove` (`patellar surface`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Estruturas articulares do joelho. |
| Eminência intercondilar / Fossa intercondilar | `intercondylar eminence` / `intercondylar fossa` | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Eminência na tíbia proximal; fossa no fêmur distal posterior. |
| Tuberosidade da tíbia / Cabeça da fíbula | `tibial tuberosity` / `fibular head` (`head of the fibula`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Marcos da perna proximal/joelho. |
| Cabeça do fêmur / Colo do fêmur / Acetábulo | `femoral head` / `femoral neck` / `acetabulum` | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Componentes da articulação do quadril. |
| Ílio / Ísquio / Forame obturado | `ilium` / `ischium` / `obturator foramen` | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Ossos e abertura da pelve (`pubis` já em § 5.5). |
| Articulação sacroilíaca | `sacroiliac joint` (`SI joint`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Articulação entre sacro e ílio. |
| Corpo vertebral / Arco vertebral / Pedículo / Lâmina | `vertebral body` / `vertebral arch` / `pedicle` / `lamina` (pl. `laminae`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Partes estruturais da vértebra típica. |
| Forame vertebral / Forame transverso / Processo transverso / Faceta costal | `vertebral foramen` / `transverse foramen` / `transverse process` / `rib facet` (`costal facet`) | `m24` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Marcos diferenciadores de vértebras cervicais e torácicas. |

#### 5.8.4 Termos novos de `m19` — Eletricidade, tubo de raios X e gerador

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Retificador / Retificação (de onda completa) | `rectifier` / `full-wave rectification` | `m19` | **Bushong** (12th ed.) | Mantém corrente unidirecional no tubo de raios X. |
| Ponte de diodos | `diode bridge` | `m19` | **Bushong** (12th ed.) | Circuito de quatro diodos da retificação de onda completa. |
| Ondulação (da tensão) | `voltage ripple` | `m19` | **Bushong** (12th ed.); **Fauber** (6th ed.) | Variação entre pico e vale da tensão durante a exposição. |
| Gerador de alta frequência | `high-frequency generator` | `m19` | **Bushong** (12th ed.); **Fauber** (6th ed.) | Gerador de baixa ondulação de tensão. |
| Transformador de alta tensão / do filamento | `high-voltage transformer` (`step-up transformer`) / `filament transformer` | `m19` | **Bushong** (12th ed.) | Elevação de tensão para o tubo e alimentação do filamento. |
| Espira / Razão de espiras | `winding` (`turn`) / `turns ratio` | `m19` | **Bushong** (12th ed.); OpenStax *University Physics Vol. 2* | Relação entre enrolamentos primário e secundário. |
| Rede elétrica | `line power` (`incoming line power`) | `m19` | **Bushong** (12th ed.) | Alimentação CA predial na entrada do gerador. |
| Emissão termiônica / Tungstênio | `thermionic emission` / `tungsten` | `m19` | **Bushong** (12th ed.) | Liberação de elétrons no filamento e metal do alvo. |
| Ampola de vidro / Janela de saída | `glass envelope` / `exit window` (`tube window`) | `m19` | **Bushong** (12th ed.); **FDA-Rad** (2026-11-29) | Envoltório a vácuo e janela do feixe útil. |
| Ânodo giratório / Pista (do ânodo) | `rotating anode` / `focal track` (`anode track`) | `m19` | **Bushong** (12th ed.) | Dissipação térmica sobre a pista anular do ânodo. |
| Espectro (de raios X) / Energia média | `x-ray spectrum` (`beam spectrum`) / `average energy` (`mean beam energy`) | `m19` | **Bushong** (12th ed.); **Fauber** (6th ed.) | Distribuição de fótons por energia e endurecimento por filtração. |
| Radiação de freamento / Radiação característica | `bremsstrahlung radiation` (`braking radiation`) / `characteristic radiation` | `m19` | **Bushong** (12th ed.); **Fauber** (6th ed.) | Espectro contínuo (com glosa `braking` na 1ª menção) vs. picos discretos do alvo. |
| Arco (aviso de arco) / Aquecimento do tubo | `arcing` (`arcing alert`) / `tube warm-up` | `m19` | **Bushong** (12th ed.) | Descarga anormal no tubo e rotina de aquecimento conforme protocolo do fabricante/serviço. |

#### 5.8.5 Termos novos de `m20` — Sistemas do corpo em funcionamento

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Expiração / Expiração tranquila | `expiration` / `quiet expiration` | `m20` | **OpenStax** (2026-11-29) | Par de `inspiração` (§ 5.1). |
| Comando de respiração | `breathing instructions` (`breathing cue`) | `m20` | **Bontrager** (10th ed.) | Orientação respiratória definida pelo protocolo de aquisição. |
| Oxigênio / Dióxido de carbono | `oxygen` / `carbon dioxide` | `m20` | **OpenStax** (2026-11-29) | Troca gasosa pulmonar. |
| Sistema respiratório / cardiovascular / digestório / urinário / esquelético | `respiratory` / `cardiovascular` / `digestive` / `urinary` / `skeletal system` | `m20` | **OpenStax** (2026-11-29) | Nomes dos grandes sistemas do corpo. |
| Átrio / Ventrículo / Artéria pulmonar | `atrium` (pl. `atria`) / `ventricle` / `pulmonary artery` | `m20` | **OpenStax** (2026-11-29) | Câmaras cardíacas e vaso da circulação pulmonar. |
| Circulação pulmonar / Circulação sistêmica | `pulmonary circulation` (`pulmonary loop`) / `systemic circulation` (`systemic loop`) | `m20` | **OpenStax** (2026-11-29) | Circuitos coração–pulmões e coração–corpo. |
| Peristaltismo / Alças do intestino | `peristalsis` / `bowel loops` | `m20` | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29); **Bontrager** (10th ed.) | Movimentação involuntária abdominal e termo radiológico consagrado para alças intestinais. |
| Intestino grosso / Ânus / Fezes / Bile / Enzimas digestivas | `large intestine` / `anus` / `stool` / `bile` / `digestive enzymes` | `m20` | **OpenStax** (2026-11-29) | Termos do trato GI e órgãos acessórios (`cólon`/`reto` já em § 5.5). |
| Ureter / Uretra / Urina | `ureter` / `urethra` / `urine` | `m20` | **OpenStax** (2026-11-29) | Estruturas e produto do sistema urinário (`rins`/`bexiga` já em § 5.5). |
| Sistema nervoso central / periférico | `central nervous system` / `peripheral nervous system` | `m20` | **OpenStax** (2026-11-29) | Divisão anatômica do sistema nervoso. |
| Nervo sensorial / Nervo motor / Sinal nervoso | `sensory nerve` / `motor nerve` / `nerve signal` | `m20` | **OpenStax** (2026-11-29) | Vias aferente e eferente. |
| Hormônio / Glândula / Célula-alvo | `hormone` / `gland` / `target cell` | `m20` | **OpenStax** (2026-11-29) | Sinalização endócrina em contraste com sinalização nervosa. |
| Jejum | `fasting` | `m20` | **RadInfo** (2026-11-29) | Parte do preparo de exames abdominais conforme protocolo. |

#### 5.8.6 Termos novos de `m21` — Radiobiologia e dosimetria

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Ação direta / Ação indireta | `direct action` / `indirect action` | `m21` | **Bushong** (12th ed.) | Vias de lesão ao DNA (ionização direta vs. radiólise da água). |
| Radical livre | `free radical` | `m21` | **Bushong** (12th ed.) | Espécie reativa formada na água celular na ação indireta. |
| Quebra simples / Quebra dupla (do DNA) / Reparo celular | `single-strand break` / `double-strand break` / `cell repair` (`DNA repair`) | `m21` | **Bushong** (12th ed.) | Lesões e reparo de fitas de DNA. |
| Efeito hereditário / Dose limiar | `hereditary effect` / `threshold dose` | `m21` | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Conceitos-chave de efeitos estocásticos e determinísticos. |
| Gray (`Gy`) / Sievert (`Sv`) / Becquerel (`Bq`) | `gray` (`Gy`) / `sievert` (`Sv`) / `becquerel` (`Bq`) | `m21` | **NIST-SI** (2026-11-29); **NCRP** (2026-11-29) | Unidades SI de dose absorvida, equivalente/efetiva e atividade. |
| Fator de ponderação da radiação / do tecido | `radiation weighting factor` / `tissue weighting factor` | `m21` | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Fatores adimensionais que derivam dose equivalente e dose efetiva. |
| Partícula alfa / Atividade (da fonte) | `alpha particle` / `source activity` | `m21` | **Bushong** (12th ed.); **NIST-SI** (2026-11-29) | Partícula de alto fator de ponderação; taxa de decaimento em `Bq`. |
| Dosímetro de tronco / de anel / junto ao olho / de referência | `torso dosimeter` / `ring dosimeter` / `eye dosimeter` / `control dosimeter` | `m21` | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Confirmar `torso dosimeter` vs. `whole-body dosimeter` em clínica EUA (**a confirmar pelo tecnólogo**). |
| Cristalino | `eye lens` | `m21` | **NCRP** (2026-11-29) | Estrutura ocular radiossensível monitorada em dosimetria. |
| Radiação de fundo | `background radiation` | `m21` | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Radiação ambiente subtraída pelo dosímetro de referência (`control dosimeter`). |
| Lei do inverso do quadrado / Fonte pontual | `inverse-square law` / `point source` | `m21` | **Bushong** (12th ed.); **Fauber** (6th ed.) | Relação entre intensidade do feixe e quadrado da distância. |
| Responsável pela proteção radiológica | `radiation safety officer` (`RSO`) | `m21` | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Responsável pela gestão de registros ocupacionais e segurança radiológica. |
| Registro de dose ocupacional | `occupational dose log` (`dose report`) | `m21` | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Relatório periódico de monitoração individual. |

#### 5.8.7 Termos novos de `m22` e `m23` — Processamento, exibição, informática e leitura crítica/rejeitadas

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Histograma / Valores de interesse (`VOI`) | `histogram` / `values of interest` (`VOI`, `range of interest`) | `m22` | **Fauber** (6th ed.); **AAPM** (Report 116, 2026-11-29) | Análise de distribuição de sinais digitais antes do ajuste de exibição. |
| Tabela de conversão (`LUT`) / Curva de conversão | `lookup table` (`LUT`) / `conversion curve` (`S-shaped curve`) | `m22` | **Fauber** (6th ed.); **Bushong** (12th ed.) | Mapeamento de valores de pixel para tons de cinza exibidos. |
| Radiação direta / Área colimada / Placa de imagem | `direct radiation` / `collimated area` / `imaging plate` | `m22` | **Fauber** (6th ed.); **Bushong** (12th ed.) | Regiões excluídas do histograma; `imaging plate` para CR. |
| Realce de borda / Suavização / Nitidez | `edge enhancement` / `smoothing` / `sharpness` | `m22`, `m23` | **Fauber** (6th ed.); **Bushong** (12th ed.) | Filtros espaciais de pós-processamento e percepção de bordas. |
| Matriz / Campo de visão (`FOV`) / Profundidade de bits | `matrix` / `field of view` (`FOV`) / `bit depth` | `m22` | **Fauber** (6th ed.); **Bushong** (12th ed.) | Parâmetros de amostragem e tamanho de imagem digital. |
| Padrão de teste / Degraus de cinza / Luz ambiente / Reflexo / Calibração | `test pattern` / `grayscale steps` / `ambient light` / `glare` / `display calibration` | `m22` | **AAPM** (Report 270 / TG-270, 2026-11-29) | Avaliação visual e condições de iluminação da estação de visualização. |
| Lista de trabalho (`Modality Worklist`) / Cabeçalho DICOM / Número de acesso | `worklist` (`Modality Worklist`) / `DICOM header` / `accession number` | `m22` | **ACR-PPTS** (2026-11-29); NEMA DICOM (`PS3.4`/`PS3.15`, fonte da `m22`) | Integração `RIS` → equipamento → `PACS` e metadados do exame. |
| `RIS` / Estação de visualização | `RIS` (`Radiology Information System`) / `viewing workstation` | `m22` | **ACR-PPTS** (2026-11-29); **AAPM** (Report 270, 2026-11-29) | Fluxo de pedidos e leitura de imagens arquivadas. |
| Compressão sem perda / com perda / Taxa de compressão | `lossless compression` / `lossy compression` / `compression ratio` | `m22` | **ACR-PPTS** (2026-11-29); **Bushong** (12th ed.) | Armazenamento e transmissão de exames no `PACS`. |
| Texto gravado na imagem | `burned-in text` (`burned-in annotation`) | `m22` | NEMA DICOM (`PS3.15`, fonte da `m22`) | Identificadores gravados nos pixels (risco de privacidade ao exportar/anonimizar). |
| Parada do sistema / Rotina de contingência | `system downtime` / `written downtime procedure` | `m22` | **ACR-PPTS** (2026-11-29) | Procedimento escrito durante indisponibilidade de `RIS`/`PACS`. |
| Acertar registros / Unir estudos | `reconcile records` / `merge studies` | `m22` | **a confirmar pelo tecnólogo** | Ações administrativas de `PACS`/`RIS` restritas à equipe designada. |
| Linha morta / Corte de grade / Imagem residual | `dead pixel line` / `grid cutoff` / `ghost image` (`residual image`) | `m23` | **AAPM** (TG-150, 2026-11-29); **Fauber** (6th ed.); **Bushong** (12th ed.) | Artefatos de detector, grade antidifusora e carga residual. |
| Granulado | `graininess` (`quantum noise`) | `m23` | **Fauber** (6th ed.); **AAPM** (Report 116, 2026-11-29) | Aparência visual de subexposição / ruído quântico. |
| Campo pulmonar / Ápice pulmonar / Cúpula do diafragma | `lung field` / `lung apex` (pl. `lung apices`) / `dome of the diaphragm` (`hemidiaphragm`) | `m23` | **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | Critérios de cobertura superior e inferior na radiografia de tórax. |
| Margem clara (da colimação) / Recorte eletrônico | `bright collimation margin` (`collimation border`) / `electronic cropping` (`electronic collimation`) | `m23` | **Fauber** (6th ed.); **Bontrager** (10th ed.); **ASRT-PS** (2026-11-29) | Diferença entre colimação física do feixe e mascaramento em pós-processamento. |
| Análise de rejeitadas / Lista de rejeitadas | `reject analysis` / `reject log` | `m23` | **AAPM** (2026-11-29); **Fauber** (6th ed.) | Registro sistemático de causas de imagens rejeitadas para melhoria contínua. |
| Objeto externo / Eletrodo | `external object` / `electrode` (`with lead wire`) | `m23` | **RadInfo** (2026-11-29); **Bontrager** (10th ed.) | Objetos removíveis vs. dispositivos médicos acoplados ao paciente (não removidos por estudantes). |

---

### 5.9 Adendo EUA-B6 — termos da Faixa A (`m02`–`m09`, EUA-A5) e termos novos de `m25` a `m32` (`2026-11-30`)

> **Escopo do adendo:** incorpora (a) as **48 linhas de termos registradas pela Faixa A em `EUA-A5-retorno.md`** (`m02`–`m09`) e (b) todos os **termos técnicos novos encontrados na tradução de `m25` a `m32`**. Cada linha cita explicitamente a(s) unidade(s)/aula(s) onde apareceu. Onde houve divergência entre escolhas da Faixa A (EUA-A5) e da Faixa B (EUA-B5/B6), ambas as formas permanecem registradas sem decisão prévia e listadas em `docs/handoff/lancamento-eua/EUA-B6-retorno.md` para o tecnólogo (D5).

#### 5.9.1 Termos da Faixa A (`m02`–`m09` — 48 linhas de `EUA-A5-retorno.md`)

| Termo (pt-BR) | Termo (en-US — escolha Faixa A) | Unidade(s) / Aula(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Posição de referência | `anatomic position` | `m02` (`m02-01`) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Divergência de forma `anatomic` vs. `anatomical` registrada em `EUA-B6-retorno.md` (**a confirmar pelo tecnólogo**). |
| Vista de frente, de costas | `view from the front`, `view from behind` | `m02` (`m02-01`, `m02-06`) | **Bontrager** (10th ed.); **a confirmar pelo tecnólogo** | Orientação em diagramas. |
| Plano mediano | `midsagittal plane` | `m02` (`m02-03`) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Equivalente a `plano sagital mediano` (§ 5.1). |
| Cavidade craniana, torácica, abdominopélvica | `cranial cavity`, `thoracic cavity`, `abdominopelvic cavity` | `m02` (`m02-04`) | **OpenStax** (2026-11-29) | Grandes cavidades corporais. |
| Quadrantes do abdome | `right upper`, `left upper`, `right lower`, `left lower quadrant` | `m02` (`m02-05`) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Divisão topográfica abdominal em quatro quadrantes. |
| Grandeza, ordem de grandeza, inclinação | `physical quantity`, `order of magnitude`, `slope` | `m03` (`m03-01`, `m03-02`) | **NIST-SI** (2026-11-29); **Bushong** (12th ed.) | Fundamentos quantitativos e leitura de gráficos. |
| Inverso do quadrado | `inverse-square law` | `m03` (`m03-02`, `m03-06`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | Convergente com `m21` (§ 5.8.6). |
| Número de massa, nível fundamental, elétron-volt | `mass number`, `ground state`, `electronvolt` | `m03` (`m03-03`) | **Bushong** (12th ed.); **NIST-SI** (2026-11-29) | Física atômica básica. |
| Onda mecânica, comprimento de onda, crista | `mechanical wave`, `wavelength`, `crest` | `m03` (`m03-04`) | **Bushong** (12th ed.) | Fundamentos de ondas. |
| Espiras, enrolamento primário e secundário | `turns`, `primary and secondary windings` | `m03` (`m03-05`) | **Bushong** (12th ed.) | Divergência pontual com `m19` (`winding (turn)`) registrada em `EUA-B6-retorno.md` (**a confirmar pelo tecnólogo**). |
| Tensão no painel radiográfico, tensão em exemplos de potencial | `kVp` no painel, `kV` nos exemplos físicos | `m03` (`m03-05`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | Comparar com uso em `m19`/`m32` (registrado em `EUA-B6-retorno.md`; **a confirmar pelo tecnólogo**). |
| Malha de leitura | `readout array` | `m04` (`m04-01`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | Matriz de leitura de detector digital. |
| Radiação de freamento | `bremsstrahlung` | `m04` (`m04-02`) | **Bushong** (12th ed.); **Fauber** (6th ed.) | Divergência de glosa com `m19` (`bremsstrahlung radiation (braking)`) registrada em `EUA-B6-retorno.md`. |
| Dosímetro padrão, responsável pela proteção radiológica | `control dosimeter`, `radiation safety officer` | `m04` (`m04-05`) | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Convergente com `m21` (§ 5.8.6). |
| Justificação, limitação de dose | `justification`, `dose limitation` | `m04` (`m04-05`) | **NCRP** (2026-11-29) | Princípios de proteção radiológica (junto a `optimization` / ALARA). |
| Placa de fósforo da CR, sinal residual | `CR phosphor plate`, `residual signal` | `m05` (`m05-01`) | **Fauber** (6th ed.); **Bushong** (12th ed.) | Divergência com `m22` (`imaging plate`) e `m23` (`ghost image`) registrada em `EUA-B6-retorno.md`. |
| Profundidade de bits | `bit depth` | `m05` (`m05-02`) | **Fauber** (6th ed.); **Bushong** (12th ed.) | Convergente com `m22` (§ 5.8.7). |
| Tabela de conversão, imagem para processamento, imagem para apresentação | `lookup table`, `image for processing`, `image for presentation` | `m05` (`m05-04`) | **Fauber** (6th ed.); **AAPM** (Report 116, 2026-11-29) | Convergente com `m22` (§ 5.8.7) em `lookup table`. |
| Número de acesso, lista de trabalho, identificador único da instância | `accession number`, `modality worklist`, `unique instance identifier` | `m05` (`m05-05`) | **ACR-PPTS** (2026-11-29) | Divergência curta `worklist` (`m22`) vs. `modality worklist` (`m05-05`) registrada em `EUA-B6-retorno.md`. |
| Moiré, região útil da imagem | `moire interference pattern`, `relevant image region` | `m05` (`m05-06`) | **Fauber** (6th ed.); **a confirmar pelo tecnólogo** | Artefato de grade em digital (`moiré` sem acento no overlay). |
| Distância foco-detector | `source-to-image-receptor distance (SID)` | `m06` (`m06-01`) | **Bontrager** (10th ed.); **FDA-Rad** (2026-11-29) | Alinhado à § 3 (`SID`). |
| Feixe reto, ficha | `beam perpendicular to the detector`, `positioning guide` | `m06` (`m06-02`) | **Bontrager** (10th ed.); **a confirmar pelo tecnólogo** | Linguagem didática de alinhamento e roteiro de sala. |
| Tabela de técnica | `technique chart` | `m06` (`m06-03`) | **Fauber** (6th ed.); **Bushong** (12th ed.) | Tabela de fatores técnicos (`kVp`, `mAs`) por espessura/região. |
| Análise de rejeição | `reject analysis` | `m06` (`m06-05`) | **AAPM** (2026-11-29); **Fauber** (6th ed.) | Comparar uso de `reject analysis` vs. `repeat analysis` em `m23` (registrado em `EUA-B6-retorno.md`). |
| Aceitar com ressalva | `accept with limitations` | `m06` (`m06-06`) | **a confirmar pelo tecnólogo** | Critério didático de avaliação crítica de imagem. |
| Olécrano, estiloide do rádio, epicôndilo medial, tubérculo maior, escafoide | `olecranon`, `radial styloid process`, `medial epicondyle`, `greater tubercle`, `scaphoid` | `m07` (`m07-01`) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Marcos ósseos do membro superior. |
| Incidência em Y, manúbrio, acrômio, processo coracoide, cavidade glenoidal | `scapular Y projection`, `manubrium`, `acromion`, `coracoid process`, `glenoid cavity` | `m07` (`m07-02`) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Ombro e cintura escapular. |
| Articulações esternoclavicular, acromioclavicular e glenoumeral | `sternoclavicular`, `acromioclavicular`, and `glenohumeral joint` | `m07` (`m07-02`) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Articulações do ombro. |
| Encaixe do tornozelo, maléolos, tálus, tuberosidade da tíbia, côndilos e trocanter maior | `AP ankle mortise`, `malleoli`, `talus`, `tibial tuberosity`, `femoral condyles`, `greater trochanter` | `m07` (`m07-03`) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Convergente com `m18`/`m24` (§ 5.8.3). |
| Acetábulo, forames obturados, asas dos ílios, espinha ilíaca anterossuperior | `acetabulum`, `obturator foramina`, `iliac wings`, `anterior superior iliac spine` | `m07` (`m07-04`) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Convergente com `m18`/`m24` (§ 5.8.3). |
| Dente do áxis, túberes isquiáticos, transição C7-T1 | `dens of the axis`, `ischial tuberosities`, `C7-T1 junction` | `m07` (`m07-05`) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Marcos de coluna cervical e pelve. |
| Perfil com raio horizontal, pronto atendimento | `horizontal-beam lateral`, `emergency department` | `m07` (`m07-06`) | **Bontrager** (10th ed.); **ASRT-PS** (2026-11-29) | Trauma e setor de emergência nos EUA. |
| Campos pulmonares, ápices, seios costofrênicos | `lung fields`, `lung apices`, `costophrenic angles` | `m08` (`m08-01`, `m08-02`) | **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | Convergente com `m23` em `lung fields`/`lung apices`. |
| Extremidades mediais das clavículas, costelas posteriores | `medial ends of the clavicles`, `posterior ribs` | `m08` (`m08-02`) | **Bontrager** (10th ed.) | Critérios de rotação e inspiração em radiografia de tórax. |
| Sombra do coração, sombra do mediastino | `heart shadow`, `mediastinal shadow` | `m08` (`m08-02`, `m08-05`) | **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | Estruturas mediastinais em radiografia de tórax. |
| Ramos inferiores do púbis, cavidade abdominopélvica | `inferior pubic rami`, `abdominopelvic cavity` | `m08` (`m08-03`) | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Limites de cobertura abdominal/pélvica. |
| Násio, meato acústico externo | `nasion`, `external acoustic meatus` (`ear canal opening` em fala leiga) | `m08` (`m08-04`) | **Bontrager** (10th ed.); **OpenStax** (2026-11-29) | Convergente com `m25` em `external acoustic meatus`. |
| Articulações temporomandibulares, canto externo do olho | `temporomandibular joints`, `outer corner of the eye` | `m08` (`m08-04`) | **Bontrager** (10th ed.) | Divergência `outer corner of the eye` (`m08-04`) vs. `outer canthus` (`m25-02`) registrada em `EUA-B6-retorno.md` (**a confirmar pelo tecnólogo**). |
| Comando de respiração | `breathing cue` | `m08` (`m08-01`, `m08-05`) | **Bontrager** (10th ed.) | Divergência com `m20-06` (`breathing instructions`) registrada em `EUA-B6-retorno.md` (**a confirmar pelo tecnólogo**). |
| Jejum, via de administração, questionário de triagem | `fasting`, `route`, `screening questionnaire` | `m09` (`m09-01`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Convergente com `m20` em `fasting`. |
| Justificar o exame, médico responsável, médico do serviço de radiologia | `justify the exam`, `responsible physician`, `radiology physician` | `m09` (`m09-02`) | **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Papéis clínicos em contraste e indicação de exame. |
| Microbolhas, via oral, retal ou pela veia, aspirar o contraste na seringa, acesso | `microbubbles`, `by mouth, rectally, or IV`, `draw up the contrast`, `IV` | `m09` (`m09-02`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Divergência `IV` (`m09-02`) vs. `IV access` / `IV line` (`m17-02`, `m17-03`) registrada em `EUA-B6-retorno.md`. |
| Reação anterior ao mesmo tipo de contraste, hemodiálise, bombinha, chiado, alergia a frutos do mar | `prior reaction to the same class of contrast`, `hemodialysis`, `inhaler`, `wheezing`, `seafood allergy` | `m09` (`m09-03`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Fatores de risco e triagem de contraste. |
| Local do acesso, gosto metálico, tempo de observação, orientações de saída, reações com risco de vida | `IV site`, `metallic taste`, `observation period`, `discharge instructions`, `life-threatening reactions` | `m09` (`m09-04`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Monitorização pós-contraste. |
| Intercorrência, placas, rouquidão, aperto na garganta | `possible contrast reaction`, `raised skin patches`, `hoarseness`, `throat tightness` | `m09` (`m09-05`) | **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Sinais de alerta de reação adversa em linguagem acessível. |
| Choque alérgico grave, fluxo de segurança do paciente | `anaphylactic shock` (distrator), `patient safety reporting process` | `m09` (`m09-05`) | **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Termos de segurança e notificação interna. |
| Extravasamento, alarme de pressão, consentimento livre e esclarecido, termo de consentimento | `extravasation`, `pressure alarm`, `freely given informed consent`, `consent form` | `m09` (`m09-06`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Injetora de contraste e consentimento informado. |
| Baixa visão, texto ampliado, intérprete de língua de sinais | `low vision`, `large print`, `sign language interpreter` | `m09` (`m09-06`) | **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Acessibilidade na comunicação com o paciente. |

#### 5.9.2 Termos novos de `m25` a `m32`

| Termo (pt-BR) | Termo (en-US) | Unidade(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Frontal / Parietal / Temporal / Occipital / Esfenoide / Etmoide | `frontal` / `parietal` / `temporal` / `occipital` / `sphenoid` / `ethmoid bone` | `m25` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Ossos do crânio nomeados individualmente (`m25-01`, `m25-04`). |
| Asa maior (do esfenoide) / Maxila / Zigomático / Ramo da mandíbula | `greater wing` (of the sphenoid) / `maxilla` / `zygomatic bone` / `mandibular ramus` (pl. `rami`) | `m25` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Ossos faciais e critérios de rotação em perfil de crânio (`m25-01`, `m25-03`). |
| Órbita / Teto da órbita / Margem inferior da órbita | `orbit` / `orbital roof` (pl. `roofs`) / `inferior orbital margin` | `m25` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Marcos de inclinação (`tilt`) e linha infraorbitomeatal (`m25-02`, `m25-03`). |
| Linha orbitomeatal (`OML`) / Linha infraorbitomeatal (`IOML`) / Linha interpupilar (`IPL`) | `orbitomeatal line` (`OML`) / `infraorbitomeatal line` (`IOML`) / `interpupillary line` (`IPL`) | `m25` | **Bontrager** (10th ed.); **Merrill's** (15th ed.) | Linhas de referência craniana (`m25-02`). |
| Canto externo do olho (termo técnico craniano) | `outer canthus` | `m25` | **Bontrager** (10th ed.); **Merrill's** (15th ed.) | Divergência com `m08-04` (`outer corner of the eye`) listada em `EUA-B6-retorno.md` (**a confirmar pelo tecnólogo**). |
| Inclinação (da cabeça) / Sobreposição | `tilt` (head tilt) / `superimposition` (`superimposed`) | `m25` | **Bontrager** (10th ed.) | Critérios de alinhamento em perfil de crânio (`m25-02`, `m25-03`). |
| Seio frontal / etmoidal / maxilar / esfenoidal | `frontal` / `ethmoid` / `maxillary` / `sphenoid sinus` | `m25` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.) | Grupos individuais dos seios paranasais (`m25-04`). |
| Aparelho móvel (de raios X) / Feixe horizontal / Detector em pé | `portable x-ray unit` (`mobile x-ray unit`) / `horizontal beam` / `upright detector` | `m25` | **Bontrager** (10th ed.); **ASRT-PS** (2026-11-29) | Confirmar `portable` vs. `mobile` em sala EUA (**a confirmar pelo tecnólogo**). |
| Colar cervical / Prancha (de trauma) | `cervical collar` / `backboard` (`spine board`) | `m25` | **Bontrager** (10th ed.); **Merrill's** (15th ed.) | Distinto de `transfer board` (`m17`); confirmar `backboard` vs. `spine board` (**a confirmar pelo tecnólogo**). |
| Sala de trauma / Enfermaria / Manequim (de posicionamento) | `trauma bay` / `hospital ward` / `manikin` | `m25` | **a confirmar pelo tecnólogo** | Ambientes e modelo didático de posicionamento (`m25-02`, `m25-05`, `m25-06`). |
| Enema / Duodeno / Angiograma | `enema` / `duodenum` / `angiogram` | `m26` | **RadInfo** (2026-11-29); **OpenStax** (2026-11-29) | Vias e exames contrastados. |
| Pedal (de fluoroscopia) / Fluoroscopia contínua / Fluoroscopia pulsada / Última imagem retida | `foot pedal` (`footswitch`) / `continuous fluoroscopy` / `pulsed fluoroscopy` (`pulsed fluoro`) / `last-image hold` | `m26` | **FDA-Fluoro** (2026-11-29); Image Wisely (fonte da `m26`) | Controles e modos de redução de dose em fluoroscopia. |
| Estudo de deglutição / Estudo do trato digestivo alto / Estudo do cólon / Limpeza do intestino | `swallow study` / `upper GI series` / `colon study` (`barium enema`) / `bowel cleansing` (`bowel prep`) | `m26` | **RadInfo** (2026-11-29); **Bontrager** (10th ed.) | Exames contrastados do trato GI (`colon study` evita entregar o termo `enema` nos enunciados). |
| Saiote (preso à lateral da mesa) / Sonda no reto (enema) | `table-side lead drape` / `rectal tube` (`enema tip`) | `m26` | **a confirmar pelo tecnólogo** | Confirmar `table-side lead drape` vs. `lead table skirt` e `rectal tube` vs. `enema tip`. |
| Urografia / Cistouretrografia / Micção (fases de enchimento e micção) | `urography` / `voiding cystourethrogram` / `voiding` (`filling and voiding phases`, `post-void image`) | `m26` | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Exames contrastados do trato urinário (`voiding cystourethrogram` por extenso para evitar caixa alta `VCUG` no lint). |
| Proteção de contato / Imobilização / Região de interesse / Gesso / Tala | `contact shielding` / `immobilization` / `region of interest` (`ROI`) / `cast` / `splint` | `m27`, `m30` | **AAPM** (2026-11-29); **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | Pediatria, ortopedia e `ROI` em `m27` e `m30`. |
| Campo de luz / Campo de radiação | `light field` / `radiation field` | `m27`, `m32` | **FDA-Rad** (2026-11-29); **Fauber** (6th ed.); **Bushong** (12th ed.) | Colimação visual (`m27`) e teste de congruência luz/radiação (`m32`). |
| Bebê / Criança pequena / Pré-escolar / Adolescente | `infant` / `toddler` / `preschooler` / `adolescent` | `m27` | **Bontrager** (10th ed.) | Faixas etárias de comunicação pediátrica. |
| Apoio de espuma / Faixa (de imobilização) / Responsável (pela criança) / Pele frágil / Audição reduzida / Risco de queda / Barra de apoio / Andador | `foam support` (`positioning sponge`) / `positioning strap` / `parent or guardian` / `fragile skin` / `reduced hearing` / `fall risk` / `grab bar` / `walker` | `m27` | **Bontrager** (10th ed.); **a confirmar pelo tecnólogo** | Termos práticos de cuidado pediátrico e geriátrico; confirmar preferências clínicas EUA. |
| Carótida / Jugular interna / Istmo da tireoide / Lobos da tireoide | `carotid artery` / `internal jugular vein` / `thyroid isthmus` / `thyroid lobes` | `m28` | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Anatomia seccional axial do pescoço (`m28-03`). |
| Canal vertebral / Osso púbico / Cúpula do fígado / Divisão da aorta nas ilíacas / Gás dentro do intestino / Pescoço | `vertebral canal` (`spinal canal`) / `pubic bone` / `dome of the liver` / `aortic bifurcation into the iliac arteries` / `bowel gas` / `neck` | `m28` | **OpenStax** (2026-11-29); **Bontrager** (10th ed.); **RadInfo** (2026-11-29) | Marcos de TC axial de abdome, pelve, pescoço e coluna (`m28`). |
| Altura do corte / Corte sagital / Corte coronal / Vísceras / Núcleo mole (do disco) | `slice level` / `sagittal slice` / `coronal slice` / `organs` (`abdominal organs`) / `soft core` (of the disc) | `m28` | **ACR-PPTS** (2026-11-29); **FDA-CT** (2026-11-29); **a confirmar pelo tecnólogo** | `soft core` mantém linguagem didática sem jargão (`nucleus pulposus`). |
| Recuperação de T1 / Decaimento de T2 / Magnetização transversal / Pulso de excitação / Centro do eco | `T1 recovery` / `T2 decay` / `transverse magnetization` / `excitation pulse` / `center of the echo` | `m29` | **Bushong** (12th ed.); **RadInfo** (2026-11-29) | Curvas de relaxamento e linha do tempo de `TE`/`TR` (`m29-01`, `m29-02`). |
| Bobina de RF / Bobina de recepção / Bobinas de gradiente / Ímã supercondutor / Hélio líquido | `RF coil` / `receiver coil` / `gradient coils` / `superconducting magnet` / `liquid helium` | `m29` | **Bushong** (12th ed.); **ACR-PPTS** (2026-11-29) | Componentes de RM (`m29-01`, `m29-02`). |
| Substância branca / Substância cinzenta / Líquido suprimido (base T2) / Couro cabeludo / Ventrículos (cerebrais) | `white matter` / `gray matter` / `fluid-suppressed` (`T2-based`) / `scalp` / `ventricles` (`ventricular fluid`) | `m29` | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Contraste encefálico em RM (`m29-03`). |
| Vazio de sinal / Acúmulo de sinal / Fantasma (artefato de movimento) / Dobra (dobramento) | `signal void` / `signal pile-up` / `ghosting` / `wrap-around` (`aliasing`) | `m29` | **ACR-PPTS** (2026-11-29); **Bushong** (12th ed.) | Artefatos básicos de RM (`m29-05`). |
| Túnel (da RM) / Protetor auricular / Campainha (da RM) / Intercomunicador / Cartão do implante | `scanner bore` / `hearing protection` (`earplugs`) / `call button` (`squeeze ball`) / `intercom` / `implant card` | `m29` | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29); **a confirmar pelo tecnólogo** | Confirmar `call button` vs. `squeeze ball` para campainha de RM (`m29-06`). |
| Densitômetro / Densitometria central / Braço do detector / Dois níveis de energia | `DXA scanner` (`bone densitometer`) / `central DXA` / `detector arm` / `two energy levels` | `m30` | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Confirmar preferência `DXA scanner` vs. `bone densitometer`. |
| Quadril total / Cimento ósseo / Composição corporal / Massa magra / Massa de gordura / Linhas de corte / Tronco / Exame de acompanhamento | `total hip` / `bone cement` / `body composition` / `lean mass` / `fat mass` / `cut lines` / `trunk` / `follow-up exam` | `m30` | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29); ISCD (fonte da `m30`) | Regiões, artefatos e comparação seriada em DXA. |
| Bloco acolchoado (sob as pernas) / Posicionador do pé | `padded block` (`leg positioning block`) / `foot positioner` (`positioning brace`) | `m30` | **RadInfo** (2026-11-29); **a confirmar pelo tecnólogo** | Acessórios de posicionamento repetível em coluna lombar e fêmur proximal em DXA. |
| Radiografia veterinária / Apoios (calha de espuma, saco de areia) / Contenção (manual, mecânica) / Sedação / Veterinário / Tutor / Luvas plumbíferas | `veterinary radiography` / `positioning aids` (`foam trough`, `sandbag`) / `restraint` (`manual`, `mechanical`) / `sedation` / `veterinarian` / `pet owner` / `protective gloves` | `m31` | **NCRP** (2026-11-29); Health Physics Society (fonte da `m31`) | Prática e segurança em radiologia veterinária (`m31-01`, `m31-02`). |
| Feixe útil | `useful beam` | `m31` | **FDA-Rad** (2026-11-29); **a confirmar pelo tecnólogo** | Sinônimo FDA de `primary x-ray beam`; confirmar preferência didática. |
| Cadeia de custódia / Rastreabilidade / Evidência / Imagem forense / Invólucro lacrado / Lacre / Etiqueta / Entrega assinada / Livro de registro / Armário trancado | `chain of custody` / `traceability` / `evidence` / `forensic image` / `sealed package` / `seal` / `tag` / `signed handoff` / `logbook` / `locked cabinet` | `m31` | SWGDE 17-I-001 (fonte da `m31`); **a confirmar pelo tecnólogo** | Fluxo de integridade de provas em radiologia forense (`m31-03`, `m31-04`). |
| Comitê de ética (em pesquisa) / Consentimento voluntário / Participante / Dado sem nome / Radiografia de objetos / Ateliê de conservação / Cordão de isolamento / Sinal de aviso | `ethics committee` / `informed consent` / `participant` / `de-identified data` / `object radiography` / `conservation studio` / `barrier rope` / `warning sign` | `m31` | **a confirmar pelo tecnólogo** | `ethics committee` mantém escopo internacional (vs. `IRB` exclusivo dos EUA); confirmar preferência (`m31-05`, `m31-06`). |
| Teste de aceitação / Teste de constância / Teste depois da manutenção / Valores de referência (CQ) | `acceptance test` / `constancy test` / `post-maintenance test` / `baseline values` | `m32` | **AAPM** (TG-150, 2026-11-29); **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Tipos de teste e linha de base de CQ (confirmar `post-maintenance` vs. `post-service test`). |
| Teste de tensão / tempo / rendimento / filtração / Teste de alinhamento / Teste de uniformidade / Não uniformidade | `voltage test` / `time test` / `output test` / `filtration test` / `alignment test` / `uniformity test` / `nonuniformity` | `m32` | **AAPM** (TG-150, 2026-11-29); **Bushong** (12th ed.); **FDA-Rad** (2026-11-29) | Testes periódicos de feixe, alinhamento e detector em radiografia digital. |
| Lâminas de filtro / Medidor / Mostrador / Assistência técnica | `filter sheets` / `radiation meter` / `display` (`readout`) / `service team` (`service engineer`) | `m32` | **Bushong** (12th ed.); **a confirmar pelo tecnólogo** | Instrumentação de bancada de CQ e acionamento de manutenção. |
| Nível de referência de diagnóstico (`NRD`) / Valor típico / Mediana / Nível de investigação | `diagnostic reference level` (`DRL`) / `typical value` / `median` / `investigation level` | `m32` | **ACR-PPTS** (2026-11-29); **NCRP** (2026-11-29) | Otimização de dose populacional (`DRL` não é limite de dose nem regra individual). |

---

### 5.10 Adendo EUA-B7a — termos da Faixa A (`m10`–`m16`, EUA-A6) e termos novos de `s-rm`, `s-rt`, `s-tc` e `s-us` (`2026-12-03`)

> **Escopo do adendo:** incorpora (a) todas as **52 linhas de dados de termos registradas pela Faixa A em `EUA-A6-retorno.md`** (`m10`–`m16`, 53 linhas contando o cabeçalho da tabela original) e (b) todos os **termos técnicos novos encontrados na tradução das quatro especialidades `s-rm`, `s-rt`, `s-tc` e `s-us`**. Cada linha cita explicitamente a(s) unidade(s)/aula(s) onde apareceu. Onde houve divergência entre escolhas da Faixa A (EUA-A6) e da Faixa B (EUA-B5/B6/B7a), ambas as formas permanecem registradas sem decisão unilateral e listadas em `docs/handoff/lancamento-eua/EUA-B7a-retorno.md` para arbitragem do tecnólogo (D5).

#### 5.10.1 Termos da Faixa A (`m10`–`m16` — 52 linhas de dados de `EUA-A6-retorno.md`)

| Termo (pt-BR) | Termo (en-US — escolha Faixa A) | Unidade(s) / Aula(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Bifurcação da aorta | `aortic bifurcation` | `m10` (`m10-01`) | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Convergente com `m28` (`aortic bifurcation into the iliac arteries`, § 5.9.2). |
| Ponta do coração, veia cava inferior | `apex of the heart`, `inferior vena cava` | `m10` (`m10-02`) | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Marcos anatômicos em TC de tórax/abdome. |
| Localizador, topograma, faixa de varredura | `scout radiograph` (1ª menção, com `localizer` e `topogram` como sinônimos), `scan range` | `m10` (`m10-03`, `m10-06`) | **FDA-CT** (2026-11-29); **ACR-PPTS** (2026-11-29) | Convergente com `s-tc` em `scan range`. |
| Aquisição helicoidal, aquisição axial, voxel | `helical scanning`, `axial scanning`, `voxel` | `m10` (`m10-03`) | **FDA-CT** (2026-11-29); **Bushong** (12th ed.) | Divergência `helical scanning` (`m10-03`) vs. `helical mode` (`s-tc-02`) registrada em `EUA-B7a-retorno.md` (**a confirmar pelo tecnólogo**). |
| Mistura de tecidos no mesmo elemento | `mix less tissue within a voxel` | `m10` (`m10-04`) | **FDA-CT** (2026-11-29); **Bushong** (12th ed.) | Explicação didática sobre cortes finos e volume parcial. |
| Comprimento varrido, relatório de dose da TC | `scan length`, `CT dose report` (ou `dose report`) | `m10` (`m10-05`, `m10-06`) | **FDA-CT** (2026-11-29); **AAPM** (2026-11-29) | Convergente com `s-tc` em `scan length`. |
| Reformatação coronal | `coronal reformat` | `m10` (`m10-06`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Reconstrução multiplanar em TC. |
| Grampo de aneurisma, limalha no olho, maqueiro | `aneurysm clip`, `metal shaving in the eye`, `patient transporter` | `m11` (`m11-01`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Triagem de segurança e papéis na entrada da RM. |
| Tubo do ímã | `bore` | `m11` (`m11-02`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Convergente com `m29` (`scanner bore`/`bore`) e `s-rm` (`bore`). |
| Tempo característico, leitura do sinal, líquor | `characteristic time` (explicação) / `time constant` (exercícios), `signal readout`, `cerebrospinal fluid` | `m11` (`m11-03`, `m11-04`) | **Bushong** (12th ed.); **OpenStax** (2026-11-29) | Convergente com `s-rm` em `cerebrospinal fluid` (`CSF`). |
| Dobra, fantasmas, área sem sinal, bobina de recepção | `wraparound`, `ghosting`, `signal loss`, `receive coil` | `m11` (`m11-05`) | **ACR-PPTS** (2026-11-29); **Bushong** (12th ed.) | Divergências `wraparound` vs. `wrap-around`, `signal loss` vs. `signal void`, e `receive coil` vs. `receiver coil` (`m29`, `s-rm`) registradas em `EUA-B7a-retorno.md` (**a confirmar pelo tecnólogo**). |
| Pele com pele, aparelho ortodôntico fixo, almofadas isolantes | `skin-to-skin contact`, `fixed braces`, `insulating pads` | `m11` (`m11-05`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Divergência `insulating pads` (`m11-05`) vs. `dry, nonconductive pads` (`s-rm-06`) registrada em `EUA-B7a-retorno.md` (**a confirmar pelo tecnólogo**). |
| Campainha da RM, protetor auricular | `call button`, `hearing protection` | `m11` (`m11-06`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Convergente com `m29` e `s-rm`. |
| Acolhimento, peitoral maior, prolongamento em direção à axila | `patient communication` / `welcome the patient`, `pectoralis major`, `extension of the breast toward the axilla` | `m12` (`m12-01`) | **OpenStax** (2026-11-29); **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Anatomia mamária e comunicação inicial em mamografia. |
| Lobos, lóbulos, ductos, mamilo, aréola | `lobes`, `lobules`, `ducts`, `nipple`, `areola` | `m12` (`m12-01`) | **OpenStax** (2026-11-29); **RadInfo** (2026-11-29) | Estruturas anatômicas da mama. |
| Bandeja de compressão, indicação de força, sala de laudos | `compression paddle`, `force indicator`, `reading room` | `m12` (`m12-02`) | **FDA-MQSA** (2026-11-29); **ACR-PPTS** (2026-11-29) | Componentes de mamografia e ambiente de interpretação. |
| Profundidade de tecido medida do mamilo para trás | `tissue depth measured back from the nipple` | `m12` (`m12-03`) | **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Critério comparativo entre incidências `CC` e `MLO`. |
| Talco, creme, dobra de pele | `powder`, `lotion`, `skin fold` | `m12` (`m12-04`) | **FDA-MQSA** (2026-11-29); **RadInfo** (2026-11-29) | Artefatos e posicionamento em mamografia. |
| Densidade mineral óssea, bloco acolchoado, prótese de metal no quadril, pé girado para dentro | `bone mineral density`, `padded positioning block`, `metal hip implant`, `foot turned inward` | `m12` (`m12-05`) | **ACR-PPTS** (2026-11-29); **RadInfo** (2026-11-29) | Divergência `padded positioning block` (`m12-05`) vs. `padded block` (`m30`) registrada em `EUA-B7a-retorno.md` (**a confirmar pelo tecnólogo**). |
| Tempo de espera após a administração | `uptake time` | `m13` (`m13-01`) | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Intervalo de captação de radiofármaco em medicina nuclear. |
| Monitor de contaminação, seringa no protetor blindado | `contamination survey meter`, `shielded syringe` | `m13` (`m13-02`, `m13-06`) | **NCRP** (2026-11-29); **Bushong** (12th ed.) | Instrumentação de proteção em medicina nuclear. |
| Técnico ou tecnólogo que opera RT, radioterapia externa, aplicador | `radiation therapist`, `external beam radiation therapy`, `applicator` | `m13` (`m13-03`) | **ASRT-PS** (2026-11-29); **RadInfo** (2026-11-29) | Convergente com `s-rt`. |
| Imagem de localização em RT, imobilizador | `setup image`, `immobilization device` | `m13` (`m13-04`) | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29) | Convergente com `s-rt` (`daily setup image` / `setup images`, `immobilization devices`). |
| Sala intervencionista, óculos plumbíferos, anteparo suspenso | `interventional radiology suite`, `lead glasses`, `ceiling-suspended shield` | `m13` (`m13-05`) | **FDA-Fluoro** (2026-11-29); **NCRP** (2026-11-29) | Proteção radiológica em radiologia intervencionista. |
| Sonda portátil sensível à radiação | `handheld radiation-sensitive probe` | `m13` (`m13-06`) | **NCRP** (2026-11-29); **a confirmar pelo tecnólogo** | Instrumentação portátil de detecção. |
| Teste de constância, teste de aceitação, rotina escrita, planilha de conferência | `constancy test`, `acceptance test`, `written procedure`, `check log` ou `log sheet` | `m14` (`m14-01`) | **AAPM** (2026-11-29); **ACR-PPTS** (2026-11-29) | Convergente com `m32` em `acceptance test`, `constancy test` e `log sheet`. |
| Canal do serviço, cadastro | `approved facility channel`, `patient record` | `m14` (`m14-02`) | **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Divergência `patient record` (`m14-02`) vs. `medical record`/`patient chart` (`m01`, `m17`–`m32`) registrada em `EUA-B7a-retorno.md`. |
| Humanização, fragilidade, ordem de chegada, acolher | `patient-centered care`, `frailty`, `order of arrival`, `acknowledge the patient's concern` | `m14` (`m14-03`) | **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Fluxo ético e cuidado centrado no paciente. |
| Interesse ou vínculo financeiro, revisão sistemática, centro único | `financial interest` ou `financial tie`, `systematic review`, `single site` | `m14` (`m14-04`) | **a confirmar pelo tecnólogo** | Leitura crítica de evidência clínica. |
| Plano de resíduos, resíduo comum, perfurocortante, fixador, revelador | `waste management plan`, `general waste`, `sharps`, `fixer`, `developer` | `m14` (`m14-05`) | **NCRP** (2026-11-29); **a confirmar pelo tecnólogo** | Gestão de resíduos químicos e perfurocortantes. |
| Guardar para decaimento, plano de proteção radiológica | `store for decay`, `radiation safety plan` | `m14` (`m14-05`) | **NCRP** (2026-11-29) | Manejo de rejeitos radioativos de meia-vida curta. |
| Liberar implante em RM, plantão simulado | `clear an implant`, `simulated shift` | `m14` (`m14-06`) | **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Limite de atuação do estudante em RM e integração final. |
| Lâmina de microscopia, núcleo, membrana plasmática, citoplasma, organela | `microscope slide`, `nucleus`, `plasma membrane`, `cytoplasm`, `organelle` | `m15` (`m15-01`) | **OpenStax** (2026-11-29) | Biologia celular básica. |
| Mitocôndria, ribossomo, lisossomo, ATP | `mitochondrion` ou `mitochondria`, `ribosome`, `lysosome`, `ATP` | `m15` (`m15-01`) | **OpenStax** (2026-11-29) | Organelas e metabolismo celular. |
| Ciclo celular, célula-filha, interfase, mitose, citocinese | `cell cycle`, `daughter cell`, `interphase`, `mitosis`, `cytokinesis` | `m15` (`m15-02`) | **OpenStax** (2026-11-29) | Divisão celular. |
| Prófase, metáfase, anáfase, telófase, fase S | `prophase`, `metaphase`, `anaphase`, `telophase`, `S phase` | `m15` (`m15-02`) | **OpenStax** (2026-11-29) | Fases da mitose e síntese de DNA. |
| Replicação do DNA, cromátides-irmãs, neurônio | `DNA replication`, `sister chromatids`, `neuron` | `m15` (`m15-02`) | **OpenStax** (2026-11-29) | Replicação genética e células pós-mitóticas. |
| Tecido epitelial, conjuntivo, muscular e nervoso | `epithelial tissue`, `connective tissue`, `muscle tissue`, `nervous tissue` | `m15` (`m15-03`) | **OpenStax** (2026-11-29) | Os quatro tecidos básicos do organismo. |
| Epiderme, revestimento do intestino, tendão, impulsos eletroquímicos | `epidermis`, `intestinal lining`, `tendon`, `electrochemical impulses` | `m15` (`m15-03`) | **OpenStax** (2026-11-29) | Exemplos teciduais e condução nervosa. |
| Músculo esquelético, liso e cardíaco | `skeletal muscle`, `smooth muscle`, `cardiac muscle` | `m15` (`m15-03`) | **OpenStax** (2026-11-29) | Três tipos de tecido muscular. |
| Sistema como nível de organização, organismo | `organ system`, `organism` | `m15` (`m15-04`) | **OpenStax** (2026-11-29) | Níveis de organização biológica. |
| Sensibilidade à radiação, regra de Bergonié e Tribondeau, primeira aproximação | `radiosensitivity` ou `radiation sensitivity`, `Bergonie and Tribondeau rule`, `rough guide` | `m15` (`m15-05`) | **Bushong** (12th ed.); **a confirmar pelo tecnólogo** | Convergente com `s-rt` em `radiosensitivity`; `Bergonie` sem acento no overlay. |
| Medula óssea, células-tronco imaturas, camada basal, proliferação celular | `bone marrow`, `immature stem cells`, `basal layer`, `cell proliferation` | `m15` (`m15-05`) | **OpenStax** (2026-11-29); **Bushong** (12th ed.) | Tecidos de alta renovação e radiossensibilidade. |
| Prognóstico individual | `prediction for an individual patient` | `m15` (`m15-06`) | **a confirmar pelo tecnólogo** | Limite conceitual entre princípio radiobiológico geral e desfecho individual. |
| Condição ou história clínica, queixa, anticoagulante | `clinical history` (título), `symptom`, `anticoagulant` | `m16` (`m16-01`) | **ASRT-PS** (2026-11-29); **RadInfo** (2026-11-29) | Contexto clínico do paciente na aquisição. |
| Médico que acompanha a pessoa, serviço-escola | `patient's doctor`, `teaching clinic` | `m16` (`m16-01`) | **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Divergência `teaching clinic` (`m16-01`) vs. `teaching lab` / `clinical training site` (`m18`–`m26`, `s-rm`, `s-us`) registrada em `EUA-B7a-retorno.md`. |
| Mobilidade limitada, gesso, tala, imobilização, apoios do serviço, exposição de teste | `limited mobility`, `cast`, `splint`, `immobilization`, `positioning supports`, `test exposure` | `m16` (`m16-02`) | **Bontrager** (10th ed.); **a confirmar pelo tecnólogo** | Divergência `positioning supports` (`m16-02`) vs. `positioning aids` / `foam support` (`m27`, `m30`, `m31`, `s-rt`) registrada em `EUA-B7a-retorno.md`. |
| Enfermaria, canal do serviço | `ward`, `facility's designated channel` ou `as directed` | `m16` (`m16-03`) | **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Divergência pontual `ward` (`m16-03`, `m21`) vs. `hospital ward` (`m25`) registrada em `EUA-B7a-retorno.md`. |
| Atraso menstrual, triagem de possível gestação, ficha, acompanhante, proteção acrescentada | `late period`, `screening for possible pregnancy`, `form`, `person accompanying the patient`, `shielding` | `m16` (`m16-04`) | **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Divergência `person accompanying the patient` (`m16-04`) vs. `companion` / `family member` (`m17`–`m32`, `s-rm`, `s-rt`, `s-tc`) registrada em `EUA-B7a-retorno.md`. |
| Precaução padrão, precauções por transmissão, contato, gotículas, aerossóis | `Standard Precautions`, `Transmission-Based Precautions`, `Contact Precautions`, `Droplet Precautions`, `Airborne Precautions` | `m16` (`m16-05`) | CDC / **ASRT-PS** (2026-11-29) | Categorias oficiais de controle de infecção nos EUA. |
| Avental de isolamento, máscara comum, respirador N95 ou superior, quarto de isolamento, serviço de limpeza | `gown`, `regular mask`, `N95 or higher-level respirator`, `isolation room`, `environmental services team` | `m16` (`m16-05`) | CDC / **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | EPI e equipe hospitalar de limpeza nos EUA (`environmental services`). |
| Imagem fora do padrão, pouca inspiração, mais disparo | `image that differs from the standard`, `insufficient inspiration`, `higher exposure` (distrator) | `m16` (`m16-06`) | **Bontrager** (10th ed.); **a confirmar pelo tecnólogo** | Critérios de avaliação e adaptação de aquisição. |

#### 5.10.2 Termos novos de `s-rm` — Ressonância magnética (aprofundamento)

| Termo (pt-BR) | Termo (en-US) | Unidade(s) / Aula(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Frequência de Larmor / Precessar / Ângulo de inclinação / Plano transversal | `Larmor frequency` / `precess` / `flip angle` / `transverse plane` | `s-rm` (`s-rm-01`, `s-rm-04`) | **Bushong** (12th ed.); **ACR-PPTS** (2026-11-29) | Fundamentos de precessão e excitação (`42.6 MHz per tesla`). |
| Defasagem / `T2*` | `dephasing` / `T2*` | `s-rm` (`s-rm-01`, `s-rm-04`, `s-rm-07`) | **Bushong** (12th ed.); **ACR-PPTS** (2026-11-29) | Perda de coerência de fase e decaimento transversal efetivo. |
| Bobina de transmissão de RF / Estímulo de nervos periféricos / Projétil | `RF transmit coil` / `peripheral nerve stimulation` / `projectile` | `s-rm` (`s-rm-02`, `s-rm-03`, `s-rm-08`) | **ACR-PPTS** (2026-11-29); **FDA** (MRI Benefits and Risks) | Riscos físicos dos campos estático, de gradiente e de RF. |
| Tubo de saída (quench) / Alívio de pressão / Exaustão de emergência / Diluição do oxigênio / Asfixia / Monitor de oxigênio / Botão de quench | `vent pipe` (`helium vent path`) / `pressure relief` / `emergency exhaust` / `displaces oxygen` / `asphyxiation` / `oxygen monitor` / `quench button` | `s-rm` (`s-rm-02`, `s-rm-08`) | **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Segurança criogênica em quench; confirmar `vent pipe` vs. `quench vent pipe` e `quench button` vs. `emergency rundown button`. |
| Sala do ímã / Controle de acesso / Barreira de aviso / Sinalização na porta / Zonas I–IV | `magnet room` (`scanner room`) / `access control` / `warning barrier` / `door signage` / `Zone I`–`Zone IV` | `s-rm` (`s-rm-02`, `s-rm-03`, `s-rm-08`) | **ACR-PPTS** (ACR Manual on MR Safety, 2024) | Controle arquitetônico e zoneamento de segurança em RM. |
| Detector ferromagnético / Condutores não ferrosos / Fibra de carbono / Curativo com prata / Profissional grávida | `ferromagnetic detector` / `nonferrous conductors` / `carbon fiber` / `silver-containing dressing` / `pregnant staff` | `s-rm` (`s-rm-03`) | **ACR-PPTS** (2026-11-29); Baker et al. (fonte da `s-rm`) | Triagem de materiais não ferrosos com risco térmico e conduta para equipe gestante; limite acústico `99 dB(A)`. |
| Gradiente de seleção de corte / Codificação de fase / Passos de fase / Direção de fase / Codificação de frequência / Leitura do eco | `slice-selection gradient` / `phase encoding` / `phase-encoding steps` / `phase-encoding direction` / `frequency encoding` / `echo readout` | `s-rm` (`s-rm-04`, `s-rm-05`) | **Bushong** (12th ed.); **ACR-PPTS** (2026-11-29) | Codificação espacial em RM. |
| Espaço k / Transformada de Fourier / Spin-eco rápido / Trem de ecos / Eco de gradiente | `k-space` / `Fourier transform` / `fast spin-echo` / `echo train` / `gradient-echo` | `s-rm` (`s-rm-04`, `s-rm-07`) | **Bushong** (12th ed.); **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Sempre `k-space` com `k` minúsculo; confirmar `fast spin-echo` vs. `turbo spin-echo`. |
| Médias de sinal / Largura de banda | `signal averages` / `bandwidth` | `s-rm` (`s-rm-05`) | **Bushong** (12th ed.); **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | `signal averages` evita sigla proprietária (`NEX`/`NSA`). |
| Bobina em laço simples / Cabo de bobina / Parede do túnel / Almofadas secas e não condutoras / Caminho condutor / Laço condutor / Cabo de monitorização / Avental (do paciente) | `single-loop coil` / `coil cable` / `bore wall` / `dry, nonconductive pads` / `conductive path` / `conductive loop` / `monitoring cable` / `patient gown` | `s-rm` (`s-rm-06`, `s-rm-08`) | **ACR-PPTS** (2026-11-29); **FDA**; **a confirmar pelo tecnólogo** | Prevenção de queimaduras por RF; divergência `dry, nonconductive pads` vs. `insulating pads` (`m11-05`) registrada em `EUA-B7a-retorno.md`. |
| Desvio químico / Interface gordura-água / Truncamento / Pico de ruído / Padrão quadriculado / Estática / Corpo estranho / Falha de bobina / Lesão | `chemical shift` / `fat-water interface` / `truncation` / `spike noise` / `checkerboard pattern` / `static` / `foreign body` / `coil failure` / `lesion` | `s-rm` (`s-rm-07`) | **ACR-PPTS** (2026-11-29); **Bushong** (12th ed.); **a confirmar pelo tecnólogo** | Artefatos avançados de RM; confirmar `checkerboard pattern` vs. `herringbone`/`crisscross`. |
| Local magneticamente seguro / Cilindro de oxigênio comum / Estimulador / Estágio supervisionado | `magnetically safe area` / `standard oxygen cylinder` / `stimulator` / `supervised clinical training` (`clinical rotation`) | `s-rm` (`s-rm-08`) | **ACR-PPTS** (2026-11-29); **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Evacuação de emergência da Zona IV e triagem em estágio. |

#### 5.10.3 Termos novos de `s-rt` — Radioterapia (aprofundamento)

| Termo (pt-BR) | Termo (en-US) | Unidade(s) / Aula(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Dosimetrista / Enfermagem (em RT) | `medical dosimetrist` (`dosimetrist`) / `nursing` | `s-rt` (`s-rt-01`, `s-rt-05`, `s-rt-06`, `s-rt-08`) | **RadInfo** (2026-11-29); **AAPM** (2026-11-29) | Papéis da equipe multiprofissional em radioterapia (além de `radiation oncologist`, `medical physicist` e `radiation therapist`). |
| Tratamento fracionado / Fração / Cinco Rs (Reparo, Redistribuição, Repopulação, Reoxigenação, Radiossensibilidade) | `fractionated treatment` / `fraction` / `five Rs` (`Repair`, `Redistribution`, `Repopulation`, `Reoxygenation`, `Radiosensitivity`) | `s-rt` (`s-rt-01`, `s-rt-02`, `s-rt-06`, `s-rt-07`, `s-rt-08`) | **RadInfo** (2026-11-29); Boustani et al. (fonte da `s-rt`) | Base radiobiológica e organizacional das sessões de radioterapia. |
| Sala do acelerador (bunker) / Guia de onda / Alvo de metal pesado / Cabeçote (do acelerador / blindado) | `linear accelerator vault` (`vault` / `treatment room`) / `waveguide` / `heavy-metal target` / `treatment head` / `shielded head` | `s-rt` (`s-rt-02`, `s-rt-03`, `s-rt-07`) | **RadInfo** (2026-11-29); **Bushong** (12th ed.); **a confirmar pelo tecnólogo** | Confirmar preferência entre `vault` e `treatment room` para estudantes iniciantes. |
| Intertravamento da porta / Botão de emergência / Mesa de tratamento / Lasers de alinhamento | `door interlock` / `emergency stop button` / `treatment couch` / `alignment lasers` (`room lasers`) | `s-rt` (`s-rt-01`–`s-rt-08`) | **RadInfo** (2026-11-29); **NCRP** (2026-11-29); **a confirmar pelo tecnólogo** | Confirmar `emergency stop button` vs. `emergency off button` (`EMO`) e `treatment couch` vs. `treatment table`. |
| Alta taxa de dose (`HDR`) / Aparelho de pós-carregamento remoto / Irídio-192 / Implante temporário / Cartão do tratamento | `high-dose-rate` (`HDR`) / `remote afterloader` / `iridium-192` / `temporary implant` / `treatment card` | `s-rt` (`s-rt-03`) | **RadInfo** (2026-11-29); **a confirmar pelo tecnólogo** | Braquiterapia e identificação da sessão (confirmar `treatment card` vs. `appointment card`). |
| Máscara termoplástica / Molde / Tatuagem pequena / Marca de tinta / Foto da posição / Apoio sob os joelhos / Ficha do tratamento | `thermoplastic mask` / `mold` (`body mold`) / `small tattoo` / `ink mark` / `setup photo` / `knee support` / `treatment chart` | `s-rt` (`s-rt-01`, `s-rt-04`, `s-rt-05`, `s-rt-06`, `s-rt-07`, `s-rt-08`) | **RadInfo** (2026-11-29); **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Simulação, imobilização e reprodutibilidade diária (confirmar `knee support` vs. `knee bolster` / `knee sponge`). |
| Semente marcadora / Imagem do dia (de verificação) / Prender a respiração (em RT) | `fiducial marker` (`marker seed`) / `daily setup image` (`daily verification image`) / `breath-hold` | `s-rt` (`s-rt-05`, `s-rt-06`) | **RadInfo** (2026-11-29); **a confirmar pelo tecnólogo** | Verificação por imagem (`IGRT`) e controle de movimento respiratório. |
| Contorno (volumes) / Sistema computadorizado de planejamento / Dupla conferência / Doença microscópica / Incertezas de planejamento e entrega / Radioterapia conformada tridimensional | `contouring` / `computerized treatment plan` / `independent double-check` / `microscopic disease` / `planning and delivery uncertainties` / `3D conformal` | `s-rt` (`s-rt-06`, `s-rt-07`) | **RadInfo** (2026-11-29); **AAPM** (2026-11-29) | Planejamento dosimétrico, margens (`GTV`/`CTV`/`PTV`) e revisão independente. |
| Teste de segurança de toda fonte / Dose absorvida na água / Monitoração e integridade do cabeçote de fonte selada / Auditoria externa e independente / Evento significativo / Regulador | `source safety test` / `absorbed dose to water` / `sealed-source head monitoring` / `sealed-source head integrity` / `independent external audit` / `significant event` / `regulator` | `s-rt` (`s-rt-07`, `s-rt-08`) | **AAPM** (TG-51, 2026-11-29); IAEA SSG-46 (fonte da `s-rt`) | Garantia da qualidade, calibração de feixe e notificação de eventos em radioterapia. |

#### 5.10.4 Termos novos de `s-tc` — Tomografia computadorizada (aprofundamento)

| Termo (pt-BR) | Termo (en-US) | Unidade(s) / Aula(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Pé da mesa / Cabeceira da mesa / Vestimenta de proteção / Público / Série sem contraste / Janela de pulmão / Janela de osso | `foot of the table` / `head of the table` / `protective garment` / `member of the public` / `noncontrast series` / `lung window` / `bone window` | `s-tc` (`s-tc-01`, `s-tc-06`) | **Bontrager** (10th ed.); **NCRP** (2026-11-29); **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Convenção axial, classificação de proteção e janelamento em TC (`noncontrast` sem hífen). |
| Caminho do feixe / Endurecimento do feixe / Modo helicoidal / Percurso da mesa por volta / Largura do feixe / Espessura da seção | `beam path` / `beam hardening` / `helical mode` / `table travel per rotation` / `beam width` / `slice thickness` | `s-tc` (`s-tc-02`–`s-tc-08`) | **FDA-CT** (2026-11-29); **AAPM** (2026-11-29); **Bushong** (12th ed.); **a confirmar pelo tecnólogo** | Divergência `helical mode` (`s-tc-02`) vs. `helical scanning` (`m10-03`) registrada em `EUA-B7a-retorno.md`; confirmar `table travel` vs. `table feed`. |
| `CTDIw` / Artefato de interpolação / Saída do equipamento | `CTDIw` (*weighted CT dose index*) / `interpolation artifact` / `scanner output` | `s-tc` (`s-tc-03`) | **FDA-CT** (2026-11-29); **AAPM** (Report 96, 2026-11-29); **Bushong** (12th ed.) | Indicadores de saída da TC e efeito de pitch elevado. |
| Retroprojeção filtrada / Reconstrução por aprendizado profundo / Filtro de reconstrução / Kernel (`suave` / `duro`) / Campo de visão exibido | `filtered back projection` / `deep-learning reconstruction` / `reconstruction filter` / `kernel` (`smooth kernel` / `sharp kernel`) / `display field of view` | `s-tc` (`s-tc-04`, `s-tc-06`, `s-tc-08`) | **FDA-CT** (2026-11-29); **ACR-PPTS** (2026-11-29); **Bushong** (12th ed.); **a confirmar pelo tecnólogo** | Confirmar `smooth`/`sharp kernel` vs. `soft`/`bone` ou `soft`/`hard kernel`. |
| Doença renal / Condições da tireoide / Urticária / Coceira / Náusea / Inchaço na garganta / Erupção na pele / Reação tardia / Fases de contraste | `kidney disease` / `thyroid conditions` / `hives` / `itching` / `nausea` / `throat swelling` / `skin rash` / `delayed reaction` / `contrast phases` | `s-tc` (`s-tc-05`, `s-tc-06`, `s-tc-08`), `s-rm` (`s-rm-08`) | **RadInfo** (2026-11-29); **ACR-PPTS** (2026-11-29); **a confirmar pelo tecnólogo** | Triagem e sinais de reação a contraste iodado (confirmar `hives` vs. `urticaria`). |
| Efeito de taça / Efeito de volume parcial / Anéis (artefato) / Elemento de detector / Riscos / Faixas escuras / Arco elétrico no tubo / Justificativa conferível | `cupping artifact` / `partial volume effect` / `ring artifacts` / `detector element` / `streaks` / `dark bands` / `tube arcing` / `verifiable justification` | `s-tc` (`s-tc-07`, `s-tc-08`) | **Bushong** (12th ed.); **ACR-PPTS** (2026-11-29); **AAPM** (2026-11-29); **a confirmar pelo tecnólogo** | Artefatos específicos de TC e estrutura de relato verificável na revisão de séries. |

#### 5.10.5 Termos novos de `s-us` — Ultrassom para o tecnólogo

| Termo (pt-BR) | Termo (en-US) | Unidade(s) / Aula(s) | Fonte dos EUA (URL e data) | Observação |
| --- | --- | --- | --- | --- |
| Velocidade do som em tecido mole / Tempo de retorno (do eco) / Fronteira entre tecidos / Megahertz / Quilohertz / Gigahertz | `speed of sound in soft tissue` (`1540 m/s`) / `return time` (`echo return time`) / `boundary between tissues` (`tissue boundary`) / `megahertz` (`MHz`) / `kilohertz` (`kHz`) / `gigahertz` | `s-us` (`s-us-01`, `s-us-02`, `s-us-03`) | **NIST-SI** (2026-11-29); **FDA-US** (2026-11-29); NIBIB *Ultrasound*; **a confirmar pelo tecnólogo** | Confirmar grafia `1540 m/s` (padrão NIST 4 dígitos) vs. `1,540 m/s` (§ 2). |
| Cristal piezoelétrico / Cristal cerâmico piezoelétrico / Efeito piezoelétrico / Gel de ultrassom / Meio de acoplamento / Bolsas de ar | `piezoelectric crystal` / `piezoelectric ceramic crystal` / `piezoelectric effect` / `ultrasound gel` / `coupling medium` / `air pockets` | `s-us` (`s-us-01`, `s-us-02`, `s-us-03`, `s-us-05`, `s-us-06`) | **FDA-US** (2026-11-29); **RadInfo** (2026-11-29); NIBIB *Ultrasound* | Formação do pulso acústico e acoplamento pele–transdutor. |
| Profundidade / Penetração / Transdutor linear / curvilíneo / phased array | `depth` (`penetration depth`) / `penetration` / `linear transducer` / `curvilinear transducer` / `phased-array transducer` | `s-us` (`s-us-03`, `s-us-04`, `s-us-06`) | **RadInfo** (2026-11-29); ACEP SonoGuide; **a confirmar pelo tecnólogo** | Confirmar preferência `curvilinear` vs. `curved-array`. |
| Modo B / Modo M / Elastografia / Rigidez relativa do tecido / Imagem 3D | `B-mode` (`brightness mode`) / `M-mode` (`motion mode`) / `elastography` / `relative tissue stiffness` / `3D imaging` | `s-us` (`s-us-04`, `s-us-05`, `s-us-06`) | **FDA-US** (2026-11-29); **RadInfo** (2026-11-29); NIBIB *Ultrasound* | Modos de exibição acústica em ultrassom. |
| Refletor forte / Cálculos / Cisto cheio de líquido / Reforço posterior (forma curta) | `strong reflector` / `stones` / `fluid-filled cyst` / `posterior enhancement` | `s-us` (`s-us-05`) | **RadInfo** (2026-11-29); ACEP SonoGuide; **a confirmar pelo tecnólogo** | `stones` preferido a `calculi` para clareza didática; `posterior enhancement` como forma curta de `posterior acoustic enhancement` (§ 5.2). |
| Cavitação / Aquecimento tecidual / Bioefeitos / Potência de saída / Vídeo de lembrança / Uso não médico | `cavitation` / `tissue heating` / `bioeffects` / `output power` / `keepsake video` (`keepsake ultrasound`) / `nonmedical use` | `s-us` (`s-us-05`) | **FDA-US** (2026-11-29); AIUM ALARA | Segurança física e política contra ultrassom recreativo sem indicação clínica. |
| Varredura (de ultrassom) / Ultrassonografista / Conduta clínica / Habilitar (profissionalmente) | `scan` (`perform the scan`) / `sonographer or technologist` / `clinical management` / `credential` | `s-us` (`s-us-06`) | **FDA-US** (2026-11-29); **ASRT-PS** (2026-11-29); **a confirmar pelo tecnólogo** | Fronteira de papel entre estudante, `sonographer`/`technologist` e médico. |

### 5.11 Formas decididas pelo dono em `2026-12-17` (uniformização entre faixas)

Decididas pelo dono em `2026-12-17`, sem tecnólogo dos EUA: a coluna *Recommended Form* de [`divergencias-entre-faixas.md`](../../handoff/lancamento-eua/revisao/divergencias-entre-faixas.md) foi aplicada nas 40 unidades `en-US`. **Esta seção prevalece** sobre as linhas anteriores deste glossário que registram a mesma divergência como "a confirmar pelo tecnólogo" (entre elas as de `exam room`, `anatomic position`, `breathing cue` e `teaching clinic`).

| # | Termo-fonte (pt-BR) | Forma decidida (en-US) | Observação de uso |
| ---: | --- | --- | --- |
| — | Sala (de exame) | `imaging room` (`imaging-room scenario`) | Substitui `exam room` em aulas, interface e ficha de loja: o app não é preparo para prova. `exam` sozinho continua (`the exam`, `exam table`, `exam order`). |
| — | Preparo (do paciente para o exame), em título | `Patient Prep` | Título da `m09`: *Patient Prep, Contrast Media, and Extended Care*; também nos títulos de `m09-01` e `s-tc-05`. No corpo das aulas, `exam prep` (preparo do exame) continua. |
| 1 | Comando de respiração | `breathing instructions` | `breathing cue` só em fala casual com o paciente (`m08-05`, cena). |
| 2 | Espiras / enrolamento | `turns` / `primary and secondary windings` / `turns ratio` | `turns` são as voltas do fio; `windings` são as bobinas. |
| 3 | Radiação de freamento | `bremsstrahlung (braking radiation)` | Glosa na primeira menção (`m04-02`, `m19-05`). |
| 4 | Placa de imagem (CR) | `imaging plate (IP)` | `photostimulable phosphor plate` na primeira explicação técnica (`m05-01`). |
| 5 | Imagem residual / sinal residual | `ghost image` / `residual signal` | `ghost image` para o artefato visível; `residual signal` para a carga retida no detector. |
| 6 | Lista de trabalho | `Modality Worklist`, depois `worklist` | Forma longa na primeira explicação da unidade (`m05-05`, `m14-02`, `m22-04`). |
| 7 | Análise de rejeição | `reject analysis`; `reject log` para o registro | Título da `m23`: *Critical Image Reading and Reject Analysis*. |
| 8 | Acesso (venoso) | `IV access` / `IV line` / `IV tubing` / `IV site` | Conforme o contexto; `IV` sozinho continua como via de administração (`given IV`). |
| 9 | Tensão | `kVp` (ajuste em radiografia) / `kV` (TC e potencial elétrico em geral) | `tube voltage` continua como nome da grandeza. |
| 10 | Canto externo do olho | `outer canthus` | Glosa `(outer corner of the eye)` na primeira menção (`m08-04`). |
| 11 | Anatômico | `anatomical` | Em todas as unidades (`anatomical position`). |
| 12 | Dobra (artefato de RM) | `wraparound` | Glosa `(aliasing)` na primeira menção de cada unidade. |
| 13 | Bobina de recepção | `receiver coil` | |
| 14 | Almofadas isolantes | `dry, nonconductive pads` | |
| 15 | Vazio de sinal / perda de sinal | `signal void` / `signal loss` | `signal void` para a área escura junto a metal; `signal loss` para a queda de sinal em geral (decaimento T2). |
| 16 | Bloco acolchoado (DXA) | `padded positioning block`, depois `padded block` | |
| 17 | Aquisição / modo helicoidal | `helical scanning` / `helical mode` | Processo e modo de operação; sem mudança no texto. |
| 18 | Serviço-escola | `clinical training site`; `teaching lab` / `simulation lab` para o laboratório | `teaching clinic` saiu. |
| 19 | Acompanhante | `companion`; `family member` quando o parentesco é dito | |
| 20 | Apoios de posicionamento | `positioning aids`; `foam support` para o dispositivo | |
| 21 | Enfermaria | `inpatient unit` | Depois da primeira menção, `the unit` / `unit staff`. |
| 22 | Cadastro / prontuário | `medical record`; `patient chart` em fala informal | |
| 23 | Manequim | `manikin` | `phantom` continua para o objeto de teste radiográfico. |
