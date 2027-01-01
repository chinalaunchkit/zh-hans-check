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
const OKWORDS=new Set(["app","pdf","api","url","ok","ai","ios","android","windows","mac","macos","google","apple","microsoft","wifi","usb","html","css","json","csv","id","ip","tv","pc","qr","sms","email","github","youtube","facebook","instagram","twitter","linkedin","whatsapp","wechat","alipay","paypal","stripe","visa","mastercard","pro","plus","max","mini","ultra","lite","beta","alpha","vip","gps","nfc","bluetooth","hdmi","cpu","gpu","ram","ssd","led","oled","usb-c","type-c","wi-fi","e-mail","online","offline","web","http","https","www","com","net","org","io","ai-powered","ctrl","shift","alt","enter","esc","escape","tab","cmd","command","option","fn","home","end","pageup","pagedown","insert","backspace","caps","lock","sdk","cli","ui","ux","os","xml","yaml","yml","svg","png","jpg","jpeg","gif","mp4","zip","utf-8","ascii","unicode","emoji","markdown","npm","node","javascript","typescript","python","java","linux","chrome","safari","firefox","edge","bluetooth","ethernet","vpn","dns","ssl","tls","oauth","jwt","sql","css3","html5","anthropic","openai","zlib","iphone","ipad","macbook","airpods","docker","kubernetes","gitlab","bitbucket","yarn","pnpm","webpack","vite","react","vue","angular","svelte","ubuntu","debian","fedora","playstation","xbox","nintendo","steam","spotify","netflix","amazon","ebay","shopify","wordpress","slack","discord","telegram","signal","zoom","notion","figma","canva","adobe","photoshop","excel","word","powerpoint","outlook","teams","onedrive","dropbox","icloud","opera","brave","tiktok","reddit","twitch","pinterest","snapchat","store","play"]);
const OKPHRASES=["App Store","Google Play","Microsoft Store","Play Store","Galaxy Store","Huawei AppGallery","Not Found","Bad Request","Internal Server Error","Forbidden","Unauthorized","Service Unavailable","Gateway Timeout","Ctrl+S","Ctrl+C","Ctrl+V","Ctrl+X","Ctrl+Z"];
// Common Traditional -> Simplified suggestions (suggestion only, never auto-fix;
// one-to-many conversions are deliberately left without a suggestion).
const TRADMAP={"設":"设","歡":"欢","檔":"档","場":"场","財":"财","務":"务","冊":"册","測":"测","試":"试","側":"侧","採":"采","購":"购","滄":"沧","廁":"厕","擋":"挡","蕩":"荡","紡":"纺","織":"织","槓":"杠","桿":"杆","門":"门","開":"开","關":"关","閉":"闭","頁":"页","選":"选","擇":"择","點":"点","擊":"击","輸":"输","刪":"删","儲":"储","載":"载","顯":"显","隱":"隐","編":"编","輯":"辑","檢":"检","視":"视","圖":"图","預":"预","覽":"览","發":"发","郵":"邮","帳":"账","號":"号","碼":"码","錄":"录","註":"注","買":"买","車":"车","訂":"订","單":"单","價":"价","錢":"钱","優":"优","會":"会","員":"员","積":"积","領":"领","兌":"兑","換":"换","歷":"历","語":"语","簡":"简","體":"体","國":"国","際":"际","區":"区","時":"时","間":"间","週":"周","謝":"谢","請":"请","問":"问","題":"题","幫":"帮","聯":"联","繫":"系","電":"电","話":"话","訊":"讯","備":"备","網":"网","絡":"络","連":"连","斷":"断","錯":"错","誤":"误","確":"确","認":"认","繼":"继","續":"续","啟":"启","動":"动","暫":"暂","頻":"频","樂":"乐","鏡":"镜","麥":"麦","風":"风","揚":"扬","聲":"声","螢":"荧","鍵":"键","盤":"盘","觸":"触","池":"池","藍":"蓝","無":"无","線":"线","飛":"飞","靜":"静","振":"振","響":"响","鈴":"铃","鬧":"闹","鐘":"钟","氣":"气","導":"导","廳":"厅","飯":"饭","機":"机","銀":"银","餘":"余","額":"额","轉":"转","據":"据","傳":"传","夾":"夹","權":"权","戶":"户","個":"个","資":"资","頭":"头","暱":"昵","稱":"称","簽":"签","於":"于","級":"级","裝":"装","卸":"卸","結":"结","內":"内","這":"这","裡":"里","麼":"么","為":"为","與":"与","將":"将","對":"对","從":"从","來":"来","過":"过","還":"还","進":"进","遠":"远","運":"运","達":"达","違":"违","遲":"迟","遷":"迁","遺":"遗","邊":"边","邏":"逻","郵":"邮","鄉":"乡","鄧":"邓","鄭":"郑","鄰":"邻","醫":"医","醬":"酱","釀":"酿","釋":"释","針":"针","釣":"钓","鈕":"钮","鈣":"钙","鈦":"钛","鈴":"铃","鉛":"铅","銀":"银","銅":"铜","銘":"铭","銳":"锐","銷":"销","鋁":"铝","鋅":"锌","鋒":"锋","鋼":"钢","錄":"录","錘":"锤","錢":"钱","錦":"锦","錫":"锡","錯":"错","鍊":"链","鍋":"锅","鍍":"镀","鍵":"键","鍾":"钟","鎖":"锁","鎮":"镇","鏡":"镜","鐵":"铁","鑄":"铸","鑰":"钥","長":"长","閃":"闪","閉":"闭","閑":"闲","間":"间","閣":"阁","閱":"阅","闊":"阔","闆":"板","關":"关","闡":"阐","陝":"陕","陣":"阵","陰":"阴","陳":"陈","陸":"陆","陽":"阳","隊":"队","階":"阶","際":"际","隨":"随","險":"险","隱":"隐","隸":"隶","隻":"只","雖":"虽","雙":"双","雜":"杂","雞":"鸡","離":"离","難":"难","雲":"云","霧":"雾","靈":"灵","靜":"静","靚":"靓","鞏":"巩","韌":"韧","韓":"韩","韻":"韵","頁":"页","頂":"顶","項":"项","順":"顺","須":"须","頌":"颂","預":"预","頑":"顽","頒":"颁","頓":"顿","領":"领","頭":"头","頰":"颊","頸":"颈","頻":"频","顆":"颗","額":"额","顏":"颜","願":"愿","類":"类","顧":"顾","顯":"显","風":"风","颱":"台","飄":"飘","飛":"飞","飯":"饭","飲":"饮","飼":"饲","飽":"饱","飾":"饰","餃":"饺","餅":"饼","養":"养","餓":"饿","餘":"余","館":"馆","饅":"馒","饋":"馈","饑":"饥","馬":"马","馮":"冯","馳":"驰","駐":"驻","駕":"驾","駛":"驶","駝":"驼","駿":"骏","騎":"骑","騙":"骗","騰":"腾","騷":"骚","驅":"驱","驕":"骄","驗":"验","驚":"惊","驛":"驿","驟":"骤","驢":"驴","體":"体","髒":"脏","髮":"发","鬆":"松","鬍":"胡","鬚":"须","鬥":"斗","鬧":"闹","鬱":"郁","魚":"鱼","魯":"鲁","鮮":"鲜","鯉":"鲤","鯊":"鲨","鯨":"鲸","鰻":"鳗","鱗":"鳞","鳥":"鸟","鳳":"凤","鳴":"鸣","鴨":"鸭","鴻":"鸿","鴿":"鸽","鵝":"鹅","鵬":"鹏","鶴":"鹤","鷹":"鹰","鹹":"咸","鹽":"盐","麗":"丽","麥":"麦","麵":"面","黃":"黄","點":"点","黨":"党","齊":"齐","齒":"齿","齡":"龄","龍":"龙","龜":"龟"};
const stripBom=t=>String(t).replace(/^\uFEFF/,'');
function numbersIn(x){const y=x.replace(/\$\{[^}]*\}/g," ").replace(/\{\{[^}]*\}\}/g," ").replace(/\{[^}]*\}/g," ").replace(/%(?:\d+\$)?[-+0,#]*\d*(?:\.\d+)?[sdifFeEgGxXoc@]/g," ").replace(/<[^>]+>/g," ");return (y.match(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g)||[]).map(n=>String(parseFloat(n.replace(/,/g,"")))).sort()}
function checkPair(s,t,label,issues,allow,opts={}){
  if(s.trim()&&!t.trim()){issues.push({sev:"high",msg:`${label}: missing translation for "${s.trim()}"`});return}
  if(!t.trim())return;
  if(s.trim()&&placeholders(s)!==placeholders(t))issues.push({sev:"high",msg:`${label}: placeholder mismatch — source [${placeholders(s)||"none"}], translation [${placeholders(t)||"none"}]. This can break formatting at runtime.`});
  if(s.trim()&&htmlTags(s)!==htmlTags(t))issues.push({sev:"medium",msg:`${label}: HTML tag mismatch — source [${htmlTags(s)||"none"}], translation [${htmlTags(t)||"none"}].`});
    if(s.trim()){const sn=numbersIn(s),tn=numbersIn(t);const zhNum=/[零一二三四五六七八九十百千万亿两]/.test(t);if(sn.length&&tn.length&&sn.join(" ")!==tn.join(" "))issues.push({sev:"medium",msg:`${label}: number/date mismatch — source [${sn.join(", ")}], translation [${tn.join(", ")}].`});else if(sn.length&&!tn.length&&!zhNum)issues.push({sev:"medium",msg:`${label}: number/date mismatch — source [${sn.join(", ")}], translation [none].`})}
  const identical=!!(s.trim()&&s.trim()===t.trim()&&/[A-Za-z]{3,}/.test(s)&&/\s/.test(s.trim()));
  if(identical)issues.push({sev:"medium",msg:`${label}: translation is identical to source — possibly untranslated: "${s.trim()}"`});
  const nl=x=>(x.match(/\\n|\n/g)||[]).length;
  if(s&&nl(s)!==nl(t))issues.push({sev:"medium",msg:`${label}: line-break count differs — source ${nl(s)}, translation ${nl(t)}.`});
  if(s&&((/^\s/.test(s)!==/^\s/.test(t))||(/\s$/.test(s)!==/\s$/.test(t))))issues.push({sev:"low",msg:`${label}: leading/trailing whitespace differs from source.`});
  const trad=[...new Set([...t].filter(c=>TRADSET.has(c)))];
  if(trad.length)issues.push({sev:"medium",msg:`${label}: Traditional Chinese character(s) in Simplified text: ${trad.map(c=>TRADMAP[c]?c+"→"+TRADMAP[c]:c).join(" ")}`});
  if(s&&opts.glossary)for(const [term,zh] of Object.entries(opts.glossary)){
    if(term&&zh&&new RegExp("(^|[^A-Za-z0-9_])"+term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^A-Za-z0-9_]|$)","i").test(s)&&!t.includes(zh))
      issues.push({sev:"medium",msg:`${label}: glossary term "${term}" should be "${zh}" but translation does not contain it: "${t.trim()}"`});
  }
  if(/[\u4e00-\u9fff][,.!?;:]/.test(t))issues.push({sev:"low",msg:`${label}: half-width punctuation after Chinese text — use full-width ，。！？`});
  if(opts.forbidden)for(const f of opts.forbidden)if(f&&t.includes(f))issues.push({sev:"medium",msg:`${label}: forbidden term "${f}" appears in translation: "${t.trim()}"`});
  if(opts.style&&opts.style.pronoun==="你"&&/您/.test(t))issues.push({sev:"low",msg:`${label}: style rule says address user as 你, but translation uses 您: "${t.trim()}"`});
  if(opts.style&&opts.style.pronoun==="您"&&/(^|[^们])你/.test(t))issues.push({sev:"low",msg:`${label}: style rule says address user as 您, but translation uses 你: "${t.trim()}"`});
  let stripped=t; for(const p of OKPHRASES)stripped=stripped.split(p).join(" ");
  if(opts.allowPhrases)for(const p of [...opts.allowPhrases].sort((a,b)=>b.length-a.length))stripped=stripped.split(p).join(" ");
  stripped=stripped.replace(/https?:\/\/\S+/g,"").replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,"").replace(/\$\{[^}]*\}/g,"").replace(/\{\{[^}]*\}\}/g,"").replace(/%\{[^}]*\}/g,"").replace(/%\([^)]*\)[sdif]/g,"").replace(/\{[^}]*\}/g,"").replace(/%(?:\d+\$)?[-+0,#]*\d*(?:\.\d+)?[sdifFeEgGxXoc@]/g,"").replace(/<[^>]+>/g,"").replace(/\$[A-Za-z_][A-Za-z0-9_]*/g,"").replace(/(^|[^A-Za-z0-9_]):[A-Za-z_][A-Za-z0-9_]*/g,"$1").replace(/\b[\w-]+\.(?:com|net|org|io|cn|co|dev|app)(?:\/\S*)?/gi,"");
  const eng=(stripped.match(/[A-Za-z][A-Za-z-]{1,}/g)||[]).filter(w=>!OKWORDS.has(w.toLowerCase())&&!allow.has(w.toLowerCase()));
  if(eng.length&&!identical)issues.push({sev:"medium",msg:`${label}: possible untranslated English residue: ${[...new Set(eng)].join(", ")}`});
}
function normOpts(opts={}){const allow=opts.allow||[];return{...opts,allow:allow.filter(x=>!x.startsWith("!")),forbidden:[...(opts.forbidden||[]),...allow.filter(x=>x.startsWith("!")).map(x=>x.slice(1))],allowPhrases:allow.filter(x=>/\s/.test(x))}}
function check(srcText,tgtText,opts={}){opts=normOpts(opts);srcText=stripBom(srcText);tgtText=stripBom(tgtText);
 const allow=new Set((opts.allow||[]).map(x=>x.toLowerCase()));
 const src=trimLines(srcText.split("\n")), tgt=trimLines(tgtText.split("\n"));
 let issues=[];
 if(!tgt.some(x=>x.trim())&&!src.some(x=>x.trim()))return [{sev:"prompt",msg:"No translation strings found — nothing to check."}];
 if(!src.some(x=>x.trim()))issues.push({sev:"warning",msg:"No source strings — placeholder and consistency checks skipped; translation scanned only."});
 else if(src.length!==tgt.length&&tgt.some(x=>x.trim()))issues.push({sev:"warning",msg:`Line counts differ — ${src.length} source vs ${tgt.length} translation. Lines are compared in order.`});
 const n=Math.max(src.length,tgt.length);
 for(let i=0;i<n;i++)checkPair(src[i]||"",tgt[i]||"",`Line ${i+1}`,issues,allow,opts);
 const seen={};
 src.forEach((s,i)=>{const k=s.trim(),t=(tgt[i]||"").trim();if(k&&t){if(seen[k]&&seen[k]!==t)issues.push({sev:"medium",msg:`Inconsistent translation for "${k}": "${seen[k]}" vs "${t}".`});else if(!seen[k])seen[k]=t}});
 return issues;
}
function flatten(obj,prefix="",out={}){
 for(const [k,v] of Object.entries(obj)){
  const key=prefix?prefix+"."+k:k;
  if(v&&typeof v==="object"&&!Array.isArray(v))flatten(v,key,out);
  else out[key]=Array.isArray(v)?v.filter(x=>typeof x==="string").join("\n"):(typeof v==="string"?v:"");
 }
 return out;
}
function stripLocaleRoot(obj){
 const keys=Object.keys(obj);
 if(keys.length===1&&obj[keys[0]]&&typeof obj[keys[0]]==="object"&&!Array.isArray(obj[keys[0]]))return obj[keys[0]];
 return obj;
}
function checkObject(srcObj,tgtObj,opts={}){opts=normOpts(opts);
 if(!srcObj||typeof srcObj!=='object'||!tgtObj||typeof tgtObj!=='object')return[{sev:'high',msg:'Locale file top level must be an object (or array) of strings.'}];
 const allow=new Set((opts.allow||[]).map(x=>x.toLowerCase()));
 if(opts.stripLocaleRoot){srcObj=stripLocaleRoot(srcObj);tgtObj=stripLocaleRoot(tgtObj)}
 const src=flatten(srcObj),tgt=flatten(tgtObj);
 let issues=[];
 const srcKeys=Object.keys(src),tgtKeys=Object.keys(tgt);
 let translated=0;
 for(const k of srcKeys){
  if(!(k in tgt)){issues.push({sev:"high",msg:`Key "${k}": missing in translation (missing key).`});continue}
  if(tgt[k].trim())translated++;
  checkPair(src[k],tgt[k],`Key "${k}"`,issues,allow,opts);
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
 try{src=JSON.parse(stripBom(srcText))}catch(e){return [{sev:"high",msg:"Source JSON does not parse: "+e.message}]}
 try{tgt=JSON.parse(stripBom(tgtText))}catch(e){return [{sev:"high",msg:"Translation JSON does not parse: "+e.message}]}
 return checkObject(src,tgt,opts);
}
// Minimal YAML subset for locale files (Rails / vue-i18n style): nested
// mappings by indentation, plain/single/double-quoted scalars, block
// scalars (| and >), lists of scalars, comments, anchors/aliases for
// scalars. No dependencies. Not a general YAML parser.
function parseYaml(text){
 const lines=stripBom(text).replace(/\r\n?/g,"\n").split("\n");
 if(lines.some(l=>/^\t|^ +\t/.test(l)))throw new Error("tab indentation is not valid YAML; use spaces");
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
     if(!item){list.push(parseBlock(indent+1))}
     else{
      const mm=item.match(/^([^:]+?):(?:\s+(.*))?$/);
      const first={};const rest=(mm[2]||"").trim();
      first[mm[1].trim()]=rest===""?parseBlock(indent+3):scalar(rest);
      const nested=parseBlock(indent+2);
      list.push(Object.assign(first,(nested&&typeof nested==="object"&&!Array.isArray(nested))?nested:{}));
     }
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
// --- v0.4: PO, CSV, single-file scan ---
function poString(raw){try{return JSON.parse(raw)}catch(e){return raw.slice(1,-1).replace(/\\n/g,"\n").replace(/\\"/g,'"')}}
function parsePo(text){
 const entries={};let cur=null,field=null;const fuzzy=new Set(),dups=new Set(),forms={};
 const flush=()=>{if(cur&&cur.msgid){const key=(cur.msgctxt?cur.msgctxt+"|":"")+cur.msgid;if(key in entries)dups.add(key);entries[key]=cur.msgstr||"";forms[key]=cur.forms||[cur.msgstr||""];if(cur.fuzzy)fuzzy.add(key)}cur=null;field=null};
 for(const line of stripBom(text).replace(/\r\n?/g,"\n").split("\n")){
  const t=line.trim();
  if(!t){flush();continue}
  if(t.startsWith("#")){if(/^#,.*\bfuzzy\b/.test(t)){if(!cur)cur={};cur.fuzzy=true}continue}
  let m;
  if(m=t.match(/^msgctxt\s+(".*")$/)){if(!cur)cur={};cur.msgctxt=poString(m[1]);field="msgctxt"}
  else if(m=t.match(/^msgid_plural\s+(".*")$/)){if(!cur)cur={};cur.msgid_plural=poString(m[1]);field="msgid_plural"}
  else if(m=t.match(/^msgid\s+(".*")$/)){if(cur&&cur.msgid!==undefined)flush();if(!cur)cur={};cur.msgid=poString(m[1]);field="msgid"}
  else if(m=t.match(/^msgstr(?:\[(\d+)\])?\s+(".*")$/)){if(!cur)cur={};cur.forms=cur.forms||[];const idx=m[1]===undefined?0:+m[1];cur.forms[idx]=poString(m[2]);if(!cur.msgstr)cur.msgstr=cur.forms[idx];field="msgstr";cur.formIdx=idx}
  else if(m=t.match(/^(".*")$/)&&cur&&field){cur[field]=(cur[field]||"")+poString(m[1]);if(field==="msgstr"&&cur.forms)cur.forms[cur.formIdx||0]=(cur.forms[cur.formIdx||0]||"")+poString(m[1])}
 }
 flush();entries.__fuzzy=[...fuzzy];entries.__dups=[...dups];entries.__forms=forms;return entries;
}
function checkPo(srcText,tgtText,opts={}){
 const src=parsePo(srcText),tgt=parsePo(tgtText);
 const meta={fuzzy:tgt.__fuzzy||[],dups:tgt.__dups||[],forms:tgt.__forms||{}};
 delete src.__fuzzy;delete src.__dups;delete src.__forms;delete tgt.__fuzzy;delete tgt.__dups;delete tgt.__forms;
 // PO keys are the source strings themselves; checkObject compares by key.
 const srcObj={};for(const k of Object.keys(src))srcObj[k]=k.includes("|")?k.split("|").slice(1).join("|"):k;
 const issues=checkObject(srcObj,tgt,opts);
 for(const k of meta.dups)issues.push({sev:"warning",msg:`Key "${k}": duplicate PO entry, last one wins.`});
 for(const k of meta.fuzzy)issues.push({sev:"warning",msg:`Key "${k}": PO entry marked fuzzy (unreviewed translation).`});
 for(const [k,fs] of Object.entries(meta.forms))if(fs.length>1)fs.forEach((f,idx)=>{const srcStr=k.includes("|")?k.split("|").slice(1).join("|"):k;
   if(!f.trim())issues.push({sev:"high",msg:`Key "${k}": missing translation in plural form msgstr[${idx}].`});
   else if(placeholders(srcStr)!==placeholders(f))issues.push({sev:"high",msg:`Key "${k}": placeholder mismatch in plural form msgstr[${idx}] — source [${placeholders(srcStr)||"none"}], translation [${placeholders(f)||"none"}].`});});
 return issues;
}
function parseCsvRows(text){
 const rows=[];let row=[],cell="",q=false;
 const s=stripBom(text).replace(/\r\n?/g,"\n");
 for(let i=0;i<s.length;i++){const c=s[i];
  if(q){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
  else if(c==='"')q=true;
  else if(c===","){row.push(cell);cell=""}
  else if(c==="\n"){row.push(cell);rows.push(row);row=[];cell=""}
  else cell+=c;
 }
 if(cell!==""||row.length){row.push(cell);rows.push(row)}
 return rows.filter(r=>r.some(c=>c.trim()!==""));
}
// CSV shapes: key,source,translation | source,translation | key,translation
// (header row optional; recognised headers: key/id, source/en, translation/zh*)
function parseCsv(text){
 const rows=parseCsvRows(text);if(!rows.length)return{src:{},tgt:{}};
 let start=0,ki=-1,si=-1,ti=-1;
 const head=rows[0].map(c=>c.trim().toLowerCase());
 const isHead=head.some(c=>["key","id","source","en","english","translation","zh","zh-hans","zh-cn","target"].includes(c));
 if(isHead){start=1;head.forEach((c,i)=>{
   if(c==="key"||c==="id")ki=i;
   else if(c==="source"||c==="en"||c==="english")si=i;
   else if(["translation","zh","zh-hans","zh-cn","target"].includes(c))ti=i;
 })}
 const src={},tgt={},dups=[];
 for(let r=start;r<rows.length;r++){const row=rows[r];
  let k,s,t;
  if(isHead){k=ki>=0?row[ki]:"";s=si>=0?row[si]:"";t=ti>=0?row[ti]:row[row.length-1]}
  else if(row.length>=3){k=row[0];s=row[1];t=row[2]}
  else if(row.length===2){k=row[0];s="";t=row[1]}
  else continue;
  const key=(k&&k.trim())?k.trim():(s||"").trim();if(!key)continue;if(key in tgt)dups.push(key);
  if(s!==undefined&&s!=="")src[key]=s;
  tgt[key]=t||"";
 }
 return{src,tgt,dups};
}
function checkCsv(srcText,tgtText,opts={}){
 if(tgtText===undefined||tgtText===null){const {src,tgt,dups}=parseCsv(srcText);
   const issues=Object.keys(src).length?checkObject(src,tgt,opts):checkSingleObject(tgt,opts);
   for(const k of dups||[])issues.push({sev:"warning",msg:`Key "${k}": duplicate CSV row, last one wins.`});
   return issues;}
 const a=parseCsv(srcText),b=parseCsv(tgtText);
 const srcObj=Object.keys(a.src).length?a.src:a.tgt;
 return checkObject(srcObj,b.tgt,opts);
}
function checkSingleObject(obj,opts={}){opts=normOpts(opts);
 const allow=new Set((opts.allow||[]).map(x=>x.toLowerCase()));
 const flat=flatten(obj);let issues=[];
 for(const k of Object.keys(flat))checkPair("",flat[k],`Key "${k}"`,issues,allow,opts);
 issues.totalKeys=Object.keys(flat).length;issues.translatedKeys=Object.values(flat).filter(v=>v.trim()).length;
 issues.coverage=issues.totalKeys?Math.round(issues.translatedKeys/issues.totalKeys*100):100;
 return issues;
}
// Scan one translation file on its own, parsing by format so keys are not
// mistaken for untranslated English.
function checkSingle(text,format,opts={}){
 try{
  if(format==="json")return checkSingleObject(JSON.parse(stripBom(text)),opts);
  if(format==="yaml")return checkSingleObject(stripLocaleRoot(parseYaml(text)),opts);
  if(format==="po"){const e=parsePo(text);delete e.__fuzzy;delete e.__dups;delete e.__forms;return checkSingleObject(e,opts)}
  if(format==="csv"){const {src,tgt}=parseCsv(text);
    return Object.keys(src).length?checkObject(src,tgt,opts):checkSingleObject(tgt,opts)}
 }catch(e){return[{sev:"high",msg:"File does not parse as "+format+": "+e.message}]}
 return check("",text,opts);
}
function formatOf(file){
 if(/\.json$/i.test(file))return"json";
 if(/\.ya?ml$/i.test(file))return"yaml";
 if(/\.po$/i.test(file))return"po";
 if(/\.csv$/i.test(file))return"csv";
 return"text";
}
module.exports={check,checkJson,checkYaml,parseYaml,placeholders,flatten,parsePo,checkPo,parseCsv,checkCsv,checkSingle,checkSingleObject,formatOf,checkObject};
