/* eslint-disable @typescript-eslint/no-require-imports -- intentional offline smoke bundler */
"use strict";
// Compiles exactly the production ClamAV scanner/health TypeScript to portable
// CommonJS. These files are ephemeral CI artifacts, never runtime secrets.
const fs=require("node:fs");
const path=require("node:path");
const ts=require("typescript");
const root=path.resolve(__dirname,"..");
const out=path.join(root,"infra/photo-scanner/.generated");
fs.mkdirSync(out,{recursive:true});
for(const basename of ["photo-clamav-scanner","photo-clamav-health"]){
  const source=path.join(root,"lib/contributions",basename+".ts");
  const result=ts.transpileModule(fs.readFileSync(source,"utf8"),{
    fileName:source,
    reportDiagnostics:true,
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true},
  });
  if((result.diagnostics||[]).some(x=>x.category===ts.DiagnosticCategory.Error))
    throw new Error("ClamAV adapter transpilation failed.");
  fs.writeFileSync(path.join(out,basename+".cjs"),result.outputText,{mode:0o644});
}
console.log("Compiled the unmodified production ClamAV scanner and readiness modules for isolated smoke testing.");
