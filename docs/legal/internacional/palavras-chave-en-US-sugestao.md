# Sugestão de palavras-chave (`Keywords`) para a ficha em inglês (`en-US`) — `INT-B2`

> **Apenas sugestão:** este arquivo **não altera** [`docs/store/textos-loja-en-US.md`](../../store/textos-loja-en-US.md) nem a ficha publicada no App Store Connect. A decisão e a aplicação na loja ficam com o dono (e com a faixa C / controlador quando a ficha for atualizada).

---

## 1. Base atual na ficha `en-US` (`docs/store/textos-loja-en-US.md`)

| Campo | Texto atual | Comprimento | Palavras já indexadas pela Apple |
| --- | --- | :---: | --- |
| **Nome (`≤ 30`)** | `RadTech Daily` | `13 / 30` | `radtech`, `rad`, `tech`, `daily` |
| **Subtítulo (`≤ 30`)** | `Radiography Study & Review` | `26 / 30` | `radiography`, `study`, `review` |
| **Keywords atual (`≤ 100`)** | `radiology,x-ray,positioning,anatomy,ct,mri,fluoroscopy,practice,ultrasound,alara,dosimetry,quiz` | `95 / 100` | `radiology`, `x-ray`, `positioning`, `anatomy`, `ct`, `mri`, `fluoroscopy`, `practice`, `ultrasound`, `alara`, `dosimetry`, `quiz` |

**Problema fora dos EUA (identificado em `INT-C1`):** no Reino Unido, Austrália, Irlanda, África do Sul, Índia e Nigéria a profissão é buscada como **`radiographer`** (ou `diagnostic radiographer`), e na Nova Zelândia, Canadá e Austrália o curso/área aparece como **`medical imaging`**. Nenhum desses termos consta hoje no Nome, Subtítulo ou Keywords.

---

## 2. Regras aplicadas

1. **Limite Apple:** máximo de **100 caracteres**, separados por vírgula e **sem espaço após a vírgula** ([Apple — *Search on the App Store*](https://developer.apple.com/app-store/search/), orientação de indexação por palavras separadas por vírgula).
2. **Por que `medical,imaging` em vez de `medical imaging`:** ambos consomem exatamente `15` caracteres, mas separar por vírgula faz a Apple combinar `medical` + `imaging` para a busca `"medical imaging"` **e** combinar `imaging` com outros termos já indexados (`radiography`, `positioning`, `anatomy`, `study`, `review`, `quiz`, `radiology`) e `medical` com `radiology` / `radiography`.
3. **Zero sobreposição** com o Nome (`RadTech Daily`) e o Subtítulo (`Radiography Study & Review`).
4. **Zero marcas de terceiros ou termos proibidos** (Decisão D1: sem `ARRT`, `ASRT`, `ACR`, `RSNA`, `CAMRT`, `HCPC`, `CORU`, `HPCSA`, `RRBN`, `RTLE`, `exam prep`, `free trial`, etc.).

---

## 3. Opções sugeridas

### Opção A — Recomendada (menor mudança sobre a ficha atual dos EUA · **`93 / 100` caracteres**)

```text
radiographer,medical,imaging,radiology,x-ray,positioning,anatomy,ct,mri,ultrasound,alara,quiz
```

- **Entram (3 tokens, +29 chars com vírgulas):** `radiographer`, `medical`, `imaging`.
- **Saem (3 tokens, -31 chars com vírgulas):** `fluoroscopy` (especialidade nichada de 11 caracteres), `dosimetry` (9 caracteres; `alara` permanece cobrindo proteção radiológica) e `practice` (8 caracteres; `study`, `review` no subtítulo e `quiz` nas keywords já cobrem intenção de treino).
- **Mantidos intactos:** `radiology`, `x-ray`, `positioning`, `anatomy`, `ct`, `mri`, `ultrasound`, `alara`, `quiz` (preserva todas as modalidades centrais e a cobertura atual nos EUA).
- **Buscas internacionais cobertas pela combinação Nome + Subtítulo + Keywords:** `"radiographer"`, `"radiographer study"`, `"radiographer review"`, `"radiographer quiz"`, `"radiographer positioning"`, `"medical imaging"`, `"medical imaging study"`, `"radiography quiz"`, `"x-ray positioning"`, `"x-ray anatomy"`, `"radtech"`.

### Opção B — Alternativa com foco extra em Reino Unido, Austrália e Irlanda (`INT-C1` · **`96 / 100` caracteres**)

```text
radiographer,medical,imaging,diagnostic,radiology,x-ray,positioning,anatomy,ct,mri,revision,quiz
```

- **Entram (5 tokens):** `radiographer`, `medical`, `imaging`, `diagnostic` (para `"diagnostic radiographer"` / `"diagnostic radiography"` / `"diagnostic imaging"`), `revision` (termo padrão de estudo em UK/IE/AU/NZ: `"radiographer revision"`, `"radiography revision"`).
- **Saem (5 tokens):** `fluoroscopy`, `practice`, `ultrasound`, `alara`, `dosimetry`.
- **Troca envolvida:** ganha aderência forte às buscas do Reino Unido, Irlanda e Austrália apontadas pela `INT-C1`, ao custo de retirar `ultrasound` e `alara` das palavras-chave indexadas.

---

## 4. Verificação automática (executada em `2026-12-21`)

Comando que remede comprimento, espaços, duplicatas, sobreposição com Nome+Subtítulo e lista de termos proibidos (mesma lógica de `docs/store/textos-loja-en-US.md` § 6):

```bash
python3 - <<'PY'
import re

name = "RadTech Daily"
subtitle = "Radiography Study & Review"
candidates = [
    ("Atual", "radiology,x-ray,positioning,anatomy,ct,mri,fluoroscopy,practice,ultrasound,alara,dosimetry,quiz"),
    ("Opcao A", "radiographer,medical,imaging,radiology,x-ray,positioning,anatomy,ct,mri,ultrasound,alara,quiz"),
    ("Opcao B", "radiographer,medical,imaging,diagnostic,radiology,x-ray,positioning,anatomy,ct,mri,revision,quiz"),
]

name_sub_raw = name + " " + subtitle
name_sub_words = set(re.findall(r"[a-z0-9]+", name_sub_raw.lower()))
name_sub_parts = set(re.findall(r"[A-Z][a-z]+|[a-z0-9]+", name_sub_raw))
name_sub_words |= {p.lower() for p in name_sub_parts}

forbidden = [
    "arrt", "asrt", "acr", "rsna", "camrt", "hcpc", "coru", "hpcsa", "rrbn", "rtle",
    "free trial", "exam prep", "prepare for the exam", "pass your", "board-certified",
    "approved by", "certified by", "lux", "doctor",
]

for label, val in candidates:
    tokens = [k.strip().lower() for k in val.split(",")]
    overlap = [k for k in tokens if k in name_sub_words]
    dups = [k for k in set(tokens) if tokens.count(k) > 1]
    hits = [f for f in forbidden if re.search(r"\b" + re.escape(f) + r"\b", val.lower())]
    assert len(val) <= 100 and " " not in val and not overlap and not dups and not hits
    print(f"[OK] {label:8s}: {len(val):3d}/100 | radiographer={'radiographer' in tokens} | medical+imaging={'medical' in tokens and 'imaging' in tokens}")
PY
```

Resultado medido em `2026-12-21`:

- `[OK] Atual   :  95/100 | radiographer=False | medical+imaging=False`
- `[OK] Opcao A :  93/100 | radiographer=True | medical+imaging=True`
- `[OK] Opcao B :  96/100 | radiographer=True | medical+imaging=True`
