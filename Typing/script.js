const text = document.getElementById('test-text');
const input = document.getElementById('input');
const result = document.getElementById('result');
const btn = document.getElementById('restart-btn');

const texts = [

    "The quick brown fox leaps gracefully over the lazy dog.",
    "Practice makes perfect — keep typing every single day to improve.",
    "Web development is an exciting and rewarding journey.",
    "Consistency unlocks the door to becoming an exceptional programmer.",
    "JavaScript is a powerful and versatile language for building web apps."


];

let start, end;

function startTest() {
    const randomIndex = Math.floor(Math.random() * texts.length);
    text.textContent = texts[randomIndex];
    input.value = '';
    result.textContent = '';
    start = null;
    end = null;
    input.disabled = false; 
    input.focus();

}

function cal() {
    end = new Date();
    const totaltime = (end - start) / 1000;
    const entered = input.value.trim();
    const word = entered.split(/\s+/).length;
    const wpm = Math.round((word / totaltime) * 60);

    const original = text.textContent;
    let chr = 0;
    for (let i = 0; i < entered.length; i++) {
        if (entered[i] == original[i]) chr++;

    }
    const accuracy = Math.round((chr / original.length) * 100);
    result.textContent = `Speed : ${wpm} WPM | Accuracy : ${accuracy}%`;
    result.classList.add('show');
    input.disabled = true; 

}
input.addEventListener('input', () => {
    const entered = input.value;
    const target = text.textContent;


    if (!start) {
        start = new Date();
    }
    if (input.value.trim() === text.textContent) {
        cal();
    }
     if (entered.length >= target.length) {
        cal(); // Calculate speed + accuracy, even with mistakes
    }
});
 btn.addEventListener('click', startTest);
 startTest();

