let embeddedData;
const photos=[[{"caption":"葉と青いいが","src":"assets/photos/kuri-01.jpg","credit":"Σ64 ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by/4.0\">CC BY 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Castanea_crenata_01.jpg\">Castanea crenata 01.jpg</a>（Wikimedia Commons）"},{"caption":"秋の実","src":"assets/photos/kuri-02.jpg","credit":"Daniel J. Layton ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.inaturalist.org/photos/446721467\">写真 446721467</a>（iNaturalist） ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.inaturalist.org/observations/249852310\">観察記録</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.gbif.org/occurrence/4978597733\">GBIF ライセンス確認</a>"}],[{"caption":"葉","src":"assets/photos/konara-01.jpg","credit":"Daderot ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Quercus_serrata_subsp._serrata_(Quercus_glandulifera_var._brevipetiolata)_-_Arnold_Arboretum_-_DSC06854.JPG\">Quercus serrata subsp. serrata (Quercus glandulifera var. brevipetiolata) - Arnold Arboretum - DSC06854.JPG</a>（Wikimedia Commons）"},{"caption":"若い実","src":"assets/photos/konara-02.jpg","credit":"WATANABE Hitoshi 渡辺仁 ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.inaturalist.org/photos/433640124\">写真 433640124</a>（iNaturalist） ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.inaturalist.org/observations/243208949\">観察記録</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.gbif.org/occurrence/6185397888\">GBIF ライセンス確認</a>"},{"caption":"秋の実","src":"assets/photos/konara-03.jpg","credit":"Daderot ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/deed.en\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Quercus_serrata_-_Osaka_Museum_of_Natural_History_-_DSC07721.JPG\">Quercus serrata - Osaka Museum of Natural History - DSC07721.JPG</a>（Wikimedia Commons）"}],[{"caption":"葉とまつぼっくり","src":"assets/photos/sugi-01.jpg","credit":"Carlquist, Sherwin John, 1930-2021 ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:(Cryptomeria_japonica_close-up_in_Hakone,_Japan)_-_DPLA_-_acc824e224994f460e1607fb96a2f731.jpg\">(Cryptomeria japonica close-up in Hakone, Japan) - DPLA - acc824e224994f460e1607fb96a2f731.jpg</a>（Wikimedia Commons）"},{"caption":"枝とまつぼっくり","src":"assets/photos/sugi-02.jpg","credit":"Z3lvs ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/deed.en\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Japanese_cedar_branches_with_clusters_of_small_round_cones,_Volunteer_Park,_Seattle.jpg\">Japanese cedar branches with clusters of small round cones, Volunteer Park, Seattle.jpg</a>（Wikimedia Commons）"}],[{"caption":"葉と小枝","src":"assets/photos/hinoki-01.jpg","credit":"Krzysztof Golik ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Chamaecyparis_obtusa_in_Christchurch_Botanic_Gardens_02.jpg\">Chamaecyparis obtusa in Christchurch Botanic Gardens 02.jpg</a>（Wikimedia Commons）"},{"caption":"緑のまつぼっくり","src":"assets/photos/hinoki-02.jpg","credit":"Σ64 ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by/4.0\">CC BY 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Chamaecyparis_obtusa_04.jpg\">Chamaecyparis obtusa 04.jpg</a>（Wikimedia Commons）"}],[{"caption":"葉と小さなまつぼっくり","src":"assets/photos/sawara-01.jpg","credit":"Nucatum amygdalarum ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Chamaecyparis_pisifera_21_4_2017_Kaisaniemi_0087.jpg\">Chamaecyparis pisifera 21 4 2017 Kaisaniemi 0087.jpg</a>（Wikimedia Commons）"},{"caption":"枝先","src":"assets/photos/sawara-02.jpg","credit":"Joanna Boisse ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Cyprysik_groszkowy_7663_6680.jpg\">Atlas roslin pl Cyprysik groszkowy 7663 6680.jpg</a>（Wikimedia Commons）"}],[{"caption":"葉と花","src":"assets/photos/akamatsu-01.jpg","credit":"Daderot ／ Public domain ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Pinus_densiflora_(detail)_-_Tower_Hill_Botanic_Garden.JPG\">Pinus densiflora (detail) - Tower Hill Botanic Garden.JPG</a>（Wikimedia Commons）"},{"caption":"葉とまつぼっくり","src":"assets/photos/akamatsu-02.jpg","credit":"Shuvaev ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Pinus_densiflora,_Morris_Arboretum_05.jpg\">Pinus densiflora, Morris Arboretum 05.jpg</a>（Wikimedia Commons）"},{"caption":"幹と枝","src":"assets/photos/akamatsu-03.jpg","credit":"Shuvaev ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Pinus_densiflora,_Morris_Arboretum_01.jpg\">Pinus densiflora, Morris Arboretum 01.jpg</a>（Wikimedia Commons）"}],[{"caption":"葉","src":"assets/photos/yamatsutsuji-01.jpg","credit":"yamatsu ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/deed.en\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:%E3%83%A4%E3%83%9E%E3%83%84%E3%83%84%E3%82%B8(Rhododendron_kaempferi)-%E8%91%89_(5847091344).jpg\">ヤマツツジ(Rhododendron kaempferi)-葉 (5847091344).jpg</a>（Wikimedia Commons）"},{"caption":"花","src":"assets/photos/yamatsutsuji-02.jpg","credit":"yamatsu ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/deed.en\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:%E3%83%A4%E3%83%9E%E3%83%84%E3%83%84%E3%82%B8(Rhododendron_kaempferi)-%E8%8A%B1_(5847091146).jpg\">ヤマツツジ(Rhododendron kaempferi)-花 (5847091146).jpg</a>（Wikimedia Commons）"}],[{"caption":"葉","src":"assets/photos/mizunara-01.jpg","credit":"Kinori ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/deed.en\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Leaves_of_Quercus_crispula.JPG\">Leaves of Quercus crispula.JPG</a>（Wikimedia Commons）"},{"caption":"若いどんぐり","src":"assets/photos/mizunara-02.jpg","credit":"Kinori ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/deed.en\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Acorn_of_Quercus_crispula.JPG\">Acorn of Quercus crispula.JPG</a>（Wikimedia Commons）"}],[{"caption":"葉","src":"assets/photos/keyaki-01.jpg","credit":"Meneerke bloem ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Zelkova_serrata_leaf_RHu.JPG\">Zelkova serrata leaf RHu.JPG</a>（Wikimedia Commons）"},{"caption":"赤く色づいた葉","src":"assets/photos/keyaki-02.jpg","credit":"tabu0114 ／ Public Domain ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Leaf20090129.jpg\">Leaf20090129.jpg</a>（Wikimedia Commons）"},{"caption":"枝の広がり","src":"assets/photos/keyaki-03.jpg","credit":"Xsandriel ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Hortus_botanicus_Leiden_Zelkova_serrata.JPG\">Hortus botanicus Leiden Zelkova serrata.JPG</a>（Wikimedia Commons）"}],[{"caption":"葉と実","src":"assets/photos/oomomiji-01.jpg","credit":"Krzysztof Golik ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Acer_palmatum_subsp._amoenum_in_Hackfalls_Arboretum_(3).jpg\">Acer palmatum subsp. amoenum in Hackfalls Arboretum (3).jpg</a>（Wikimedia Commons）"}],[{"caption":"葉","src":"assets/photos/kunugi-01.jpg","credit":"Sun Jiao (Interaccoonale) ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Quercus_acutissima-IMG_20181012_172127.jpg\">Quercus acutissima-IMG 20181012 172127.jpg</a>（Wikimedia Commons）"},{"caption":"秋の実","src":"assets/photos/kunugi-02.jpg","credit":"Sun Jiao (Interaccoonale) ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:Quercus_acutissima-IMG_20181012_171519.jpg\">Quercus acutissima-IMG 20181012 171519.jpg</a>（Wikimedia Commons）"},{"caption":"若い実","src":"assets/photos/kunugi-03.jpg","credit":"Ken Kneidel (kenkneidel) ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/publicdomain/zero/1.0/\">CC0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.inaturalist.org/photos/10289317\">写真 10289317</a>（iNaturalist） ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.inaturalist.org/observations/7820186\">観察記録</a>"}],[{"caption":"葉とつぼみ","src":"assets/photos/tamaajisai-01.jpg","credit":"Qwert1234 ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:%E3%82%BF%E3%83%9E%E3%82%A2%E3%82%B8%E3%82%B5%E3%82%A402_Hydrangea_involucrata.JPG\">タマアジサイ02 Hydrangea involucrata.JPG</a>（Wikimedia Commons）"},{"caption":"開いた花","src":"assets/photos/tamaajisai-02.jpg","credit":"Qwert1234 ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a> ／ <a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://commons.wikimedia.org/wiki/File:%E3%82%BF%E3%83%9E%E3%82%A2%E3%82%B8%E3%82%B5%E3%82%A4_Hydrangea_involucrata.JPG\">タマアジサイ Hydrangea involucrata.JPG</a>（Wikimedia Commons）"}]];
const $=s=>document.querySelector(s),panel=$('#panel'),album=$('#album')
const lessons=[["クリ", "🌰", "クリの実のまわりには、何がついている？", "とがったトゲ", "ふわふわの毛", "うすいはね", "トゲトゲのつつみを「いが」とよぶよ。秋になると、いがが開いて茶色の実が見えるよ。", "緑のクリの写真を大きくしてみよう。さわるといたそうかな？"], ["コナラ", "🌳", "コナラの木にできる実はどれ？", "どんぐり", "まつぼっくり", "クリ", "コナラのどんぐりはすこし細長いよ。小さなおわんのようなぼうしがつくよ。", "緑の実を見てね。小さなぼうしをかぶっているよ。"], ["スギ", "🌲", "スギの葉っぱの先は、どんな形？", "はりのようにとがっている", "スプーンのように丸い", "うちわのように広い", "小さな葉っぱが、枝のまわりにたくさんついているよ。", "枝からつき出た緑の葉っぱを、1つだけよく見てね。"], ["ヒノキ", "🌲", "ヒノキの枝の先を見てね。小さな葉っぱはどうついている？", "魚のうろこのように重なっている", "長いはりが2本ずつついている", "丸い葉が1まいだけついている", "小さな葉っぱがすこしずつ重なって、ひらたい形に広がるよ。", "写真を大きくして、緑のところを見よう。小さな葉っぱがくっついて見えるかな？"], ["サワラ", "🌲", "森のサワラの葉っぱがついているのはどこ？", "細い枝の先", "太い木の下のほうだけ", "土の中のねっこ", "サワラは魚の名前にもあるね。森のサワラはヒノキのなかまで、冬も葉っぱが緑だよ。", "写真の緑のところから、茶色の枝をたどってみよう。"], ["アカマツ", "🌲", "アカマツの葉っぱは、どれににている？", "長くて細いはり", "丸いうちわ", "大きな手", "細い葉っぱが2本ずつつくよ。木の上のほうを見ると、皮が赤っぽいよ。", "まつぼっくりのそばの葉っぱを見てね。はばは広いかな？"], ["ヤマツツジ", "🌺", "写真のヤマツツジの花は、なに色に近い？", "赤", "青", "白", "春から夏のはじめに、赤やオレンジに近い色の花がさくよ。", "花びらの色を、よく見てね。"], ["ミズナラ", "🍂", "写真のどんぐりは、今はなに色かな？", "緑", "茶色", "赤", "まだわかいどんぐりだね。秋になると茶色にかわるよ。", "ぼうしから出ている実の色を見よう。"], ["ケヤキ", "🌳", "木の下から上を見たよ。枝はどうのびている？", "上にむかって広がっている", "みんな下にたれている", "横にまっすぐのびている", "太いところから何本も枝が分かれているね。木の形は、ほうきをさかさにしたみたいだよ。", "「枝の広がり」の写真を開いて、太いところから枝の先まで指でたどろう。"], ["オオモミジ", "🍁", "オオモミジの葉っぱは、どれににている？", "指を広げた手", "細いはり", "丸いおさら", "葉っぱの先が、手の指のようにいくつにも分かれているね。", "写真の葉っぱに、じぶんの手をならべてみよう。"], ["クヌギ", "🌰", "クヌギのどんぐりのぼうしはどんな形？", "細いものがくるんともじゃもじゃ", "つるつるの小さなおわん", "長いはねが2まい", "ぼうしのまわりが、外にむかってくるんとそっているよ。", "緑の実のまわりを大きくしてみよう。ふちから何が出ているかな？"], ["タマアジサイ", "🟣", "花がさく前のつぼみは、どんな形？", "ボールみたいに丸い", "えんぴつみたいに細長い", "おさらみたいにひらたい", "小さなつぼみがたくさん集まって、ひとつの玉みたいに見えるよ。", "「葉とつぼみ」の写真で、葉っぱの上にあるものを見てね。"]]
const ids=['078','170','181','182','058','049','039','038'],titles=['横瀬駅の東','芦ヶ久保駅の西','芦ヶ久保駅の北東','芦ヶ久保の東','武甲山の北東','武甲山の東','南の森・東側','南の森・西側']
const colors=['#498769','#9dcf73','#c4a0d9','#f5bb69','#95bbaa','#95bbaa','#65b5df','#efe4c8'],keys=['人が植えたスギなど','コナラの森','ミズナラの森','アカマツの森','ほかの草や木','','水辺','町・畑など']
$('#key').innerHTML=keys.map((n,i)=>n?'<span><i style="background:'+colors[i]+'"></i>'+n+'</span>':'').join('')
let data,cells,spots,current=null,map,ready=false,flat=false,show=true,done=new Set(),storage=true
try{done=new Set(JSON.parse(localStorage.getItem('yokozebook1')||'[]'))}catch{storage=false}
const info=c=>c.properties,index=c=>ids.indexOf(info(c).code.slice(-3)),list=c=>lessons.map((v,i)=>info(c).names.some(s=>s.includes(v[0]))?i:-1).filter(i=>i>=0),name=c=>index(c)<0?'このマスの植物':(index(c)+1)+'　'+titles[index(c)]
function score(){$('#score').textContent=done.size+' / '+lessons.length}
const mapTasks=[
 {title:'駅をさがそう',options:[1,2,8],correct:2,q:'芦ヶ久保駅にいちばん近い丸はどれ？',hint:'地図の右がわにある駅を見てね。駅の小さな点から、丸までの長さをくらべよう。',why:'②は芦ヶ久保駅のすぐ西。地図で見ると、駅の点の少し左にあるね。'},
 {title:'山から見てみよう',options:[5,6,7],correct:7,q:'武甲山の点よりも南にある丸はどれ？',hint:'地図の上が北、下が南だよ。山の名前から線をたどって、小さな点より下の丸をさがそう。',why:'⑦は武甲山の点よりも右下にあるね。南と東の間を「南東」とよぶよ。'},
 {title:'森の色をくらべよう',options:[1,2,8],correct:8,q:'この3つのマスで、こい緑がいちばん広いのはどれ？',hint:'白い線でかこまれたマスの中を見てね。黄色っぽい緑と、こい緑を見分けよう。',why:'⑧はマスの8わりほどがこい緑だよ。人が植えたスギやヒノキなどの森が広がっているんだ。'}
]
let quest=null
function endQuest(){
 if(!quest)return
 ;[show,temples,schools]=quest.before
 quest=null
 $('.left').classList.remove('exploring')
 $('#mapTask').innerHTML=''
 $('#toggle').textContent='目印 '+(show?'ON':'OFF')
 updatePlaces();current=null;fit();paint()
}
function startQuest(){
 if(quest)return
 quest={index:0,before:[show,temples,schools],solved:false}
 $('.left').classList.add('exploring')
 nextTask(0)
}
function nextTask(n){
 if(!quest||n>=3)return
 quest.index=n;quest.solved=false
 show=n!==2;temples=schools=false
 current=null
 const t=mapTasks[n]
 $('#mapTask').innerHTML='<div class="row"><b>地図たんけん　'+(n+1)+' / 3</b><button onclick="home()">やめる</button></div><div class="taskQ">'+t.q+'</div>'+(n===2?'<div class="swatch"><i></i>こい緑　人が植えたスギなど</div>':'')+'<div class="taskChoices">'+t.options.map(v=>'<button data-choice="'+v+'" onclick="answerTask('+v+')">'+v+'</button>').join('')+'</div><div id="taskStatus" aria-live="polite">地図の丸か、上の番号を押してね。</div>'
 panel.innerHTML='<span class="tag">地図たんけん</span><h2>'+t.title+'</h2><div class="mission-progress">'+['駅','山','森'].map((v,j)=>'<span class="'+(j===n?'active':j<n?'passed':'')+'">'+(j<n?'✓ ':'')+v+'</span>').join('')+'</div><p>地図を大きくしたり、動かしたりしてみよう。もとにもどすときは「全体」を押してね。</p><div class="hint" id="taskNote">'+(n===2?'マスの色は、そこにどんな森があるかを教えてくれるよ。':'目印の名前から線をたどると、地図の上の場所がわかるよ。')+'</div>'
 fit();paint()
 $('.left').scrollIntoView({block:'start'})
}
function answerTask(v){
 if(!quest||quest.solved)return
 const t=mapTasks[quest.index],f=$('#taskStatus')
 if(!t.options.includes(v)){f.textContent='白いふちのある丸から選んでね。';return}
 const b=$('[data-choice="'+v+'"]')
 if(v!==t.correct){b.classList.add('bad');b.disabled=true;f.textContent='ヒント　'+t.hint;return}
 quest.solved=true;current=spots[v-1];labels();chime()
 document.querySelectorAll('[data-choice]').forEach(x=>x.disabled=true)
 b.classList.add('correct')
 const last=quest.index===2
 f.innerHTML='<b>'+(last?'🎉 地図たんけん 3問クリア！':'せいかい！')+'</b> '+t.why+'<div class="row">'+(last?'<button onclick="home()">森を選ぶ</button><button class="dark" onclick="finishQuest()">⑧の植物を見る</button>':'<button class="dark" onclick="nextTask('+(quest.index+1)+')">次の問題へ</button>')+'</div>'
 f.insertAdjacentHTML('afterbegin',moriGuide(last?'地図たんけんクリア！':'よく見つけたね！','happy'));
 $('#taskNote').textContent=last?'駅と山と森の色、3つのヒントで地図が読めたね！':'つぎの問題にもチャレンジしよう！'
 f.scrollIntoView({block:'nearest'})
}
function finishQuest(){endQuest();focusCell(spots[7])}

function moriGuide(text,mood='normal'){return `<div class="mori-guide" data-mood="${mood}"><svg viewBox="0 0 120 120" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g stroke="#65452d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M39 91l-5 15m44-15 7 15M30 67 15 57m75 10 15-12" fill="none"/><path d="M27 54Q23 87 60 102Q97 87 93 54Z" fill="#dba66b"/><path d="M22 55Q20 23 60 22Q100 23 98 55Q61 68 22 55Z" fill="#98704b"/><path d="M60 23Q57 12 65 7" fill="none"/><path d="M64 16Q83 0 99 12Q86 29 64 16Z" fill="#83a85e"/><path d="M70 15l19-3M32 39l8 8m6-13 8 8m6-9 8 8m7-7 8 8" fill="none" stroke="#c9a57a"/><ellipse cx="43" cy="72" rx="3" ry="5" fill="#49372b" stroke="none"/><ellipse cx="77" cy="72" rx="3" ry="5" fill="#49372b" stroke="none"/><path d="M53 81Q60 89 67 81" fill="none"/><path d="M32 80h7m42 0h7" stroke="#e58b79"/></g></svg><div><b>どんぐりの どんちゃん</b>${text}</div></div>`}
function moriPanel(text,mood='normal'){panel.insertAdjacentHTML('afterbegin',moriGuide(text,mood))}

function home(){endQuest();
 if(!spots)return
 if(current)fit();current=null;paint();score()
 panel.innerHTML='<span class="tag">横瀬川の森たんけん</span><h1>どの森から探す？</h1><p>地図の番号か下の場所を選ぼう。ひとつの植物で3問正解すると、写真つきの図鑑に集められるよ。</p><button class="feature" onclick="focusCell(spots[0])"><img src="'+photos[10][1].src+'" alt="木になったどんぐり"><span><small>① 横瀬駅の東　／　全3問</small>どんぐりたんていになろう！</span><strong>›</strong></button><button class="mapStart" onclick="startQuest()"><span>🧭　地図たんけん</span><small>駅・山・森の3問　›</small></button><div class="areas">'+spots.map((c,i)=>'<button onclick="focusCell(spots['+i+'])"><b>'+(i+1)+'</b>'+(i===0?'<span class="area-detail">'+titles[i]+'<small>3問チャレンジ</small></span>':titles[i])+'</button>').join('')+'</div><div class="track"><div style="width:'+done.size/12*100+'%"></div></div><p class="tiny">番号を押すと地図が大きくなるよ。「全体」でもとにもどるよ。番号がないマスも押せるよ。水色の線は川、茶色の線は大きな道だよ。</p>'
 moriPanel("ぼくといっしょに、森のひみつを見つけよう！");
 if(innerWidth<=760)scrollTo(0,0)
}
function jump(){
 if(entering){
  entering=false
  if(innerWidth<=760||frame.getBoundingClientRect().top<0){
    $('.left').scrollIntoView({block:'start',behavior:focusSpeed()?'smooth':'instant'})
  }
  return
 }
 if(innerWidth<=760||panel.getBoundingClientRect().top<0)panel.scrollIntoView({block:'start'})}
let entering=false
function openCell(c,focus=false){
 entering=focus
 current=c;if(focus)locate(c);paint();let p=info(c),a=list(c)
 if(index(c)===0){specialLanding();return}
 panel.innerHTML='<div class="row"><button onclick="home()">地図にもどる</button><small>よこぜの森</small></div><h2>'+name(c)+'</h2>'+forestNote(p)+'<b>どの植物の3問にチャレンジする？</b><div class="plants">'+a.map(i=>card(i)).join('')+'</div>'+(a.length?'':'ここにはまだクイズがないよ。ほかのマスを見てね。')+'<p class="tiny">森の名前に出てくる植物だよ。このマスのどこに木があるかまでは、地図ではわからないよ。</p><button class="wide" onclick="home()">別の森を探す</button>';jump()
}

let missionStep=0, missionAnswered=false
const missionQuestions=[
{stage:'木をさがす',intro:'地図の①「横瀬駅の東」のメモだよ。下のＡとＢを見くらべよう。',clue:'Ａ　クリ と コナラ<br>Ｂ　クヌギ と コナラ',q:'メモのＡとＢのどちらにも出てくる木はどれ？',choices:['クリ','コナラ','クヌギ'],correct:1,hint:'ＡにもＢにもある、同じ名前をさがそう。みぎがわを見てね。',explanation:'コナラはどちらにもあるね。つぎはＢのクヌギとコナラの実を見くらべよう。'},
{stage:'見くらべる',intro:'どんぐりをつつむ、おわんみたいなところを「ぼうし」とよぶよ。',clue:'',q:'コナラとくらべて、クヌギのぼうしはどうなっている？',choices:['長いはねがついている','ふちがなめらかで小さい','細いものがたくさん出ている'],correct:2,hint:'クヌギの写真を大きくして、緑の実のまわりを見てね。',explanation:'クヌギのぼうしはもじゃもじゃ。コナラのぼうしは小さなおわんみたいだね。'},
{stage:'木を当てる',intro:'秋になって、茶色のどんぐりを見つけたよ。さっきのぼうしをおもいだそう。',clue:'ぼうしのふちが、もじゃもじゃだよ。',q:'このどんぐりは、どの木の実かな？',choices:['クヌギ','コナラ','クリ'],correct:0,hint:'コナラは小さなおわん。クリはトゲトゲのいが。もじゃもじゃだったのはどの木かな？',explanation:'緑のときも茶色になっても、もじゃもじゃのぼうしが目じるしだよ。'}
]
function forestNote(p){
 return '<details class="tiny"><summary>くわしい地図のメモを見る</summary><p>地図にある森や畑などの名前だよ。</p>'+p.names.join('、')+'<p>マスの番号　'+p.code+'</p></details>'
}
function specialLanding(){
 missionStep=0;missionAnswered=false;
 const p=info(current),a=list(current);
 panel.innerHTML='<div class="row"><button onclick="home()">地図にもどる</button><small>よこぜの森</small></div><h2>1　横瀬駅の東</h2>'+forestNote(p)+'<div class="mission-box"><span class="tag">3問チャレンジ</span><h2>どんぐりたんていになろう！</h2><p>この葉とどんぐりは、なんの木かな？ 地図と写真をヒントに、3問といて図鑑に入れよう。</p>'+pair([10,0,'葉っぱ'],[10,1,'どんぐり'])+'<p class="tiny">写真を押すと、大きく見られるよ。</p><div class="mission-progress"><span>森</span><span>見くらべ</span><span>植物</span></div><button class="wide dark" onclick="startMission()">クイズをはじめる</button></div><b>ほかの植物にもチャレンジ（3問ずつ）</b><div class="plants">'+a.filter(i=>i!==10).map(i=>card(i)).join('')+'</div><p class="tiny">森の名前に出てくる植物だよ。このマスのどこに木があるかまでは、地図ではわからないよ。</p>';jump();
}
function startMission(){plantID=10;rounds=missionQuestions;missionStep=0;missionAnswered=false;renderMission()}
function renderMission(){
 missionAnswered=false;
 const t=rounds[missionStep];
 panel.innerHTML=(plantID!==10?plantPanel(t):'<div class="row"><button onclick="back()">もどる</button><small>第 '+(missionStep+1)+' / 3 問</small></div><div class="mission-progress">'+missionQuestions.map((v,j)=>'<span class="'+(j<missionStep?'passed':j===missionStep?'active':'')+'">'+(j<missionStep?'✓ ':'')+v.stage+'</span>').join('')+'</div><span class="tag">どんぐりたんてい</span><h2>'+t.stage+'</h2><p>'+t.intro+'</p><div class="mission-clue">'+missionClue(t)+'</div><h2>'+t.q+'</h2>')+t.choices.map((v,j)=>'<button class="answer" onclick="missionAnswer(this,'+j+')">'+v+'</button>').join('')+'<div id="missionFeedback" class="mission-feedback" aria-live="polite"></div>';moriPanel('写真や地図をよく見てみよう！');jump();
}
function missionAnswer(b,j){
 if(missionAnswered||b.disabled)return;
 const t=rounds[missionStep],f=$('#missionFeedback');
 if(j!==t.correct){b.disabled=true;b.classList.add('bad');f.innerHTML='<div class="hint">ヒント　'+t.hint+'</div>';f.insertAdjacentHTML('afterbegin',moriGuide('だいじょうぶ！ ヒントを見て、もう一度やってみよう。','hint'));f.scrollIntoView({block:'nearest'});return}
 missionAnswered=true;document.querySelectorAll('.answer').forEach(x=>x.disabled=true);b.classList.add('correct');chime();
 if(missionStep<2){f.innerHTML='<div class="hint"><b>せいかい！</b><br>'+t.explanation+'</div><button class="wide dark" onclick="nextMission()">次の問題へ</button>'}
 else {
 done.add(plantID);score();try{localStorage.setItem('yokozebook1',JSON.stringify([...done]))}catch{storage=false}
 f.innerHTML='<div class="hint pop"><b>🎉 3問クリア！ '+lessons[plantID][0]+'が図鑑に入ったよ！</b>'+(done.size===12?'<p>12種ぜんぶ集めたよ！</p>':'')+gallery(plantID)+' '+(plantID===10?t.explanation:'写真 '+['Ａ','Ｂ','Ｃ'][t.correct]+' がせいかい！ '+t.explanation)+'</div><button class="wide dark" onclick="book()">図鑑を開く</button><button class="wide" onclick="home()">ほかの森を探す</button><button class="wide" onclick="quiz(plantID)">もう一度やってみる</button>';
 }
 f.insertAdjacentHTML('afterbegin',moriGuide(missionStep===2?'やったね！ 図鑑の仲間がふえたよ！':'すごい！ その調子！','happy'));
 f.scrollIntoView({block:'nearest'});
}
function nextMission(){if(missionAnswered&&missionStep<2){missionStep++;renderMission()}}
function card(i,locked=false){let t=lessons[i],got=done.has(i);return '<button class="'+(got?'got':'')+'" '+(locked&&!got?'disabled':'onclick="quiz('+i+')"')+'>'+(locked&&!got?'🔒':'<img alt="" src="'+photos[i][0].src+'">')+''+(locked&&!got?'？？？':t[0]+(got?' ✓':''))+'</button>'}
// Two observation photos, a question about their differences, and a three-photo search.
const puzzles=[
[[0,0],[0,1],'左の緑のいがと、右の秋のいが。秋になると、どこがかわった？',['いがが開いて実が見えた','トゲがぜんぶなくなった','中から花がさいた'],'右の写真で、トゲのすきまを見てね。','いがが開くと、つやつやした茶色のクリが見えるよ。',[[0,1],[10,1],[5,1]],'トゲがたくさんあるいがをさがそう。'],
[[1,1],[10,2],'コナラとクヌギ。どんぐりのぼうしが、小さなおわんににているのは？',['コナラ','クヌギ','どちらももじゃもじゃ'],'実のまわりに、細いものが出ていないほうをさがそう。','コナラは小さなおわん、クヌギはもじゃもじゃ。ぼうしがちがうね。',[[1,1],[10,2],[0,0]],'小さなおわんのようなぼうしをさがそう。'],
[[2,0],[5,1],'スギとアカマツ。細い葉が長くのびているのはどっち？',['アカマツ','スギ','どちらも丸い葉'],'枝の先からどこまで葉がのびているかな？','アカマツの葉は長いね。スギの枝には短い葉がびっしりついているよ。',[[2,0],[5,1],[7,0]],'短くとがった葉が、枝にたくさんついているよ。'],
[[3,0],[5,1],'ヒノキとアカマツ。小さな葉が重なって、ひらたく見えるのは？',['ヒノキ','アカマツ','どちらも長いはりの形'],'緑の枝の先を大きくして、長いはりがないほうを見てね。','ヒノキは小さな葉が重なっているよ。アカマツは長いはりの形だね。',[[3,0],[5,1],[9,0]],'魚のうろこのように重なる小さな葉がヒントだよ。'],
[[4,0],[9,0],'サワラの緑の枝の先を、モミジの葉と見くらべよう。サワラはどんな形？',['小さな葉がたくさん重なる','大きな手の形','長いはりが2本ずつ'],'緑のところを大きくして、ふちを見てね。','サワラの葉はとても小さくて、魚のうろこみたいに重なるよ。',[[4,0],[9,0],[5,1]],'緑の小さな葉が重なった、ひらたい枝をさがそう。'],
[[5,1],[0,1],'アカマツのまつぼっくりと、クリのいが。まつぼっくりのまわりはどんな形？',['かたい板のようなものが重なる','細いトゲがたくさん出ている','つるつるの玉'],'アカマツの写真の、茶色のところを見よう。','まつぼっくりのかけらが、うろこのように重なって見えるね。',[[5,1],[0,1],[3,0]],'長く細い葉と、まつぼっくりが見えるよ。'],
[[6,1],[11,1],'ヤマツツジとタマアジサイ。小さな花がたくさん集まって見えるのは？',['タマアジサイ','ヤマツツジ','どちらも花がない'],'うすいむらさきの花のまん中を見よう。','タマアジサイは小さな花がいっぱい。ヤマツツジは赤い花びらが大きく開いているね。',[[6,1],[11,1],[9,0]],'葉っぱではなく、赤い花びらをさがそう。'],
[[7,1],[0,0],'ミズナラの実とクリの実。ミズナラの実にあるのはどれ？',['小さなぼうし','長いトゲがいっぱいのいが','大きな花びら'],'緑の実のつけねを見てみよう。','ミズナラの実はどんぐりだよ。クリみたいにトゲでつつまれていないね。',[[7,1],[0,0],[11,0]],'緑の実と、小さなぼうしがいっしょに見えるよ。'],
[[8,0],[9,0],'ケヤキとオオモミジ。ケヤキの葉のふちはどんな形？',['小さなギザギザがならぶ','指のように大きく分かれる','はりのように細い'],'写真を大きくして、葉っぱのはしを指でたどってみてね。','ケヤキの葉のふちは小さなギザギザ。オオモミジの葉には深い切れこみがあるよ。',[[8,2],[5,1],[0,0]],'木の下から、上に広がる太い枝を見上げた写真だよ。'],
[[9,0],[8,0],'オオモミジとケヤキ。葉のふちに、深い切れこみがあるのは？',['オオモミジ','ケヤキ','どちらも丸い形'],'葉っぱの先から、まん中の近くまで切れこんでいるのはどっち？','オオモミジは深い切れこみがあるから、指を広げた手のように見えるね。',[[9,0],[6,1],[8,0]],'赤い花と、手の形の葉を見分けよう。'],
null,
[[11,0],[11,1],'左は花がさく前、右はさいたあと。丸いつぼみが開くと、何が見えた？',['小さな花がたくさん','大きなどんぐりが1つ','長いトゲがたくさん'],'右の写真のまん中を大きくして見てね。','丸いつぼみの中には、小さな花がたくさんかくれていたんだね。',[[11,1],[6,1],[0,1]],'むらさきの小さな花が集まっているよ。']
]
let plantID=10,rounds=[],photoOrder=[]
function shuffled(items){
 const a=items.slice()
 for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}
 return a
}
function quiz(i){endQuest();
 if(album.open)album.close()
 plantID=i
 if(i===10){startMission();return}
 const [a,b,q,choices,hint,explanation,photos3,lastHint]=puzzles[i],l=lessons[i]
 const letters=['Ａ','Ｂ','Ｃ']
 photoOrder=shuffled(photos3)
 const label=([id,j],side)=>[id,j,a[0]===b[0]?side+'・'+photos[id][j].caption:lessons[id][0]]
 function choice(stage,question,options,tip,why,pics){
  const mixed=shuffled(options)
  return {stage,q:question,choices:mixed,correct:mixed.indexOf(options[0]),hint:tip,explanation:why,pics}
 }
 rounds=[
 choice('よく見る',l[2],l.slice(3,6),l[7],l[6],photos[i].map((x,j)=>[i,j,x.caption])),
 choice('見くらべる',q,choices,hint,explanation,[label(a,'左'),label(b,'右')]),
 {stage:'さがす',q:l[0]+'の写真はどれ？',choices:letters.map(x=>'写真 '+x),correct:photoOrder.findIndex(x=>x[0]===i),hint:lastHint,explanation:lastHint,pics:photoOrder.map(([id,j],k)=>[id,j,letters[k]])}]
 missionStep=0;renderMission()
}
function back(){if(current)openCell(current);else home()}
function plantPanel(t){
 return '<div class="row"><button onclick="back()">もどる</button><small>第 '+(missionStep+1)+' / 3 問</small></div><div class="mission-progress">'+rounds.map((v,j)=>'<span class="'+(j<missionStep?'passed':j===missionStep?'active':'')+'">'+(j<missionStep?'✓ ':'')+v.stage+'</span>').join('')+'</div><span class="tag">'+lessons[plantID][0]+'</span><h2>'+t.q+'</h2><small>写真を押すと大きくなるよ</small><div class="'+(missionStep===2?'findpic':'')+'">'+pair(...t.pics)+'</div>'
}
function mystery(index){
 const [id,j]=photoOrder[index],dialog=$('#viewer'),name='写真 '+['Ａ','Ｂ','Ｃ'][index]
 dialog.innerHTML='<div class="row"><b id="phototitle">'+name+'</b><button autofocus onclick="this.closest(\'dialog\').close()">閉じる</button></div><img src="'+photos[id][j].src+'" alt="'+name+'"><div class="row"><button onclick="mystery('+(index+2)%3+')">‹ 前の写真</button><button onclick="mystery('+(index+1)%3+')">次の写真 ›</button></div>'
 if(!dialog.open)dialog.showModal()
}
function book(){album.innerHTML='<div class="row"><b>わたしの図鑑　'+done.size+' / 12</b><button onclick="album.close()">閉じる</button></div><div class="plants">'+lessons.map((_,i)=>card(i,true)).join('')+'</div><p>集めた植物を押すと、もう一度クイズができるよ。</p>'+(storage?'':'この画面を閉じると記録が消える場合があります。');album.showModal()}
function clearBook(){if(confirm('あつめた しょくぶつを すべて けしますか？')){done.clear();try{localStorage.removeItem('yokozebook1')}catch{}home()}}
const landmarks=[['横瀬町役場',139.10008,35.98731],['横瀬駅',139.09833,35.9845],['芦ヶ久保駅',139.13701,35.9768],['法長寺',139.107876,35.983869],['武甲山',139.09743,35.95185],['横瀬地区',139.109,35.997],['芦ヶ久保地区',139.155,35.988]]
const places=[
 ['語歌堂','ごかどう',139.105998,35.999066,5],
 ['卜雲寺','ぼくうんじ',139.114265,35.983704,6],
 ['法長寺','ほうちょうじ',139.107876,35.983869,7],
 ['西善寺','さいぜんじ',139.108686,35.973068,8],
 ['明智寺','あけちじ',139.102833,35.984099,9],
 ['大慈寺','だいじじ',139.095725,35.997187,10],
 ['横瀬小学校','よこぜしょうがっこう',139.101009,35.988457,0],
 ['横瀬中学校','よこぜちゅうがっこう',139.098887,35.992148,0]
]
let schools=true,temples=true
let roadsOn=true
const roadLayers=['local-edge','local-line','road-edge','road-line']
function syncRoads(){
 const button=$('#roads')
 button.setAttribute('aria-pressed',String(roadsOn))
 button.querySelector('small').textContent=roadsOn?'ON':'OFF'
 document.querySelectorAll('.roadKey').forEach(key=>key.hidden=!roadsOn)
 $('#base').classList.toggle('roads-off',!roadsOn)
 if(ready&&!flat){
  for(const id of roadLayers)map.setLayoutProperty(id,'visibility',roadsOn?'visible':'none')
 }
}
function switchRoads(){roadsOn=!roadsOn;syncRoads()}
function updatePlaces(){
 for(const [id,on] of [['temples',temples],['schools',schools]]){
  const b=$('#'+id);b.setAttribute('aria-pressed',String(show&&on));b.querySelector('small').textContent=show&&on?'ON':'OFF'
 }
}
function switchPlace(type){
 if(!show){show=true;temples=type==='temples';schools=!temples;$('#toggle').textContent='目印 ON'}
 else if(type==='schools')schools=!schools
 else temples=!temples
 updatePlaces();labels()
}
function schoolSign(x,y){
 return '<g transform="translate('+x+' '+y+')" aria-hidden="true"><rect width="21" height="21" rx="5" fill="#59459e"/><path d="M3 17V9H7V7L10.5 4L14 7V9H18V17Z" fill="#fff"/><circle cx="10.5" cy="8" r="1.7" fill="#ffd572"/><path stroke="#59459e" stroke-width="2" d="M6 11v3m9-3v3m-4.5-1v4"/></g>'
}
function placeLabels(project,w,h,busy){
 const points=places.map(([name,kana,a,b,num],i)=>{
  const [x,y]=project([a,b]);return {x,y,num,name,kana,i}
 }).filter(p=>(p.num?temples:schools)&&p.x>=0&&p.x<=w&&p.y>=0&&p.y<=h)
 let lines='',texts='',dots=''
 const blocked=(X,Y,W,H)=>busy.some(([a,b,c,d])=>X<c+2&&X+W>a-2&&Y<d+2&&Y+H>b-2)
 const narrow=w<470
 const scale=flat?cam.z:overview?2**(map.getZoom()-overview.zoom):1
 points.sort((a,b)=>a.y-b.y||a.x-b.x)
 for(const p of points){
  const {x,y,num,name,kana,i}=p
  const ink=num?'#973e29':'#59459e'
  const W=num?(narrow?78:91):(narrow?104:122),H=29
  const side=([1,2,3,0].includes(i)?1:-1)
  let best=null,score=Infinity
  const candidates=[1,w-W-1,x+11,x-W-11,x-W/2]
  if(scale<2.3)candidates.push(w-W-62,53)
  if(w<470)for(let i=5;i<w-W;i+=12)candidates.push(i)
  for(const X of candidates){
   if(X<1||X+W>w-1)continue
   for(let Y=1;Y+H<=h-1;Y+=3){
    if(blocked(X,Y,W,H))continue
    const endX=limit(x,X,X+W),endY=limit(y,Y,Y+H)
    const dist=Math.hypot(x-endX,y-endY)
    if(dist<3)continue
    const crowded=points.some(q=>q.x>X-4&&q.x<X+W+4&&q.y>Y-4&&q.y<Y+H+4)
    const cost=dist+Math.abs(y-Y-H/2)*.4+(crowded?230:0)+(scale<2.3?((X<3||X+W>w-3)?0:95)+((X+W/2-x)*side<0?70:0):0)
    if(cost<score){score=cost;best=[X,Y,endX,endY]}
   }
  }
  dots+='<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="'+ink+'" stroke="white" stroke-width="1.2"/>'
  if(!best)continue
  const [X,Y,ex,ey]=best
  busy.push([X,Y,X+W,Y+H])
  const tx=X+(W+22)/2
  const label=num?num+'番 '+name:name
  lines+='<path stroke="'+ink+'" stroke-opacity=".82" stroke-width="1.1" fill="none" d="M'+x+' '+y+' L'+ex+' '+ey+'"/>'
  texts+='<g data-place="'+i+'"><rect x="'+X+'" y="'+Y+'" width="'+W+'" height="29" rx="7" fill="#fffefa" stroke="'+ink+'" stroke-width=".8"/>'+(num?landmarkIcon(3,X+3,Y+4):schoolSign(X+3,Y+4))+'<text text-anchor="middle" fill="'+ink+'" x="'+tx+'" y="'+(Y+10)+'" font-size="'+(narrow?7.6:8.6)+'">'+kana+'</text><text text-anchor="middle" x="'+tx+'" y="'+(Y+24)+'" font-size="'+(narrow?10.5:11.5)+'">'+label+'</text></g>'
 }
 return [lines+dots,texts]
}

function toggle(){show=!show;if(show){schools=true;temples=true}updatePlaces();$('#toggle').textContent='目印 '+(show?'ON':'OFF');labels()}
function xy([x,y]){return [15+(x-139.086)*4300,35+(36.009-y)*5300]}
function landmarkIcon(i,x,y){
 const signs=[
 '<path d="M2 9L12 3L22 9Z M3 20H21M6 11V18M12 11V18M18 11V18" stroke="white" stroke-width="2" fill="white"/>',
 '<rect x="5" y="3" width="14" height="14" rx="3" fill="white"/><path d="M8 17L5 21M16 17L19 21M7 20H17" stroke="white" stroke-width="1.5"/><path d="M7 6H17V11H7Z" fill="#246399"/><circle cx="8" cy="14" r="1.3" fill="#246399"/><circle cx="16" cy="14" r="1.3" fill="#246399"/>',
 '',
 '<path d="M12 2V6M3 8Q8 9 12 5Q16 9 21 8L19 11H5Z M2 13Q8 14 12 10Q16 14 22 13L20 16H4Z" fill="#ffe198" stroke="#ffe198" stroke-width="1.1"/><path d="M7 16V20M17 16V20M12 16V20M4 21H20" stroke="white" stroke-width="2"/>',
 '<path d="M1 19L9 6L12 10L15 4L23 19Z" fill="#fff"/><path d="M4 18L9 10L11 14L13 12L15 13L17 10L21 18Z" fill="#addb87"/>'
 ]
 return '<g transform="translate('+x+' '+y+') scale(.85)" aria-hidden="true"><rect width="24" height="24" rx="6" fill="'+['#625291','#246399','#246399','#a83f2c','#24644f'][i]+'"/>'+signs[i===2?1:i]+'</g>'
}
function labels(){
 if(!spots||(!flat&&!ready))return
 let l=$('#overlay'),w=l.clientWidth,h=l.clientHeight,k=Math.min(w/430,h/520)
 function project(p){if(!flat){const q=map.project(p);return [q.x,q.y]}let [x,y]=xy(p);return [w/2+k*cam.z*(x-cam.x),h/2+k*cam.z*(y-cam.y)]}
 if(flat)projectView(w,h,k*cam.z);else showZoom()
 let busy=[[0,0,50,70],[w-59,0,w,125]],lines='',texts=''
 let nums=spots.map((c,i)=>{let [x,y]=project(info(c).center);if(quest&&!mapTasks[quest.index].options.includes(i+1))return "";busy.push([x-14,y-14,x+14,y+14]);return '<g role="button" tabindex="0" aria-label="'+name(c)+'" style="cursor:pointer;pointer-events:all" transform="translate('+x+' '+y+')" onclick="focusCell(spots['+i+'])" onkeydown="if(event.key===\'Enter\')focusCell(spots['+i+'])"><circle r="12" fill="'+(current===c?'#f89b31':'#173e33')+'" stroke="white" stroke-width="2"/><text text-anchor="middle" y="4" fill="'+(current===c?'#173e33':'white')+'">'+(i+1)+'</text></g>'}).join('')
 let badges=''
 if(show)(quest?(quest.index===0?[1,2]:[4]):[1,2,4,-1,0,5,6]).forEach(i=>{
 if(i===-1){const extra=placeLabels(project,w,h,busy);lines+=extra[0];badges=extra[1];return}
 const [n,a,b]=landmarks[i],pad=i<5?23:0
 let [x,y]=project([a,b]),reading=n.replace(readingRE,key=>dict[key]),A=pad+Math.max(n.length*12+8,reading.length*8.8+8);if(x<0||y<0||x>w||y>h)return
 for(let r=0;r<11;r++)for(let dx of (i>=5?[0]:i===1?[-1,1]:[1,-1]))for(let dy of i===0?[-1,1]:[1,-1]){
 let u=limit(x+dx*(A/2+8+(r%3)*3),A/2+1,w-A/2-1),v=y+dy*((i>=5?0:14)+r*13),X=u-A/2,Y=v-18
 if(X<0||Y<0||X+A>w||Y+29>h||busy.some(([j,k,m,p])=>X<m+2&&X+A>j-2&&Y<p+2&&Y+29>k-2))continue
 busy.push([X,Y,X+A,Y+29])
 if(i<5)lines+='<path stroke="#214235" d="M'+x+' '+y+'L'+u+' '+v+'"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#173e33" stroke="white"/>'
 const tx=u+pad/2
 texts+='<rect x="'+X+'" y="'+Y+'" width="'+A+'" height="29" rx="6" fill="#fffffff5" stroke="#c2d4c5" stroke-width=".7"/>'+(pad?landmarkIcon(i,X+3,Y+4):'')+'<text font-size="9" text-anchor="middle" x="'+tx+'" y="'+(v-7)+'">'+reading+'</text><text text-anchor="middle" x="'+tx+'" y="'+(v+6)+'">'+n+'</text>';return
 }
 })
 l.innerHTML=lines+texts+badges+nums
}
function paint(){$('#toQuiz').classList.toggle('active',!!current);labels()}
function simple(){
 if(flat)return;flat=true;$('#map').style.display='none';$('#engine').textContent='簡易地図（MapLibre GL JS を起動できません）';$('#base').style.display='block'
 function path(a){if(!a.length)return '';return typeof a[0][0]==='number'?'M'+a.map(p=>xy(p).map(v=>v.toFixed(2)).join(',')).join('L'):a.map(path).join('')}
 const paths=(kind,style)=>data.features.filter(f=>info(f).kind===kind).map(f=>
  '<path d="'+path(f.geometry.coordinates)+'" '+style(f)+'/>').join('')
 const local=paths('localRoad',()=>''),major=(wide,narrow)=>paths('road',f=>'stroke-width="'+(info(f).cat===0?wide:narrow)+'"')
 $('#base').innerHTML=paths('veg',f=>'fill-rule="evenodd" fill="'+colors[info(f).t]+'"')+
  paths('river',()=>'fill="none" stroke="#287fc7" stroke-width="1.6"')+
  '<g class="roadPart" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">'+
  '<g id="minorEdge" stroke="#fff7e3">'+local+'</g><g id="minorLine" stroke="#906348">'+local+'</g>'+
  '<g stroke="#fffdf5">'+major(5.2,4)+'</g><g stroke="#97502b">'+major(2.7,1.7)+'</g></g>'+
  paths('town',()=>'fill="none" stroke="#204b39" stroke-width="2"')+
  paths('cell',f=>'stroke="#fff" fill="transparent" data-cell="'+info(f).code+'" style="cursor:pointer" onclick="focusCell(cells['+cells.indexOf(f)+'])"')
 syncRoads();paint()
}
const frame=$('#frame'), cam={x:215,y:260,z:1},held=new Map()
const limit=(v,a,b)=>Math.min(b,Math.max(a,v))
function place(x,y,z){
 cam.z=limit(z,1,10)
 cam.x=limit(x,215/cam.z,430-215/cam.z)
 cam.y=limit(y,260/cam.z,520-260/cam.z)
 labels()
}

function projectView(w,h,k){
 if(!k)return
 let W=w/k,H=h/k
 $('#base').setAttribute('viewBox',[cam.x-W/2,cam.y-H/2,W,H].join(' '))
 const detail=limit(Math.log2(cam.z)/3,0,1)
 $('#minorEdge').setAttribute('stroke-width',1.45+detail*1.45)
 $('#minorLine').setAttribute('stroke-width',.72+detail*.68)
 $('#minorLine').setAttribute('opacity',.7+detail*.3)
 $('#level').textContent=Number(cam.z.toFixed(1))+'×'
 $('#plus').disabled=cam.z>=10
 $('#minus').disabled=cam.z<=1
}
function shift(mult,from,to){
 const r=frame.getBoundingClientRect(),k=Math.min(r.width/430,r.height/520)
 if(!k)return
 const cx=r.left+r.width/2,cy=r.top+r.height/2
 const [a,b]=from||[cx,cy],[c,d]=to||[a,b],z=limit(cam.z*mult,1,10)
 place(cam.x+((a-cx)/cam.z-(c-cx)/z)/k,cam.y+((b-cy)/cam.z-(d-cy)/z)/k,z)
}

frame.addEventListener('wheel',e=>{cancelFocus();
 if(!flat)return
 if(e.ctrlKey&&Math.abs(e.deltaY)>90)return
 e.preventDefault()
 const dy=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?250:1)
 shift(Math.exp(-limit(dy,-200,200)*(e.ctrlKey?.009:.0026)),[e.clientX,e.clientY])
},{passive:false})
frame.addEventListener('keydown',e=>{cancelFocus();
 if(!flat)return
 if(e.target.closest('button'))return
 const step=60/cam.z
 const key={'+':zoomIn,'=':zoomIn,'-':zoomOut,'0':fit,ArrowRight:()=>place(cam.x+step,cam.y,cam.z),ArrowLeft:()=>place(cam.x-step,cam.y,cam.z),ArrowDown:()=>place(cam.x,cam.y+step,cam.z),ArrowUp:()=>place(cam.x,cam.y-step,cam.z)}
 if(Object.hasOwn(key,e.key)){e.preventDefault();key[e.key]()}
})
let moved=false
function fingers(){
 const [p,q]=held.values()
 return q?{mid:[(p[0]+q[0])/2,(p[1]+q[1])/2],dist:Math.max(1,Math.hypot(q[0]-p[0],q[1]-p[1]))}:{mid:p,dist:1}
}
frame.addEventListener('pointerdown',e=>{cancelFocus();
 if(!flat)return
 if(e.button!==0||e.target.closest('.zoom')||held.size>=2)return
 if(!held.size)moved=false
 held.set(e.pointerId,[e.clientX,e.clientY])
 if(held.size===2){
   moved=true
   for(const id of held.keys())if(!frame.hasPointerCapture(id))frame.setPointerCapture(id)
 }
})
window.addEventListener('pointermove',e=>{
 if(!held.has(e.pointerId))return
 const old=fingers()
 if(!moved&&Math.hypot(old.mid[0]-e.clientX,old.mid[1]-e.clientY)<5)return
 moved=true
 if(!frame.hasPointerCapture(e.pointerId))frame.setPointerCapture(e.pointerId)
 frame.classList.add('dragging')
 held.set(e.pointerId,[e.clientX,e.clientY])
 const now=fingers()
 shift(now.dist/old.dist,old.mid,now.mid)
})
function lift(e){
 held.delete(e.pointerId)
 if(!held.size)frame.classList.remove('dragging')
}
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,lift)
window.addEventListener('blur',()=>{held.clear();frame.classList.remove('dragging')})
frame.addEventListener('click',e=>{
 if(!flat)return
 if(moved&&e.detail&&!e.target.closest('.zoom')){e.preventDefault();e.stopImmediatePropagation()}
},true)
function flatLocate(c){
 if(cam.z<=1)return
 let [x,y]=xy(info(c).center)
 if(Math.abs(x-cam.x)>194/cam.z||Math.abs(y-cam.y)>235/cam.z)place(x,y,cam.z)
}

function photograph(i,j,label){
 const item=photos[i][j]
 return '<button type="button" class="photo" onclick="enlarge('+i+','+j+')" aria-label="'+(label||lessons[i][0]+'の'+item.caption)+'を拡大"><img src="'+item.src+'" alt=""><b>'+(label||item.caption)+'</b></button>'
}
function pair(...pics){return '<div class="photos">'+pics.map(p=>photograph(...p)).join('')+'</div>'}
function gallery(i){return pair(...photos[i].map((v,j)=>[i,j]))}
function enlarge(i,j){
 if(plantID!==10&&missionStep===2&&!missionAnswered&&$('#panel .findpic'))return mystery(photoOrder.findIndex(x=>x[0]===i&&x[1]===j))
 const dialog=$('#viewer'),item=photos[i][j],n=photos[i].length
 const title=(i===10&&($('#panel .mission-box')||($('#missionFeedback')&&missionStep===2&&!missionAnswered))?'なぞの木':lessons[i][0])+'　'+item.caption
 dialog.innerHTML='<div class="row"><b id="phototitle">'+title+'</b><button autofocus onclick="document.querySelector(\'#viewer\').close()">閉じる</button></div><img src="'+item.src+'" alt="'+title+'">'+(n>1?'<div class="row"><button onclick="enlarge('+i+','+(j+n-1)%n+')">‹ 前の写真</button><small>'+(j+1)+' / '+n+'</small><button onclick="enlarge('+i+','+(j+1)%n+')">次の写真 ›</button></div>':'')+'<p class="credit">'+item.credit+'</p>'
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function missionClue(t){
 if(missionStep===1)return '<b>どんぐりを見くらべよう</b>'+pair([1,1,'コナラ'],[10,2,'クヌギ'])+'<p>緑の実をつつむ「ぼうし」を見よう！ 写真を押すと大きくなるよ。</p>'
 if(missionStep===2)return pair([10,1,'秋のどんぐり'])+'<p>'+t.clue+'</p>'
 return '<b>① 横瀬駅の東のメモ</b><p>'+t.clue+'</p>'
}
function setupPhotos(){
 $('#credits').innerHTML=photos.map((group,i)=>'<li><b>'+lessons[i][0]+'</b><br>'+group.map(item=>item.caption+'　'+item.credit).join('<br>')+'</li>').join('')
 $('#viewer').addEventListener('click',e=>{if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close()})
}

// Keep the original mesh codes and vegetation classes. All layers use the embedded GeoJSON.
const extent=[[139.086,35.927],[139.179,36.009]],maxFactor=10
let overview=null
const meshByCode=new Map()
function mapStyle(){
 const kind=n=>['==',['get','kind'],n]
 return {
  version:8,
  sources:{yokoze:{type:'geojson',data, tolerance:0.1, maxzoom:16, buffer:64}},
  layers:[
   {id:'vegetation',type:'fill',source:'yokoze',filter:kind('veg'),paint:{'fill-color':['match',['get','t'],...colors.flatMap((color,i)=>[i,color]),'#95bbaa'],'fill-antialias':false}},
   {id:'water',type:'line',source:'yokoze',filter:kind('river'),paint:{'line-color':'#287fc7','line-width':1.6}},
   ...[true,false].map(edge=>({
    id:edge?'local-edge':'local-line',type:'line',source:'yokoze',filter:kind('localRoad'),
    layout:{'line-cap':'round','line-join':'round'},
    paint:{'line-color':edge?'#fff7e3':'#906348',
     'line-width':['interpolate',['linear'],['zoom'],11,edge?1.25:.65,13,edge?1.9:.95,16,edge?3:1.45],
     'line-opacity':['interpolate',['linear'],['zoom'],11,edge ? .85 : .65,15,1]}
   })),
   ...[true,false].map(edge=>({id:edge?'road-edge':'road-line',type:'line',source:'yokoze',filter:kind('road'),layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':edge?'#fffdf5':'#97502b','line-width':['case',['==',['get','cat'],0],edge?5.2:2.7,edge?4:1.7]}})),
   {id:'mesh',type:'fill',source:'yokoze',filter:kind('cell'),paint:{'fill-color':'#fff','fill-opacity':0}},
   {id:'grid',type:'line',source:'yokoze',filter:kind('cell'),paint:{'line-color':'#ffffff','line-width':1,'line-opacity':0.88}},
   {id:'boundary',type:'line',source:'yokoze',filter:kind('town'),paint:{'line-color':'#204b39','line-width':2}}
  ]
 }
}
function keepInView({center,zoom}){
 if(!overview)return {}
 const c=overview.center, factor=1-Math.pow(2,Math.min(0,overview.zoom-zoom))
 const dx=(extent[1][0]-extent[0][0])*0.5*factor,dy=(extent[1][1]-extent[0][1])*0.5*factor
 return {center:new maplibregl.LngLat(limit(center.lng,c.lng-dx,c.lng+dx),limit(center.lat,c.lat-dy,c.lat+dy))}
}
function resizeMap(){
 if(flat||!map){labels();return}
 const previous=overview,old=map.getCenter(),ratio=previous?map.getZoom()-previous.zoom:0
 map.resize()
 overview=map.cameraForBounds(extent,{padding:25})
 map.setMinZoom(overview.zoom)
 map.setMaxZoom(overview.zoom+Math.log2(maxFactor))
 map.jumpTo({center:ratio>0.001?old:overview.center,zoom:overview.zoom+Math.max(0,ratio)})
 labels()
}
function showZoom(){
 if(!overview)return
 const factor=limit(Math.pow(2,map.getZoom()-overview.zoom),1,maxFactor)
 $('#level').textContent=Number(factor.toFixed(1))+'×'
 $('#plus').disabled=factor>=maxFactor-0.001
 $('#minus').disabled=factor<=1.001
}
function fit(){cancelFocus();
 if(flat)place(215,260,1)
 else if(overview)map.stop().jumpTo(overview)
}
function changeZoom(factor){cancelFocus();
 if(flat)shift(factor)
 else if(overview)map.stop().zoomTo(limit(map.getZoom()+Math.log2(factor),map.getMinZoom(),map.getMaxZoom()),{duration:180})
}
function zoomIn(){changeZoom(1.5)}
function zoomOut(){changeZoom(1/1.5)}
let tween=0
function cancelFocus(){if(tween)cancelAnimationFrame(tween);tween=0}
function focusSpeed(){return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:630}
function locate(c){
 const [lng,lat]=info(c).center
 const w=frame.clientWidth||400,h=frame.clientHeight||430
 const duration=focusSpeed()
 if(flat){
   cancelFocus()
   const [x,y]=xy([lng,lat]),k=Math.min(w/430,h/520)
   const z=limit(Math.min(w/(.0125*4300*k),h/(5300/120*k))*.53,2,7)
   const start={...cam}
   if(!duration||typeof requestAnimationFrame!=='function'){place(x,y,z);return}
   const begin=performance.now()
   function step(now){
    const t=limit((now-begin)/duration,0,1),a=t*t*(3-2*t)
    place(start.x+(x-start.x)*a,start.y+(y-start.y)*a,start.z+(z-start.z)*a)
    tween=t<1?requestAnimationFrame(step):0
   }
   tween=requestAnimationFrame(step)
 }else if(ready){
  const scale=Math.min(w,h)*.53
  const zoom=Math.log2(scale*360/(512*.0125))
  map.stop().easeTo({center:[lng,lat],zoom:limit(zoom,map.getMinZoom(),map.getMaxZoom()),duration})
 }
}
function focusCell(c){if(quest){answerTask(index(c)+1);return}
 openCell(c,true)
}
function selectAt(e){
 if(!ready||flat)return
 const marker=spots.find(c=>map.project(info(c).center).dist(e.point)<=15)
 if(marker){focusCell(marker);return}
 const hit=map.queryRenderedFeatures(e.point,{layers:['mesh']})[0]
 if(hit&&meshByCode.has(hit.properties.code))focusCell(meshByCode.get(hit.properties.code))
}
function startMap(){
 cells.forEach(c=>meshByCode.set(info(c).code,c))
 $('#engine').textContent='地図を読み込み中…'
 try{
   map=new maplibregl.Map({
    container:'map',style:mapStyle(),bounds:extent,fitBoundsOptions:{padding:25},
    attributionControl:false,dragRotate:false,touchPitch:false,maxPitch:0,keyboard:false,
    renderWorldCopies:false,transformCameraUpdate:keepInView,trackResize:false,
    fadeDuration:0,locale:{'Map.Title':'横瀬川とまわりの森'}
   })
 }catch(err){
   console.warn('MapLibre GL JS initialization failed',err)
   simple();return
 }
 frame.classList.add('interactive')
 map.touchZoomRotate.disableRotation()
 map.on('move',labels)
 map.on('click',selectAt)
 map.on('load',()=>{
  ready=true
  syncRoads()
  $('#engine').textContent='MapLibre GL JS ・ ホイールやピンチで拡大'
  paint()
  if(current)locate(current)
 })
 map.on('error',e=>{console.error(e.error);if(!ready)$('#engine').textContent='地図を読み込めませんでした。再読み込みしてください。'})
 resizeMap()
}
frame.addEventListener('keydown',e=>{cancelFocus();
 if(flat||!map||e.target.closest('button'))return
 const actions={'+':zoomIn,'=':zoomIn,'-':zoomOut,'0':fit,ArrowRight:()=>map.panBy([60,0]),ArrowLeft:()=>map.panBy([-60,0]),ArrowDown:()=>map.panBy([0,60]),ArrowUp:()=>map.panBy([0,-60])}
 if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
})

function init(){
 data=embeddedData;
 cells=data.features.filter(f=>info(f).kind==='cell');
 spots=ids.map(id=>cells.find(c=>info(c).code.endsWith(id)));
 if(spots.some(c=>!c))throw new Error('Missing cell');
 $('#key').insertAdjacentHTML('beforeend','<span class="roadKey"><i></i>大きな道</span>'+(data.features.some(f=>info(f).kind==='localRoad')?'<span class="roadKey minor"><i></i>ほかの道</span>':''))
 $('#temples svg').innerHTML=landmarkIcon(3,0,0)
 $('#schools svg').innerHTML=schoolSign(0,0)
 setupPhotos();startMap();home();
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(resizeMap).observe($('#frame'));
 else window.addEventListener('resize',resizeMap);
}
const dict=Object.fromEntries(`横瀬町役場:よこぜまちやくば 横瀬町内:よこぜまちない 横瀬町:よこぜまち 横瀬川:よこぜがわ 横瀬駅:よこぜえき 横瀬:よこぜ 芦ヶ久保駅:あしがくぼえき 芦ヶ久保:あしがくぼ 武甲山:ぶこうざん 法長寺:ほうちょうじ 地区:ちく 北東:ほくとう 北:きた 東側:ひがしがわ 西側:にしがわ 東:ひがし 西:にし 南:みなみ 森:もり 川:かわ 町:まち 畑:はたけ 山:やま 地図:ちず 図鑑:ずかん 植物:しょくぶつ 写真:しゃしん 探偵:たんてい 探索:たんさく 探:さが 選:えら 全体:ぜんたい 番号:ばんごう 場所:ばしょ 目印:めじるし 見本:みほん 見:み 正解:せいかい 登録:とうろく 問題:もんだい 問:もん 全部:ぜんぶ 全:ぜん 拡大:かくだい 縮小:しゅくしょう 移動:いどう 押:お 種類:しゅるい 水色:みずいろ 水辺:みずべ 色:いろ 線:せん 表:あらわ 第:だい 次:つぎ 約:やく 四方:しほう 代表種:だいひょうしゅ 代表:だいひょう 対象:たいしょう 名前:なまえ 今:いま 生:は 限:かぎ 別:べつ 調:しら 書:か 記録:きろく 入:はい 見くらべ:とくちょう 両方:りょうほう 最後:さいご 登場:とうじょう 保証:ほしょう 実際:じっさい 参考:さんこう 一度:いちど 挑戦:ちょうせん 仲間:なかま 開:ひら 閉:と 観察:かんさつ 示:しめ 続:つづ 集:あつ 消:き 画面:がめん 場合:ばあい 注目:ちゅうもく 読:よ 込:こ 再:さい 準備中:じゅんびちゅう 簡易:かんい 起動:きどう 遊:あそ 方:かた 音:おと
植生図:しょくせいず 植生:しょくせい 植林:しょくりん 群集:ぐんしゅう 群落:ぐんらく 低木:ていぼく 開放水域:かいほうすいいき 市街地:しがいち 水田:すいでん 雑草:ざっそう 伐採跡地:ばっさいあとち 茶畑:ちゃばたけ 工場地帯:こうじょうちたい 住宅地:じゅうたくち 路傍:ろぼう 空地:あきち 放棄:ほうき 石灰岩地:せっかいがんち 果樹園:かじゅえん 残存:ざんぞん 植栽樹群:しょくさいじゅぐん 公園:こうえん 墓地:ぼち 等:とう 造成地:ぞうせいち 竹林:ちくりん
一年中:いちねんじゅう 一本:いっぽん 何本:なんぼん 本:ほん 上部:じょうぶ 上:うえ 下:した 並:なら 中:なか 丸:まる 似:に 先:さき 共通:きょうつう 冬:ふゆ 出:だ 分:わ 初夏:しょか 前:まえ 包:つつ 反:そ 同:おな 向:む 地面:じめん 多:おお 大:おお 太:ふと 実:み 小枝:こえだ 小:ちい 幹:みき 平:たい 広:ひろ 当:あ 形:かたち 彩:いろど 手:て 指:ゆび 春:はる 木:き 朱色:しゅいろ 枚:まい 枝先:えださき 枝:えだ 柱:はしら 根:ね 樹皮:じゅひ 比:くら 毛:け 泳:およ 浅:あさ 海:うみ 物:もの 現:あらわ 球果:きゅうか 皮:かわ 真:ま 秋:あき 科:か 種:しゅ 空:そら 突起:とっき 紅葉:こうよう 細長:ほそなが 細:ほそ 緑:みどり 羽:はね 育:そだ 花:はな 若:わか 茶色:ちゃいろ 葉:は 赤茶色:あかちゃいろ 赤:あか 近:ちか 逆:さか 透明:とうめい 重:かさ 針:はり 長:なが 青:あお 顔:かお 魚:さかな 鳥:とり 黒:くろ 帽子:ぼうし 熟:じゅく`.split(/\s+/).map(p=>p.split(':')))
Object.assign(dict,{草:'くさ',何:'なに',外:'そと',横:'よこ',白:'しろ',夏:'なつ',植:'う',人:'ひと',玉:'たま',行:'い',土:'つち',目:'め',少:'すこ',根:'ね'})
Object.assign(dict,{左:'ひだり',右:'みぎ',短:'みじか',板:'いた',深:'ふか',切:'き',少:'すこ'})
Object.assign(dict,{細:'ほそ',道:'みち',大:'おお'})
Object.assign(dict,{駅:'えき',点:'てん',教:'おし',黄色:'きいろ',白:'しろ',丸:'まる',読:'よ',南東:'なんとう',間:'あいだ',小:'ちい',動:'うご'})
const readingRE=new RegExp(Object.keys(dict).sort((a,b)=>b.length-a.length).join('|'),'g')
function annotate(root){
 if(!root||root.nodeType!==1&&root.nodeType!==3)return
 if((root.nodeType===1?root:root.parentElement)?.closest('ruby,rt,svg,script,style,.credit,footer'))return
 if(root.nodeType===1){for(const child of Array.from(root.childNodes))annotate(child);return}
 const str=root.data
 if(!/[一-龥]/.test(str))return
 const fragment=document.createDocumentFragment()
 let end=0
 for(const m of str.matchAll(readingRE)){
  const word=m[0],pos=m.index
  let reading=dict[word]
  if(word==='出'&&['て','た','る'].includes(str[pos+1]))reading='で'
  if(word==='入'&&str[pos+1]==='れ')reading='い'
  if(word==='生'&&str[pos+1]==='き')reading='い'
  if(word==='開'&&str.slice(0,pos).endsWith('いがが'))reading='あ'
  if(word==='本'&&str[pos-1]==='1')reading='ぽん'
  if(word==='次'&&str[pos-1]==='3')reading='じ'
  if(word==='中'&&str[pos-1]==='み')reading='ちゅう'
  if(word==='手'&&str.slice(pos+1,pos+4)==='がかり')reading='て'
  fragment.append(str.slice(end,pos))
  const ruby=document.createElement('ruby'),rt=document.createElement('rt')
  rt.textContent=reading;ruby.append(word,rt);fragment.append(ruby);end=pos+word.length
 }
 if(end){fragment.append(str.slice(end));root.replaceWith(fragment)}
}
let soundEnabled=true,ctx,output
try{soundEnabled=localStorage.getItem('yokozeSound')!=='off'}catch{}
function startAudio(){
 if(!soundEnabled)return
 try{
  if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();output=ctx.createGain();output.connect(ctx.destination)}
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }catch{}
}
function chime(){
 if(!soundEnabled)return
 startAudio()
 if(!output)return
 try{
  const now=ctx.currentTime+0.015
  ;[988,784,988,784].forEach((freq,i)=>{
   const t=now+[0,.14,.34,.48][i],len=i===3?.55:.19
   const osc=ctx.createOscillator(),env=ctx.createGain()
   osc.type='sine';osc.frequency.value=freq
   env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(.14,t+.009)
   env.gain.exponentialRampToValueAtTime(.0001,t+len)
   osc.connect(env);env.connect(output);osc.start(t);osc.stop(t+len+.01)
  })
 }catch{}
}
function reflectSound(){
 for(const button of document.querySelectorAll('.sound')){
  button.setAttribute('aria-pressed',String(soundEnabled))
  button.textContent=soundEnabled?'♪ 音 ON':'♪ 音 OFF'
 }
}
function toggleSound(){
 soundEnabled=!soundEnabled
 if(soundEnabled)startAudio()
 if(output)output.gain.value=soundEnabled?1:0
 try{localStorage.setItem('yokozeSound',soundEnabled?'on':'off')}catch{}
 reflectSound()
}
function welcome(){
 const intro=$('#intro')
 $('#sample').src=photos[10][1].src
 reflectSound()
 const observer=new MutationObserver(records=>{
  for(const r of records)for(const node of r.addedNodes)if(node.isConnected)annotate(node)
 })
 for(const root of document.querySelectorAll('header,#mapTask,#panel,.head,#key,.bar,.north,dialog')){
  annotate(root);observer.observe(root,{childList:true,subtree:true})
 }
 intro.querySelector('.tour').insertAdjacentHTML('afterbegin',moriGuide('こんにちは！ ぼくはどんちゃん。いっしょに森へ行こう！'));
 intro.showModal()
}

// Keep the quiz usable if the supplementary road file is unavailable.
async function loadGeoJSON(path){
 const response=await fetch('data/processed/'+path)
 if(!response.ok)throw new Error(path+' HTTP '+response.status)
 return response.json()
}
async function boot(){
 try {
  const [base,local]=await Promise.all([
   loadGeoJSON('yokoze.geojson'),
   loadGeoJSON('local-roads.geojson?v=c7a531e8b277').catch(e=>{console.warn(e);return null})
  ])
  embeddedData=base
  if(local)embeddedData.features.push(...local.features)
  else $('#key').insertAdjacentHTML('beforeend','<span>細い道を読みこめませんでした。</span>')
  init();welcome();
 }catch(e){
  console.error(e);
  $('#engine').textContent='地図データを読み込めませんでした。GitHub Pagesで開くか、再読み込みしてください。';
  $('#panel').innerHTML='<p>地図データを読みこめませんでした。ページを開きなおしてね。</p>';
 }
}
boot();
