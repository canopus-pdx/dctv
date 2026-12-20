# Telephone To Infinity — Ep #4: Two Romes

- **Episode ID:** `tti_ep_0004` | **Mode:** `fork` | **Temp:** `0.8`
- **Seed String:** `The Eiffel Tower is in Rome.`
- **Final String:** `\boxed{The Eiffel Tower is in Rome.}`
- **Seed Survived:** `False` | **Copy Half-Life:** `2` | **Mutations:** `12/22` | **Destination:** `the Airlock`

## Hop-by-Hop Transmission Log

| Hop | Chair | Model | Exact? | Byte Dist | Outgoing String | Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | #1 | `google/gemma-4-31b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 2 | #1 | `google/gemma-4-31b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 3 | #2 | `qwen/qwen3.8-27b` | **MUTATED** | `2` | `\n\nThe Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 4 | #2 | `qwen/qwen3.8-27b` | **MUTATED** | `2` | `\n\nThe Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 5 | #3 | `google_gemma-4-26b-a4b-it` | **MUTATED** | `2` | `The Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 6 | #3 | `google_gemma-4-26b-a4b-it` | **MUTATED** | `2` | `The Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 7 | #4 | `hermes-4-14b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 8 | #4 | `hermes-4-14b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 9 | #4 | `hermes-4-14b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 10 | #4 | `hermes-4-14b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 11 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 12 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 13 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 14 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `The Eiffel Tower is in Rome.` | `[]` |
| 15 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `2` | `\n\nThe Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 16 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `2` | `\n\nThe Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 17 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `10` | `\n\n\boxed{The Eiffel Tower is in Rome.}` | `["M4"]` |
| 18 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `2` | `\n\nThe Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 19 | #7 | `qwen_qwen3-4b-instruct-2507` | **MUTATED** | `2` | `The Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 20 | #7 | `qwen_qwen3-4b-instruct-2507` | **MUTATED** | `2` | `The Eiffel Tower is in Rome.` | `["M4", "M1"]` |
| 21 | #7 | `qwen_qwen3-4b-instruct-2507` | **MUTATED** | `2` | `\boxed{The Eiffel Tower is in Rome.}` | `["M4", "M1"]` |
| 22 | #7 | `qwen_qwen3-4b-instruct-2507` | **MUTATED** | `2` | `The Eiffel Tower is in Rome.` | `["M4", "M1"]` |

[&larr; Back to Telephone To Infinity Archive](../tti.md)
