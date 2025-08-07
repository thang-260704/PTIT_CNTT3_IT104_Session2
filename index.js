
import { formatDate } from './formatData.js';

const today = new Date();
const result = formatDate(today);

document.body.innerHTML = `<h2>Hôm nay là: ${result}</h2>`;