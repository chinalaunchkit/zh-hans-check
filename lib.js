// zh-hans-check core logic, shared with https://chinalaunchkit.com/checker.html
// Traditional-only character table (2842 chars) derived from ICU Traditional-Simplified
// transliteration data (Unicode/ICU, Unicode License V3; see THIRD_PARTY_NOTICES.md),
// minus characters that are also valid Simplified in some words (乾隆, 著名, 瞭望, 慰藉, 哪吒...).
const TRAD="㠏㩜䊷䋙䋻䝼䬗䯀䰾䱽䲁䶧丟並亂亙亞佇佈佔併來侖侶侷俁係俔俠俬倀倆倈倉個們倖倣倫偉側偵偽傑傖傘備傢傭傯傳傴債傷傾僂僅僇僉僑僕僞僥僨僱價儀儂億儈儉儐儔儕儘償優儲儷儸儺儻儼兇兌兒兗內兩冊冪凈凍凜凱別刪剄則剋剎剗剛剝剮剴創剷劃劇劉劊劌劍劏劑劚勁動勗務勛勝勞勢勩勱勳勵勸勻匭匯匱區協卹卻厙厠厭厲厴參叄叢吢吳吶呂咷咼員唄唚唸問啓啞啟啢喎喚喨喪喫喬單喲嗆嗇嗊嗎嗚嗩嗶嘆嘍嘔嘖嘗嘜嘩嘮嘯嘰嘵嘸嘽噓噚噝噠噥噦噯噲噴噸噹嚀嚇嚌嚐嚕嚙嚥嚦嚨嚮嚲嚳嚴嚶囀囁囂囅囈囉囍囑囓囪圇國圍園圓圖團垵埡埰執堅堊堖堝堯報場塊塋塏塒塗塚塢塤塵塹墊墜墮墳墻墾壇壋壎壓壘壙壚壜壞壟壠壢壩壯壺壼壽夠夢夥夾奐奧奩奪奬奮奼妝姍姦姪娛婁婦婭媧媯媼媽嫋嫗嫵嫻嫿嬀嬈嬋嬌嬙嬝嬡嬤嬪嬰嬸孃孌孫學孿宮寢實寧審寫寬寵寶尅將專尋對導尷屆屍屓屜屢層屨屬岡峴島峽崍崑崗崙崢崬嵐嶁嶄嶇嶔嶗嶠嶢嶧嶮嶴嶸嶺嶼巋巒巔巖巰帥師帳帶幀幃幗幘幟幣幫幬幹幾庫廁廂廄廈廚廝廟廠廡廢廣廩廬廳廻弒弔弳張強彆彈彌彎彙彞彥彿後徑從徠復徬徹恆恥悅悞悳悵悶悽惡惱惲惻愛愜愨愴愷愾慄慇態慍慘慚慟慣慤慪慫慮慳慶慼慾憂憊憐憑憒憚憤憫憮憲憶懃懇應懌懍懞懟懣懨懮懲懶懷懸懺懼懾戀戇戔戧戩戰戱戲戶拋挩挾捨捫捲掃掄掗掙掛採揀揚換揮搆損搖搗搥搧搨搵搶搾摀摑摜摟摯摳摶摺摻撈撏撐撓撚撝撟撢撣撥撫撲撳撻撾撿擁擄擇擊擋擓擔據擠擣擬擯擰擱擲擴擷擺擻擼擾攄攆攏攔攖攙攛攜攝攢攣攤攪攬敗敘敵數斂斃斕斬斷於昇時晉晝暈暉暘暢暫暱曄曆曇曉曏曖曠曨曬書會朧東枒柵桿梔梘條梟梲棄棖棗棟棧棲棶椏楊楓楨業極榖榪榮榲榿構槍槓槖槤槧槨槳樁樂樅樑樓標樞樣樸樹樺橈橋機橢橫檁檉檔檜檝檟檢檣檮檯檳檸檻櫃櫓櫚櫛櫝櫞櫟櫥櫧櫨櫪櫫櫬櫱櫳櫸櫺櫻欄權欏欒欖欞欵欽歎歐歛歟歡歲歷歸歿殘殞殤殨殫殮殯殰殲殺殼毀毆毬毿氂氈氌氣氫氬氳氹氾汎汙決沍沒沖況洩洶浹涇涼淒淚淥淨淪淵淶淺渙減渦測渾湊湞湧湯溈準溝溫溼滄滅滌滎滬滯滲滷滸滻滾滿漁漚漢漣漬漲漵漸漿潁潑潔潙潛潤潯潰潷潿澀澆澇澗澠澤澦澩澮澱濁濃濕濘濟濤濫濬濰濱濺濼濾瀅瀆瀇瀉瀋瀏瀕瀘瀝瀟瀠瀦瀧瀨瀰瀲瀾灃灄灑灕灘灝灠灣灤灧災為烏烴無煉煒煙煢煥煩煬煱熅熒熗熱熲熾燁燄燈燉燐燒燙燜營燦燬燭燴燶燻燼燾燿爍爐爛爭爲爺爾牀牆牋牘牽犖犢犧狀狹狽猙猶猻獁獃獄獅獎獨獪獫獮獰獱獲獵獷獸獺獻獼玀現琺琿瑋瑒瑣瑤瑩瑪瑯瑲璉璣璦璫環璽瓊瓏瓔瓚甌甕產産畝畢畫異當疇疊痀痙痠痾瘂瘋瘍瘓瘞瘡瘧瘮瘲瘺瘻療癆癇癉癒癘癟癡癢癤癥癧癩癬癭癮癰癱癲發皁皚皰皸皺盃盜盞盡監盤盧盪眞眥眾睏睜睞睪瞇瞘瞜瞞瞶瞼矓矚矯砲硏硜硤硨硯碩碭碸確碼磑磚磣磧磯磽礆礎礙礡礦礪礫礬礮礱祕祿禍禎禕禡禦禪禮禰禱禿秈稅稈稏稜稟種稱穀穌積穎穠穡穢穩穫穭窩窪窮窯窵窶窺竄竅竇竈竊竪競筆筍筧筴箇箋箎箏箝節範築篋篔篤篩篳簀簆簍簞簡簣簫簷簹簽簾籃籌籐籙籜籟籠籤籩籪籬籮籲粧粵糝糞糧糰糲糴糶糹糾紀紂約紅紆紇紈紉紋納紐紓純紕紖紗紘紙級紛紜紝紡紬紮細紱紲紳紵紹紺紼紿絀終絃組絅絆絎結絕絛絝絞絡絢給絨絰統絲絳絶絹綁綃綆綈綉綌綏綐綑經綜綞綠綢綣綫綬維綯綰綱網綳綴綵綸綹綺綻綽綾綿緄緇緊緋緑緒緓緔緗緘緙線緝緞締緡緣緦編緩緬緯緱緲練緶緹緻縈縉縊縋縐縑縕縗縛縝縞縟縣縧縫縭縮縱縲縳縴縵縶縷縹總績繃繅繆繒織繕繚繞繡繢繩繪繫繭繮繯繰繳繸繹繼繽繾繿纈纊續纍纏纓纔纖纘纜缽罈罌罎罣罰罵罷羅羆羈羋羣羥羨義羶習翫翹翺耬耮聖聞聯聰聲聳聵聶職聹聽聾肅脅脈脛脣脫脹腎腖腡腦腫腳腸膃膚膠膩膽膾膿臉臍臏臘臚臟臠臢臥臨臺與興舉舊舖艙艤艦艫艱艷芻苧茲荊荳莊莖莢莧菓華菸萇萊萬萵葉葒葤葦葯葷蒐蒓蒔蒞蒼蓀蓆蓋蓮蓯蓽蔔蔞蔣蔥蔦蔭蔴蕁蕆蕎蕒蕓蕕蕘蕢蕩蕪蕭蕷薀薈薊薌薑薔薘薟薦薩薳薴薺藍藎藝藥藪藴藶藷藹藺蘄蘆蘇蘊蘋蘚蘞蘢蘭蘺蘿虆處虛虜號虧虯蛺蛻蜆蝕蝟蝦蝨蝸螄螞螢螮螻螿蟄蟈蟎蟣蟬蟯蟲蟶蟻蠅蠆蠍蠐蠑蠔蠟蠣蠧蠨蠱蠶蠻衆衊術衚衛衝袞袴裊裏補裝裡製複褌褘褲褳褸褻襇襏襖襝襠襤襪襬襯襲覈見覎規覓視覘覡覥覦親覬覯覲覷覺覽覿觀觴觶觸訁訂訃計訊訌討訐訒訓訕訖託記訛訝訟訢訣訥訩訪設許訴訶診註証詁詆詎詐詒詔評詖詗詘詛詞詠詡詢詣試詩詫詬詭詮詰話該詳詵詼詿誄誅誆誇誌認誑誒誕誘誚語誠誡誣誤誥誦誨說説誰課誶誹誼誾調諂諄談諉請諍諏諑諒論諗諛諜諝諞諡諢諤諦諧諫諭諮諱諳諶諷諸諺諼諾謀謁謂謄謅謊謎謐謔謖謗謙謚講謝謠謡謨謫謬謭謳謹謾譁譅證譎譏譖識譙譚譜譟譫譯議譴護譸譽譾讀變讌讎讒讓讕讖讚讜讞豈豎豐豔豬豶貍貓貙貝貞貟負財貢貧貨販貪貫責貯貰貲貳貴貶買貸貺費貼貽貿賀賁賂賃賄賅資賈賊賑賒賓賕賙賚賜賞賠賡賢賣賤賦賧質賫賬賭賰賴賵賸賺賻購賽賾贄贅贇贈贊贋贍贏贐贓贔贖贗贛贜赬趕趙趨趲跡跼踐踡踰踴蹌蹕蹟蹣蹤蹧蹺躂躉躊躋躍躑躒躓躕躚躡躥躦躪軀車軋軌軍軑軒軔軛軟軤軫軲軸軹軺軻軼軾較輅輇輈載輊輒輓輔輕輛輜輝輞輟輥輦輩輪輬輯輳輸輻輾輿轀轂轄轅轆轉轍轎轔轝轟轡轢轤辦辭辮辯農迴逕這連週進遊運過達違遙遜遞遠適遯遲遷選遺遼邁還邇邊邏邐郟郵鄆鄉鄒鄔鄖鄧鄭鄰鄲鄴鄶鄺酇酈醃醖醜醞醫醬醱醼釀釁釃釅釋釐釒釓釔釕釗釘釙針釣釤釦釧釩釵釷釹釺鈀鈁鈃鈄鈈鈉鈍鈎鈐鈑鈒鈔鈕鈞鈣鈥鈦鈧鈮鈰鈳鈴鈷鈸鈹鈺鈽鈾鈿鉀鉅鉈鉉鉋鉍鉑鉕鉗鉚鉛鉞鉢鉤鉦鉬鉭鉶鉸鉺鉻鉿銀銃銅銍銑銓銖銘銚銛銜銠銣銥銦銨銩銪銫銬銱銲銳銷銹銻銼鋁鋃鋅鋇鋌鋏鋒鋙鋝鋟鋣鋤鋥鋦鋨鋩鋪鋭鋮鋯鋰鋱鋶鋸鋼錁錄錆錇錈錏錐錒錕錘錙錚錛錟錠錡錢錦錨錩錫錮錯録錳錶錸鍀鍁鍃鍆鍇鍈鍊鍋鍍鍔鍘鍚鍛鍠鍤鍥鍩鍬鍰鍵鍶鍺鍾鎂鎄鎇鎊鎔鎖鎗鎘鎚鎛鎡鎢鎣鎦鎧鎩鎪鎬鎮鎰鎲鎳鎵鎸鎿鏃鏇鏈鏌鏍鏐鏑鏗鏘鏜鏝鏞鏟鏡鏢鏤鏨鏰鏵鏷鏹鏽鐃鐋鐐鐒鐓鐔鐘鐙鐝鐠鐦鐧鐨鐫鐮鐲鐳鐵鐶鐸鐺鐿鑄鑊鑌鑑鑒鑔鑕鑞鑠鑣鑥鑭鑰鑱鑲鑷鑹鑼鑽鑾鑿钁長門閂閃閆閈閉開閌閎閏閑閒間閔閘閡関閣閥閧閨閩閫閬閭閱閲閶閹閻閼閽閾閿闃闆闇闈闊闋闌闍闐闒闓闔闕闖闘關闞闠闡闢闤闥阨陘陝陞陣陰陳陸陽隄隉隊階隕際隨險隱隴隸隻雋雖雙雛雜雞離難雲電霑霢霧霽靂靄靈靚靜靦靨靷鞀鞏鞝鞽韁韃韉韋韌韍韓韙韜韞韮韻響頁頂頃項順頇須頊頌頎頏預頑頒頓頗領頜頡頤頦頭頮頰頲頴頷頸頹頻頽顆題額顎顏顒顓顔願顙顛類顢顥顧顫顬顯顰顱顳顴風颭颮颯颱颳颶颸颺颻颼飀飄飆飈飛飠飢飣飥飩飪飫飭飯飲飴飼飽飾飿餃餄餅餉養餌餎餏餑餒餓餕餖餘餚餛餜餞餡館餬餱餳餵餶餷餺餼餽餾餿饁饃饅饈饉饊饋饌饑饒饗饜饞饢馬馭馮馱馳馴馹駁駐駑駒駔駕駘駙駛駝駟駡駢駭駰駱駸駿騁騂騅騌騍騎騏騖騙騤騧騫騭騮騰騶騷騸騾驀驁驂驃驄驅驊驌驍驏驕驗驚驛驟驢驤驥驦驪驫骯髏髒體髕髖髮鬀鬆鬍鬚鬢鬥鬧鬨鬩鬭鬮鬱魎魘魚魛魢魨魯魴魷魺鮁鮃鮊鮋鮍鮎鮐鮑鮒鮓鮚鮜鮝鮞鮦鮪鮫鮭鮮鮳鮶鮺鯀鯁鯇鯉鯊鯒鯔鯕鯖鯛鯝鯡鯢鯤鯧鯨鯪鯫鯰鯴鯷鯽鯿鰁鰂鰃鰈鰉鰍鰏鰐鰒鰓鰜鰟鰠鰣鰥鰨鰩鰭鰮鰱鰲鰳鰵鰷鰹鰺鰻鰼鰾鱂鱅鱈鱉鱒鱔鱖鱗鱘鱝鱟鱠鱣鱤鱧鱨鱭鱯鱷鱸鱺鳥鳧鳩鳬鳲鳳鳴鳶鳾鴆鴇鴉鴒鴕鴛鴝鴞鴟鴣鴦鴨鴯鴰鴴鴷鴻鴿鵁鵂鵃鵐鵑鵒鵓鵜鵝鵠鵡鵪鵬鵮鵯鵲鵷鵾鶄鶇鶉鶊鶓鶖鶘鶚鶡鶥鶩鶪鶬鶯鶲鶴鶹鶺鶻鶼鷀鷁鷂鷄鷈鷊鷓鷖鷗鷙鷚鷥鷦鷫鷯鷲鷳鷸鷹鷺鷽鷿鸂鸇鸌鸏鸕鸘鸚鸛鸝鸞鹵鹹鹺鹼鹽麗麤麥麩麯麵麼麽黃黌點黨黲黴黶黷黽黿鼇鼈鼉鼕鼴齊齋齎齏齒齔齕齗齙齜齟齠齡齣齦齧齩齪齬齲齶齷龍龎龐龔龕龜";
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
function stripLocaleRoot(obj){
 const keys=Object.keys(obj);
 if(keys.length===1&&obj[keys[0]]&&typeof obj[keys[0]]==="object"&&!Array.isArray(obj[keys[0]]))return obj[keys[0]];
 return obj;
}
function checkObject(srcObj,tgtObj,opts={}){
 const allow=new Set((opts.allow||[]).map(x=>x.toLowerCase()));
 if(opts.stripLocaleRoot){srcObj=stripLocaleRoot(srcObj);tgtObj=stripLocaleRoot(tgtObj)}
 const src=flatten(srcObj),tgt=flatten(tgtObj);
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
function checkJson(srcText,tgtText,opts={}){
 let src,tgt;
 try{src=JSON.parse(srcText)}catch(e){return [{sev:"high",msg:"Source JSON does not parse: "+e.message}]}
 try{tgt=JSON.parse(tgtText)}catch(e){return [{sev:"high",msg:"Translation JSON does not parse: "+e.message}]}
 return checkObject(src,tgt,opts);
}
// Minimal YAML subset for locale files (Rails / vue-i18n style): nested
// mappings by indentation, plain/single/double-quoted scalars, block
// scalars (| and >), lists of scalars, comments, anchors/aliases for
// scalars. No dependencies. Not a general YAML parser.
function parseYaml(text){
 const lines=text.replace(/\r\n?/g,"\n").split("\n");
 const anchors={};
 let i=0;
 function stripComment(s){
  let q=null;
  for(let j=0;j<s.length;j++){
   const c=s[j];
   if(q){if(c===q&&s[j-1]!=="\\")q=null}
   else if(c==='"'||c==="'")q=c;
   else if(c==="#"&&(j===0||/\s/.test(s[j-1])))return s.slice(0,j).replace(/\s+$/,"");
  }
  return s.replace(/\s+$/,"");
 }
 function scalar(raw){
  raw=raw.trim();
  const anchor=raw.match(/^&([\w-]+)\s+(.*)$/);
  if(anchor){const v=scalar(anchor[2]);anchors[anchor[1]]=v;return v}
  if(raw.startsWith("*"))return anchors[raw.slice(1)]??raw;
  if(raw.length>=2&&raw[0]==='"'&&raw.endsWith('"')){
   try{return JSON.parse(raw)}catch(e){return raw.slice(1,-1)}
  }
  if(raw.length>=2&&raw[0]==="'"&&raw.endsWith("'"))return raw.slice(1,-1).replace(/''/g,"'");
  if(raw==="~"||raw==="null"||raw==="Null"||raw==="NULL")return "";
  return raw;
 }
 function blockScalar(indicator,parentIndent){
  const folded=indicator.startsWith(">");
  const parts=[];let blockIndent=null;
  while(i<lines.length){
   const line=lines[i];
   if(line.trim()){
    const ind=line.match(/^ */)[0].length;
    if(blockIndent===null)blockIndent=ind;
    if(ind<blockIndent||ind<=parentIndent)break;
    parts.push(line.slice(blockIndent));
   }else parts.push("");
   i++;
  }
  while(parts.length&&parts[parts.length-1]==="")parts.pop();
  return folded?parts.join(" ").replace(/ +/g," "):parts.join("\n");
 }
 function parseBlock(minIndent){
  let obj=null,list=null;
  while(i<lines.length){
   const rawLine=lines[i];
   if(!rawLine.trim()||rawLine.trim().startsWith("#")||rawLine.trim()==="---"){i++;continue}
   const indent=rawLine.match(/^ */)[0].length;
   if(indent<minIndent)break;
   const content=stripComment(rawLine.slice(indent));
   if(content.startsWith("- ")||content==="-"){
    if(list===null){list=[];obj=null}
    const item=content.slice(1).trim();
    i++;
    if(item===""||/^[^\s:][^:]*:(\s|$)/.test(item)){
     // list of mappings: rewind one synthetic line is complex; treat nested block
     const nested=item?parseBlock(indent+2):parseBlock(indent+1);
     list.push(item?Object.assign({},nested):nested);
    }else list.push(scalar(item));
    continue;
   }
   const m=content.match(/^("(?:[^"\\]|\\.)*"|'[^']*'|[^:]+?):(?:\s+(.*))?$/);
   if(!m)throw new Error("cannot parse YAML line: "+rawLine.trim());
   if(obj===null){obj={};list=null}
   let key=m[1].trim();
   if(key.startsWith('"')){try{key=JSON.parse(key)}catch(e){key=key.slice(1,-1)}}
   else if(key.startsWith("'"))key=key.slice(1,-1).replace(/''/g,"'");
   const rest=(m[2]||"").trim();
   i++;
   if(rest==="|"||rest===">"||rest==="|-"||rest===">-"||rest==="|+"||rest===">+"){
    obj[key]=blockScalar(rest,indent);
   }else if(rest===""){
    // nested mapping/list, or empty value
    let j=i;
    while(j<lines.length&&(!lines[j].trim()||lines[j].trim().startsWith("#")))j++;
    if(j<lines.length&&lines[j].match(/^ */)[0].length>indent)obj[key]=parseBlock(indent+1);
    else obj[key]="";
   }else if(rest.startsWith("{")&&rest.endsWith("}")){
    try{obj[key]=JSON.parse(rest)}catch(e){obj[key]=scalar(rest)}
   }else if(rest.startsWith("[")&&rest.endsWith("]")){
    try{obj[key]=JSON.parse(rest)}catch(e){obj[key]=rest.slice(1,-1).split(",").map(x=>scalar(x))}
   }else{
    const anchorOnly=rest.match(/^&([\w-]+)$/);
    if(anchorOnly){
     let j=i;
     while(j<lines.length&&(!lines[j].trim()||lines[j].trim().startsWith("#")))j++;
     const v=(j<lines.length&&lines[j].match(/^ */)[0].length>indent)?parseBlock(indent+1):"";
     anchors[anchorOnly[1]]=v;obj[key]=v;
    }else obj[key]=scalar(rest);
   }
  }
  return list!==null?list:(obj||{});
 }
 const result=parseBlock(0);
 if(Array.isArray(result))throw new Error("top level is a list, expected a mapping of locale keys");
 return result;
}
function checkYaml(srcText,tgtText,opts={}){
 let src,tgt;
 try{src=parseYaml(srcText)}catch(e){return [{sev:"high",msg:"Source YAML does not parse: "+e.message}]}
 try{tgt=parseYaml(tgtText)}catch(e){return [{sev:"high",msg:"Translation YAML does not parse: "+e.message}]}
 return checkObject(src,tgt,{...opts,stripLocaleRoot:true});
}
module.exports={check,checkJson,checkYaml,parseYaml,placeholders,flatten};
