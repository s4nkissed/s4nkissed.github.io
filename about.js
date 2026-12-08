/* Лист «Обо мне»: открывается по клику на панель персонажа (и на «Пройденные квесты» — сразу к опыту).
   Тексты — из CV (CV/cv_ru.html), фото — CV/photo.png -> media/me.jpg. */
window.ABOUT = {
  name: 'Владислав Мальцев',
  role: 'Motion Designer · AI Video Artist',
  where: 'Удалённо · Пермь, UTC+5 · полная занятость',
  photo: 'media/me.jpg',
  contacts: [
    ['Telegram', '@s4n_kissed', 'https://t.me/s4n_kissed'],
    ['ArtStation', 'artstation.com/s4nkissed', 'https://www.artstation.com/s4nkissed'],
    ['Email', 'maltsev.vladk0@gmail.com', 'mailto:maltsev.vladk0@gmail.com'],
  ],
  lead: 'Моушн-дизайнер с опытом в 3D и анимации с 2021 года. Делаю performance-креативы, 3D- и моушн-анимацию: от идеи до финального рендера во всех нужных форматах. AI-видео собираю как продакшн: листы персонажей, блокаут камеры в Blender, анимация в Kling и Seedance, озвучка и сборка в After Effects.',
  numbers: [['5+', 'лет в 3D и моушне'], ['10+', 'языков локализации'], ['5', 'форматов адаптации']],
  stats: [['After Effects', 9], ['Blender', 8], ['AI-видео', 9], ['Скрипты', 6]],
  kit: [
    ['Motion & 3D', ['After Effects', 'Blender', 'Photoshop', 'Illustrator', 'трекинг', 'кеинг', 'VFX', '3D-моделинг', 'скульптинг']],
    ['AI-видео', ['Higgsfield', 'Nano Banana', 'Kling 3 / 4', 'Seedance 2.5', 'ElevenLabs', 'Magnific', 'Claude Code']],
  ],
  perks: [
    'Скрипты для AE (ExtendScript) и Blender (Python)',
    'HTML-playable для AppLovin и Mintegral',
    'Идеи по креативной стратегии: боль × персона × стадия',
  ],
  pipe: ['Идея', 'Nano Banana', 'Blender-блокаут', 'Kling / Seedance', 'ElevenLabs', 'After Effects'],
  quests: [
    ['Findmykids («Где мои дети»)', 'Motion Designer', 'фев 2024 — сейчас', [
      'Видеокреативы для performance-рекламы: 3D-эксплейнеры, живые скетчи с диалогами, 3D-анимация в стиле Pixar, бумажный стоп-моушен, UGC, комиксы, crowd-баннеры, моушн-графика.',
      'AI-продакшн на Higgsfield: черновик всего ролика одной генерацией Seedance, потом правки по отдельным планам.',
      'Блокаут мизансцены и камеры в Blender служит видео-референсом для генерации: стабильные ракурсы, позиции и персонажи между планами.',
      'Листы персонажей, локаций и реквизита в Nano Banana; замена предмета в готовом видео для доп. версий; голоса и озвучка в ElevenLabs.',
      'After Effects: монтаж, трекинг, кеинг зелёных экранов, UI телефонов и чаты (в том числе скриптами), CTA и эндкарды.',
      'Создание HTML-playable в Rive с дальнейшей оптимизацией через Claude для AppLovin и Mintegral.',
      'Автоматизация процессов команды: свой установщик AE Plugin Installer (плагины, скрипты и панели AE в один клик) и скрипты для After Effects и Blender, которые убирают ручную рутину.',
    ]],
    ['Фриланс', '3D Motion Designer', 'сен 2021 — сейчас', [
      '3D-сцены, анимация и VFX под задачи клиентов: от идеи до финального ролика (Blender + After Effects).',
      'Веду общение с заказчиком сам: бриф, правки, сдача.',
    ]],
    ['Mediacoin', '3D-моделлер', 'фев 2022 — фев 2023', [
      '3D-персонажи: скульптинг, high/low poly, оптимизация моделей, текстурирование (Blender, Photoshop).',
    ]],
  ],
  education: ['Пермский национальный исследовательский политехнический университет', '2024 · аэрокосмический факультет, инженер-конструктор (авиационные двигатели и энергетические установки)'],
  langs: [['Русский', 'родной'], ['Английский', 'B1']],
  cv: 'files/CV/CV_Maltsev_Motion_AI_RU.pdf',
};

window.openAbout = function (part) {
  const A = ABOUT, $ = s => document.querySelector(s);
  document.getElementById('tip').style.display = 'none';
  const sheet = $('.sheet'); sheet.classList.remove('wide'); sheet.classList.add('about');
  $('#sTitle').textContent = 'Обо мне';
  $('#sKind').textContent = 'лист персонажа · ' + A.where;
  $('#player').onclick = null;
  $('#player').innerHTML = `
    <figure class="me"><img src="${A.photo}" alt="${A.name}"><figcaption>${A.name}<small>${A.role}</small></figcaption></figure>
    <div class="me-lvl"><b>ур. 5</b><span>моушн-дизайнер / AI video artist</span></div>
    <ul class="me-contacts">${A.contacts.map(([k, v, h]) => `<li><a href="${h}" target="_blank" rel="noopener"><span>${k}</span>${v}</a></li>`).join('')}</ul>
    <a class="other me-cv" href="${A.cv}" target="_blank">Скачать CV (PDF) →</a>`;
  $('#sBody').className = 'tool about-body';
  $('#sBody').innerHTML = `
    <p class="lead">${A.lead}</p>
    <div class="tstats" style="grid-template-columns:repeat(3,1fr)">${A.numbers.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
    <h3>Характеристики</h3>
    <ul class="bars">${A.stats.map(([n, v]) => `<li><span>${n}</span><i style="--v:${v}"></i><b>${v}</b></li>`).join('')}</ul>
    <h3>Инвентарь</h3>
    ${A.kit.map(([h, list]) => `<div class="kit"><em>${h}</em>${list.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}
    <h3>Перки</h3>
    <ul class="quests">${A.perks.map(x => `<li>${x}</li>`).join('')}</ul>
    <h3>Мой пайплайн</h3>
    <div class="pipe-line">${A.pipe.map(x => `<span>${x}</span>`).join('<i>→</i>')}</div>
    <h3 id="aboutQuests">Пройденные квесты</h3>
    <div class="timeline">${A.quests.map(([c, r, d, list]) => `<section><header><b>${c}</b> — ${r}<time>${d}</time></header><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>
    <div class="about-foot">
      <div><h3>Образование</h3><p><b>${A.education[0]}</b><br>${A.education[1]}</p></div>
      <div><h3>Языки</h3><p>${A.langs.map(([l, v]) => `${l} — ${v}`).join('<br>')}</p></div>
    </div>`;
  $('#sheetWrap').classList.add('open');
  $('#sBody').scrollTop = 0;
  if (part === 'quests') requestAnimationFrame(() => document.getElementById('aboutQuests').scrollIntoView({ block: 'start' }));
  if (window.Cat) Cat.cheer();
  if (window.tearAll) requestAnimationFrame(window.tearAll);
};
