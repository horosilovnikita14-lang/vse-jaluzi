const products = {
  rollait: {
    name: 'Роллайт',
    fit: 'Короб крепится на створку. Полотно идёт по направляющим рядом со стеклом.',
    light: 'Полупрозрачная ткань рассеивает дневной свет. Для затемнения есть блэкаут.'
  },
  zebra: {
    name: 'Зебра',
    fit: 'Кассета с двойным полотном крепится на створку.',
    light: 'Прозрачные и плотные полосы смещаются, меняя количество света.'
  },
  izotra: {
    name: 'Изотра-Хит',
    fit: 'Алюминиевые жалюзи крепятся на створку пластикового окна.',
    light: 'Количество света регулируется поворотом ламелей.'
  },
  classic: {
    name: 'Классические рулонные',
    fit: 'Одно полотно закрывает оконный проём целиком.',
    light: 'Светопропускание зависит от выбранной ткани.'
  },
  mgs: {
    name: 'Зебра MGS',
    fit: 'Одна система перекрывает проём целиком.',
    light: 'Совмещение прозрачных и плотных полос меняет количество света.'
  }
};
const available = { sash: ['rollait', 'zebra', 'izotra'], opening: ['classic', 'mgs'] };
const mountLabels = { sash: 'на створку', opening: 'на весь проём' };
const scene = document.querySelector('.scene');
const models = document.querySelector('#models');
const modelName = document.querySelector('#model-name');
const fit = document.querySelector('#model-fit');
const light = document.querySelector('#model-light');

let mount = 'sash';
const chosen = { sash: 'rollait', opening: 'classic' };

function selectProduct(key) {
  chosen[mount] = key;
  const product = products[key];
  scene.setAttribute('aria-label', 'Визуализация: ' + product.name + ' · ' + mountLabels[mount]);
  showShot(key);
  modelName.textContent = product.name;
  fit.textContent = product.fit;
  light.textContent = product.light;
  models.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.model === key));
  });
}

const showShot = createBlindComparison(scene);

function updateChoices() {
  models.replaceChildren(...available[mount].map((key) => {
    const product = products[key];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'model';
    button.dataset.model = key;
    button.textContent = product.name;
    return button;
  }));
  selectProduct(chosen[mount]);
}

const mounts = document.querySelectorAll('[data-mount-choice]');
mounts.forEach((button) => button.addEventListener('click', () => {
  if (mount === button.dataset.mountChoice) return;
  mount = button.dataset.mountChoice;
  mounts.forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)));
  updateChoices();
}));

models.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-model]');
  if (button) selectProduct(button.dataset.model);
});

const dialog = document.querySelector('#request');
const form = dialog.querySelector('form');
const selection = dialog.querySelector('.selection');
const success = dialog.querySelector('.success');
const result = dialog.querySelector('.result');

document.querySelector('#request-button').addEventListener('click', () => {
  form.reset();
  form.hidden = false;
  success.hidden = true;
  selection.textContent = products[chosen[mount]].name + ' · ' + mountLabels[mount];
  dialog.showModal();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.textContent = 'Демо-заявка на замер проверена. Вы выбрали «' + selection.textContent + '».';
  form.reset();
  form.hidden = true;
  success.hidden = false;
  success.querySelector('button').focus();
});

dialog.querySelectorAll('.close, [data-close]').forEach((button) => {
  button.addEventListener('click', () => dialog.close());
});



