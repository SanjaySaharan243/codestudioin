# Remove job fetching and jobs section

## Changes
- Stop the scheduled daily job fetch in Lovable Cloud.
- Remove both deployed job-fetching functions so they cannot consume credits manually or automatically.
- Remove the Jobs & Internships entry from navigation and remove the public jobs listing/detail routes and their supporting interface files.
- Remove job-fetch controls, statistics, logs, and diagnostics from the admin area.
- Remove remaining public references such as the jobs entry in `llms.txt`; retain existing database records rather than deleting user or historical data.

## Technical details
- Add and apply a migration that unschedules `fetch-real-jobs-daily-2am-ist` safely when present.
- Delete the `fetch-jobs` and `fetch-real-jobs` deployed functions and source folders.
- Regenerate routing through the existing TanStack route process after route-file removal.
- Verify the app builds and the removed URLs no longer expose the jobs experience.
