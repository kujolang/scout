# Scout repository hardening

Scout discovers repository structure and emits deterministic scan evidence and agent context. The selected branch was `main` at `4f86dc04bba777d9fabc3c2246cf363365c20d3d`. Verified code commit is `46157b3005d08d969019c8b7fcc8643ad2a91086`. Kujo is the only runtime dependency.

| ID | Priority | Area | Finding | Status |
| --- | --- | --- | --- | --- |
| SC-01 | P1 | Runtime compatibility | With multiple findings, the merge sort reused a floating-point value from `min` as an array index. Kujo 1.5.0 accepted the assignment. Kujo 1.10.0 rejected it, aborting an otherwise supported scan. | Fixed |

Both bounded merge indices are converted to integers before indexing. The existing deterministic fixture already exercises uneven input, ties and ordering. Its JSON output is byte-identical between the two runtimes after the fix. Focused review traced repository traversal, report collection, ordering, and the generated Markdown and JSON boundaries. Public limits, options, schemas, report order, output size, and dependency surface are unchanged. No model calls or new process execution are involved. No performance speedup is claimed.

| Command | Before | After |
| --- | --- | --- |
| `bash tests/scripts/test_arc007_deterministic_order.sh` | Passed with Kujo 1.5.0. Failed with Kujo 1.10.0 on invalid array index type. | Passed on both. |
| `bash tests/scripts/run_all_scout_tests.sh` | Current runtime stopped at ARC-007 in the preceding baseline. | All 37 scripts passed on each of Kujo 1.5.0 and 1.10.0. |
| `kujo run tests/fixtures/performance/sort_order.kujo` | Failed with Kujo 1.10.0. | Output matched Kujo 1.5.0 byte for byte. |
| `git diff --check` | Clean checkout | Passed. |

No cross-repository changes were required. The Kujo 1.5.0 archive was checked against its published SHA-256 sidecar. Windows was outside local verification.
