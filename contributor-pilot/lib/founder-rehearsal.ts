export const rehearsalOrigin = "https://ctg-contributor-pilot-git-work-ctg-photo-hos-205925-jordan-dec4.vercel.app";
export const rehearsalSupabase = "https://wkgyajmdxygnbfwxdgrz.supabase.co";
export const rehearsalKey = process.env.NEXT_PUBLIC_CTG_REHEARSAL_SUPABASE_KEY;

export function rehearsalEnabled() {
  return process.env.VERCEL_ENV === "preview" &&
    process.env.VERCEL_GIT_COMMIT_REF === "work/ctg-photo-hosted-rehearsal-2026-12-09" &&
    process.env.CTG_PHOTO_UPLOADS_ENABLED !== "1" &&
    process.env.CTG_PHOTO_LAUNCH_READY !== "1" &&
    process.env.CTG_CONTRIBUTOR_PHOTOS_ENABLED !== "1" &&
    process.env.NEXT_PUBLIC_CTG_PILOT_PHOTOS !== "1";
}
