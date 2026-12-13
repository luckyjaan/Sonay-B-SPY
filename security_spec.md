# Security Specification: Rajwada Band & Melam Booking Platform

## 1. Data Invariants
1. Every booking order in `/orders/{orderId}` must belong to an authenticated, email-verified Google user (`customerUid == request.auth.uid`), preventing anonymous spam or unauthorized PII enumeration.
2. Initial order creation must strictly start at `status == 'pending'`, with server-validated timestamps (`createdAt == request.time`, `updatedAt == request.time`).
3. Customers can only read (`get` / `list`) orders where `resource.data.customerUid == request.auth.uid`, isolating phone numbers, emails, and venue addresses (PII).
4. Customers can only update their own `pending` orders to `cancelled` (only changing `status` and `updatedAt`). Once an order reaches `completed` or `cancelled`, non-admin updates are locked.
5. Only verified business admins (bootstrapped runtime owner email with `email_verified == true`, or a document in `/admins/{uid}`) can read all orders, confirm/dispatch/complete bookings, or manage `/admins`.

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated order creation (`request.auth == null`) -> `PERMISSION_DENIED`
2. Spoofed `customerUid` belonging to another user -> `PERMISSION_DENIED`
3. Shadow field injection (`isPaid: true` or `discountOverride: 100`) -> `PERMISSION_DENIED`
4. Status shortcutting on creation (`status: 'confirmed'`) -> `PERMISSION_DENIED`
5. Fake client timestamp (`createdAt` != `request.time`) -> `PERMISSION_DENIED`
6. Oversized `notes` (> 500 chars) or `venueAddress` (> 200 chars) -> `PERMISSION_DENIED`
7. Invalid `orderId` path poisoning (> 128 chars or special characters) -> `PERMISSION_DENIED`
8. Unbounded `addOns` array (> 6 items) or non-string array element -> `PERMISSION_DENIED`
9. Cross-customer `get` or unfiltered `list` query on `/orders` -> `PERMISSION_DENIED`
10. Customer attempting to change `status` from `pending` to `confirmed` -> `PERMISSION_DENIED`
11. Customer attempting to mutate `estimatedTotalInr` or `customerUid` on update -> `PERMISSION_DENIED`
12. Unverified email spoofing admin access (`email_verified: false`) -> `PERMISSION_DENIED`
