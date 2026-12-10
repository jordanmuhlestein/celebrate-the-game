import {createHash} from "node:crypto";
import type {NextRequest} from "next/server";
import {assertSameOrigin, noStore, PublicError, requireFounder, responseError, serviceClient} from "../../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const MAX_PREVIEW = 2 * 1024 * 1024;

function requireStaging() {
  if (process.env.VERCEL_ENV === "production" ||
      process.env.CTG_PHOTO_FIRST_LOOK_STAGING !== "1") {
    throw new PublicError(503, "Photo first look is unavailable.");
  }
}

export async function GET(req: NextRequest) {
  try {
    requireStaging();
    await requireFounder(req);
    const db = serviceClient();
    const photoId = req.nextUrl.searchParams.get("photoId");
    if (photoId === null) {
      const {data, error} = await db.from("ctg_photo_first_look_pending")
        .select("photo_id,created_at").order("created_at").limit(30);
      if (error) throw new PublicError(503, "The first-look queue could not be loaded.");
      return Response.json({photos: data}, {headers: noStore});
    }
    if (!UUID.test(photoId)) throw new PublicError(400, "Invalid photo reference.");
    const candidate = () => db.from("ctg_photo_first_look_pending")
      .select("preview_path,preview_sha256").eq("photo_id", photoId).maybeSingle();
    const {data, error} = await candidate();
    if (error || !data || !new RegExp("^safe/" + photoId + "/[A-Za-z0-9_-]+[.]webp$").test(data.preview_path)) {
      throw new PublicError(404, "This first-look preview is unavailable.");
    }
    const {data: file, error: storageError} = await db.storage
      .from("ctg-fan-photo-safe-previews").download(data.preview_path);
    if (storageError || !file || file.size < 12 || file.size > MAX_PREVIEW) {
      throw new PublicError(404, "This first-look preview is unavailable.");
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const header = Buffer.from(bytes.subarray(0, 12));
    if (header.toString("ascii", 0, 4) !== "RIFF" || header.toString("ascii", 8, 12) !== "WEBP" ||
        createHash("sha256").update(bytes).digest("hex") !== data.preview_sha256) {
      throw new PublicError(404, "The first-look preview failed validation.");
    }
    const {data: current, error: recheckError} = await candidate();
    if (recheckError || !current || current.preview_sha256 !== data.preview_sha256 || current.preview_path !== data.preview_path) {
      throw new PublicError(404, "This first-look preview is unavailable.");
    }
    return new Response(bytes, {headers: {
      ...noStore,
      "Content-Type": "image/webp",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Referrer-Policy": "no-referrer",
      "Cross-Origin-Resource-Policy": "same-origin",
    }});
  } catch (error) {
    return responseError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    requireStaging();
    assertSameOrigin(req);
    const founder = await requireFounder(req);
    const raw = await req.text();
    if (raw.length > 512) throw new PublicError(413, "The decision request is too large.");
    const body = JSON.parse(raw);
    if (!body || typeof body.photoId !== "string" || !UUID.test(body.photoId) ||
        !["clear", "reject", "hold", "record-test-report"].includes(body.action)) {
      throw new PublicError(400, "Choose a photo and a valid decision.");
    }
    const db = serviceClient();
    if (body.action === "record-test-report") {
      if (typeof body.receipt !== "string" || !/^TEST-[A-Za-z0-9-]{1,64}$/.test(body.receipt)) {
        throw new PublicError(400, "Use a simulated confirmation beginning with TEST-.");
      }
      const {error} = await db.from("ctg_photo_staging_report_receipts").upsert({
        photo_id: body.photoId, reviewer_id: founder.id, receipt: body.receipt,
      }, {onConflict: "photo_id", ignoreDuplicates: true});
      const {data, error: readError} = await db.from("ctg_photo_staging_report_receipts")
        .select("reviewer_id,receipt").eq("photo_id", body.photoId).maybeSingle();
      if (error || readError || data?.receipt !== body.receipt || data?.reviewer_id !== founder.id) {
        throw new PublicError(409, "The simulated confirmation could not be recorded.");
      }
      return Response.json({saved: true}, {headers: noStore});
    }
    const {data, error} = await db.rpc("ctg_photo_first_look_decide", {
      p_photo_id: body.photoId, p_reviewer: founder.id, p_action: body.action,
    });
    if (error || data !== true) throw new PublicError(409, "The decision was not confirmed. Refresh before retrying.");
    return Response.json({saved: true}, {headers: noStore});
  } catch (error) {
    if (error instanceof SyntaxError) return responseError(new PublicError(400, "Invalid decision request."));
    return responseError(error);
  }
}
