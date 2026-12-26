// Changes with every deployment; empty outside Vercel, which turns the
// stale-tab check (app/refresh-stale-tab.tsx) off.
export const siteVersion = process.env.VERCEL_GIT_COMMIT_SHA ?? "";
