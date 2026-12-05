/* Меняйте только эту ссылку при обновлении архива программы. */
const DOWNLOAD_URL = 'https://disk.yandex.ru/d/5smgYiKJumibiw';
const download = `<a class="download" href="${DOWNLOAD_URL}" target="_blank" rel="noopener">Скачать Картотеку</a><p class="small">Windows · ZIP · без регистрации и подписки</p>`;
const photo=(name,caption,cls='')=>`<button class="photo ${cls}" data-photo="assets/${name}.webp" aria-label="Увеличить иллюстрацию: ${caption}"><img src="assets/${name}.webp" alt="${caption}"><span>${caption}</span></button>`;
const list=(...items)=>`<ul class="chapter-list">${items.map(([t,d])=>`<li><b>${t}.</b> ${d}</li>`).join('')}</ul>`;
const emblem=`<svg class="cover-emblem" viewBox="0 0 310 94" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M155 85Q146 42 155 10M155 83Q115 69 84 26M155 83Q195 69 226 26M155 85Q88 83 46 61M155 85Q222 83 264 61"/><path d="M151 62Q122 38 139 28Q153 30 151 62M157 47Q177 21 161 17Q149 24 157 47M110 57Q77 49 83 34Q101 33 110 57M124 68Q97 72 91 56Q108 50 124 68M200 57Q233 49 227 34Q209 33 200 57M186 68Q213 72 219 56Q202 50 186 68M82 77Q55 82 48 64Q66 60 82 77M228 77Q255 82 262 64Q244 60 228 77"/><path d="M38 85H126M184 85H272"/><path d="M155 2l4 5-4 5-4-5z" fill="currentColor"/></g></svg>`;
const chapters=[
{short:'Начало',title:'Знакомство',l:`<h1>Картотека</h1><p class="lead">Для тех, кто пишет<br>персонажей и миры.</p>${emblem}<p>Анкеты, иллюстрации, промты, лорбуки и заметки — в одном архиве, где всё связано между собой.</p><p class="small">Для ролевиков, миростроителей, авторов и тех, кто генерирует изображения. Открывается в Edge или Chrome на Windows, работает без интернета.</p>${download}`,r:`<h2>Содержание</h2><ol class="toc">${['Персонажи и персоны','Пять начал истории','Миры и отношения','Промты и генерации','Лорбуки и идеи','Импорт и экспорт','Рабочее пространство','Чибончик','Хранение и запуск'].map((t,i)=>`<li><button data-goto="${i+1}"><span class="num">${String(i+1).padStart(2,'0')}</span>${t}<span class="dots"></span><span class="end">${(i+1)*2+1}</span></button></li>`).join('')}</ol><p class="small" style="margin-top:13px">Выбери главу или перелистни книгу за уголок.</p>`},
{short:'Герои',title:'Персонажи и персоны',l:`<h2>Одна карточка —<br>весь персонаж</h2>${photo('portrait','Иллюстрация героя','portrait')}<p>Собери анкету, внешность, мир, принадлежность к семье или фракции, теги и отношения героя в одном досье.</p><p>Храни русский и английский тексты рядом. Записывай черновики сцен, голос персонажа и важные факты в заметках.</p><div class="note">Персоны — герои, от чьего лица ты играешь. Их карточки хранятся отдельно.</div>`,r:`<h2>За обложкой</h2>${list(['Анкета','RU / EN, мир, теги и отношения.'],['Заметки','Хронология, шаблоны, поиск и закрепление.'],['Места встречи','Пять стартов, начальные посты и промты.'],['Промты','Тексты и картинки-результаты.'],['Лор','Записи, где упоминается имя героя.'],['Галерея','Перетаскивание и Ctrl+V, обложка с настройкой кадра.'])}`},
{short:'Сцены',title:'Места встречи',l:`<h2>Одна история.<br>Пять начал.</h2><p>Для каждого персонажа можно сохранить до пяти стартовых сцен. У каждой — название, начальный пост и отдельный промт на старт.</p><p>Не нужно хранить альтернативные приветствия в разных документах. Они остаются внутри досье героя.</p><div class="note">Один и тот же герой может впервые встретить тебя в архиве, на вокзале или среди цветов оранжереи.</div><p class="small">Примеры сцен на соседней странице — художественные иллюстрации.</p>`,r:`<h2>Где всё началось</h2><div class="scene-photos">${photo('portrait','Архив')}${photo('station','Вокзал')}${photo('orchid','Оранжерея')}</div>${list(['Начальный пост','Храни готовый текст первой сцены.'],['Промт на старт','Сохраняй инструкции для нужного начала.'],['Экспорт','Первое место встречи станет первым сообщением, остальные — альтернативными приветствиями.'])}`},
{short:'Миры',title:'Миры и связи',l:`<h2>Мир, который<br>не рассыпается</h2><p>Описание мира, его жители и хроника событий собраны вместе. Мир создаётся автоматически, когда его имя появляется в анкете персонажа.</p>${list(['Хроника','События с датами в любом формате, эпохами и участниками.'],['Связь с досье','В карточке героя видно события, в которых он участвовал.'],['Переименование','При смене названия мира его жители переезжают вместе с ним.'])}`,r:`<h2>Кто кому кем приходится</h2><div class="diagram" aria-label="Условный пример карты связей"><svg viewBox="0 0 300 160" preserveAspectRatio="none"><path d="M75 45L225 45M75 45L150 127M225 45L150 127" stroke="#956f60" stroke-width="1.2" fill="none"/><path d="M217 42l8 3-8 3M144 120l6 7-9-2" stroke="#956f60" fill="none"/></svg><span class="node">Персонаж</span><span class="node">Персона</span><span class="node">Общий мир</span></div><p>На карте связей персонажи и персоны соединяются стрелками с подписями. Новую связь можно добавить прямо на карте; положение элементов запоминается.</p><p class="small">Схема иллюстрирует принцип, а не воспроизводит экран программы.</p>`},
{short:'Арты',title:'Промты и генерации',l:`<h2>Не потеряй<br>удачный промт</h2>${photo('orchid','Пример портрета','portrait')}<p>Сохраняй изображения вместе с текстом промта на двух языках, негативом, названием модели и настройками генерации.</p><p>Отправляй картинку и параметры прямо в карточку персонажа, фильтруй по тегам, моделям и героям.</p><div class="note">«Скопировать всё вместе» собирает параметры в один блок.</div>`,r:`<h2>Рецепт изображения</h2><p>Общие промты хранятся отдельно от персональных. Повторить любимую генерацию проще, если все параметры рядом.</p><div class="code-note">Промт: портрет в оранжерее\nНегатив: …\nМодель и настройки: …</div><h3>Палитра обложки</h3><div class="palette" aria-label="Пример палитры"><span style="background:#372938"></span><span style="background:#6b4357"></span><span style="background:#9e7d8b"></span><span style="background:#52644f"></span><span style="background:#bca485"></span></div><p>Пять основных цветов обложки с HEX-кодами. Кнопка «Для промта» копирует цветовую палитру текстом.</p><p class="small">Иллюстративный пример параметров и палитры.</p>`},
{short:'Лор',title:'Лорбуки и идеи',l:`<h2>Правила твоего мира</h2><p>Встроенный редактор лорбуков формата Indamind: записи с ключами, текстом и приоритетом.</p>${list(['Связи','Видно, какие персонажи связаны с лорбуком.'],['Упоминания','Во вкладке «Лор» находятся записи, где встречается имя героя.'],['Новая запись','Можно создать её прямо из анкеты персонажа.'])}<p class="small" style="margin-top:12px">Имя ищется с заглавной буквы: «Мило» не смешивается со словом «мило».</p>`,r:`<h2>От мысли<br>к готовой истории</h2><p>Раздел «Идеи» — доска с тремя стадиями работы. Запиши мысль в одну строку и нажми Enter.</p>${list(['Задумано','Поймай идею, пока не забыла.'],['В работе','Добавь заметки, мир, теги, персонажей и референсы.'],['Готово','Сохрани завершённую задумку рядом с остальным архивом.'])}<div class="note">Общие шаблоны промтов тоже всегда под рукой.</div>`},
{short:'Обмен',title:'Импорт и экспорт',l:`<h2>Дружит с чат-ботами</h2><p>Не нужно заново переписывать анкеты и приветствия, чтобы перенести героя в ролевой чат.</p><h3>Экспорт персонажа</h3><p>Character Card V2: анкета, стартовые сообщения и подключённые лорбуки. Выбери язык и формат PNG или JSON.</p><p>PNG — обложка персонажа, внутрь которой записаны его данные. Один файл для загрузки в совместимую программу.</p>`,r:`<h2>Импорт без рутины</h2>${list(['Персонажи','Перетаскивай PNG и JSON, форматы V1–V3, в том числе несколько файлов.'],['Приветствия','Станут местами встречи. Примеры диалогов и системный промт — заметками.'],['Лорбуки','Indamind, World Info SillyTavern и встроенный лор карточек переводятся в формат Indamind.'],['Обратный экспорт','JSON для Indamind или SillyTavern.'])}`},
{short:'Поиск',title:'Рабочее пространство',l:`<h2>Всё находится<br>за секунду</h2>${list(['Ctrl+K','Глобальный поиск по именам, мирам, тегам, текстам и промтам на двух языках.'],['История версий','Анкета сохраняется при открытии и каждые десять минут правок; возврат не стирает историю.'],['Избранное и архив','Сохраняй важное, возвращай архивированное, используй теги и случайный выбор.'])}`,r:`<h2>Твой способ работать</h2>${list(['Панорама','Один из трёх видов рабочего стола.'],['Навигатор','Другая организация рабочего пространства.'],['Редактор','Список записей слева.'],['Тёмная и светлая тема','Выбирай комфортное оформление.'])}<div class="note">Маленький секрет: десять быстрых нажатий на переключатель темы открывают единорожью тему.</div>`},
{short:'Чибо',title:'Чибончик',l:`<h2>За порядком<br>присматривает такса</h2><img class="chibo-illustration" src="assets/chibo.gif" alt="Пиксельный Чибончик"><p>Кроличья длинношёрстная такса, нарисованная с настоящего Чибо, гуляет по страницам, бегает, спит и охотится за курсором.</p><p class="small">Когда нужна тишина, Чибончика можно отправить домой.</p>`,r:`<h2>Маленькая жизнь<br>внутри архива</h2>${list(['Своя комната','Лежанка, шкаф, три угощения, отношения, сытость, бодрость и радость.'],['Десять игрушек','Находки с прогулок, редкие игрушки за доверие, отдельные анимации.'],['Обсерватория','Мини-игра с созвездиями и кометами.'],['24 достижения','Альбом за проделки, находки и ночное небо.'])}<div class="note">«Псс. У злодея уже есть такса?»</div>`},
{short:'Запуск',title:'Хранение и запуск',l:`<h2>Твои данные —<br>только твои</h2><p>Картотека хранит коллекцию в папке Kartoteka-data на твоём диске. Оригиналы изображений остаются в полном размере.</p>${list(['Автосохранение','Через полсекунды, Ctrl+S — сразу.'],['Резервная копия','ZIP со всеми разделами и изображениями, восстановление на другом компьютере.'],['Без дублей','Одинаковые карточки и картинки не размножаются; отличающиеся версии сохраняются отдельно.'],['Два окна','При конфликте правок создаётся отдельная карточка.'])}`,r:`<h2>Открой свой архив</h2><ol class="steps"><li>Распакуй ZIP в постоянную папку.</li><li>Запусти Start.cmd. Ярлык на рабочий стол можно создать отдельным командным файлом.</li><li>Выбери папку для коллекции.</li><li>Создай первого героя или перетащи готовые карточки.</li></ol><p class="lead">Всё. Никаких аккаунтов и подписок.</p>${download}<p class="small">Автор: Nice Vinyl · <a href="https://t.me/your_cai" target="_blank" rel="noopener">Telegram</a></p>`}
];
const $=s=>document.querySelector(s), left=$('#left'), right=$('#right'), book=$('#book'), turn=$('#turn'), prev=$('#prev'), next=$('#next'), count=$('#pageCount'), mq=matchMedia('(max-width:650px)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
let index=0, side=0, busy=false; const pad=n=>String(n).padStart(2,'0');
function markup(i,s){const ch=chapters[i];return `<div class="running"><span>${i===0?'Картотека':'Глава '+pad(i)}</span><span>Nice Vinyl</span></div><div class="page-content">${s?ch.r:ch.l}</div><div class="folio">${pad(i*2+s+1)} · ${ch.title}</div><button class="corner" data-step="${mq.matches||s?1:-1}" aria-label="${mq.matches||s?'Следующая':'Предыдущая'} страница" ${(!mq.matches&&i===0&&!s)||i===chapters.length-1&&s?'disabled':''}></button>`}
function show(){left.innerHTML=markup(index,0);right.innerHTML=markup(index,1);book.classList.toggle('mobile-left',side===0);update();}
function update(){prev.disabled=busy||index===0&&(!mq.matches||side===0);next.disabled=busy||index===chapters.length-1&&(!mq.matches||side===1);count.textContent=mq.matches?`${pad(index*2+side+1)} / ${chapters.length*2}`:`${pad(index*2+1)} — ${pad(index*2+2)}`;document.querySelectorAll('.bookmark').forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));}
$('.bookmarks').innerHTML=chapters.map((c,i)=>`<button class="bookmark" data-goto="${i}" title="${c.title}" aria-label="${c.title}">${i===0?'◈':pad(i)}</button>`).join('');
// Keep the paper and the book at fixed coordinates throughout a turn.
// A single animation owns the commit; no competing animationend/timeout handlers.
let activeTurn = null;
const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
function makeFace(source, destination, s) {
  const page = source.cloneNode(false);
  page.removeAttribute('id');
  page.innerHTML = destination == null ? source.innerHTML : markup(destination,s);
  page.inert = true;
  page.setAttribute('aria-hidden','true');
  return page;
}
function commitTurn(t) {
  if (activeTurn !== t) return;
  // The exposed page has already been rendered. Only commit the landing side.
  t.landing.innerHTML = t.back.innerHTML;
  t.landing.querySelector('.page-content').scrollTop = 0;
  index=t.index;side=t.side;
  turn.hidden=true;
  t.animation?.cancel();
  turn.querySelector('.front').replaceChildren();
  turn.querySelector('.back').replaceChildren();
  book.classList.remove('is-turning');
  left.inert=false;right.inert=false;
  activeTurn=null;busy=false;update();
}
async function go(i,s=0){
  if(busy||i<0||i>=chapters.length)return;
  if(i===index){if(side!==s){side=s;show();}return;}
  if(mq.matches||reduce.matches){index=i;side=s;show();return;}
  busy=true;update();
  const forward=i>index, first=forward?right:left, landing=forward?left:right;
  const oldScroll=first.querySelector('.page-content').scrollTop;
  const front=makeFace(first,null,forward?1:0), back=makeFace(landing,i,forward?0:1);
  const t={index:i,side:s,landing,back,animation:null};activeTurn=t;
  turn.classList.toggle('reverse',!forward);
  turn.querySelector('.front').replaceChildren(front);
  turn.querySelector('.back').replaceChildren(back);
  turn.hidden=false;book.classList.add('is-turning');
  front.querySelector('.page-content').scrollTop=oldScroll;
  left.inert=true;right.inert=true;
  // Prepare the incoming page while the existing sheet still covers it.
  first.innerHTML=markup(i,forward?1:0);
  first.querySelector('.page-content').scrollTop=0;
  await nextFrame();await nextFrame();
  if(activeTurn!==t)return;
  if(mq.matches||reduce.matches){commitTurn(t);book.classList.toggle('mobile-left',side===0);return;}
  const angle=forward?-180:180;
  t.animation=turn.animate([{transform:'rotateY(0deg)'},{transform:`rotateY(${angle}deg)`}],{duration:760,easing:'cubic-bezier(.42,0,.32,1)',fill:'forwards'});
  try {await t.animation.finished;} catch { /* a resize can cancel the current turn */ }
  commitTurn(t);
}
// Warm up the illustration cache before a sheet needs it.
const warmedImages=[];
for(const ch of chapters){for(const match of (ch.l+ch.r).matchAll(/<img[^>]+src="([^"]+)"/g)){
  const img=new Image();img.src=match[1];warmedImages.push(img);img.decode?.().catch(()=>{});
}}
function step(d){if(busy)return;if(mq.matches){let page=index*2+side+d;if(page>=0&&page<chapters.length*2)go(Math.floor(page/2),page%2);}else go(index+d);}
prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));$('#contents').addEventListener('click',()=>go(0,mq.matches?1:0));document.addEventListener('click',e=>{const target=e.target.closest('[data-goto],[data-step],[data-photo]');if(!target||target.closest('.turn-sheet'))return;if(target.hasAttribute('data-goto'))go(+target.dataset.goto);if(target.hasAttribute('data-step'))step(+target.dataset.step);if(target.dataset.photo){$('#largeImg').src=target.dataset.photo;$('#largeImg').alt=target.getAttribute('aria-label');$('#lightbox').showModal();}});
$('#closeBox').addEventListener('click',()=>$('#lightbox').close());$('#lightbox').addEventListener('click',e=>{if(e.target===$('#lightbox'))$('#lightbox').close();});document.addEventListener('keydown',e=>{if($('#lightbox').open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();step(1);}if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}});let touch;book.addEventListener('touchstart',e=>{touch=[e.changedTouches[0].clientX,e.changedTouches[0].clientY]},{passive:true});book.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6)step(dx<0?1:-1);touch=null;},{passive:true});mq.addEventListener('change',()=>{if(activeTurn)commitTurn(activeTurn);show()});reduce.addEventListener('change',()=>{if(reduce.matches&&activeTurn)commitTurn(activeTurn);});let talkTimer;const phrases=['Псс. У злодея уже есть такса?','А где мои игрушки?','Нюх-нюх… новый персонаж!','Лапки требуют отдыха.'];let talk=0;$('#chibo').addEventListener('click',()=>{let b=$('.chibo-talk');b.textContent=phrases[talk++%phrases.length];b.hidden=false;clearTimeout(talkTimer);talkTimer=setTimeout(()=>b.hidden=true,4200);});show();
