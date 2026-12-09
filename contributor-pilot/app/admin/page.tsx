import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { rehearsalEnabled, rehearsalOrigin } from "../../lib/founder-rehearsal";
import FounderRehearsal from "./FounderRehearsal";

export const dynamic = "force-dynamic";
export default async function AdminPage() {
  if (!rehearsalEnabled() || (await headers()).get("host") !== new URL(rehearsalOrigin).host) notFound();
  return <FounderRehearsal />;
}
