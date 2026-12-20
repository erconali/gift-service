<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <!-- Кодировка UTF-8 -->
    
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Настройка для мобильных устройств (масштабирование) -->
    
    <title>Сервис подбора подарков</title>
    <!-- Название вкладки в браузере -->
    
    <link rel="stylesheet" href="style.css">
    <!-- Подключаем файл стилей -->
</head>
<body>
    <!-- ============================================================ -->
    <!-- ШАПКА САЙТА -->
    <!-- ============================================================ -->
    <header class="navbar">
        <div class="logo">Gift</div>
        <!-- Логотип -->
        
        <nav class="nav-links">
            <!-- Кнопки навигации -->
            <button class="nav-btn active" data-target="screen-home">Главная</button>
            <button class="nav-btn" data-target="screen-favorites">Избранное</button>
            <button class="nav-btn" data-target="screen-survey">Опрос</button>
            <button class="nav-btn" data-target="screen-reminders">Напоминания</button>
            
            <!-- Блок авторизации -->
            <div id="auth-status" style="margin-left: 20px;">
                <button class="btn-outline" onclick="showScreen('screen-auth')" id="login-btn">Войти</button>
                <span id="user-greeting" style="display:none; font-weight:bold; margin-right: 10px; color: white;"></span>
                <button class="btn-outline" onclick="logout()" id="logout-btn" style="display:none;">Выйти</button>
            </div>
        </nav>
    </header>
    <main id="app-container">
    <!-- Основной контейнер для всех экранов -->
        <!-- ======================================================== -->
        <!-- ЭКРАН: АВТОРИЗАЦИЯ -->
        <!-- ======================================================== -->
        <section id="screen-auth" class="screen">
            <div class="auth-container">
                <h1>Вход в аккаунт</h1>
                <p>Войдите, чтобы сохранять напоминания!</p>
                
                <!-- Поля для ввода логина и пароля -->
                <input type="text" id="auth-login" placeholder="Логин">
                <input type="password" id="auth-password" placeholder="Пароль">
                
                <!-- Кнопка вызывает функцию login() из script.js -->
                <button class="btn-primary" onclick="login()">Войти / Зарегистрироваться</button>
                
                <!-- Кнопка для возврата на главную без входа -->
                <button class="btn-outline" onclick="showScreen('screen-home')" style="margin-top: 10px;">Продолжить без входа</button>
            </div>
        </section>
        <!-- ======================================================== -->
        <!-- ЭКРАН 1: ГЛАВНАЯ -->
        <!-- ======================================================== -->
        <section id="screen-home" class="screen active">
        <!-- Класс active означает, что этот экран виден по умолчанию -->
            
            <!-- Панель фильтров -->
            <div class="filters-panel">
                <div class="filter-group">
                    <label>Цена от: <input type="number" id="filter-price-min" placeholder="0"></label>
                    <label>до: <input type="number" id="filter-price-max" placeholder="5000"></label>
                </div>
                
                <div class="filter-group">
                    <label>Пол: 
                        <!-- Выпадающий список для выбора пола -->
                        <select id="filter-gender">
                            <option value="any">Любой</option>
                            <option value="male">Мужской</option>
                            <option value="female">Женский</option>
                        </select>
                    </label>
                </div>
                
                <div class="filter-actions">
                    <button class="btn-primary" onclick="applyFilters()">Найти</button>
                    <button class="btn-outline" onclick="resetFilters()">Сбросить</button>
                </div>
                
                <!-- Счетчик найденных товаров -->
                <div class="filter-results">Найдено: <span id="found-count">0</span></div>
            </div>
            
            <!-- Сетка карточек (пустая) -->
            <div class="products-grid" id="catalog-grid"></div>
        </section>
        <!-- ======================================================== -->
        <!-- ЭКРАН 2: ИЗБРАННОЕ -->
        <!-- ======================================================== -->
        <section id="screen-favorites" class="screen">
            <div class="favorites-header">
                <h1>Избранное</h1>
                <div class="favorites-summary">
                    <!-- Счетчик выбранных товаров -->
                    <p>Выбрано: <span id="fav-count">0</span> из <span id="fav-total">0</span></p>
                    <!-- Общая стоимость -->
                    <p>Общая стоимость: <strong id="fav-total-price">0 ₽</strong></p>
                </div>
            </div>
            <!-- Сетка для избранных товаров (заполняется JS) -->
            <div class="products-grid" id="favorites-grid"></div>
        </section>
        <!-- ======================================================== -->
        <!-- ЭКРАНЫ 3 и 4: ОПРОС -->
        <!-- ======================================================== -->
        <section id="screen-survey" class="screen">
            <div class="survey-container">
                <!-- Шкала прогресса -->
                <div class="survey-progress">
                    <h2>Шаг <span id="survey-step-num">1</span> из 4</h2>
                    <div class="progress-bar">
                        <!-- Зеленая полоска, ширина которой меняется на 25% -->
                        <div class="progress-fill" id="survey-progress-fill" style="width: 25%;"></div>
                    </div>
                </div>
                
                <!-- Текст вопроса (меняется через JS) -->
                <div class="survey-question" id="survey-question-text"></div>
                
                <!-- Варианты ответов (через JS) -->
                <div class="survey-options" id="survey-options-list"></div>
                
                <!-- Кнопки управления опросом -->
                <div class="survey-controls">
                    <button class="btn-outline" onclick="prevSurveyStep()">Назад</button>
                    <button class="btn-primary" id="survey-next-btn" onclick="nextSurveyStep()">Далее</button>
                </div>
            </div>
        </section>
        <!-- ======================================================== -->
        <!-- ЭКРАН 5: РЕЗУЛЬТАТЫ ПОДБОРА -->
        <!-- ======================================================== -->
        <section id="screen-results" class="screen">
            <h1>Результаты подбора</h1>
            <p>Подарки, подобранные по вашим ответам</p>
            <!-- [СР7] Кнопка повторного прохождения опроса — вверху страницы -->
            <button class="btn-outline" onclick="restartSurvey()">Пройти опрос заново</button>
            <!-- Сюда JS выведет отфильтрованные товары -->
            <div class="products-grid" id="results-grid"></div>
            <!-- Кнопка возврата на главную -->
            <button class="btn-outline" onclick="showScreen('screen-home')">Вернуться на главную</button>
        </section>
        <!-- ======================================================== -->
        <!-- ЭКРАН 6: НАПОМИНАНИЯ -->
        <!-- ======================================================== -->
        <section id="screen-reminders" class="screen">
            <h1>Ближайшие праздники</h1>
            
            <!-- Предупреждение для неавторизованных (цвет - зеленый)-->
            <div id="reminders-warning" style="display:none; color: rgb(18, 161, 47); margin-bottom: 20px;">
                Войдите в аккаунт, чтобы сохранять напоминания!
            </div>
            
            <!-- Список напоминаний (заполняется через JS) -->
            <ul class="reminders-list" id="reminders-list"></ul>
            <h2>Добавить напоминание</h2>
            <div class="add-reminder-form">
                <!-- Поле для названия праздника -->
                <input type="text" id="reminder-name" placeholder="Например, день рождения друга">
                <!-- Поле для выбора даты (встроенный календарь) -->
                <input type="date" id="reminder-date">
                <!-- Кнопка добавления -->
                <button class="btn-primary" onclick="addReminder()">Добавить</button>
            </div>
        </section>
        <!-- ======================================================== -->
        <!-- ЭКРАН 7: ДЕТАЛЬНАЯ КАРТОЧКА ТОВАРА -->
        <!-- ======================================================== -->
        <section id="screen-product" class="screen">
            <!-- Кнопка "Назад" (возвращает на предыдущий экран) -->
            <button class="btn-outline" onclick="goBack()" style="margin-bottom: 20px;">Назад</button>
            
            <div class="product-detail-container">
                <!-- Большая картинка товара -->
                <div class="product-image-large">
                    <img id="detail-img" src="" alt="Подарок">
                </div>
                
                <div class="product-info">
                    <!-- Название, описание и цена (заполняются через JS) -->
                    <h1 id="detail-title">Название подарка</h1>
                    <p id="detail-desc">Описание подарка...</p>
                    <h2 id="detail-price">2 500 ₽</h2>
                    
                    <div class="detail-actions">
                        <!-- Ссылка на маркетплейс (href меняется через JS) -->
                        <a href="#" id="detail-marketplace-link" target="_blank" class="btn-primary btn-link">Купить на маркетплейсе</a>
                        <!-- Кнопка-сердечко для добавления в избранное -->
                        <button class="btn-heart" id="detail-fav-btn" onclick="toggleDetailFavorite()">♡</button>
                    </div>
                </div>
            </div>
        </section>
    </main>
    <script src="script.js"></script>
    <!-- Подключаем JavaScript в самом конце, чтобы HTML уже был загружен -->
</body>
</html>
