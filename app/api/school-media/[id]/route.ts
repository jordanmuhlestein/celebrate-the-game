import {mediaDb,visibleMedia,allowedAsset,columns} from "../../../../lib/schoolMedia";
export const dynamic="force-dynamic";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex"};
  const missing=()=>new Response(null,{status:404,headers});
  if(!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id)) return missing();
  try {
    const {data,error}=await visibleMedia(columns,new Date()).eq("id",id).maybeSingle<Parameters<typeof allowedAsset>[0]>();
    if(error || !data || !allowedAsset(data,new Date())) return missing();
    const image=await mediaDb().storage.from("ctg-school-media").download(id);
    if(!image.data) return missing();
    return new Response(image.data,{headers:{...headers,"Content-Type":"image/webp"}});
  } catch { return missing(); }
}