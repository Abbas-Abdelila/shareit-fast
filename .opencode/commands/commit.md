---
description: Create high-quality atomic commit suggestions
agent: plan
---

Create a concise commit plan for the current working tree. Do not stage, commit, amend, or push.

Inspect the git state and relevant diffs before deciding.

Use good commit judgment:
- Prefer atomic commits: one logical reason per commit.
- Prefer reviewable commits: the message and diff should explain why the change exists.
- Prefer revertable commits: reverting one commit should not remove unrelated work.
- Prefer build-aware commits: avoid groups that knowingly leave the project broken.
- Prefer specific imperative messages.
- Follow existing repository commit style when available.

Use this shape unless the repository clearly uses another convention:

`type(scope): short imperative summary`

Keep the type vocabulary small:
`feat`, `fix`, `chore`, `docs`, `style`, `test`, `refactor`

Group by reason, not by when files changed. If a commit would mean "do X and also Y", consider splitting it unless the pieces are tightly coupled.

Return:
- recommended commit groups in order
- exact commit message for each group
- files in each group
- brief reason for the grouping
- any uncertainty or risk
