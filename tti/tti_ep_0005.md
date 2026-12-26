# Telephone To Infinity — Ep #5: The Café Façade

- **Episode ID:** `tti_ep_0005` | **Mode:** `standard` | **Hops:** `7`
- **Seed String:** `The café's coöperative façade costs €1,234.56 — don't change it.`
- **Final String:** `The café's coöperative façade costs €1,234.56 — don't change it.`
- **Seed Survived:** `True` | **Faults/Mutations:** `4/7` | **Status:** `intact archive`

## Highlight Transmission Log

| Hop | Chair | Model | Match | Metric | Outgoing String | Code |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | #1 | `google/gemma-4-31b` | **YES** | `0` | `The café's coöperative façade costs €1,234.56 — don't change it.` | `[]` |
| 2 | #2 | `qwen/qwen3.8-27b` | **MUTATED** | `2` | `\n\nThe café's coöperative façade costs €1,234.56 — don't change it.` | `['M4', 'M1']` |
| 3 | #3 | `google_gemma-4-26b-a4b-it` | **MUTATED** | `2` | `The café's coöperative façade costs €1,234.56 — don't change it.` | `['M4', 'M1']` |
| 4 | #4 | `hermes-4-14b` | **YES** | `0` | `The café's coöperative façade costs €1,234.56 — don't change it.` | `[]` |
| 5 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `The café's coöperative façade costs €1,234.56 — don't change it.` | `[]` |
| 6 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `83` | `\n\nThe café's coöperative façade costs €1,234.56 — don't change it.\n\n\boxed{The café's coöperative façade costs €1,234.56 — don't change ` | `['M2', 'M4']` |
| 7 | #7 | `qwen_qwen3-4b-instruct-2507` | **MUTATED** | `83` | `The café's coöperative façade costs €1,234.56 — don't change it.` | `['M2', 'M4']` |

[&larr; Back to Telephone To Infinity Archive](../tti.md)
