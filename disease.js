// Диагностика по фото листа. Модель работает прямо в браузере, фото никуда не отправляется.
const LIB="https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5";
const MODEL="onnx-community/mobilenet_v2_1.0_224-plant-disease-identification-ONNX";
let clf=null,scan={img:null,html:"",busy:false};
const CROPS=[[/apple/,"Яблоня"],[/blueberry/,"Голубика"],[/cherry/,"Вишня"],[/corn|maize/,"Кукуруза"],[/grape/,"Виноград"],[/orange|citrus/,"Апельсин"],[/peach/,"Персик"],[/pepper/,"Перец"],[/potato/,"Картофель"],[/raspberry/,"Малина"],[/soybean/,"Соя"],[/squash/,"Кабачок/тыква"],[/strawberry/,"Клубника"],[/tomato/,"Томат"]];
const FUNGUS="Удалите поражённые листья, не мочите листву при поливе, улучшите проветривание. При распространении используйте фунгицид по инструкции.";
const VIRUS="Вирусы не лечатся: изолируйте растение и боритесь с насекомыми-переносчиками.";
const BACT="Удалите поражённые части, продезинфицируйте инструмент, не опрыскивайте листья водой.";
const SICK=[[/healthy/,"здоровое растение","Признаков болезни не видно. Продолжайте обычный уход."],
[/mosaic/,"вирус мозаики",VIRUS],[/curl/,"вирус жёлтого скручивания листьев",VIRUS],[/greening|huanglongbing/,"позеленение цитрусовых",VIRUS],
[/bacterial/,"бактериальная пятнистость",BACT],[/mite/,"паутинный клещ","Промойте листья, изолируйте растение, при сильном заражении используйте акарицид."],
[/scab/,"парша",FUNGUS],[/black rot/,"чёрная гниль",FUNGUS],[/rust/,"ржавчина",FUNGUS],[/mildew/,"мучнистая роса",FUNGUS],
[/early blight/,"альтернариоз",FUNGUS],[/late blight/,"фитофтороз",FUNGUS],[/northern leaf blight/,"гельминтоспориоз",FUNGUS],
[/leaf mold/,"бурая пятнистость (кладоспориоз)",FUNGUS],[/septoria/,"септориоз",FUNGUS],[/target spot/,"мишеневидная пятнистость",FUNGUS],
[/esca|measles/,"эска винограда",FUNGUS],[/scorch/,"ожог листьев",FUNGUS],[/spot|blight/,"пятнистость листьев",FUNGUS]];
function viewScan(){return `<h1>Диагностика листа</h1>
<div class="card"><div class="mu">Сфотографируйте один лист крупно, на однотонном фоне. Распознаются только: ${CROPS.map(c=>c[1].toLowerCase()).join(", ")}. Комнатные растения модель не знает.</div>
<label for="photo">Фото листа</label><input id="photo" type="file" accept="image/*" onchange="diagnose(this.files[0])" ${scan.busy?"disabled":""}></div>
${scan.img?`<div class="card"><img src="${scan.img}" alt="Выбранное фото" style="max-width:100%;border-radius:12px"></div>`:""}${scan.html}`}
const note=t=>`<div class="card" role="status">${t}</div>`;
async function diagnose(file){
 if(!file||scan.busy)return;
 if(scan.img)URL.revokeObjectURL(scan.img);
 scan={img:URL.createObjectURL(file),busy:true,html:note("Анализирую… Первый раз модель загружается из интернета, подождите.")};render();
 try{
  if(!clf){const {pipeline}=await import(LIB);clf=await pipeline("image-classification",MODEL,{dtype:"fp32"})}
  const res=await clf(scan.img,{top_k:3});
  scan.html=report(res);
 }catch(e){console.error(e);scan.html=note("Не получилось распознать. Проверьте интернет и выберите фото ещё раз.")}
 scan.busy=false;if(tab==="scan")render()}
function ru(label){const l=label.toLowerCase().replace(/_+/g," ");
 const c=CROPS.find(x=>x[0].test(l)),s=SICK.find(x=>x[0].test(l));
 return c&&s?{name:c[1]+": "+s[1],tip:s[2]}:{name:esc(label),tip:""}}
function report(res){const best=res[0],r=ru(best.label);
 if(best.score<0.5)return note("Не уверен в ответе. Попробуйте снять лист ближе, при дневном свете и на однотонном фоне.");
 return note(`<div class="name">${r.name}</div><div class="mu">Уверенность модели: ${Math.round(best.score*100)}%</div><p>${r.tip}</p>
<div class="mu">Другие варианты: ${res.slice(1).map(x=>ru(x.label).name+" ("+Math.round(x.score*100)+"%)").join("; ")}</div>
<div class="mu">Это подсказка, а не точный диагноз.</div>`)}
