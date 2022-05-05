// const  { sortedIndex } = require('lodash');
// const arr = [1, 2, 3, 4, 6, 7, 8];
// const num = 5;
// const index = sortedIndex(arr, num);
// arr.splice(index, 0, num);
// import lodash from 'lodash';
import ProgressBar from 'progress';
import { currentDate } from './date.js';

const bar = new ProgressBar(':bar', { total: 10 });

export function startInterval(sec) {
const arr = [1, 2, 3, 4, 6, 7, 8];
  let count = 0;
  const container = document.querySelector('.container__title');
  const info = document.querySelector('.container__subtitle');
  const timer = setInterval(viewTime, sec);
  const timer2 = setInterval(viewArr, sec * 2);
  function viewArr() {
    bar.tick();
    info.textContent = `[${bar}]`;
    if (bar.complete) {
      clearInterval(timer2);
    }
  }
  function viewTime() {
    count++;
    container.textContent = currentDate();
    if (count > 20) {
      clearInterval(timer);
    }
  }
}

startInterval(1000);