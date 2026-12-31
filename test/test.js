const assert=require('assert');
const {check}=require('../lib.js');
let r=check('Hi {name}','你好 {name}。');
assert.strictEqual(r.length,0,'clean pair');
r=check('Hi {name} %d','你好 {user}');
assert.ok(r.some(i=>i.sev==='high'),'placeholder mismatch high');
r=check('Settings','設置');
assert.ok(r.some(i=>i.msg.includes('Traditional')),'traditional flagged');
r=check('Shipped.','已发货, 请查收.');
assert.ok(r.some(i=>i.sev==='low'),'half-width low');
r=check('Save changes','Save 更改');
assert.ok(r.some(i=>i.msg.includes('English residue')),'english residue');
r=check('Settings\nSettings','设置\n设定');
assert.ok(r.some(i=>i.msg.includes('Inconsistent')),'inconsistent');
r=check('Settings\nDelete','设置');
assert.ok(r.some(i=>i.msg.includes('missing')),'missing translation');
console.log('All tests passed.');
// --- v0.2 additions ---
const {checkJson}=require('../lib.js');
r=checkJson('{"a":{"b":"Hi {name}","c":"Settings","d":"Delete account"}}','{"a":{"b":"你好 {user}","c":"設置"},"extra":"x"}');
assert.ok(r.some(i=>i.msg.includes('missing key')),'json missing key');
assert.ok(r.some(i=>i.msg.includes('extra/orphan')),'json extra key');
assert.ok(r.some(i=>i.msg.includes('placeholder mismatch')),'json placeholder');
assert.strictEqual(r.coverage,67,'coverage 2/3');
r=check('Read the <a>terms</a> now','现在阅读条款');
assert.ok(r.some(i=>i.msg.includes('HTML tag')),'html drift');
r=check('Delete your account now','Delete your account now');
assert.ok(r.some(i=>i.msg.includes('identical to source')),'identical untranslated');
r=check('Open BrandName settings','打开 BrandName 设置',{allow:['BrandName']});
assert.ok(!r.some(i=>i.msg.includes('English residue')),'allowlist suppresses brand');
r=check('%(count)d items for %{name} and $user','%(count)d 件，%{name}，$user');
assert.ok(!r.some(i=>i.sev==='high'),'python/ruby/dollar placeholders ok');
r=check('Version 1.0 is ready','版本 1.0 已就绪。');
assert.strictEqual(r.length,0,'version number no false positive');
console.log('v0.2 tests passed.');
// --- v0.3 additions: expanded Traditional table + YAML ---
const {checkYaml,parseYaml}=require('../lib.js');
// newly covered Traditional characters (not in the old 903 table)
for(const t of ['場地','財務','手冊','測試','側面','採購','滄桑','廁所','擋住','檔案','蕩漾','紡織','槓桿']){
  r=check('x',t);
  assert.ok(r.some(i=>i.msg.includes('Traditional')),t+' flagged as Traditional');
}
// false positives: valid Simplified text must not be flagged
for(const t of ['社区端正廉洁','淹没耀眼的螃蟹','障碍','著名','瞭望','乾隆','慰藉','哪吒','姊妹','跌跤','大阪','苎麻','俱全','设置已经完成。','欢迎回来，请查收。']){
  r=check('x',t);
  assert.ok(!r.some(i=>i.msg.includes('Traditional')),t+' not flagged');
}
// YAML: nested, quoted, block scalar, locale root stripping, missing key
const enY='en:\n  app:\n    title: "Welcome, {name}"\n    settings: Settings\n    delete: Delete account\n  greeting: |\n    Hello there\n    Welcome back\n';
const zhY='zh-CN:\n  app:\n    title: "欢迎，{user}"\n    settings: 設置\n  greeting: |\n    你好\n    欢迎回来\n';
r=checkYaml(enY,zhY);
assert.ok(r.some(i=>i.msg.includes('missing key')),'yaml missing key');
assert.ok(r.some(i=>i.msg.includes('placeholder mismatch')),'yaml placeholder');
assert.ok(r.some(i=>i.msg.includes('Traditional')),'yaml traditional');
assert.strictEqual(r.coverage,75,'yaml coverage 3/4');
assert.deepStrictEqual(parseYaml("a: 'it''s ok'\nb: [one, two]\nc: &x 锚点\nd: *x\n"),{a:"it's ok",b:['one','two'],c:'锚点',d:'锚点'});
r=checkYaml('en:\n  a: Hello {name}\n','zh-CN:\n  a: 你好 {name}。\n');
assert.strictEqual(r.length,0,'yaml clean pair');
console.log('v0.3 tests passed.');
// --- v0.4 additions ---
const {checkPo,checkCsv,checkSingle}=require('../lib.js');
// Traditional suggestion
r=check('Settings','設置');
assert.ok(r.some(i=>i.msg.includes('設→设')),'traditional suggestion');
// technical words / phrases not residue
r=check('Press Ctrl+S, status Not Found','按 Ctrl+S 保存，状态 Not Found');
assert.ok(!r.some(i=>i.msg.includes('English residue')),'ctrl/not-found not residue');
// glossary
r=check('Open Settings','打开设定',{glossary:{Settings:'设置'}});
assert.ok(r.some(i=>i.msg.includes('glossary term')),'glossary flagged');
r=check('Open Settings','打开设置',{glossary:{Settings:'设置'}});
assert.ok(!r.some(i=>i.msg.includes('glossary')),'glossary ok');
// PO
r=checkPo('msgid "Welcome {name}"\nmsgstr ""\n\nmsgid "Settings"\nmsgstr ""\n','msgid "Welcome {name}"\nmsgstr "欢迎 {user}"\n\nmsgid "Settings"\nmsgstr "設置"\n');
assert.ok(r.some(i=>i.msg.includes('placeholder mismatch')),'po placeholder');
assert.ok(r.some(i=>i.msg.includes('Traditional')),'po traditional');
// CSV key,source,translation
r=checkCsv('key,source,translation\nwelcome,"Welcome, {name}","欢迎，{user}"\nsettings,Settings,设置\n');
assert.ok(r.some(i=>i.msg.includes('placeholder mismatch')),'csv placeholder');
// single JSON scan: keys not scanned as English
r=checkSingle('{"cart":{"legacy":"购物车"},"settings":"设置"}','json');
assert.ok(!r.some(i=>i.msg.includes('English residue')),'single json keys not residue');
r=checkSingle('{"settings":"設置"}','json');
assert.ok(r.some(i=>i.msg.includes('Traditional')),'single json traditional');
console.log('v0.4 tests passed.');

// --- v0.5 bug-fix tests (formerly labelled v0.4.1) ---
const {parseYaml:py2}=require('../lib.js');
assert.strictEqual(checkSingle('\uFEFF{"a":"设置"}','json').length,0,'json BOM ok');
assert.ok(checkJson('"Hello"','"你好"').some(i=>i.msg.includes('top level')),'json string top error');
assert.strictEqual(checkJson('{"a":123,"b":true}','{"a":123,"b":true}').length,0,'non-string values skipped');
assert.ok(checkPo('msgid "%d item"\nmsgid_plural "%d items"\nmsgstr[0] ""\nmsgstr[1] ""','msgid "%d item"\nmsgid_plural "%d items"\nmsgstr[0] "%d 个"\nmsgstr[1] "个"').some(i=>i.msg.includes('plural form')),'po plural form checked');
assert.ok(checkPo('msgid "A"\nmsgstr ""','#, fuzzy\nmsgid "A"\nmsgstr "甲"').some(i=>i.msg.includes('fuzzy')),'po fuzzy warned');
assert.ok(checkCsv('key,source,translation\na,Hello,你好\na,Bye,再见').some(i=>i.msg.includes('duplicate CSV')),'csv duplicate warned');
assert.deepStrictEqual(py2('en:\n  items:\n    - name: Hello\n      desc: World\n'),{en:{items:[{name:'Hello',desc:'World'}]}},'yaml list of maps');
assert.ok(checkYaml('en:\n\ta: Hi','zh:\n\ta: 你好').some(i=>i.msg.includes('tab indentation')),'yaml tab error');
assert.strictEqual(check('Open SettingsPage','打开页面',{glossary:{Settings:'设置'}}).length,0,'glossary word boundary');
assert.strictEqual(check('At 12:30 meet :name','12:30 见 :name').length,0,'colon placeholder not residue');
console.log('v0.5 tests passed.');

// user-run fixes: identical-to-source reported once, not also as English residue
r=check('Delete account','Delete account');
assert.strictEqual(r.length,1,'identical reported once');
assert.ok(r[0].msg.includes('identical to source'),'identical msg');
// CLI: two translation files in different formats are scanned, not paired
const {execFileSync}=require('child_process');const fs2=require('fs');const os=require('os');const path2=require('path');
const td=fs2.mkdtempSync(path2.join(os.tmpdir(),'zhc-'));
fs2.writeFileSync(path2.join(td,'zh.json'),'{"settings":"设置"}');
fs2.writeFileSync(path2.join(td,'zh.yml'),'zh-CN:\n  settings: "设置"\n');
const out=execFileSync(process.execPath,[path2.join(__dirname,'..','bin','zh-hans-check.js'),path2.join(td,'zh.json'),path2.join(td,'zh.yml')],{encoding:'utf8'});
assert.ok(out.includes('No issues'),'two-format scan clean: '+out);
console.log('user-run tests passed.');
