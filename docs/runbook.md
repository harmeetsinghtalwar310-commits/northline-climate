# Runbook

## Accounts and services

| Service | Used for | Owner | Cost |
| --- | --- | --- | --- |
| GitHub, `northline-climate` | Code and checks | Harry | Confirm |
| Vercel, project `northline-climate` | Hosting. Every push to `main` goes live | Harry | Hobby plan |
| Unsplash | Placeholder photos, loaded through the site's own image service | None | Free |

For a client site, the client owns their own accounts and data.

## Undo a bad release

1. In Vercel, open the project, then **Deployments**.
2. Find the last good production deployment and choose **Instant Rollback**.
3. Revert the bad change in GitHub with a pull request, so the next push does not bring it back.
4. Undo the rollback in Vercel once the fix is on `main`. Until then new pushes do not go live.

## Visitors see "Something went wrong sending your request"

Look for `[lead]` in the Vercel function logs. Logs hold a lead id, never the visitor's details.

| Log line | Meaning | Fix |
| --- | --- | --- |
| `LEAD_WEBHOOK_URL is not set` | `demo` is off but there is no destination | Set it in Vercel and redeploy |
| `webhook refused the lead` | The receiving system returned an error | Check that system, using the status code in the log |
| `webhook unreachable` | It was down or took over 8 seconds | Check that system's status |

Failed leads are not stored. The visitor is told to try again or call.

A retry can deliver the same enquiry twice with different ids. The receiving system should match on phone number.

## Too many junk leads

Each visitor can send 10 leads in 10 minutes. The count is kept per server instance, so it slows a burst but is not an exact limit. For steady abuse, add a rate-limit rule for `/api/lead` in the Vercel Firewall.
