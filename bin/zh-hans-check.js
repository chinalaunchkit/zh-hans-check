#!/usr/bin/env node
const fs=require('fs');
const path=require('path');
const {check,checkJson,checkYaml,checkPo,checkCsv,checkSingle,formatOf}=require('../lib.js');
const args=process.argv.slice(2);
function usage(){console.log(`zh-hans-check — Simplified Chinese (zh-Hans) localisation linter

Usage:
  zh-hans-check <en.json> <zh-Hans.json>     JSON locale files (i18next / vue-i18n / react-intl), nested or flat
  zh-hans-check <en.yml> <zh-CN.yml>         YAML locale files (Rails / vue-i18n), nested
  zh-hans-check <en.po> <zh-CN.po>           gettext PO files
  zh-hans-check <strings.csv>                CSV with key,source,translation columns
  zh-hans-check <source.txt> <zh-Hans.txt>   plain text, one string per line
  zh-hans-check <zh-Hans.json>               scan one translation file (parsed by extension, keys not scanned)
  zh-hans-check <a.json> <b.json> <c.json>   scan several translation files
  zh-hans-check <locales/en> <locales/zh>    two directories, files paired by relative path
  zh-hans-check <locales/zh>                 scan every locale file in a directory
  zh-hans-check --json <source> <zh-Hans>    JSON report
  zh-hans-check --format markdown <a> <b>     Markdown report (for PR comments)
  zh-hans-check --format sarif <a> <b>       SARIF report (GitHub Code Scanning)
  zh-hans-check --allow=BrandName,Product <a> <b>   allowlist English words (brand names)
  zh-hans-check --glossary=glossary.json <a> <b>    glossary {"Settings":"设置"} term check
  zh-hans-check --strict <a> <b>            also fail (exit 1) on low/warning issues\n  zh-hans-check --config=.zh-hans-check.json <a> <b>  config: {"allow":[...],"glossary":{...}}
                                              (.zh-hans-check.json in the current directory is auto-loaded)

Exit code 1 if any high/medium issue is found (CI-friendly).
Free web version: https://chinalaunchkit.com/checker.html`)}
if(!args.length||args.includes('--help')||args.includes('-h')){usage();process.exit(args.length?0:2)}
const json=args.includes('--json');
let format=json?'json':'text';
const allow=[];let glossary=null,configPath=null,strict=false;
const files=[];
for(let i=0;i<args.length;i++){
  const a=args[i];
  if(a==='--json')continue;
  if(a==='--strict'){strict=true;continue}
  if(a==='--format'){if(!args[i+1]){console.error('Error: --format needs a value (text|json|markdown|sarif)');process.exit(2)}format=args[++i];continue}
  if(a.startsWith('--format=')){format=a.slice(9);continue}
  if(a.startsWith('--allow=')){allow.push(...a.slice(8).split(',').filter(Boolean));continue}
  if(a==='--allow'){if(!args[i+1]||args[i+1].startsWith('--')){console.error('Error: --allow needs a value');process.exit(2)}allow.push(...args[++i].split(',').filter(Boolean));continue}
  if(a.startsWith('--glossary=')){try{glossary=JSON.parse(fs.readFileSync(a.slice(11),'utf8'))}catch(e){console.error('Error reading glossary: '+e.message);process.exit(2)}continue}
  if(a==='--glossary'){if(!args[i+1]){console.error('Error: --glossary needs a file');process.exit(2)}try{glossary=JSON.parse(fs.readFileSync(args[++i],'utf8'))}catch(e){console.error('Error reading glossary: '+e.message);process.exit(2)}continue}
  if(a.startsWith('--config=')){configPath=a.slice(9);continue}
  if(a==='--config'){if(!args[i+1]){console.error('Error: --config needs a file');process.exit(2)}configPath=args[++i];continue}
  if(a.startsWith('--')){console.error('Unknown option: '+a);process.exit(2)}
  files.push(a);
}
if(!['text','json','markdown','sarif'].includes(format)){console.error('Error: unknown format "'+format+'" (text|json|markdown|sarif)');process.exit(2)}
if(!configPath&&fs.existsSync('.zh-hans-check.json'))configPath='.zh-hans-check.json';
if(configPath){
  try{const cfg=JSON.parse(fs.readFileSync(configPath,'utf8'));
    if(Array.isArray(cfg.allow))allow.push(...cfg.allow);else if(typeof cfg.allow==='string')allow.push(...cfg.allow.split(',').filter(Boolean));
    if(Array.isArray(cfg.allowlist))allow.push(...cfg.allowlist);
    if(cfg.glossary&&!glossary)glossary=cfg.glossary;
  }catch(e){console.error('Error reading config: '+e.message);process.exit(2)}
}
const opts={allow,glossary};
const LOCALE_EXT=/\.(json|ya?ml|po|csv|txt)$/i;
function walk(dir,base=dir){
  let out=[];
  for(const e of fs.readdirSync(dir,{withFileTypes:true})){
    const p=path.join(dir,e.name);
    if(e.isDirectory())out.push(...walk(p,base));
    else if(LOCALE_EXT.test(e.name))out.push(path.relative(base,p));
  }
  return out.sort();
}
function checkPairFiles(srcFile,tgtFile){
  const src=fs.readFileSync(srcFile,'utf8'),tgt=fs.readFileSync(tgtFile,'utf8');
  const f=formatOf(tgtFile)!=='text'?formatOf(tgtFile):formatOf(srcFile);
  if(f==='yaml')return checkYaml(src,tgt,opts);
  if(f==='json')return checkJson(src,tgt,opts);
  if(f==='po')return checkPo(src,tgt,opts);
  if(f==='csv')return checkCsv(src,tgt,opts);
  return check(src,tgt,opts);
}
let issues=[];let coverage=null;let targetLabel=files[files.length-1]||'';
function merge(list,prefix){
  for(const i of list)issues.push(prefix?{sev:i.sev,msg:prefix+': '+i.msg}:i);
  if(list.coverage!==undefined){
    if(!coverage)coverage={translatedKeys:0,totalKeys:0};
    coverage.translatedKeys+=list.translatedKeys||0;coverage.totalKeys+=list.totalKeys||0;
  }
}
try{
  const isDir=f=>fs.existsSync(f)&&fs.statSync(f).isDirectory();
  if(files.length===2&&isDir(files[0])&&isDir(files[1])){
    const srcFiles=walk(files[0]),tgtFiles=new Set(walk(files[1]));
    if(!srcFiles.length){console.error('Error: no locale files found in '+files[0]);process.exit(2)}
    for(const rel of srcFiles){
      if(!tgtFiles.has(rel)){issues.push({sev:'high',msg:rel+': missing translation file'});continue}
      merge(checkPairFiles(path.join(files[0],rel),path.join(files[1],rel)),rel);
    }
    for(const rel of tgtFiles)if(!srcFiles.includes(rel))issues.push({sev:'warning',msg:rel+': present in translation directory but not in source'});
  }else if(files.length===1&&isDir(files[0])){
    const list=walk(files[0]);
    if(!list.length){console.error('Error: no locale files found in '+files[0]);process.exit(2)}
    for(const rel of list)merge(checkSingle(fs.readFileSync(path.join(files[0],rel),'utf8'),formatOf(rel),opts),rel);
  }else if(files.length===2&&formatOf(files[0])!==formatOf(files[1])&&formatOf(files[0])!=='text'&&formatOf(files[1])!=='text'){
    // Two translation files in different formats (e.g. zh-Hans.json + zh-CN.yml)
    // cannot be a source/translation pair — scan each one on its own.
    for(const f of files)merge(checkSingle(fs.readFileSync(f,'utf8'),formatOf(f),opts),f);
  }else if(files.length===2){
    merge(checkPairFiles(files[0],files[1]));
  }else if(files.length===1){
    merge(checkSingle(fs.readFileSync(files[0],'utf8'),formatOf(files[0]),opts));
  }else if(files.length>2){
    // Several translation files: scan each one, never silently ignore any.
    for(const f of files)merge(checkSingle(fs.readFileSync(f,'utf8'),formatOf(f),opts),f);
  }else{usage();process.exit(2)}
}catch(e){console.error('Error: '+e.message);process.exit(2)}
if(coverage)coverage.percent=coverage.totalKeys?Math.round(coverage.translatedKeys/coverage.totalKeys*100):100;
const c=s=>issues.filter(i=>i.sev===s).length;
const summary=()=>`${issues.length} issue(s): ${c('high')} high · ${c('medium')} medium · ${c('low')} low`+(c('warning')?` · ${c('warning')} warning`:'')+(c('prompt')?` · ${c('prompt')} info`:'');
if(format==='json'){
  const out={issues,summary:{high:c('high'),medium:c('medium'),low:c('low'),warning:c('warning')}};
  if(coverage)out.coverage=coverage;
  console.log(JSON.stringify(out,null,2));
}else if(format==='sarif'){
  const level={high:'error',medium:'warning',low:'note',warning:'warning',prompt:'note'};
  const sarif={version:'2.1.0','$schema':'https://json.schemastore.org/sarif-2.1.0.json',
    runs:[{tool:{driver:{name:'zh-hans-check',version:require('../package.json').version,
      informationUri:'https://github.com/chinalaunchkit/zh-hans-check',
      rules:[...new Set(issues.map(i=>i.sev))].map(sev=>({id:'zh-hans-'+sev,name:'zh-hans-'+sev,shortDescription:{text:'Simplified Chinese localisation issue ('+sev+')'}}))}},
      results:issues.map(i=>({ruleId:'zh-hans-'+i.sev,level:level[i.sev]||'warning',
        message:{text:i.msg},
        locations:[{physicalLocation:{artifactLocation:{uri:targetLabel}}}]}))}]};
  console.log(JSON.stringify(sarif,null,2));
}else if(format==='markdown'){
  console.log('## zh-hans-check\n');
  if(coverage)console.log(`Coverage: ${coverage.translatedKeys}/${coverage.totalKeys} keys (${coverage.percent}%)\n`);
  if(!issues.length)console.log('✓ No issues found.');
  else{
    console.log('| Severity | Issue |\n|---|---|');
    issues.forEach(i=>console.log(`| ${i.sev} | ${i.msg.replace(/\|/g,'\\|')} |`));
    console.log(`\n${summary()}`);
  }
  console.log('\nNative-speaker review of flagged lines ($29): https://chinalaunchkit.com/checker.html');
}else if(!issues.length){
  console.log('✓ No issues found.');
  if(coverage)console.log(`Coverage: ${coverage.translatedKeys}/${coverage.totalKeys} keys (${coverage.percent}%)`);
}else{
  const icon={high:'✖ HIGH  ',medium:'⚠ MEDIUM',low:'ℹ LOW   ',warning:'⚠ WARN  ',prompt:'ℹ INFO  '};
  issues.forEach(i=>console.log(`${icon[i.sev]||i.sev}  ${i.msg}`));
  console.log(`\n${summary()}`);
  if(coverage)console.log(`Coverage: ${coverage.translatedKeys}/${coverage.totalKeys} keys (${coverage.percent}%)`);
  console.log('Want a native speaker to review the flagged lines? $29 report (up to 1,000 strings): https://chinalaunchkit.com/checker.html');
}
process.exit(issues.some(i=>i.sev==='high'||i.sev==='medium'||(strict&&(i.sev==='low'||i.sev==='warning')))?1:0);
