# Security Specification — Atlas Técnico (Planejamento, Gantt & Orçamento)

## 1. Data Invariants
1. **Strict Ownership Isolation**: Every document under `/users/{userId}/ganttTasks/{taskId}` and `/users/{userId}/budgetItems/{itemId}` belongs exclusively to `userId`. Only an authenticated user with `request.auth.uid == userId` and `request.auth.token.email_verified == true` can read, create, update, or delete their own records.
2. **Zero PII Storage**: No emails, phone numbers, addresses, or profile PII are stored in Firestore documents; only the opaque Firebase Auth `uid` (`ownerId`).
3. **Immutable Audit Fields**: `ownerId` and `createdAt` can never be mutated on update; `createdAt == request.time` on create and `updatedAt == request.time` on every write.
4. **Strict Schema & Bounds**: Every string field enforces explicit `.size()` bounds and regex/allowlist checks; every numeric field enforces finite non-negative bounds (`progress` 0..100, `quantity`/`unitCost`/`actualCost` >= 0 and capped against overflow); no shadow/extra keys are permitted (`keys().hasAll(...) && keys().hasOnly(...)`).
5. **Terminal Payment Protection (Budget)**: Once a budget item is marked `pago`, financial cost/quantity fields cannot be silently tampered with unless explicitly reverting status via an authorized status-reopen action, and all updates use strict `affectedKeys().hasOnly(...)` action branches.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Read/Write**: `request.auth == null` attempting `list` or `create` on `/users/uidA/ganttTasks/t1`.
2. **Cross-Tenant Read/List**: Authenticated `uidB` attempting `get` or `list` on `/users/uidA/ganttTasks`.
3. **Identity Spoofing on Create**: Authenticated `uidA` creating `/users/uidA/ganttTasks/t1` with `ownerId: "uidB"`.
4. **Unverified Email Spoofing**: Authenticated user with `email_verified: false` attempting `create` or `update`.
5. **Shadow Field Injection (Create)**: Valid `GanttTask` payload plus `"isAdmin": true` ghost key.
6. **Shadow Field Injection (Update)**: Updating `title` while sneaking `"role": "admin"` into `request.resource.data`.
7. **ID Poisoning**: Document ID `{taskId}` containing `../` or 300-character junk string violating `isValidId()`.
8. **String Overflow (Denial of Wallet)**: `title` with 5,000 characters exceeding `maxLength: 140`.
9. **Invalid Date Format**: `startDate: "14/12/2026"` violating `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`, or `endDate < startDate`.
10. **Immutable Field Tampering**: Updating `createdAt` or `ownerId` on an existing `BudgetItem`.
11. **Client Timestamp Forgery**: Creating a task with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
12. **Negative / Out-of-Range Financial or Progress Poisoning**: Setting `progress: 250` or `unitCost: -500` or `quantity: -10`.
