const pages = [...document.querySelectorAll('.page')];
const tabs = [...document.querySelectorAll('.tab')];
function showPage(name){
  pages.forEach(p=>p.classList.toggle('active',p.id===name));
  tabs.forEach(t=>t.classList.toggle('active',t.dataset.page===name));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>showPage(el.dataset.page)));
const modal=document.getElementById('modal');
const modalTitle=document.getElementById('modalTitle');
const modalText=document.getElementById('modalText');
function explain(title, message){
  modalTitle.textContent=title; modalText.textContent=message; modal.classList.add('open');
}
document.getElementById('modalClose').addEventListener('click',()=>modal.classList.remove('open'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});
document.getElementById('startBtn').addEventListener('click',()=>explain('Запуск недоступен','Это демонстрационный режим. Для реального запуска нужно получить доступ StarLine Open API и безопасно подключить сервер. Двигатель не запускался.'));
document.getElementById('armBtn').addEventListener('click',()=>explain('Постановка на охрану','Команда не отправлена. Подключение к StarLine ещё не настроено.'));
document.getElementById('disarmBtn').addEventListener('click',()=>explain('Снятие с охраны','Команда не отправлена. Подключение к StarLine ещё не настроено.'));
document.getElementById('securityStatus').addEventListener('click',()=>explain('Статус охраны неизвестен','После подключения API приложение сможет запросить фактическое состояние сигнализации.'));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
github.com/Nariman933/Rio-control/edit/main/app.js
const API='https://rio-control-api.endt903.workers.dev';
async function checkServer(){
  const b=document.createElement('div');
  b.style.cssText='position:fixed;top:8px;right:8px;z-index:9999;padding:4px 10px;border-radius:12px;font:12px sans-serif;background:#444;color:#fff';
  b.textContent='Сервер: проверка…';
  document.body.appendChild(b);
  try{
    const r=await fetch(API+'/api/status');
    const d=await r.json();
    const ok=d.server==='online';
    b.textContent=ok?'Сервер: онлайн':'Сервер: ошибка';
    b.style.background=ok?'#1a7f37':'#b42318';
  }catch(e){
    b.textContent='Сервер: нет связи';
    b.style.background='#b42318';
  }
}
checkServer();
