# Database structure

This project is modeled as a multitenant SaaS where each tenant is addressed as:

`{baseUrl}/{tenantName}`

## Tenants

Minimum fields requested:

- `id`
- `uuid`
- `tenantName`
- `enabled` where `1 = true` and `0 = false`
- `admin`

## Implementation notes

- `tenantName` should be treated as the public route segment, so it needs to be unique and URL-safe.
- `admin` is represented in the schema as `admin_user_id`, a foreign key to the internal `users` table.
- Every tenant-owned table should include `tenant_id` so the data stays isolated by tenant.
- `enabled` is stored as `TINYINT(1)` to match the requested `1/0` convention.

