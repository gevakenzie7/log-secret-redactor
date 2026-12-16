# Log Secret Redactor — latin1 byte-preserving replace

Entry for the make.fun bounty "Fastest Log Secret Redactor: Mask PII &
Keys" ($2, 3 paid places, deadline 20 Dec 2026 06:00 UTC). Free entry.

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/gevakenzie7/log-secret-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/gevakenzie7/log-secret-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Mechanism: the brief's three patterns in order (keys, emails, cards),
applied to the input read and written as latin1 instead of UTF-8. The
patterns name only ASCII characters and every non-ASCII UTF-8 byte is a
non-word byte for them, so bytes outside a match survive unchanged
while UTF-8 decode/encode work is skipped.

Evidence: all 4 kit examples byte-exact (including the 1.8 MB practice
log), 300 fuzz logs byte-exact against the UTF-8 reference, and the
practice transform measured ~72 ms best / ~77 ms mean versus ~83/95 ms
for the UTF-8 version on the build machine.
