import { courseEntries, xml, xmlResponse } from "@/lib/sitemaps";

export const dynamic = "force-static";

export function GET() {
  return xmlResponse(xml(courseEntries()));
}
