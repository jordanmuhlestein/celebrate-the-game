export type QueueSubmission = {
  id:string; kind:string; school_name:string; title:string|null;
  status:string; received_at:string;
};
export function isInbox(status:string):boolean {
  return status==="received"||status==="ready_for_review";
}
export function queuePriority(item:QueueSubmission, refreshedAt:number):number {
  if(!isInbox(item.status))return 4;
  const age=refreshedAt-Date.parse(item.received_at);
  if(Number.isFinite(age)&&age>=14*86400000)return 0;
  if(item.kind==="correction")return 1;
  if(item.status==="ready_for_review")return 2;
  return 3;
}
export function queuePriorityLabel(item:QueueSubmission, refreshedAt:number):string {
  if(!isInbox(item.status))return "";
  const priority=queuePriority(item,refreshedAt);
  if(priority===0)return "Older item · prioritize";
  if(priority===1)return "Correction · review first";
  if(priority===2)return "Ready for review";
  return "New submission";
}
export function filterAndSortQueue<T extends QueueSubmission>(
  items:T[],filter:string,search:string,sortOrder:string,refreshedAt:number
):T[] {
  const query=search.trim().toLocaleLowerCase();
  return items.filter(item=>
    filter==="all"||(filter==="inbox"?isInbox(item.status):
      filter==="follow_up"?(item.status==="research"||item.status==="needs_information"):
      item.status===filter)
  ).filter(item=>!query||[item.school_name,item.title||"",item.kind]
    .some(value=>value.toLocaleLowerCase().includes(query)))
    .sort((a,b)=>{
      const earlier=Date.parse(a.received_at)-Date.parse(b.received_at);
      if(sortOrder==="oldest")return earlier;
      if(sortOrder==="newest")return -earlier;
      return queuePriority(a,refreshedAt)-queuePriority(b,refreshedAt)||earlier;
    });
}
