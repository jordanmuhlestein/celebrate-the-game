"use client";
import {useEffect,useState} from "react";

const labels = {
  title:"Title",caption:"Caption",alt:"Describe the image for screen readers",credit:"Exact public credit",
  rights_owner:"Copyright or trademark owner (private)",evidence:"Asset source and written permission reference (private)",
  restrictions:"Permitted uses and restrictions (private)"
};
type Item = Record<keyof typeof labels,string> & {
  id:string; kind:string; season:string; expires:string|null; priority:number; published:boolean;
};
async function optimize(file:File) {
  if(!["image/png","image/jpeg","image/webp"].includes(file.type) || file.size>25000000)
    throw Error("Choose a JPEG, PNG or WebP under 25 MB.");
  const bitmap=await createImageBitmap(file);
  const canvas=document.createElement("canvas");
  const scale=Math.min(1,2400/Math.max(bitmap.width,bitmap.height));
  canvas.width=Math.round(bitmap.width*scale);
  canvas.height=Math.round(bitmap.height*scale);
  canvas.getContext("2d")!.drawImage(bitmap,0,0,canvas.width,canvas.height);
  bitmap.close();
  const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/webp",0.91));
  if(!blob || blob.type!=="image/webp" || blob.size>3000000) throw Error("Try a smaller image in a WebP-capable browser.");
  return blob;
}

export default function MediaManager({token}:{token:string}) {
  const [school,setSchool]=useState("");
  const [items,setItems]=useState<Item[]>([]);
  const [item,setItem]=useState<Item>();
  const [kind,setKind]=useState("photo");
  const [image,setImage]=useState<Blob>();
  const [url,setUrl]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    const src=image?URL.createObjectURL(image):"";
    let active=true;
    queueMicrotask(()=>{if(active) setUrl(src);});
    return ()=>{active=false;URL.revokeObjectURL(src);};
  },[image]);
  async function run(fn:()=>Promise<void>) {
    setBusy(true); setMessage("");
    try { await fn(); } catch(e) {setMessage(e instanceof Error?e.message:"Please try again.");}
    finally {setBusy(false);}
  }
  async function request(query:string,body?:FormData) {
    const res=await fetch("/api/media"+query,{headers:{Authorization:"Bearer "+token},cache:"no-store",
      method:body?"POST":"GET",body});
    if(!res.ok) throw Error((await res.json()).error||"Could not save changes.");
    return res;
  }
  function reset() { setItem(undefined); setImage(undefined); setKind("photo"); }
  async function open(slug:string) {
    const list=await (await request("?school="+slug)).json();
    reset(); setSchool(slug); setItems(list);
  }
  return <details style={{marginBlock:20}}>
    <summary style={{cursor:"pointer",fontWeight:700}}>Media Manager · Photos and logos</summary>
    <p role="status">{message || (busy?"Working…":"")}</p>
    <fieldset disabled={busy} style={{border:0,padding:0,minWidth:0}}>
      <form onSubmit={event=>{
        event.preventDefault();
        const slug=String(new FormData(event.currentTarget).get("school")).trim().toLowerCase()
          .split(/[?#]/)[0].replace(/\/$/,"").split("/").pop()||"";
        if(!/^[a-z0-9-]{1,100}$/.test(slug)) return setMessage("Paste a school profile link.");
        void run(()=>open(slug));
      }}>
        <label>School profile link or slug <input name="school" placeholder="brigham-young" required/></label>
        <button>Open school</button>
      </form>
      {school && <>
        <h3><a href={"https://celebratethegame.org/schools/"+school} target="_blank" rel="noreferrer">{school} ↗</a></h3>
        {items.map(row=><p key={row.id}>
          {row.kind} · {row.title || "Untitled"} · {row.expires && row.expires<=new Date().toISOString().slice(0,10)?"Expired":row.published?"Published":"Draft"}
          <button onClick={()=>void run(async()=>{
            const blob=await (await request("?id="+row.id)).blob();
            setImage(blob); setItem(row); setKind(row.kind);
          })}>Review</button>
          {row.published && <button onClick={()=>void run(async()=>{
            const data=new FormData(); data.set("action","withdraw");data.set("id",row.id);
            await request("",data); await open(school); setMessage("Unpublished.");
          })}>Unpublish</button>}
        </p>)}
        {item && <button onClick={reset}>Add another</button>}
        <form key={school+(item?.id||"new")} style={{display:"grid",gap:12,maxWidth:680}}
          onSubmit={event=>{
            event.preventDefault();
            const form=event.currentTarget;
            const data=new FormData(form);
            const action=(event.nativeEvent as SubmitEvent).submitter?.getAttribute("value")||"draft";
            data.set("school",school);data.set("kind",kind);data.set("action",action);
            if(item) data.set("id",item.id);
            else if(image) data.set("image",image,"image.webp");
            void run(async()=>{
              await request("",data);
              form.reset(); reset(); setMessage(action==="publish"?"Published.":"Saved privately.");
              await open(school);
            });
          }}>
          <label>Media type <select value={kind} disabled={!!item} onChange={e=>setKind(e.target.value)}>
            <option value="photo">Photograph</option><option value="logo">Official logo</option>
          </select></label>
          {!item && <input aria-label="Choose image" type="file" accept="image/jpeg,image/png,image/webp" onChange={event=>{
            const file=event.target.files?.[0];setImage(undefined);
            if(file) void run(async()=>setImage(await optimize(file)));
          }}/>}
          {url && <img src={url} alt="Private preview" style={{width:"100%",height:kind==="logo"?120:"45svh",objectFit:kind==="logo"?"contain":"cover"}}/>}
          {(Object.keys(labels) as (keyof typeof labels)[]).map(key=>
            <label key={key} style={{display:"grid"}}>{labels[key]}
              <input name={key} defaultValue={item?.[key]} maxLength={3000}/>
            </label>)}
          {kind==="photo" && <label>Season <select name="season" defaultValue={item?.season}>
            <option value="any">Year-round</option><option value="football">Football</option>
            <option value="basketball">Basketball</option><option value="campus">Campus and traditions</option>
          </select></label>}
          <label>Priority (higher first) <input type="number" name="priority" min="-999" max="999" defaultValue={item?.priority??0}/></label>
          <label>First day unavailable (UTC, blank for no expiry) <input type="date" name="expires" defaultValue={item?.expires||""}/></label>
          <label key={kind}><input type="checkbox" name="confirmed" value={kind}/> I verified written permission for this {kind} on this school profile, including credit, resizing, WebP conversion{kind==="photo"?" and responsive cropping":" and primary logo on ivory (#F4F0E6)"}. All restrictions are satisfied.</label>
          <button disabled={!image} value="draft">{item?.published?"Move to private draft":"Save private draft"}</button>
          <button disabled={!image} value="publish">Publish {kind}</button>
        </form>
      </>}
    </fieldset>
  </details>;
}