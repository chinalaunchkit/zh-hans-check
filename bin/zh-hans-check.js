#!/usr/bin/env node
const fs=require('fs');
const {check}=require('../lib.js');
const args=process.argv.slice(2);
function usage(){console.log(`zh-hans-check — catch Simplified Chinese localisation bugs before release

Usage:
  zh-hans-check <source.txt> <zh-Hans.txt>   compare line by line
  zh-hans-check <zh-Hans.txt>                scan translation only
  zh-hans-check --json <source> <zh-Hans>    JSON output

Exit code 1 if any high/medium issue is found (CI-friendly).
Free web version: https://chinalaunchkit.com/checker.html`)}
if(!args.length||args.includes('--help')||args.includes('-h')){usage();process.exit(args.length?0:2)}
const json=args.includes('--json');
const files=args.filter(a=>a!=='--json');
let src='',tgt='';
try{
  if(files.length>=2){src=fs.readFileSync(files[0],'utf8');tgt=fs.readFileSync(files[1],'utf8')}
  else tgt=fs.readFileSync(files[0],'utf8');
}catch(e){console.error('Error: '+e.message);process.exit(2)}
const issues=check(src,tgt);
if(json)console.log(JSON.stringify(issues,null,2));
else if(!issues.length)console.log('✓ No issues found.');
else{
  const icon={high:'✖ HIGH  ',medium:'⚠ MEDIUM',low:'ℹ LOW   ',warning:'⚠ WARN  ',prompt:'ℹ INFO  '};
  issues.forEach(i=>console.log(`${icon[i.sev]||i.sev}  ${i.msg}`));
  const c=s=>issues.filter(i=>i.sev===s).length;
  console.log(`\n${issues.length} issue(s): ${c('high')} high · ${c('medium')} medium · ${c('low')} low`);
  console.log('Want a native speaker to review the flagged lines? $29 full-file report: https://chinalaunchkit.com/checker.html');
}
process.exit(issues.some(i=>i.sev==='high'||i.sev==='medium')?1:0);
