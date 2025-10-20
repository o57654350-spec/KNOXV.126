// بيانات التطبيق
const appData = {
    username: "KNOX",
    password: "aziz@115",
    features: [
        { name: "AimBot", enabled: false },
        { name: "AimAssist", enabled: false },
        { name: "AimLock", enabled: false },
        { name: "SilentAim", enabled: false },
        { name: "TriggerBot", enabled: false },
        { name: "BoxESP", enabled: false },
        { name: "NameESP", enabled: false },
        { name: "HealthESP", enabled: false },
        { name: "GodMode", enabled: false },
        { name: "NoRecoil", enabled: false },
        { name: "SpeedHack", enabled: false },
        { name: "Fly", enabled: false },
        { name: "AI Detection", enabled: false },
        { name: "Wallhack", enabled: false },
        { name: "NoClip", enabled: false }
    ],
    apps: [
        { name: "لعبة 1", icon: "fa-gamepad", type: "game", url: "https://example.com/game1" },
        { name: "لعبة 2", icon: "fa-dice", type: "game", url: "https://example.com/game2" },
        { name: "لعبة 3", icon: "fa-chess", type: "game", url: "https://example.com/game3" },
        { name: "المتصفح", icon: "fa-globe", type: "browser" },
        { name: "المتجر", icon: "fa-shopping-bag", type: "store" },
        { name: "المدير", icon: "fa-terminal", type: "manager" },
        { name: "الدعم الفني", icon: "fa-robot", type: "support" },
        { name: "الإعدادات", icon: "fa-cog", type: "settings" },
        { name: "التخصيص", icon: "fa-palette", type: "customize" },
        { name: "الملفات", icon: "fa-folder", type: "files" },
        { name: "المكتبة", icon: "fa-photo-video", type: "library" },
        { name: "الكاميرا", icon: "fa-camera", type: "camera" }
    ],
    storeItems: [
        { name: "لعبة الأكشن", desc: "لعبة أكشن مشوقة بمستويات صعبة", icon: "fa-gamepad", price: "مجاني" },
        { name: "لعبة الألغاز", desc: "تحدي عقلي مع ألغاز متنوعة", icon: "fa-puzzle-piece", price: "مجاني" },
        { name: "سباق السيارات", desc: "سباق سيارات بجرافيك واقعي", icon: "fa-car", price: "2.99$" },
        { name: "كرة القدم", desc: "مباريات كرة قدم واقعية", icon: "fa-futbol", price: "1.99$" },
        { name: "تطبيق الموسيقى", desc: "استمع إلى أفضل الموسيقى", icon: "fa-music", price: "مجاني" },
        { name: "تطبيق الفيديو", desc: "شاهد مقاطع الفيديو المفضلة", icon: "fa-video", price: "مجاني" }
    ],
    supportMessages: [
        "مرحبًا! أنا مساعد VIPER KNOX. كيف يمكنني مساعدتك؟",
        "يمكنني مساعدتك في إعدادات التطبيق والميزات المتقدمة.",
        "هل تواجه مشكلة في تفعيل إحدى الميزات؟",
        "يمكنك استخدام مدير الأوامر لتشغيل سكريبتات Lua مخصصة.",
        "تأكد من تفعيل صلاحية 'الظهور فوق التطبيقات' لأفضل تجربة.",
        "فقدانك لي ماذا؟ لا تتدخل وتستمتع!",
        "لا تتوقف عن اللعب!",
        "أنت الأفضل، استمر!",
        "لا تدع شيئًا يوقفك!",
        "استمتع بكل لحظة!",
        "هل تحتاج إلى مساعدة في إعدادات الألعاب؟",
        "يمكنني مساعدتك في تحسين أداء الألعاب.",
        "جرب تفعيل ميزة GodMode للحماية الكاملة.",
        "ميزة AIMBOT ستحسن من دقة التصويب تلقائيًا."
    ],
    backgrounds: [
        { color: "linear-gradient(135deg, #000000, #003315)" },
        { color: "linear-gradient(135deg, #1a1a2e, #16213e)" },
        { color: "linear-gradient(135deg, #0f3460, #533483)" },
        { color: "linear-gradient(135deg, #000428, #004e92)" },
        { color: "linear-gradient(135deg, #3a1c71, #d76d77, #ffaf7b)" },
        { color: "linear-gradient(135deg, #ff0099, #493240)" }
    ],
    files: [
        { name: "ملف نصي.txt", type: "file", size: "2.5 KB", icon: "fa-file" },
        { name: "صورة.jpg", type: "image", size: "1.2 MB", icon: "fa-image" },
        { name: "فيديو.mp4", type: "video", size: "15.7 MB", icon: "fa-video" },
        { name: "موسيقى.mp3", type: "audio", size: "3.8 MB", icon: "fa-music" },
        { name: "مستند.pdf", type: "document", size: "850 KB", icon: "fa-file-pdf" }
    ],
    media: [
        { type: "image", name: "صورة 1" },
        { type: "image", name: "صورة 2" },
        { type: "image", name: "صورة 3" },
        { type: "video", name: "فيديو 1" },
        { type: "image", name: "صورة 4" },
        { type: "video", name: "فيديو 2" }
    ]
};

// حالة التطبيق
const appState = {
    currentScreen: "splash",
    permissions: {
        files: false,
        overlay: true,
        audio: false,
        screenRecord: false,
        camera: false
    },
    soundsEnabled: true,
    currentGame: null,
    supportChat: [],
    notificationInterval: null,
    currentBackground: 0,
    isRecording: false,
    avatar: null,
    appIcon: null,
    luaScripts: []
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// تهيئة التطبيق
function initializeApp() {
    // محاكاة تحميل التطبيق
    simulateLoading();
    
    // تهيئة الأصوات
    initializeSounds();
    
    // تهيئة الأحداث
    initializeEvents();
    
    // بدء المؤقتات
    startTimers();
    
    // تحميل البيانات المحفوظة
    loadSavedData();
}

// محاكاة تحميل التطبيق
function simulateLoading() {
    let progress = 0;
    const progressBar = document.getElementById('progressBar');
    const interval = setInterval(function() {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // الانتقال إلى شاشة تسجيل الدخول
            setTimeout(function() {
                document.getElementById('splashScreen').style.display = 'none';
                document.getElementById('loginContainer').style.display = 'flex';
                appState.currentScreen = "login";
            }, 500);
        }
        progressBar.style.width = progress + '%';
    }, 200);
}

// تهيئة الأصوات
function initializeSounds() {
    // إنشاء عناصر الصوت
    appData.sounds = {
        toggle: new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=="),
        click: new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=="),
        success: new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=="),
        error: new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=="),
        notification: new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==")
    };
    
    // ضبط مستوى الصوت
    Object.keys(appData.sounds).forEach(key => {
        appData.sounds[key].volume = 0.3;
    });
}

// تشغيل الصوت
function playSound(type) {
    if (appState.soundsEnabled && appData.sounds[type]) {
        try {
            appData.sounds[type].currentTime = 0;
            appData.sounds[type].play();
        } catch (e) {
            console.log("خطأ في تشغيل الصوت: ", e);
        }
    }
}

// تهيئة الأحداث
function initializeEvents() {
    // تسجيل الدخول
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    
    // الصلاحيات
    document.getElementById('permissionsBtn').addEventListener('click', handlePermissions);
    
    // أذونات التبديل
    document.getElementById('filePermission').addEventListener('click', function() {
        togglePermission('filePermission', 'files');
    });
    document.getElementById('overlayPermission').addEventListener('click', function() {
        togglePermission('overlayPermission', 'overlay');
    });
    document.getElementById('audioPermission').addEventListener('click', function() {
        togglePermission('audioPermission', 'audio');
    });
    document.getElementById('screenRecordPermission').addEventListener('click', function() {
        togglePermission('screenRecordPermission', 'screenRecord');
    });
    document.getElementById('cameraPermission').addEventListener('click', function() {
        togglePermission('cameraPermission', 'camera');
    });
    
    // زر VIPER
    document.getElementById('viperBtn').addEventListener('click', function() {
        playSound('click');
        document.getElementById('viperPanel').style.display = 'flex';
    });
    
    // إخفاء وإغلاق لوحة VIPER
    document.getElementById('panelHide').addEventListener('click', function() {
        playSound('click');
        document.getElementById('viperPanel').style.display = 'none';
    });
    document.getElementById('panelClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('viperPanel').style.display = 'none';
    });
    
    // زر الإضافة
    document.getElementById('addAppBtn').addEventListener('click', function() {
        playSound('click');
        const appsContainer = document.getElementById('appsContainer');
        appsContainer.style.display = appsContainer.style.display === 'block' ? 'none' : 'block';
    });
    
    // إغلاق اللعبة
    document.getElementById('gameClose').addEventListener('click', function() {
        playSound('click');
        closeGame();
    });
    
    // تسجيل الشاشة في اللعبة
    document.getElementById('gameRecord').addEventListener('click', function() {
        toggleScreenRecording();
    });
    
    // لقطة الشاشة في اللعبة
    document.getElementById('gameScreenshot').addEventListener('click', function() {
        takeScreenshot();
    });
    
    // الدعم الفني
    document.getElementById('supportClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('supportPanel').style.display = 'none';
    });
    document.getElementById('supportSend').addEventListener('click', sendSupportMessage);
    document.getElementById('supportInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendSupportMessage();
        }
    });
    
    // المدير
    document.getElementById('managerClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('managerPanel').style.display = 'none';
    });
    document.getElementById('runCode').addEventListener('click', runLuaCode);
    document.getElementById('clearCode').addEventListener('click', function() {
        document.getElementById('codeEditor').value = '';
        playSound('click');
    });
    document.getElementById('saveCode').addEventListener('click', saveLuaCode);
    
    // المتجر
    document.getElementById('storeClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('storePanel').style.display = 'none';
    });
    
    // الإعدادات
    document.getElementById('settingsClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('settingsPanel').style.display = 'none';
    });
    
    // التخصيص
    document.getElementById('customizeClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('customizePanel').style.display = 'none';
    });
    
    // الملفات
    document.getElementById('filesClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('filesPanel').style.display = 'none';
    });
    
    // المكتبة
    document.getElementById('libraryClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('libraryPanel').style.display = 'none';
    });
    
    // الكاميرا
    document.getElementById('cameraClose').addEventListener('click', function() {
        playSound('click');
        closeCamera();
    });
    
    // المتصفح
    document.getElementById('browserClose').addEventListener('click', function() {
        playSound('click');
        document.getElementById('browserPanel').style.display = 'none';
    });
    document.getElementById('browserSearch').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value;
            if (query) {
                searchWeb(query);
            }
        }
    });
    
    // تهيئة المحتوى الديناميكي
    initializeDynamicContent();
}

// تهيئة المحتوى الديناميكي
function initializeDynamicContent() {
    // إضافة الميزات إلى لوحة VIPER
    const panelContent = document.getElementById('panelContent');
    appData.features.forEach((feature, index) => {
        const featureRow = document.createElement('div');
        featureRow.className = 'feature-row';
        featureRow.innerHTML = `
            <span class="feature-name">${feature.name}</span>
            <div class="ios-toggle" id="toggle-${index}">
                <div class="ios-knob"></div>
            </div>
        `;
        panelContent.appendChild(featureRow);
        
        // إضافة مستمع الحدث
        const toggle = document.getElementById(`toggle-${index}`);
        toggle.addEventListener('click', function() {
            feature.enabled = !feature.enabled;
            toggle.classList.toggle('active');
            playSound('toggle');
            
            // معالجة الميزات الخاصة
            handleSpecialFeature(feature.name, feature.enabled);
        });
    });
    
    // إضافة التطبيقات
    const appsGrid = document.getElementById('appsGrid');
    appData.apps.forEach((app, index) => {
        const appItem = document.createElement('div');
        appItem.className = 'app-item';
        appItem.setAttribute('data-app', app.type);
        appItem.setAttribute('data-index', index);
        appItem.innerHTML = `
            <div class="app-icon">
                <i class="fas ${app.icon}"></i>
            </div>
            <div class="app-name">${app.name}</div>
        `;
        appsGrid.appendChild(appItem);
        
        // إضافة مستمع الحدث
        appItem.addEventListener('click', function() {
            const appType = this.getAttribute('data-app');
            const appIndex = this.getAttribute('data-index');
            openApp(appType, appIndex);
        });
    });
    
    // إضافة عناصر المتجر
    const storeGrid = document.getElementById('storeGrid');
    appData.storeItems.forEach((item, index) => {
        const storeItem = document.createElement('div');
        storeItem.className = 'store-item';
        storeItem.innerHTML = `
            <div class="store-item-image">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="store-item-info">
                <div class="store-item-name">${item.name}</div>
                <div class="store-item-desc">${item.desc}</div>
                <button class="store-item-btn" data-index="${index}">${item.price}</button>
            </div>
        `;
        storeGrid.appendChild(storeItem);
        
        // إضافة مستمع حدث لزر التنزيل
        const downloadBtn = storeItem.querySelector('.store-item-btn');
        downloadBtn.addEventListener('click', function() {
            const itemIndex = this.getAttribute('data-index');
            downloadStoreItem(itemIndex);
        });
    });
    
    // إضافة خيارات التخصيص
    initializeCustomizeContent();
    
    // إضافة الإعدادات
    initializeSettingsContent();
    
    // إضافة الملفات
    initializeFilesContent();
    
    // إضافة المكتبة
    initializeLibraryContent();
    
    // إضافة الكاميرا
    initializeCameraContent();
}

// تهيئة محتوى التخصيص
function initializeCustomizeContent() {
    const customizeContent = document.getElementById('customizeContent');
    
    // إضافة قسم الصورة الشخصية
    const avatarSection = document.createElement('div');
    avatarSection.className = 'avatar-container';
    avatarSection.innerHTML = `
        <div class="avatar" id="avatarPreview">
            ${appState.avatar ? `<img src="${appState.avatar}" alt="Avatar">` : '<i class="fas fa-user"></i>'}
        </div>
        <button class="change-avatar-btn" id="changeAvatar">تغيير الصورة</button>
    `;
    customizeContent.appendChild(avatarSection);
    
    // إضافة قسم أيقونة التطبيق
    const appIconSection = document.createElement('div');
    appIconSection.className = 'avatar-container';
    appIconSection.innerHTML = `
        <div class="app-icon-custom" id="appIconPreview">
            ${appState.appIcon ? `<img src="${appState.appIcon}" alt="App Icon">` : '<i class="fas fa-mobile-alt"></i>'}
        </div>
        <button class="change-app-icon-btn" id="changeAppIcon">تغيير أيقونة التطبيق</button>
    `;
    customizeContent.appendChild(appIconSection);
    
    // إضافة قسم الخلفيات
    const backgroundsSection = document.createElement('div');
    backgroundsSection.innerHTML = `
        <div class="section-title">خلفيات التطبيق</div>
        <div class="backgrounds-grid" id="backgroundsGrid"></div>
    `;
    customizeContent.appendChild(backgroundsSection);
    
    // إضافة الخلفيات
    const backgroundsGrid = document.getElementById('backgroundsGrid');
    appData.backgrounds.forEach((bg, index) => {
        const bgItem = document.createElement('div');
        bgItem.className = `background-item ${index === appState.currentBackground ? 'active' : ''}`;
        bgItem.setAttribute('data-index', index);
        bgItem.innerHTML = `
            <div class="background-color" style="background: ${bg.color};"></div>
            <div class="background-check">
                <i class="fas fa-check"></i>
            </div>
        `;
        backgroundsGrid.appendChild(bgItem);
        
        // إضافة مستمع الحدث
        bgItem.addEventListener('click', function() {
            const bgIndex = this.getAttribute('data-index');
            changeBackground(bgIndex);
        });
    });
    
    // إضافة مستمع حدث لتغيير الصورة
    document.getElementById('changeAvatar').addEventListener('click', function() {
        changeAvatar();
    });
    
    // إضافة مستمع حدث لتغيير أيقونة التطبيق
    document.getElementById('changeAppIcon').addEventListener('click', function() {
        changeAppIcon();
    });
}

// تهيئة محتوى الإعدادات
function initializeSettingsContent() {
    const settingsContent = document.getElementById('settingsContent');
    
    // إضافة قسم الصوت
    const soundSection = document.createElement('div');
    soundSection.className = 'settings-section';
    soundSection.innerHTML = `
        <div class="section-title">الصوت</div>
        <div class="settings-item">
            <div class="settings-item-text">أصوات الأزرار</div>
            <div class="ios-toggle ${appState.soundsEnabled ? 'active' : ''}" id="soundToggle">
                <div class="ios-knob"></div>
            </div>
        </div>
    `;
    settingsContent.appendChild(soundSection);
    
    // إضافة قسم اللغة
    const languageSection = document.createElement('div');
    languageSection.className = 'settings-section';
    languageSection.innerHTML = `
        <div class="section-title">اللغة والمنطقة</div>
        <div class="settings-item">
            <div class="settings-item-text">اللغة</div>
            <div class="settings-item-value">العربية</div>
        </div>
        <div class="settings-item">
            <div class="settings-item-text">البلد</div>
            <div class="settings-item-value">المملكة العربية السعودية</div>
        </div>
        <div class="settings-item">
            <div class="settings-item-text">وحدة القياس</div>
            <div class="settings-item-value">متري</div>
        </div>
    `;
    settingsContent.appendChild(languageSection);
    
    // إضافة قسم المظهر
    const appearanceSection = document.createElement('div');
    appearanceSection.className = 'settings-section';
    appearanceSection.innerHTML = `
        <div class="section-title">المظهر</div>
        <div class="settings-item">
            <div class="settings-item-text">الوضع الداكن</div>
            <div class="ios-toggle active" id="darkModeToggle">
                <div class="ios-knob"></div>
            </div>
        </div>
        <div class="settings-item">
            <div class="settings-item-text">حجم النص</div>
            <div class="settings-item-value">وسط</div>
        </div>
    `;
    settingsContent.appendChild(appearanceSection);
    
    // إضافة مستمع حدث لتبديل الصوت
    document.getElementById('soundToggle').addEventListener('click', function() {
        appState.soundsEnabled = !appState.soundsEnabled;
        this.classList.toggle('active');
        playSound('toggle');
        saveData();
    });
    
    // إضافة مستمع حدث للوضع الداكن
    document.getElementById('darkModeToggle').addEventListener('click', function() {
        this.classList.toggle('active');
        playSound('toggle');
    });
}

// تهيئة محتوى الملفات
function initializeFilesContent() {
    const filesContent = document.getElementById('filesContent');
    
    appData.files.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <div class="file-icon">
                <i class="fas ${file.icon}"></i>
            </div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-details">${file.size}</div>
            </div>
        `;
        filesContent.appendChild(fileItem);
    });
}

// تهيئة محتوى المكتبة
function initializeLibraryContent() {
    const libraryContent = document.getElementById('libraryContent');
    const mediaGrid = document.createElement('div');
    mediaGrid.className = 'media-grid';
    libraryContent.appendChild(mediaGrid);
    
    appData.media.forEach((media, index) => {
        const mediaItem = document.createElement('div');
        mediaItem.className = 'media-item';
        
        if (media.type === 'image') {
            mediaItem.innerHTML = `
                <img src="https://via.placeholder.com/300x300/007AFF/FFFFFF?text=صورة+${index+1}" alt="${media.name}">
                <div class="media-type">صورة</div>
            `;
        } else if (media.type === 'video') {
            mediaItem.innerHTML = `
                <video poster="https://via.placeholder.com/300x300/FF2D55/FFFFFF?text=فيديو+${index+1}">
                    <source src="#" type="video/mp4">
                </video>
                <div class="media-type">فيديو</div>
            `;
        }
        
        mediaGrid.appendChild(mediaItem);
    });
}

// تهيئة محتوى الكاميرا
function initializeCameraContent() {
    const cameraContent = document.getElementById('cameraContent');
    
    cameraContent.innerHTML = `
        <div class="camera-preview" id="cameraPreview">
            <i class="fas fa-camera" style="font-size: 50px; color: rgba(255,255,255,0.5);"></i>
        </div>
        <div class="camera-controls">
            <div class="camera-btn camera-switch" id="cameraSwitch">
                <i class="fas fa-camera-retro"></i>
            </div>
            <div class="camera-btn camera-capture" id="cameraCapture">
                <i class="fas fa-camera"></i>
            </div>
        </div>
    `;
    
    // إضافة مستمع حدث لتبديل الكاميرا
    document.getElementById('cameraSwitch').addEventListener('click', function() {
        switchCamera();
    });
    
    // إضافة مستمع حدث للتقاط الصورة
    document.getElementById('cameraCapture').addEventListener('click', function() {
        capturePhoto();
    });
}

// التعامل مع تسجيل الدخول
function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === appData.username && password === appData.password) {
        playSound('success');
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('permissionsScreen').style.display = 'flex';
        appState.currentScreen = "permissions";
    } else {
        playSound('error');
        showNotification('اسم المستخدم أو كلمة المرور غير صحيحة!');
    }
}

// التعامل مع الصلاحيات
function handlePermissions() {
    playSound('success');
    document.getElementById('permissionsScreen').style.display = 'none';
    document.getElementById('mainScreen').style.display = 'flex';
    appState.currentScreen = "main";
    
    // بدء الإشعارات التلقائية
    startNotifications();
    
    // إظهار رسالة ترحيب
    showNotification('مرحبًا بك في VIPER KNOX! تم تفعيل النظام بنجاح.');
}

// تبديل الصلاحية
function togglePermission(elementId, permission) {
    const element = document.getElementById(elementId);
    element.classList.toggle('active');
    appState.permissions[permission] = element.classList.contains('active');
    playSound('toggle');
}

// معالجة الميزات الخاصة
function handleSpecialFeature(feature, state) {
    switch(feature) {
        case 'GodMode':
            showNotification(state ? 'تم تفعيل وضع الإله' : 'تم إيقاف وضع الإله');
            break;
        case 'AI Detection':
            showNotification(state ? 'تم تفعيل كشف الذكاء الاصطناعي' : 'تم إيقاف كشف الذكاء الاصطناعي');
            break;
        case 'Fly':
            showNotification(state ? 'تم تفعيل الطيران' : 'تم إيقاف الطيران');
            break;
        case 'AimBot':
            showNotification(state ? 'تم تفعيل التصويب التلقائي' : 'تم إيقاف التصويب التلقائي');
            break;
    }
}

// فتح التطبيق
function openApp(type, index) {
    document.getElementById('appsContainer').style.display = 'none';
    playSound('click');
    
    switch(type) {
        case 'game':
            openGame(index);
            break;
        case 'browser':
            document.getElementById('browserPanel').style.display = 'flex';
            break;
        case 'store':
            document.getElementById('storePanel').style.display = 'flex';
            break;
        case 'manager':
            document.getElementById('managerPanel').style.display = 'flex';
            break;
        case 'support':
            document.getElementById('supportPanel').style.display = 'flex';
            break;
        case 'settings':
            document.getElementById('settingsPanel').style.display = 'flex';
            break;
        case 'customize':
            document.getElementById('customizePanel').style.display = 'flex';
            break;
        case 'files':
            document.getElementById('filesPanel').style.display = 'flex';
            break;
        case 'library':
            document.getElementById('libraryPanel').style.display = 'flex';
            break;
        case 'camera':
            if (appState.permissions.camera) {
                document.getElementById('cameraPanel').style.display = 'flex';
                openCamera();
            } else {
                showNotification('يجب تفعيل صلاحية الكاميرا أولاً من إعدادات الصلاحيات');
            }
            break;
    }
}

// فتح اللعبة
function openGame(index) {
    const game = appData.apps[index];
    document.getElementById('gameTitle').textContent = game.name;
    document.getElementById('gameFrame').src = game.url;
    document.getElementById('gamePanel').style.display = 'flex';
    appState.currentGame = game;
    
    // إظهار إشعار
    showNotification(`تم فتح ${game.name}`);
}

// إغلاق اللعبة
function closeGame() {
    document.getElementById('gamePanel').style.display = 'none';
    document.getElementById('gameFrame').src = 'about:blank';
    appState.currentGame = null;
    
    // إيقاف التسجيل إذا كان نشطًا
    if (appState.isRecording) {
        stopScreenRecording();
    }
}

// تبديل تسجيل الشاشة
function toggleScreenRecording() {
    if (appState.isRecording) {
        stopScreenRecording();
    } else {
        startScreenRecording();
    }
}

// بدء تسجيل الشاشة
function startScreenRecording() {
    if (!appState.permissions.screenRecord) {
        showNotification('يجب تفعيل صلاحية تسجيل الشاشة أولاً');
        return;
    }
    
    appState.isRecording = true;
    document.getElementById('recorderIndicator').style.display = 'flex';
    showNotification('بدأ تسجيل الشاشة');
    playSound('success');
}

// إيقاف تسجيل الشاشة
function stopScreenRecording() {
    appState.isRecording = false;
    document.getElementById('recorderIndicator').style.display = 'none';
    showNotification('تم إيقاف تسجيل الشاشة وحفظ الفيديو');
    playSound('success');
}

// التقاط لقطة شاشة
function takeScreenshot() {
    showNotification('تم التقاط لقطة الشاشة وحفظها في المكتبة');
    playSound('success');
}

// إرسال رسالة دعم فني
function sendSupportMessage() {
    const input = document.getElementById('supportInput');
    const message = input.value.trim();
    
    if (message) {
        // إضافة رسالة المستخدم
        addSupportMessage(message, 'user');
        input.value = '';
        
        // محاكاة رد المساعد
        setTimeout(function() {
            const randomResponse = appData.supportMessages[Math.floor(Math.random() * appData.supportMessages.length)];
            addSupportMessage(randomResponse, 'bot');
        }, 1000 + Math.random() * 2000);
    }
}

// إضافة رسالة دعم فني
function addSupportMessage(message, sender) {
    const supportContent = document.getElementById('supportContent');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}-message`;
    messageElement.textContent = message;
    supportContent.appendChild(messageElement);
    supportContent.scrollTop = supportContent.scrollHeight;
}

// تشغيل كود Lua
function runLuaCode() {
    const code = document.getElementById('codeEditor').value;
    if (code.trim()) {
        // محاكاة تنفيذ كود Lua
        showNotification('جاري تنفيذ الكود...');
        setTimeout(function() {
            showNotification('تم تنفيذ الكود بنجاح!');
        }, 1500);
        playSound('success');
    } else {
        playSound('error');
        showNotification('يرجى إدخال كود Lua لتشغيله!');
    }
}

// حفظ كود Lua
function saveLuaCode() {
    const code = document.getElementById('codeEditor').value;
    if (code.trim()) {
        const scriptName = prompt('أدخل اسم السكريبت:');
        if (scriptName) {
            appState.luaScripts.push({
                name: scriptName,
                code: code,
                date: new Date().toLocaleString('ar-SA')
            });
            showNotification(`تم حفظ السكريبت "${scriptName}" بنجاح`);
            playSound('success');
            saveData();
        }
    } else {
        playSound('error');
        showNotification('لا يوجد كود لحفظه!');
    }
}

// تنزيل عنصر من المتجر
function downloadStoreItem(index) {
    const item = appData.storeItems[index];
    showNotification(`جاري تنزيل ${item.name}...`);
    playSound('success');
    
    // محاكاة التنزيل
    setTimeout(function() {
        showNotification(`تم تنزيل ${item.name} بنجاح!`);
    }, 2000);
}

// تغيير الخلفية
function changeBackground(index) {
    appState.currentBackground = parseInt(index);
    
    // تحديث الواجهة
    document.querySelectorAll('.background-item').forEach((item, i) => {
        if (i === parseInt(index)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // تغيير خلفية التطبيق
    document.body.style.background = appData.backgrounds[index].color;
    playSound('toggle');
    showNotification('تم تغيير الخلفية بنجاح!');
    saveData();
}

// تغيير الصورة الشخصية
function changeAvatar() {
    // في تطبيق حقيقي، هذا سيفتح نافذة لاختيار صورة
    // هنا سنحاكي اختيار صورة
    const avatarUrl = 'https://via.placeholder.com/100x100/007AFF/FFFFFF?text=ص';
    appState.avatar = avatarUrl;
    document.getElementById('avatarPreview').innerHTML = `<img src="${avatarUrl}" alt="Avatar">`;
    showNotification('تم تغيير الصورة الشخصية بنجاح');
    playSound('success');
    saveData();
}

// تغيير أيقونة التطبيق
function changeAppIcon() {
    // في تطبيق حقيقي، هذا سيفتح نافذة لاختيار صورة
    // هنا سنحاكي اختيار صورة
    const iconUrl = 'https://via.placeholder.com/80x80/FF2D55/FFFFFF?text=V';
    appState.appIcon = iconUrl;
    document.getElementById('appIconPreview').innerHTML = `<img src="${iconUrl}" alt="App Icon">`;
    showNotification('تم تغيير أيقونة التطبيق بنجاح');
    playSound('success');
    saveData();
}

// فتح الكاميرا
function openCamera() {
    // في تطبيق حقيقي، هذا سيتصل بالكاميرا الفعلية
    showNotification('جاري تشغيل الكاميرا...');
}

// إغلاق الكاميرا
function closeCamera() {
    showNotification('تم إغلاق الكاميرا');
}

// تبديل الكاميرا
function switchCamera() {
    showNotification('تم تبديل الكاميرا');
    playSound('toggle');
}

// التقاط صورة
function capturePhoto() {
    showNotification('تم التقاط الصورة وحفظها في المكتبة');
    playSound('success');
}

// البحث في الويب
function searchWeb(query) {
    // في تطبيق حقيقي، هذا سيفتح صفحة نتائج البحث
    showNotification(`سيتم البحث عن: ${query}`);
}

// إظهار الإشعار
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.style.display = 'block';
    notification.classList.add('fade-in');
    
    // تشغيل صوت الإشعار
    playSound('notification');
    
    setTimeout(function() {
        notification.style.display = 'none';
        notification.classList.remove('fade-in');
    }, 3000);
}

// بدء الإشعارات التلقائية
function startNotifications() {
    // إشعار كل 10 دقائق
    appState.notificationInterval = setInterval(function() {
        const randomMessage = appData.supportMessages[5 + Math.floor(Math.random() * 5)];
        showNotification(randomMessage);
    }, 600000); // 10 دقائق
}

// بدء المؤقتات
function startTimers() {
    // تحديث الوقت
    setInterval(updateTime, 1000);
    
    // تحديث عداد FPS (محاكاة)
    setInterval(updateFPS, 2000);
    
    // تحديث البطارية (محاكاة)
    setInterval(updateBattery, 5000);
}

// تحديث الوقت
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('currentTime').textContent = timeString;
}

// تحديث عداد FPS
function updateFPS() {
    // محاكاة قيم FPS و Ping و GPU
    const fps = Math.floor(Math.random() * 30) + 30;
    const ping = Math.floor(Math.random() * 50) + 10;
    const gpu = ["Mali-G72", "Adreno 630", "PowerVR"][Math.floor(Math.random() * 3)];
    
    document.getElementById('fpsCounter').textContent = `FPS: ${fps}`;
    document.getElementById('pingCounter').textContent = `PING: ${ping}ms`;
    document.getElementById('gpuInfo').textContent = `GPU: ${gpu}`;
}

// تحديث مستوى البطارية
function updateBattery() {
    // محاكاة مستوى البطارية
    const battery = Math.floor(Math.random() * 20) + 70;
    document.getElementById('batteryLevel').textContent = `${battery}%`;
    
    // تحديث أيقونة البطارية
    const batteryIcon = document.querySelector('.fa-battery-three-quarters');
    if (batteryIcon) {
        if (battery >= 80) {
            batteryIcon.className = 'fas fa-battery-full';
        } else if (battery >= 60) {
            batteryIcon.className = 'fas fa-battery-three-quarters';
        } else if (battery >= 40) {
            batteryIcon.className = 'fas fa-battery-half';
        } else if (battery >= 20) {
            batteryIcon.className = 'fas fa-battery-quarter';
        } else {
            batteryIcon.className = 'fas fa-battery-empty';
        }
    }
}

// حفظ البيانات
function saveData() {
    const data = {
        soundsEnabled: appState.soundsEnabled,
        currentBackground: appState.currentBackground,
        avatar: appState.avatar,
        appIcon: appState.appIcon,
        luaScripts: appState.luaScripts
    };
    
    localStorage.setItem('viperKnoxData', JSON.stringify(data));
}

// تحميل البيانات المحفوظة
function loadSavedData() {
    const savedData = localStorage.getItem('viperKnoxData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        appState.soundsEnabled = data.soundsEnabled || true;
        appState.currentBackground = data.currentBackground || 0;
        appState.avatar = data.avatar || null;
        appState.appIcon = data.appIcon || null;
        appState.luaScripts = data.luaScripts || [];
        
        // تطبيق الإعدادات المحملة
        if (appState.avatar) {
            document.getElementById('avatarPreview').innerHTML = `<img src="${appState.avatar}" alt="Avatar">`;
        }
        
        if (appState.appIcon) {
            document.getElementById('appIconPreview').innerHTML = `<img src="${appState.appIcon}" alt="App Icon">`;
        }
        
        changeBackground(appState.currentBackground);
    }
}

// حماية النظام
document.addEventListener('keydown', function(e) {
    // منع فتح أدوات المطور
    if (e.keyCode === 123 || (e.ctrlKey && e.shiftKey && e.keyCode === 73) || (e.ctrlKey && e.keyCode === 85)) {
        e.preventDefault();
        showNotification('هذا الإجراء غير مسموح به!');
    }
});

// منع النقر الأيمن
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    showNotification('هذا الإجراء غير مسموح به!');
});