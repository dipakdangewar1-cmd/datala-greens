# Security Specification — Datala Greens Interactive Masterplan

## 1. Data Invariants
1. **Plot Inventory Integrity (`/plots/{plotId}`)**: Only verified admins (`isAdmin()`) may create, update, or delete plot status/price records. Every plot document must enforce `plotNumber` in `1..59`, `status` in `['available', 'booked', 'sold']`, `ratePerSqFt` in `100..50000`, `updatedAt == request.time`, and `updatedBy == request.auth.uid`.
2. **Project Settings Integrity (`/settings/{settingId}`)**: Non-PII public display contact settings are readable by visitors via single-document `get`, and writable strictly by verified admins with regex-validated WhatsApp and phone formats.
3. **Buyer Inquiry PII Isolation (`/inquiries/{inquiryId}`)**: Buyer names and phone numbers are strictly write-only (`create`) for visitors with strict field allowlists, max lengths, regex checks, and `createdAt == request.time`. Only verified admins can `get`, `list`, or `delete` inquiries.
4. **Admin RBAC (`/admins/{adminUid}`)**: Users cannot self-assign admin roles. Only the bootstrapped verified project owner (`dipakdangewar@gmail.com`) or existing verified admins can write `/admins/{adminUid}`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Plot Mutation**: Anonymous client attempts `update` on `/plots/plot-1` to flip status to `sold`.
2. **Shadow Field Injection on Plot Create**: Admin attempts `create` on `/plots/plot-1` with extra ghost field `isFeatured: true`.
3. **Spoofed Admin Email (Unverified)**: Attacker with `email: "dipakdangewar@gmail.com"` and `email_verified: false` attempts write on `/plots/plot-1`.
4. **Invalid Plot Status Enum**: Admin attempts `update` on `/plots/plot-1` with `status: "reserved_vip"`.
5. **Client-Forged Timestamp**: Admin attempts `update` on `/plots/plot-1` with client `Date` instead of `serverTimestamp()` (`updatedAt != request.time`).
6. **Impersonated `updatedBy` UID**: Admin attempts write with `updatedBy: "other-uid"` != `request.auth.uid`.
7. **ID Poisoning (1.5KB Document ID)**: Attacker attempts `create` on `/inquiries/<1500-char-id>` with special characters.
8. **PII Scraping (`get` Inquiry)**: Non-admin signed-in user attempts `get` on `/inquiries/inq-1` to read buyer phone numbers.
9. **PII Collection Dump (`list` Inquiries)**: Non-admin attempts `list` on `/inquiries`.
10. **Self-Assigned Admin Escalation**: Non-admin authenticated user attempts `create` on `/admins/{ownUid}` with `{ email, role: "admin" }`.
11. **Oversized Note / Denial-of-Wallet Payload**: Attacker submits `/inquiries/inq-2` with a 10KB `message` string (> 400 chars).
12. **Immutable Plot Number Tampering**: Admin attempts `update` on `/plots/plot-1` modifying `plotNumber` from `1` to `99`.
