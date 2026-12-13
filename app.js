const appVersion=releases[0].version

// WebKit also sends gesture events for a pinch. Leave single touches and clicks alone.
if(navigator.maxTouchPoints>0){
 for(const type of ['gesturestart','gesturechange']){
  document.addEventListener(type,event=>event.preventDefault(),{passive:false})
 }
}

// Android can resize the visible area before CSS viewport units settle after a reload.
function syncHeight(){
 const viewport=window.visualViewport
 if(viewport&&Math.abs(viewport.scale-1)>.01)return
 const height=Math.floor(viewport?.height||window.innerHeight)
 if(height>0)document.documentElement.style.setProperty('--visible-height',height+'px')
}
syncHeight()
window.visualViewport?.addEventListener('resize',syncHeight)
window.addEventListener('resize',syncHeight)
window.addEventListener('pageshow',syncHeight)
document.addEventListener('visibilitychange',syncHeight)
const $=s=>document.querySelector(s)
const main=$('main'),modal=$('dialog')
const icons={
data:'M3 7h18M3 17h18M8 4v6m8 4v6',
lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
calendar:'M3 5h18v16H3ZM8 3v4m8-4v4M3 10h18m-13 5h.2m4 0h.2m4 0h.2',
plus:'M12 5v14M5 12h14',back:'M15 5l-7 7 7 7',close:'M6 6l12 12M18 6 6 18',search:'M17 17l4 4 M18 11a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
check:'M5 12l5 5L20 7',home:'M3 11 12 3l9 8v8a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z',
catalog:'M3 4q0-1 1-1h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1ZM14 4q0-1 1-1h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1ZM3 15q0-1 1-1h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1ZM17.5 14v7M14 17.5h7',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
reset:'M3 5v6h6M3.3 11a9 9 0 1 1 2.8 8',
star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
more:'M4 12h.1m7.9 0h.1m7.9 0h.1',
note:'M3 3h18v13H9l-6 5ZM8 8h8m-8 4h5',
target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
}
const icon=(id,size=22)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${id==='more'?4:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`
const paw='<svg width="30" height="30" viewBox="0 0 32 32" fill="#ffd18a" style="transform:rotate(-17deg)"><ellipse cx="5" cy="13" rx="3.3" ry="4.4"/><ellipse cx="12" cy="7" rx="3.3" ry="4.5"/><ellipse cx="21" cy="7" rx="3.3" ry="4.5"/><ellipse cx="28" cy="14" rx="3.2" ry="4.3"/><path d="M6 23q10-20 20 0c4 10-6 6-10 6S2 33 6 23"/></svg>'
const themes=[['#ffd277','#58422e'],['#ff9fb0','#563344'],['#8addc4','#294844'],['#9dcfff','#32445b'],['#ffae7a','#553932'],['#c7b4ff','#423858'],['#c4e489','#404a30'],['#ff9586','#59363a']]
const props={
chips:'<path fill="#ff7748" d="M52 99l-3-11 8 2 7-3 8 3 9-3 8 3 8-3 7 3 7-2-3 11-3 29 4 7H51l4-7Z"/><path d="M54 96h52m-52 33h52" stroke="#ffbf61"/><ellipse cx="80" cy="112" rx="19" ry="13" fill="#fff2ba"/><path d="M77 108q1-10 13-3t-5 14" fill="#ffa927"/><path d="M66 113q9-14 18 0-6 13-18 0Z" fill="#ffcf54"/>',
candy:'<g transform="rotate(-12 80 112)"><path fill="#fa8092" d="m66 105-19-9 2 10-4 7 5 6-2 8 18-9m27-13 19-9-2 10 4 7-5 6 2 8-18-9"/><circle cx="80" cy="111" r="20" fill="#ff8298"/><path d="M62 108q14-3 19-16m-15 31q19-6 27-25m-12 32q12-6 17-16" fill="none" stroke="#fff2dc" stroke-width="7"/></g>',
phone:'<g transform="rotate(10 80 110)"><rect x="61" y="82" width="38" height="54" rx="7" fill="#8b99f8"/><circle cx="69" cy="90" r="3" fill="#fff"/><path d="M80 120q-17-12-7-16 5-2 7 3 6-8 11-1 3 6-11 14Z" fill="#ffb5c5"/></g>',
cup:'<path d="M95 99c27-5 25 28-4 23" fill="none" stroke="#ffbd71" stroke-width="7"/><path fill="#ffb565" d="M55 98h48q0 36-23 36t-25-36Z"/><ellipse cx="79" cy="98" rx="24" ry="6" fill="#fff6df"/><ellipse cx="79" cy="99" rx="18" ry="4" fill="#8a513f" stroke="none"/><path fill="none" stroke="#fff1dc" d="M73 89q-6-4 0-9m12 9q-6-4 0-9"/>',
moon:'<path fill="#ffd467" d="M88 86c-43-9-43 54-2 48q17-2 20-22-30 12-18-26Z"/><path fill="#fff9c8" d="m102 84 4 8 8 3-8 3-4 8-4-8-8-3 8-3Z"/>',
bag:'<path fill="#75d4b4" d="M57 98h46l5 35H52Z"/><path fill="none" d="M68 102q1-33 23-14l2 14"/><path d="M80 125q-18-12-8-16 5-2 8 3 6-8 11-1 3 6-11 14Z" fill="#fff6dc"/>',
glass:'<path fill="#ffe7ef" d="M63 84h34q6 29-17 32-23-3-17-32ZM80 116v15m-13 1h26"/><path fill="#d34e70" d="M63 97q9-5 17 0t17 0q-1 18-17 18t-17-18Z"/>',
drink:'<path d="M77 103 91 82h12" fill="none" stroke="#fff4d5" stroke-width="5"/><path d="M60 96h40l-6 38H66Z" fill="#ff8f97"/><path d="M59 94h42v7H59Z" fill="#fff3d4"/><circle cx="80" cy="117" r="8" fill="#ffe17e"/>',
clock:'<circle cx="80" cy="111" r="24" fill="#fe9178"/><circle cx="80" cy="111" r="18" fill="#fff7d5"/><path d="M80 99v12l9 5" fill="none"/>',
game:'<path fill="#aa9aff" d="M51 103Q56 89 72 97h17q16-8 20 6l6 20q-1 16-20 0H65q-19 16-20 0Z"/><path d="M59 110h13m-6-6v12"/><circle cx="90" cy="113" r="4" fill="#ffcc55"/><circle cx="99" cy="106" r="4" fill="#ff92b0"/>',
heart:'<path d="M80 135q-42-29-21-42 14-8 21 4 15-17 26-2 10 15-26 40Z" fill="#fa7b90"/><path d="M63 102q1-5 6-5" stroke="#fff6e1"/>',
smoke:'<circle cx="80" cy="111" r="24" fill="#fff1df" stroke="#f7776a" stroke-width="5"/><path d="M65 109h30v6H65Z" fill="#d7af88"/><path stroke="#ef675c" stroke-width="5" d="M65 95l30 32"/>'
}
const breeds=[
 ['#ffb35e','#d5773e','#fff1d6'],['#ffefd8','#bd7a51','#fff7ed'],['#adaec9','#737995','#fff3dd'],['#fff1df','#eb9b51','#fff9e9'],['#ca9472','#915943','#fff0dc'],['#838098','#514c64','#f8e6ce']
]
const neutral={
 heart:'Сердечко',bloom:'Цветок',spark:'Звезда',yarn:'Клубок',clover:'Клевер',cloud:'Облачко',gem:'Кристалл',gift:'Подарок'
}
const themed={chips:'Чипсы',candy:'Конфета',phone:'Телефон',cup:'Кофе',moon:'Луна',bag:'Покупки',glass:'Бокал',drink:'Напиток',clock:'Часы',game:'Игра',smoke:'Без сигарет'}
const swatches=['Мёд','Сакура','Мята','Небо','Персик','Сирень','Лайм','Коралл']
const levels=[0,3,7,14,30,100]
const titles=['Котёнок','Мурлыка','Бантик','Медаль','Корона','Праздник']
const accessories=[
 '',
 '<g fill="#ff879f" stroke-width="2.5"><path d="M123 35q-17-9-11-16 5-4 10 2 6-8 11-3 6 6-10 17Z"/><path d="M85 23Q62 6 76 3q6-2 9 4 7-9 12-2 6 6-12 18Z"/></g>',
 '<g transform="rotate(19 112 35)" fill="#ff728f"><path d="M111 35Q88 10 91 38T111 35Q133 11 132 36T111 35Z"/><circle cx="111" cy="35" r="7" fill="#ffb4bc"/></g>',
 '<g transform="translate(118 107) rotate(13)"><path fill="#8babff" d="M-17-16h12L5 6h-12Zm11 22 10-22h12L6 6Z"/><circle cy="13" r="15" fill="#ffc456"/><path fill="#fff3a8" stroke-width="1.6" d="M0 3l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/></g>',
 '<g fill="#ffce51" transform="rotate(-7 80 25)"><path d="M58 35l-5-24 16 10L80 4l11 17 16-10-5 24Z"/><path d="M58 29h44" stroke="#e79b32"/><path fill="#ff7983" stroke-width="2" d="M80 17l5 7-5 7-5-7Z"/></g>',
 '<g><path fill="#b3a1ff" d="M56 32 82 -5l20 39q-22 5-46-2Z"/><path stroke="#ffd676" stroke-width="7" d="M70 15l20-7M63 27l32-10"/><circle cx="82" cy="-4" r="7" fill="#ff94b1"/><path d="M12 74l-6 9m144 6 5-8M14 21l5 6m121-2 10-3" stroke="#ff8dad" stroke-width="6"/><path d="M22 90l-9 6m129-56 7 5M27 36l-7-5m119 39 7-5" stroke="#82eed4" stroke-width="6"/></g>'
]
Object.assign(props,{
 bloom:'<g fill="#ff94ac"><path d="M80 95C61 67 45 99 60 105 34 110 54 138 68 123 63 147 97 147 92 123 106 138 126 110 100 105 116 99 99 67 80 95Z"/><circle cx="80" cy="109" r="12" fill="#ffe06a"/></g>',
 spark:'<path fill="#ffe77d" d="M76 86q4-8 8 0l8 14 16 2q8 1 2 7l-12 11 3 15q1 5-5 3l-16-8-16 8q-6 2-5-3l3-15-12-11q-6-6 2-7l16-2Z"/><path d="M75 101l-5 6" stroke="#fff7e2" stroke-width="5"/>',
 yarn:'<circle cx="80" cy="111" r="26" fill="#bf9cff"/><path d="M58 123q10-25 41-29m-36 36q11-23 41-29m-33 33q9-19 34-26m-46-10 9 10m-3-16 10 10m10 19q18 23 38 15" stroke="#7153a3" stroke-width="4" fill="none"/>',
 clover:'<path d="M76 114q15 8 15 23" fill="none" stroke="#528361" stroke-width="6"/><g fill="#8de3a9"><path d="M80 109C34 108 54 76 67 90 62 74 94 77 80 109 75 71 106 79 98 94 117 82 123 113 80 109 120 100 115 135 98 124 103 141 73 139 80 109 89 145 53 141 64 125 46 132 39 102 80 109Z"/></g>',
 cloud:'<path fill="#d4edff" d="M61 130a15 15 0 0 1-2-30q6-26 29-10 16-2 16 15 21 12-1 25Z"/><path d="M72 111v3m17-3v3m-12 4q4 5 8 0" fill="none"/>',
 gem:'<path d="M50 102l16-14h28l16 14-30 34Z" fill="#7ddfe0"/><path d="M50 102h60M80 88l-12 14 12 34 12-34Z" fill="#bcffff"/>',
 gift:'<path fill="#ff8495" d="M55 98h50v36H55Z"/><path fill="#ffcf6a" d="M75 98h10v36H75Z"/><path fill="#ffadbb" d="M52 97h56v10H52Z"/><path fill="#ffdc83" d="M80 97q-31 0-20-12 11-8 20 12 29-1 21-12-11-8-21 12Z"/>'
})
function cat(k,v,level=-1){
 const [fur,patch,white]=breeds[v%6]
 const sleepy=level===1||k==='moon'||v%6===4
 const eye=x=>`<g class="eye ${sleepy?'sleepy':''}"><g class="openEye"><ellipse fill="#34252d" cx="${x}" cy="65" rx="5.5" ry="7.4"/><circle fill="white" stroke="none" cx="${x-1}" cy="62" r="2.4"/></g><path class="closedEye" d="M${x-7} 66q7 9 14 0" fill="none" stroke-width="4"/></g>`
 const ear=right=>`<g transform="${right?'translate(160 0) scale(-1 1)':'translate(0 0)'}"><g class="ear ${right?'rightEar':''}"><path d="M31 54Q30 17 37 13q6-4 29 15L50 49Z"/><path fill="#ff998e" stroke="none" d="M39 43q-1-13 2-21l16 11Z"/></g></g>`

 return `<svg class="cat" viewBox="${level===5?'-7 -13 174 163':'0 0 160 150'}" aria-hidden="true">
 <g fill="var(--a)" stroke="none"><path d="M19 40q1 10 8 11-7 1-8 11-1-10-8-11 7-1 8-11M138 9q1 9 8 10-7 1-8 10-1-9-8-10 7-1 8-10M135 78q1 10 8 11-7 1-8 11-1-10-8-11 7-1 8-11"/><circle cx="22" cy="84" r="2.5"/><circle cx="143" cy="61" r="2.2"/><circle cx="70" cy="12" r="2"/></g>
 <ellipse cx="81" cy="138" rx="56" ry="6" fill="#1b122a" opacity=".26"/>
 <g stroke="#352635" fill="${fur}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
 <g class="tail"><path d="M111 131q34 8 31-18" fill="none" stroke-width="17"/><path d="M111 131q34 8 31-18" fill="none" stroke="${fur}" stroke-width="11"/></g>
 <path d="M36 124q-2-56 45-55 45 0 43 55 0 17-19 14H55q-19 2-19-14Z"/>
 <g transform="rotate(${[-4,5,-3,4,-5,2][v%6]} 80 70)">
 ${ear(false)}${ear(true)}
 <path stroke="none" d="M31 54Q40 34 66 28q14-4 28 0 26 7 35 26c14 27-10 43-49 43S17 81 31 54Z"/>
 <path fill="none" d="M66 28q14-4 28 0M129 54c14 27-10 43-49 43S17 81 31 54"/>
 <path stroke="none" d="M33 54 60 32 68 29 93 29 101 32 127 54 128 63 32 63Z"/>
 <g stroke="none">
 ${v%3===0?`<path fill="${patch}" d="M64 30q4 26 10-2l-10 2m11-2q6 32 10 0q-5-1-10 0m12 0q4 28 10 2Z"/>`:
 `<path fill="${patch}" d="M34 48Q49 29 73 28q-3 28-25 32-21 5-14-12Z"/><path fill="${v%3===1?'#665565':patch}" d="M94 30q23 3 33 24l3 10q-26 3-36-34Z"/>`}
 <path fill="${white}" d="M36 79q9 0 23-5 9-5 15-14 6-9 12 0 13 18 38 19-11 17-44 16T36 79Z"/>
 <g fill="#ff948b" opacity=".85"><ellipse cx="47" cy="77" rx="8" ry="4"/><ellipse cx="113" cy="77" rx="8" ry="4"/></g></g>
 ${eye(56)}${eye(104)}
 <path fill="#ac6559" stroke-width="2" d="M76 70q4-2 8 0l-4 4Z"/>
 <path fill="none" stroke-width="2.7" d="M80 74q-3 9-10 3m10-3q3 9 10 3"/>
 <path stroke-width="2.4" d="M40 72l-17-3m17 9-14 4m94-10 17-3m-17 9 14 4"/></g>
 <g stroke-width="2.5">${props[k]}</g>
 <g fill="${white}"><ellipse cx="48" cy="115" rx="13" ry="11" transform="rotate(25 48 115)"/><ellipse cx="112" cy="115" rx="13" ry="11" transform="rotate(-25 112 115)"/></g>
 <path d="M49 119l-2 4m8-2-2 4m58-6 2 4m-8-2 2 4" stroke-width="2"/>
 ${accessories[level]||''}
 </g></svg>`
}
const groups=['Все','Еда','Телефон','Режим','Покупки','Другое']
const catalog=[
 ['Чипсы','Не ем чипсы','chips',0,1,'снеки'],
 ['Сладкое','Не ем сладкое','candy',1,1,'конфеты сахар шоколад'],
 ['Соцсети','Без соцсетей','phone',3,2,'лента скроллинг'],
 ['Кофе вечером','Без кофе вечером','cup',2,1,'кофеин'],
 ['Поздний сон','Ложусь вовремя','moon',5,3,'ночь'],
 ['Лишние покупки','Без лишних покупок','bag',4,4,'траты шопинг'],
 ['Алкоголь','Не пью алкоголь','glass',1,5,'напитки'],
 ['Газировка','Не пью газировку','drink',0,1,'кола'],
 ['Курение','Не курю','smoke',3,5,'сигареты'],
 ['Видеоигры','Без видеоигр','game',5,2,'игры'],
 ['Телефон в постели','Без телефона в постели','phone',4,2,'смартфон'],
 ['Откладывать дела','Не откладываю дела','clock',2,3,'прокрастинация'],
 ['Перекусы ночью','Не ем ночью','moon',3,1,'еда'],
 ['Грызть ногти','Не грызу ногти','heart',1,5,'руки'],
 ['Короткие видео','Без коротких видео','phone',5,2,'рилс'],
 ['Перенос будильника','Встаю по будильнику','clock',0,3,'сон'],
 ['Доставка еды','Не заказываю еду','bag',2,4,'заказ'],
 ['Вейп','Без вейпа','smoke',3,5,'парение'],
 ['Энергетики','Не пью энергетики','drink',1,1,'кофеин'],
 ['Кофе','Не пью кофе','cup',4,1,'кофеин'],
 ['Сериалы до ночи','Без ночных сериалов','moon',5,3,'кино'],
 ['Чтение новостей','Не читаю новости','phone',3,2,'лента'],
 ['Еда у экрана','Не ем у экрана','cup',2,1,'телевизор'],
 ['Покупки со скидкой','Не покупаю по акции','bag',0,4,'распродажи'],
 ['Опоздания','Не опаздываю','clock',4,3,'время']
]
const styles=n=>`--a:${themes[n][0]};--tone:${themes[n][1]}`
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=n=>String(n).padStart(2,'0')
const localInput=t=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
const localDay=t=>localInput(t).slice(0,10)
const monthIndex=key=>Number(key.slice(0,4))*12+Number(key.slice(5,7))-1
const date=t=>new Date(t).toLocaleString('ru-RU',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})
const days=n=>n+' '+(n%100>=11&&n%100<=14?'дней':['дней','день','дня','дня','дня'][n%10]||'дней')
const DAY=86400000
const parts=ms=>[Math.floor(ms/DAY),Math.floor(ms/3600000)%24,Math.floor(ms/60000)%60,Math.floor(ms/1000)%60]
const brief=ms=>{const [d,h,m,s]=parts(ms);return d?d+' д. '+h+' ч.':h?h+' ч. '+m+' м.':m?m+' мин':s+' сек'}
const autoSteps=[3,7,14,30,60,100,180,365]
// Keep a completed ring on screen for the whole milestone day.
function targetFor(h,elapsed){
 if(!h.auto)return h.goal
 const fullDays=Math.floor(elapsed/DAY)
 return autoSteps.find(n=>n>=fullDays)??autoSteps.at(-1)
}
function stats(h,now){
 let best=0
 for(let i=1;i<h.starts.length;i++)best=Math.max(best,h.starts[i].at-h.starts[i-1].at)
 const elapsed=Math.max(0,now-h.starts.at(-1).at)
 const target=targetFor(h,elapsed)
 return {elapsed,best:Math.max(best,elapsed),target,ratio:Math.min(1,elapsed/(DAY*target))}
}
const key='legche-cats-v2'
const backupKey=key+'-previous'
const protectionKey=key+'-protection-request'
const exportTimeKey=key+'-export-time'
const autoKey=key+'-auto-key'
let habits=[],saved=true
let conflict=false,stored=null,legacy=null,previous=null
const hasPrevious=()=>previous!==null||legacy!==null
function warn(message){
 const node=$('#warning')
 node.hidden=false;node.textContent=message
}
function checkStorage(){
 if(conflict||localStorage.getItem(key)!==stored||localStorage.getItem(backupKey)!==legacy){
  conflict=true
  throw Error('Storage changed')
 }
}
// A single write commits both histories or neither, including when quota runs out.
// Keep the separate 1.2 backup in place until a successful replacement.
function commit(items,prior=previous,replaceLegacy=false){
 checkStorage()
 // The object also marks a deliberately emptied legacy copy if cleanup is interrupted.
 const combined=prior!==null||(replaceLegacy&&legacy!==null)
 const next=JSON.stringify(combined?{habits:items,previous:prior}:items)
 const changed=next!==stored
 // Retire the old decryption key before changing the primary record. A crash
 // between stores must never make the former snapshot eligible for recovery.
 const oldKey=localStorage.getItem(autoKey)
 if(changed&&oldKey)localStorage.removeItem(autoKey)
 try{localStorage.setItem(key,next)}
 catch(error){
  if(oldKey&&localStorage.getItem(key)===stored)localStorage.setItem(autoKey,oldKey)
  throw error
 }
 stored=next
 previous=prior
 habits=items
 saved=true
 $('#warning').hidden=true
 if(replaceLegacy){
  try{removeLegacy()}catch{warn('Не удалось удалить старую копию. Проверьте доступ к хранилищу.')}
 }
 if(changed)syncAuto()
}
const changedMessage='Данные изменились или недоступны. Сохраните копию при необходимости и перезагрузите приложение.'
function save(){
 try{
  commit(habits)
 }catch{saved=false;warn(conflict?changedMessage:'Не удалось сохранить изменения. Сохраните копию перед закрытием приложения.')}
}
window.addEventListener('storage',event=>{
 if(event.key!==key&&event.key!==backupKey&&event.key!==null)return
 // Do not leave erased records in a second tab's open preview.
 const erased=event.newValue===null&&(event.key!==backupKey||stored===null)
 if(erased||saved&&!conflict&&(!modal.open||$('#replace'))){location.reload();return}
 conflict=true
 warn('Данные изменились в другой вкладке. Сохраните копию при необходимости и перезагрузите страницу.')
})
let page='catalog',current=0,category=0,q='',returnTo='home'
const tabs={home:'Привычки',catalog:'Каталог',star:'Награды',clock:'История'}
const head=()=>`<header class="bar"><div class="brand row">${paw}Легче</div><div class="row"><button class="pill new" data-act="new">${icon('plus',18)} Своя привычка</button><button class="circle dataBtn" aria-label="Данные и установка" data-act="data">${icon('data')}</button></div></header>`
function circle(action,sym,name){return `<button type="button" class="circle" data-act="${action}" aria-label="${name}">${icon(sym)}</button>`}
function stage(ms){
 return levels.filter(d=>ms>=d*DAY).length-1
}
function earned(h,now){
 return Math.max(h.unlocked||0,stage(stats(h,now).best))
}
function rewardsHTML(h,now){
 const level=earned(h,now),next=levels[level+1]
 const {elapsed}=stats(h,now)
 const pct=next?Math.min(100,elapsed/(next*DAY)*100):100
 const message=next?'Дальше · '+titles[level+1]+' за '+days(next):'Все котики собраны!'
 return `<span class="rewardText"><b>${titles[level]} · ${level+1} из 6</b><small>${message}</small><span class="track"><span style="width:${pct}%"></span></span></span>`
}
function collection(){
 const h=habits[current]
 if(!h){
  main.innerHTML=head()+'<div class="empty" style="'+styles(0)+'">'+cat('gift',0,5)+'<h2>Первый котёнок ждёт</h2><p>Добавьте привычку, чтобы начать собирать награды.</p><button class="action" data-act="catalog">Выбрать привычку</button></div>'
  return
 }
 const now=Date.now(),level=earned(h,now)
 main.innerHTML=head()+'<h1>Мои награды</h1><div class="scroller">'+habits.map((x,i)=>`<button class="pill ${i===current?'active':''}" style="${i===current?'background:'+themes[h.t][0]:''}" data-act="collection" data-id="${i}">${esc(x.name)}</button>`).join('')+`</div>
 <section class="collection" style="${styles(h.t)}" data-tier="${level}">
 ${h.petName?`<div class="petName">${esc(h.petName)}</div>`:''}
 <button class="reward" data-act="open" data-id="${current}">${icon('star',27)}${rewardsHTML(h,now)}</button>
 <div class="grid">${titles.map((title,i)=>`<div class="prize ${i>level?'locked':''}">${cat(h.k,h.breed,i)}<b>${title}</b><small>${i?days(levels[i]):'Начало пути'}</small><span>${icon(i<=level?'check':'lock',15)}</span></div>`).join('')}</div>
 <p>Награды открываются за дни подряд и остаются в коллекции после рецидива.</p></section>`
 const active=$('.scroller .active')
 active.parentElement.scrollLeft=active.offsetLeft-active.parentElement.offsetLeft-19
}
function updateRewards(now){
 let changed=false
 for(const h of habits){
  const tier=earned(h,now)
  if(tier>(h.unlocked||0)){h.unlocked=tier;changed=true}
 }
 if(changed)save()
}
function render(next=page){
 if(next!==page)main.scrollTop=0
 page=next
 $('nav').hidden=page==='detail'||page==='calendar'
 $('nav').style.display=$('nav').hidden?'none':'flex'
 $('nav').innerHTML=Object.entries(tabs).map(([id,title])=>`<button data-act="${id}" class="${page===id?'honey':''}"><span>${icon(id)}</span>${title}</button>`).join('')
 if(page==='catalog')library()
 else if(page==='detail')detail()
 else if(page==='calendar')habitCalendar()
 else if(page==='clock')historyPage()
 else if(page==='star')collection()
 else home()

 tick()
}
function library(){
 main.innerHTML=head()+'<h1>Выберите привычку</h1><div class="search">'+icon('search')+'<input type="search" placeholder="Найти привычку" aria-label="Поиск" value="'+esc(q)+'"></div><div class="scroller">'+groups.map((g,i)=>`<button class="pill ${i===category?'active':''}" data-act="filter" data-id="${i}">${g}</button>`).join('')+'</div><div class="grid"></div><button data-act="new" class="action secondary">Создать свою привычку</button>'
 $('input').oninput=e=>{q=e.target.value;tiles()}
 tiles()
}
function tiles(){
 const norm=s=>s.toLowerCase().replaceAll('ё','е')
 $('.grid').innerHTML=catalog.map(([name,title,k,t,c,tags],id)=>{
  if(category&&category!==c||!norm([name,title,tags].join(' ')).includes(norm(q.trim())))return ''
  const added=habits.some(h=>h.id===id)
  return `<button class="tile" style="${styles(t)}" data-act="pick" data-id="${id}">${cat(k,id)}<span class="circle">${icon(added?'check':'plus',17)}</span><span>${name}</span></button>`
 }).join('')||'<p style="grid-column:1/-1">Ничего не нашлось. Можно создать свою привычку.</p>'
}
function ring(h,big=false){
 const level=stage(stats(h,Date.now()).elapsed)
 const tag=big?'button':'div'
 const attr=big?`data-act="pet" aria-label="Погладить котика${h.petName?' · '+esc(h.petName):''}"`:''
 return `<${tag} ${attr} data-stage="${level}" class="ring ${big?'big':''}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" stroke="#ffffff1c" stroke-width="6" fill="none"/><circle class="arc" cx="60" cy="60" r="56" pathLength="100" transform="rotate(-90 60 60)" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-dasharray="0 100" fill="none"/></svg>${cat(h.k,h.breed,level)}${big?'<span class="reaction" role="status"></span>':''}</${tag}>`
}
function home(){
 main.innerHTML=head()+'<h1>Мои привычки</h1>'+(habits.length?habits.map((h,i)=>`<button data-act="open" data-id="${i}" data-time="${i}" class="item" style="${styles(h.t)}">${ring(h)}<article><strong>${esc(h.name)}</strong><span class="elapsed"></span><div class="numbers"><span><small class="tiny">${h.auto?'Автоцель':'Цель'}</small><span class="targetDays"></span></span><span><small class="tiny">Попытка</small>${h.starts.length}</span><span><small class="tiny">Рекорд</small><b class="best"></b></span></div></article></button>`).join(''):'<div class="empty" style="'+styles(1)+'">'+cat('heart',1)+'<h2>С чего начнём?</h2><p>Выберите привычку, и котик начнёт отсчёт.</p></div>')+'<button class="action secondary" data-act="catalog">'+icon('plus')+' Добавить из каталога</button><p class="center" style="margin-top:20px;font-size:13px">Время считается автоматически</p>'
}
function entries(h,i){
 return [...h.starts.map(({at,text},j)=>({at,text,title:j?'Рецидив · Попытка №'+(j+1):'Начало пути',sym:j?'reset':'star',i,undo:j>0&&j===h.starts.length-1})),...h.notes.map(({at,text})=>({at,text,title:'Комментарий',sym:'note',i}))]
}
function notes(events,all=false){
 return events.sort((a,b)=>b.at-a.at).map(({at,text,title,sym,i,undo})=>`<div class="row note" style="${styles(habits[i].t)}"><span class="circle">${icon(sym,20)}</span><div>${all?`<button data-act="open" data-id="${i}" style="color:var(--a);text-align:left;overflow-wrap:anywhere;max-width:100%;margin-bottom:5px">${esc(habits[i].name)}</button><br>`:''}<b>${title}</b><small>${date(at)}</small>${text?`<p>${esc(text)}</p>`:''}${undo?`<button class="link row undo" data-act="undo" data-id="${i}">${icon('reset',16)}Отменить рецидив</button>`:''}</div></div>`).join('')
}
function historyPage(){
 main.innerHTML=head()+'<h1>История</h1>'+(habits.length?notes(habits.flatMap(entries),true):'<p>Здесь появятся ваши попытки и комментарии.</p>')
}
function detail(){
 const h=habits[current]
 main.innerHTML=`<section data-time="${current}" style="${styles(h.t)}"><div class="top habitTop">${circle('back','back','Назад')}<h1>${esc(h.name)}</h1>${circle('calendar','calendar','Календарь')}${circle('more','more','Настройки')}</div>
 <div class="center goal"></div><div class="center nextGoal"></div>${ring(h,true)}
 ${h.petName?`<div class="petName">${esc(h.petName)}</div>`:''}
 <div class="counter center">${['Дни','Часы','Мин','Сек'].map(u=>'<span><b></b><small>'+u+'</small></span>').join('<i>:</i>')}</div>
 <div class="actions"><div><small>Попытка</small><b>${h.starts.length}</b></div>
 <button class="action" data-act="reset">${icon('reset',20)}Рецидив</button>
 <div><small>Рекорд</small><b class="best"></b></div></div>
 <button data-act="awards" class="reward" data-tier="${earned(h,Date.now())}">${icon('star',26)}${rewardsHTML(h,Date.now())}</button>
 ${h.starts.length>1?'<p class="support" style="margin-bottom:15px">Новая попытка. Все награды остались с вами.</p>':''}
 <div class="bar history"><h2>История</h2><button class="link row" data-act="note">${icon('plus',17)}Комментарий</button></div>
 ${notes(entries(h,current))}</section>`
}
let tickHandle
function tick(){
 clearTimeout(tickHandle)
 let wait=1000
 const now=Date.now()
 updateRewards(now)
 if(page==='calendar'&&(calendarToday!==localDay(now)||calendarOffset!==new Date(now).getTimezoneOffset())){
  if(calendarDay===calendarToday)calendarDay=localDay(now)
  habitCalendar()
 }
 if(page==='star'&&habits.length){
  const h=habits[current]
  if(+$('.collection').dataset.tier!==earned(h,now))collection()
  else updateBar($('.reward'),h,now)
 }
 document.querySelectorAll('[data-time]').forEach(box=>{
 const h=habits[+box.dataset.time]
 const {elapsed,best,ratio,target}=stats(h,now)
 wait=Math.min(wait,1000-elapsed%1000)
 const image=box.querySelector('.ring')
 const level=stage(elapsed)
 if(+image.dataset.stage!==level){
  image.dataset.stage=level
  image.querySelector('.cat').outerHTML=cat(h.k,h.breed,level)
 }
 const reward=box.querySelector('.reward')
 if(reward)updateBar(reward,h,now)
 const time=parts(elapsed).map(pad)
 box.querySelector('.arc').setAttribute('stroke-dasharray',ratio*100+' 100')
 box.querySelector('.best').textContent=best>=DAY?days(Math.floor(best/DAY)):brief(best)
 if(box.querySelector('.elapsed')){
  box.querySelector('.elapsed').textContent=Number(time[0])+' д. '+time.slice(1).join(':')
  box.querySelector('.targetDays').textContent=target+' д.'
 }
 else{
  box.querySelectorAll('.counter b').forEach((el,i)=>{el.textContent=time[i]})
  const label=box.querySelector('.goal')
  box.querySelector('.counter').style.fontSize=time[0].length>3?'clamp(23px,7vw,32px)':time[0].length===3?'clamp(27px,8vw,36px)':''
  const goal=(ratio===1?'Цель достигнута · ':h.auto?'Автоцель · ':'Цель · ')+days(target)
  const next=h.auto&&ratio===1&&autoSteps.find(n=>n>target)
  const caption=next?'Следующая цель · '+days(next):''
  const hint=box.querySelector('.nextGoal')
  if(hint.textContent!==caption)hint.textContent=caption
  if(!document.hidden&&!modal.open)celebrate(box,h,elapsed,target,level)
  if(label.textContent!==goal)label.innerHTML=icon(ratio===1?'star':'target',18)+goal
 }
 })
 if(habits.length)tickHandle=setTimeout(tick,wait+5)
}
function updateBar(el,h,now){
 const tier=earned(h,now)
 if(+el.dataset.tier!==tier){
  el.dataset.tier=tier
  el.innerHTML=icon('star',26)+rewardsHTML(h,now)
 }
 const next=levels[tier+1]
 if(next)el.querySelector('.track span').style.width=Math.min(100,stats(h,now).elapsed/(next*DAY)*100)+'%'
}
function form(title,body,submit,callback){
 modal.innerHTML=`<form><div class="bar"><h2>${title}</h2>${circle('close','close','Закрыть')}</div>${body}<p role="alert" class="warn error"></p><button class="action" type="submit">${submit}</button></form>`
 $('form').onsubmit=e=>{
  e.preventDefault()
  const err=callback()
  if(err){$('.error').textContent=err;return}
  modal.close();save();render()
  storageInfo(true)
 }
 modal.showModal();modal.scrollTop=0
}
const picker=$('#picker')
let picked=null
function timeField(label){
 return `<label for="when">${label}</label><button type="button" id="when" class="row" data-act="date">${icon('calendar')}<span></span>${icon('clock',19)}</button>`
}
function setTime(t){
 picked=t
 $('#when span').textContent=t==null?'Сейчас':date(t)
}
function getTime(){return picked??Date.now()}
const monthNames=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь']
function monthGrid(index,min,max,cell){
 const year=Math.floor(index/12),month=index%12
 const first=(new Date(year,month,1).getDay()+6)%7,count=new Date(year,month+1,0).getDate()
 function nav(n,label,disabled){
  return `<button type="button" data-shift="${n}" aria-label="${label}" ${disabled?'disabled':''}>${icon('back',19)}</button>`
 }
 return `<div class="month">${nav(-12,'Предыдущий год',year<=Math.floor(min/12))}${nav(-1,'Предыдущий месяц',index<=min)}<b aria-live="polite">${monthNames[month]} ${year}</b>${nav(1,'Следующий месяц',index>=max)}${nav(12,'Следующий год',year>=Math.floor(max/12))}</div>
  <div class="week">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(n=>'<small>'+n+'</small>').join('')}${'<span></span>'.repeat(first)}${Array.from({length:count},(_,i)=>cell(year+'-'+pad(month+1)+'-'+pad(i+1),i+1)).join('')}</div>`
}
// Local dates group journal entries. Durations and rewards still use elapsed milliseconds.
let calendarDay,calendarToday,calendarOffset
function habitCalendar(){
 const h=habits[current],now=Date.now()
 calendarToday=localDay(now)
 calendarOffset=new Date(now).getTimezoneOffset()
 const start=localDay(h.starts[0].at)
 const first=start>calendarToday?calendarToday:start
 if(calendarDay<first)calendarDay=first
 if(calendarDay>calendarToday)calendarDay=calendarToday
 const byDay=new Map()
 for(const event of entries(h,current)){
  const key=localDay(event.at)
  if(!byDay.has(key))byDay.set(key,[])
  byDay.get(key).push(event)
 }
 const min=monthIndex(first),max=monthIndex(calendarToday)
 main.innerHTML=`<section class="journal" style="${styles(h.t)}">
  <div class="top">${circle('toDetail','back','К привычке')}<h1>Календарь</h1>${cat(h.k,h.breed,stage(stats(h,now).elapsed))}</div>
  <div class="bar journalHead"><h2>${esc(h.name)}</h2><button class="pill" id="toToday">Сегодня</button></div>
  <div class="monthPanel"><div id="journalGrid"></div>
   <div class="dayKey"><span>Без рецидива</span><span>Рецидив</span><span>Комментарий</span></div>
  </div>
  <div id="dayInfo" aria-live="polite"></div>
 </section>`
 const grid=$('#journalGrid')
 function select(key){
  calendarDay=key
  grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false')
  grid.querySelector(`[data-day="${key}"]`).setAttribute('aria-pressed','true')
  const list=byDay.get(key)||[]
  const title=new Date(key+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'})
  const count=list.filter(e=>e.sym==='reset').length
  const status=count?'Рецидивов за день · '+count:key===calendarToday?'День продолжается':'Без рецидива'
  $('#dayInfo').innerHTML=`<div class="bar"><h2>${title}</h2><button class="link row" data-act="dayNote">${icon('plus',17)}Комментарий</button></div>
   <p class="dayStatus">${status}</p>${notes(list)}`
 }
 function draw(){
  const index=monthIndex(calendarDay)
  let resetDays=0
  const cells=monthGrid(index,min,max,(key,d)=>{
   const today=key===calendarToday,disabled=key<first||key>calendarToday
   const list=byDay.get(key)||[]
   const reset=list.some(e=>e.sym==='reset'),comment=list.some(e=>e.text)
   if(reset)resetDays++
   const state=disabled?'':reset?'relapse':today?'':'clearDay'
   const label=key<first?'До начала':key>calendarToday?'Будущий день':reset?'Рецидив':today?'День продолжается':'Без рецидива'
   return `<button data-day="${key}" aria-pressed="false" class="${state} ${comment?'withNote':''}"
    aria-label="${d}, ${label}${comment?', есть комментарий':''}" ${today?'aria-current="date"':''} ${disabled?'disabled':''}>${d}</button>`
  })
  grid.innerHTML=cells+`<p class="monthTotal">Дней с рецидивом за месяц · <b>${resetDays}</b></p>`
  select(calendarDay)
 }
 grid.onclick=e=>{
  const button=e.target.closest('button')
  if(!button||button.disabled)return
  if(button.dataset.day){select(button.dataset.day);return}
  const shift=Number(button.dataset.shift)
  const next=Math.max(min,Math.min(max,monthIndex(calendarDay)+shift))
  const year=Math.floor(next/12),month=next%12
  const day=Math.min(Number(calendarDay.slice(-2)),new Date(year,month+1,0).getDate())
  const key=year+'-'+pad(month+1)+'-'+pad(day)
  calendarDay=key<first?first:key>calendarToday?calendarToday:key
  draw()
  if(!e.detail)(grid.querySelector(`[data-shift="${shift}"]:enabled`)||grid.querySelector('[aria-pressed=true]')).focus()
 }
 $('#toToday').onclick=()=>{calendarDay=calendarToday;draw()}
 draw()
}
function openDate(){
 const original=getTime(),initial=new Date(original)
 let selected=localDay(original)
 let year=initial.getFullYear(),month=initial.getMonth()
 function stepper(id,value,label){
  return `<div class="timeGroup"><button type="button" data-step="-1" aria-label="Уменьшить ${label}">−</button><input id="${id}" aria-label="${label}" inputmode="numeric" maxlength="2" value="${pad(value)}" autocomplete="off"><button type="button" data-step="1" aria-label="Увеличить ${label}">+</button></div>`
 }
 picker.style.cssText=modal.style.cssText
 picker.innerHTML=`<form id="calendar">
 <div class="bar"><h2>Дата и время</h2><button type="button" class="circle" id="cancelTime" aria-label="Закрыть календарь">${icon('close')}</button></div>
 <div id="dates"></div>
 <div class="bar timeLabel"><b>Время</b><button class="link" type="button" id="nowTime">Сейчас</button></div>
 <div class="center timeRow">${stepper('hour',initial.getHours(),'часы')}<b>:</b>${stepper('minute',initial.getMinutes(),'минуты')}</div>
 <p role="alert" id="timeError" class="warn error"></p><button type="submit" class="action">Готово</button></form>`
 const error=$('#timeError')
 function draw(){
  $('#calendar .action').textContent='Готово · '+new Date(selected+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})
  const today=localDay(Date.now()),index=year*12+month,max=monthIndex(today)
  $('#dates').innerHTML=monthGrid(index,1900*12,max,(key,day)=>
   `<button type="button" data-date="${key}" aria-label="${day} ${monthNames[month]} ${year}" aria-pressed="${key===selected}" class="${key===today?'today':''}" ${key>today?'disabled':''}>${day}</button>`)
  picker.querySelectorAll('[data-shift]').forEach(b=>b.onclick=()=>{
   const next=Math.min(max,index+Number(b.dataset.shift))
   month=next%12;year=Math.floor(next/12);draw()
  })
  picker.querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{
   selected=b.dataset.date;error.textContent='';draw()
  })
 }
 draw()
 picker.querySelectorAll('.timeGroup input').forEach(input=>{
  input.onfocus=()=>input.select()
  input.oninput=()=>{input.value=input.value.replace(/\D/g,'');error.textContent=''}
  input.onblur=()=>{if(input.value)input.value=pad(+input.value)}
 })
 picker.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
   const input=b.parentElement.querySelector('input'),limit=input.id==='hour'?24:60
   input.value=pad((+input.value+limit+Number(b.dataset.step))%limit)
   error.textContent=''
 })
 $('#cancelTime').onclick=()=>picker.close()
 $('#nowTime').onclick=()=>{setTime(null);picker.close()}
 $('#calendar').onsubmit=e=>{
  e.preventDefault()
  const stamp=selected+'T'+$('#hour').value+':'+$('#minute').value
  const value=new Date(stamp).getTime()
  if(!Number.isFinite(value)||localInput(value)!==stamp){
   error.textContent='Проверьте время. Часы от 00 до 23, минуты от 00 до 59.';return
  }
  if(value>Date.now()){error.textContent='Выберите время, которое уже наступило.';return}
  setTime(stamp===localInput(original)?original:value)
  picker.close()
 }
 picker.showModal()
 picker.scrollTop=0
}
function edit(id,existing=false){
 const h=existing?habits[current]:null
 if(h)id=h.id
 const preset=catalog[id]
 let [,name,k,t]=preset||['',q.trim(),'heart',1]
 let breed=id??1
 if(h){({name,k,t,breed}=h)}
 const base=preset?.[2]
 const neutralKeys=Object.keys(neutral)
 const primary=base?[base,...neutralKeys.filter(key=>key!==base).slice(0,7)]:neutralKeys
 const names={...neutral,...themed}
 const mayEditStart=!h||h.starts.length===1
 let auto=h?!!h.auto:true
 form(existing?'Настройки':base?'Новая привычка':'Своя привычка',
 `<label for="name">Название</label><input id="name" value="${esc(name.slice(0,46))}" maxlength="46" required placeholder="Например, не ем на ночь">
 <div class="bar legend"><b>Котик</b><small id="catLabel"></small></div>
 <div id="choices"></div>
 ${base?'':'<details id="moreCats"><summary>Тематические котики</summary><div id="themed"></div></details>'}
 <label for="petName">Имя котика <small>по желанию</small></label>
 <input id="petName" value="${esc(h?.petName||'')}" autocomplete="off" maxlength="22" placeholder="Например, Плюшка">
 <div class="bar legend"><b>Цвет</b><small id="colorLabel"></small></div><div id="palette"></div>
 <div class="bar legend"><b>Цель</b></div>
 <div class="modes" role="group" aria-label="Режим цели"><button type="button" id="autoGoal">Автоматическая</button><button type="button" id="fixedGoal">Своя</button></div>
 <p class="goalHint">Этапы в днях · ${autoSteps.join(' · ')}</p>
 <div class="fixed"><label for="goal">Цель в днях</label><input type="number" value="${h?.goal||30}" min="1" max="9999" inputmode="numeric" id="goal" required></div>
 ${mayEditStart?timeField('Начало отсчёта'):''}
 ${existing?'<button class="link" data-act="remove" type="button">Удалить привычку</button>':''}`,
 existing?'Сохранить':'Начать отсчёт',()=>{
  const value=$('#name').value.trim()
  if(!value)return 'Введите название'
  if(habits.some(item=>item!==h&&item.name.toLowerCase()===value.toLowerCase()))return 'Такая привычка уже есть'
  const data={name:value,k,t,breed,auto,petName:$('#petName').value.trim(),goal:auto?(h?.goal||30):Number($('#goal').value)}
  const at=getTime()
  if(mayEditStart&&(!Number.isFinite(at)||at>Date.now()))return 'Начало не может быть в будущем'
  if(h){
   if(mayEditStart&&h.notes.some(note=>note.at<at))return 'Начало должно быть до первого комментария'
   if(mayEditStart)h.starts[0].at=at
   Object.assign(h,data)
  }else{
   habits.unshift({...data,id,uid:crypto.randomUUID(),starts:[{at}],notes:[]})
   current=0;returnTo='home';page='detail';main.scrollTop=0;q='';category=0
  }
 })
 if(mayEditStart)setTime(h?.starts[0].at??null)
 function mode(enabled){
  auto=enabled
  $('#autoGoal').setAttribute('aria-pressed',auto)
  $('#fixedGoal').setAttribute('aria-pressed',!auto)
  $('.goalHint').hidden=!auto
  $('.fixed').hidden=$('#goal').disabled=auto
 }
 $('#autoGoal').onclick=()=>mode(true)
 $('#fixedGoal').onclick=()=>mode(false)
 mode(auto)
 function catButton(key){
  const coat=key===h?.k?h.breed:key===base?id:(neutralKeys.includes(key)?neutralKeys.indexOf(key)+1:Object.keys(themed).indexOf(key))
  return `<button type="button" data-cat="${key}" data-breed="${coat}" aria-label="${names[key]}">${cat(key,coat)}</button>`
 }
 $('#choices').innerHTML=primary.map(catButton).join('')
 if(!base){
  $('#themed').innerHTML=Object.keys(themed).map(catButton).join('')
  $('#moreCats').open=!!themed[k]
 }
 $('#palette').innerHTML=swatches.map((name,i)=>`<button type="button" data-color="${i}" aria-label="${name}" style="--swatch:${themes[i][0]}"><span>${icon('check',19)}</span></button>`).join('')
 function paint(){
  modal.style.cssText=styles(t)
  $('#catLabel').textContent=(base&&!primary.includes(k)?'Раньше · ':'')+names[k]
  $('#colorLabel').textContent=swatches[t]
  modal.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===k))
  modal.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.color===t))
 }
 modal.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{k=b.dataset.cat;breed=+b.dataset.breed;paint()})
 modal.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{t=+b.dataset.color;paint()})
 paint()
}
function undoReset(i){
 const h=habits[i]
 if(!h||h.starts.length<2)return
 const last=h.starts.at(-1)
 const before=h.starts.at(-2)
 form('Отменить рецидив?',`<p class="habitTitle">${esc(h.name)}</p>
 <p>Уберём рецидив от ${date(last.at)}. Счётчик продолжит попытку №${h.starts.length-1} с ${date(before.at)}.</p>
 ${last.text?'<label class="eraseCheck"><input id="keepComment" type="checkbox" checked><span>Сохранить комментарий в истории</span></label>':''}
 <button type="button" class="link" data-act="close">Оставить как есть</button>`,'Восстановить попытку',()=>{
   if(last!==h.starts.at(-1))return 'История уже изменилась'
   if(last.text&&$('#keepComment').checked)h.notes.push({at:last.at,text:last.text})
   h.starts.pop()
 })
 modal.style.cssText=styles(h.t)
}
function delight(ring,message,party=false){
 clearTimeout(ring.endReaction)
 const bubble=ring.querySelector('.reaction')
 ring.classList.remove('happy','party')
 void ring.offsetWidth
 bubble.textContent=message
 ring.classList.add('happy')
 if(party)ring.classList.add('party')
 ring.endReaction=setTimeout(()=>{
  ring.classList.remove('happy','party')
  bubble.textContent=''
 },party?3500:1700)
}
function celebrate(box,h,elapsed,target,level){
 const attempt=h.starts.at(-1)
 const d=Math.floor(elapsed/DAY)
 const reached=h.auto?[...autoSteps].reverse().find(n=>n<=d):(d>=target?target:0)
 const nextReward=level>(attempt.seenTier??0)
 const goalKey=h.auto?'autoWin':'fixedWin'
 const newWin=reached&&reached!==attempt[goalKey]
 if(!newWin&&!nextReward)return
 if(newWin)attempt[goalKey]=reached
 if(nextReward)attempt.seenTier=level
 save()
 const text=nextReward&&(!newWin||levels[level]>=reached)?titles[level]+' · '+days(levels[level]):days(reached)+' вместе!'
 delight(box.querySelector('.big'),text,true)
}
function journal(reset,day){
 const h=habits[current]
 form(reset?'Отметить рецидив?':'Комментарий',
 (reset?'<p>Начнётся попытка №'+(h.starts.length+1)+'. Рекорд, награды и история сохранятся.</p>'+timeField('Когда это произошло?'):day?timeField('Дата и время комментария'):'')+
 '<label for="note">Комментарий'+(reset?' (по желанию)':'')+'</label><textarea id="note" rows="3" maxlength="600" placeholder="Что хочется запомнить?" '+(reset?'':'required')+'></textarea>',
 reset?'Начать новую попытку':'Добавить комментарий',()=>{
  const text=$('#note').value.trim()
  if(!reset){
   if(!text)return 'Введите комментарий'
   const at=day?getTime():Date.now()
   if(day){
    if(!Number.isFinite(at)||at>Date.now())return 'Дата не может быть в будущем'
    if(at<h.starts[0].at)return 'Дата раньше начала привычки'
    calendarDay=localDay(at)
   }
   h.notes.push({at,text})
  }else{
   const at=getTime()
   if(!Number.isFinite(at)||at>Date.now())return 'Дата не может быть в будущем'
   if(at<=h.starts.at(-1).at)return 'Укажите время после начала текущей попытки'
   h.starts.push({at,text})
  }
 })
 modal.style.cssText=styles(h.t)
 if(reset)setTime(null)
 if(day)setTime(day===localDay(Date.now())?null:Math.max(h.starts[0].at,new Date(day+'T12:00').getTime()))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const {act,id}=b.dataset
 if(act in tabs){render(act);return}
 switch(act){
  case 'data':dataPage('',true);break
  case 'new':edit();break
  case 'awards':render('star');break
  case 'collection':current=+id;collection();break
  case 'pick':{
   const i=habits.findIndex(h=>h.id===+id)
   if(i<0)edit(+id)
   else{current=i;returnTo=page;render('detail');storageInfo(true)}
   break
  }
  case 'open':current=+id;returnTo=page;render('detail');storageInfo(true);break
  case 'back':render(returnTo);break
  case 'calendar':calendarDay=localDay(Date.now());render('calendar');break
  case 'toDetail':render('detail');break
  case 'dayNote':journal(false,calendarDay);break
  case 'filter':category=+id;$('.scroller .active').classList.remove('active');b.classList.add('active');tiles();break
  case 'close':modal.close();break
  case 'date':openDate();break
  case 'more':edit(null,true);break
  case 'undo':undoReset(+id);break
  case 'pet':delight(b,'Мур-р-р!');break
  case 'reset':journal(true);break
  case 'note':journal(false);break
  case 'remove':removeHabit();break
 }
})
// Portable backups. Only allow data fields used by the tracker.
const format='legche'
function cleanHabits(items){
 const check=ok=>{if(!ok)throw Error('invalid backup')}
 const number=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max
 const stamp=t=>number(t,Date.now()+300000)
 const text=(v,max)=>typeof v==='string'&&v.length<=max
 check(Array.isArray(items)&&items.length<=5000)
 const names=new Set(),ids=new Set(),uids=new Set()
 return items.map(h=>{
  check(h&&text(h.name,46)&&h.name.trim()&&!names.has(h.name.toLowerCase()))
  names.add(h.name.toLowerCase())
  check(h.id==null||(number(h.id,catalog.length-1)&&!ids.has(h.id)))
  if(h.id!=null)ids.add(h.id)
  if(h.uid!==undefined){
   check(text(h.uid,36)&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(h.uid)&&!uids.has(h.uid))
   uids.add(h.uid)
  }
  check(typeof h.k==='string'&&Object.hasOwn(props,h.k)&&number(h.t,themes.length-1)&&number(h.breed,1000))
  check(number(h.goal,9999)&&h.goal>0&&(h.auto===undefined||typeof h.auto==='boolean'))
  check(text(h.petName??'',22)&&number(h.unlocked??0,levels.length-1))
  check(Array.isArray(h.starts)&&h.starts.length>0&&Array.isArray(h.notes))
  const starts=h.starts.map((s,i)=>{
   check(stamp(s.at)&&(!i||s.at>h.starts[i-1].at)&&text(s.text??'',600))
   const start={at:s.at,text:s.text??''}
   for(const prop of ['autoWin','fixedWin','seenTier']){
    if(s[prop]!==undefined){check(number(s[prop],prop==='seenTier'?5:9999));start[prop]=s[prop]}
   }
   return start
  })
  const notes=h.notes.map(n=>{
   check(stamp(n.at)&&text(n.text,600))
   return {at:n.at,text:n.text}
  })
  return {id:h.id??undefined,uid:h.uid,name:h.name,petName:h.petName??'',breed:h.breed,k:h.k,t:h.t,
    auto:!!h.auto,goal:h.goal,unlocked:h.unlocked??0,starts,notes}
 })
}
const utf8=new TextEncoder()
function toBase64(buf){
 const bytes=new Uint8Array(buf)
 let s=''
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return btoa(s)
}
const fromBase64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
// One encrypted snapshot of the active list only. No archive or per-habit keys.
// The key is local too: encryption prevents reuse of retired snapshots, not
// access by someone who can already open the app.
let autoStatus='',autoJob=0
function autoMessage(text){
 autoStatus=text
 if($('#autoStatus'))$('#autoStatus').textContent=text
}
function autoRecord(change){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('legche-auto',1)
  open.onupgradeneeded=()=>open.result.createObjectStore('snapshot')
  open.onerror=()=>reject(open.error)
  open.onblocked=()=>reject(Error('Storage blocked'))
  open.onsuccess=()=>{
   const db=open.result
   try{
    const tx=db.transaction('snapshot',change?'readwrite':'readonly')
    const store=tx.objectStore('snapshot')
    let result
    tx.oncomplete=()=>resolve(result)
    tx.onabort=()=>reject(tx.error||Error('Snapshot verification failed'))
    const abort=()=>{
     try{tx.abort()}catch(error){reject(error)}
    }
    if(!change){
     store.get('current').onsuccess=e=>{result=e.target.result}
     return
    }
    store.count().onsuccess=e=>{
     // Recheck inside the serialized transaction, after any other tab's write.
     try{
      if(!change.current())return
      const record=change.record
      // Clear and replace in one transaction, then check both count and contents.
      if(e.target.result)store.clear()
      if(record)store.put(record,'current')
      store.count().onsuccess=count=>{
       if(count.target.result!==(record?1:0))abort()
      }
      store.get('current').onsuccess=read=>{
       result=read.target.result
       if(record?result?.data!==record.data||result.iv!==record.iv:result!==undefined)abort()
      }
     }catch{abort()}
    }
   }catch(error){reject(error)}
   finally{db.close()}
  }
 })
}
async function readAuto(secret,record){
 if(!record||!secret)throw Error('No matching snapshot')
 const k=await crypto.subtle.importKey('raw',fromBase64(secret),'AES-GCM',false,['decrypt'])
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromBase64(record.iv)},k,fromBase64(record.data))
 const snapshot=JSON.parse(new TextDecoder().decode(bytes))
 if(snapshot.version!==1||!Number.isSafeInteger(snapshot.created)||!snapshot.items?.length)throw Error('Invalid snapshot')
 return {items:cleanHabits(snapshot.items),created:snapshot.created}
}
async function syncAuto(){
 const job=++autoJob,source=stored
 let secret=null
 const current=()=>job===autoJob&&localStorage.getItem(key)===source&&localStorage.getItem(autoKey)===secret
 autoMessage('Проверяем автокопию…')
 try{
  if(localStorage.getItem(key)!==source)return
  secret=localStorage.getItem(autoKey)
  if(!habits.length){
   localStorage.removeItem(autoKey)
   secret=null
   await autoRecord({current})
   if(!current())return
   autoMessage('')
   return true
  }
  const items=cleanHabits(habits)
  if(secret){
   const record=await autoRecord()
   if(!current())return
   let existing
   try{existing=await readAuto(secret,record)}catch{}
   if(!current())return
   if(existing&&JSON.stringify(existing.items)===JSON.stringify(items)){
    autoMessage('Автокопия обновлена '+date(existing.created))
    return
   }
   localStorage.removeItem(autoKey)
   secret=null
  }
  const raw=crypto.getRandomValues(new Uint8Array(32))
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const created=Date.now()
  const k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt'])
  const body=JSON.stringify({version:1,created,items})
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,utf8.encode(body))
  const record={iv:toBase64(iv),data:toBase64(data)}
  const token=toBase64(raw)
  const verified=await readAuto(token,record)
  if(JSON.stringify(verified.items)!==JSON.stringify(items))throw Error('Invalid snapshot')
  if(!current())return
  localStorage.setItem(autoKey,token)
  secret=token
  await autoRecord({current,record})
  if(current())autoMessage('Автокопия обновлена '+date(created))
 }catch{
  if(job!==autoJob)return
  // On quota failure also try a deletion-only transaction. Never accept the
  // old snapshot as a fallback for a newer list.
  try{
   if(current()){
    localStorage.removeItem(autoKey)
    secret=null
    await autoRecord({current})
   }
  }catch{}
  if(job!==autoJob)return
  autoMessage('Автокопия недоступна. Повторим при следующем запуске.')
  if(saved&&!conflict)warn('Не удалось подтвердить обновление или удаление автокопии. Проверьте хранилище браузера.')
  return false
 }
}
async function vaultKey(password,salt){
 const material=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},material,
  {name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function pack(password){
 const body=JSON.stringify({format,version:1,created:Date.now(),habits:cleanHabits(habits)})
 if(!password)return body
 const salt=crypto.getRandomValues(new Uint8Array(16))
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await vaultKey(password,salt),utf8.encode(body))
 return JSON.stringify({format,version:1,cipher:'AES-GCM',salt:toBase64(salt),iv:toBase64(iv),data:toBase64(data)})
}
async function unpack(obj,password){
 if(obj.cipher){
  if(obj.cipher!=='AES-GCM'||obj.format!==format||obj.version!==1)throw Error()
  const iv=fromBase64(obj.iv),salt=fromBase64(obj.salt)
  if(iv.length!==12||salt.length!==16)throw Error()
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv},await vaultKey(password,salt),fromBase64(obj.data))
  obj=JSON.parse(new TextDecoder().decode(data))
 }
 if(obj.format!==format||obj.version!==1||!Number.isSafeInteger(obj.created)||obj.created<=0||obj.created>8640000000000000)throw Error()
 return {created:obj.created,items:cleanHabits(obj.habits)}
}
function summary(items){
 return 'Привычек — '+items.length+' · Попыток — '+items.reduce((n,h)=>n+h.starts.length,0)+' · Заметок — '+items.reduce((n,h)=>n+h.notes.length+h.starts.filter(s=>s.text).length,0)
}
function sheet(title,html){
 modal.style.cssText=''
 modal.innerHTML='<div class="bar"><h2>'+title+'</h2>'+circle('close','close','Закрыть')+'</div>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function sameHabit(h,other){
 if(h.uid||other.uid)return h.uid===other.uid
 // Old copies have no unique ID. A catalog index or a name alone can be reused.
 return h.starts[0].at===other.starts[0].at&&h.id===other.id&&
  (h.id!=null||h.name.toLowerCase()===other.name.toLowerCase())
}
function removeHabit(){
 const h=habits[current]
 let copy=null,index=-1,option=''
 if(hasPrevious()){
  try{
   copy=previous??JSON.parse(legacy)
   const checked=cleanHabits(copy)
   index=checked.findIndex(item=>sameHabit(h,item))
   if(index>=0){
    const match=checked[index]
    option=`<label class="eraseCheck"><input type="checkbox" id="deleteFromCopy">
     <span>Удалить также из предыдущей версии данных
     <small>«${esc(match.name)}» · ${date(match.starts[0].at)}</small>
     <small>${copy.length===1?'Это последняя привычка в предыдущей версии. Эта версия будет удалена.':'Остальные привычки сохранятся.'}</small></span></label>`
   }else if(checked.length)option='<p>В предыдущей версии данных совпадений нет. Она останется без изменений.</p>'
  }catch{option='<p class="warn">Не удалось проверить предыдущую версию данных. Она останется без изменений.</p>'}
 }
 sheet('Удалить привычку?',`<div class="dataPanel">
 <p class="habitTitle">${esc(h.name)}</p>
 <p>Привычка, её попытки, награды и комментарии исчезнут из текущей истории и автокопии.</p>
 ${option}
 <p>Сохранённые файлы останутся без изменений.</p>
 <p class="warn" role="alert" id="deleteError"></p>
 <button class="action" id="deleteHabit">Удалить привычку</button>
 <button class="action secondary" data-act="close">Отмена</button></div>`)
 modal.style.cssText=styles(h.t)
 const check=$('#deleteFromCopy')
 if(check)check.onchange=()=>$('#deleteHabit').textContent=check.checked?'Удалить из обеих версий':'Удалить привычку'
 $('#deleteHabit').onclick=()=>{
  const remaining=habits.filter(item=>item!==h)
  try{
   if(check?.checked){
    const prior=copy.filter((_,i)=>i!==index)
    commit(remaining,prior.length?prior:null,true)
   }else commit(remaining)
  }catch{$('#deleteError').textContent=conflict?changedMessage:'Не удалось сохранить удаление. Проверьте свободное место. Данные не изменены.';return}
  current=0;main.scrollTop=0
  modal.close()
  render(habits.length?'home':'catalog')
 }
}
function removeLegacy(){
 if(legacy===null)return
 localStorage.removeItem(backupKey)
 legacy=null
}
function confirmErase(all){
 const label=all?'Удалить все данные':'Удалить предыдущую версию данных'
 sheet(label+'?',`<div class="dataPanel">
 <p>${all?'В этом браузере исчезнут все привычки, попытки, награды, комментарии, автокопия и предыдущая версия данных.':'Отменить последнее восстановление больше не получится. Текущие привычки и комментарии сохранятся.'}</p>
 <p>Файлы копий и данные на других устройствах останутся без изменений.</p>
 <p class="warn">Отменить удаление нельзя.</p>
 ${all?'<label class="eraseCheck"><input type="checkbox" id="agreeErase">Удалить всю историю «Легче» в этом браузере</label>':''}
 <p id="eraseError" role="alert" class="warn"></p>
 <button class="action secondary" id="cancelErase">Отмена</button>
 <button class="action" id="confirmErase" ${all?'disabled':''}>${label}</button></div>`)
 $('#cancelErase').onclick=()=>dataPage()
 if(all)$('#agreeErase').onchange=e=>$('#confirmErase').disabled=!e.target.checked
 $('#confirmErase').onclick=async()=>{
  try{
   checkStorage()
   if(all){
    removeLegacy()
    localStorage.removeItem(protectionKey)
    localStorage.removeItem(exportTimeKey)
    localStorage.removeItem(autoKey)
    localStorage.removeItem(key)
    stored=previous=null
    habits=[];current=category=0;q='';returnTo='home'
    saved=true;$('#warning').hidden=true
    render('catalog')
    const cleared=syncAuto()
    dataPage('Проверяем удаление автокопии…')
    const message=$('.dataMsg')
    const done=await cleared
    if(message.isConnected)message.textContent=done?'Все данные «Легче» в этом браузере удалены.':'История удалена. Очистку автокопии подтвердить не удалось.'
    return
   }else{
    removeLegacy()
    if(previous!==null)commit(habits,null)
   }
  }catch{$('#eraseError').textContent=conflict?changedMessage:'Не удалось завершить удаление. Проверьте доступ к хранилищу.';return}
  dataPage('Предыдущая версия данных удалена.')
 }
}
function releaseHistory(){
 function group(title,items,cls=''){
  if(!items?.length)return ''
  return `<h4 class="${cls}">${title}</h4><ul>${items.map(item=>'<li>'+esc(item)+'</li>').join('')}</ul>`
 }
 const entries=releases.map(({version,date,added,fixed})=>`
  <article class="releaseEntry">
   <h3>${esc(version)}${version===appVersion?'<span>Установлена</span>':''}</h3>
   <small>${esc(date)}</small>
   ${group('Добавлено',added)}
   ${group('Исправлено',fixed,'fixes')}
  </article>`).join('')
 sheet('История изменений',`<div class="releaseLog">${entries}</div>
  <button class="action secondary" id="backToData">Назад к настройкам</button>`)
 $('#backToData').onclick=()=>dataPage()
}
// Ask only on user interaction with saved records. Never delay a write for permission.
let protectionTask=null
async function checkProtection(request,installed){
 const storage=navigator.storage
 if(!storage?.persisted)return 'unsupported'
 if(await storage.persisted())return 'active'
 if(!storage.persist)return 'unsupported'
 if(request&&saved&&!conflict&&(habits.length||hasPrevious())){
  const now=Date.now()
  let last
  try{last=JSON.parse(localStorage.getItem(protectionKey))}catch{}
  // Installation can change the browser's decision even after a recent tab denial.
  if(!last?.at||last.at>now||now-last.at>=7*DAY||(installed&&!last.installed)){
   try{localStorage.setItem(protectionKey,JSON.stringify({at:now,installed}))}catch{}
   await storage.persist()
   if(await storage.persisted())return 'active'
  }
 }
 return 'normal'
}
async function storageInfo(request=false,installed=appMode()){
 const node=$('#protection')
 if(!node&&!request)return
 if(!protectionTask){
  protectionTask=checkProtection(request,installed).catch(()=>'unknown').finally(()=>{protectionTask=null})
 }
 const state=await protectionTask
 if(!node?.isConnected)return
 const labels={
  active:'Защита от автоматической очистки включена',
  normal:'Защита от автоматической очистки не включена',
  unsupported:'Браузер не поддерживает проверку защиты',
  unknown:'Не удалось проверить защиту хранилища'
 }
 node.dataset.state=state
 node.textContent=labels[state]
}
function refreshStorageInfo(){
 if(!document.hidden&&modal.open&&$('#protection'))storageInfo()
}
document.addEventListener('visibilitychange',refreshStorageInfo)
window.addEventListener('pageshow',refreshStorageInfo)
function dataPage(status='',request=false){
 const rollbackAvailable=hasPrevious()
 let prepared=0
 try{prepared=Number(localStorage.getItem(exportTimeKey))}catch{}
 sheet('Данные и установка',`<div class="dataPanel"><p class="dataMsg" role="status">${status}</p>
 <b>На этом устройстве</b>
 <p>${summary(habits)}</p>
 <div class="storageInfo">
 <b>Сохранность данных</b>
 <p id="protection" role="status">Проверяем защиту хранилища…</p>
 <small id="autoStatus" role="status">${esc(autoStatus)}</small>
 <small>При ручной очистке данных сайта история и автокопия удалятся.</small>
 ${prepared>0&&prepared<=Date.now()?`<small>Последний файл подготовлен ${date(prepared)}. Приложение не проверяет, сохранён ли он.</small>`:''}
 </div>
 <button class="action" id="exportData">Создать резервную копию</button>
 <button class="secondary action" id="importData">Восстановить из резервной копии</button>
 <input type="file" hidden id="backupFile" accept=".json,application/json">
 ${rollbackAvailable?'<button class="link" id="rollback">Отменить последнее восстановление</button>':''}
 <p class="warn" role="alert" id="readError"></p>
 <div class="installBox"><b>Легче · ${appVersion}</b>
 <button id="historyLink" class="link">${icon('clock',18)} История изменений</button>
 <p id="netStatus"></p>
 <p id="installTip"></p>
 <button id="installNow" class="action secondary" hidden>Установить</button>
 <button id="checkApp" class="link" hidden>Проверить обновления</button>
 <p id="checkStatus" role="status"></p>
 <button id="refreshApp" class="link" hidden>Установить обновление</button></div>
 ${habits.length||rollbackAvailable||prepared?`<div class="installBox"><b>Удаление данных</b>
 ${rollbackAvailable?'<button class="link warn" id="erasePrevious">Удалить предыдущую версию данных</button>':''}
 <button class="link warn" id="eraseAll">Удалить все данные</button></div>`:''}</div>`)
 storageInfo(request)
 if($('#eraseAll'))$('#eraseAll').onclick=()=>confirmErase(true)
 if(rollbackAvailable)$('#erasePrevious').onclick=()=>confirmErase(false)
 $('#historyLink').onclick=releaseHistory
 $('#exportData').onclick=exportPage
 $('#importData').onclick=()=>$('#backupFile').click()
 $('#backupFile').onchange=async e=>{
  const input=e.target,file=input.files[0]
  if(!file)return
  input.value=''
  try{
   if(file.size>20*1024*1024)throw Error()
   const obj=JSON.parse(await file.text())
   if(!modal.open||!input.isConnected)return
   if(obj.cipher)unlockPage(obj)
   else preview(await unpack(obj))
  }catch{if($('#readError'))$('#readError').textContent='Не удалось прочитать копию «Легче». Проверьте файл и версию. Данные не изменены.'}
 }
 if(rollbackAvailable)$('#rollback').onclick=()=>{
  try{preview({items:cleanHabits(previous??JSON.parse(legacy))},true)}
  catch{$('#readError').textContent='Предыдущая версия данных недоступна.'}
 }
 installInfo()
}
function exportPage(){
 sheet('Создать резервную копию',`<div class="dataPanel">
 <p>В файл попадут все привычки, имена котиков, цели, даты, попытки, награды и комментарии.</p>
 <label for="secret">Пароль для копии · по желанию</label>
 <input id="secret" type="password" autocomplete="new-password" placeholder="От 8 символов">
 <input id="repeat" type="password" hidden aria-label="Повторите пароль" autocomplete="new-password" placeholder="Повторите пароль">
 <p id="caution">Без пароля содержимое файла сможет прочитать любой, у кого есть копия.</p>
 <p id="backupError" role="alert" class="warn"></p>
 <button class="action" id="generate">Создать файл</button></div>`)
 const secret=$('#secret'),repeat=$('#repeat'),error=$('#backupError'),create=$('#generate')
 secret.oninput=()=>{
  repeat.hidden=!secret.value
  $('#caution').textContent=secret.value?'Запомните пароль. Без него восстановить данные из этого файла не получится.':'Без пароля содержимое файла сможет прочитать любой, у кого есть копия.'
 }
 create.onclick=async()=>{
  if(secret.value&&secret.value.length<8){error.textContent='Введите не менее 8 символов.';return}
  if(secret.value&&secret.value!==repeat.value){error.textContent='Пароли не совпали.';return}
  create.disabled=true
  try{
   const data=await pack(secret.value)
   if(!modal.open||!create.isConnected)return
   const file=new File([data], 'legche-'+localInput(Date.now()).replace(':','-')+'.json',{type:'application/json'})
   const share=!!navigator.canShare?.({files:[file]})
   const url=URL.createObjectURL(file)
   try{localStorage.setItem(exportTimeKey,String(file.lastModified))}catch{}
   sheet('Файл готов',`<div class="dataPanel"><p>${file.name}</p><p>${secret.value?'Копия защищена паролем.':'Копия без пароля.'} Сохраните её отдельно от приложения.</p>
    ${share?'<button class="action" id="shareFile">Поделиться или сохранить в «Файлы»</button>':''}
    <a class="action ${share?'secondary':''}" download="${file.name}" href="${url}">Скачать файл</a>
    <p id="shareError" role="alert" class="warn"></p></div>`)
   modal.addEventListener('close',()=>{setTimeout(()=>URL.revokeObjectURL(url),60000)},{once:true})
   if(share)$('#shareFile').onclick=async()=>{
    try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError'&&$('#shareError'))$('#shareError').textContent='Попробуйте кнопку «Скачать файл».'}
   }
  }catch{error.textContent='Не удалось создать копию. Проверьте доступность шифрования и свободное место.';create.disabled=false}
 }
}
function unlockPage(obj){
 sheet('Защищённая копия','<label for="password">Пароль файла</label><input id="password" type="password" autocomplete="off"><p id="unlockError" class="warn" role="alert"></p><button class="action" id="unlock">Открыть копию</button>')
 const btn=$('#unlock')
 btn.onclick=async()=>{
  btn.disabled=true
  try{
   const result=await unpack(obj,$('#password').value)
   if(modal.open&&btn.isConnected)preview(result)
  }catch{
   if(btn.isConnected)$('#unlockError').textContent='Пароль неверный или файл повреждён. Данные не изменены.'
   btn.disabled=false
  }
 }
}
function preview({items,created},rollback=false){
 const old=JSON.stringify(habits)
 sheet(rollback?'Отменить последнее восстановление?':'Проверка резервной копии',`<div class="dataPanel">
 <b>${created?'Копия от '+date(created):'Предыдущая версия данных'}</b>
 <p>${summary(items)}</p><p>${items.slice(0,4).map(h=>esc(h.name)).join(' · ')}${items.length>4?' …':''}</p>
 <b>Сейчас на устройстве</b><p>${summary(habits)}</p>
 <p>${rollback?'Текущая и предыдущая версии данных поменяются местами.':'Данные из файла заменят всю историю. Приложение сохранит текущие данные как предыдущую версию.'+(hasPrevious()?' Это заменит прежнюю версию для возврата.':'')}</p>
 <p role="alert" class="warn" id="replaceError"></p>
 <button class="action" id="replace">${rollback?'Вернуть предыдущую версию':'Заменить данные'}</button>
 <button class="action secondary" data-act="close">${rollback?'Оставить как есть':'Отмена'}</button></div>`)
 $('#replace').onclick=()=>{
  if(JSON.stringify(habits)!==old||conflict){$('#replaceError').textContent='Данные изменились. Откройте окно заново.';return}
  try{commit(items,JSON.parse(old),true)}
  catch{$('#replaceError').textContent=conflict?changedMessage:'Не удалось сохранить обе версии. Проверьте свободное место. Данные не изменены.';return}
  current=0;category=0;q='';returnTo='home'
  render(habits.length?'home':'catalog')
  dataPage(rollback?'Возвращена предыдущая версия данных.':'Данные восстановлены.',true)
 }
}

let installEvent=null,registration=null,offlineReady=false
const appMode=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches
const isApple=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
function guide(){
 const platform=location.hash.slice(1)
 if(!['install','install-iphone','install-android'].includes(platform)||modal.open)return
 history.replaceState(null,'',location.pathname+location.search)
 if(appMode())return
 const ios=platform==='install'?isApple():platform==='install-iphone'
 const steps=ios?
 ['Откройте эту страницу в Safari на iPhone.','Нажмите «Поделиться» и выберите «На экран Домой».','Включите «Открыть как веб-приложение», если есть такой пункт, и нажмите «Добавить».']:
 ['Откройте эту страницу в Chrome на Android.','В меню ⋮ выберите «Установить и создать ярлык» или «Установить приложение».','Подтвердите установку на главный экран.']
 sheet('Установка на '+(ios?'iPhone':'Android'),`<div class="installBox guide">
 <div class="row brand"><img src="./icon-192.png" width="58" height="58" alt="">Легче</div>
 <ol>${steps.map(step=>'<li>'+step+'</li>').join('')}</ol>
 <p>Откройте «Легче» с главного экрана, пока телефон подключён к интернету.</p>
 ${ios?'':'<button id="installNow" class="action" hidden>Установить</button>'}
 <button class="action secondary" data-act="close">Перейти в приложение</button>
 <p id="netStatus"></p></div>`)
 installInfo()
}
async function checkNow(){
 const button=$('#checkApp'),status=$('#checkStatus')
 if(!button||!status||!registration)return
 if(!navigator.onLine){status.textContent='Для проверки нужен интернет.';return}
 button.disabled=true
 status.textContent='Проверяем обновления…'
 try{
  if(!registration.installing&&!registration.waiting)await registration.update()
  const worker=registration.installing
  if(worker){
   status.textContent='Загружаем обновление…'
   await new Promise((resolve,reject)=>{
    function change(){
     if(worker.state==='installing')return
     worker.removeEventListener('statechange',change)
     if(worker.state==='redundant')reject(new Error('Update unavailable'))
     else resolve()
    }
    worker.addEventListener('statechange',change)
    change()
   })
  }
  status.textContent=registration.waiting||reloadPending?'Обновление готово.':'Установлена последняя версия.'
 }catch{
  status.textContent='Не удалось проверить обновления. Попробуйте позже.'
 }finally{
  button.disabled=false
  checkWaiting()
 }
}
function installInfo(){
 if(!modal.open||!$('#netStatus'))return
 $('#netStatus').textContent=offlineReady?'Готово к работе без интернета.':'Офлайн-режим пока не готов. Откройте приложение при подключении к интернету.'
 const tip=$('#installTip')
 if(tip)tip.textContent=appMode()?'Открыто с главного экрана.':isApple()?'В Safari нажмите «Поделиться», затем «На экран Домой». Включите «Открыть как веб-приложение», если доступно.':'В Chrome откройте меню ⋮ и выберите установку приложения или добавление на главный экран.'
 const install=$('#installNow')
 if(install){
  install.hidden=!installEvent||appMode()
  install.onclick=async()=>{
   const event=installEvent
   if(event){installEvent=null;await event.prompt();installInfo()}
  }
 }
 const refresh=$('#refreshApp')
 if(refresh){
  refresh.hidden=!registration?.waiting&&!reloadPending
  refresh.disabled=!saved||conflict
  refresh.onclick=applyUpdate
  const check=$('#checkApp')
  check.hidden=!registration||!refresh.hidden
  check.onclick=checkNow
  if(!refresh.hidden)$('#checkStatus').textContent='Обновление готово.'
 }
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;installInfo()})
window.addEventListener('appinstalled',()=>{installEvent=null;installInfo();storageInfo(true,true)})
window.addEventListener('hashchange',guide)

const updateCard=$('#updateCard')
const versionKey=key+'-last-version'
let dismissed=null,advertised=null,reloadPending=false,applying=false
function releaseInfo(worker){
 return new Promise(resolve=>{
  const channel=new MessageChannel()
  const done=info=>{clearTimeout(timer);channel.port1.close();resolve(info)}
  const timer=setTimeout(()=>done(null),2500)
  channel.port1.onmessage=e=>done(e.data)
  try{worker.postMessage('release',[channel.port2])}catch{done(null)}
 })
}
function announce(info,installed){
 const v=info?.version||''
 $('#updateHeading').textContent=installed?'Легче обновлено до '+v:'Доступна новая версия '+v
 $('#releaseNotes').replaceChildren(...(info?.changes||[]).map(line=>{
  const li=document.createElement('li')
  li.textContent=line
  return li
 }))
 $('#updateNow').hidden=installed
 $('#updateNow').disabled=false
 $('#updateLater').textContent=installed?'Понятно':'Позже'
 updateCard.hidden=false
}
$('#updateLater').onclick=()=>{
 dismissed=advertised
 updateCard.hidden=true
}
$('#updateNow').onclick=applyUpdate
function applyUpdate(){
 if(!saved||conflict||applying)return
 if(reloadPending){location.reload();return}
 const worker=registration?.waiting
 if(!worker){updateCard.hidden=true;return}
 applying=true
 updateCard.hidden=true
 if(modal.open&&$('#refreshApp'))modal.close()
 worker.postMessage('activate')
}
async function checkWaiting(){
 installInfo()
 const worker=registration?.waiting
 if(!worker||!registration.active||worker===dismissed||worker===advertised||applying)return
 advertised=worker
 const info=await releaseInfo(worker)
 if(worker!==registration.waiting||applying||dismissed===worker||!saved||conflict)return
 announce(info,false)
}
function watchInstall(worker){
 if(!worker)return
 worker.addEventListener('statechange',checkWaiting)
}
async function showInstalled(reg){
 let previous
 try{
  previous=localStorage.getItem(versionKey)
  if(previous===appVersion)return
  localStorage.setItem(versionKey,appVersion)
 }catch{return}
 // Existing 1.0 installations have habits but no marker. Never prompt on a first visit.
 if((!previous&&!habits.length)||reg.waiting||!reg.active)return
 const info=await releaseInfo(reg.active)
 if(info?.version===appVersion&&!reg.waiting&&!advertised)announce(info,true)
}
function reloadWhenSafe(){
 if(!reloadPending||modal.open||picker.open||!saved||conflict)return
 if(document.activeElement?.matches('input,textarea'))return
 location.reload()
}
modal.addEventListener('close',reloadWhenSafe)
document.addEventListener('focusout',()=>{if(reloadPending)setTimeout(reloadWhenSafe,0)})
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 let controlled=!!navigator.serviceWorker.controller
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(controlled){
   reloadPending=true
   updateCard.hidden=true
   installInfo()
   reloadWhenSafe()
  }
  controlled=true
 })
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async reg=>{
  registration=reg
  reg.addEventListener('updatefound',()=>watchInstall(reg.installing))
  watchInstall(reg.installing)
  installInfo()
  await navigator.serviceWorker.ready
  offlineReady=true
  checkWaiting()
  showInstalled(reg)
  let checked=Date.now()
  const check=()=>{
   checkWaiting()
   if(!document.hidden&&navigator.onLine&&!reg.installing&&!reg.waiting&&Date.now()-checked>=60000){
    checked=Date.now()
    reg.update().catch(()=>{})
   }
  }
  window.addEventListener('online',check)
  document.addEventListener('visibilitychange',check)
  setInterval(check,60*60*1000)
 }).catch(()=>installInfo())
}

async function loadTracker(){
 stored=localStorage.getItem(key)
 legacy=localStorage.getItem(backupKey)
 if(stored!==null){
  let data
  try{
   data=JSON.parse(stored)
   if(Array.isArray(data))habits=cleanHabits(data)
   else{
    if(data.previous!==null&&!Array.isArray(data.previous))throw Error('Invalid history')
    habits=cleanHabits(data.habits)
    previous=data.previous
    // A previous session may have closed just after the combined write.
    try{removeLegacy()}catch{warn('Не удалось удалить старую копию. Проверьте доступ к хранилищу.')}
   }
  }catch{
   // Only a damaged primary is recoverable. An absent or empty list is intentional.
   const secret=localStorage.getItem(autoKey)
   if(!secret)throw Error('No recovery key')
   const recovered=await readAuto(secret,await autoRecord())
   checkStorage()
   if(localStorage.getItem(autoKey)!==secret)throw Error('Snapshot changed')
   const prior=Array.isArray(data?.previous)?data.previous:null
   const repaired=JSON.stringify(prior?{habits:recovered.items,previous:prior}:recovered.items)
   localStorage.setItem(key,repaired)
   stored=repaired;habits=recovered.items;previous=prior
   warn('Текущая история восстановлена из автокопии от '+date(recovered.created)+'.')
  }
 }
}
async function startTracker(){
 try{
  await loadTracker()
  syncAuto()
 }catch{
  saved=false;conflict=true
  warn('Хранилище недоступно или повреждено. Изменения не будут сохранены. Проверьте настройки браузера.')
 }
 render(habits.length?'home':'catalog')
 guide()
 document.addEventListener('visibilitychange',tick)
 window.addEventListener('pageshow',tick)
}
startTracker()
