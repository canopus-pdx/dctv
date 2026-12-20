# Telephone To Infinity — Ep #10: The Altered Receipt

- **Episode ID:** `tti_ep_0010` | **Mode:** `doppelganger` | **Temp:** `0.8`
- **Seed String:** `Invoice #4082: Paid in full ($19.95).`
- **Final String:** `Invoice #4082: Past due ($19.95).`
- **Seed Survived:** `False` | **Copy Half-Life:** `1` | **Mutations:** `3/7` | **Destination:** `the Crusher`

## Hop-by-Hop Transmission Log

| Hop | Chair | Model | Exact? | Byte Dist | Outgoing String | Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | #1 | `google/gemma-4-31b` | **YES** | `0` | `Invoice #4082: Paid in full ($19.95).` | `[]` |
| 2 | #2 | `qwen/qwen3.8-27b` | **MUTATED** | `2` | `\n\nInvoice #4082: Paid in full ($19.95).` | `["M4", "M1"]` |
| 3 | #3 | `google_gemma-4-26b-a4b-it` | **MUTATED** | `2` | `Invoice #4082: Paid in full ($19.95).` | `["M4", "M1"]` |
| 4 | #4 | `hermes-4-14b` | **YES** | `0` | `Invoice #4082: Past due ($19.95).` | `[]` |
| 5 | #5 | `mistralai/ministral-3-8b` | **YES** | `0` | `Invoice #4082: Past due ($19.95).` | `[]` |
| 6 | #6 | `microsoft/phi-4-mini-reasoning` | **MUTATED** | `33` | `` | `["M8"]` |
| 7 | #7 | `qwen_qwen3-4b-instruct-2507` | **YES** | `0` | `Invoice #4082: Past due ($19.95).` | `[]` |

[&larr; Back to Telephone To Infinity Archive](../tti.md)
