// zh-hans-check core logic, shared with https://chinalaunchkit.com/checker.html
const TRAD="愛礙奧壩罷擺敗頒辦幫寶報貝備輩幣畢閉邊變標錶別賓濱餅並撥剝補參殘蠶慘燦倉蒼艙層產嘗償廠暢鈔車徹塵陳襯稱撐誠懲遲齒恥沖蟲寵籌醜處觸傳創瘡辭詞賜聰從叢竄錯達帶貸擔單膽誕彈當黨導島禱盜燈鄧敵滌遞點墊澱釣調疊釘頂訂丟東動棟凍鬥讀賭獨篤端斷緞鍛隊對兌噸鈍奪墮訛鵝額惡餓爾餌貳發罰髮範販飯訪飛費廢紛墳奮憤豐風楓瘋縫馮鳳膚輻撫輔婦復負訃複蓋幹趕岡鋼崗閣個給溝構購夠顧颳掛關觀館慣貫廣歸龜規詭櫃貴國過還漢號鶴橫轟紅後壺戶護滬華畫劃話懷壞歡環緩換喚煥黃謊揮輝迴毀匯彙會諱繪夥獲禍貨機積績擊雞飢跡際劑濟繼紀記夾價駕殲監堅間艱簡撿鹼見艦劍賤踐鍵鑒鑑將漿講獎槳醬膠澆驕嬌攪腳鉸較轎階節潔結屆盡進勁荊莖驚經競淨徑痙靜糾舊舉據劇懼捲決絕覺軍駿開凱殼課懇墾摳庫褲誇塊寬礦況擴闊來賴蘭攔欄藍覽懶爛濫勞撈樂淚類籬離裡禮麗歷厲勵礪隸連蓮聯廉憐簾臉練鏈涼糧兩諒輛遼療瞭臨鄰靈齡鈴領劉龍籠聾攏壟樓摟蘆爐盧鹵陸錄慮濾綠巒亂掄輪倫論羅蘿鑼籮邏絡駱媽馬罵買麥賣脈滿貓錨貿麼沒門悶們夢彌謎覓綿麵廟滅閩鳴銘謬謀畝納難腦惱鬧內擬膩釀鳥聶攝寧擰濘紐鈕農濃膿瘧諾歐毆嘔盤龐拋賠噴闢飄頻貧蘋憑潑頗撲僕譜齊騎啟氣棄訖遷簽牽鉛謙錢潛淺譴強牆薔搶繞橋喬竅竊親欽寢輕傾請慶窮區軀驅趨權勸卻鵲確讓饒擾熱認紉榮絨軟銳閏潤灑薩賽傘喪騷掃澀殺紗篩曬傷賞燒紹賒捨設社誰審腎滲聲繩勝聖師獅濕詩屍時實識駛勢飾試視諡適釋壽獸書輸樞贖屬術樹豎數帥雙稅順說碩絲飼鬆聳頌訟蘇訴肅雖隨歲孫損筍縮鎖臺態攤灘壇譚談嘆湯濤討騰題體條貼鐵廳聽銅統頭圖塗團頹託脫馱橢襪彎灣頑萬網為違圍韋偉偽緯衛謂餵溫聞紋穩問渦窩臥烏無蕪吳務霧誤襲錫習戲細狹蝦嚇纖閒鹹賢銜顯險獻縣現線憲餡羨鄉詳響項蕭簫瀟銷曉脅諧寫謝瀉蟹釁興兇洶繡鏽須虛噓許敘緒續軒懸選絢學勳詢訓訊遜壓鴉啞亞訝煙閹淹嚴顏鹽驗厭彥諺豔揚陽楊養癢樣搖謠藥鑰耀爺頁葉業謁醫遺儀譯異藝憶億義議誼陰蔭銀飲隱癮應鷹營螢蠅贏穎優憂郵猶遊誘於漁娛餘語與嶼禦鬱預諭員圓緣遠願約躍閱雲勻運蘊暈醞雜災載贊臟鑿棗竈則擇澤賊贈詐齋債佔戰棧綻張帳賬脹障趙這摺針偵診鎮陣爭徵掙睜錚鄭證隻織職執紙摯緻滯製質擲眾種腫週皺驟豬諸燭囑矚貯鑄築專轉磚賺莊裝壯狀墜綴贅諄準濁總縱鄒組鑽嗎尋檢級計該長魚";
const TRADSET=new Set(TRAD);
function placeholders(s){
 const out=[];let x=s.replace(/%%/g,"");
 x=x.replace(/\$\{\s*([A-Za-z0-9_.-]+)[^}]*\}/g,(m,n)=>{out.push("${"+n+"}");return " "});
 x=x.replace(/\{\{\s*([A-Za-z0-9_.-]+)[^}]*\}\}/g,(m,n)=>{out.push("{{"+n+"}}");return " "});
 x=x.replace(/%\{\s*([A-Za-z0-9_.-]+)\s*\}/g,(m,n)=>{out.push("%{"+n+"}");return " "});
 x=x.replace(/%\(([A-Za-z0-9_.-]+)\)[sdif]/g,(m,n)=>{out.push("%("+n+")");return " "});
 x=x.replace(/\{\s*([A-Za-z0-9_.-]+)(?:\s*,[^}]*)?\}/g,(m,n)=>{out.push("{"+n+"}");return " "});
 x=x.replace(/%(?:\d+\$)?[-+0,#]*\d*(?:\.\d+)?[sdifFeEgGxXoc@]/g,m=>{out.push(m);return " "});
 x.replace(/(?:^|[^A-Za-z0-9_]):([A-Za-z_][A-Za-z0-9_]*)/g,(m,n)=>{out.push(":"+n);return m});
 x.replace(/\$([A-Za-z_][A-Za-z0-9_]*)/g,(m,n)=>{out.push("$"+n);return m});
 return out.sort().join(" ")}
function htmlTags(s){return (s.match(/<\/?([A-Za-z][A-Za-z0-9-]*)/g)||[]).map(x=>x.replace(/[<>/]/g,"").toLowerCase()).sort().join(" ")}
function trimLines(a){while(a.length&&!a[a.length-1].trim())a.pop();return a}
const OKWORDS=new Set(["app","pdf","api","url","ok","ai","ios","android","windows","mac","macos","google","apple","microsoft","wifi","usb","html","css","json","csv","id","ip","tv","pc","qr","sms","email","github","youtube","facebook","instagram","twitter","linkedin","whatsapp","wechat","alipay","paypal","stripe","visa","mastercard","pro","plus","max","mini","ultra","lite","beta","alpha","vip","gps","nfc","bluetooth","hdmi","cpu","gpu","ram","ssd","led","oled","usb-c","type-c","wi-fi","e-mail","online","offline","web","http","https","www","com","net","org","io","ai-powered"]);
function checkPair(s,t,label,issues,allow){
  if(s.trim()&&!t.trim()){issues.push({sev:"high",msg:`${label}: missing translation for "${s.trim()}"`});return}
  if(!t.trim())return;
  if(s.trim()&&placeholders(s)!==placeholders(t))issues.push({sev:"high",msg:`${label}: placeholder mismatch — source [${placeholders(s)||"none"}], translation [${placeholders(t)||"none"}]. This can break formatting at runtime.`});
  if(s.trim()&&htmlTags(s)!==htmlTags(t))issues.push({sev:"medium",msg:`${label}: HTML tag mismatch — source [${htmlTags(s)||"none"}], translation [${htmlTags(t)||"none"}].`});
  if(s.trim()&&s.trim()===t.trim()&&/[A-Za-z]{3,}/.test(s)&&/\s/.test(s.trim()))issues.push({sev:"medium",msg:`${label}: translation is identical to source — possibly untranslated: "${s.trim()}"`});
  const nl=x=>(x.match(/\\n|\n/g)||[]).length;
  if(s&&nl(s)!==nl(t))issues.push({sev:"medium",msg:`${label}: line-break count differs — source ${nl(s)}, translation ${nl(t)}.`});
  if(s&&((/^\s/.test(s)!==/^\s/.test(t))||(/\s$/.test(s)!==/\s$/.test(t))))issues.push({sev:"low",msg:`${label}: leading/trailing whitespace differs from source.`});
  const trad=[...new Set([...t].filter(c=>TRADSET.has(c)))];
  if(trad.length)issues.push({sev:"medium",msg:`${label}: Traditional Chinese character(s) in Simplified text: ${trad.join(" ")}`});
  if(/[\u4e00-\u9fff][,.!?;:]/.test(t))issues.push({sev:"low",msg:`${label}: half-width punctuation after Chinese text — use full-width ，。！？`});
  const stripped=t.replace(/https?:\/\/\S+/g,"").replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,"").replace(/\$\{[^}]*\}/g,"").replace(/\{\{[^}]*\}\}/g,"").replace(/%\{[^}]*\}/g,"").replace(/%\([^)]*\)[sdif]/g,"").replace(/\{[^}]*\}/g,"").replace(/%(?:\d+\$)?[-+0,#]*\d*(?:\.\d+)?[sdifFeEgGxXoc@]/g,"").replace(/<[^>]+>/g,"").replace(/\$[A-Za-z_][A-Za-z0-9_]*/g,"");
  const eng=(stripped.match(/[A-Za-z][A-Za-z-]{1,}/g)||[]).filter(w=>!OKWORDS.has(w.toLowerCase())&&!allow.has(w.toLowerCase()));
  if(eng.length)issues.push({sev:"medium",msg:`${label}: possible untranslated English residue: ${[...new Set(eng)].join(", ")}`});
}
function check(srcText,tgtText,opts={}){
 const allow=new Set((opts.allow||[]).map(x=>x.toLowerCase()));
 const src=trimLines(srcText.split("\n")), tgt=trimLines(tgtText.split("\n"));
 let issues=[];
 if(!tgt.some(x=>x.trim()))return [{sev:"prompt",msg:"No translation strings found — nothing to check."}];
 if(!src.some(x=>x.trim()))issues.push({sev:"warning",msg:"No source strings — placeholder and consistency checks skipped; translation scanned only."});
 else if(src.length!==tgt.length)issues.push({sev:"warning",msg:`Line counts differ — ${src.length} source vs ${tgt.length} translation. Lines are compared in order.`});
 const n=Math.max(src.length,tgt.length);
 for(let i=0;i<n;i++)checkPair(src[i]||"",tgt[i]||"",`Line ${i+1}`,issues,allow);
 const seen={};
 src.forEach((s,i)=>{const k=s.trim(),t=(tgt[i]||"").trim();if(k&&t){if(seen[k]&&seen[k]!==t)issues.push({sev:"medium",msg:`Inconsistent translation for "${k}": "${seen[k]}" vs "${t}".`});else if(!seen[k])seen[k]=t}});
 return issues;
}
function flatten(obj,prefix="",out={}){
 for(const [k,v] of Object.entries(obj)){
  const key=prefix?prefix+"."+k:k;
  if(v&&typeof v==="object"&&!Array.isArray(v))flatten(v,key,out);
  else out[key]=Array.isArray(v)?v.join("\n"):String(v==null?"":v);
 }
 return out;
}
function checkJson(srcText,tgtText,opts={}){
 const allow=new Set((opts.allow||[]).map(x=>x.toLowerCase()));
 let src,tgt;
 try{src=flatten(JSON.parse(srcText))}catch(e){return [{sev:"high",msg:"Source JSON does not parse: "+e.message}]}
 try{tgt=flatten(JSON.parse(tgtText))}catch(e){return [{sev:"high",msg:"Translation JSON does not parse: "+e.message}]}
 let issues=[];
 const srcKeys=Object.keys(src),tgtKeys=Object.keys(tgt);
 let translated=0;
 for(const k of srcKeys){
  if(!(k in tgt)){issues.push({sev:"high",msg:`Key "${k}": missing in translation (missing key).`});continue}
  if(tgt[k].trim())translated++;
  checkPair(src[k],tgt[k],`Key "${k}"`,issues,allow);
 }
 for(const k of tgtKeys)if(!(k in src))issues.push({sev:"warning",msg:`Key "${k}": present in translation but not in source (extra/orphan key).`});
 const seen={};
 for(const k of srcKeys){const s=src[k].trim(),t=(tgt[k]||"").trim();if(s&&t){if(seen[s]&&seen[s]!==t)issues.push({sev:"medium",msg:`Inconsistent translation for "${s}": "${seen[s]}" vs "${t}".`});else if(!seen[s])seen[s]=t}}
 issues.coverage=srcKeys.length?Math.round(translated/srcKeys.length*100):100;
 issues.totalKeys=srcKeys.length;issues.translatedKeys=translated;
 return issues;
}
module.exports={check,checkJson,placeholders,flatten};
