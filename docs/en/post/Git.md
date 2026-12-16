---
date: '2024-12-20T09:46:38+08:00'
id: TYHGCR
---

# Git

I won't go over the basic installation of [Git](https://git-scm.com) here; instead, I'll jot down some other Git-related knowledge.

## Signing with GPG

After the basic installation, there's actually something fun we can do - in my case, I got interested when I noticed the orange `Unverified` badge in the Git commit history - and that's signing our commits with GPG, which turns the badge into a green `Verified`.

I actually started using GPG signatures in Git earlier, and only got into [SSH](./SSH) later. In theory they can share the same GPG key pair, so I'll probably unify them into one key at some point.

I'll skip the configuration steps; please search for them yourself.

## Use Concise, Clear Titles and Conventional Commit Types

- Each commit message should start with a short verb (usually in the past tense) describing the main change in the commit
- Keep the title concise and clear, preferably within 50 characters
- Don't put a period `.` at the end of the title

Examples:

- `feat`: New features
- `fix`: Bug fixes
- `docs`: Documentation updates
- `style`: Code formatting
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Miscellaneous

- `fix: Fix Login Button Alignment`
- `feat: Add User Model`

```text
refactor: Extract Authentication Logic into Middleware

This makes the authentication logic reusable across multiple routes
and reduces duplication of code.
```

The main rules for title capitalization are as follows:

- Capitalize the first and last words: the first and last words of the title must be capitalized, regardless of part of speech
- Capitalize content words: nouns, pronouns, verbs, adjectives, adverbs, etc. are all capitalized
- Lowercase function words: articles (a, an, the), conjunctions (and, or, but), prepositions (in, on, at, etc.) and so on are usually lowercase, unless they are the first or last word of the title

## Make Small, Frequent Commits

Avoid writing lots of features in one go. Focus on one thing, and have each commit solve one problem or complete one feature. This helps with code review, rollbacks, and later maintenance.

## Avoid WIP Commits

If a commit is incomplete, avoid pushing it to the main branch. You can use `git commit --amend` to modify the last commit. Its usage and caveats are as follows:

1. Modify the commit message

   ```Bash
   git commit --amend
   ```

2. Add a file you forgot to commit

   ```Bash
   git add <missing_file>
   git commit --amend
   ```

3. Remove a file committed by mistake

   ```Bash
   git rm --cached <wrong_file>
   git commit --amend
   ```

> [!WARNING] This affects the commit history
>
> Using `--amend` changes the commit's hash. If the commit has already been pushed to the remote repository, you'll need to force push after amending it
>
> This may affect other collaborators' work, so use it with caution
