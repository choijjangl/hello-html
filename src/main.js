const clock = document.querySelector('#clock');
const btn = document.querySelector('#btn');

const tick = () => { clock.textContent = new Date().toLocaleString('ko-KR'); };
tick();
setInterval(tick, 1000);

let count = 0;
btn.addEventListener('click', () => { btn.textContent = `누른 횟수: ${++count}`; });
