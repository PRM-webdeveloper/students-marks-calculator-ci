import { calculateResult } from './calculator.js';

const form = document.querySelector('#marks-form');
const resultBox = document.querySelector('#result');
const errorBox = document.querySelector('#error');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorBox.textContent = '';

  const name = document.querySelector('#student-name').value.trim();
  const marks = [...document.querySelectorAll('.mark')].map((input) => Number(input.value));

  try {
    const result = calculateResult(marks);
    document.querySelector('#result-title').textContent = `${name}'s result`;
    document.querySelector('#total').textContent = `${result.total} / 500`;
    document.querySelector('#percentage').textContent = `${result.percentage}%`;
    document.querySelector('#grade').textContent = result.grade;
    document.querySelector('#status').textContent = result.status;
    resultBox.hidden = false;
  } catch (error) {
    resultBox.hidden = true;
    errorBox.textContent = error.message;
  }
});
