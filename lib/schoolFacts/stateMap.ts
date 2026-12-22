import outlines from "./stateOutlines.json";
import {getVerifiedSchoolFacts} from "./pilot";

/** Equirectangular local projection with latitude-adjusted longitude and an
 * equal scale on both axes; points and outlines share the same projection.
 * Simplified Natural Earth geometry (public domain); not navigation maps. */
export function stateMapFor(slug:string) {
  const facts=getVerifiedSchoolFacts(slug);
  if(!facts)return null;
  const {state,latitude,longitude}=facts.location;
  const rings=outlines[state];
  const coordinates=rings.flat();
  const xmin=Math.min(...coordinates.map(p=>p[0])), xmax=Math.max(...coordinates.map(p=>p[0]));
  const ymin=Math.min(...coordinates.map(p=>p[1])), ymax=Math.max(...coordinates.map(p=>p[1]));
  const cos=Math.cos((ymin+ymax)/2*Math.PI/180);
  const scale=Math.min(100/((xmax-xmin)*cos),94/(ymax-ymin));
  const project=(x:number,y:number)=>[60+(x-(xmin+xmax)/2)*cos*scale,54-(y-(ymin+ymax)/2)*scale];
  return {state,path:rings.map(r=>r.map((p,i)=>(i===0?"M":"L")+project(p[0],p[1]).map(v=>v.toFixed(2)).join(" ")).join(" ")+" Z").join(" "),
    point:project(longitude,latitude)};
}
