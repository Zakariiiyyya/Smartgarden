const SPECIES=[
{k:"monstera",n:"Монстера",e:"🌿",w:7,light:"Яркий рассеянный",g:30,max:200,tip:"Поливайте, когда верхние 3 см почвы подсохли. Любит опору и опрыскивание листьев."},
{k:"ficus",n:"Фикус Бенджамина",e:"🌳",w:7,light:"Яркий рассеянный",g:25,max:180,tip:"Не переносит сквозняков и перестановок: может сбросить листья."},
{k:"zz",n:"Замиокулькас",e:"🪴",w:14,light:"Полутень или свет",g:12,max:90,tip:"Хранит воду в клубнях. Перелив опаснее засухи."},
{k:"sans",n:"Сансевиерия",e:"🌱",w:14,light:"Любой",g:10,max:100,tip:"Очень неприхотлива. Зимой поливайте раз в 3–4 недели."},
{k:"aloe",n:"Алоэ вера",e:"🌵",w:14,light:"Яркий, прямое солнце",g:8,max:60,tip:"Поливайте редко, только когда земля полностью сухая."},
{k:"spath",n:"Спатифиллум",e:"🌸",w:5,light:"Полутень",g:15,max:70,tip:"Показывает жажду опущенными листьями. Любит влажность."},
{k:"orch",n:"Орхидея фаленопсис",e:"🌺",w:7,light:"Яркий рассеянный",g:5,max:60,tip:"Погружайте горшок в воду на 10–15 минут, не лейте в розетку."},
{k:"cactus",n:"Кактус",e:"🌵",w:21,light:"Прямое солнце",g:3,max:50,tip:"Зимой в прохладе почти не поливайте."},
{k:"tomato",ann:1,n:"Томаты",e:"🍅",w:3,light:"Полное солнце",g:150,max:180,tip:"Поливайте под корень утром, не на листья. В жару полив чаще, но обильнее."},
{k:"cucumber",ann:1,n:"Огурцы",e:"🥒",w:2,light:"Солнце или полутень",g:120,max:200,tip:"Любят регулярный полив тёплой водой. Без влаги плоды горчат."},
{k:"strawberry",n:"Клубника",e:"🍓",w:3,light:"Полное солнце",g:15,max:30,tip:"Поливайте под корень, чтобы ягоды не гнили. Подстилайте солому."},
{k:"pepper",ann:1,n:"Перец",e:"🌶️",w:3,light:"Полное солнце",g:60,max:90,tip:"Тёплая вода и одинаковая влажность: от пересыхания цветы опадают."},
{k:"potato",ann:1,n:"Картофель",e:"🥔",w:5,light:"Полное солнце",g:80,max:90,tip:"Самый важный полив — во время цветения и образования клубней."},
{k:"marigold",ann:1,n:"Бархатцы (тагетесы)",e:"🌼",w:3,light:"Полное солнце",g:40,max:50,tip:"Засухоустойчивы. Поливайте под корень, в жару — раз в 3–4 дня."},
{k:"petunia",ann:1,n:"Петуния",e:"🌸",w:2,light:"Полное солнце",g:30,max:40,tip:"Любит частый полив, в жару — каждый день. Убирайте увядшие цветки."},
{k:"geranium",n:"Герань (пеларгония)",e:"🌺",w:4,light:"Яркий свет, солнце",g:25,max:60,tip:"Не заливайте: лишняя вода вредна. Листья не опрыскивайте."},
{k:"tulip",n:"Тюльпаны",e:"🌷",w:5,light:"Солнце или полутень",g:30,max:50,tip:"Поливайте в период роста и цветения. После цветения полив сокращайте."},
{k:"iris",n:"Ирисы",e:"🪻",w:5,light:"Полное солнце",g:30,max:80,tip:"Переносят засуху. Обильно поливайте только перед цветением."},
{k:"salvia",n:"Шалфей",e:"🌿",w:5,light:"Полное солнце",g:40,max:70,tip:"Любит солнце и дренаж. Поливайте умеренно."},
{k:"catmint",n:"Котовник",e:"🌱",w:7,light:"Солнце или полутень",g:40,max:60,tip:"Засухоустойчив. Достаточно поливать раз в неделю."},
{k:"rubber",n:"Фикус каучуконосный",e:"🌳",w:7,light:"Яркий рассеянный",g:30,max:200,tip:"Протирайте листья от пыли. Поливайте, когда верх почвы подсох."},
{k:"crassula",n:"Толстянка (денежное дерево)",e:"🪴",w:14,light:"Яркий свет",g:8,max:100,tip:"Хранит воду в листьях. Поливайте редко, зимой — раз в месяц."},
{k:"kalan",n:"Каланхоэ",e:"🌺",w:10,light:"Яркий свет",g:10,max:40,tip:"Суккулент: поливайте умеренно и не заливайте."}
];
const S=k=>SPECIES.find(s=>s.k===k)||SPECIES[0];
let plants=[],tab="today",showForm=null,openId=null,editId=null;
const clean=a=>(Array.isArray(a)?a:[]).filter(p=>p&&typeof p.name==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(p.last)&&p.interval>=1&&p.id!=null).map(p=>({...p,interval:Math.min(365,Math.round(p.interval)),height:+p.height>0?+p.height:20,species:SPECIES.some(s=>s.k===p.species)?p.species:SPECIES[0].k}));
try{plants=clean(JSON.parse(localStorage.getItem("plants")||"[]"))}catch(e){}
function save(){try{localStorage.setItem("plants",JSON.stringify(plants))}catch(e){}}
const day=86400000;
const fmt=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const todayStr=()=>fmt(new Date());
const dd=s=>Math.floor(new Date(s+"T00:00:00Z").getTime()/day);
const INDOOR=["monstera","ficus","zz","sans","aloe","spath","orch","cactus","rubber","crassula","kalan","geranium"];
const eff=p=>{const m=new Date().getMonth();return INDOOR.includes(p.species)&&(m===11||m<2)?Math.round(p.interval*(p.species==="cactus"?2:1.5)):p.interval};
const daysLeft=p=>dd(p.last)+eff(p)-dd(todayStr());
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function status(p){const d=daysLeft(p);
 if(d<0)return `<span class="pill late">Просрочено на ${-d} дн.</span>`;
 if(d===0)return `<span class="pill now">Полить сегодня</span>`;
 return `<span class="pill">Через ${d} дн.</span>`}
function forecast(p){const s=S(p.species);let h=p.height||20,out=[];const mg=s.ann?s.g/3:s.g/12,pts=s.ann?[1,2,3]:[3,6,12];
 for(let i=1;i<=12;i++){h+=mg*Math.max(0,1-h/s.max)*1.6;if(pts.includes(i))out.push([i,Math.round(h)])}
 return out}
function demo(){const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return fmt(d)};
plants=[{id:1,name:"Монстера",species:"monstera",interval:7,last:ago(9),height:45},{id:2,name:"Спатифиллум",species:"spath",interval:5,last:ago(5),height:30},{id:3,name:"Томаты",species:"tomato",interval:3,last:ago(1),height:60},{id:4,name:"Клубника",species:"strawberry",interval:3,last:ago(3),height:15},{id:5,name:"Алоэ вера",species:"aloe",interval:14,last:ago(4),height:25}];save();render()}
function water(id){const p=plants.find(x=>x.id===id);p.last=todayStr();p.hist=[p.last,...(p.hist||[])].filter((v,i,a)=>a.indexOf(v)===i).slice(0,8);save();render()}
let confirmId=null;function del(id){if(confirmId!==id){confirmId=id;render();return}plants=plants.filter(x=>x.id!==id);openId=null;confirmId=null;save();render()}
function submit(){
 const g=i=>document.getElementById(i).value,k=g("f-sp"),e=plants.find(x=>x.id===editId);
 const h=Math.min(1000,Math.max(1,parseFloat(g("f-h"))||20));
 const iv=Math.min(365,Math.max(1,parseInt(g("f-iv"))||S(k).w));
 const l=g("f-last"),last=l&&l<=todayStr()?l:todayStr(),n=g("f-name").trim();
 if(e){Object.assign(e,{name:n||S(k).n,species:k,interval:iv,last,height:h});showForm=null;editId=null}
 else{plants.push({id:Date.now(),name:n||S(k).n,species:k,interval:iv,last,height:h});showForm=null;tab="plants"}
 save();render()}
function card(p,extra=""){const s=S(p.species);
 return `<div class="card"><div class="row" role="button" tabindex="0" onclick="openId=${p.id};render()" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();openId=${p.id};render()}" style="cursor:pointer"><div class="emo">${s.e}</div>
 <div class="grow"><div class="name">${esc(p.name)}</div><div class="mu">${s.n} · каждые ${eff(p)} дн.${eff(p)!==p.interval?" ❄️":""}</div>${status(p)}</div>${extra}</div></div>`}
function viewToday(){
 const due=plants.filter(p=>daysLeft(p)<=0).sort((a,b)=>daysLeft(a)-daysLeft(b));
 const soon=plants.filter(p=>daysLeft(p)>0).sort((a,b)=>daysLeft(a)-daysLeft(b));
 if(!plants.length)return `<h1>Сегодня</h1><div class="empty">Пока нет растений.<br>Нажмите «+», чтобы добавить первое 🌱<br><br><button class="btn" onclick="demo()">Загрузить примеры</button></div>`;
 let h=`<h1>Сегодня</h1>`;
 h+=due.length?`<div class="mu" style="margin-bottom:8px">Нужно полить: ${due.length}</div>`+due.map(p=>card(p,`<button class="btn sm" onclick="event.stopPropagation();water(${p.id})">💧 Полил</button>`)).join(""):`<div class="card">✅ На сегодня всё полито</div>`;
 if(soon.length)h+=`<div class="mu" style="margin:16px 0 8px">Скоро</div>`+soon.slice(0,5).map(p=>card(p)).join("");
 return h}
function viewPlants(){return `<h1>Мои растения</h1>`+(plants.length?plants.map(p=>card(p)).join(""):`<div class="empty">Список пуст</div>`)}
function viewInfo(){return `<h1>Энциклопедия</h1>`+SPECIES.map(s=>`<div class="card"><div class="row"><div class="emo">${s.e}</div><div class="grow"><div class="name">${s.n}</div><div class="mu">Полив: раз в ${s.w} дн. · Свет: ${s.light}</div></div></div><p style="margin:10px 0 0">${s.tip}</p><div class="mu" style="margin-top:6px">Рост ≈ ${s.g} см ${s.ann?"за сезон":"в год"}, до ${s.max} см</div></div>`).join("")}
function viewForm(){const e=plants.find(x=>x.id===editId)||{},sp=e.species||SPECIES[0].k;
 return `<h1>${e.id?"Изменить растение":"Новое растение"}</h1><div class="card">
<label>Название (необязательно)</label><input id="f-name" value="${esc(e.name||"")}" placeholder="Например, Монстера из гостиной">
<label>Вид</label><select id="f-sp" onchange="document.getElementById('f-iv').value=S(this.value).w">${SPECIES.map(s=>`<option value="${s.k}"${s.k===sp?" selected":""}>${s.e} ${s.n}</option>`).join("")}</select>
<div class="two"><div><label>Полив раз в (дн.)</label><input id="f-iv" type="number" min="1" max="365" value="${e.interval||S(sp).w}"></div>
<div><label>Высота (см)</label><input id="f-h" type="number" min="1" value="${e.height||20}"></div></div>
<label>Последний полив</label><input id="f-last" type="date" max="${todayStr()}" value="${e.last||todayStr()}">
<div class="row" style="margin-top:16px"><button class="btn grow" onclick="submit()">Сохранить</button><button class="btn ghost" onclick="showForm=null;editId=null;render()">Отмена</button></div></div>`}
function viewDetail(){const p=plants.find(x=>x.id===openId);if(!p){openId=null;return viewToday()}
 const s=S(p.species),f=forecast(p),mx=Math.max(...f.map(x=>x[1]),p.height);
 return `<button class="btn ghost sm" onclick="openId=null;render()">← Назад</button>
 <div class="row" style="margin:14px 0"><div class="emo">${s.e}</div><div><h1 style="margin:0">${esc(p.name)}</h1><div class="mu">${s.n}</div></div></div>
 <div class="card">${status(p)}<p class="mu" style="margin:8px 0">Последний полив: ${p.last}. Интервал: ${eff(p)} дн.${eff(p)!==p.interval?" (зимой реже, базово "+p.interval+")":""}</p>${p.hist&&p.hist.length>1?`<p class="mu" style="margin:0 0 8px">История: ${p.hist.slice(0,5).join(", ")}</p>`:""}<div class="row"><button class="btn" onclick="water(${p.id})">💧 Полил сегодня</button><button class="btn ghost" onclick="editId=${p.id};showForm=1;render()">✏️ Изменить</button></div></div>
 <div class="card"><div class="name">Прогноз роста${s.ann?" (за сезон)":""}</div><div class="mu" style="margin-bottom:8px">Сейчас: ${p.height} см</div>
 ${f.map(([m,h])=>`<div class="mu">Через ${m} мес.: ~${h} см</div><div class="bar"><i style="width:${h/mx*100}%"></i></div>`).join("")}
 </div>
 <div class="card"><div class="name">Уход</div><p style="margin:6px 0 0">${s.tip}</p><div class="mu" style="margin-top:6px">Свет: ${s.light}</div></div>
 <button class="btn ghost" style="color:var(--bad)" onclick="del(${p.id})">${confirmId===p.id?"Нажмите ещё раз, чтобы удалить":"Удалить растение"}</button>`}
let chat=[{r:"b",t:"Привет! Я помощник Aigard. Назовите растение — расскажу всё: полив, свет, температуру, грунт, подкормку и проблемы. Или спросите: «Чем подкормить томаты?», «Почему желтеют листья монстеры?», «Что полить сегодня?»"}];
const msg=m=>`<div style="display:flex;justify-content:${m.r==="u"?"flex-end":"flex-start"};margin:8px 0"><div class="card" style="margin:0;max-width:85%;white-space:pre-line;${m.r==="u"?"background:var(--ac);color:#fff;border:0":""}">${esc(m.t)}</div></div>`;
const INFO={
monstera:["18–27 °C, не ниже 15 °C","Рыхлый питательный грунт; пересадка раз в 1–2 года весной","Раз в 2–4 недели с весны до осени комплексным удобрением","Жёлтые листья — переувлажнение, коричневые края — сухой воздух. Сок ядовит для питомцев."],
ficus:["18–25 °C, зимой не ниже 15 °C","Универсальный грунт с дренажом; пересадка раз в 1–2 года, взрослые реже","Раз в 2 недели весной и летом","Сбрасывает листья от сквозняков, перестановки и пересушки. Сок раздражает кожу, для питомцев токсичен."],
zz:["18–26 °C, не ниже 15 °C","Рыхлый грунт для суккулентов; пересадка раз в 2–3 года, когда клубням тесно","Раз в 1–2 месяца летом, слабым раствором","Главная беда — перелив: клубни гниют. Растение ядовито, работайте в перчатках."],
sans:["16–28 °C, зимой не ниже 10 °C","Грунт для кактусов и суккулентов; пересадка раз в 2–3 года, когда горшок трескается","Раз в 1–2 месяца летом суккулентным удобрением","Гниёт от лишней воды, особенно зимой. Терпит тень. Слегка токсична для питомцев."],
aloe:["18–27 °C, зимой 10–14 °C","Песчаный грунт для суккулентов; пересадка раз в 2–3 года","Раз в 1–2 месяца летом","Мягкие вялые листья — перелив, вытянутые — мало света. Для питомцев токсично."],
spath:["18–25 °C, не ниже 15 °C","Лёгкий рыхлый грунт; пересадка раз в год весной","Раз в 2 недели весной и летом","Не цветёт — мало света; листья поникли — пора полить; бурые кончики — сухой воздух. Токсичен при поедании."],
orch:["18–25 °C днём, ночью на 3–5 градусов прохладнее — так лучше цветёт","Только кора для орхидей, не обычная земля; пересадка раз в 2 года после цветения","Раз в 2–3 недели удобрением для орхидей, слабым раствором","Серебристые корни — пора поливать, вялые серые — перелив. Воздушные корни не обрезайте. Для питомцев безопасна."],
cactus:["Летом тепло, зимой прохладный покой 8–12 °C","Минеральный грунт для кактусов; пересадка раз в 2–3 года весной","Раз в месяц летом, зимой не кормить","Вытягивается без света, гниёт от влаги в холодный период. Зимой почти не поливайте."],
tomato:["Рассада 20–25 °C; в открытый грунт — когда нет заморозков, а ночью выше 10 °C","Плодородная почва, рассаду заглубляйте; подвязывайте и пасынкуйте","Раз в 2 недели: сначала азот, при цветении фосфор и калий","Фитофтороз, растрескивание плодов от неровного полива, опадение цветков в жару. Ботва токсична для питомцев."],
cucumber:["Теплолюбивы: 22–28 °C, ниже 12 °C растут плохо","Рыхлая плодородная почва; сеют, когда земля прогрелась; пересадку переносят плохо","Раз в 2 недели, лучше органикой","Горечь — от жары и неровного полива, ещё бывает мучнистая роса. Поливайте тёплой водой под корень."],
strawberry:["Зимостойкая, оптимально 15–25 °C","Лёгкая слабокислая почва; обновляйте посадки каждые 3–4 года, усы прореживайте","Весной азот, при цветении и после урожая — комплексное удобрение","Серая гниль в сырую погоду, слизни. Мульчируйте, чтобы ягоды не лежали на земле."],
pepper:["Рассада 22–26 °C, ниже 13 °C рост останавливается","Рыхлая плодородная почва; пикировку переносит плохо","Раз в 2 недели, азотом не перекармливайте","Сбрасывает цветки от жары выше 32 °C и от холода. С острыми сортами работайте в перчатках."],
potato:["Сажают, когда земля прогрелась до 8–10 °C","Рыхлая почва; окучивайте 2–3 раза за сезон","Золой или комплексным удобрением при посадке и до цветения","Колорадский жук, фитофтороз. Позеленевшие клубни и ботва ядовиты, их нельзя есть."],
marigold:["Любит тепло, заморозков не переносит","Любая лёгкая почва; сеют или высаживают рассаду после заморозков","Избыток азота даёт листья вместо цветов: хватит 1–2 подкормок за сезон","Паутинный клещ в жару и засуху. Срезайте увядшие цветки — будет цвести дольше."],
petunia:["18–25 °C, заморозки вредят","Рыхлая питательная почва; в кашпо нужен дренаж","Раз в неделю с начала бутонизации","Листья желтеют от нехватки железа и перелива. Отщипывайте увядшие цветки."],
geranium:["15–25 °C, зимой прохладно 8–12 °C","Лёгкий грунт с дренажом; пересадка раз в год весной, горшок небольшой","Раз в 2 недели во время цветения, лучше калийным","Листья желтеют — перелив, не цветёт — тесно или мало света. Для питомцев токсична."],
tulip:["Нужна холодная зима, цветёт ранней весной","Луковицы сажают осенью на 10–15 см в рыхлую почву","Весной при появлении ростков и после цветения","Гниют от застоя воды. Луковицы выкапывают после увядания листьев. Ядовиты для питомцев."],
iris:["Зимостойкие","Солнечное место, корневища сажайте неглубоко; делите кусты раз в 3–4 года","Весной фосфорно-калийное, азота умеренно","Заглублённое корневище не цветёт. Токсичны при поедании."],
salvia:["Любит тепло и солнце, многие виды зимостойки","Лёгкая хорошо дренированная почва; весной обрезайте","Умеренно, 1–2 раза за сезон","Не любит застоя воды и тени. Обрезка после цветения даёт повторное цветение."],
catmint:["Зимостойкий, засухоустойчивый","Лёгкая дренированная почва; делите куст раз в 3–5 лет","Почти не требует подкормок","Обрезка после первого цветения вызывает вторую волну. Привлекает кошек и пчёл."],
rubber:["16–26 °C, не ниже 12 °C","Универсальный грунт с дренажом; пересадка раз в 1–2 года","Раз в 2–4 недели весной и летом","Листья желтеют и опадают от перелива или сквозняка. Протирайте их от пыли. Сок раздражает кожу, для питомцев токсичен."],
crassula:["18–25 °C, зимой 10–15 °C","Грунт для суккулентов; пересадка раз в 2–3 года","Раз в 1–2 месяца весной и летом","Сморщенные листья — не хватает воды, мягкие и опадающие — перелив. Для питомцев токсична."],
kalan:["18–25 °C, зимой не ниже 10 °C","Грунт для суккулентов; пересадка раз в 1–2 года","Раз в месяц весной и летом","Для цветения осенью нужен короткий день: около 12 часов темноты. Для питомцев токсично."]};
function answer(q){const t=q.toLowerCase(),words=t.split(/[^а-яёa-z0-9]+/);
 const has=k=>k.some(x=>t.includes(x));
 const stem=s=>{const w=s.n.toLowerCase().replace(/\(.*\)/,"").trim().split(" ")[0];return w.length>5?w.slice(0,-2):w.slice(0,-1)};
 const AL={ficus:["бенджамин","фикус"],rubber:["каучук","эласт"],pepper:["перец","перц","перчик"],aloe:["алоэ","алое"],crassula:["толстянк","денежн"]};
 const hits=SPECIES.flatMap(s=>(AL[s.k]||[stem(s)]).map(k=>({s,k}))).filter(o=>words.some(w=>w.startsWith(o.k))).sort((a,b)=>b.k.length-a.k.length);
 const sp=hits.length?hits[0].s:null;
 if(!sp){
  if(has(["что полить","сегодня","пора"])){if(!plants.length)return "Пока нет растений. Добавьте их или загрузите примеры на экране «Сегодня».";const d=plants.filter(p=>daysLeft(p)<=0);return d.length?"Сегодня нужно полить: "+d.map(p=>p.name).join(", ")+".":"На сегодня всё полито ✅"}
  return "Не нашёл такое растение в моей базе. Назовите его, например: монстера, томаты, тюльпаны. В базе растений: "+SPECIES.length+"."}
 if(has(["рост","выраст","высот","больш"])){const own=plants.find(p=>p.species===sp.k);let r=sp.n+": около "+sp.g+(sp.ann?" см за сезон, максимум до ":" см в год, максимум до ")+sp.max+" см.";if(own){const f=forecast(own);const m=sp.ann?2:6;r+=" Ваше растение «"+own.name+"» через "+m+" мес. будет примерно "+f.find(x=>x[0]===m)[1]+" см."}return r}
 if(has(["свет","солн","освещ","тень"]))return sp.n+": "+sp.light+".";
 const I=INFO[sp.k]||[],pick=(i,l)=>sp.e+" "+sp.n+" — "+l+": "+I[i];
 if(has(["температур","градус","холод","тепл","мороз"]))return pick(0,"температура");
 if(has(["пересад","грунт","почв","горшок"]))return pick(1,"грунт и пересадка");
 if(has(["подкорм","удобр","кормить"]))return pick(2,"подкормка");
 if(has(["жёлт","желт","сохн","вянет","вянут","болезн","вредит","проблем","гниет","гниль","опада","почему","ядовит","токсич","кошк","собак","питомц"]))return pick(3,"проблемы и особенности");
 if(has(["полив","поли","вод","часто"]))return sp.n+": полив раз в "+sp.w+" дн. "+sp.tip;
 const own=plants.find(p=>p.species===sp.k);
 return [sp.e+" "+sp.n,"💧 Полив: раз в "+sp.w+" дн. "+sp.tip,"☀️ Свет: "+sp.light,"🌡 Температура: "+I[0],"🪴 Грунт и пересадка: "+I[1],"🍃 Подкормка: "+I[2],"⚠️ Проблемы: "+I[3],"📏 Рост: около "+sp.g+(sp.ann?" см за сезон":" см в год")+", до "+sp.max+" см."].concat(own?["🌱 У вас: «"+own.name+"», следующий полив "+(daysLeft(own)<=0?"сегодня":"через "+daysLeft(own)+" дн.")]:[]).join("\n")}
function ask(x){const i=document.getElementById("q"),q=(x||(i&&i.value)||"").trim();if(!q)return;
 chat.push({r:"u",t:q});chat.push({r:"b",t:answer(q)});
 document.getElementById("chat").innerHTML=chat.map(m=>msg(m)).join("");if(i)i.value="";window.scrollTo(0,document.body.scrollHeight)}
function viewBot(){return `<h1>Помощник</h1><div id="chat">${chat.map(m=>msg(m)).join("")}</div>
<div class="row" style="margin-top:10px"><input id="q" placeholder="Задайте вопрос…" onkeydown="if(event.key==='Enter')ask()"><button class="btn" onclick="ask()">→</button></div>
<div style="margin-top:10px">${["Что полить сегодня?","Расскажи про монстеру","Чем подкормить томаты?","Почему желтеют листья алоэ?"].map(x=>`<button class="btn ghost sm" style="margin:0 6px 6px 0" onclick="ask('${x}')">${x}</button>`).join("")}</div>`}
function render(){
 const y=window.scrollY,key=showForm?"f":openId?"d"+openId:tab;if(!openId)confirmId=null;const a=document.getElementById("app");
 a.innerHTML=showForm?viewForm():openId?viewDetail():tab==="today"?viewToday():tab==="plants"?viewPlants():tab==="bot"?viewBot():tab==="scan"?viewScan():viewInfo();
 if(!showForm&&!openId&&tab!=="info"&&tab!=="bot"&&tab!=="scan")a.innerHTML+=`<button class="btn fab" onclick="editId=null;showForm=1;render()" aria-label="Добавить">+</button>`;
 const t=[["today","💧","Сегодня"],["plants","🪴","Растения"],["info","📖","Энциклопедия"],["scan","📷","Диагноз"],["bot","🤖","Помощник"]];
 document.getElementById("nav").innerHTML=t.map(([k,i,n])=>`<button class="${tab===k?"on":""}" onclick="tab='${k}';showForm=null;openId=null;render()"><span>${i}</span>${n}</button>`).join("");
 window.scrollTo(0,key===lastView?y:0);lastView=key}
function isDark(){const d=document.documentElement.dataset.theme;return d?d==="dark":matchMedia("(prefers-color-scheme: dark)").matches}
function setTheme(t){document.documentElement.dataset.theme=t;document.getElementById("tg").textContent=t==="dark"?"☀️":"🌙";const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"#111a14":"#2f8f4e"}
function toggleTheme(){const t=isDark()?"light":"dark";setTheme(t);try{localStorage.setItem("theme",t)}catch(e){}}
let st=null;try{st=localStorage.getItem("theme")}catch(e){}
setTheme(st==="dark"||st==="light"?st:(isDark()?"dark":"light"));
let lastView="";render();
