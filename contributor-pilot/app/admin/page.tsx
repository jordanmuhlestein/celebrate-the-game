import { notFound } from "next/navigation";
import EditorDashboard from "./EditorDashboard";
export const dynamic="force-dynamic";
export default function AdminPage(){
 if(process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1")notFound();
 return <EditorDashboard/>;
}
