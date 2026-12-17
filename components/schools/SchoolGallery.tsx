"use client";
import {useRef,useState} from "react";
import type {Media} from "./mediaOrder";

export default function SchoolGallery({photos}:{photos:Media[]}) {
  const [index,setIndex]=useState(0);
  const start=useRef<{x:number;y:number}|null>(null);
  const count=photos.length;
  const current=photos[index%count];
  if(!current) return null;
  const move=(delta:number)=>setIndex(i=>(i+delta+count)%count);
  return <section aria-label="Campus photography" onKeyDown={event=>{
    if(count>1 && ["ArrowLeft","ArrowRight"].includes(event.key)){
      event.preventDefault();
      move(event.key==="ArrowLeft"?-1:1);
    }
  }}>
    <figure style={{margin:0}}>
      <img src={"/api/school-media/"+current.id} alt={current.alt}
        style={{width:"100%",height:"45svh",display:"block",objectFit:"cover",touchAction:"pan-y pinch-zoom"}}
        onTouchStart={e=>{
          const t=e.touches[0];
          start.current=e.touches.length===1?{x:t.clientX,y:t.clientY}:null;
        }}
        onTouchCancel={()=>{start.current=null;}}
        onTouchEnd={e=>{
          const point=start.current;
          start.current=null;
          if(!point || count<2) return;
          const dx=e.changedTouches[0].clientX-point.x;
          if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-point.y)) move(dx>0?-1:1);
        }}/>
      <figcaption style={{display:"flex",gap:16,alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",paddingBlock:12}}>
        <div aria-live="polite" aria-atomic="true" style={{flex:"1 1 240px"}}>
          <strong>{current.title}</strong> {current.caption}<br/><small>{current.credit}</small>
        </div>
        {count>1 && <div>
          <button style={{width:44,height:44}} aria-label="Previous photo" onClick={()=>move(-1)}>←</button>
          {" "}{index%count+1} / {count}{" "}
          <button style={{width:44,height:44}} aria-label="Next photo" onClick={()=>move(1)}>→</button>
        </div>}
      </figcaption>
    </figure>
  </section>;
}