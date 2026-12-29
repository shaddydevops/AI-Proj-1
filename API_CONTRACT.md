# API Contract: HR Policy Assistant

The frontend is finished and only talks to these endpoints. Any backend that
honours this contract works without frontend changes.

## `GET /api/health`
`200` → `{"status": "ok"}`

## `POST /api/ask`
Request (`application/json`):
```json
{ "question": "How many sick days do I get?" }
```
- `question`: string, 1–1000 chars. Invalid body → `422`.

Response: `200`, `Content-Type: text/event-stream` (Server-Sent Events).
Each event has a name and a single-line JSON `data` payload, in this order:

| # | event     | data                                                              | count |
|---|-----------|-------------------------------------------------------------------|-------|
| 1 | `sources` | `{"sources":[{"id":1,"doc":"…","section":"…","page":23}, …]}`      | once, first |
| 2 | `text`    | `{"delta":"next chunk of answer text "}`                          | many  |
| 3 | `done`    | `{}`                                                              | once, last |

Rules:
- `sources` is sent before any `text`, so source cards render immediately. `id` is the number used in the answer's `[1]`, `[2]` citation markers (up to 5 sources).
- Concatenating every `delta` in order gives the full answer. Supports `**bold**` and blank-line paragraph breaks.
- If the answer is not in the policies, send `sources` with `[]` and a `text` saying so.
- Non-2xx status → the UI shows a generic error.

Example stream:
```
event: sources
data: {"sources": [{"id": 1, "doc": "Employee Handbook", "section": "4.2 Paid Sick Leave", "page": 23}]}

event: text
data: {"delta": "You accrue **72 hours** "}

event: text
data: {"delta": "per year [1]. "}

event: done
data: {}
```
