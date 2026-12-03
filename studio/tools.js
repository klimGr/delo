const fieldHelp = {
'Замер карниза':'Приложи обрезок как при монтаже. От стыка стены и потолка измерь вниз до нижней кромки, затем по потолку до верхней. Например, 100 и 80 мм дают 38,7°.',
'Высота по стене':'От стыка стены и потолка вниз до нижней кромки карниза.',
'Вылет по потолку':'От стены по потолку до верхней кромки профиля.',
'Стены и отрезки':'Добавляй длину каждого участка, где пройдёт профиль. Например, стену 3,2 м введи как 3200 мм. Если вводишь стену целиком, дверной проём вычти ниже один раз.',
'Комната':'Для прямоугольной комнаты введи длину и ширину. Плюс добавит сразу четыре стены. Для комнаты сложной формы добавляй участки отдельно.',
'Вычесть проёмы':'Введи ширину дверных проёмов, где профиля не будет. Пропусти этот пункт, если уже измерил участки между дверями.',
'Материал':'Выбери длину покупной планки и добавь запас на подрезку. По ним считается количество целых планок.',
'Длина планки':'Длина одной целой планки из магазина. Для планки 2,4 м введи 2400 мм.',
'Запас':'Дополнительный материал в процентах. Например, 10% к 20 м добавят ещё 2 м до округления до целых планок.',
'Внутренние углы':'Посчитай стыки, где стены образуют впадину, как в углу комнаты.',
'Наружные углы':'Посчитай выступающие стыки, например на углах короба или колонны.',
'Цена планки':'Стоимость одной целой планки, включая ту часть, которая уйдёт в обрезки.',
'Одной тубы клея хватает на':'Введи покрытие одной упаковки по опыту или этикетке. Единица справа показывает метры профиля или площадь панелей.',
'Детали':'Добавь чистовые длины деталей и количество одинаковых штук. Калькулятор разложит их по покупным планкам.',
'Пропил диска':'Ширина материала, который снимают зубья за один рез. Используй ширину пропила своего диска.',
'Ширина стены':'Измерь стену по горизонтали от одного края до другого.',
'Высота стены':'Измерь вертикальное расстояние от пола до потолка.',
'Высота плинтуса':'Расстояние от пола до верхней кромки плинтуса.',
'Высота карниза':'Расстояние по стене от потолка до нижней кромки карниза.',
'Между рамками':'Чистый промежуток между наружными краями соседних рамок.',
'От углов':'Расстояние от бокового края стены до ближайшего края рамки.',
'От карниза или потолка':'Свободное место над верхней рамкой.',
'От плинтуса':'Свободное место от верхнего края плинтуса до нижней рамки.',
'Высота нижних рамок':'Наружная высота рамки в нижнем ярусе.',
'Ширина молдинга':'Ширина лицевой стороны профиля рамки.',
'Рамок в ряду':'Сколько рамок расположится рядом по ширине стены.',
'Ярусов':'Сколько рядов рамок расположится один над другим.',
'Рабочая ширина':'Ширина, которую закрывает одна установленная панель с учётом соединения.',
'Длина':'Полная длина покупной панели до подрезки.',
'Цена панели':'Цена одной целой панели.',
'Ширина рейки':'Размер лицевой стороны одной рейки поперёк.',
'Зазор, примерно':'Желаемый просвет между рейками. Точный шаг зависит от ширины стены.',
'Длина рейки в продаже':'Длина целой рейки до раскроя.',
'Угол рамки':'Внутренний угол между соседними сторонами рамки.',
'Угол между стенами':'Введи фактическое показание в градусах. Прямой угол — 90°.',
'Точнее, по 0,5°':'Кнопки меняют введённый угол на половину градуса.',
'Толщина плинтуса':'Расстояние от стены до лицевой поверхности установленного плинтуса.',
'Наклон карниза от стены':'Угол посадки профиля относительно вертикальной стены.',
'Или: высота по стене':'Расстояние от потолка вниз до нижней кромки установленного образца.',
'и вылет по потолку':'Расстояние от стены по потолку до верхней кромки того же образца.',
'От угла до метки ①':'Расстояние от вершины угла до первой метки.',
'От угла до метки ②':'Расстояние от той же вершины до метки на второй стене.',
'От метки ① до метки ②':'Прямое расстояние между двумя метками. Вместе с первыми двумя длинами задаёт треугольник.',
'Подъём (высота ступени)':'Вертикальная разница высот между соседними ступенями.',
'Проступь (глубина)':'Горизонтальное расстояние между передними краями соседних ступеней.',
'Лимб поворачивается до':'Наибольший допустимый поворот лимба твоей пилы по её шкале.',
'Цены и расход клея':'Эти поля добавят к метражу смету на материал, монтаж и клей.',
'Планка':'Укажи размер заготовки и ширину пропила для раскладки деталей.',
'Стена':'Введи размеры одной стены, для которой делаешь раскладку.',
'Отступы':'Свободные полосы между рамками и границами стены.',
'Рамки':'Число рамок и ярусов определяет сетку разметки.',
'Панель':'Размер одной покупной панели нужен для подсчёта штук и обрезков.',
'Как кладём':'Выбери направление монтажа панелей на стене.',
'Проёмы':'Добавь ширину и высоту каждого окна или двери, чтобы учесть открытую площадь.',
'Стена и рейка':'По ширине стены, рейки и желаемому зазору определяется раскладка.',
'Что по краям стены':'Выбери, начинается ли раскладка с рейки или свободного промежутка.',
'Варианты':'Сравни соседние варианты по количеству реек и фактическому зазору.',
'Как лежит на пиле':'Выбери положение профиля на столе. От него зависят расчётные настройки.',
'Ступень':'Введи подъём и проступь одной ступени для расчёта наклона марша.'
};
function movementHelp(){
  const dialog=document.createElement('dialog');
  dialog.className='info-sheet movement-help';
  dialog.innerHTML='<h3>Два движения</h3><div class="movement-pictures" role="img" aria-label="Сначала лимб поворачивается в плоскости стола, затем голова наклоняется относительно вертикали"></div><button class="btn tinted" type="button">Понятно</button>';
  document.body.append(dialog);
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  dialog.onclose=()=>dialog.remove();
  dialog.showModal();
}
document.addEventListener('click',e=>{if(e.target.closest('[data-movements]'))movementHelp()});
function placementExamples(kind) {
  const panel=document.createElement('div');
  const crown=kind==='crown';
  const examples=[
    [crown?'Под углом к упору':'Стоя у упора', crown?'Потолочная кромка на столе, стеновая у упора.':'Тыльная сторона у упора, нижняя кромка на столе.',crown?'M20 20 L82 70 H68 L20 33 Z':'M20 17 H28 Q36 19 36 29 V70 H20 Z'],
    ['Лёжа · лицом вверх','Тыльная сторона на столе, декоративная обращена вверх.','M24 70 V60 Q40 53 53 55 H91 V70 Z']
  ];
  for(const [name,text,shape] of examples){
    const row=document.createElement('div');row.className='position-example';
    row.innerHTML='<svg aria-hidden="true" viewBox="0 0 110 86"><path d="M17 8 V73 H104" fill="none" stroke="currentColor" stroke-width="4"/><path d="'+shape+'" fill="#a5d6ff" stroke="#0869ad" stroke-width="2"/></svg><div><b>'+name+'</b><p>'+text+'</p></div>';panel.append(row);
  }
  return panel;
}

function addFieldHelp(root){
 for(const el of root.querySelectorAll('.section-title,.field-label,.row-label,summary')){
 const title=(el.querySelector('span')?.textContent||el.firstChild?.textContent||'').trim();
 const key=fieldHelp[title]?title:Object.keys(fieldHelp).find(k=>title.startsWith(k+',')||title.startsWith(k+':'));
 if(!key)continue;
 const b=document.createElement('button');b.type='button';b.className='info-dot';b.textContent='i';b.setAttribute('aria-label','Пояснение: '+title);
 b.onclick=e=>{e.preventDefault();e.stopPropagation();const d=document.createElement('dialog');d.className='info-sheet';const h=document.createElement('h3'),p=document.createElement('p'),close=document.createElement('button');h.textContent=title;p.textContent=key==='Как лежит на пиле' && store.drafts.saw.what==='crown' ? 'Выбери положение, в котором будешь держать карниз при резе. Для одного и того же стыка настройки пилы зависят от того, как лежит профиль.\n\nПод углом к упору. Потолочная кромка на столе, стеновая у заднего упора. Карниз уже стоит под своим монтажным углом. Для обычного угла комнаты поворачиваешь лимб, наклон головы — 0°.\n\nЛёжа · лицом вверх. Декоративная сторона смотрит вверх. Для того же стыка пила учитывает угол посадки карниза: приложение покажет и поворот лимба, и наклон головы.' : fieldHelp[key];p.style.whiteSpace='pre-line';close.textContent='Понятно';close.className='btn tinted';close.onclick=()=>d.close();d.append(h,p,close);if(el.closest("label")?.querySelector("[data-bind^='tri.']")){const wrapper=document.createElement("div");wrapper.innerHTML=triGuide(key);p.replaceWith(wrapper)}if(key==="Как лежит на пиле"){close.before(placementExamples(store.drafts.saw.what));const more=document.createElement("button");more.className="btn plain";more.textContent="Как двигаются лимб и голова";more.onclick=movementHelp;close.before(more)}if(['Замер карниза','Высота по стене','Вылет по потолку'].includes(key)){const img=new Image();img.src='studio/crown-measure.jpg';img.alt='Слева замеры образца под потолком, справа положение на столе пилы';img.style.width='100%';close.before(img)}document.body.append(d);d.onclose=()=>{d.remove();b.focus()};d.onclick=e=>{if(e.target===d)d.close()};d.showModal()};
 el.append(b);
 }
}

'use strict';

/* ---------- Telegram ---------- */
const tg = window.Telegram && window.Telegram.WebApp;
const inTelegram = !!(tg && tg.initData);
const tgVersion = v => inTelegram && tg.isVersionAtLeast && tg.isVersionAtLeast(v);
const tgBack = tgVersion('6.1');

/* ---------- иконки ---------- */
const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  chevron: svg('<path d="m9 6 6 6-6 6"/>'),
  back: svg('<path d="m15 5-7 7 7 7"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  check: svg('<path d="m5 12 5 5L20 7"/>'),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'),
  pin: svg('<path d="M9 4h6l-1 6 3 3H7l3-3z"/><path d="M12 13v7"/>'),
  trash: svg('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'),
  calc: svg('<path d="M3 16 16 3l5 5L8 21z"/><path d="m7 12 2 2M10 9l2 2M13 6l2 2"/>'),
  saw: svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  folder: svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  note: svg('<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  bulb: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z"/>'),
  run: svg('<path d="M3 9h18v7H3z"/><path d="M7 9v3M11 9v4M15 9v3M19 9v4"/>'),
  cut: svg('<rect x="3" y="5" width="18" height="5" rx="1"/><rect x="3" y="14" width="18" height="5" rx="1"/><path d="M10 5v5M16 5v5M13 14v5"/>'),
  frames: svg('<rect x="3" y="4" width="7.5" height="16" rx="1"/><rect x="13.5" y="4" width="7.5" height="16" rx="1"/>'),
  panels: svg('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M9 4v16M15 4v16"/>'),
  slats: svg('<path d="M4 4v16M8 4v16M12 4v16M16 4v16M20 4v16"/>'),
  angle: svg('<path d="M4 20h16M4 20 15 5"/><path d="M10 20a7 7 0 0 0-1.7-4.6"/>'),
  stair: svg('<path d="M3 20h5v-5h5v-5h5V5h3"/>'),
  table: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 4v16"/>'),
};

/* ---------- утилиты ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf0 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
const nfMm = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1, useGrouping: false });
const nfMm0 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0, useGrouping: false });
const mm = n => nfMm.format(n);            // 1173,3
const mm0 = n => nfMm0.format(n);          // 1173
const meters = n => nf2.format(n / 1000);  // мм → «13,8»
const deg = n => nf1.format(Math.round(n * 10) / 10) + '°';
const money = n => nf0.format(Math.round(n || 0)) + ' ₽';
const parseNum = v => {
  const n = Number(String(v ?? '').replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};
const inputVal = v => (v ? String(v).replace('.', ',') : '');
const RAD = Math.PI / 180;
const r2 = n => Math.round(n * 100) / 100;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clone = o => JSON.parse(JSON.stringify(o));
const pad = n => String(n).padStart(2, '0');
const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

function fmtAgo(ts) {
  const d = new Date(ts), now = new Date();
  const mins = Math.floor((now - d) / 60000);
  if (mins < 1) return 'только что';
  if (mins < 60) return `${mins} мин назад`;
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const day0 = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day0(now) - day0(d)) / 864e5);
  if (diff === 0) return `сегодня, ${time}`;
  if (diff === 1) return `вчера, ${time}`;
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}${d.getFullYear() !== now.getFullYear() ? ' ' + d.getFullYear() : ''}`;
}

/* ---------- хранилище ---------- */
// Всё лежит на этом устройстве, в одном ключе. Формат менять только с новой версией (v).
const query=new URLSearchParams(location.search), orderId=query.get('order');
const STORE_KEY=orderId?'zapil.order.'+orderId:'zapil.v1';
const returnLink=document.getElementById('returnOrder');
if(returnLink && !orderId)returnLink.hidden=true;
if(returnLink){returnLink.href=location.pathname+(orderId?'?order='+encodeURIComponent(orderId):'');if(orderId)returnLink.textContent='‹ Карточка заказа'}

// Начальные значения калькуляторов. demo — пример, который заменится первым же своим размером.
const DRAFTS = () => ({
  run: { kind: 'plinth', walls: [{ l: 4100, q: 2 }, { l: 3200, q: 2 }], openings: [{ l: 800, q: 1 }], stock: 2400, waste: 10, inner: 4, outer: 0, glue: 5, price: 0, work: 0, corner: 0, demo: true },
  cut: { pieces: [{ l: 2240, q: 6 }, { l: 1173, q: 6 }, { l: 640, q: 4 }], stock: 2400, kerf: 3, demo: true },
  frames: { W: 4000, H: 2700, plinth: 100, cornice: 0, side: 120, top: 120, bottom: 120, gap: 120, n: 3, rows: 1, lowH: 600, mold: 30, stock: 2400 },
  panels: { W: 3600, H: 2700, pw: 600, pl: 2700, dir: 'v', layout: 'sym', openings: [], waste: 10, glue: 2, price: 0 },
  slats: { W: 2400, H: 2700, a: 40, g: 20, mode: 'both', pick: 0, stock: 2700 },
  saw: { what: 'plinth', corner: 'in', angle: 90, pos: 'stand', thick: 16, crown: 'nest', springMode:'measure', spring: 45, drop: 0, proj: 0, frame: 90 },
  tri: { a: 1000, b: 1000, c: 1414 },
  stair: { rise: 170, run: 290, style:'slope',direction:'up',landing:'lower',endType:'plumb' },
});
const SETTINGS = () => ({ stock: 2400, kerf: 3, waste: 10, maxMiter: 50 });

function readJSON(key) {
  try {
    const raw = localStorage.getItem('visual-v2.'+key);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function writeJSON(key, value) {
  try { localStorage.setItem('visual-v2.'+key, JSON.stringify(value)); } catch { /* хранилище недоступно */ }
}

function normalize(s) {
  const d = DRAFTS();
  const drafts = {};
  for (const k of Object.keys(d)) drafts[k] = { ...d[k], ...(s?.drafts?.[k] || {}) };
  if(s?.drafts?.saw && !s.drafts.saw.springMode)drafts.saw.springMode=measuredAngle(drafts.saw)!==null?"measure":"manual";
  return {
    v: 1,
    settings: { ...SETTINGS(), ...(s?.settings || {}) },
    drafts,
    objects: Array.isArray(s?.objects) ? s.objects : [],
    saved: Array.isArray(s?.saved) ? s.saved : [],
    notes: Array.isArray(s?.notes) ? s.notes : [],
    ui: { tab: 'calc', lastObject: '', ...(s?.ui || {}) },
  };
}

let store = normalize(readJSON(STORE_KEY));
window.addEventListener('pagehide',()=>{if(saveTimer)flush()});
let saveTimer = 0;
const flush = () => { clearTimeout(saveTimer); writeJSON(STORE_KEY, store); };
const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(flush, 250); };

// Чистый калькулятор: без примера, с длиной планки и пропилом из настроек
function freshDraft(type) {
  const d = DRAFTS()[type], s = store.settings;
  if ('stock' in d && type !== 'slats') d.stock = s.stock;
  if ('kerf' in d) d.kerf = s.kerf;
  if ('waste' in d) d.waste = s.waste;
  if (d.demo) {
    d.demo = false;
    for (const k of Object.keys(d)) if (Array.isArray(d[k])) d[k] = [];
  }
  return d;
}

// Пути вида «run.stock», «run.walls.2.l», «settings.kerf»
const pathRoot = keys => (keys[0] === 'settings' ? store : store.drafts);
function getPath(path) {
  const keys = path.split('.');
  return keys.reduce((o, k) => (o == null ? undefined : o[k]), pathRoot(keys));
}
function setPath(path, value) {
  const keys = path.split('.');
  let o = pathRoot(keys);
  for (let i = 0; i < keys.length - 1; i++) o = o[keys[i]];
  o[keys[keys.length - 1]] = value;
}

/* ---------- расчёты ---------- */
const RUN_KINDS = { plinth: 'Плинтус', molding: 'Молдинг', cornice: 'Карниз' };
const MIN_PIECE = 300; // короче — неудобно крепить и стыковать

function calcRun(d) {
  const sum = list => (list || []).reduce((s, x) => s + (x.l > 0 ? x.l * (x.q || 1) : 0), 0);
  const walls = sum(d.walls);
  const open = d.kind === 'cornice' ? 0 : sum(d.openings);
  const net = Math.max(0, walls - open);
  const withWaste = net * (1 + (d.waste > 0 ? d.waste : 0) / 100);
  const stock = d.stock > 0 ? d.stock : 0;
  const planks = stock ? Math.ceil(withWaste / stock - 1e-9) : 0;
  const bought = planks * stock;
  const corners = (d.inner || 0) + (d.outer || 0);
  return {
    walls, open, net, withWaste, planks, bought, corners,
    spare: bought - net,
    glue: d.glue > 0 && net > 0 ? Math.ceil(net / 1000 / d.glue - 1e-9) : 0,
    material: planks * (d.price || 0),
  };
}

// Деталь длиннее планки: целые планки и остаток, остаток не короче MIN_PIECE
function splitLong(l, stock) {
  const parts = [];
  let rest = l;
  while (rest > stock + 1e-6) { parts.push(stock); rest -= stock; }
  if (rest > 0 && rest < MIN_PIECE && parts.length && stock > MIN_PIECE * 2) {
    parts[parts.length - 1] -= MIN_PIECE - rest;
    rest = MIN_PIECE;
  }
  if (rest > 0) parts.push(rest);
  return parts;
}

// Раскладка по планкам: деталь идёт в ту планку, где после неё останется меньше всего
function pack(order, stock, kerf) {
  const bins = [];
  for (const p of order) {
    let best = -1, bestLeft = Infinity;
    for (let i = 0; i < bins.length; i++) {
      const left = bins[i].left - p.l;
      if (left >= -1e-6 && left < bestLeft) { best = i; bestLeft = left; }
    }
    if (best < 0) { bins.push({ items: [], left: stock }); best = bins.length - 1; }
    bins[best].items.push(p);
    bins[best].left -= p.l + kerf;
  }
  return bins;
}

function mulberry(seed) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function calcCut(d) {
  const stock = d.stock > 0 ? d.stock : 0, kerf = d.kerf > 0 ? d.kerf : 0;
  const parts = [];
  for (const p of d.pieces || []) {
    if (!(p.l > 0)) continue;
    for (let i = 0; i < (p.q || 1); i++) {
      if (stock && p.l > stock + 1e-6) for (const l of splitLong(p.l, stock)) parts.push({ l, joint: true });
      else parts.push({ l: p.l });
    }
  }
  const used = parts.reduce((s, p) => s + p.l, 0);
  if (!stock || !parts.length) return { parts, groups: [], planks: 0, used, waste: 0, wastePct: 0, offcuts: [], joints: 0 };

  // Меньше планок лучше; при равном числе — когда остаток собран в один длинный кусок
  const score = bins => bins.length * 1e12 - bins.reduce((s, b) => s + Math.max(0, b.left) ** 2, 0);
  let best = pack([...parts].sort((a, b) => b.l - a.l), stock, kerf), bestScore = score(best);
  const rnd = mulberry(7);
  const tries = parts.length > 2 && parts.length <= 180 ? Math.min(400, 40 * parts.length) : 0;
  for (let t = 0; t < tries; t++) {
    const order = parts.map(p => ({ p, k: p.l * (0.75 + rnd() * 0.5) })).sort((a, b) => b.k - a.k).map(x => x.p);
    const bins = pack(order, stock, kerf), s = score(bins);
    if (s < bestScore) { best = bins; bestScore = s; }
  }

  // Одинаковые планки показываем одной строкой «×3»
  const groups = [];
  for (const b of best) {
    b.items.sort((x, y) => y.l - x.l);
    b.left = Math.max(0, b.left);
    const key = b.items.map(p => r2(p.l) + (p.joint ? 'j' : '')).join('+');
    const g = groups.find(x => x.key === key);
    if (g) g.count++;
    else groups.push({ key, count: 1, items: b.items, left: b.left });
  }
  groups.sort((a, b) => a.left - b.left);
  const total = best.length * stock;
  return {
    parts, groups, planks: best.length, used,
    waste: total - used, wastePct: (total - used) / total * 100,
    offcuts: best.map(b => b.left).filter(l => l >= MIN_PIECE).sort((a, b) => b - a),
    joints: parts.filter(p => p.joint).length,
  };
}

function calcFrames(d) {
  const cols = Math.max(1, Math.round(d.n) || 1), rows = d.rows === 2 ? 2 : 1;
  const zone = d.H - (d.plinth || 0) - (d.cornice || 0);
  const w = (d.W - 2 * d.side - (cols - 1) * d.gap) / cols;
  const hAll = zone - d.top - d.bottom;
  const hLow = rows === 2 ? d.lowH : 0;
  const hTop = rows === 2 ? hAll - d.gap - hLow : hAll;
  const min = Math.max(2 * (d.mold || 0), 50);
  let why = '';
  if (!(d.W > 0 && d.H > 0)) why = 'укажи ширину и высоту стены';
  else if (!(w >= min)) why = `ширина рамки выходит ${mm0(w)} мм. Уменьши число рамок или отступы`;
  else if (!(hTop >= min)) why = `высота рамки выходит ${mm0(hTop)} мм. Уменьши отступы${rows === 2 ? ' или высоту нижних рамок' : ''}`;
  else if (rows === 2 && !(hLow >= min)) why = 'нижние рамки слишком низкие';
  if (why) return { ok: false, why };

  const y0 = (d.plinth || 0) + d.bottom;
  const rowList = rows === 2
    ? [{ name: 'Нижний ярус', y: y0, h: hLow }, { name: 'Верхний ярус', y: y0 + hLow + d.gap, h: hTop }]
    : [{ name: 'Рамки', y: y0, h: hTop }];
  const xs = Array.from({ length: cols }, (_, i) => d.side + i * (w + d.gap));
  const pieces = [];
  const add = (l, q) => {
    const v = Math.round(l * 10) / 10, p = pieces.find(x => x.l === v);
    if (p) p.q += q; else pieces.push({ l: v, q });
  };
  for (const row of rowList) { add(w, cols * 2); add(row.h, cols * 2); }
  pieces.sort((a, b) => b.l - a.l);
  return {
    ok: true, cols, rows, w, rowList, xs, pieces, count: cols * rows,
    total: pieces.reduce((s, p) => s + p.l * p.q, 0),
    cut: calcCut({ pieces, stock: d.stock, kerf: store.settings.kerf }),
  };
}

function calcPanels(d) {
  const vertical = d.dir !== 'h';
  const across = vertical ? d.W : d.H;  // поперёк полос
  const along = vertical ? d.H : d.W;   // вдоль полосы
  const pw = d.pw, pl = d.pl, eps = 0.01;
  if (!(across > 0 && along > 0 && pw > 0 && pl > 0)) return null;

  let strips;
  if (across <= pw + eps) strips = [across];
  else if (d.layout === 'edge') {
    const full = Math.floor((across + eps) / pw), rem = across - full * pw;
    strips = Array(full).fill(pw);
    if (rem > eps) strips.push(rem);
  } else {
    // На оси стены либо шов, либо середина панели — берём вариант, где доборы шире
    const half = across / 2;
    const fa = Math.floor((half + eps) / pw), ea = half - fa * pw;
    const side = (across - pw) / 2;
    const fb = Math.floor((side + eps) / pw), eb = side - fb * pw;
    const wide = e => (e < eps ? pw : e);
    if (wide(ea) >= wide(eb)) strips = [...(ea > eps ? [ea] : []), ...Array(fa * 2).fill(pw), ...(ea > eps ? [ea] : [])];
    else strips = [...(eb > eps ? [eb] : []), ...Array(fb * 2 + 1).fill(pw), ...(eb > eps ? [eb] : [])];
  }
  const cuts = strips.filter(s => s < pw - eps);
  const full = strips.length - cuts.length;
  // Доборы: два узких можно выпилить из одной панели
  let cutPanels = 0, left = 0;
  for (const c of [...cuts].sort((a, b) => b - a)) {
    if (c <= left + eps) left = Math.max(0,left-c-store.settings.kerf);
    else { cutPanels++; left = Math.max(0,pw-c-store.settings.kerf); }
  }
  const stripCount = full + cutPanels;
  const joints = along > pl + eps;
  const kerf=Math.max(0,Number(store.settings.kerf)||0);
  const perPanel = joints ? 0 : Math.max(1, Math.floor((pl + kerf + eps) / (along + kerf)));
  const panels = joints ? Math.ceil(stripCount * along / pl - 1e-9) : Math.ceil(stripCount / perPanel);

  const wallArea = d.W * d.H;
  const openArea = (d.openings || []).reduce((s, o) => s + (o.w > 0 && o.h > 0 ? o.w * o.h * (o.q || 1) : 0), 0);
  const net = Math.max(0, wallArea - openArea);
  const panelArea = panels * pw * pl;
  const seams = [];
  strips.reduce((pos, s) => { seams.push(pos + s); return pos + s; }, 0);
  seams.pop();
  return {
    vertical, strips, cuts, full, panels, joints, perPanel, seams,
    wallArea, openArea, net, panelArea,
    wastePct: panelArea ? (panelArea - net) / panelArea * 100 : 0,
    byArea: openArea ? Math.ceil(net * (1 + (d.waste || 0) / 100) / (pw * pl) - 1e-9) : 0,
    glue: d.glue > 0 ? Math.ceil(net / 1e6 / d.glue - 1e-9) : 0,
    cost: panels * (d.price || 0),
    narrow: cuts.length ? Math.min(...cuts) : 0,
  };
}

function calcSlats(d) {
  const { W, a } = d, g = d.g > 0 ? d.g : 0;
  if (!(W > 0 && a > 0)) return null;
  const gapsOf = n => (d.mode === 'both' ? n - 1 : d.mode === 'gaps' ? n + 1 : n);
  const base = Math.round(d.mode === 'both' ? (W + g) / (a + g) : d.mode === 'gaps' ? (W - g) / (a + g) : W / (a + g));
  const minN = d.mode === 'both' ? 2 : 1;
  const variants = [base - 1, base, base + 1].filter(n => n >= minN).map(n => ({ n, gap: (W - n * a) / gapsOf(n) })).filter(v => v.gap >= 0);
  if (!variants.length) return null;
  const pick = variants.find(v => v.n === d.pick) || variants.find(v => v.n === base) || variants[0];
  const first = d.mode === 'gaps' ? pick.gap : 0;
  const xs = Array.from({ length: pick.n }, (_, i) => first + i * (a + pick.gap));
  const total = pick.n * (d.H > 0 ? d.H : 0);
  let planks = 0;
  if (d.H > 0 && d.stock > 0) planks = d.H <= d.stock ? Math.ceil(pick.n / Math.floor((d.stock + store.settings.kerf) / (d.H + store.settings.kerf))) : pick.n * Math.ceil(d.H / d.stock);
  return { variants, n: pick.n, gap: pick.gap, step: a + pick.gap, xs, total, planks };
}

function calcTri(d) {
  const { a, b, c } = d;
  if (!(a > 0 && b > 0 && c > 0)) return null;
  if (c >= a + b || c <= Math.abs(a - b)) return { bad: true };
  const ang = Math.acos(Math.max(-1,Math.min(1,(a * a + b * b - c * c) / (2 * a * b)))) / RAD;
  return { ang, miter: (180 - ang) / 2 };
}

function calcStair(d) {
  if (!(d.rise > 0 && d.run > 0)) return null;
  const t = Math.atan(d.rise / d.run) / RAD;
  return { t, bend: t / 2, acute: 45 + t / 2, obtuse: 45 - t / 2, plumb: t, level: 90 - t };
}

// Угол между стенами → 1…179°. Наружный угол можно ввести и как 270°.
const normAngle = v => {
  let a = v > 0 ? v : 90;
  if (a > 180) a = 360 - a;
  return a;
};
// Карниз плашмя: поворот лимба и наклон головы. spring — наклон карниза от стены.
function compound(angle, spring) {
  const h = angle / 2 * RAD, s = spring * RAD;
  return { miter: Math.atan(Math.sin(s) / Math.tan(h)) / RAD, bevel: Math.asin(Math.cos(s) * Math.cos(h)) / RAD };
}

const DIR = { L: 'влево', R: 'вправо' };
const SIDE = { L: 'слева', R: 'справа' };

// Что выставить на пиле и как положить заготовку.
// dir — куда повёрнут лимб, keep — с какой стороны от диска нужная часть.
function sawPlan(d) {
  const maxM = store.settings.maxMiter || 50;
  const jig = m => (m > maxM + 0.05
    ? `Лимб поворачивается до ${deg(maxM)}, а нужно <b>${deg(m)}</b>. Этот угол превышает заданный предел пилы.`
    : '');

  if (d.what === 'frame') {
    const g = normAngle(d.frame), m = 90 - g / 2;
    const lines = (dir, keep) => [
      `Лимб <b>${DIR[dir]} на ${deg(m)}</b>, голова без наклона`,
      'Молдинг лицом вверх: тыльной стороной на стол, наружной кромкой к упору',
      `Нужная часть — <b>${SIDE[keep]}</b> от диска`,
    ];
    return {
      miter: m, bevel: 0, strip: 30, warn: jig(m),
      sub: `Угол рамки ${deg(g)}. Деталь лежит плашмя.`,
      cards: [
        { title: 'Правый конец детали', dir: 'L', keep: 'L', lines: lines('L', 'L') },
        { title: 'Левый конец детали', dir: 'R', keep: 'R', lines: lines('R', 'R') },
      ],
      notes: [
        'Длина детали — по наружной, длинной кромке. Она равна наружному размеру рамки.',
        'Парные детали режь по упору-ограничителю: будут одинаковые, и рамка сойдётся.',
        'Чтобы не крутить лимб: оставь его влево и для второго конца разверни деталь наружной кромкой к себе, нужная часть окажется справа.',
      ],
    };
  }

  const a = normAngle(d.angle), half = (180 - a) / 2, inner = d.corner !== 'out';
  const cornerName = inner ? 'внутренний' : 'наружный';

  if (d.what === 'plinth' && d.pos === 'flat') {
    const keep = inner ? 'L' : 'R';
    const lines = edge => [
      `Голову наклонить <b>влево на ${deg(half)}</b>, лимб на 0°`,
      `Плинтус плашмя, лицом вверх, <b>${edge} кромкой к упору</b>`,
      `Нужная часть — <b>${SIDE[keep]}</b> от диска`,
    ];
    return {
      miter: 0, bevel: half, strip: 40, warn: '',
      sub: `Угол ${deg(a)}, ${cornerName}. Плинтус лежит плашмя, режем наклоном головы.`,
      cards: [
        { title: 'Левая планка', dir: 'L', keep, lines: lines(inner ? 'верхней' : 'нижней') },
        { title: 'Правая планка', dir: 'L', keep, lines: lines(inner ? 'нижней' : 'верхней') },
      ],
      notes: [
        'Так режут высокий плинтус, который стоя не проходит под диск.',
        inner ? 'Длинная точка — по тылу, лицо короче.' : 'Длинная точка — по лицу, тыл короче.',
        'Расчёт для пилы с наклоном головы влево.',
      ],
    };
  }

  if (d.what === 'plinth') {
    const left = inner ? 'L' : 'R', right = inner ? 'R' : 'L';
    const ext = (d.thick > 0 ? d.thick : 0) * Math.tan(half * RAD);
    const lines = (dir, keep) => [
      `Лимб <b>${DIR[dir]} на ${deg(half)}</b>, голова без наклона`,
      'Плинтус стоит: тылом к упору, низом на стол, лицом к тебе',
      `Нужная часть — <b>${SIDE[keep]}</b> от диска`,
    ];
    return {
      miter: half, bevel: 0, strip: 20, warn: jig(half),
      sub: `Угол ${deg(a)}, ${cornerName}. Плинтус стоит у упора, как на стене.`,
      cards: [
        { title: 'Левая планка', dir: left, keep: 'L', lines: lines(left, 'L') },
        { title: 'Правая планка', dir: right, keep: 'R', lines: lines(right, 'R') },
      ],
      notes: [
        inner
          ? 'Размер стены от угла до угла — это длинная точка. Она сзади, у упора.'
          : `Размер стены до угла — короткая точка, сзади. По лицу планка длиннее${ext ? ` на <b>${mm(Math.round(ext * 10) / 10)} мм</b>` : ''}.`,
        'Сначала пробный рез на двух обрезках, приложи их в углу.',
      ],
    };
  }

  if (d.crown === 'flat') {
    const spring = usesMeasurements(d) ? measuredAngle(d) : d.spring;
    const c = compound(a, spring);
    const card = (title, top, dir, keep) => ({
      title, dir, keep,
      lines: [
        `Лимб <b>${DIR[dir]} на ${deg(c.miter)}</b>`,
        `Голову наклонить <b>влево на ${deg(c.bevel)}</b>`,
        `Карниз плашмя, лицом вверх, <b>${top ? 'верхней (потолочной)' : 'нижней (стенной)'} кромкой к упору</b>`,
        `Нужная часть — <b>${SIDE[keep]}</b> от диска`,
      ],
    });
    return {
      miter: c.miter, bevel: c.bevel, strip: 40, warn: jig(c.miter),
      sub: `Угол ${deg(a)}, ${cornerName}. Карниз лежит плашмя, наклон от стены ${deg(spring)}.`,
      cards: inner
        ? [card('Левая планка', true, 'R', 'L'), card('Правая планка', false, 'L', 'L')]
        : [card('Левая планка', false, 'L', 'R'), card('Правая планка', true, 'R', 'R')],
      notes: [
        'Способ для широкого карниза, который не помещается у упора стоя.',
        'Расчёт для пилы с наклоном головы влево. Сначала пробный рез на обрезках.',
      ],
    };
  }

  const left = inner ? 'R' : 'L', right = inner ? 'L' : 'R';
  const lines = (dir, keep) => [
    `Лимб <b>${DIR[dir]} на ${deg(half)}</b>, голова без наклона`,
    'Потолочную полку положи на стол, стеновую прижми к заднему упору. Лицевая сторона обращена к тебе.',
    `Нужная часть — <b>${SIDE[keep]}</b> от диска`,
  ];
  return {
    miter: half, bevel: 0, strip: 30, warn: jig(half),
    sub: `Угол ${deg(a)}, ${cornerName}. Потолочная кромка на столе, стеновая у упора.`,
    cards: [
      { title: 'Левая планка', dir: left, keep: 'R', lines: lines(left, 'R') },
      { title: 'Правая планка', dir: right, keep: 'L', lines: lines(right, 'L') },
    ],
    notes: [
      'Стол пилы — это потолок, упор — стена. Держи карниз под тем же наклоном, что на стене: прочерти линию на столе или прикрути планку-ограничитель.',
      inner ? 'Длинная точка — нижняя кромка, у стены.' : 'Длинная точка — верхняя кромка, у потолка.',
    ],
  };
}

/* ---------- схемы ---------- */
// Пила сверху: упор, заготовка, диск. Ось поворота — на упоре.
function sawTop({ miter, dir, keep, strip }) {
  const px=160, fy=56, bottom=fy+strip;
  const angle=(dir==='R'?1:-1)*miter;
  const cutX=px+strip*Math.tan(angle*RAD);
  const left=keep==='L'?12:Math.max(12,Math.min(px,cutX)-6);
  const right=keep==='R'?308:Math.min(308,Math.max(px,cutX)+6);
  const scrapEnd=keep==='L'?right:left;
  const calloutX=keep==='L'?287:33;
  const id='saw-'+uid();
  const leftPiece=`${left},${fy} ${px},${fy} ${cutX},${bottom} ${left},${bottom}`;
  const rightPiece=`${px},${fy} ${right},${fy} ${right},${bottom} ${cutX},${bottom}`;
  const ticks=Array.from({length:25},(_,i)=>`<path d="M160 146v${i%3===0?8:4}" transform="rotate(${(i-12)*5} 160 56)" stroke="#464d50"/>`).join('');
  return `<svg class="dg dg-wrap" viewBox="0 0 320 180" role="img" aria-label="Перед резом: лимб ${DIR[dir]} на ${deg(miter)}, оставить ${SIDE[keep]}">
    <defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#eadac2"/><path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="#907456"/></pattern><clipPath id="${id}-board"><rect x="${left}" y="${fy}" width="${right-left}" height="${strip}"/></clipPath></defs>
    <rect x="44" y="34" width="232" height="78" rx="8" fill="#575f64"/>
    <path d="M60 56a100 100 0 0 0 200 0Z" fill="#afb6b9" stroke="#737b80" stroke-width="2"/>${ticks}
    <rect x="12" y="44" width="296" height="12" rx="2" fill="#939ba0"/>
    <text x="12" y="36" class="dg-text">упор</text>
    <g clip-path="url(#${id}-board)"><polygon points="${keep==='L'?rightPiece:leftPiece}" fill="url(#${id})"/><polygon points="${keep==='L'?leftPiece:rightPiece}" fill="#9ad4ff"/></g>
    <rect x="${left}" y="${fy}" width="${right-left}" height="${strip}" fill="none" stroke="#56646d"/>
    <g transform="rotate(${-angle} 160 56)">
      <rect x="153" y="${bottom+3}" width="14" height="${157-bottom}" rx="5" fill="#e1ac30" stroke="#555"/>
      <rect x="154" y="140" width="12" height="25" rx="5" fill="#353c40"/>
      <rect x="152" y="13" width="18" height="40" rx="6" fill="#535c60"/><rect x="155" y="8" width="13" height="24" rx="4" fill="#e1ac30"/>
      <path d="M160 38V130" stroke="#633310" stroke-width="4"/><path d="M160 38V130" stroke="#ff811e" stroke-width="2.5"/>
    </g>
    <text x="${keep==="L"?54:266}" y="${fy+strip/2+3}" fill="#15242c" font-size="10" font-weight="700" text-anchor="middle">Оставить</text>
    <path d="M${scrapEnd} ${fy+strip/2} L${calloutX} ${bottom+10}" fill="none" stroke="var(--text2)"/>
    <text x="${calloutX}" y="${bottom+23}" class="dg-text" text-anchor="middle">Обрезок</text>
  </svg>`;
}

function framesSVG(d, r) {
  const vw = 340, pd = 6, s = (vw - pd * 2) / d.W, vh = d.H * s + pd * 2;
  const X = x => r2(pd + x * s), Y = y => r2(pd + (d.H - y) * s);
  let out = `<rect class="dg-wall" x="${pd}" y="${pd}" width="${r2(d.W * s)}" height="${r2(d.H * s)}"/>`;
  if (d.cornice > 0) out += `<rect class="dg-band" x="${pd}" y="${pd}" width="${r2(d.W * s)}" height="${r2(d.cornice * s)}"/>`;
  if (d.plinth > 0) out += `<rect class="dg-band" x="${pd}" y="${Y(d.plinth)}" width="${r2(d.W * s)}" height="${r2(d.plinth * s)}"/>`;
  for (const row of r.rowList) {
    r.xs.forEach((x, i) => {
      out += `<rect class="dg-frame" x="${X(x)}" y="${Y(row.y + row.h)}" width="${r2(r.w * s)}" height="${r2(row.h * s)}"/>`;
      if (d.mold > 0) out += `<rect class="dg-inner" x="${X(x + d.mold)}" y="${Y(row.y + row.h - d.mold)}" width="${r2((r.w - 2 * d.mold) * s)}" height="${r2((row.h - 2 * d.mold) * s)}"/>`;
      if (i === 0 && r.w * s >= 58 && row.h * s >= 24) {
        out += `<text class="dg-strong" x="${X(x + r.w / 2)}" y="${r2(pd + (d.H - row.y - row.h / 2) * s + 4)}" text-anchor="middle">${mm0(r.w)}×${mm0(row.h)}</text>`;
      }
    });
  }
  return `<svg class="dg" viewBox="0 0 ${vw} ${r2(vh)}" role="img" aria-label="Схема стены с рамками">${out}</svg>`;
}

function panelsSVG(d, r) {
  const vw = 340, pd = 6, s = (vw - pd * 2) / d.W, vh = d.H * s + pd * 2;
  let out = `<rect class="dg-wall" x="${pd}" y="${pd}" width="${r2(d.W * s)}" height="${r2(d.H * s)}"/>`;
  let pos = 0;
  for (const w of r.strips) {
    const cut = w < d.pw - 0.01, cls = cut ? 'dg-keep' : 'dg-line';
    if (r.vertical) {
      out += `<rect class="${cls}" x="${r2(pd + pos * s)}" y="${pd}" width="${r2(w * s)}" height="${r2(d.H * s)}"/>`;
      if (cut && w * s >= 26) out += `<text class="dg-strong" x="${r2(pd + (pos + w / 2) * s)}" y="${r2(pd + d.H * s / 2 + 4)}" text-anchor="middle">${mm0(w)}</text>`;
    } else {
      out += `<rect class="${cls}" x="${pd}" y="${r2(pd + (d.H - pos - w) * s)}" width="${r2(d.W * s)}" height="${r2(w * s)}"/>`;
      if (cut && w * s >= 13) out += `<text class="dg-strong" x="${r2(pd + d.W * s / 2)}" y="${r2(pd + (d.H - pos - w / 2) * s + 4)}" text-anchor="middle">${mm0(w)}</text>`;
    }
    pos += w;
  }
  return `<svg class="dg" viewBox="0 0 ${vw} ${r2(vh)}" role="img" aria-label="Раскладка панелей по стене">${out}</svg>`;
}

function slatsSVG(d, r) {
  const vw = 340, pd = 6, s = (vw - pd * 2) / d.W, h = 64;
  let out = `<rect class="dg-wall" x="${pd}" y="${pd}" width="${r2(d.W * s)}" height="${h}"/>`;
  for (const x of r.xs) out += `<rect class="dg-solid" x="${r2(pd + x * s)}" y="${pd}" width="${r2(Math.max(0.6, d.a * s))}" height="${h}"/>`;
  return `<svg class="dg" viewBox="0 0 ${vw} ${h + pd * 2}" role="img" aria-label="Рейки на стене">${out}</svg>`;
}



/* ---------- состояние и навигация ---------- */
const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');
const state = { tab: store.ui.tab || 'calc', stack: [], notesQ: '', tipsQ: '' };
let toastTimer = 0;

function toast(text) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

function haptic(type) {
  try { tg?.HapticFeedback?.notificationOccurred(type); } catch { /* старый клиент */ }
}
function tick() {
  try { tg?.HapticFeedback?.selectionChanged(); } catch { /* старый клиент */ }
}
function confirmAsk(text, cb) {
  if (inTelegram && tg.showConfirm) {
    try { tg.showConfirm(text, cb); return; } catch { /* старый клиент */ }
  }
  cb(window.confirm(text));
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('Скопировано');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* запрещено */ }
    ta.remove();
    toast(ok ? 'Скопировано' : 'Не получилось скопировать');
  }
  haptic('success');
}

function go(screen) {
  state.stack.push(screen);
  tick();
  render(true, 'push');
}
function back() {
  const top = state.stack.pop();
  if (top?.type === 'note') closeNote(top.id);
  if (top?.type === 'object') closeObject(top.id);
  render(true, 'pop');
}
function setTab(tab) {
  if (state.tab !== tab) tick();
  state.tab = tab;
  state.stack = [];
  store.ui.tab = tab;
  save();
  render(true);
}

function render(scrollTop, anim) {
  const top = state.stack[state.stack.length - 1];
  app.innerHTML = top ? SCREENS[top.type](top) : TABS[state.tab]();
  addFieldHelp(app);
  document.body.classList.toggle('sub', !!top);
  tabbar.hidden = !!top;
  tabbar.innerHTML = renderTabbar();
  if (tgBack) top ? tg.BackButton.show() : tg.BackButton.hide();
  if (scrollTop) window.scrollTo(0, 0);
  if (anim) {
    app.classList.remove('push', 'pop');
    void app.offsetWidth; // перезапуск анимации
    app.classList.add(anim);
  }
}

// Пересчёт без перерисовки формы: фокус и клавиатура остаются на месте
function refreshOut() {
  const top = state.stack[state.stack.length - 1];
  const fn = OUT[top ? top.type : state.tab];
  const el = document.getElementById('out');
  if (fn && el) el.innerHTML = fn();
}

/* ---------- общие куски разметки ---------- */
function navBar(title, right = '') {
  const backBtn = tgBack ? '<span></span>' : `<button class="nav-back" data-action="back">${ICON.back}Назад</button>`;
  return `<div class="navbar">${backBtn}<div class="nav-title">${esc(title)}</div><div class="nav-right">${right}</div></div>`;
}

const emptyState = (title, text) =>
  `<div class="empty"><div class="empty-title">${title}</div><p>${text}</p></div>`;
const emptyCard = (title, text) =>
  `<div class="card empty"><div class="empty-title">${title}</div><p>${text}</p></div>`;
const line = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
const fieldId = path => 'f-' + path.replace(/\./g, '-');

const numRow = (label, path, unit = 'мм') =>
  `<label class="field num"><span class="field-label">${label}</span><span class="field-control"><input id="${fieldId(path)}" data-bind="${path}" inputmode="decimal" autocomplete="off" placeholder="0" value="${inputVal(getPath(path))}"><em>${unit}</em></span></label>`;

const stepRow = (label, path, min = 0, max = 99, step = 1) => {
  const v = getPath(path) || 0;
  const btn = (delta, sign, name) => `<button type="button" data-action="step" data-path="${path}" data-delta="${delta}" data-min="${min}" data-max="${max}" aria-label="${name}">${sign}</button>`;
  return `<div class="field"><span class="field-label">${label}</span><span class="stepper">${btn(-step, '−', 'Меньше')}<b>${String(v).replace('.', ',')}</b>${btn(step, '+', 'Больше')}</span></div>`;
};

const chips = (path, values, label = v => v) =>
  `<div class="chips">${values.map(v => `<button type="button" class="chip-btn ${getPath(path) === v ? 'on' : ''}" data-action="set" data-path="${path}" data-value="${v}">${label(v)}</button>`).join('')}</div>`;

const seg = (path, options) =>
  `<div class="seg">${options.map(([v, l]) => `<button type="button" class="${String(getPath(path)) === String(v) ? 'on' : ''}" data-action="set" data-path="${path}" data-value="${v}">${l}</button>`).join('')}</div>`;

const stockChips = path =>
  `<div class="chips-row">${chips(path, [2000, 2400, 2440, 2500, 2700, 3000], v => nf2.format(v / 1000) + ' м')}</div>`;

// Список размеров с количеством. two — пары «ширина × высота».
function listItems(path, two) {
  const btn = (i, delta, sign, name) => `<button type="button" data-action="step" data-path="${path}.${i}.q" data-delta="${delta}" data-min="1" data-max="99" aria-label="${name}">${sign}</button>`;
  return (getPath(path) || []).map((it, i) => `
    <div class="row len-row">
      <span class="len-idx">${i + 1}</span>
      ${two
        ? `<input data-bind="${path}.${i}.w" inputmode="decimal" value="${inputVal(it.w)}" aria-label="Ширина, мм"><span class="x">×</span><input data-bind="${path}.${i}.h" inputmode="decimal" value="${inputVal(it.h)}" aria-label="Высота, мм">`
        : `<input data-bind="${path}.${i}.l" inputmode="decimal" value="${inputVal(it.l)}" aria-label="Длина, мм">`}
      <span class="qty">${btn(i, -1, '−', 'Меньше')}<b>×${it.q || 1}</b>${btn(i, 1, '+', 'Больше')}</span>
      <button type="button" class="icon-btn" data-action="del-item" data-path="${path}" data-idx="${i}" aria-label="Удалить">${ICON.close}</button>
    </div>`).join('');
}
function lenList(path, { ph = 'Длина, мм', two = false } = {}) {
  return `<div class="list">
    <div class="items" id="items-${path.replace(/\./g, '-')}">${listItems(path, two)}</div>
    <div class="row add-row" data-add-row="${path}" ${two ? 'data-two="1"' : ''}>
      ${two
        ? `<input inputmode="decimal" autocomplete="off" placeholder="Ширина, мм" data-add="w"><span class="x">×</span><input inputmode="decimal" autocomplete="off" placeholder="Высота, мм" data-add="h">`
        : `<input inputmode="decimal" autocomplete="off" placeholder="${ph}" data-add="l">`}
      <button type="button" class="add-btn" data-action="add-item" data-path="${path}" aria-label="Добавить">${ICON.plus}</button>
    </div>
  </div>`;
}

const demoNote = type => (store.drafts[type].demo
  ? `<div class="demo-note"><span>Это пример. Первый же твой размер его заменит.</span><button type="button" data-action="clear-demo" data-calc="${type}">Очистить</button></div>`
  : '');

const objName = id => store.objects.find(o => o.id === id)?.name || 'Без объекта';
const savedOf = type => store.saved.find(s => s.id === store.drafts[type]._saved);

function savedBanner(type) {
  const s = savedOf(type);
  if (!s) return '';
  return `<div class="banner"><div><b>${esc(s.title)}</b><small>${esc(objName(s.objectId))} · сохранён ${fmtAgo(s.updatedAt)}</small></div></div>`;
}

function calcActions(type, toCut) {
  const saved = !!savedOf(type);
  return `
    ${toCut ? `<button class="btn tinted" data-action="to-cut" data-calc="${type}">Раскроить на планки</button>` : ''}
    <button class="btn primary" data-action="${saved ? 'update-saved' : 'save-calc'}" data-calc="${type}">${saved ? 'Обновить сохранённый расчёт' : (orderId?'Сохранить в комнату':'Сохранить в объект')}</button>
    ${saved ? `<button class="btn plain" data-action="save-calc" data-calc="${type}">Сохранить как новый</button>` : ''}
    <div class="btn-pair">
      <button class="btn plain" data-action="copy-calc" data-calc="${type}">Скопировать</button>
      <button class="btn plain danger" data-action="reset-calc" data-calc="${type}">Сбросить</button>
    </div>`;
}

const savedRow = s => `
  <div class="row">
    <button class="row-main row-btn" data-action="open-saved" data-id="${s.id}">
      <div class="row-title">${esc(s.title)}</div>
      <div class="row-sub"><span class="tag">${CALCS[s.type]?.name || ''}</span>${esc(s.type==="saw"?savedSawTerms(s.summary):s.summary)}</div>
    </button>
    <button class="icon-btn" data-action="del-saved" data-id="${s.id}" aria-label="Удалить расчёт">${ICON.trash}</button>
  </div>`;

/* ---------- калькуляторы: экраны ---------- */
const CALCS = {
  run: { name: 'Метраж', sub: 'Плинтус, молдинг, карниз: метры, планки, клей, деньги' },
  cut: { name: 'Раскрой', sub: 'Что из какой планки резать' },
  frames: { name: 'Рамки', sub: 'Молдинги на стене: размеры и разметка' },
  panels: { name: 'Панели', sub: 'Количество, раскладка, доборы' },
  slats: { name: 'Рейки', sub: 'Ровный шаг и разметка от угла' },
};

function renderHome() {
  const recent = [...store.saved].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3);
  return `
    <header class="hero row">
      <h1 class="large-title">Расчёты</h1>
      <button class="round-btn" data-go="settings" aria-label="Настройки">${ICON.gear}</button>
    </header>
    <div class="calc-grid">
      <button class="calc-card tap" data-tab="saw">${ICON.saw}<div><b>Пила</b><span>Запил для этой комнаты</span></div></button>
      ${Object.entries(CALCS).map(([key, c], i) => `
        <button class="calc-card tap ${i === 0 ? 'wide' : ''}" data-go="${key}">
          ${ICON[key]}<div><b>${c.name}</b><span>${c.sub}</span></div>
        </button>`).join('')}
    </div>
    ${recent.length ? `<h2 class="section-title">Последние расчёты</h2><div class="list">${recent.map(savedRow).join('')}</div>` : ''}`;
}

/* --- метраж --- */
function renderRun() {
  const d = store.drafts.run;
  return `
    ${navBar('Метраж')}
    ${savedBanner('run')}
    ${seg('run.kind', Object.entries(RUN_KINDS))}
    ${demoNote('run')}
    <h2 class="section-title">Стены и отрезки, мм</h2>
    ${lenList('run.walls')}
    <div class="list">
      <div class="row add-row two">
        <span class="row-label">Комната</span>
        <input id="room-l" inputmode="decimal" autocomplete="off" placeholder="Длина" aria-label="Длина комнаты, мм"><span class="x">×</span>
        <input id="room-w" inputmode="decimal" autocomplete="off" placeholder="Ширина" aria-label="Ширина комнаты, мм">
        <button type="button" class="add-btn" data-action="add-room" aria-label="Добавить четыре стены">${ICON.plus}</button>
      </div>
    </div>
    ${d.kind !== 'cornice' ? `<h2 class="section-title">Вычесть проёмы, мм</h2>${lenList('run.openings', { ph: 'Ширина проёма, мм' })}` : ''}
    <h2 class="section-title">Материал</h2>
    <div class="list">
      ${numRow('Длина планки', 'run.stock')}
      ${stockChips('run.stock')}
      ${numRow('Запас', 'run.waste', '%')}
      ${stepRow('Внутренние углы', 'run.inner')}
      ${stepRow('Наружные углы', 'run.outer')}
    </div>
    <div id="out">${outRun()}</div>
    <details class="more" ${d.price ? 'open' : ''}>
      <summary>Цены и расход клея</summary>
      <div class="list">
        ${numRow('Цена планки', 'run.price', '₽')}
        ${numRow('Одной тубы клея хватает на', 'run.glue', 'м')}
      </div>
    </details>
    ${calcActions('run', true)}`;
}

function outRun() {
  const d = store.drafts.run, r = calcRun(d);
  if (!r.net) return emptyCard('Добавь стены', 'Посчитаю метраж, сколько планок купить и сколько уйдёт клея.');
  return `
    <div class="card result">
      <div class="eyebrow">${RUN_KINDS[d.kind]}, чистый метраж</div>
      <div class="big">${meters(r.net)}<small>м</small></div>
      <div class="lines">
        ${r.open ? line('Стены', `${meters(r.walls)} м`) + line('Проёмы', `− ${meters(r.open)} м`) : ''}
        ${line(`С запасом ${nf1.format(d.waste || 0)}%`, `${meters(r.withWaste)} м`)}
        ${d.stock > 0 ? line('Купить', `${r.planks} шт по ${meters(d.stock)} м`) + line('Останется', `${meters(r.spare)} м`) : ''}
        ${r.glue ? line('Клей', `≈ ${r.glue} ${plural(r.glue, 'туба', 'тубы', 'туб')}`) : ''}
        ${r.material ? line('Материал', money(r.material)) : ''}
      </div>
    </div>`;
}

/* --- раскрой --- */
function renderCut() {
  return `
    ${navBar('Раскрой')}
    ${savedBanner('cut')}
    ${demoNote('cut')}
    <h2 class="section-title">Детали, мм</h2>
    ${lenList('cut.pieces', { ph: 'Длина детали, мм' })}
    <p class="foot-note">Размер — по длинной точке запила. Деталь длиннее планки разобью на части со стыком.</p>
    <h2 class="section-title">Планка</h2>
    <div class="list">
      ${numRow('Длина планки', 'cut.stock')}
      ${stockChips('cut.stock')}
      ${numRow('Пропил диска', 'cut.kerf')}
    </div>
    <div id="out">${outCut()}</div>
    ${calcActions('cut')}`;
}

function plankBar(g, i, groups) {
  const from = groups.slice(0, i).reduce((s, x) => s + x.count, 0) + 1;
  const name = g.count > 1 ? `Планки ${from}–${from + g.count - 1}` : `Планка ${from}`;
  return `<div class="plank">
    <div class="plank-head"><span><b>${name}</b>${g.count > 1 ? ` · ${g.count} шт одинаково` : ''}</span><span>${g.left >= 1 ? `остаток ${mm0(g.left)}` : 'без остатка'}</span></div>
    <div class="plank-bar">${g.items.map(p => `<i class="${p.joint ? 'joint' : ''}" style="flex:${r2(p.l)} 1 0">${mm0(p.l)}</i>`).join('')}${g.left >= 1 ? `<u style="flex:${r2(g.left)} 1 0"></u>` : ''}</div>
  </div>`;
}

function outCut() {
  const d = store.drafts.cut, r = calcCut(d);
  if (!r.parts.length) return emptyCard('Добавь детали', 'Покажу, что из какой планки резать и сколько планок купить.');
  if (!(d.stock > 0)) return emptyCard('Укажи длину планки', 'Без неё раскрой не посчитать.');
  return `
    <div class="card result">
      <div class="eyebrow">Нужно планок</div>
      <div class="big">${r.planks}<small>шт по ${meters(d.stock)} м</small></div>
      <div class="lines">
        ${line('Деталей', `${r.parts.length} шт · ${meters(r.used)} м`)}
        ${line('В обрезки', `${meters(r.waste)} м · ${nf0.format(r.wastePct)}%`)}
        ${r.offcuts.length ? line('Остатки в дело', r.offcuts.map(mm0).join(', ') + ' мм') : ''}
        ${r.joints ? line('Частей со стыком', `${r.joints} шт`) : ''}
      </div>
    </div>
    <div class="card">
      <div class="card-head">Схема резки, мм</div>
      ${r.groups.map(plankBar).join('')}
      ${r.joints ? '<div class="card-foot">Оранжевые — части длинной детали, они стыкуются на ус. На каждый стык добавь толщину планки.</div>' : ''}
    </div>`;
}

/* --- рамки --- */
function renderFrames() {
  const d = store.drafts.frames;
  return `
    ${navBar('Рамки из молдингов')}
    ${savedBanner('frames')}
    <h2 class="section-title">Стена, мм</h2>
    <div class="list">
      ${numRow('Ширина стены', 'frames.W')}
      ${numRow('Высота стены', 'frames.H')}
      ${numRow('Высота плинтуса', 'frames.plinth')}
      ${numRow('Высота карниза', 'frames.cornice')}
    </div>
    <h2 class="section-title section-head"><span>Отступы, мм</span><button type="button" data-action="equal-gaps">Сделать одинаковыми</button></h2>
    <div class="list">
      ${numRow('Между рамками', 'frames.gap')}
      ${numRow('От углов', 'frames.side')}
      ${numRow('От карниза или потолка', 'frames.top')}
      ${numRow('От плинтуса', 'frames.bottom')}
    </div>
    <h2 class="section-title">Рамки</h2>
    <div class="list">
      ${stepRow('Рамок в ряду', 'frames.n', 1, 20)}
      ${stepRow('Ярусов', 'frames.rows', 1, 2)}
      ${d.rows === 2 ? numRow('Высота нижних рамок', 'frames.lowH') : ''}
      ${numRow('Ширина молдинга', 'frames.mold')}
      ${numRow('Длина планки', 'frames.stock')}
    </div>
    <p class="foot-note">Простенки у окон и дверей считай как отдельные стены.</p>
    <div id="out">${outFrames()}</div>
    ${calcActions('frames', true)}`;
}

function outFrames() {
  const d = store.drafts.frames, r = calcFrames(d);
  if (!r.ok) return `<div class="card empty"><div class="empty-title">Не помещается</div><p>${r.why[0].toUpperCase() + r.why.slice(1)}.</p></div>`;
  const main = r.rowList[r.rowList.length - 1];
  return `
    <div class="card result">
      <div class="eyebrow">${r.rows === 2 ? 'Верхняя рамка' : 'Рамка'}, мм</div>
      <div class="big">${mm0(r.w)} × ${mm0(main.h)}</div>
      <div class="lines">
        ${r.rows === 2 ? line('Нижняя рамка', `${mm0(r.w)} × ${mm0(r.rowList[0].h)} мм`) : ''}
        ${line('Рамок', `${r.count} шт`)}
        ${line('Молдинга', `${meters(r.total)} м`)}
        ${d.stock > 0 ? line('Купить по раскрою', `${r.cut.planks} шт по ${meters(d.stock)} м`) : ''}
      </div>
    </div>
    <div class="card"><div class="card-head">Схема стены</div>${framesSVG(d, r)}</div>
    <div class="card">
      <div class="card-head">Разметка, мм</div>
      <div class="caption">От левого угла: левый и правый край каждой рамки</div>
      <div class="marks wide-marks">${r.xs.map((x, i) => `<span><small>${i + 1}</small>${mm0(x)}–${mm0(x + r.w)}</span>`).join('')}</div>
      <div class="caption">От пола: низ и верх</div>
      <div class="mark-list">${r.rowList.map(row => `<div><span>${row.name}</span><b>${mm0(row.y)} – ${mm0(row.y + row.h)}</b></div>`).join('')}</div>
    </div>
    <div class="card">
      <div class="card-head">Нарезка</div>
      <div class="mark-list">${r.pieces.map(p => `<div><span>${p.q} шт</span><b>${mm(p.l)} мм</b></div>`).join('')}</div>
      <div class="card-foot">Оба конца под 45°, размер по длинной (наружной) кромке. Как ставить пилу — вкладка «Пила» → «Молдинг».</div>
    </div>`;
}

/* --- панели --- */
function renderPanels() {
  const d = store.drafts.panels;
  return `
    ${navBar('Стеновые панели')}
    ${savedBanner('panels')}
    <h2 class="section-title">Стена, мм</h2>
    <div class="list">
      ${numRow('Ширина стены', 'panels.W')}
      ${numRow('Высота стены', 'panels.H')}
    </div>
    <h2 class="section-title">Панель, мм</h2>
    <div class="list">
      ${numRow('Рабочая ширина', 'panels.pw')}
      <div class="chips-row">${chips('panels.pw', [120, 160, 250, 300, 600, 1220])}</div>
      ${numRow('Длина', 'panels.pl')}
      <div class="chips-row">${chips('panels.pl', [2400, 2600, 2700, 2800, 3000])}</div>
    </div>
    <h2 class="section-title">Как кладём</h2>
    ${seg('panels.dir', [['v', 'Вертикально'], ['h', 'Горизонтально']])}
    ${seg('panels.layout', [['sym', 'От центра, доборы равные'], ['edge', 'От угла целой панелью']])}
    <h2 class="section-title">Проёмы: ширина × высота, мм</h2>
    ${lenList('panels.openings', { two: true })}
    <div id="out">${outPanels()}</div>
    <details class="more" ${d.price ? 'open' : ''}>
      <summary>Цена, запас и расход клея</summary>
      <div class="list">
        ${numRow('Цена панели', 'panels.price', '₽')}
        ${numRow('Запас при счёте по площади', 'panels.waste', '%')}
        ${numRow('Одной тубы клея хватает на', 'panels.glue', 'м²')}
      </div>
    </details>
    ${calcActions('panels')}`;
}

function outPanels() {
  const d = store.drafts.panels, r = calcPanels(d);
  if (!r) return emptyCard('Заполни размеры', 'Нужны ширина и высота стены и размер панели.');
  const edge = r.cuts.length
    ? (r.cuts.length === 2 && Math.abs(r.cuts[0] - r.cuts[1]) < 0.05 ? `2 × ${mm(r.cuts[0])} мм` : r.cuts.map(mm).join(' и ') + ' мм')
    : 'нет, только целые';
  const along = r.vertical ? 'по высоте' : 'по длине стены';
  return `
    <div class="card result">
      <div class="eyebrow">Панелей ${mm0(d.pw)} × ${mm0(d.pl)}</div>
      <div class="big">${r.panels}<small>шт</small></div>
      <div class="lines">
        ${line(r.vertical ? 'Полос по ширине' : 'Рядов по высоте', `${r.strips.length} (${r.full} ${plural(r.full, 'целая', 'целые', 'целых')})`)}
        ${line('Доборы', edge)}
        ${r.joints ? line('Стык ' + along, 'будет: панель короче') : r.perPanel > 1 ? line('Из одной панели', `${r.perPanel} ${plural(r.perPanel, 'полоса', 'полосы', 'полос')}`) : ''}
        ${line('Площадь стены', `${nf2.format(r.net / 1e6)} м²`)}
        ${r.byArea ? line(`По площади без проёмов, запас ${nf1.format(d.waste || 0)}%`, `${r.byArea} шт`) : ''}
        ${line('В обрезки', `${nf0.format(Math.max(0, r.wastePct))}%`)}
        ${r.glue ? line('Клей', `≈ ${r.glue} ${plural(r.glue, 'туба', 'тубы', 'туб')}`) : ''}
        ${r.cost ? line('Материал', money(r.cost)) : ''}
      </div>
    </div>
    ${r.narrow && r.narrow < Math.min(50, d.pw / 3) ? `<div class="warn-box">Добор всего <b>${mm(r.narrow)} мм</b> — такую полоску тяжело отрезать и закрепить. Поменяй раскладку или подрежь панели с обоих краёв.</div>` : ''}
    <div class="card"><div class="card-head">Раскладка</div>${panelsSVG(d, r)}
      <div class="card-foot">Синим выделены доборы.${r.openArea ? ' Проёмы на схеме не показаны: количество «по раскладке» считает стену целиком.' : ''}</div>
    </div>
    ${r.seams.length ? `<div class="card">
      <div class="card-head">Швы, мм ${r.vertical ? 'от левого угла' : 'от пола'}</div>
      <div class="marks">${r.seams.map((x, i) => `<span><small>${i + 1}</small>${mm(Math.round(x * 10) / 10)}</span>`).join('')}</div>
    </div>` : ''}`;
}

/* --- рейки --- */
function renderSlats() {
  return `
    ${navBar('Рейки')}
    ${savedBanner('slats')}
    <h2 class="section-title">Стена и рейка, мм</h2>
    <div class="list">
      ${numRow('Ширина стены', 'slats.W')}
      ${numRow('Высота стены', 'slats.H')}
      ${numRow('Ширина рейки', 'slats.a')}
      ${numRow('Зазор, примерно', 'slats.g')}
      ${numRow('Длина рейки в продаже', 'slats.stock')}
    </div>
    <h2 class="section-title">Что по краям стены</h2>
    ${seg('slats.mode', [['both', 'Рейки'], ['gaps', 'Зазоры'], ['mix', 'Рейка и зазор']])}
    <div id="out">${outSlats()}</div>
    ${calcActions('slats')}`;
}

function outSlats() {
  const d = store.drafts.slats, r = calcSlats(d);
  if (!r) return emptyCard('Заполни размеры', 'Нужны ширина стены и ширина рейки.');
  const shown = r.xs.slice(0, 120);
  return `
    <h2 class="section-title">Варианты</h2>
    <div class="list">
      ${r.variants.map(v => `
        <button type="button" class="row pick ${v.n === r.n ? 'on' : ''}" data-action="set" data-path="slats.pick" data-value="${v.n}">
          <div class="row-main"><div class="row-title">${v.n} ${plural(v.n, 'рейка', 'рейки', 'реек')}</div></div>
          <div class="row-value">зазор <b>${mm(Math.round(v.gap * 10) / 10)}</b> мм</div>${ICON.check}
        </button>`).join('')}
    </div>
    <div class="card result">
      <div class="eyebrow">Зазор между рейками</div>
      <div class="big">${mm(Math.round(r.gap * 100) / 100)}<small>мм</small></div>
      <div class="lines">
        ${line('Реек', `${r.n} шт`)}
        ${line('Шаг (рейка + зазор)', `${mm(Math.round(r.step * 100) / 100)} мм`)}
        ${line('Шаблон-проставка', `${mm(Math.round(r.gap * 10) / 10)} мм`)}
        ${r.total ? line('Погонаж', `${meters(r.total)} м`) : ''}
        ${r.planks ? line('Купить', `${r.planks} шт по ${meters(d.stock)} м`) : ''}
      </div>
    </div>
    <div class="card"><div class="card-head">Вид стены</div>${slatsSVG(d, r)}</div>
    <div class="card">
      <div class="card-head">Разметка от левого угла, мм</div>
      <div class="caption">Левый край каждой рейки. Ставь по этим меткам, а не шагом от соседней: погрешность не накопится.</div>
      <div class="marks top-gap">${shown.map((x, i) => `<span><small>${i + 1}</small>${mm(Math.round(x * 10) / 10)}</span>`).join('')}</div>
      ${r.xs.length > shown.length ? `<div class="card-foot">Показаны первые ${shown.length} из ${r.xs.length}. Дальше — тем же шагом.</div>` : ''}
    </div>`;
}

/* ---------- вкладка «Пила» ---------- */
const sawHistoryKey = 'saw.history.v1';
function loadSawHistory() {
  return readJSON(sawHistoryKey) || { entries: [], pinned: null };
}
function sawEntryButton(entry) {
  return `<button type="button" class="row" data-recall-cut="${esc(entry.id)}"><div class="row-main"><div class="row-title">${esc(entry.name)}</div><div class="row-sub">${esc(savedSawTerms(entry.description))}</div></div>${ICON.chevron}</button>`;
}
function pinnedSaw() {
  const history = loadSawHistory();
  const entry = history.entries.find(item => item.id === history.pinned);
  if (!entry) return '';
  return `<div class="card"><div class="eyebrow">Рабочий угол</div>${sawEntryButton(entry)}<button class="btn plain" type="button" data-cut-command="release">Закончить работу с углом</button></div>`;
}
function sawHistoryPanel() {
  const history = loadSawHistory();
  return `<div class="card"><label class="field wide"><span>Название</span><input id="cut-name" maxlength="80" placeholder="Например, гостиная у окна"></label>
    <button class="btn primary" type="button" data-cut-command="save">Сохранить в историю</button>
    <button class="btn tinted" type="button" data-cut-command="pin">Закрепить на время работы</button>
    <details><summary>История запилов · ${history.entries.length}</summary>${history.entries.map(sawEntryButton).join('') || '<p>Здесь появятся сохранённые углы.</p>'}</details></div>`;
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-cut-command],[data-recall-cut]');
  if (!button) return;
  const history = loadSawHistory();
  if (button.dataset.recallCut) {
    const entry = history.entries.find(item => item.id === button.dataset.recallCut);
    if (!entry) return;
    store.drafts.saw = clone(entry.input);
    flush();
    render(false);
    document.getElementById('out')?.scrollIntoView();
    return;
  }
  const action = button.dataset.cutCommand;
  if(action!=='release' && missingProfile(store.drafts.saw))return toast('Сначала введи размеры профиля');
  if (action === 'release') history.pinned = null;
  else {
    const input = clone(store.drafts.saw);
    const plan = sawPlan(input);
    const name = document.getElementById('cut-name').value.trim() || ({crown:'Карниз',plinth:'Плинтус',frame:'Молдинг'}[input.what]+' · '+deg(input.what==='frame'?input.frame:input.angle));
    const previous = history.entries.find(item => item.name === name && JSON.stringify(item.input) === JSON.stringify(input));
    const entry = previous || {id:uid(), input, name, description:plan.sub+' Лимб '+deg(plan.miter)+' · голова '+deg(plan.bevel)};
    history.entries = [entry,...history.entries.filter(item=>item.id!==entry.id)];
    if (action === 'pin') history.pinned = entry.id;
  }
  writeJSON(sawHistoryKey,history);
  render(false);
  toast(action==='release'?'Угол снят с закрепления':action==='pin'?'Рабочий угол закреплён':'Запил сохранён');
});

function measuredAngle(d) {
  return d.drop > 0 && d.proj > 0 ? Math.atan2(d.proj,d.drop)/RAD : null;
}
function usesMeasurements(d) {
  return d.springMode !== 'manual' && (d.springMode === 'measure' || d.drop > 0 && d.proj > 0);
}
function missingProfile(d) {
  const wall=d.what==="frame"?d.frame:d.angle;
  if(!(wall>0 && wall<360) || wall===180)return true;
  return d.what === 'crown' && d.crown === 'flat' && (usesMeasurements(d) ? measuredAngle(d) === null : !(d.spring > 0 && d.spring < 90));
}
function profileFields(d) {
  const angle=usesMeasurements(d)?measuredAngle(d):d.spring;
  return `<h2 class="section-title">Замер карниза</h2>
  <div class="measure-card"><div class="measure-pair">${numRow('Высота по стене','saw.drop')}${numRow('Вылет по потолку','saw.proj')}</div>
  <label class="measure-total"><span>Угол посадки от стены</span><span><input id="profile-angle" data-bind="saw.spring" inputmode="decimal" placeholder="Ввести" value="${angle==null?'':inputVal(Math.round(angle*10)/10)}"> °</span></label></div>`;
}

function renderSaw() {
  const d = store.drafts.saw;
  const caption = {
    plinth: 'Плинтус и всё, что стоит на стене и обходит углы комнаты: молдинг-пояс, бордюр.',
    frame: 'Молдинг в плоскости стены: рамки, наличники. Положи деталь на стол лицом вверх.',
    crown: 'Потолочный карниз, который стоит под наклоном между стеной и потолком.',
  }[d.what];
  let inputs;
  if (d.what === 'frame') {
    inputs = `
      <div class="list">
        ${numRow('Угол рамки', 'saw.frame', '°')}
        <div class="chips-row">${chips('saw.frame', [90, 108, 120, 135], v => v + '°')}</div>
      </div>
      <p class="foot-note">Прямоугольная рамка — 90°, шестиугольник — 120°, восьмиугольник — 135°. Рамку вдоль лестницы считай в «Лестница и наклон».</p>`;
  } else {
    inputs = `
      ${seg('saw.corner', [['in', 'Внутренний угол'], ['out', 'Наружный угол']])}
      <div class="list">
        ${numRow('Угол между стенами', 'saw.angle', '°')}
        <div class="chips-row">${chips('saw.angle', [88, 89, 90, 91, 92, 135], v => v + '°')}</div>
        ${stepRow('Точнее, по 0,5°', 'saw.angle', 1, 359, 0.5)}
        ${d.what === 'plinth' && d.corner === 'out' && d.pos !== 'flat' ? numRow('Толщина плинтуса', 'saw.thick') : ''}
      </div>
      ${d.corner === 'out' ? '<p class="foot-note">Наружный угол мерь по самому углу: ровный — 90°.</p>' : ''}
      ${d.what === 'plinth'
        ? `<h2 class="section-title">Как лежит на пиле</h2>${seg('saw.pos', [['stand', 'Стоя · лицом к себе'], ['flat', 'Лёжа · лицом вверх']])}`
        : `<h2 class="section-title">Как лежит на пиле</h2>${seg('saw.crown', [['nest', 'Под углом к упору'], ['flat', 'Лёжа · лицом вверх']])}
          <p class="foot-note">${d.crown === 'flat' ? 'Лицевая сторона — та, которую видно после монтажа. Положи карниз этой стороной вверх. Какую кромку прижать к упору, смотри ниже для каждой детали.' : 'Потолочная кромка на столе, стеновая у заднего упора. Лицевая сторона смотрит к тебе.'}</p>
          ${d.crown === 'flat' ? profileFields(d) : ''}`}`;
  }
  return `
    <header class="hero"><h1 class="large-title">Пила</h1></header>
    ${pinnedSaw()}
    ${seg('saw.what', [['plinth', 'Плинтус'], ['frame', 'Молдинг'], ['crown', 'Карниз']])}
    <p class="foot-note cap">${caption}</p>
    ${inputs}
    <div id="out">${outSaw()}</div>${sawHistoryPanel()}<details class="sheet"><summary>Лист запилов по комнате</summary><label>Комната <input id="roomLabel" placeholder="Гостиная"></label><button type="button" class="btn tinted" id="keepCorner">Добавить текущий угол</button><div id="cornerList"></div><button class="btn plain" type="button" onclick="window.print()">Печать / PDF</button></details>
    <h2 class="section-title">Ещё</h2>
    <div class="list">
      ${toolRow('tri', 'angle', 'Угол без угломера', 'Три замера рулеткой')}
      ${toolRow('stair', 'stair', 'Лестница и наклон', 'Запилы по подъёму и проступи')}
      ${toolRow('sawtable', 'table', 'Шпаргалка углов', 'Таблица для плинтуса и карниза')}
    </div>`;
}

const toolRow = (type, icon, title, sub) => `
  <button class="row" data-go="${type}">
    <span class="row-icon">${ICON[icon]}</span>
    <div class="row-main"><div class="row-title">${title}</div><div class="row-sub">${sub}</div></div>${ICON.chevron}
  </button>`;

function wallLocation(d,left){
  const frame=d.what==='frame', seam=d.corner==='out'?17:47, edge=64-seam;
  const half=(start,end,height,active)=>`<path d="M${start} ${edge} L150 ${seam} v${height} L${start} ${edge+height} Z" fill="${active?'#51acff':'#bcc1c8'}" stroke="#424851"/>
    ${[4,height-5].map(offset=>`<path d="M${end} ${edge+offset} L150 ${seam+offset}" fill="none" stroke="#454b56"/>`).join('')}`;
  const shape=frame?`<rect x="57" y="18" width="186" height="66" fill="none" stroke="#bfc4cb" stroke-width="8"/><path d="M53 18H247" stroke="#51acff" stroke-width="8"/>`:half(9,9,38,left)+half(291,291,38,!left);
  const title=frame?(left?'Левый':'Правый')+' конец молдинга':(left?'Левая':'Правая')+' планка · '+(d.corner==='out'?'наружный':'внутренний')+' угол';
  return `<button type="button" class="location-zoom" data-location-title="${title}" aria-label="Увеличить: ${title}"><span>После монтажа <span aria-hidden="true">⤢</span></span>
    <svg viewBox="0 0 300 102" role="img" aria-label="${title}. Синим выделена деталь, точкой — стык.">${shape}<circle cx="${frame?(left?57:243):150}" cy="${frame?18:seam}" r="4.5" fill="#ff941d"/></svg></button>`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('.location-zoom');
  if(!button)return;
  const dialog=document.createElement('dialog');
  dialog.className='location-dialog';dialog.setAttribute('aria-label',button.dataset.locationTitle);
  const title=document.createElement('strong');title.textContent=button.dataset.locationTitle;
  const close=document.createElement('button');close.type='button';close.className='btn tinted';close.textContent='Закрыть';close.onclick=()=>dialog.close();
  dialog.append(title,button.querySelector('svg').cloneNode(true),close);
  document.body.append(dialog);dialog.onclose=()=>{dialog.remove();button.focus()};dialog.onclick=e=>{if(e.target===dialog)dialog.close()};dialog.showModal();
});



function outSaw() {
  if(missingProfile(store.drafts.saw))return emptyCard('Проверь замеры','Укажи угол стыка. Для карниза плашмя нужны также два размера или угол посадки от 0 до 90° без крайних значений.');
  const p = sawPlan(store.drafts.saw);
  return `
    <div class="card result">
      <div class="saw-result-heading">Настройки пилы <button class="info-dot" type="button" data-movements aria-label="Как двигаются лимб и голова">i</button></div>
      <div class="cols">
        <div><div class="eyebrow">Лимб, поворот</div><div class="big">${deg(p.miter)}</div></div>
        <div><div class="eyebrow">Голова, наклон</div><div class="big">${deg(p.bevel)}</div></div>
      </div>
      <div class="card-foot">${p.sub}</div>
    </div>
    ${p.warn ? `<div class="warn-box">${p.warn}</div>` : ''}
<div class="card notes"><ul class="steps">${p.notes.map(n => `<li>${n}</li>`).join('')}</ul></div>
    ${p.cards.map(c => `
      <div class="card">
        <h3 class="cut-title">${c.title}</h3>
        ${wallLocation(store.drafts.saw,c.title.startsWith("Лев"))}
        ${sawTop({ miter: p.miter, dir: c.dir, keep: c.keep, strip: p.strip })}
        <ul class="steps">${c.lines.map(l => `<li>${l}</li>`).join('')}</ul>
      </div>`).join('')}
    `;
}

function triGuide(selectedTitle) {
  const steps = [
    ['От угла до метки ①', 'Зацепи рулетку в углу. Отмерь по первой стене 1000 мм и поставь метку.', 'M24 72 H90'],
    ['От угла до метки ②', 'Начни из того же угла. Отмерь по соседней стене ещё 1000 мм и поставь вторую метку на той же высоте.', 'M24 72 V16'],
    ['От метки ① до метки ②', 'Переставь начало рулетки на первую метку и протяни ленту прямо ко второй. Введи, сколько получилось.', 'M90 72 L24 16']
  ];
  return steps.map(([title,text,path],index)=>selectedTitle && selectedTitle!==title ? "" : `<div class="wall-step"><svg viewBox="0 0 116 96" aria-hidden="true">
    <path d="M24 5 V72 H110" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="5"/>
    <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="4"/>
    <circle cx="24" cy="72" r="4" fill="currentColor"/><text x="4" y="91">угол</text>
    <circle cx="90" cy="72" r="9" fill="var(--accent)"/><text x="90" y="76" class="mark-number">1</text>
    ${index>0?'<circle cx="24" cy="16" r="9" fill="var(--accent)"/><text x="24" y="20" class="mark-number">2</text>':''}
    </svg><div><b>${title}</b><p>${text}</p></div></div>`).join('');
}
function renderTri() {
  return `${navBar('Угол без угломера')}
    <div class="card wall-guide"><div class="card-head">Три замера рулеткой · вид сверху</div>${triGuide()}
    <p class="foot-note">Метр — для примера. Если стена короче, возьми удобное расстояние и введи свой замер. Длины по двум стенам могут различаться.</p>
    <details><summary>Как измерить наружный угол?</summary><p>Продли обе стены ровными рейками за выступающий угол. От точки пересечения отмерь по рейкам два расстояния, затем замерь прямую между метками.</p></details></div>
    <div class="list">
      ${numRow('От угла до метки ①','tri.a')}
      ${numRow('От угла до метки ②','tri.b')}
      ${numRow('От метки ① до метки ②','tri.c')}
    </div><div id="out">${outTri()}</div>`;
}


function outTri() {
  const r = calcTri(store.drafts.tri);
  if (!r) return emptyCard('Впиши три размера', 'Угол и настройка пилы посчитаются сразу.');
  if (r.bad) return emptyCard('Такого треугольника не бывает', 'Проверь замеры: c должно быть меньше a + b и больше их разницы.');
  return `
    <div class="card result">
      <div class="cols">
        <div><div class="eyebrow">Угол стен</div><div class="big">${deg(r.ang)}</div></div>
        <div><div class="eyebrow">Лимб, поворот</div><div class="big">${deg(r.miter)}</div></div>
      </div>
      <div class="card-foot">Ошибка в 1 мм на замере c при метках по метру даёт около 0,06°.</div>
    </div>
    <button class="btn primary" data-action="use-angle" data-value="${Math.round(r.ang * 10) / 10}">Подставить в расчёт пилы</button>`;
}

const stairStyles = {
  slope: ['Плинтус по наклону','Две планки встречаются там, где площадка переходит в наклон. На обеих деталях угол запила одинаковый.'],
  steps: ['Плинтус по ступеням','Отдельные планки повторяют проступи и подступёнки. Показан стык на ус для ступени с прямым углом.'],
  frame: ['Рамка из молдинга','Стойки идут вертикально, верх и низ рамки — параллельно маршу. У рамки два острых и два тупых угла.'],
  end: ['Торец у примыкания','Одна наклонная планка заканчивается у вертикальной стены или на горизонтальной площадке. Выбери линию торца.']
};
function stairSketch(d){
  const style=d.style||'slope',down=d.direction==='down';
  const geometry=calcStair(d);
  const tilt=geometry?geometry.t:30;
  const h=style==='steps'?45:Math.min(62,95*Math.tan(tilt*RAD));
  const top=84-h;
  let profile='',points=[],extra='';
  if(style==='slope'){
    const upper=d.landing==='upper';
    profile=upper?`M40 84L135 ${top}H208`:`M16 84H88L183 ${top}`;
    points=[upper?[135,top]:[88,84]];
  }else if(style==='steps'){
    profile='M22 84H79V61H135V38H196';points=[[79,84],[79,61]];
  }else if(style==='frame'){
    profile=`M48 91L143 ${91-h}V${72-h}L48 72Z`;points=[[48,91],[48,72]];
  }else{
    profile=`M45 84L140 ${top}`;points=[[140,top]];
    extra=d.endType==='level'?`M113 ${top}H177`:`M140 ${top-16}V${top+19}`;
  }
  return `<svg class="stair-drawing" viewBox="0 0 230 114" role="img" aria-label="${stairStyles[style][0]}, направление ${down?'вниз':'вверх'} слева направо">
    <g transform="${down?'translate(230 0) scale(-1 1)':''}"><path d="M12 102H73V89H104V76H136V62H168V48H215" fill="none" stroke="var(--text3)" stroke-width="2"/>
    <path d="${profile}" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linejoin="miter"/>
    <path d="${extra}" fill="none" stroke="var(--text2)" stroke-width="2" stroke-dasharray="3 2"/>
    ${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#ff962d"/>`).join('')}</g></svg>`;
}
function stairHelpButton(title){
  return `<button class="info-dot" type="button" data-stair-help aria-label="Схема: ${title}">i</button>`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-stair-help]');
  if(!button)return;
  const d=store.drafts.stair,[title,body]=stairStyles[d.style||'slope'];
  const dialog=document.createElement('dialog');dialog.className='info-sheet';dialog.setAttribute('aria-label',title);
  dialog.innerHTML=`<h3>${title}</h3>${stairSketch(d)}<p>${body} Синяя линия — профиль на стене, оранжевая точка — место запила.</p><button class="btn tinted" type="button">Понятно</button>`;
  dialog.querySelector('button').onclick=()=>dialog.close();dialog.onclose=()=>{dialog.remove();button.focus()};dialog.onclick=e=>{if(e.target===dialog)dialog.close()};document.body.append(dialog);dialog.showModal();
});
function renderStair() {
  const d=store.drafts.stair,style=d.style||'slope';
  return `${navBar('Лестница и наклон')}
    <h2 class="section-title">Что запиливаем</h2>
    <div class="stair-options">${Object.entries(stairStyles).map(([id,[label]])=>`<button type="button" aria-pressed="${style===id}" data-action="set" data-path="stair.style" data-value="${id}">${label}</button>`).join('')}</div>
    <h2 class="section-title">Направление слева направо</h2>${seg('stair.direction',[['up','↗ Вверх'],['down','↘ Вниз']])}
    ${style==='slope'?seg('stair.landing',[['lower','Нижняя площадка'],['upper','Верхняя площадка']]):''}
    ${style==='end'?seg('stair.endType',[['plumb','К стене'],['level','К площадке']]):''}
    ${style==='steps'?'':`<h2 class="section-title">Размер одной ступени</h2><div class="list">${numRow('Подъём (высота ступени)','stair.rise')}${numRow('Проступь (глубина)','stair.run')}</div>`}
    <div id="out">${outStair()}</div>`;
}
function outStair() {
  const d=store.drafts.stair,style=d.style||'slope',r=calcStair(d);
  if(!r && style!=='steps')return emptyCard('Введи высоту и глубину ступени','По ним рассчитывается наклон марша.');
  const set=m=>deg(m)+(m>(store.settings.maxMiter||50)+0.05?' · превышает предел лимба':'');
  let cuts;
  if(style==='steps')cuts=line('Прямой угол ступени · обе детали',set(45));
  else if(style==='frame')cuts=line('Острый угол рамки',set(r.acute))+line('Тупой угол рамки',set(r.obtuse));
  else if(style==='end')cuts=d.endType==='level'?line('Горизонтальный торец',set(r.level)):line('Вертикальный торец',set(r.plumb));
  else cuts=line('Каждая из двух планок',set(r.bend));
  return `<div class="card"><div class="card-head">${stairStyles[style][0]} ${stairHelpButton(stairStyles[style][0])}</div>${stairSketch(d)}
    <div class="eyebrow">Лимб, поворот</div><div class="lines stair-lines">${cuts}</div>
    <div class="card-foot">Деталь лежит лицом вверх · голова 0°${style==='steps'?' · угол ступени 90°':' · наклон марша '+deg(r.t)}</div></div>`;
}

function renderSawTable() {
  const rows = [80, 82, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 98, 100, 105, 110, 120, 135, 150];
  const pair = c => `${deg(c.miter)} / ${deg(c.bevel)}`;
  return `
    ${navBar('Шпаргалка углов')}
    <div class="card"><div class="table-wrap"><table class="table">
      <thead><tr><th>Угол стен</th><th>Плинтус: лимб</th><th>Карниз 45°: лимб / голова</th><th>Карниз 38°: лимб / голова</th></tr></thead>
      <tbody>${rows.map(a => `<tr class="${a === 90 ? 'hl' : ''}"><td>${a}°</td><td>${deg((180 - a) / 2)}</td><td>${pair(compound(a, 45))}</td><td>${pair(compound(a, 38))}</td></tr>`).join('')}</tbody>
    </table></div></div>
    <p class="foot-note">Плинтус стоит у упора — крутится только лимб. Карниз лежит плашмя — поворот лимба и наклон головы вместе. 45° и 38° — наклон карниза от стены.</p>`;
}

/* ---------- сохранённые расчёты ---------- */
// Заголовок, строка-итог и позиции для закупки
function summarize(type) {
  const d = store.drafts[type];
  const tubes = n => (n ? [{ name: 'Клей монтажный', qty: n, unit: 'туб' }] : []);
  if (type === 'run') {
    const r = calcRun(d), kind = RUN_KINDS[d.kind];
    if (!r.net) return null;
    return {
      title: kind,
      summary: `${meters(r.net)} м · ${r.planks} шт по ${meters(d.stock)} м`,
      lines: [...(r.planks ? [{ name: `${kind} ${meters(d.stock)} м`, qty: r.planks, unit: 'шт' }] : []), ...tubes(r.glue)],
    };
  }
  if (type === 'cut') {
    const r = calcCut(d);
    if (!r.planks) return null;
    return {
      title: 'Раскрой',
      summary: `${r.parts.length} ${plural(r.parts.length, 'деталь', 'детали', 'деталей')} · ${r.planks} шт по ${meters(d.stock)} м`,
      lines: [{ name: `Планка ${meters(d.stock)} м`, qty: r.planks, unit: 'шт' }],
    };
  }
  if (type === 'frames') {
    const r = calcFrames(d);
    if (!r.ok) return null;
    return {
      title: 'Рамки',
      summary: `${r.count} шт ${mm0(r.w)}×${mm0(r.rowList[r.rowList.length - 1].h)} · ${meters(r.total)} м`,
      lines: r.cut.planks ? [{ name: `Молдинг ${meters(d.stock)} м`, qty: r.cut.planks, unit: 'шт' }] : [],
    };
  }
  if (type === 'panels') {
    const r = calcPanels(d);
    if (!r) return null;
    return {
      title: 'Панели',
      summary: `${r.panels} шт ${mm0(d.pw)}×${mm0(d.pl)} · ${nf2.format(r.net / 1e6)} м²`,
      lines: [{ name: `Панель ${mm0(d.pw)}×${mm0(d.pl)}`, qty: r.panels, unit: 'шт' }, ...tubes(r.glue)],
    };
  }
  const r = calcSlats(d);
  if (!r) return null;
  return {
    title: 'Рейки',
    summary: `${r.n} шт · зазор ${mm(Math.round(r.gap * 10) / 10)} мм`,
    lines: r.planks ? [{ name: `Рейка ${mm0(d.a)} мм, ${meters(d.stock)} м`, qty: r.planks, unit: 'шт' }] : [],
  };
}

// Расчёт текстом — чтобы отправить напарнику или клиенту
function textOf(type) {
  const d = store.drafts[type];
  const list = l => l.filter(x => x.l > 0).map(x => mm(x.l) + (x.q > 1 ? `×${x.q}` : '')).join(', ');
  const out = [];
  if (type === 'run') {
    const r = calcRun(d);
    out.push(`${RUN_KINDS[d.kind]}: ${meters(r.net)} м`, `Стены: ${list(d.walls)} мм`);
    if (r.open) out.push(`Проёмы: ${list(d.openings)} мм`);
    out.push(`С запасом ${d.waste || 0}%: ${meters(r.withWaste)} м`, `Купить: ${r.planks} шт по ${meters(d.stock)} м`);
    if (r.corners) out.push(`Углы: ${d.inner || 0} внутренних, ${d.outer || 0} наружных`);
    if (r.glue) out.push(`Клей: ≈ ${r.glue} туб`);
    if (r.material) out.push(`Материал: ${money(r.material)}`);
  } else if (type === 'cut') {
    const r = calcCut(d);
    out.push(`Раскрой: ${r.parts.length} дет., ${r.planks} шт по ${meters(d.stock)} м`);
    for (const g of r.groups) out.push(`${g.count > 1 ? g.count + ' × ' : ''}[${g.items.map(p => mm0(p.l)).join(' + ')}] остаток ${mm0(g.left)}`);
  } else if (type === 'frames') {
    const r = calcFrames(d);
    if (!r.ok) return '';
    out.push(`Рамки: ${r.count} шт, стена ${mm0(d.W)}×${mm0(d.H)} мм`);
    for (const row of r.rowList) out.push(`${row.name}: ${mm0(r.w)}×${mm0(row.h)} мм, от пола ${mm0(row.y)}–${mm0(row.y + row.h)}`);
    out.push(`От левого угла: ${r.xs.map(x => `${mm0(x)}–${mm0(x + r.w)}`).join(', ')}`);
    out.push(`Нарезка (45° с двух сторон, по длинной кромке): ${r.pieces.map(p => `${p.q} × ${mm(p.l)}`).join(', ')}`);
    out.push(`Молдинг: ${meters(r.total)} м, ${r.cut.planks} шт по ${meters(d.stock)} м`);
  } else if (type === 'panels') {
    const r = calcPanels(d);
    if (!r) return '';
    out.push(`Панели ${mm0(d.pw)}×${mm0(d.pl)}: ${r.panels} шт`, `Стена ${mm0(d.W)}×${mm0(d.H)} мм, ${nf2.format(r.net / 1e6)} м²`);
    out.push(`Раскладка ${r.vertical ? 'вертикально' : 'горизонтально'}: ${r.strips.map(s => mm(Math.round(s * 10) / 10)).join(' | ')}`);
    if (r.glue) out.push(`Клей: ≈ ${r.glue} туб`);
    if (r.cost) out.push(`Материал: ${money(r.cost)}`);
  } else {
    const r = calcSlats(d);
    if (!r) return '';
    out.push(`Рейки ${mm0(d.a)} мм: ${r.n} шт, стена ${mm0(d.W)} мм`, `Зазор ${mm(Math.round(r.gap * 100) / 100)} мм, шаг ${mm(Math.round(r.step * 100) / 100)} мм`);
    if (r.planks) out.push(`Купить: ${r.planks} шт по ${meters(d.stock)} м`);
    out.push(`От левого угла: ${r.xs.slice(0, 60).map(x => mm(Math.round(x * 10) / 10)).join(', ')}`);
  }
  return out.join('\n');
}

const cleanInput = type => {
  const d = clone(store.drafts[type]);
  delete d._saved;
  delete d.demo;
  return d;
};

function renderSave({ calc }) {
  const s = summarize(calc);
  const last = store.objects.some(o => o.id === store.ui.lastObject) ? store.ui.lastObject : '';
  const radio = (value, label) => `
    <label class="row radio">
      <input type="radio" name="object" value="${value}" ${value === last ? 'checked' : ''}>
      <div class="row-main"><div class="row-title">${esc(label)}</div></div>${ICON.check}
    </label>`;
  return `
    ${navBar('Сохранить расчёт')}
    <form data-form="save" data-calc="${calc}">
      <h2 class="section-title">Название</h2>
      <div class="list"><label class="field wide"><span class="field-control"><input name="title" autocomplete="off" placeholder="${esc(s.title)}: спальня, коридор…"></span></label></div>
      ${orderId?`<h2 class="section-title">Комната</h2><label class="field"><input name="room" list="roomNames" required placeholder="Например, спальня"><datalist id="roomNames">${[...new Set(store.saved.map(x=>x.room).filter(Boolean))].map(r=>'<option value="'+esc(r)+'"></option>').join('')}</datalist></label>`:`<h2 class="section-title">Объект</h2>
      <div class="list">
        ${store.objects.map(o => radio(o.id, o.name || 'Без названия')).join('')}
        ${radio('', 'Без объекта')}
        <label class="field wide"><span class="field-control"><input name="newObject" autocomplete="off" placeholder="Новый объект: адрес или клиент"></span></label>
      </div>
      ` }<div class="card result"><div class="eyebrow">${CALCS[calc].name}</div><div class="summary-text">${esc(s.summary)}</div></div>
      <button class="btn primary" type="submit">Сохранить</button>
    </form>`;
}

function saveCalc(form) {
  const calc = form.dataset.calc, s = summarize(calc), fd = new FormData(form);
  if (!s || (orderId && !String(fd.get('room')||'').trim())) return;
  let objectId = String(fd.get('object') || '');
  const newName = String(fd.get('newObject') || '').trim();
  if (newName) {
    objectId = uid();
    store.objects.push({ id: objectId, name: newName, createdAt: Date.now() });
  }
  const id = uid(), now = Date.now();
  store.saved.push({ id, objectId, room:String(fd.get("room")||"").trim(), type: calc, title: String(fd.get('title') || '').trim() || s.title, input: cleanInput(calc), summary: s.summary, lines: s.lines, createdAt: now, updatedAt: now });
  store.drafts[calc]._saved = id;
  store.drafts[calc].demo = false;
  store.ui.lastObject = objectId;
  flush();
  haptic('success');
  state.stack.pop();
  render(true, 'pop');
  toast(objectId ? `Сохранено в «${objName(objectId)}»` : 'Сохранено');
}

// Сумма позиций по всем расчётам объекта
function purchase(objectId) {
  const map = new Map();
  for (const s of store.saved) {
    if ((s.objectId || '') !== objectId) continue;
    for (const l of s.lines || []) {
      const key = l.name + '|' + l.unit, cur = map.get(key) || { ...l, qty: 0 };
      cur.qty += l.qty;
      map.set(key, cur);
    }
  }
  return [...map.values()];
}

/* ---------- вкладка «Объекты» ---------- */
function renderObjects() {
  const loose = store.saved.filter(s => !s.objectId);
  const objects = [...store.objects].sort((a, b) => b.createdAt - a.createdAt);
  return `
    <header class="hero row">
      <h1 class="large-title">Объекты</h1>
      <button class="round-btn" data-action="new-object" aria-label="Новый объект">${ICON.plus}</button>
    </header>
    ${objects.length ? `<div class="list">${objects.map(o => {
      const n = store.saved.filter(s => s.objectId === o.id).length, k = store.notes.filter(x => x.objectId === o.id).length;
      return `
        <button class="row" data-go="object" data-id="${o.id}">
          <div class="row-main">
            <div class="row-title">${esc(o.name || 'Без названия')}</div>
            <div class="row-sub">${n} ${plural(n, 'расчёт', 'расчёта', 'расчётов')} · ${k} ${plural(k, 'заметка', 'заметки', 'заметок')}</div>
          </div>${ICON.chevron}
        </button>`;
    }).join('')}</div>`
      : emptyState('Объектов пока нет', 'Объект — это адрес или клиент. В него складываются расчёты по комнатам и заметки, а список закупки собирается сам.')}
    ${loose.length ? `<h2 class="section-title">Расчёты без объекта</h2><div class="list">${loose.map(savedRow).join('')}</div>` : ''}
    <button class="btn primary" data-action="new-object">${ICON.plus}Новый объект</button>`;
}

function renderObject({ id }) {
  const o = store.objects.find(x => x.id === id);
  if (!o) return navBar('') + emptyState('Объект не найден', 'Возможно, его удалили.');
  const calcs = store.saved.filter(s => s.objectId === id);
  const notes = sortedNotes().filter(n => n.objectId === id);
  const buy = purchase(id);
  return `
    ${navBar('Объект', `<button class="nav-link danger" data-action="del-object" data-id="${id}">Удалить</button>`)}
    <input class="title-input" id="obj-name" data-obj-name="${id}" value="${esc(o.name)}" placeholder="Адрес или клиент" autocomplete="off" aria-label="Название объекта">
    <h2 class="section-title">Расчёты</h2>
    ${calcs.length ? `<div class="list">${calcs.map(savedRow).join('')}</div>` : '<p class="foot-note">Открой калькулятор на вкладке «Расчёты» и нажми «Сохранить в объект».</p>'}
    ${buy.length ? `
      <h2 class="section-title">Закупка</h2>
      <div class="list">${buy.map(l => `<div class="row"><div class="row-label">${esc(l.name)}</div><div class="row-value"><b>${nf1.format(l.qty)}</b> ${l.unit}</div></div>`).join('')}</div>
      <button class="btn tinted" data-action="copy-object" data-id="${id}">Скопировать расчёты и закупку</button>` : ''}
    <h2 class="section-title">Заметки</h2>
    ${notes.length ? `<div class="list">${notes.map(noteRow).join('')}</div>` : ''}
    <button class="btn plain" data-action="new-note" data-object="${id}">${ICON.plus}Заметка к объекту</button>`;
}

// Пустой безымянный объект при выходе не оставляем
function closeObject(id) {
  const o = store.objects.find(x => x.id === id);
  if (!o || o.name.trim()) return;
  if (store.saved.some(s => s.objectId === id) || store.notes.some(n => n.objectId === id)) return;
  store.objects = store.objects.filter(x => x.id !== id);
  save();
}

function objectText(id) {
  const o = store.objects.find(x => x.id === id);
  const out = [o?.name || 'Объект', ''];
  for (const s of store.saved.filter(x => x.objectId === id)) out.push(`${s.title} (${(CALCS[s.type]?.name||'Запил').toLowerCase()}): ${s.summary}`);
  const buy = purchase(id);
  if (buy.length) out.push('', 'Закупка:', ...buy.map(l => `— ${l.name}: ${nf1.format(l.qty)} ${l.unit}`));
  return out.join('\n');
}

/* ---------- заметки ---------- */
const findNote = id => store.notes.find(n => n.id === id);
const sortedNotes = () => [...store.notes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt);

function noteParts(n) {
  const lines = n.text.split('\n').map(s => s.trim()).filter(Boolean);
  return { title: lines[0] || 'Новая заметка', preview: lines.slice(1).join(' ') };
}

const noteRow = n => {
  const { title, preview } = noteParts(n);
  return `
    <button class="row" data-go="note" data-id="${n.id}">
      <div class="row-main">
        <div class="row-title note-title">${n.pinned ? '📌 ' : ''}${esc(title)}</div>
        <div class="row-sub">${n.objectId && state.stack.length === 0 ? `<span class="tag">${esc(objName(n.objectId))}</span>` : ''}<span class="note-time">${fmtAgo(n.updatedAt)}</span>${esc(preview || 'Нет текста')}</div>
      </div>
    </button>`;
};

function notesList() {
  const q = state.notesQ.trim().toLowerCase();
  const list = sortedNotes().filter(n => !q || n.text.toLowerCase().includes(q) || objName(n.objectId).toLowerCase().includes(q));
  if (list.length) return `<div class="list">${list.map(noteRow).join('')}</div>`;
  return q
    ? emptyState('Ничего не нашлось', 'Попробуй другое слово.')
    : emptyState('Заметок нет', 'Размеры с объекта, что докупить, цены, телефоны, свои приёмы.');
}

function renderNotes() {
  return `
    <header class="hero row">
      <h1 class="large-title">Заметки</h1>
      <button class="round-btn" data-action="new-note" aria-label="Новая заметка">${ICON.plus}</button>
    </header>
    ${store.notes.length > 4 || state.notesQ ? `<label class="search">${ICON.search}<input id="notes-q" type="search" placeholder="Поиск" value="${esc(state.notesQ)}" aria-label="Поиск по заметкам"></label>` : ''}
    <div id="notes-list">${notesList()}</div>
    <button class="btn primary" data-action="new-note">${ICON.plus}Новая заметка</button>`;
}

function renderNote({ id }) {
  const n = findNote(id);
  if (!n) return navBar('') + emptyState('Заметка не найдена', 'Возможно, её удалили.');
  return `
    ${navBar('', `<button class="icon-btn ${n.pinned ? 'on' : ''}" data-action="pin-note" data-id="${id}" aria-label="${n.pinned ? 'Открепить' : 'Закрепить'}">${ICON.pin}</button><button class="nav-link danger" data-action="delete-note" data-id="${id}">Удалить</button>`)}
    <div class="note-meta" id="note-meta">${fmtAgo(n.updatedAt)}</div>
    ${store.objects.length ? `
      <div class="list"><label class="field wide"><span class="field-label">Объект</span><span class="field-control">
        <select data-note-object="${id}" aria-label="Объект заметки">
          <option value="">Без объекта</option>
          ${store.objects.map(o => `<option value="${o.id}" ${o.id === n.objectId ? 'selected' : ''}>${esc(o.name || 'Без названия')}</option>`).join('')}
        </select></span></label></div>` : ''}
    <textarea class="note-editor" id="note-text" data-note="${id}" placeholder="Первая строка станет заголовком">${esc(n.text)}</textarea>`;
}

function closeNote(id) {
  const n = findNote(id);
  if (n && !n.text.trim()) {
    store.notes = store.notes.filter(x => x.id !== id);
    save();
  }
}

/* ---------- справка ---------- */
function tipsList() {
  const q = state.tipsQ.trim().toLowerCase();
  const plain = html => html.replace(/<[^>]+>/g, ' ').toLowerCase();
  const groups = TIPS.map(g => ({ ...g, items: g.items.filter(t => !q || t.t.toLowerCase().includes(q) || plain(t.b).includes(q)) })).filter(g => g.items.length);
  if (!groups.length) return emptyState('Ничего не нашлось', 'Попробуй другое слово: «скол», «клей», «стык».');
  return groups.map(g => `
    <h2 class="section-title">${g.group}</h2>
    <div class="list">${g.items.map(t => `
      <details class="tip" ${q ? 'open' : ''}>
        <summary><span>${t.t}</span>${ICON.chevron}</summary>
        <div class="tip-body">${t.b}</div>
      </details>`).join('')}</div>`).join('');
}

function renderTips() {
  return `
    <header class="hero"><h1 class="large-title">Подсказки</h1></header>
    <label class="search">${ICON.search}<input id="tips-q" type="search" placeholder="Скол, клей, стык, розетка…" value="${esc(state.tipsQ)}" aria-label="Поиск по подсказкам"></label>
    <div id="tips-list">${tipsList()}</div>`;
}

/* ---------- настройки ---------- */
function renderSettings() {
  return `
    ${navBar('Настройки')}
    <h2 class="section-title">Для новых расчётов</h2>
    <div class="list">
      ${numRow('Длина планки', 'settings.stock')}
      ${numRow('Пропил диска', 'settings.kerf')}
      ${numRow('Запас', 'settings.waste', '%')}
    </div>
    <h2 class="section-title">Пила</h2>
    <div class="list">${numRow('Лимб поворачивается до', 'settings.maxMiter', '°')}</div>
    <p class="foot-note">Если нужный угол больше, расчёт подскажет, как резать через вспомогательный брусок.</p>
    <h2 class="section-title">Данные</h2>
    <div class="list">
      <div class="row"><div class="row-label">Объектов</div><div class="row-value"><b>${store.objects.length}</b></div></div>
      <div class="row"><div class="row-label">Сохранённых расчётов</div><div class="row-value"><b>${store.saved.length}</b></div></div>
      <div class="row"><div class="row-label">Заметок</div><div class="row-value"><b>${store.notes.length}</b></div></div>
    </div>
    <p class="foot-note">Всё хранится на этом устройстве. Копия — это текст: сохрани его в «Избранное» в Telegram, а на другом устройстве вставь сюда.</p>
    <button class="btn tinted" data-action="export">Скопировать копию данных</button>
    <div class="list top-gap"><textarea id="import-text" rows="3" placeholder="Вставь сюда текст копии" aria-label="Текст копии данных"></textarea></div>
    <button class="btn plain" data-action="import">Загрузить из копии</button>
    <button class="btn plain danger" data-action="wipe">Стереть всё</button>`;
}

/* ---------- вкладки и экраны ---------- */
function renderTabbar(){return mainTabs(state.tab==='saw'?'saw':'orders')}

const TABS = { calc: renderHome, saw: renderSaw, objects: renderObjects, notes: renderNotes, tips: renderTips };
const SCREENS = {
  run: renderRun, cut: renderCut, frames: renderFrames, panels: renderPanels, slats: renderSlats,
  tri: renderTri, stair: renderStair, sawtable: renderSawTable,
  save: renderSave, object: renderObject, note: renderNote, settings: renderSettings,
};
const OUT = { run: outRun, cut: outCut, frames: outFrames, panels: outPanels, slats: outSlats, saw: outSaw, tri: outTri, stair: outStair };

/* ---------- действия ---------- */
const cast = v => (v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v);

// Первый свой размер заменяет пример
function dropDemo(type) {
  const d = store.drafts[type];
  if (!d?.demo) return false;
  d.demo = false;
  for (const k of Object.keys(d)) if (Array.isArray(d[k])) d[k] = [];
  return true;
}

function addItem(el) {
  const row = el.closest('[data-add-row]');
  const path = row.dataset.addRow, two = row.dataset.two === '1';
  const inputs = [...row.querySelectorAll('[data-add]')];
  const empty = inputs.find(i => !(parseNum(i.value) > 0));
  if (empty) { empty.focus(); return; }
  const item = { q: 1 };
  for (const i of inputs) item[i.dataset.add] = parseNum(i.value);
  const wasDemo = dropDemo(path.split('.')[0]);
  getPath(path).push(item);
  save();
  tick();
  if (wasDemo) {
    render();
    document.querySelector(`[data-add-row="${path}"] [data-add]`)?.focus();
    return;
  }
  for (const i of inputs) i.value = '';
  document.getElementById('items-' + path.replace(/\./g, '-')).innerHTML = listItems(path, two);
  inputs[0].focus();
  refreshOut();
}

function handleAction(action, ds, el) {
  switch (action) {
    case 'back': return back();
    case 'set':
      setPath(ds.path, cast(ds.value));
      save(); tick();
      return render();
    case 'step': {
      const v = Math.round(((getPath(ds.path) || 0) + Number(ds.delta)) * 10) / 10;
      setPath(ds.path, Math.min(Number(ds.max), Math.max(Number(ds.min), v)));
      save(); tick();
      return render();
    }
    case 'add-item': return addItem(el);
    case 'del-item':
      getPath(ds.path).splice(Number(ds.idx), 1);
      store.drafts[ds.path.split('.')[0]].demo = false;
      save();
      return render();
    case 'clear-demo':
      dropDemo(ds.calc);
      save();
      return render();
    case 'add-room': {
      const l = document.getElementById('room-l'), w = document.getElementById('room-w');
      const empty = [l, w].find(i => !(parseNum(i.value) > 0));
      if (empty) { empty.focus(); return; }
      dropDemo('run');
      store.drafts.run.walls.push({ l: parseNum(l.value), q: 2 }, { l: parseNum(w.value), q: 2 });
      save(); tick();
      return render();
    }
    case 'equal-gaps': {
      const d = store.drafts.frames;
      d.side = d.top = d.bottom = d.gap;
      save();
      return render();
    }
    case 'to-cut': {
      const d = store.drafts[ds.calc];
      let pieces;
      if (ds.calc === 'frames') {
        const r = calcFrames(d);
        if (!r.ok) return toast('Сначала исправь размеры рамок');
        pieces = r.pieces;
      } else {
        pieces = d.walls.filter(x => x.l > 0);
        if (!pieces.length) return toast('Сначала добавь стены');
        if (d.openings.some(x => x.l > 0)) toast('Проёмы не учтены: поправь отрезки в раскрое');
      }
      store.drafts.cut = { ...freshDraft('cut'), stock: d.stock, pieces: clone(pieces).map(p => ({ l: p.l, q: p.q || 1 })) };
      save();
      return go({ type: 'cut' });
    }
    case 'save-calc':
      if (!summarize(ds.calc)) return toast('Сначала заполни расчёт');
      return go({ type: 'save', calc: ds.calc });
    case 'update-saved': {
      const s = savedOf(ds.calc), sum = summarize(ds.calc);
      if (!s || !sum) return toast('Сначала заполни расчёт');
      Object.assign(s, { input: cleanInput(ds.calc), summary: sum.summary, lines: sum.lines, updatedAt: Date.now() });
      flush(); haptic('success');
      render();
      return toast(`«${s.title}» обновлён`);
    }
    case 'copy-calc': {
      const text = textOf(ds.calc);
      return text ? copyText(text) : toast('Сначала заполни расчёт');
    }
    case 'reset-calc':
      return confirmAsk('Сбросить этот расчёт?', ok => {
        if (!ok) return;
        store.drafts[ds.calc] = freshDraft(ds.calc);
        save();
        render(true);
      });
    case 'open-saved': {
      const s = store.saved.find(x => x.id === ds.id);
      if (!s) return;
      if(s.type==='saw'){store.drafts.saw=clone(s.input);return setTab('saw')}
      store.drafts[s.type] = { ...freshDraft(s.type), ...clone(s.input), _saved: s.id };
      save();
      return go({ type: s.type });
    }
    case 'del-saved':
      return confirmAsk('Удалить сохранённый расчёт?', ok => {
        if (!ok) return;
        store.saved = store.saved.filter(x => x.id !== ds.id);
        flush();
        render();
      });
    case 'use-angle':
      store.drafts.saw.angle = Number(ds.value);
      if (store.drafts.saw.what === 'frame') store.drafts.saw.what = 'plinth';
      save();
      state.stack = [];
      state.tab = 'saw';
      render(true, 'pop');
      return toast(`Угол ${deg(Number(ds.value))} подставлен`);
    case 'new-object': {
      const o = { id: uid(), name: '', createdAt: Date.now() };
      store.objects.push(o);
      save();
      go({ type: 'object', id: o.id });
      return document.getElementById('obj-name')?.focus();
    }
    case 'del-object':
      return confirmAsk('Удалить объект и его расчёты? Заметки останутся без объекта.', ok => {
        if (!ok) return;
        store.objects = store.objects.filter(x => x.id !== ds.id);
        store.saved = store.saved.filter(x => x.objectId !== ds.id);
        for (const n of store.notes) if (n.objectId === ds.id) n.objectId = '';
        flush();
        state.stack.pop();
        render(true, 'pop');
      });
    case 'copy-object': return copyText(objectText(ds.id));
    case 'new-note': {
      const n = { id: uid(), text: '', objectId: ds.object || '', pinned: false, createdAt: Date.now(), updatedAt: Date.now() };
      store.notes.push(n);
      save();
      go({ type: 'note', id: n.id });
      return document.getElementById('note-text')?.focus();
    }
    case 'pin-note': {
      const n = findNote(ds.id);
      if (!n) return;
      n.pinned = !n.pinned;
      save(); tick();
      return render();
    }
    case 'delete-note':
      return confirmAsk('Удалить заметку?', ok => {
        if (!ok) return;
        store.notes = store.notes.filter(x => x.id !== ds.id);
        flush();
        state.stack.pop();
        render(true, 'pop');
      });
    case 'export': return copyText(JSON.stringify(store));
    case 'import': {
      let data = null;
      try { data = JSON.parse(document.getElementById('import-text').value); } catch { /* не JSON */ }
      if (!data || data.v !== 1 || !data.drafts) return toast('Это не похоже на копию данных');
      return confirmAsk('Заменить все данные на этом устройстве копией?', ok => {
        if (!ok) return;
        store = normalize(data);
        flush();
        render(true);
        toast('Данные загружены');
      });
    }
    case 'wipe':
      return confirmAsk('Стереть все объекты, расчёты и заметки на этом устройстве?', ok => {
        if (!ok) return;
        store = normalize(null);
        flush();
        state.stack = [];
        state.tab = 'calc';
        render(true);
        toast('Всё стёрто');
      });
  }
}

/* ---------- события ---------- */
document.addEventListener('click', e => {
  if (e.target.closest('a[href]')) return;
  const act = e.target.closest('[data-action]');
  if (act) return handleAction(act.dataset.action, act.dataset, act);
  const tab = e.target.closest('[data-tab]');
  if (tab) return setTab(tab.dataset.tab);
  const target = e.target.closest('[data-go]');
  if (target) {
    const { go: type, ...rest } = target.dataset;
    go({ type, ...rest });
  }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.dataset.form === 'save') saveCalc(e.target);
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const t = e.target;
  if (t.dataset?.add) { e.preventDefault(); addItem(t); }
  else if (t.id === 'room-l' || t.id === 'room-w') { e.preventDefault(); handleAction('add-room', {}, t); }
  else if (t.dataset?.bind || t.dataset?.objName) t.blur();
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.bind) {
    const path = t.dataset.bind;
    setPath(path, parseNum(t.value));
    if(path==='saw.spring')store.drafts.saw.springMode='manual';
    if(path==='saw.drop'||path==='saw.proj'){
      const d=store.drafts.saw;
      d.springMode='measure';
      const angle=measuredAngle(d);
      d.spring=angle==null?0:Math.round(angle*10)/10;
      document.getElementById('profile-angle').value=inputVal(d.spring);
    }
    save();
    return refreshOut();
  }
  if (t.id === 'notes-q') {
    state.notesQ = t.value;
    document.getElementById('notes-list').innerHTML = notesList();
    return;
  }
  if (t.id === 'tips-q') {
    state.tipsQ = t.value;
    document.getElementById('tips-list').innerHTML = tipsList();
    return;
  }
  if (t.dataset.objName) {
    const o = store.objects.find(x => x.id === t.dataset.objName);
    if (o) { o.name = t.value; save(); }
    return;
  }
  // заметка сохраняется сама, пока печатаешь
  const n = t.dataset.note && findNote(t.dataset.note);
  if (n) {
    n.text = t.value;
    n.updatedAt = Date.now();
    save();
    const meta = document.getElementById('note-meta');
    if (meta) meta.textContent = fmtAgo(n.updatedAt);
  }
});

document.addEventListener('change', e => {
  const n = e.target.dataset?.noteObject && findNote(e.target.dataset.noteObject);
  if (!n) return;
  n.objectId = e.target.value;
  save(); tick();
});

window.addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

/* ---------- старт ---------- */
function applyTheme() {
  if (!inTelegram) return;
  const dark = tg.colorScheme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  try {
    tg.setHeaderColor(dark ? '#000000' : '#F2F2F7');
    tg.setBackgroundColor(dark ? '#000000' : '#F2F2F7');
    tg.setBottomBarColor?.(dark ? '#000000' : '#F2F2F7');
  } catch { /* старый клиент */ }
}

if (inTelegram) {
  tg.ready();
  tg.expand();
  applyTheme();
  tg.onEvent('themeChanged', applyTheme);
  if (tgBack) tg.BackButton.onClick(back);
  // на телефоне — во весь экран, как обычное приложение
  if (tgVersion('8.0') && ['ios', 'android'].includes(tg.platform)) {
    try { tg.requestFullscreen(); } catch { /* не поддерживается */ }
  }
  // чтобы свайп вниз по списку не закрывал приложение
  if (tgVersion('7.7')) tg.disableVerticalSwipes();
}

if(query.has('sawframe')){const css=document.createElement('style');css.textContent='#tabbar,#returnOrder{display:none!important}body{padding-bottom:0}';document.head.append(css)}
if(!TABS[state.tab]||state.tab==='tips'||orderId)state.tab='calc';
if(orderId&&!query.has('calc'))for(const draft of Object.values(store.drafts))delete draft._saved;
if(!orderId)state.tab='saw';
const entry=store.saved.find(x=>x.id===query.get('calc'));if(entry){store.drafts[entry.type]={...freshDraft(entry.type),...clone(entry.input),...(entry.type==="saw"&&!entry.input.springMode?{springMode:measuredAngle(entry.input)===null?"manual":"measure"}:{}),_saved:entry.id};if(entry.type==='saw')state.tab='saw';else state.stack.push({type:entry.type})}
render();

const sheetEntries=readJSON(STORE_KEY+'.corners')||[];
function paintSheet(){
 const list=document.getElementById('cornerList');if(!list)return;
 list.replaceChildren(...sheetEntries.map(text=>{const p=document.createElement('p');p.textContent=savedSawTerms(text);return p}));
}
document.addEventListener('toggle',e=>{if(e.target.matches?.('.sheet'))paintSheet()},true);
document.addEventListener('click',e=>{if(e.target.id!=='keepCorner')return;
 if(missingProfile(store.drafts.saw))return toast('Сначала введи размеры профиля');
 const room=document.getElementById('roomLabel').value.trim()||'Комната';
 const description=document.getElementById('out').innerText.trim();sheetEntries.push(room+' · '+description);writeJSON(STORE_KEY+'.corners',sheetEntries);if(orderId){store.saved.push({id:uid(),room,type:'saw',title:'Запил',summary:description.split('\n').filter(Boolean).slice(0,4).join(' · '),input:clone(store.drafts.saw),updatedAt:Date.now()});flush()}paintSheet();
});
