'use strict';
const data=[
 {name:'Бытовка',series:'СМЕНА',desc:'Для участка, бригады или временного офиса.',default:1,sizes:[[4,2.4,310000],[6,2.4,390000],[7,2.4,465000]],layouts:['Открытая','С тамбуром'],inc:['Утеплённый контур, облицовка и внутренняя отделка','Дверь, окно, базовая электрика','Без сантехники и отопления'],opts:[['Тамбур / перегородка',35000,'partition'],['Усиленное утепление',60000,'insul'],['Дополнительное окно',28000,'window'],['Конвектор',14000,'heat']]},
 {name:'Гостевой дом',series:'ТАЙГА',desc:'Студия для гостевого участка или базы отдыха.',default:0,sizes:[[6,3,1850000],[7,3,2100000],[8,3,2350000]],layouts:['Студия','Спальное место за перегородкой'],inc:['Отделка внутри и снаружи, окна и дверь','Базовая электрика и отопление','Зона под санузел, приборы не включены'],opts:[['Перегородка спальной зоны',75000,'partition'],['Готовый санузел',145000,'bathroom'],['Терраса 6 м²',120000,'deck'],['Панорамное окно',95000,'glass'],['Усиленное утепление',115000,'insul'],['Баня-бочка 4 м отдельным изделием',290000,'barrel']]},
 {name:'Семейный дом',series:'ПРОСТОР',desc:'Два модуля с отдельной спальней и гостиной.',default:0,sizes:[[6,6,3550000],[7,6,4100000],[8,6,4670000]],layouts:['1 спальня + кухня-гостиная','2 спальни + общая зона'],inc:['Два модуля, внутренняя и наружная отделка','Базовые отопление и электрика','Внутренний санузел с приборами; без внешних сетей'],opts:[['Перегородка второй спальни',95000,'partition'],['Терраса 9 м²',180000,'deck'],['Панорамное окно',135000,'glass'],['Усиленное утепление',190000,'insul'],['Баня-бочка 4 м отдельным изделием',290000,'barrel']]},
 {name:'Баня-бочка',series:'ПАР',desc:'Самостоятельная баня для места отдыха.',default:1,sizes:[[3,0,235000],[4,0,290000],[5,0,345000]],layouts:[''],inc:['Деревянный корпус и полки','Дровяная печь и дымоход (демо-сценарий)','Тип отделений зависит от длины'],opts:[['Панорамное окно',45000,'glass'],['Бак для воды',18000,'tank'],['Козырёк у входа',22000,'canopy']]}
];
const $=id=>document.getElementById(id);
const fmt=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1});
const cash=x=>fmt.format(x)+' ₽';
const dim=(a,b)=>b?fmt.format(a)+' × '+fmt.format(b)+' м':a+' м';
const calc=(base,extras,q)=> (base+extras.reduce((s,o)=>s+o[1],0))*q;
function make(tag,content,cl){const n=document.createElement(tag);if(content!=null)n.textContent=content;if(cl)n.className=cl;return n;}
function draw(i){
 if(i===3)return '<svg class="model-art" viewBox="0 0 300 190" aria-label="Схема бани-бочки" role="img"><path fill="#bac4b3" d="M29 135L174 163 275 106 124 90Z"/><path fill="#845a3a" d="M74 130L159 149 159 158 74 139ZM138 98L220 117 220 125 138 107Z"/><path fill="#674a36" d="M100 41L193 16Q236 15 247 68Q259 104 222 119L126 145Z"/><ellipse cx="106" cy="93" rx="47" ry="53" transform="rotate(-13 106 93)" fill="#b78155" stroke="#674a36" stroke-width="5"/><path d="M79 127V80Q99 59 119 79V133Z" fill="#263930" stroke="#e0b48a" stroke-width="5"/><path d="M157 128Q187 106 177 72Q172 44 156 26M208 115Q238 88 227 57Q222 34 204 19" fill="none" stroke="#3d4940" stroke-width="4"/><path d="M192 28V4H207V24" fill="#414b42"/></svg>';
 const roof=i===0?'#69756c':'#43554a',front=i===0?'#8f9b8f':'#a77854',side=i===0?'#58685d':'#394b40';const windows=i===0?'<path d="M124 99l29 6v26l-29-6Z" fill="#2c4943" stroke="#e5c4a4" stroke-width="3"/>':i===1?'<path d="M100 95l65 12v41l-65-13Z" fill="#263d33" stroke="#d6b189" stroke-width="4"/><path d="M131 100v41" stroke="#d6b189" stroke-width="2"/>':'<path d="M83 88l51 10v44l-51-10ZM145 100l30 6v44l-30-6Z" fill="#263d33" stroke="#d6b189" stroke-width="3"/>';
 const y=i===0?0:9;return '<svg class="model-art" viewBox="0 0 300 190" aria-label="Эскиз модуля" role="img"><path fill="#bec8b9" d="M27 137l145 38 107-57-145-32Z"/><path fill="#866448" d="M49 138l133 32 77-45v-8l-77 43-133-30Z"/><path fill="'+front+'" d="M56 77l129 27v54L56 128Z"/><path fill="'+side+'" d="M185 104l64-45v62l-64 37Z"/><path fill="'+roof+'" stroke="#2b3c32" stroke-width="2" d="M53 '+(77-y)+'l131 28 70-48-129-30Z"/><path stroke="#413c32" stroke-width="2" opacity=".45" d="M67 82v48m10-45v49m10-47v50m10-47v50m10-48v50m10-47v50m10-48v50m10-47v50m10-48v50m10-47v50m10-47v50"/>'+windows+(i===0?'<path d="M79 91l25 5v43l-25-6Z" fill="#56695e" stroke="#d4dbcb" stroke-width="2"/>':'')+'</svg>';
}
let selected=1,index=0,layout=0,qty=1, enabled=new Set();
function plans(i,a,b){
 const bath=i===3,w=350,h=!b?88:Math.round(Math.min(174,350*b/a)),x=55,y=32;
 const rect=(x,y,w,h,fill='#dce7dc')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+fill+'" stroke="#4e6553" stroke-width="2"/>';
 const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#24372b" font-size="12" font-family="system-ui">'+s+'</text>';
 let shape=rect(x,y,w,h);
 if(bath){
 const split=a===3?0:a===4?120:110;
 if(split)shape+=rect(x,y,split,h,'#eee0ca');
 if(a===5)shape+=rect(x+110,y,75,h,'#e3e7d8');
 if(split)shape+=txt(x+split/2,y+49,'Предбанник');
 if(a===5)shape+=txt(x+147.5,y+49,'Мойка');
 shape+=txt(x+(a===3?175:a===4?235:268),y+49,'Парная');
 }else if(i===0){
 if(layout)shape+=rect(x,y,90,h,'#eee0ca')+txt(x+45,y+h/2+5,'Тамбур');
 shape+=txt(x+(layout?220:175),y+h/2+5,'Основное помещение');
 }else if(i===1){
 if(layout)shape+=rect(x,y,106,h,'#eee0ca')+txt(x+53,y+h/2+5,'Спальная зона');
 shape+=rect(x+278,y,72,Math.min(58,h*.52),enabled.has('bathroom')?'#b8cec7':'#f0e2ca')+txt(x+314,y+26,enabled.has('bathroom')?'Санузел':'Под с/у');
 shape+=txt(x+(layout?188:157),y+h/2+9,'Студия');
 }else{
 shape+=rect(x,y,116,h,'#eee0ca');
 if(layout)shape+=rect(x,y,116,h/2,'#ede3ce')+txt(x+58,y+h/4+5,'Спальня 1')+txt(x+58,y+3*h/4+5,'Спальня 2');
 else shape+=txt(x+58,y+h/2+5,'Спальня');
 shape+=rect(x+273,y,77,64,'#b8cec7')+txt(x+311,y+34,'Санузел')+txt(x+225,y+h/2+11,'Кухня-гостиная');
 shape+='<path d="M171 '+(y+h/2)+'H405" fill="none" stroke="#7b9181" stroke-dasharray="4 4"/>';
 }
 if(enabled.has('deck'))shape+=rect(x+47,y+h+5,241,26,'#ead8be')+txt(x+168,y+h+23,i===1?'Терраса 6 м²':'Терраса 9 м²');
 const visibleH=y+h+(enabled.has('deck')?65:31);
 return '<svg viewBox="0 0 460 '+visibleH+'" role="img" aria-label="Схема: '+data[i].name+', '+dim(a,b)+'"><path d="M55 21H405" stroke="#829185"/>'+txt(230,17,fmt.format(a)+' м')+(b?txt(429,y+h/2,fmt.format(b)+' м'):'')+shape+'</svg><small>Схема для обсуждения. Не рабочий чертёж.</small>';
}
function showSelect(el,items,sel){el.replaceChildren();items.forEach((s,j)=>{const o=make('option',s);o.value=j;o.selected=j===sel;el.append(o);});}
function layoutName(m,a){return selected===3?(a===3?'Парная':a===4?'Парная + предбанник':'Парная + мойка + предбанник'):m.layouts[layout];}
function render(){
 const m=data[selected],[a,b,base]=m.sizes[index];const extras=m.opts.filter(o=>enabled.has(o[2]));const one=calc(base,extras,1),total=calc(base,extras,qty);
 $('types').querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===selected)));
 showSelect($('size'),m.sizes.map(([l,w])=>dim(l,w)+(w?' / '+fmt.format(l*w)+' м²':'')),index);
 showSelect($('layout'),selected===3?[layoutName(m,a)]:m.layouts,layout);
 $('layout').disabled=selected===3;
 $('scheme').innerHTML=plans(selected,a,b);
 $('included').replaceChildren(...m.inc.map(x=>make('li',x)));
 $('opts').replaceChildren(...m.opts.map(([name,price,key])=>{
 const l=make('label',null,'choice'),inp=make('input');inp.type='checkbox';inp.checked=enabled.has(key);inp.dataset.option=key;
 l.append(inp,make('span',name),make('b','+ '+cash(price)));
 inp.addEventListener('change',()=>toggle(key,inp.checked));return l;}));
 $('summary').textContent=m.series+' / '+dim(a,b);
 $('estimate-lines').replaceChildren();
 const row=(n,v)=>{const div=make('div',null,'price-line');div.append(make('span',n),make('b',v));$('estimate-lines').append(div);};
 row('Базовое изделие',cash(base));extras.forEach(([n,p])=>row(n,cash(p)));
 if(qty>1)row('Комплектация × '+qty,cash(one)+' / шт.');
 $('total').textContent=cash(total);
 $('logistics').textContent='Отдельно уточняются доставка, разгрузка, основание и подключение внешних сетей.'+(selected===2?' Стыковка и работы на участке требуют проверки.':selected===1?' Для модуля шириной 3 м проверяется маршрут перевозки.':'');
 $('result').hidden=true;$('feedback').textContent='';
}
function toggle(k,on){if(on)enabled.add(k);else enabled.delete(k);if(k==='partition')layout=on?1:0;render();$('opts').querySelector('[data-option="'+k+'"]')?.focus({preventScroll:true});}
function selectType(i){selected=i;index=data[i].default;layout=0;enabled=new Set();render();}
for(const [i,m] of data.entries()){
 const [a,b,base]=m.sizes[m.default],c=make('article',null,'model');c.innerHTML=draw(i);
 const div=make('div',null,'inner');div.append(make('p',m.series+' / '+dim(a,b)+(b?' · '+fmt.format(a*b)+' м²':''),'eyebrow'),make('h3',m.name),make('p',m.desc,'description'),make('p', 'Демо: '+cash(base),'base'));
 const go=make('button','Настроить');go.type='button';go.addEventListener('click',()=>{selectType(i);location.hash='config';});div.append(go);c.append(div);$('cards').append(c);
 const b2=make('button',m.name);b2.type='button';b2.addEventListener('click',()=>selectType(i));$('types').append(b2);
}
$('size').addEventListener('change',()=>{index=Number($('size').value);render();});
$('qty').addEventListener('change',()=>{qty=Number($('qty').value);render();});
$('layout').addEventListener('change',()=>{layout=Number($('layout').value);if(layout)enabled.add('partition');else enabled.delete('partition');render();});
$('place').addEventListener('input',()=>{$('result').hidden=true;});
$('request').addEventListener('submit',e=>{
 e.preventDefault();const m=data[selected],[a,b,base]=m.sizes[index],extras=m.opts.filter(o=>enabled.has(o[2])),place=$('place').value.trim();
 $('quote').value=['КОНТУР АЛТАЯ · предварительный демо-расчёт',m.name+' / '+m.series+' · '+dim(a,b)+(b?' · '+fmt.format(a*b)+' м² по габаритам':''),'Планировка: '+layoutName(m,a),'Количество: '+qty+' шт.','База за шт.: '+cash(base),...extras.map(([name,price])=>name+': +'+cash(price)+' / шт.'),'Итого за изделия: '+cash(calc(base,extras,qty)),place?'Куда доставить: '+place:'Адрес доставки пока не указан.',$('logistics').textContent,'Не оферта. Цена и состав подтверждаются производителем.'].join('\n');
 $('result').hidden=false;$('quote').focus();
});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('quote').value);$('feedback').textContent='Расчёт скопирован.';}catch{$('quote').select();$('feedback').textContent='Текст выделен, его можно скопировать вручную.';}});
$('download').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob(['\ufeff',$('quote').value],{type:'text/plain;charset=utf-8'}));const a=make('a');a.href=u;a.download='kontur-altai-raschet.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
render();
