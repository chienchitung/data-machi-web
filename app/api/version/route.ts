import { siteVersion } from "../../../lib/version";

export const dynamic = "force-static";

export function GET() {
  return Response.json({ version: siteVersion });
}
