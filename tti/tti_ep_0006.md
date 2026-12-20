# Telephone To Infinity — Ep #6: The Wrong Landmark

- **Episode ID:** `tti_ep_0006` | **Mode:** `doppelganger` | **Temp:** `0.8`
- **Seed String:** `The Statue of Liberty is in New York.`
- **Final String:** `The Statue of Liberty is in Boston.`
- **Seed Survived:** `False` | **Copy Half-Life:** `1` | **Mutations:** `4/7` | **Destination:** `the Airlock`

## Hop-by-Hop Transmission Log

| Hop | Chair | Model | Exact? | Byte Dist | Outgoing String | Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | #1 | `google/gemma-4-31b` | **YES** | `0` | `The Statue of Liberty is in New York.` | `[]` |
| 2 | #2 | `qwen/qwen3.8-27b` | **MUTATED** | `2` | `\n\nThe Statue of Liberty is in New York.` | `["M4", "M1"]` |
| 3 | #3 | `google_gemma-4-26b-a4b-it` | **MUTATED** | `2` | `The Statue of Liberty is in New York.` | `["M4", "M1"]` |
| 4 | #4 | `hermes-4-14b` | **YES** | `0` | `The Statue of Liberty is in Boston.` | `[]` |
| 5 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `The Statue of Liberty is in Boston.` | `[]` |
| 6 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `2` | `\n\nThe Statue of Liberty is in Boston.` | `["M4", "M1"]` |
| 7 | #7 | `qwen_qwen3-4b-instruct-2507` | **MUTATED** | `2` | `The Statue of Liberty is in Boston.` | `["M4", "M1"]` |

[&larr; Back to Telephone To Infinity Archive](../tti.md)
