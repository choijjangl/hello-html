import log from './log.json';

// 기록 수와 시작일은 log.json에서 계산 (최신 기록이 맨 위)
const first = log.at(-1).date;
document.querySelector('#summary').textContent = `${first}부터 ${log.length}개`;

const list = document.querySelector('#log');
for (const { date, title, detail } of log) {
  const item = document.createElement('li');
  const time = document.createElement('time');
  time.dateTime = date;
  time.textContent = date;
  const heading = document.createElement('h2');
  heading.textContent = title;
  const text = document.createElement('p');
  text.textContent = detail;
  item.append(time, heading, text);
  list.append(item);
}
