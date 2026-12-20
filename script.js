/* ============================================================ */
/* БЛОК 1: ИМИТАЦИЯ БАЗЫ ДАННЫХ (localStorage) */
/* ============================================================ */
// Очистка старой памяти при самом первом запуске, чтобы не было конфликтов
if (!localStorage.getItem('version_2')) {
    localStorage.clear();
    localStorage.setItem('version_2', 'true');
}
// Функция загружает список всех пользователей из памяти браузера
function getUsersDB() {
    const usersStr = localStorage.getItem('users'); // Пытаемся взять строку по ключу 'users'
    return usersStr ? JSON.parse(usersStr) : [];    // Если есть — превращаем в массив, если нет — пустой массив
}
// Функция сохраняет список пользователей в память
function saveUsersDB(usersArray) {
    localStorage.setItem('users', JSON.stringify(usersArray)); 
}
// Функция загружает напоминания
function getRemindersDB() {
    const remStr = localStorage.getItem('reminders');
    if (!remStr) {
        // Если напоминаний еще нет, создаем базовые (праздники для всех)
        const defaultReminders = [
            { id: 1, date: "2026-11-29", name: "День матери", user: "all" },
            { id: 2, date: "2026-10-18", name: "День отца", user: "all" },
            { id: 3, date: "2027-01-01", name: "Новый год", user: "all" }
        ];
        // Возвращаем базовый список
        return defaultReminders; 
    }
    return JSON.parse(remStr);
}
// Функция сохраняет напоминания
function saveRemindersDB(remindersArray) {
    localStorage.setItem('reminders', JSON.stringify(remindersArray));
}
/* ============================================================ */
/* БЛОК 2: БАЗА ТОВАРОВ И ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ */
/* ============================================================ */
// Массив всех товаров. 
const products = [
    { id: 1, title: "Подарочный набор Compliment edition (приправа для кофе и выпечки Корица-карамель 1 шт, Пряные ягоды 1 шт, Шоколад-айриш крим 1 шт)", price: 1228, gender: "any", target: ["mother", "father", "colleague", "friend"], img: "https://ir.ozone.ru/s3/multimedia-1-f/wc1000/21833887479.jpg", desc: "Отличный набор для любителей кофе.", link: "https://www.ozon.ru/product/podarochnyy-nabor-compliment-edition-priprava-dlya-kofe-i-vypechki-koritsa-karamel-1-sht-pryanye-1897332453/?at=1mut1-slqy1R8INZHPrO8UqgKqML_0B5&sh=K8yCaqmbGg" },
    { id: 2, title: "Бутылка для воды Aura Helle спортивная детская из Тритана", price: 881, gender: "male", target: ["father", "friend", "colleague"], img: "https://ir.ozone.ru/s3/multimedia-1-t/wc1000/22062077669.jpg", desc: "Удобная бутылка для тренировок.", link: "https://www.ozon.ru/product/butylka-dlya-vody-aura-helle-sportivnaya-detskaya-iz-tritana-5277085315/?at=1mut1_zMxOX_ewHQxBfQaMiFfVb1Ri01&sh=K8yCar4qCg" },
    { id: 3, title: "Косметичка", price: 1000, gender: "female", target: ["mother", "friend", "colleague"], img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=400", desc: "Стильная косметичка для девушки.", link: "https://www.ozon.ru/" },
    { id: 4, title: "Книга 'Бестселлер'", price: 800, gender: "any", target: ["mother", "father", "friend", "colleague"], img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400", desc: "Интересная книга.", link: "https://www.litres.ru/" },
    { id: 5, title: "Наушники беспроводные", price: 1100, gender: "any", target: ["friend", "colleague"], img: "https://ir.ozone.ru/s3/multimedia-1-y/wc1000/9824443198.jpg", desc: "Беспроводные наушники.", link: "https://www.ozon.ru/product/naushniki-besprovodnye-6091505355/?at=1mut1MOn6jaHwNlkZQMS0I-OoExjW8Zb&sh=K8yCagnOFQ" },
    { id: 6, title: "Шарф KOKALARSON Женский,ручная работа,100%шерсть", price: 5000, gender: "female", target: ["mother", "friend"], img: "https://ir.ozone.ru/s3/multimedia-1-s/wc1000/21943757584.jpg", desc: "Теплый и уютный шарф.", link: "https://ozon.ru/t/p8MjjNF" },
    { id: 7, title: "Набор инструментов", price: 4700, gender: "male", target: ["father", "friend"], img: "https://ir.ozone.ru/s3/multimedia-1-t/wc1000/13881371177.jpg", desc: "Для домашнего мастера.", link: "https://ozon.ru/t/QGAaZwI" },
    { id: 8, title: "Сертификат в СПА", price: 3000, gender: "female", target: ["mother", "friend"], img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400", desc: "Расслабляющий день.", link: "https://share.google/aL8ljUbQAKXZm5JHH" },
    { id: 9, title: "Термокружка", price: 800, gender: "any", target: ["father", "colleague", "friend"], img: "https://ir.ozone.ru/s3/multimedia-1-r/wc1000/20916186759.jpg", desc: "Удобная термокружка для горячих напитков на работе.", link: "https://ozon.ru/t/bmORNBZ" },
    { id: 10, title: "Плед", price: 2700, gender: "female", target: ["mother", "friend"], img: "https://ir.ozone.ru/s3/multimedia-1-0/wc1000/20697960204.jpg", desc: "Очень уютный плед, в котором можно ходить.", link: "https://ozon.ru/t/7EATROm" },
    { id: 11, title: "Настольная игра", price: 2800, gender: "any", target: ["friend", "colleague", "father"], img: "https://ir.ozone.ru/s3/multimedia-1-y/wc1000/7977821434.jpg", desc: "Веселая игра для компании на вечер.", link: "https://ozon.ru/t/TUyQypD" },
    { id: 12, title: "Портативная колонка", price: 1700, gender: "male", target: ["friend", "colleague"], img: "https://ir.ozone.ru/s3/multimedia-1-w/wc1000/13154123768.jpg", desc: "Компактная колонка с хорошим звуком для прогулок.", link: "https://ozon.ru/t/WAFOpNs" },
    { id: 13, title: "Набор для ухода за лицом", price: 1500, gender: "female", target: ["mother", "colleague", "friend"], img: "https://ir.ozone.ru/s3/multimedia-1-p/wc1000/11099609125.jpg", desc: "Набор косметики для здоровой и сияющей кожи.", link: "https://ozon.ru/t/azM9rGa" },
    { id: 14, title: "Блокнот и ручка премиум", price: 1000, gender: "any", target: ["colleague", "father"], img: "https://ir.ozone.ru/s3/multimedia-1-e/wc1000/15107350982.jpg", desc: "Стильный блокнот для записей и планирования.", link: "https://ozon.ru/t/7EAmH6W" },
    { id: 15, title: "Парфюмерный набор", price: 800, gender: "male", target: ["father", "friend"], img: "https://ir.ozone.ru/s3/multimedia-1-v/wc1000/21451903267.jpg", desc: "Набор мужских ароматов для повседневного использования.", link: "https://ozon.ru/t/g5UjFlB" },
    { id: 16, title: "Сертификат на массаж", price: 5000, gender: "any", target: ["friend", "colleague", "mother", "father"], img: "https://static.tildacdn.com/stor3638-3665-4431-b163-306262636638/27151579.jpg", desc: "Сертификат на расслабляющий массаж.", link: "https://share.google/knewWxfFDKekmXCzy" },
    { id: 17, title: "Подарочный сертификат-открытка Ozon (1000), деловой стиль", price: 1099, gender: "male", target: ["friend", "colleague", "father"], img: "https://ir.ozone.ru/s3/multimedia-1-m/wc1000/15074636386.jpg", desc: "Универсальный подарок для мужчины. Можно выбрать разные номиналы.", link: "https://www.ozon.ru/product/podarochnyy-sertifikat-otkrytka-ozon-1000-delovoy-stil-a5-4474518913/?at=1mqt1ZM5c7Qd-J66WRbPGEIYv3RXovmI&abt_att=1&origin_referer=www.ozon.ru&captchaDone=true&sh=K8yCakTwjA" },
    { id: 18, title: "Подарочный сертификат-открытка Ozon (1000), цветочная композиция", price: 1099, gender: "female", target: ["friend", "colleague", "mother"], img: "https://ir.ozone.ru/s3/multimedia-1-m/wc1000/15074636638.jpg", desc: "Универсальный подарок для женщины. Можно выбрать разные номиналы.", link: "https://www.ozon.ru/product/podarochnyy-sertifikat-otkrytka-ozon-1000-tsvetochnaya-kompozitsiya-a5-4474521559/?at=1mqt1PeSc-yrMuQn848dFGYMgGTCAOQP&from_sku=5370486719&oos_search=false&sh=K8yCanbpGA" },
    { id: 19, title: "Кулинарный шедевр за 30 минут. 300 рецептов превосходных блюд. Эксклюзивное подарочное издание. Роскошное оформление", price: 525, gender: "female", target: ["friend", "colleague", "mother"], img: "https://ir.ozone.ru/s3/multimedia-n/wc1000/6356491499.jpg", desc: "Универсальный подарок для женщины.", link: "https://www.ozon.ru/product/kulinarnyy-shedevr-za-30-minut-300-retseptov-prevoshodnyh-blyud-eksklyuzivnoe-podarochnoe-1440296469/?sh=K8yCakXsXw" }
];
// Переменные состояния
// [СР7] Исправление 2: избранное сохраняется в браузере
function loadFavorites() {
    try { return JSON.parse(localStorage.getItem('favorites')) || []; }
    catch (e) { return []; }
}
function saveFavorites() {
    localStorage.setItem('favorites', JSON.stringify(favorites));
}
let favorites = loadFavorites();
let favUnchecked = [];   // товары, у которых снята галочка «Учесть в сумме»              
let currentScreen = 'screen-home'; 
let currentProductId = null;     
let previousScreen = 'screen-home'; 
let userAnswers = { target: "", occasion: "", interests: "", budget: 999999 }; 
let currentUser = null;          
/* ============================================================ */
/* БЛОК 3: НАВИГАЦИЯ И АВТОРИЗАЦИЯ */
/* ============================================================ */
function showScreen(screenId) {
    if (screenId === 'screen-product') {
        previousScreen = currentScreen;
    }
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.target === screenId) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    if (screenId === 'screen-survey' && surveyDone) { surveyStep = 1; surveyAnswers = {}; surveyDone = false; userAnswers = { target: "", occasion: "", interests: "", budget: 999999 }; renderSurvey(); }
    if (screenId === 'screen-favorites') renderFavorites();
    // [СР7] Исправление 1: при возврате на главную применяем текущие фильтры, а не сбрасываем
    if (screenId === 'screen-home') applyFilters();
    
    if (screenId === 'screen-reminders') {
        renderReminders();
        document.getElementById('reminders-warning').style.display = currentUser ? 'none' : 'block';
    }
    
    currentScreen = screenId;
}
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => showScreen(btn.dataset.target));
});
function goBack() { 
    showScreen(previousScreen); 
}
function login() {
    const loginInput = document.getElementById('auth-login').value.trim();
    const passInput = document.getElementById('auth-password').value.trim();
    if (!loginInput || !passInput) { 
        alert('Введите логин и пароль!'); 
        return; 
    }
    let users = getUsersDB(); 
    let existingUser = users.find(u => u.login === loginInput); 
    if (existingUser) {
        if (existingUser.password !== passInput) {
            alert('Неверный пароль!');
            return;
        }
        alert(`С возвращением, ${existingUser.login}!`);
    } else {
        users.push({ login: loginInput, password: passInput });
        saveUsersDB(users); 
        alert(`Аккаунт ${loginInput} успешно создан!`);
    }
    currentUser = loginInput; 
    localStorage.setItem('giftCurrentUser', currentUser); 
    updateAuthUI(); 
    showScreen('screen-home'); 
}
function logout() {
    currentUser = null;
    localStorage.removeItem('giftCurrentUser'); 
    updateAuthUI();
    showScreen('screen-home');
}
function updateAuthUI() {
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const greeting = document.getElementById('user-greeting');
    if (currentUser) {
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
        greeting.style.display = 'inline-block';
        greeting.innerText = `Привет, ${currentUser}`;
    } else {
        loginBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
        greeting.style.display = 'none';
    }
}
/* ============================================================ */
/* БЛОК 4: КАТАЛОГ И ФИЛЬТРЫ */
/* ============================================================ */
function renderCatalog(items) {
    const grid = document.getElementById('catalog-grid');
    grid.innerHTML = ''; 
    if (items.length === 0) { 
        grid.innerHTML = '<p>Ничего не найдено.</p>'; 
        document.getElementById('found-count').innerText = 0; // [СР7] счётчик тоже обнуляется
        return; 
    }
    items.forEach(product => {
        const isFav = favorites.includes(product.id); 
        grid.innerHTML += `
            <div class="product-card">
                <div class="product-image-container"><img src="${product.img}" alt="${product.title}"></div>
                <h3>${product.title}</h3>
                <div class="product-price">${product.price} ₽</div>
                <div class="card-actions">
                    <button class="btn-primary" onclick="openProduct(${product.id})">Купить</button>
                    <button class="btn-heart ${isFav ? 'active' : ''}" onclick="toggleFavorite(${product.id})">${isFav ? '♥' : '♡'}</button>
                </div>
            </div>
        `;
    });
    document.getElementById('found-count').innerText = items.length; 
}
function applyFilters() {
    const min = parseInt(document.getElementById('filter-price-min').value) || 0;
    const max = parseInt(document.getElementById('filter-price-max').value) || Infinity;
    const gender = document.getElementById('filter-gender').value;
    const filtered = products.filter(p => {
        const matchPrice = p.price >= min && p.price <= max;
        const matchGender = gender === 'any' || p.gender === gender || p.gender === 'any';
        return matchPrice && matchGender;
    });
    
    renderCatalog(filtered); 
}
function resetFilters() {
    document.getElementById('filter-price-min').value = '';
    document.getElementById('filter-price-max').value = '';
    document.getElementById('filter-gender').value = 'any';
    renderCatalog(products); 
}
/* ============================================================ */
/* БЛОК 5: ИЗБРАННОЕ */
/* ============================================================ */
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        favUnchecked = favUnchecked.filter(favId => favId !== id);
    } else {
        favorites.push(id);
    }
    
    saveFavorites();
    if (currentScreen === 'screen-home') applyFilters(); // [СР7] сердечко не сбрасывает фильтры
    if (currentScreen === 'screen-favorites') renderFavorites();
    
    if (currentProductId === id) {
        const favBtn = document.getElementById('detail-fav-btn');
        const isFav = favorites.includes(id);
        favBtn.classList.toggle('active', isFav);
        favBtn.innerText = isFav ? '♥' : '♡';
    }
}
function toggleFavSelected(id) {
    if (favUnchecked.includes(id)) favUnchecked = favUnchecked.filter(x => x !== id);
    else favUnchecked.push(id);
    renderFavorites();
}

function renderFavorites() {
    const grid = document.getElementById('favorites-grid');
    const favProducts = products.filter(p => favorites.includes(p.id));

    if (favProducts.length === 0) {
        grid.innerHTML = '<p style="font-size: 18px; color: #777;">В избранном пока пусто.</p>';
    } else {
        grid.innerHTML = favProducts.map(product => `
            <div class="product-card">
                <div class="product-image-container"><img src="${product.img}" alt="${product.title}"></div>
                <h3>${product.title}</h3>
                <div class="product-price">${product.price} ₽</div>
                <label class="fav-check"><input type="checkbox" ${favUnchecked.includes(product.id) ? '' : 'checked'} onchange="toggleFavSelected(${product.id})"> Учесть в сумме</label>
                <div class="card-actions">
                    <button class="btn-primary" onclick="openProduct(${product.id})">Купить</button>
                    <button class="btn-outline" onclick="toggleFavorite(${product.id})">Удалить</button>
                </div>
            </div>
        `).join('');
    }

    // [СР7] Считаем только отмеченные галочкой подарки; «из N» — число избранных, а не всего каталога
    const selected = favProducts.filter(p => !favUnchecked.includes(p.id));
    const totalPrice = selected.reduce((sum, p) => sum + p.price, 0);
    document.getElementById('fav-count').innerText = selected.length;
    document.getElementById('fav-total').innerText = favProducts.length;
    document.getElementById('fav-total-price').innerText = totalPrice + ' ₽';
}

/* ============================================================ */
/* БЛОК 6: ДЕТАЛЬНАЯ КАРТОЧКА ТОВАРА */
/* ============================================================ */
function openProduct(id) {
    const product = products.find(p => p.id === id); 
    currentProductId = id;
    
    document.getElementById('detail-title').innerText = product.title;
    document.getElementById('detail-price').innerText = product.price + ' ₽';
    document.getElementById('detail-desc').innerText = product.desc;
    document.getElementById('detail-img').src = product.img;
    document.getElementById('detail-marketplace-link').href = product.link;
    
    const favBtn = document.getElementById('detail-fav-btn');
    const isFav = favorites.includes(id);
    favBtn.classList.toggle('active', isFav);
    favBtn.innerText = isFav ? '♥' : '♡';
    showScreen('screen-product');
}
function toggleDetailFavorite() { 
    toggleFavorite(currentProductId); 
}
/* ============================================================ */
/* БЛОК 7: ОПРОС */
/* ============================================================ */
let surveyStep = 1;
let surveyAnswers = {};   // [СР7] Исправление 3: запоминаем ответ на каждом шаге
let surveyDone = false; 
const surveyData = [
    { question: "1. Кому вы выбираете подарок?", options: [{ text: "Маме", value: "mother" }, { text: "Папе", value: "father" }, { text: "Другу", value: "friend" }, { text: "Коллеге", value: "colleague" }] },
    { question: "2. Какой повод?", options: [{ text: "День рождения", value: "birthday" }, { text: "Новый год", value: "newyear" }, { text: "8 марта", value: "march8" }, { text: "Просто так", value: "justbecause" }] },
    { question: "3. Интересы?", options: [{ text: "Спорт", value: "спорт" }, { text: "Книги", value: "книги" }, { text: "Красота", value: "красота" }, { text: "Технологии", value: "технологии" }] },
    { question: "4. Бюджет?", options: [{ text: "До 1 000 ₽", value: 1000 }, { text: "1 000–3 000 ₽", value: 3000 }, { text: "3 000–5 000 ₽", value: 5000 }, { text: "Более 5 000 ₽", value: 999999 }] }
];
function renderSurvey() {
    const data = surveyData[surveyStep - 1]; 
    
    document.getElementById('survey-step-num').innerText = surveyStep;
    document.getElementById('survey-question-text').innerText = data.question;
    document.getElementById('survey-progress-fill').style.width = (surveyStep / 4 * 100) + '%';
    
    const optionsList = document.getElementById('survey-options-list');
    optionsList.innerHTML = '';
    data.options.forEach(opt => {
        optionsList.innerHTML += `<label class="option-item"><input type="radio" name="survey" value="${opt.value}" ${String(surveyAnswers[surveyStep]) === String(opt.value) ? 'checked' : ''} onchange="saveAnswer(${surveyStep}, '${opt.value}')"> ${opt.text}</label>`;
    });
    
    document.getElementById('survey-next-btn').innerText = surveyStep === 4 ? "Подобрать" : "Далее";
}
function saveAnswer(step, value) {
    surveyAnswers[step] = value;
    if (step === 1) userAnswers.target = value;
    if (step === 2) userAnswers.occasion = value;
    if (step === 3) userAnswers.interests = value;
    if (step === 4) userAnswers.budget = parseInt(value); 
}
function nextSurveyStep() {
    let isChecked = document.querySelector('input[name="survey"]:checked');
    if (!isChecked) { 
        alert("Выберите вариант!"); 
        return; 
    }
    if (surveyStep < 4) { 
        surveyStep++; 
        renderSurvey(); 
    } else { 
        surveyDone = true;
        showScreen('screen-results'); 
        renderResultsWithFilter(); 
    }
}
// Начать опрос заново
function restartSurvey() {
    surveyStep = 1;
    surveyAnswers = {};
    surveyDone = false;
    userAnswers = { target: "", occasion: "", interests: "", budget: 999999 };
    renderSurvey();
    showScreen('screen-survey');
}

function prevSurveyStep() {
    if (surveyStep > 1) { 
        surveyStep--; 
        renderSurvey(); 
    } else { 
        showScreen('screen-home'); 
    }
}
function renderResultsWithFilter() {
    const grid = document.getElementById('results-grid');
    grid.innerHTML = '';
    
    const matched = products.filter(p => {
        const matchTarget = p.target.includes(userAnswers.target);
        const matchBudget = p.price <= userAnswers.budget;
        return matchTarget && matchBudget;
    });
    if (matched.length === 0) {
        grid.innerHTML = '<p>Ничего не найдено. Попробуйте изменить бюджет.</p>';
    } else {
        matched.forEach(product => {
            grid.innerHTML += `
                <div class="product-card">
                    <div class="product-image-container"><img src="${product.img}" alt="${product.title}"></div>
                    <h3>${product.title}</h3>
                    <div class="product-price">${product.price} ₽</div>
                    <button class="btn-primary" onclick="openProduct(${product.id})">Купить</button>
                </div>
            `;
        });
    }
}
/* ============================================================ */
/* БЛОК 8: НАПОМИНАНИЯ */
/* ============================================================ */
function renderReminders() {
    const list = document.getElementById('reminders-list');
    list.innerHTML = '';
    
    let allReminders = getRemindersDB(); 
    
    const userReminders = allReminders.filter(rem => rem.user === "all" || rem.user === currentUser);
    userReminders.forEach(rem => {
        const dateParts = rem.date.split('-');
        const formattedDate = `${dateParts[2]}.${dateParts[1]}.${dateParts[0]}`;
        
        list.innerHTML += `
            <li>
                <span><strong>${formattedDate}</strong> — ${rem.name}</span>
                <button class="btn-delete-reminder" onclick="deleteReminder(${rem.id})" title="Удалить">✖</button>
            </li>
        `;
    });
}
function addReminder() {
    if (!currentUser) {
        alert('Войдите в аккаунт, чтобы добавлять напоминания!');
        showScreen('screen-auth');
        return;
    }
    const name = document.getElementById('reminder-name').value;
    const date = document.getElementById('reminder-date').value;
    if (!name || !date) { 
        alert('Заполните название и дату!'); 
        return; 
    }
    let allReminders = getRemindersDB(); 
    allReminders.push({ id: Date.now(), date: date, name: name, user: currentUser });
    saveRemindersDB(allReminders); 
    
    renderReminders(); 
    
    document.getElementById('reminder-name').value = '';
    document.getElementById('reminder-date').value = '';
}
function deleteReminder(id) {
    let allReminders = getRemindersDB();
    allReminders = allReminders.filter(rem => rem.id !== id); 
    saveRemindersDB(allReminders);
    renderReminders();
}
/* ============================================================ */
/* БЛОК 9: ЗАПУСК */
/* ============================================================ */
function init() {
    const savedUser = localStorage.getItem('giftCurrentUser');
    if (savedUser) {
        currentUser = savedUser;
    }
    
    updateAuthUI(); 
    renderCatalog(products); 
    renderSurvey();          
    renderReminders();       
}
init();
