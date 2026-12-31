


    const pp = document.getElementById('myPp');
    const envelope = document.getElementById('envelope');
    const im = document.getElementById('myIm');
    const con = document.querySelector('.con'); // Находим зеленое поле
    let btn = document.getElementById('myBtn');
    const video = document.getElementById('myVideo');
    const page1 = document.getElementById('myPage');
    const carde = document.getElementById('myCard');
    const stroke = document.getElementById('myStroke');
    const p = document.getElementById('myP');
    const p1 = document.getElementById('myP1');
    const  tt = document.getElementById('myTt');
    const  cardback = document.getElementById('myCb');


    // Настройка canvas для салюта
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let isActive = false;



    // Клик конкретно по зеленому квадрату (.q5)
    con.addEventListener('click', (e) => {
    isActive = !isActive;
    pp.classList.toggle('active', isActive);
    if (isActive) {
    pp.classList.add('active');

} else {
    pp.classList.remove('active');

}


    // Запоминаем координаты клика, так как внутри setTimeout событие e может устареть
    const clickX = e.clientX;
    const clickY = e.clientY;

    // 1-й залп — сразу при клике
    spawnConfetti(clickX, clickY, 45);

    // 2-й залп — через 400 миллисекунд (0.3 сек) со сдвигом левее и выше
    setTimeout(() => {
    spawnConfetti(clickX - 40, clickY - 90, 45);
}, 300);

    // 3-й залп — через 900 миллисекунд (0.6 сек) со сдвигом правее и выше
    setTimeout(() => {
    spawnConfetti(clickX + 60, clickY - 90, 100);
}, 600);

    setTimeout(() => {

}, 13000);

    setTimeout(() => {
    btn.classList.add('active');
    btn.textContent = 'ХОЧЕШЬ - НАЖМИ'
}, 17000);

});

    function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
    window.addEventListener('resize', resize);
    resize();

    function spawnConfetti(x, y, count = 60) {
    const colors = ['#f43f5e', '#fbbf24', '#34d399', '#38bdf8', '#a78bfa'];
    for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 7 + 3;
    particles.push({
    x, y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 3,
    size: Math.random() * 7 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 10
});
}
}

    // Предположим, вы хотите запускать салют только при клике внутри блока page (но не по конверту и кнопке)
    document.addEventListener('click', (e) => {
    const isTargetArea = im.contains(e.target); // Замените page на нужный элемент

    if (isActive && isTargetArea && !envelope.contains(e.target) && !btn.contains(e.target)) {
    spawnConfetti(e.clientX, e.clientY, 45);
}
});



    function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let idx = particles.length - 1; idx >= 0; idx--) {
    const pt = particles[idx];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.vy += 0.18;
    pt.vx *= 0.99;
    pt.rotation += pt.vRot;

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate((pt.rotation * Math.PI) / 180);
    ctx.fillStyle = pt.color;
    ctx.fillRect(-pt.size / 2, -pt.size / 2, pt.size, pt.size * 0.6);
    ctx.restore();

    if (pt.y > canvas.height + 20) {
    particles.splice(idx, 1);
}
}
    requestAnimationFrame(animate);
}
    animate();



    // 3. Логика кнопки, шагов и видео
    let isWaiting = false;
    let autoTimer = null;
    let currentStep = 0;


    // function setImages(url) {
    //   btn.style.backgroundImage = `url("${url}")`;
    // p.style.backgroundImage = `url("${url}")`;
    // p1.style.backgroundImage = `url("${url}")`;
    //}

    // Задаем стандартный градиент по умолчанию прямо в параметрах функции
    function setImages(
        url,
        gradient = 'linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, rgba(0, 0, 0, 0.25) 100%)'
    ) {
        // Если градиент передан (или взят по умолчанию), склеиваем его с url.
        // Если передать null или '', применится только картинка без градиента.
        const bgValue = gradient ? `${gradient}, url("${url}")` : `url("${url}")`;

        btn.style.backgroundImage = bgValue;
        p.style.backgroundImage = bgValue;
        p1.style.backgroundImage = bgValue;
    }





    btn.style.padding = '10px 1px';
    btn.style.fontSize = '14px';
    btn.style.color = '#020750';
    btn.style.fontWeight = '900';
    setImages('shar0.jpg');
    page1.style.backgroundImage = "url('ovechka.jpg')";


    let startTimer = null;
    let isStarted = false;

// Следим за изменением атрибута class у кнопки
    const observer = new MutationObserver(() => {
    if (!isStarted && btn.classList.contains('active')) {
    isStarted = true;
    observer.disconnect(); // Отключаем слежку, чтобы не сработало повторно
    runNextStep(); // Мгновенно запускаем первый шаг (steps[0])
}
});


    observer.observe(btn, { attributes: true, attributeFilter: ['class'] });

// Обычный клик для переключения следующих шагов
    btn.addEventListener('click', () => {
    if (!isStarted) return;
    runNextStep();
});



    const steps = [

    //  Шаг первый

{
    onStart: () => {
    stroke.classList.add('active');
},

    onEnd: () => {
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(24, 138, 210, 1) 0%, rgba(15, 64, 166, 1) 100%)'
    );
},
    autoDelay: 2000
},


    //   Шаг   первый:

{
    onStart: () => {
    btn.textContent = 'ХОЧЕШЬ - НАЖМИ'
},

    // 2. Промежуточное действие (сработает через middleDelay)
    middleDelay: 1000, // через 2.5 секунды
    onMiddle: () => {
    // Например, переворачиваем карточку или меняем текст на середине шага
    btn.textContent = 'ЛЮБУЙСЯ';
    btn.style.color = '#EAAA09FF';
    stroke.style.color = '#EAAA09FF';
},



    // 3. Финальное действие шага (сработает через endDelay)
    endDelay: 4000, // через 5 секунд от начала шага
    onEnd: () => {
    btn.textContent = 'МОЖЕШЬ НАЖАТЬ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgb(255,20,147, 1) 10%, rgb(199,21,133, 1) 90%)'
    );
},
    autoDelay: 6000
},


    //  Шаг второй:

{
    startDelay: 500,
    onStart: () => {
    btn.style.color = '#1248be';
    stroke.style.color = '#1248be';
},

    // 2. Промежуточное действие (сработает через middleDelay)
    middleDelay: 2000, // через 2.5 секунды
    onMiddle: () => {
    // Например, переворачиваем карточку или меняем текст на середине шага
    btn.textContent = 'ЛЮБУЙСЯ';
},


    // 3. Финальное действие шага (сработает через endDelay)
    endDelay: 5000, // через 5 секунд от начала шага
    onEnd: () => {
    btn.textContent = 'МОЖЕШЬ НАЖАТЬ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(0, 255, 255, 1) 10%, rgba(95, 158, 160, 1) 90%)'
    );
},
    autoDelay: 7000
},



    // Шаг третий:

{
    startDelay: 500,
    onStart: () => {
    btn.style.color = '#08EE27FF';
    stroke.style.color = '#08EE27FF';
    page1.classList.add('active');
    carde.classList.add('active');
    cardback.classList.add('active');
},

    // 2. Промежуточное действие (сработает через middleDelay)
    middleDelay: 2000, // через 2.5 секунды
    onMiddle: () => {
    // Например, переворачиваем карточку или меняем текст на середине шага
    btn.textContent = 'ЛЮБУЙСЯ';
},

    // 3. Финальное действие шага (сработает через endDelay)
    endDelay:  9000, // через 5 секунд от начала шага
    onEnd: () => {
    btn.textContent = 'НАЖМИ ЕЩЁ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(255, 165, 0, 1) 10%, rgba(255, 69, 0, 1) 90%)'
    );
},
    autoDelay: 11000
},


    // Шаг четвертый:

{
    startDelay: 500,
    onStart: () => {
    btn.style.color = '#0827EEFF';
    stroke.style.color = '#0827EEFF';


},
    onEnd: () => {
    btn.textContent = 'СМОТРИ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(0, 255, 255, 1) 10%, rgba(95, 158, 160, 1) 90%)'
    );

},
    autoDelay: 2000
},

    // Шаг пятый:

{
    onStart: () => {
    btn.style.color = '#188ad2';
    stroke.style.color = '#188ad2';
    video.currentTime = 0;
    video.play();
},

    // 2. Промежуточное действие (сработает через middleDelay)
    middleDelay: 500, // через 2.5 секунды
    onMiddle: () => {
    // Например, переворачиваем карточку или меняем текст на середине шага
    btn.textContent = 'ЛЮБУЙСЯ';
},

    // 3. Финальное действие шага (сработает через endDelay)
    endDelay: 40000, // через 5 секунд от начала шага
    onEnd: () => {
    btn.textContent = 'КОНЕЦ НАЖМИ ЕЩЁ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(255, 0, 0, 1) 10%, rgba(220, 20, 60, 1) 90%)'
    );
},
    waitForVideo: true
},


    // Шаг шестой:

{
    onStart: () => {
    btn.style.color = '#1dcb84';
    stroke.style.color = '#0bd7a7';
    video.pause();
    video.classList.add('active');
},

    onEnd: () => {
    btn.textContent = 'ПОЧТИ ВСЁ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(47,79, 79, 1) 10%, rgba(0, 0, 0, 1) 90%)'
    );
},
    autoDelay: 10000
},


    // Шаг седьмой:

{
    onStart: () => {
    btn.style.color = '#6C2013FF';
    stroke.style.color = '#6C2013FF';
    video.pause();
    video.classList.remove('active');
},

    onEnd: () => {
    btn.textContent = 'ПОЧТИ СОВСЕМ ВСЁ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(0, 255, 255, 1) 10%, rgba(95, 158, 160, 1) 90%)'
    );
},
    autoDelay: 5000
},


    // Шаг восьмой:

{
    onStart: () => {
    btn.style.color = '#D36121FF';
    btn.style.color = '#D36121FF';
    cardback.classList.remove('active');
},

    // 2. Промежуточное действие (сработает через middleDelay)
    middleDelay: 10000, // через 2.5 секунды
    onMiddle: () => {
    // Например, переворачиваем карточку или меняем текст на середине шага
    carde.classList.remove('active');
},


    onEnd: () => {
    btn.textContent = 'ВСЁ';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgba(0, 255, 255, 1) 10%, rgba(95, 158, 160, 1) 90%)'
    );
},
    autoDelay: 20000
},


    // Шаг девятый:

{
    onStart: () => {
    btn.style.color = '#061F28FF';
    stroke.style.color = '#061F28FF';
    im.style.opacity = '0';

},

    // 2. Промежуточное действие (сработает через middleDelay)
    middleDelay: 500, // через 2.5 секунды
    onMiddle: () => {
    // Например, переворачиваем карточку или меняем текст на середине шага
    page1.classList.remove('active');
},

    onEnd: () => {
    btn.classList.remove('active');
    pp.classList.add('pen');
    pp.classList.remove('active')
    stroke.classList.remove('active');
    btn.textContent = 'ДАВАЙ ПРОЩАТЬСЯ';


},
    autoDelay: 20000
},


    // Шаг десятый:

{
    onStart: () => {
    pp.classList.remove('pen');
    im.style.opacity = '1';
    btn.textContent = 'ХОЧЕШЬ - НАЖМИ';
    btn.style.color = '#020750';
    btn.style.fontWeight = '900';
    setImages(
    'shar0.jpg',
    'linear-gradient(180deg, rgb(255, 0, 255, 0.8) 10%, rgb(255, 0, 0, 0.9) 90%)'
    );
},

    endDelay: 10000,
    onEnd: () => {

    resetToInitial(); // Возвращаем всё точно так, как было при открытии сайта
},
    autoDelay: null
}

    ];

    function resetToInitial() {
    clearTimeout(autoTimer);
    video.onended = null;
    isWaiting = false;
    currentStep = 0;
}




    let middleTimer = null;
    let endTimer = null;

    function runNextStep() {
    if (isWaiting) return;



    // Сбрасываем все активные таймеры и слушатели видео
    clearTimeout(autoTimer);
    clearTimeout(middleTimer);
    clearTimeout(endTimer);
    video.onended = null;

    isWaiting = true;
    const step = steps[currentStep];




    // 1. Старт шага с индивидуальной задержкой (по умолчанию 0 мс — сразу)
    if (step.onStart) {
    const sDelay = step.startDelay ?? 0;
    if (sDelay > 0) {
    startTimer = setTimeout(() => {
    step.onStart();
}, sDelay);
} else {
    step.onStart();
}
}


    // 2. Промежуточное действие (если задано в текущем шаге)
    if (step.onMiddle) {
    const mDelay = step.middleDelay ?? 2500;
    middleTimer = setTimeout(() => {
    step.onMiddle();
}, mDelay);
}

    // 3. Финал шага с индивидуальным временем (или 5000 мс по умолчанию)
    const eDelay = step.endDelay ?? 5000;

    endTimer = setTimeout(() => {
    if (step.onEnd) {
    step.onEnd();
}

    isWaiting = false;
    currentStep = (currentStep + 1) % steps.length;

    // 4. Логика перехода к следующему шагу (видео или автотаймер)
    if (step.waitForVideo) {
    if (video.ended) {
    runNextStep();
} else {
    video.onended = () => runNextStep();
}
} else if (step.autoDelay) {
    autoTimer = setTimeout(() => {
    runNextStep();
}, step.autoDelay);
}
}, eDelay);
}


    btn.addEventListener('click', runNextStep);
