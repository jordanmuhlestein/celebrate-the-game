import locations from "./campusLocations.json";
import outlines from "./stateOutlines.json";
import {getVerifiedSchoolFacts} from "./pilot";

/** Equirectangular local projection with latitude-adjusted longitude and an
 * equal scale on both axes; points and outlines share the same projection.
 * U.S. Census Bureau 2024 1:500,000 cartographic boundaries; simplified
 * to 0.06° or 0.03° and tested against every campus point. Not navigation maps.
 * https://www.census.gov/geographies/mapping-files/2024/geo/carto-boundary-file.html */
export function stateMapFor(slug:string) {
  const pilot=getVerifiedSchoolFacts(slug);
  const record=locations[slug as keyof typeof locations];
  const location=pilot?.location ?? record;
  if(!location)return null;
  const {state,latitude,longitude}=location;
  const rings=outlines[state as keyof typeof outlines];
  if(!rings)return null;
  const coordinates=rings.flat();
  const xmin=Math.min(...coordinates.map(p=>p[0])), xmax=Math.max(...coordinates.map(p=>p[0]));
  const ymin=Math.min(...coordinates.map(p=>p[1])), ymax=Math.max(...coordinates.map(p=>p[1]));
  const cos=Math.cos((ymin+ymax)/2*Math.PI/180);
  const scale=Math.min(100/((xmax-xmin)*cos),94/(ymax-ymin));
  const project=(x:number,y:number)=>[60+(x-(xmin+xmax)/2)*cos*scale,54-(y-(ymin+ymax)/2)*scale];
  return {state,source:pilot?.location.source.href ?? (record ? "https://nces.ed.gov/collegenavigator/?id="+record.unitId : "https://collegescorecard.ed.gov/data/"),city:record?.city,path:rings.map(r=>r.map((p,i)=>(i===0?"M":"L")+project(p[0],p[1]).map(v=>v.toFixed(2)).join(" ")).join(" ")+" Z").join(" "),
    point:project(longitude,latitude)};
}
