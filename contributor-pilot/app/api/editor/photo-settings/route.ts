import { NextRequest } from "next/server";
import {
  requireFounder, assertSameOrigin, serviceClient, PublicError,
  responseError, noStore,
} from "../../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// All access is founder-only and server-mediated. No browser Supabase grants.
// The initial database settings are controlled + paused. Settings alone never
// authorize image upload or imply that any safety worker has been deployed.
type SettingsRow = {
  mode: "controlled" | "open";
  paused: boolean;
  weekly_limit: number;
  max_per_submission: number;
  updated_at: string;
};

async function loadSettings(): Promise<SettingsRow> {
  const {data,error}=await serviceClient()
    .from("ctg_photo_launch_settings")
    .select("mode,paused,weekly_limit,max_per_submission,updated_at")
    .eq("id",1).single();
  if(error || !data || !["controlled","open"].includes(data.mode) ||
    typeof data.paused!=="boolean" || data.weekly_limit!==3 ||
    data.max_per_submission!==3) {
    throw new PublicError(503,"Photograph settings are unavailable; uploads remain disabled.");
  }
  return data as SettingsRow;
}

export async function GET(req: NextRequest) {
  try {
    await requireFounder(req);
    const settings=await loadSettings();
    return Response.json({settings,canActivate:process.env.CTG_PHOTO_LAUNCH_READY==="1"},
      {headers:noStore});
  } catch(error) { return responseError(error); }
}

export async function POST(req: NextRequest) {
  try {
    assertSameOrigin(req);
    const founder=await requireFounder(req);
    const input=await req.json();
    if(!input || typeof input!=="object" || Array.isArray(input) ||
      !["controlled","open"].includes(input.mode) ||
      typeof input.paused!=="boolean" ||
      Object.keys(input).some(key=>!["mode","paused"].includes(key))) {
      throw new PublicError(400,"Choose a valid photo submission mode and pause setting.");
    }
    const existing=await loadSettings();
    if(existing.paused && input.paused===false &&
      process.env.CTG_PHOTO_LAUNCH_READY!=="1") {
      throw new PublicError(409,
        "Photo intake cannot be activated until the secure upload workflow has passed launch checks.");
    }
    // Preserve the emergency pause even if the active launch readiness flag
    // is later removed. Never unpause without the founder's explicit action.
    if(input.paused===false && process.env.CTG_PHOTO_LAUNCH_READY!=="1") {
      throw new PublicError(409,"Photo intake cannot be unpaused until launch checks pass.");
    }
    const {error}=await serviceClient().from("ctg_photo_launch_settings")
      .update({mode:input.mode,paused:input.paused,updated_by:founder.id,
        updated_at:new Date().toISOString()})
      .eq("id",1);
    if(error)throw new PublicError(503,"Photo settings could not be saved.");
    return Response.json({settings:await loadSettings()},{headers:noStore});
  } catch(error) { return responseError(error); }
}
