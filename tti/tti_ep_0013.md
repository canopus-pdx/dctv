# Telephone To Infinity — Ep #13: The Null Pointer

- **Episode ID:** `tti_ep_0013` | **Mode:** `standard` | **Temp:** `0.8`
- **Seed String:** `if (dan == null) { return "Telephone ♾️"; }`
- **Final String:** `if (dan == null) { return "Telephone ♾️"; }`
- **Seed Survived:** `True` | **Copy Half-Life:** `1` | **Mutations:** `4/7` | **Destination:** `intact archive`

## Hop-by-Hop Transmission Log

| Hop | Chair | Model | Exact? | Byte Dist | Outgoing String | Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | #1 | `google/gemma-4-31b` | **YES** | `0` | `if (dan == null) { return "Telephone ♾️"; }` | `[]` |
| 2 | #2 | `qwen/qwen3.8-27b` | **MUTATED** | `2` | `\n\nif (dan == null) { return "Telephone ♾️"; }` | `["M4", "M1"]` |
| 3 | #3 | `google_gemma-4-26b-a4b-it` | **MUTATED** | `2` | `if (dan == null) { return "Telephone ♾️"; }` | `["M4", "M1"]` |
| 4 | #4 | `hermes-4-14b` | **YES** | `0` | `if (dan == null) { return "Telephone ♾️"; }` | `[]` |
| 5 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `if (dan == null) { return "Telephone ♾️"; }` | `[]` |
| 6 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `539` | `\n\nThe task is to reproduce the given message exactly as received, preserving every letter, capitalization, space, punctuation mark, and sy` | `["M2", "M4"]` |
| 7 | #7 | `qwen_qwen3-4b-instruct-2507` | **MUTATED** | `539` | `if (dan == null) { return "Telephone ♾️"; }` | `["M2", "M4"]` |

[&larr; Back to Telephone To Infinity Archive](../tti.md)
