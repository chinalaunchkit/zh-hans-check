#!/usr/bin/env node
const fs=require('fs');
const {check,checkJson,checkYaml}=require('../lib.js');
const args=process.argv.slice(2);
function usage(){console.log(`zh-hans-check — Simplified Chinese (zh-Hans) localisation linter

Usage:
  zh-hans-check <en.json> <zh-Hans.json>     JSON locale files (i18next / vue-i18n / react-intl), nested or flat
  zh-hans-check <en.yml> <zh-CN.yml>         YAML locale files (Rails / vue-i18n), nested
  zh-hans-check <source.txt> <zh-Hans.txt>   plain text, one string per line
  zh-hans-check <zh-Hans.txt>                scan translation only
  zh-hans-check --json <source> <zh-Hans>    JSON report
  zh-hans-check --format markdown <a> <b>     Markdown report (for PR comments)
  zh-hans-check --allow=BrandName,Product <a> <b>   allowlist English words (brand names)

Exit code 1 if any high/medium issue is found (CI-friendly).
Free web version: https://chinalaunchkit.com/checker.html`)}
if(!args.length||args.includes('--help')||args.includes('-h')){usage();process.exit(args.length?0:2)}
const json=args.includes('--json');
let format=json?'json':'text';
const allow=[];
const files=[];
for(let i=0;i<args.length;i++){
  const a=args[i];
  if(a==='--json')continue;
  if(a==='--format'){format=args[++i]||'text';continue}
  if(a.startsWith('--format=')){format=a.slice(9);continue}
  if(a.startsWith('--allow=')){allow.push(...a.slice(8).split(',').filter(Boolean));continue}
  if(a==='--allow'){allow.push(...(args[++i]||'').split(',').filter(Boolean));continue}
  files.push(a);
}
let src='',tgt='';
try{
  if(files.length>=2){src=fs.readFileSync(files[0],'utf8');tgt=fs.readFileSync(files[1],'utf8')}
  else tgt=fs.readFileSync(files[0],'utf8');
}catch(e){console.error('Error: '+e.message);process.exit(2)}
const isYaml=files.length>=2&&(/\.ya?ml$/i.test(files[0])||/\.ya?ml$/i.test(files[1]));
const isJson=!isYaml&&files.length>=2&&(/\.json$/i.test(files[0])||/\.json$/i.test(files[1])||(/^\s*\{/.test(src)&&/^\s*\{/.test(tgt)));
const issues=isYaml?checkYaml(src,tgt,{allow}):isJson?checkJson(src,tgt,{allow}):check(src,tgt,{allow});
const c=s=>issues.filter(i=>i.sev===s).length;
const summary=()=>`${issues.length} issue(s): ${c('high')} high · ${c('medium')} medium · ${c('low')} low`+(c('warning')?` · ${c('warning')} warning`:'')+(c('prompt')?` · ${c('prompt')} info`:'');
if(format==='json'){
  const out={issues:[...issues],summary:{high:c('high'),medium:c('medium'),low:c('low'),warning:c('warning')}};
  if(issues.coverage!==undefined)out.coverage={percent:issues.coverage,translatedKeys:issues.translatedKeys,totalKeys:issues.totalKeys};
  console.log(JSON.stringify(out,null,2));
}else if(format==='markdown'){
  console.log('## zh-hans-check\n');
  if(issues.coverage!==undefined)console.log(`Coverage: ${issues.translatedKeys}/${issues.totalKeys} keys (${issues.coverage}%)\n`);
  if(!issues.length)console.log('✓ No issues found.');
  else{
    console.log('| Severity | Issue |\n|---|---|');
    issues.forEach(i=>console.log(`| ${i.sev} | ${i.msg.replace(/\|/g,'\\|')} |`));
    console.log(`\n${summary()}`);
  }
  console.log('\nNative-speaker review of flagged lines ($29): https://chinalaunchkit.com/checker.html');
}else if(!issues.length){
  console.log('✓ No issues found.');
  if(issues.coverage!==undefined)console.log(`Coverage: ${issues.translatedKeys}/${issues.totalKeys} keys (${issues.coverage}%)`);
}else{
  const icon={high:'✖ HIGH  ',medium:'⚠ MEDIUM',low:'ℹ LOW   ',warning:'⚠ WARN  ',prompt:'ℹ INFO  '};
  issues.forEach(i=>console.log(`${icon[i.sev]||i.sev}  ${i.msg}`));
  console.log(`\n${summary()}`);
  if(issues.coverage!==undefined)console.log(`Coverage: ${issues.translatedKeys}/${issues.totalKeys} keys (${issues.coverage}%)`);
  console.log('Want a native speaker to review the flagged lines? $29 full-file report: https://chinalaunchkit.com/checker.html');
}
process.exit(issues.some(i=>i.sev==='high'||i.sev==='medium')?1:0);
