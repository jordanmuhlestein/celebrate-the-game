import {stateMapFor} from "@/lib/schoolFacts/stateMap";
export default function StateCampusMap({slug,location}:{slug:string;location:string}) {
  const map=stateMapFor(slug);
  if(!map)return null;
  return <svg role="img" aria-label={`Approximate campus location: ${location}`} viewBox="0 0 120 108" width="120" height="108">
    <path d={map.path} fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fillRule="evenodd"/>
    <circle cx={map.point[0]} cy={map.point[1]} r="6" stroke="currentColor" strokeWidth="2" fill="#D5A14A"/>
  </svg>;
}
