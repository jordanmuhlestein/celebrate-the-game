export type Media = {id:string;kind:"photo"|"logo";season:string;priority:number;title:string;caption:string;credit:string;alt:string};
export function orderMedia(rows:Media[], month:number) {
  const season=month<=4?"basketball":month<=6?"campus":"football";
  const rank=(m:Media)=>m.season===season?2:m.season==="any"?1:0;
  return {
    photos:rows.filter(m=>m.kind==="photo").sort((a,b)=>rank(b)-rank(a)||b.priority-a.priority),
    logo:rows.filter(m=>m.kind==="logo").sort((a,b)=>b.priority-a.priority)[0]
  };
}