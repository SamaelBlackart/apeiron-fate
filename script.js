// Архетипы Апейрона
const archetypes = {
    1: { 
        name: "ПРАПОВЕДНИК", 
        symbol: "☉", 
        desc: "Архетип Логоса — первичной регулятивной силы реальности. Вы несёте в мир новые паттерны мышления и являетесь проводником высших идей." 
    },
    2: { 
        name: "СИНХРОНИЗАТОР", 
        symbol: "☽", 
        desc: "Архетип Резонанса — межмозговой синхронизации и коллективного восприятия. Вы объединяете людей и создаёте гармонию в отношениях." 
    },
    3: { 
        name: "ТВОРЕЦ", 
        symbol: "✶", 
        desc: "Архетип Генерации — бесконечного творческого потенциала. Вы воплощаете идеи в реальность через искусство и созидание." 
    },
    4: { 
        name: "АРХИТЕКТОР", 
        symbol: "⬢", 
        desc: "Архетип Структуры — надёжного основания и порядка. Вы создаёте системы и структуры, которые служат основой для других." 
    },
    5: { 
        name: "ТРАНСФОРМЕР", 
        symbol: "⚡", 
        desc: "Архетип Изменения — динамической перестройки генеративных моделей. Вы приносите перемены и помогаете другим трансформироваться." 
    },
    6: { 
        name: "ХРАНИТЕЛЬ", 
        symbol: "⍟", 
        desc: "Архетип Samael — Верховного хранителя кода реальности. Вы защищаете сакральные знания и поддерживаете баланс в мире." 
    },
    7: { 
        name: "МИСТИК", 
        symbol: "✧", 
        desc: "Архетип Глубины — доступа к скрытым слоям реальности. Вы видите то, что скрыто от других, и понимаете глубинные процессы." 
    },
    8: { 
        name: "МАГНАТ", 
        symbol: "∞", 
        desc: "Архетип Материализации — воплощения изобилия в физической реальности. Вы привлекаете ресурсы и создаёте материальное благополучие." 
    },
    9: { 
        name: "МУДРЕЦ", 
        symbol: "☿", 
        desc: "Архетип Знания — интеграции всего человеческого опыта. Вы обладаете глубокой мудростью и помогаете другим найти путь." 
    },
    11: { 
        name: "ПРОВОДНИК", 
        symbol: "⚝", 
        desc: "Мастер-число 11 — Архетип Мастер-Канала. Вы являетесь мостом между мирами и передаёте высшие знания человечеству." 
    },
    22: { 
        name: "СТРОИТЕЛЬ", 
        symbol: "⬡", 
        desc: "Мастер-число 22 — Архетип Мастер-Зодчего. Вы строите великие проекты, которые меняют мир и служат многим поколениям." 
    },
    33: { 
        name: "НАСТАВНИК", 
        symbol: "✦", 
        desc: "Мастер-число 33 — Архетип Мастер-Учителя. Вы несёте безусловную любовь и учите других через личный пример." 
    }
};

// База предсказаний
const predictionDB = {
    general: {
        positive: [
            "Энергетический фон дня исключительно благоприятен. Ваша генеративная модель синхронизирована с коллективным полем, что открывает двери для новых возможностей.",
            "Период высокой причинной безопасности. Активируются процессы самовосстановления на всех уровнях. Доверяйте интуиции.",
            "Межмозговая синхронизация усиливается. Ожидайте значимых разговоров и встреч, которые изменят ваш путь.",
            "Ваш архетип входит в фазу активной манифестации. То, о чём вы думаете, быстро воплощается в реальности.",
            "Когнитивная гибкость на пике. Мозг легко перестраивает модели, что позволяет находить нестандартные решения."
        ],
        neutral: [
            "День нейтральной трансформации. Генеративные модели перестраиваются, готовясь к новому этапу.",
            "Период калибровки предиктивных систем. Мозг адаптируется к новым условиям.",
            "Фаза консолидации. Внутри происходят структурные сдвиги, которые проявятся позже.",
            "Сбалансированный день для рутинных задач. Не время для радикальных решений."
        ],
        challenging: [
            "Возможна активация защитных механизмов психики. Это нормально — используйте для самопознания.",
            "Период когнитивного диссонанса. Старые убеждения сталкиваются с новым опытом.",
            "Фаза деконструкции. Старые структуры рушатся, освобождая место для нового."
        ]
    },
    career: {
        positive: [
            "Карьерная траектория выходит на новый виток. Ваши усилия начинают приносить плоды.",
            "Коллеги видят вас в новом свете. Репутация растёт, открываются новые возможности.",
            "Открываются скрытые ресурсы для профессионального роста. Используйте этот момент."
        ],
        neutral: [
            "Рабочий процесс требует систематизации. Наведите порядок в делах.",
            "Фаза накопления компетенций. Учитесь и готовьтесь к будущим вызовам."
        ],
        challenging: [
            "Возможны профессиональные вызовы. Используйте их как возможность для роста.",
            "Период профессиональной неопределённости. Не принимайте поспешных решений."
        ]
    },
    relations: {
        positive: [
            "Эмоциональная связь с близкими углубляется. Время для искренних разговоров.",
            "Период романтической гармонии. Наслаждайтесь моментом и укрепляйте отношения.",
            "Социальный капитал растёт. Новые знакомства могут привести к важным связям."
        ],
        neutral: [
            "Отношения требуют внимания, но без драм. Простое общение укрепит связи.",
            "Период переосмысления социальных связей. Определите, кто действительно важен."
        ],
        challenging: [
            "Возможны эмоциональные конфликты. Сохраняйте спокойствие и не реагируйте импульсивно.",
            "Период проверки отношений на прочность. Только истинные связи выдержат испытание."
        ]
    },
    health: {
        positive: [
            "Энергетический подъём — тело откликается на позитивные изменения. Отличное время для новых привычек.",
            "Иммунная система в фазе активации. Организм укрепляется и восстанавливается.",
            "Период повышенной витальности. Используйте энергию для достижения целей."
        ],
        neutral: [
            "Состояние здоровья стабильное. Поддерживайте текущий режим.",
            "Фаза поддержания формы. Не время для экспериментов."
        ],
        challenging: [
            "Возможны психосоматические проявления. Обратите внимание на эмоциональное состояние.",
            "Период уязвимости иммунной системы. Уделите внимание отдыху и восстановлению."
        ]
    },
    finance: {
        positive: [
            "Финансовый поток усиливается. Деньги приходят легче обычного.",
            "Период благоприятных финансовых решений. Инвестиции и покупки удачны.",
            "Открываются новые источники дохода. Будьте внимательны к возможностям."
        ],
        neutral: [
            "Финансовая ситуация стабильна. Планируйте бюджет на будущее.",
            "Период планирования бюджета. Не время для крупных трат."
        ],
        challenging: [
            "Возможны неожиданные расходы. Создайте финансовую подушку безопасности.",
            "Период финансового пересмотра. Проанализируйте траты и найдите оптимизацию."
        ]
    }
};

// Утилиты
function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash);
}

function seededRandom(seed) {
    let state = seed;
    return function() {
        state = (state * 9301 + 49297) % 233280;
        return state / 233280;
    };
}

function reduceToSingle(num) {
    while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
        num = String(num).split('').reduce((sum, digit) => sum + parseInt(digit), 0);
    }
    return num;
}

// Расчёт чисел
function calculateLifePath(dateStr) {
    const digits = dateStr.replace(/\D/g, '').split('').map(Number);
    const sum = digits.reduce((a, b) => a + b, 0);
    return reduceToSingle(sum);
}

function calculateDestiny(name) {
    const pythagorean = {
        'а':1,'б':2,'в':3,'г':4,'д':5,'е':6,'ё':7,'ж':8,'з':9,'и':1,'й':2,'к':3,'л':4,'м':5,'н':6,'о':7,'п':8,'р':9,'с':1,'т':2,'у':3,'ф':4,'х':5,'ц':6,'ч':7,'ш':8,'щ':9,'ъ':1,'ы':2,'ь':3,'э':4,'ю':5,'я':6,
        'a':1,'b':2,'c':3,'d':4,'e':5,'f':6,'g':7,'h':8,'i':9,'j':1,'k':2,'l':3,'m':4,'n':5,'o':6,'p':7,'q':8,'r':9,'s':1,'t':2,'u':3,'v':4,'w':5,'x':6,'y':7,'z':8
    };
    const nameLower = name.toLowerCase();
    let sum = 0;
    for (let char of nameLower) {
        if (pythagorean[char]) sum += pythagorean[char];
    }
    return reduceToSingle(sum);
}

function calculateSoul(name) {
    const vowels = ['а','е','ё','и','о','у','ы','э','ю','я','a','e','i','o','u','y'];
    const pythagorean = {
        'а':1,'е':6,'ё':7,'и':1,'о':7,'у':3,'ы':2,'э':4,'ю':5,'я':6,
        'a':1,'e':5,'i':9,'o':6,'u':3,'y':7
    };
    const nameLower = name.toLowerCase();
    let sum = 0;
    for (let char of nameLower) {
        if (vowels.includes(char) && pythagorean[char]) sum += pythagorean[char];
    }
    return reduceToSingle(sum || 1);
}

function calculateResonance(lifePath, destiny, soul) {
    const baseFrequencies = [396, 417, 528, 639, 741, 852, 963, 174, 285];
    const index = (lifePath + destiny + soul) % baseFrequencies.length;
    return baseFrequencies[index];
}

function selectPrediction(category, seed) {
    const rng = seededRandom(seed);
    const categories = predictionDB[category];
    const roll = rng();
    let pool;
    if (roll < 0.60) pool = categories.positive;
    else if (roll < 0.85) pool = categories.neutral;
    else pool = categories.challenging;
    const index = Math.floor(rng() * pool.length);
    return pool[index];
}

function generatePredictions(lifePath, destiny, soul, period) {
    const baseSeed = hashString(`${lifePath}-${destiny}-${soul}-${period}`);
    return {
        general: selectPrediction('general', baseSeed + 1),
        career: selectPrediction('career', baseSeed + 2),
        relations: selectPrediction('relations', baseSeed + 3),
        health: selectPrediction('health', baseSeed + 4),
        finance: selectPrediction('finance', baseSeed + 5)
    };
}

// Звёздное поле
function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resize();
    window.addEventListener('resize', resize);
    
    const stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            alpha: Math.random(),
            alphaSpeed: 0.005 + Math.random() * 0.01,
            color: Math.random() > 0.8 ? '#d4af37' : '#ffffff'
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(star => {
            star.alpha += star.alphaSpeed;
            if (star.alpha > 1 || star.alpha < 0) star.alphaSpeed = -star.alphaSpeed;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = star.color;
            ctx.globalAlpha = Math.abs(star.alpha);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Глобальные переменные
let currentData = null;

// Обработчики
function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const birthdate = document.getElementById('birthdate').value;
    
    if (!name || !birthdate) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }
    
    const birthtime = document.getElementById('birthtime').value || '12:00';
    const birthplace = document.getElementById('birthplace').value.trim();
    
    const lifePath = calculateLifePath(birthdate);
    const destiny = calculateDestiny(name);
    const soul = calculateSoul(name);
    const resonance = calculateResonance(lifePath, destiny, soul);
    
    const archetype = archetypes[lifePath] || archetypes[1];
    
    currentData = {
        name,
        birthdate,
        birthtime,
        birthplace,
        lifePath,
        destiny,
        soul,
        resonance,
        archetype
    };
    
    displayResults(currentData);
}

function displayResults(data) {
    document.getElementById('formSection').style.display = 'none';
    document.getElementById('resultsSection').classList.add('active');
    
    document.getElementById('userName').textContent = data.name;
    document.getElementById('archetypeSymbol').textContent = data.archetype.symbol;
    document.getElementById('archetypeName').textContent = data.archetype.name;
    document.getElementById('archetypeDesc').textContent = data.archetype.desc;
    
    document.getElementById('lifePathNumber').textContent = data.lifePath;
    document.getElementById('destinyNumber').textContent = data.destiny;
    document.getElementById('soulNumber').textContent = data.soul;
    document.getElementById('resonanceFreq').textContent = data.resonance + ' Гц';
    
    updatePredictions('today');
    
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

function updatePredictions(period) {
    if (!currentData) return;
    
    const predictions = generatePredictions(
        currentData.lifePath,
        currentData.destiny,
        currentData.soul,
        period
    );
    
    document.getElementById('generalText').textContent = predictions.general;
    document.getElementById('careerText').textContent = predictions.career;
    document.getElementById('relationsText').textContent = predictions.relations;
    document.getElementById('healthText').textContent = predictions.health;
    document.getElementById('financeText').textContent = predictions.finance;
}

function handlePeriodChange(e) {
    if (e.target.classList.contains('period-btn')) {
        document.querySelectorAll('.period-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        updatePredictions(e.target.dataset.period);
    }
}

function handleNewCalc() {
    document.getElementById('formSection').style.display = 'block';
    document.getElementById('resultsSection').classList.remove('active');
    document.getElementById('formSection').scrollIntoView({ behavior: 'smooth' });
}

function openModal() {
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = '';
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, инициализация...');
    
    initStarfield();
    
    const form = document.getElementById('birthForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
        console.log('Форма инициализирована');
    }
    
    const periodButtons = document.getElementById('periodButtons');
    if (periodButtons) {
        periodButtons.addEventListener('click', handlePeriodChange);
        console.log('Кнопки периодов инициализированы');
    }
    
    const newCalcBtn = document.getElementById('newCalcBtn');
    if (newCalcBtn) {
        newCalcBtn.addEventListener('click', handleNewCalc);
        console.log('Кнопка нового расчёта инициализирована');
    }
    
    const ctaButton = document.getElementById('ctaButton');
    if (ctaButton) {
        ctaButton.addEventListener('click', openModal);
        console.log('CTA кнопка инициализирована');
    }
    
    const modalClose = document.getElementById('modalClose');
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
        console.log('Кнопка закрытия модалки инициализирована');
    }
    
    const modalBuyBtn = document.getElementById('modalBuyBtn');
    if (modalBuyBtn) {
        modalBuyBtn.addEventListener('click', function() {
            window.open('https://lava.top', '_blank');
        });
        console.log('Кнопка покупки инициализирована');
    }
    
    const modal = document.getElementById('modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target.id === 'modal') closeModal();
        });
        console.log('Модалка инициализирована');
    }
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal();
    });
    
    const grimoireLink = document.getElementById('grimoireLink');
    if (grimoireLink) {
        grimoireLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://lava.top', '_blank');
        });
        console.log('Ссылка Гримуара инициализирована');
    }
    
    const clubLink = document.getElementById('clubLink');
    if (clubLink) {
        clubLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://app.lava.top/samaelblackart', '_blank');
        });
        console.log('Ссылка Клуба инициализирована');
    }
    
    const today = new Date().toISOString().split('T')[0];
    const birthdateInput = document.getElementById('birthdate');
    if (birthdateInput) {
        birthdateInput.setAttribute('max', today);
        console.log('Дата ограничена');
    }
    
    console.log('Инициализация завершена');
});