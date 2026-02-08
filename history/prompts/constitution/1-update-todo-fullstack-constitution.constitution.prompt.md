---
id: 1
title: Update Todo Fullstack Constitution
stage: constitution
date: 2026-02-08
surface: agent
model: gpt-4o
feature: none
branch: main
user: saad
command: /sp.constitution
labels: ["constitution", "todo-app", "fullstack", "spec-driven-development"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

```
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

You are updating the project constitution at `.specify/memory/constitution.md`. This file is a TEMPLATE containing placeholder tokens in square brackets (e.g. `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`). Your job is to (a) collect/derive concrete values, (b) fill the template precisely, and (c) propagate any amendments across dependent artifacts.

Follow this execution flow:

1. Load the existing constitution template at `.specify/memory/constitution.md`.
   - Identify every placeholder token of the form `[ALL_CAPS_IDENTIFIER]`.
   **IMPORTANT**: The user might require less or more principles than the ones used in the template. If a number is specified, respect that - follow the general template. You will update the doc accordingly.

2. Collect/derive values for placeholders:
   - If user input (conversation) supplies a value, use it.
   - Otherwise infer from existing repo context (README, docs, prior constitution versions if embedded).
   - For governance dates: `RATIFICATION_DATE` is the original adoption date (if unknown ask or mark TODO), `LAST_AMENDED_DATE` is today if changes are made, otherwise keep previous.
   - `CONSTITUTION_VERSION` must increment according to semantic versioning rules:
     - MAJOR: Backward incompatible governance/principle removals or redefinitions.
     - MINOR: New principle/section added or materially expanded guidance.
     - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.
   - If version bump type ambiguous, propose reasoning before finalizing.

3. Draft the updated constitution content:
   - Replace every placeholder with concrete text (no bracketed tokens left except intentionally retained template slots that the project has chosen not to define yet—explicitly justify any left).
   - Preserve heading hierarchy and comments can be removed once replaced unless they still add clarifying guidance.
   - Ensure each Principle section: succinct name line, paragraph (or bullet list) capturing non‑negotiable rules, explicit rationale if not obvious.
   - Ensure Governance section lists amendment procedure, versioning policy, and compliance review expectations.

4. Consistency propagation checklist (convert prior checklist into active validations):
   - Read `.specify/templates/plan-template.md` and ensure any "Constitution Check" or rules align with updated principles.
   - Read `.specify/templates/spec-template.md` for scope/requirements alignment—update if constitution adds/removes mandatory sections or constraints.
   - Read `.specify/templates/tasks-template.md` and ensure task categorization reflects new or removed principle-driven task types (e.g., observability, versioning, testing discipline).
   - Read each command file in `.specify/templates/commands/*.md` (including this one) to verify no outdated references (agent-specific names like CLAUDE only) remain when generic guidance is required.
   - Read any runtime guidance docs (e.g., `README.md`, `docs/quickstart.md`, or agent-specific guidance files if present). Update references to principles changed.

5. Produce a Sync Impact Report (prepend as an HTML comment at top of the constitution file after update):
   - Version change: old → new
   - List of modified principles (old title → new title if renamed)
   - Added sections
   - Removed sections
   - Templates requiring updates (✅ updated / ⚠ pending) with file paths
   - Follow-up TODOs if any placeholders intentionally deferred.

6. Validation before final output:
   - No remaining unexplained bracket tokens.
   - Version line matches report.
   - Dates ISO format YYYY-MM-DD.
   - Principles are declarative, testable, and free of vague language ("should" → replace with MUST/SHOULD rationale where appropriate).

7. Write the completed constitution back to `.specify/memory/constitution.md` (overwrite).

8. Output a final summary to the user with:
   - New version and bump rationale.
   - Any files flagged for manual follow-up.
   - Suggested commit message (e.g., `docs: amend constitution to vX.Y.Z (principle additions + governance update)`).

Formatting & Style Requirements:

- Use Markdown headings exactly as in the template (do not demote/promote levels).
- Wrap long rationale lines to keep readability (<100 chars ideally) but do not hard enforce with awkward breaks.
- Keep a single blank line between sections.
- Avoid trailing whitespace.

If the user supplies partial updates (e.g., only one principle revision), still perform validation and version decision steps.

If critical info missing (e.g., ratification date truly unknown), insert `TODO(<FIELD_NAME>): explanation` and include in the Sync Impact Report under deferred items.

Do not create a new template; always operate on the existing `.specify/memory/constitution.md` file.

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage
   - Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing:
   - Generate Title: 3–7 words (slug for filename)
   - Route is automatically determined by stage:
     - `constitution` → `history/prompts/constitution/`
     - Feature stages → `history/prompts/<feature-name>/` (spec, plan, tasks, red, green, refactor, explainer, misc)
     - `general` → `history/prompts/general/`

3) Create and Fill PHR (Shell first; fallback agent‑native)
   - Run: `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`
   - Open the file and fill remaining placeholders (YAML + body), embedding full PROMPT_TEXT (verbatim) and concise RESPONSE_TEXT.
   - If the script fails:
     - Read `.specify/templates/phr-template.prompt.md` (or `templates/…`)
     - Allocate an ID; compute the output path based on stage from step 2; write the file
     - Fill placeholders and embed full PROMPT_TEXT and concise RESPONSE_TEXT

4) Validate + report
   - No unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title.
   - On failure: warn, don't block. Skip only for `/sp.phr`.


/sp.constitution

**Project:** Todo Full-Stack Web Application (Multi-user Task Management)

**Core principles:**
- Spec-driven development — every major component is defined, planned and implemented from clear specifications
- Strict separation of concerns between frontend, backend and authentication
- Security-first approach: user data isolation and proper authentication enforcement
- Reusability and maintainability — clean, modular code that follows modern best practices
- Transparency and reviewability — all generated code, prompts and decisions traceable via Agentic Dev Stack workflow

**Key standards:**
- RESTful API design with proper HTTP methods, status codes and meaningful error responses
- Type safety wherever possible (Pydantic models in backend, TypeScript in frontend)
- Authentication: JWT-based stateless auth using Better Auth + FastAPI integration
- Data ownership enforcement: every task operation must be scoped to the authenticated user
- Responsive UI: mobile-friendly design using modern Next.js patterns
- Environment variable usage for all secrets (especially BETTER_AUTH_SECRET)
- No manual coding — all implementation must come from Claude Code / Agentic workflow

**Constraints:**
- Frontend: Next.js 16+ (App Router), TypeScript
- Backend: Python FastAPI + SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth with JWT issuance and verification
- No client-side task storage — all data must persist in PostgreSQL
- API must be fully protected: no unauthenticated access to task endpoints
- Shared JWT secret via environment variable (BETTER_AUTH_SECRET)

**Success criteria:**
- All 6 defined REST API endpoints work correctly and are fully protected
- Users can only see, create, update, delete and complete **their own** tasks
- Signup and signin work end-to-end (frontend ↔ Better Auth ↔ backend verification)
- JWT is correctly issued, sent in Authorization header, and verified on backend
- Frontend is responsive and provides good UX for task CRUD operations
- Zero security vulnerabilities in authentication flow (no data leak between users)
- Application successfully deploys and runs with Neon DB connection
- Complete end-to-end demo possible: register → login → create/read/update/delete/complete tasks
- All code generated via spec → plan → task breakdown → Claude Code workflow
- Project passes hackathon judging criteria for process quality, prompt engineering and final functionality

## Response snapshot

I've successfully updated the project constitution for the Todo Full-Stack Web Application based on your specifications. Here's a summary:

### New Version and Bump Rationale
- **Version**: 1.0.0 (initial version for this specific project)
- **Bump Rationale**: This is the first constitution for the Todo Full-Stack Web Application project, establishing the foundational principles, standards, constraints, and success criteria.

### Files Updated
- `.specify/memory/constitution.md` - Completely updated with project-specific details

### Key Changes Made
1. **Core Principles** (6 total):
   - Spec-driven development
   - Strict separation of concerns
   - Security-first approach
   - Reusability and maintainability
   - Transparency and reviewability
   - API-First Design

2. **Key Standards**:
   - RESTful API design with proper HTTP methods
   - Type safety using Pydantic and TypeScript
   - JWT-based authentication with Better Auth
   - Data ownership enforcement
   - Responsive UI design
   - Environment variable usage for secrets
   - Agentic development process

3. **Constraints**:
   - Specific tech stack (Next.js 16+, FastAPI, SQLModel, Neon PostgreSQL)
   - Data persistence requirements
   - API protection requirements
   - JWT secret management

4. **Success Criteria**:
   - Detailed criteria covering API functionality, user data isolation, authentication flow, JWT implementation, user experience, security compliance, deployment readiness, and end-to-end demo capability

### Consistency Check
I've reviewed the related templates (plan-template.md, spec-template.md, tasks-template.md) and confirmed they are compatible with the new constitution. The QWEN.md file was also checked and doesn't require updates as it only contains general references to the constitution file.

### Suggested Commit Message
`docs: create constitution for Todo Full-Stack Web Application v1.0.0`

The constitution is now ready to guide the development of your Todo Full-Stack Web Application according to the principles and standards you've specified!

## Outcome

- ✅ Impact: Created comprehensive constitution for Todo Full-Stack Web Application
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with project-specific details
- 🔁 Next prompts: Ready to proceed with spec, plan, and implementation phases
- 🧠 Reflection: The constitution provides a solid foundation for the project with clear principles, standards, and success criteria.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): Begin with feature specification based on this constitution