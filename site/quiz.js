'use strict';
const resorts = [...document.querySelectorAll('article h3')].map(h => h.textContent);
const questions = [
  ['Какой курорт вам нравится?', [...resorts, 'Помогите выбрать']],
  ['С кем вы летите?', ['Один человек', 'Вдвоём', 'С детьми', 'Компания друзей']],
  ['Когда планируете вылет?', ['В течение недели', 'Через 2–4 недели', 'Через 1–3 месяца', 'Позже', 'Даты гибкие']],
  ['На сколько ночей?', ['До 6 ночей', '7–9 ночей', '10–13 ночей', '14 ночей и больше']],
  ['Какой бюджет на всех?', ['До 100 000 ₽', '100–150 тыс. ₽', '150–200 тыс. ₽', 'Больше 200 тыс. ₽', 'Пока не знаю']]
];
const answers = [];
let current = 0;
const get = id => document.getElementById(id);
const form = document.querySelector('form');
const box = get('question');

function render(focus = true) {
  const done = current === questions.length;
  get('step').textContent = done ? 'Ваш запрос' : 'Вопрос ' + (current + 1) + ' из 5';
  document.querySelector('progress').value = current;
  get('back').hidden = !current;
  get('next').hidden = done;
  if (done) {
    box.innerHTML = `
      <h2 tabindex="-1">Проверьте детали поездки</h2>
      <p>Откройте SMS и отправьте его на <a href="tel:+79260976981">8 (926) 097-69-81</a>. Мы ответим на номер отправителя. Стоимость SMS зависит от тарифа.</p>
      <textarea readonly aria-label="Текст сообщения" rows="5"></textarea>
      <label class="agree"><input type="checkbox" id="agree">
      <span>Даю <a href="consent.html" target="_blank" rel="noopener">согласие на обработку персональных данных</a></span></label>
      <a href="privacy.html" target="_blank" rel="noopener">Политика обработки персональных данных</a>
      <div class="actions"><button type="button" class="btn" id="sms" disabled>Открыть SMS</button>
      <button type="button" class="link" id="copy" disabled>Скопировать текст</button></div>
      <p role="status" id="status"></p>
      <a id="sent" hidden href="thanks.html">Я отправил(а) SMS →</a>`;
    const draft = box.querySelector('textarea');
    const message = 'Египет: ' + answers.join(', ') + '. Прошу подобрать тур. Даю согласие на обработку данных для ответа (zelenograd.tours).';
    draft.value = message.split(' Даю')[0];
    get('agree').onchange = e => {
      const accepted = e.target.checked;
      draft.value = accepted ? message : message.split(' Даю')[0];
      get('sms').disabled = get('copy').disabled = !accepted;
      get('sent').hidden = true;
      get('status').textContent = '';
    };
    get('sms').onclick = () => {
      get('sent').hidden = false;
      const separator = /iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?';
      location.href = 'sms:+79260976981' + separator + 'body=' + encodeURIComponent(message);
    };
    get('copy').onclick = async () => {
      get('sent').hidden = false;
      try {
        await navigator.clipboard.writeText(message);
        get('status').textContent = 'Скопировано. Вставьте текст в SMS и отправьте его.';
      } catch {
        draft.select();
        get('status').textContent = 'Скопируйте выделенный текст вручную.';
      }
    };
  } else {
    const [title, options] = questions[current];
    box.innerHTML = `<h2 tabindex="-1" id="title">${title}</h2>
      <div class="options" role="radiogroup" aria-labelledby="title">${options.map((option,i) => `
        <label><input required type="radio" name="choice" value="${i}" ${answers[current] === option ? 'checked' : ''}>
        ${current === 0 && i < 4 ? '<img alt="" src="' + document.querySelectorAll('article img')[i].getAttribute('src') + '">' : ''}
        ${option}</label>`).join('')}</div>`;
    box.onchange = event => {
      if (event.target.name === 'choice') answers[current] = options[event.target.value];
    };
  }
  if (focus) {
    box.querySelector('h2').focus({preventScroll:true});
    get('quiz').scrollIntoView();
  }
}
form.onsubmit = event => {
  event.preventDefault();
  if (current >= questions.length) return;
  answers[current] = questions[current][1][form.elements.choice.value];
  current++;
  render();
};
get('back').onclick = () => { current--; render(); };
document.querySelectorAll('[data-resort]').forEach(link => {
  link.onclick = () => {
    answers[0] = resorts[link.dataset.resort];
    current = 1;
    render();
  };
});
render(false);
