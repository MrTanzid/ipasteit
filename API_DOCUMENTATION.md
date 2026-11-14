# IPasteIt — API Documentation

Base URL: `https://ipasteit.bond/api`

## Pastes
### Create Paste
- **POST** `/api/pastes`
- **Body**:
  ```json
  {
    "title": "optional string (max 100)",
    "content": "required string (max 512KB anon / 1MB user)",
    "syntax": "typescript | python | ...",
    "visibility": "public | unlisted | private",
    "expiration": "never | 10m | 1h | 1d | 7d | 30d",
    "password": "optional string (8-128 chars)",
    "burnAfterReading": false,
    "allowDuplicate": true
  }
  ```
- **Response (201)**:
  ```json
  {
    "slug": "x94g2k",
    "url": "https://ipasteit.bond/p/x94g2k",
    "rawUrl": "https://ipasteit.bond/raw/x94g2k",
    "managementToken": "pb_mgmt_8f7b... (one-time)",
    "expiresAt": "2025-05-19T14:22:09Z"
  }
  ```

### Retrieve Paste
- **GET** `/api/pastes/[slug]`
- Returns paste metadata and content (unless password protected, in which case returns `{ isProtected: true, metadata }`).

### Unlock Protected Paste
- **POST** `/api/pastes/[slug]/unlock`
- **Body**: `{ "password": "..." }`
- **Response**: Full paste payload or 401 unauthorized.

### Delete Paste
- **DELETE** `/api/pastes/[slug]`
- **Header**: `x-management-token: pb_mgmt_...` (or authenticated session cookie)

### Raw Paste
- **GET** `/raw/[slug]`
- Header `Content-Type: text/plain; charset=utf-8`

### Download
- **GET** `/download/[slug]`
- Header `Content-Disposition: attachment; filename="..."`

## Explore
- **GET** `/api/explore?query=...&language=...&sort=recent|views|forks&page=1`
- Returns public, discoverable pastes with short preview snippets.

## Abuse Reports
- **POST** `/api/reports`
- **Body**: `{ "pasteUrl": "...", "reason": "...", "details": "...", "reporterEmail": "..." }`

## Dashboard & Admin
- **GET** `/api/dashboard/stats`
- **GET** `/api/dashboard/pastes`
- **GET** `/api/admin/stats`
- **GET** `/api/admin/reports`
- **PATCH** `/api/admin/reports/[id]`
- **DELETE** `/api/admin/pastes/[id]`
