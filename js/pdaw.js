// Находим все нужные элементы на странице
var weightInput = document.getElementById('weight');
var doseInput = document.getElementById('dose');
var weightError = document.getElementById('weightError');
var doseError = document.getElementById('doseError');
var resultBox = document.getElementById('result');
var resultValue = document.getElementById('resultValue');
var resultVerdict = document.getElementById('resultVerdict');
var calcBtn = document.getElementById('calcBtn');
var clearBtn = document.getElementById('clearBtn');

// Проверяет поле: возвращает true, если значение правильное
function checkField(input, errorBox, min, max) {
  var value = parseFloat(input.value.replace(',', '.'));
  var ok = !isNaN(value) && value >= min && value <= max;

  if (ok) {
    input.classList.remove('invalid');
    errorBox.style.display = 'none';
  } else {
    input.classList.add('invalid');
    errorBox.style.display = 'block';
  }
  return ok;
}

// Считает дозу и показывает результат
function calculate() {
  var weightOk = checkField(weightInput, weightError, 1, 80);
  var doseOk = checkField(doseInput, doseError, 1, 50);

  // Если хотя бы одно поле неправильное — ничего не считаем
  if (!weightOk || !doseOk) {
    resultBox.style.display = 'none';
    return;
  }

  var weight = parseFloat(weightInput.value.replace(',', '.'));
  var dose = parseFloat(doseInput.value.replace(',', '.'));
  var total = weight * dose;

  // Убираем старые цвета результата
  resultBox.classList.remove('low', 'normal', 'high');

  if (total < 100) {
    resultBox.classList.add('low');
    resultVerdict.textContent = 'Малая доза';
  } else if (total < 500) {
    resultBox.classList.add('normal');
    resultVerdict.textContent = 'Нормальная доза';
  } else {
    resultBox.classList.add('high');
    resultVerdict.textContent = 'Большая доза: проконсультируйтесь с врачом';
  }

  resultValue.textContent = 'Доза в день: ' + total + ' мг';
  resultBox.style.display = 'block';
}

// Очищает все поля и результат
function clearAll() {
  weightInput.value = '';
  doseInput.value = '';
  weightInput.classList.remove('invalid');
  doseInput.classList.remove('invalid');
  weightError.style.display = 'none';
  doseError.style.display = 'none';
  resultBox.style.display = 'none';
}

// Когда нажимают кнопку "Рассчитать"
calcBtn.addEventListener('click', calculate);
// Кнопка «Șterge» остаётся на странице, но ничего не делает
