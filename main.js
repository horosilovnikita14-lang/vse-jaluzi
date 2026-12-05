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

// All coordinates refer to one 512 × 512 photograph. Only fabric, guides,
// headboxes and bottom rails are composited onto the bare-window exposure.
const canvas = scene.querySelector('canvas');
const ctx = canvas.getContext('2d');
const samples = new Image();
const surfaces = {
  rollait: { column: 0, row: 0, length: 190, type: 'roller' },
  zebra: { column: 1, row: 0, length: 225, type: 'stripe' },
  izotra: { column: 2, row: 0, length: 269, type: 'slats' },
  classic: { column: 0, row: 1, length: 198, type: 'roller', wide: true },
  mgs: { column: 1, row: 1, length: 224, type: 'stripe', wide: true }
};
let displayed = 'rollait';
let wanted = displayed;
let drop = 1;
let frame = 0;
let lastTime = 0;

function drawPanel(model, x, width, second) {
  const offsetX = model.column * 512;
  const offsetY = model.row * 512;
  const sourceX = model.wide ? 72 : second ? 277 : 87;
  const top = model.wide ? 118 : 122;
  const height = model.length * drop;
  const textureY = model.wide ? 128 : 125;
  const sampleWidth = model.wide ? 367 : 153;

  // A traveling hem keeps its thickness as the roll retracts.
  if (height > .1) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, top, width, height);
    ctx.clip();
    if (model.type === 'roller') {
      ctx.drawImage(samples, offsetX + sourceX, offsetY + textureY, sampleWidth, model.length - 12,
        x, top + height - model.length, width, model.length);
    } else if (model.type === 'stripe') {
      const pitch = model.wide ? 45 : 40;
      ctx.fillStyle = 'rgba(230,220,192,.27)';
      ctx.fillRect(x, top, width, height);
      for (let y = top + height; y > top; y -= pitch) {
        ctx.drawImage(samples, offsetX + sourceX, offsetY + (model.wide ? 158 : 164),
          sampleWidth, 20, x, y - pitch, width, pitch * .62);
      }
    } else {
      const count = 23;
      const pitch = height / count;
      ctx.fillStyle = 'rgba(103,94,77,.53)';
      for (const at of [.18,.82]) ctx.fillRect(x + width * at, top, 1, height);
      for (let i = 0; i < count; i++) {
        const y = top + i * pitch;
        ctx.drawImage(samples, offsetX + sourceX, 151, sampleWidth, 6, x, y, width, Math.min(7, pitch + .3));
      }
    }
    ctx.restore();
    const rail = ctx.createLinearGradient(0, top + height - 2, 0, top + height + 3);
    rail.addColorStop(0, '#d6cdb9');
    rail.addColorStop(.6, '#a99d88');
    rail.addColorStop(1, '#786d5e');
    ctx.fillStyle = rail;
    ctx.fillRect(x, top + height - 2, width, 5);
  }
  ctx.drawImage(samples, offsetX + (model.wide ? 62 : second ? 268 : 75),
    offsetY + (model.wide ? 96 : 100), model.wide ? 389 : 172, 22,
    x - 8, top - 21, width + 16, 23);
}

function paint() {
  if (!samples.naturalWidth) return;
  ctx.drawImage(samples, 1024, 512, 512, 512, 0, 0, 512, 512);
  const model = surfaces[displayed];
  if (model.wide) drawPanel(model, 71, 372, false);
  else {
    drawPanel(model, 86, 157, false);
    drawPanel(model, 277, 156, true);
  }
}

function advance(now) {
  const step = Math.min(45, now - lastTime) / 560;
  lastTime = now;
  if (displayed !== wanted) {
    drop = Math.max(0, drop - step);
    if (drop === 0) displayed = wanted;
  } else drop = Math.min(1, drop + step);
  paint();
  frame = displayed === wanted && drop === 1 ? 0 : requestAnimationFrame(advance);
}

function showShot(key) {
  wanted = key;
  if (reduceMotion.matches) {
    cancelAnimationFrame(frame);
    frame = 0;
    displayed = key;
    drop = 1;
    paint();
  } else if (!frame) {
    lastTime = performance.now();
    frame = requestAnimationFrame(advance);
  }
}
samples.addEventListener('load', paint);
samples.src = 'assets/comparison-scenes.png';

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



