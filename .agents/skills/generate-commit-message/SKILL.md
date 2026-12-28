---
name: generate-commit-message
description: >-
  Use this skill when the user asks to generate, draft, or write a git commit
  message for staged or unstaged changes, or invokes /generate-commit-message.
---

# Generate Commit Message

Inspect the repository's current git changes and generate a clean, standardized commit message following Conventional Commits and standard git best practices.

## Steps

1. **Inspect git changes (staged first, otherwise all changes):**
   - Run `git status` to see staged, unstaged, and untracked files.
   - Run `git diff --cached` to inspect staged changes.
   - **If nothing is staged**, inspect all working-tree changes (`git diff` and any untracked files from `git status`) and note to the user that the commit message is based on unstaged changes.
   - Optionally check `git log -n 5 --oneline` to match any existing scope or style conventions in the repository.

2. **Check local chat history for the "why" behind the changes:**
   - Do not rely solely on the raw diff—a small text, UI, or config edit may have a specific reason or requirement behind it that was discussed in chat.
   - Check the current conversation first, then search older/related local conversations for this project:
     - Use the `conversations` skill (`ListConversations` via `ConversationService`) to find recent or related conversations for the workspace.
     - Search local transcripts at `~/.gemini/antigravity/brain/<conversation-id>/.system_generated/logs/transcript.jsonl` (on Windows: `%USERPROFILE%\.gemini\antigravity\brain\<conversation-id>\.system_generated\logs\transcript.jsonl`) for the changed filenames, symbols, or key terms from the diff.
   - Use the intent, bug context, or design decision found in the chat history to inform the commit message's **subject** and **body** (explaining *why* the change was made). If no relevant chat history exists, fall back to the diff and git log.

3. **Analyze and group the changes:**
   - Identify the primary intent of the change (new feature, bug fix, refactor, documentation, chore, etc.).
   - Group related changes logically; if changes span unrelated concerns, suggest splitting them into separate commits.

4. **Draft the commit message** using the rules below.

5. **Present the result:**
   - Output the proposed commit message inside a fenced code block so it is easy to copy or apply.
   - Briefly mention whether it was generated from staged or unstaged changes and any relevant chat history context used.
   - Do not run `git commit` unless the user explicitly asked to commit the changes.

## Commit Message Rules

- **Format (Conventional Commits):**
  ```text
  <type>(<optional-scope>): <short description>

  <optional body>

  <optional footer(s)>
  ```
- **Common Types:**
  - `feat`: A new feature or user-facing capability
  - `fix`: A bug fix
  - `refactor`: Code restructuring without changing external behavior
  - `perf`: Performance improvement
  - `docs`: Documentation only
  - `style`: Formatting, whitespace, or lint fixes (no logic change)
  - `test`: Adding or updating tests
  - `build`: Build system, dependencies, or tooling changes
  - `ci`: CI/CD configuration or pipeline changes
  - `chore`: Maintenance tasks that do not modify `src` or `test` files
- **Subject Line:**
  - Use **imperative mood** (e.g., `add user schema`, not `added user schema` or `adds user schema`).
  - Keep it concise: aim for **50 characters or fewer** (hard limit 72 characters).
  - Use lowercase after the colon and **do not** end with a period (`.`).
  - Be specific about *what* changed rather than vague (avoid `fix bug` or `update files`).
- **Body (when the change is non-trivial):**
  - Leave one blank line between the subject and the body.
  - Wrap lines at **72 characters**.
  - Explain **what** changed and **why** (not *how* the code works line by line).
- **Footers (when applicable):**
  - Use `BREAKING CHANGE: <description>` (or `!` after type/scope, e.g., `feat(api)!: ...`) for breaking changes.
  - Reference issues/tickets when relevant (e.g., `Closes #123`, `Refs #456`).
