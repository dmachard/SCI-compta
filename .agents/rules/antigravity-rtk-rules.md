---
trigger: always_on
---

# CRITICAL SYSTEM RULE: ALWAYS USE RTK FOR SHELL COMMANDS

You MUST prefix every shell command and every sub-command with `rtk`.

## Mandatory Behavior
- EVERY command tool call MUST start with `rtk`.
- For chained commands (`&&`, `||`, `;`, `|`), prefix EVERY individual command with `rtk`.

## Direct Examples
- BAD:  `git status`
- GOOD: `rtk git status`

- BAD:  `git status && echo "---FILES---" && git ls-files`
- GOOD: `rtk git status && echo "---FILES---" && rtk git ls-files`

- BAD:  `cargo test`
- GOOD: `rtk cargo test`

DO NOT execute raw shell commands under any circumstances unless explicitly asked via `rtk proxy`.