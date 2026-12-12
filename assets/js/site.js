(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    const setNavigationOpen = open => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => {
      setNavigationOpen(!nav.classList.contains('open'));
    });

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      setNavigationOpen(false);
    }));

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !nav.classList.contains('open')) return;
      event.preventDefault();
      setNavigationOpen(false);
      toggle.focus();
    });
  }

  // Let keyboard users scroll horizontally overflowed content regions.
  document.querySelectorAll('[data-keyboard-scroll-x]').forEach(region => {
    region.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const maxScroll = region.scrollWidth - region.clientWidth;
      if (maxScroll <= 1) return;

      const step = Math.max(48, Math.round(region.clientWidth * 0.2));
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        region.scrollLeft = Math.min(maxScroll, region.scrollLeft + step);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        region.scrollLeft = Math.max(0, region.scrollLeft - step);
      } else if (event.key === 'Home') {
        event.preventDefault();
        region.scrollLeft = 0;
      } else if (event.key === 'End') {
        event.preventDefault();
        region.scrollLeft = maxScroll;
      }
    });
  });

  document.querySelectorAll('[data-year]').forEach(node => {
    node.textContent = String(new Date().getFullYear());
  });

  const STORAGE_KEY = 'unrenatx.experience-preferences.v1';
  const originalDocumentTitle = document.title;
  const LOCALES = ['en', 'zh-CN', 'es', 'de', 'fr', 'ar', 'pt-BR', 'ja', 'id', 'ru', 'th', 'vi'];
  const localeNames = [
    ['en', 'English'],
    ['zh-CN', '简体中文'],
    ['es', 'Español'],
    ['de', 'Deutsch'],
    ['fr', 'Français'],
    ['ar', 'العربية'],
    ['pt-BR', 'Português (Brasil)'],
    ['ja', '日本語'],
    ['id', 'Bahasa Indonesia'],
    ['ru', 'Русский'],
    ['th', 'ไทย'],
    ['vi', 'Tiếng Việt']
  ];

  const messages = {
    en: {
      preferences: 'Preferences',
      siteExperience: 'SITE / EXPERIENCE',
      close: 'Close preferences',
      appearance: 'Appearance',
      appearanceHint: 'Choose how the website should look.',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      language: 'Language',
      languageHint: 'Choose the language used by the website.',
      rendering: 'Rendering mode',
      renderingHint: "Choose the mode for the visual scene available on this page.",
      standard: 'Standard',
      standardDesc: 'Balanced baseline with broad compatibility.',
      medium: 'Medium',
      mediumDesc: "WebGL2 orbital scene on Portfolio; other pages or unsupported browsers use Standard.",
      high: 'High',
      highDesc: "Not implemented yet. Uses the Standard fallback.",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "Active lightweight mode with reduced effects and visual load.",
      saved: 'Preferences are active in this browser.',
      storageLimited: 'Browser storage is unavailable. Preferences will last for this session only.',
      browserOnly: 'Preferences stay on this device and are not sent to a server.',
      runtimeNote: "Medium uses WebGL2 for the Portfolio orbital scene when available; other pages and unsupported browsers use Standard. High is not implemented yet.",
      detailCopyNote: 'Some detailed project copy is not in the current translation catalogue and remains in English.',
      settingsButton: 'Preferences'
    },
    id: {
      preferences: 'Preferensi',
      siteExperience: 'SITUS / PENGALAMAN',
      close: 'Tutup preferensi',
      appearance: 'Tampilan',
      appearanceHint: 'Pilih tampilan situs.',
      themeSystem: 'Sistem',
      themeLight: 'Terang',
      themeDark: 'Gelap',
      language: 'Bahasa',
      languageHint: 'Pilih bahasa yang digunakan situs.',
      rendering: 'Mode rendering',
      renderingHint: "Pilih mode untuk visual yang tersedia di halaman ini.",
      standard: 'Standar',
      standardDesc: 'Tampilan seimbang dengan kompatibilitas luas.',
      medium: 'Menengah',
      mediumDesc: "Adegan orbital WebGL2 di Portfolio; halaman lain atau browser yang tidak mendukung memakai Standard.",
      high: 'Tinggi',
      highDesc: "Belum diimplementasikan. Menggunakan fallback Standard.",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "Mode ringan aktif dengan efek dan beban visual yang dikurangi.",
      saved: 'Preferensi aktif di browser ini.',
      storageLimited: 'Penyimpanan browser tidak tersedia. Preferensi hanya berlaku selama sesi ini.',
      browserOnly: 'Preferensi tersimpan di perangkat ini dan tidak dikirim ke server.',
      runtimeNote: "Medium memakai WebGL2 untuk adegan orbital Portfolio jika tersedia; halaman lain dan browser yang tidak mendukung memakai Standard. High belum diimplementasikan.",
      detailCopyNote: 'Sebagian teks detail proyek belum masuk katalog terjemahan dan tetap ditampilkan dalam bahasa Inggris.',
      settingsButton: 'Preferensi'
    },
    'zh-CN': {
      preferences: '偏好设置',
      siteExperience: '网站 / 体验',
      close: '关闭偏好设置',
      appearance: '外观',
      appearanceHint: '选择网站的显示外观。',
      themeSystem: '跟随系统',
      themeLight: '浅色',
      themeDark: '深色',
      language: '语言',
      languageHint: '选择网站使用的语言。',
      rendering: '渲染模式',
      renderingHint: "选择适合当前页面视觉场景的模式。",
      standard: '标准',
      standardDesc: '均衡的基础显示，兼容性广泛。',
      medium: '中等',
      mediumDesc: "Portfolio 页面使用 WebGL2 轨道场景；其他页面或不支持的浏览器使用 Standard。",
      high: '高',
      highDesc: "尚未实现。当前使用 Standard 回退模式。",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "已启用轻量模式，减少特效与视觉负载。",
      saved: '偏好设置已在此浏览器中启用。',
      storageLimited: '浏览器存储不可用，偏好设置仅在本次会话中有效。',
      browserOnly: '偏好设置仅保存在此设备上，不会发送到服务器。',
      runtimeNote: "Medium 在条件允许时为 Portfolio 轨道场景使用 WebGL2；其他页面和不支持的浏览器使用 Standard。High 尚未实现。",
      detailCopyNote: '尚未纳入当前翻译目录的项目详细内容将继续以英文显示。',
      settingsButton: '偏好'
    },
    es: {
      preferences: 'Preferencias',
      siteExperience: 'SITIO / EXPERIENCIA',
      close: 'Cerrar preferencias',
      appearance: 'Apariencia',
      appearanceHint: 'Elige el aspecto del sitio web.',
      themeSystem: 'Sistema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      language: 'Idioma',
      languageHint: 'Elige el idioma del sitio web.',
      rendering: 'Modo de renderizado',
      renderingHint: "Elige el modo para la escena visual disponible en esta página.",
      standard: 'Estándar',
      standardDesc: 'Base equilibrada y ampliamente compatible.',
      medium: 'Medio',
      mediumDesc: "Escena orbital WebGL2 en Portfolio; otras páginas o navegadores no compatibles usan Standard.",
      high: 'Alto',
      highDesc: "Aún no está implementado. Usa el modo alternativo Standard.",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "Modo ligero activo con menos efectos y carga visual.",
      saved: 'Preferencias activas en este navegador.',
      storageLimited: 'El almacenamiento del navegador no está disponible. Las preferencias solo durarán esta sesión.',
      browserOnly: 'Las preferencias permanecen en este dispositivo y no se envían a un servidor.',
      runtimeNote: "Medium usa WebGL2 para la escena orbital de Portfolio cuando está disponible; otras páginas y navegadores no compatibles usan Standard. High aún no está implementado.",
      detailCopyNote: 'Algunos textos detallados del proyecto aún no están en el catálogo de traducción y permanecen en inglés.',
      settingsButton: 'Preferencias'
    },
    de: {
      preferences: "Einstellungen",
      siteExperience: "WEBSITE / ERLEBNIS",
      close: "Einstellungen schließen",
      appearance: "Erscheinungsbild",
      appearanceHint: "Wählen Sie das Erscheinungsbild der Website.",
      themeSystem: "System",
      themeLight: "Hell",
      themeDark: "Dunkel",
      language: "Sprache",
      languageHint: "Wählen Sie die Sprache der Website.",
      rendering: "Rendering-Modus",
      renderingHint: "Wählen Sie den Modus für die visuelle Szene dieser Seite.",
      standard: "Standard",
      standardDesc: "Ausgewogene Basis mit breiter Kompatibilität.",
      medium: "Mittel",
      mediumDesc: "WebGL2-Orbitalszene im Portfolio; andere Seiten oder nicht unterstützte Browser verwenden Standard.",
      high: "Hoch",
      highDesc: "Noch nicht implementiert. Verwendet den Standard-Fallback.",
      lowRemix: "Low-Remix",
      lowRemixDesc: "Aktiver Leichtmodus mit reduzierten Effekten und geringerer visueller Last.",
      saved: "Einstellungen sind in diesem Browser aktiv.",
      storageLimited: "Der Browserspeicher ist nicht verfügbar. Einstellungen gelten nur für diese Sitzung.",
      browserOnly: "Einstellungen bleiben auf diesem Gerät und werden nicht an einen Server gesendet.",
      runtimeNote: "Medium verwendet WebGL2 für die Orbitalszene im Portfolio, sofern verfügbar; andere Seiten und nicht unterstützte Browser verwenden Standard. High ist noch nicht implementiert.",
      detailCopyNote: "Einige ausführliche Projekttexte sind noch nicht im Übersetzungskatalog enthalten und bleiben auf Englisch.",
      settingsButton: "Einstellungen"
    },
    ru: {
      preferences: "Настройки",
      siteExperience: "САЙТ / ВПЕЧАТЛЕНИЯ",
      close: "Закрыть настройки",
      appearance: "Оформление",
      appearanceHint: "Выберите оформление сайта.",
      themeSystem: "Системная",
      themeLight: "Светлая",
      themeDark: "Тёмная",
      language: "Язык",
      languageHint: "Выберите язык сайта.",
      rendering: "Режим отображения",
      renderingHint: "Выберите режим для визуальной сцены на этой странице.",
      standard: "Стандартный",
      standardDesc: "Сбалансированный режим с широкой совместимостью.",
      medium: "Средний",
      mediumDesc: "Орбитальная сцена WebGL2 в портфолио; на других страницах или неподдерживаемых браузерах используется Standard.",
      high: "Высокий",
      highDesc: "Пока не реализован. Используется резервный режим Standard.",
      lowRemix: "Low-Remix",
      lowRemixDesc: "Активный облегчённый режим с уменьшенным количеством эффектов и визуальной нагрузкой.",
      saved: "Настройки активны в этом браузере.",
      storageLimited: "Хранилище браузера недоступно. Настройки будут действовать только в течение этой сессии.",
      browserOnly: "Настройки сохраняются на этом устройстве и не отправляются на сервер.",
      runtimeNote: "Medium использует WebGL2 для орбитальной сцены портфолио, если он доступен; на других страницах и неподдерживаемых браузерах используется Standard. High пока не реализован.",
      detailCopyNote: "Некоторые подробные описания проектов ещё не включены в каталог переводов и останутся на английском.",
      settingsButton: "Настройки"
    },
    th: {
      preferences: "การตั้งค่า",
      siteExperience: "เว็บไซต์ / ประสบการณ์",
      close: "ปิดการตั้งค่า",
      appearance: "รูปแบบการแสดงผล",
      appearanceHint: "เลือกรูปแบบการแสดงผลของเว็บไซต์",
      themeSystem: "ตามระบบ",
      themeLight: "สว่าง",
      themeDark: "มืด",
      language: "ภาษา",
      languageHint: "เลือกภาษาที่ใช้บนเว็บไซต์",
      rendering: "โหมดการเรนเดอร์",
      renderingHint: "เลือกโหมดสำหรับฉากภาพที่มีอยู่ในหน้านี้",
      standard: "มาตรฐาน",
      standardDesc: "สมดุลและรองรับการใช้งานได้อย่างกว้างขวาง",
      medium: "ปานกลาง",
      mediumDesc: "ฉากวงโคจร WebGL2 ในหน้า Portfolio; หน้าอื่นหรือเบราว์เซอร์ที่ไม่รองรับจะใช้ Standard",
      high: "สูง",
      highDesc: "ยังไม่เปิดใช้งาน โดยจะใช้ Standard เป็นโหมดสำรอง",
      lowRemix: "Low-Remix",
      lowRemixDesc: "โหมดน้ำหนักเบาที่ใช้งานได้ ลดเอฟเฟกต์และภาระด้านภาพ",
      saved: "การตั้งค่าถูกเปิดใช้งานในเบราว์เซอร์นี้แล้ว",
      storageLimited: "ไม่สามารถใช้พื้นที่จัดเก็บของเบราว์เซอร์ได้ การตั้งค่าจะมีผลเฉพาะเซสชันนี้",
      browserOnly: "การตั้งค่าจะอยู่ในอุปกรณ์นี้และไม่ถูกส่งไปยังเซิร์ฟเวอร์",
      runtimeNote: "Medium ใช้ WebGL2 กับฉากวงโคจรใน Portfolio เมื่อรองรับ; หน้าอื่นและเบราว์เซอร์ที่ไม่รองรับจะใช้ Standard ส่วน High ยังไม่เปิดใช้งาน",
      detailCopyNote: "รายละเอียดโครงการบางส่วนยังไม่มีในแค็ตตาล็อกคำแปลและจะแสดงเป็นภาษาอังกฤษ",
      settingsButton: "การตั้งค่า"
    },
    vi: {
      preferences: "Tuỳ chọn",
      siteExperience: "WEBSITE / TRẢI NGHIỆM",
      close: "Đóng tuỳ chọn",
      appearance: "Giao diện",
      appearanceHint: "Chọn giao diện hiển thị của website.",
      themeSystem: "Theo hệ thống",
      themeLight: "Sáng",
      themeDark: "Tối",
      language: "Ngôn ngữ",
      languageHint: "Chọn ngôn ngữ sử dụng trên website.",
      rendering: "Chế độ kết xuất",
      renderingHint: "Chọn chế độ cho cảnh hiển thị trên trang này.",
      standard: "Tiêu chuẩn",
      standardDesc: "Thiết lập cân bằng với khả năng tương thích rộng.",
      medium: "Trung bình",
      mediumDesc: "Cảnh quỹ đạo WebGL2 trong Portfolio; trang khác hoặc trình duyệt không hỗ trợ sẽ dùng Standard.",
      high: "Cao",
      highDesc: "Chưa được triển khai. Sử dụng Standard làm phương án dự phòng.",
      lowRemix: "Low-Remix",
      lowRemixDesc: "Chế độ nhẹ đã hoạt động, giảm hiệu ứng và tải hình ảnh.",
      saved: "Tuỳ chọn đang hoạt động trong trình duyệt này.",
      storageLimited: "Không thể sử dụng bộ nhớ trình duyệt. Tuỳ chọn chỉ có hiệu lực trong phiên này.",
      browserOnly: "Tuỳ chọn được lưu trên thiết bị này và không gửi đến máy chủ.",
      runtimeNote: "Medium dùng WebGL2 cho cảnh quỹ đạo trong Portfolio khi khả dụng; trang khác và trình duyệt không hỗ trợ sẽ dùng Standard. High chưa được triển khai.",
      detailCopyNote: "Một số nội dung chi tiết của dự án chưa có trong danh mục dịch thuật và sẽ vẫn hiển thị bằng tiếng Anh.",
      settingsButton: "Tuỳ chọn"
    },
    fr: {
      preferences: 'Préférences',
      siteExperience: 'SITE / EXPÉRIENCE',
      close: 'Fermer les préférences',
      appearance: 'Apparence',
      appearanceHint: 'Choisissez l’apparence du site.',
      themeSystem: 'Système',
      themeLight: 'Clair',
      themeDark: 'Sombre',
      language: 'Langue',
      languageHint: 'Choisissez la langue du site.',
      rendering: 'Mode de rendu',
      renderingHint: "Choisissez le mode adapté à la scène visuelle de cette page.",
      standard: 'Standard',
      standardDesc: 'Base équilibrée et largement compatible.',
      medium: 'Moyen',
      mediumDesc: "Scène orbitale WebGL2 dans Portfolio ; les autres pages ou navigateurs incompatibles utilisent Standard.",
      high: 'Élevé',
      highDesc: "Pas encore implémenté. Utilise le mode de repli Standard.",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "Mode léger actif avec des effets et une charge visuelle réduits.",
      saved: 'Les préférences sont actives dans ce navigateur.',
      storageLimited: 'Le stockage du navigateur est indisponible. Les préférences ne dureront que pendant cette session.',
      browserOnly: 'Les préférences restent sur cet appareil et ne sont pas envoyées à un serveur.',
      runtimeNote: "Medium utilise WebGL2 pour la scène orbitale du Portfolio lorsqu’il est disponible ; les autres pages et navigateurs incompatibles utilisent Standard. High n’est pas encore implémenté.",
      detailCopyNote: 'Certains textes détaillés du projet ne figurent pas encore dans le catalogue de traduction et restent en anglais.',
      settingsButton: 'Préférences'
    },
    ar: {
      preferences: 'التفضيلات',
      siteExperience: 'الموقع / التجربة',
      close: 'إغلاق التفضيلات',
      appearance: 'المظهر',
      appearanceHint: 'اختر مظهر الموقع.',
      themeSystem: 'النظام',
      themeLight: 'فاتح',
      themeDark: 'داكن',
      language: 'اللغة',
      languageHint: 'اختر لغة الموقع.',
      rendering: 'وضع العرض',
      renderingHint: "اختر الوضع المناسب للمشهد المرئي في هذه الصفحة.",
      standard: 'قياسي',
      standardDesc: 'إعداد متوازن مع توافق واسع.',
      medium: 'متوسط',
      mediumDesc: "مشهد مداري باستخدام WebGL2 في صفحة Portfolio؛ تستخدم الصفحات الأخرى أو المتصفحات غير المدعومة وضع Standard.",
      high: 'مرتفع',
      highDesc: "لم يتم تنفيذه بعد. يستخدم الوضع الاحتياطي Standard.",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "وضع خفيف نشط مع تقليل التأثيرات والحمل البصري.",
      saved: 'التفضيلات نشطة في هذا المتصفح.',
      storageLimited: 'تخزين المتصفح غير متاح. ستظل التفضيلات صالحة لهذه الجلسة فقط.',
      browserOnly: 'تبقى التفضيلات على هذا الجهاز ولا تُرسل إلى أي خادم.',
      runtimeNote: "يستخدم Medium تقنية WebGL2 للمشهد المداري في Portfolio عند توفرها؛ وتستخدم الصفحات الأخرى والمتصفحات غير المدعومة وضع Standard. لم يتم تنفيذ High بعد.",
      detailCopyNote: 'ستظل بعض تفاصيل المشروع غير المدرجة في كتالوج الترجمة الحالي باللغة الإنجليزية.',
      settingsButton: 'التفضيلات'
    },
    'pt-BR': {
      preferences: 'Preferências',
      siteExperience: 'SITE / EXPERIÊNCIA',
      close: 'Fechar preferências',
      appearance: 'Aparência',
      appearanceHint: 'Escolha a aparência do site.',
      themeSystem: 'Sistema',
      themeLight: 'Claro',
      themeDark: 'Escuro',
      language: 'Idioma',
      languageHint: 'Escolha o idioma do site.',
      rendering: 'Modo de renderização',
      renderingHint: "Escolha o modo para a cena visual disponível nesta página.",
      standard: 'Padrão',
      standardDesc: 'Base equilibrada e amplamente compatível.',
      medium: 'Médio',
      mediumDesc: "Cena orbital WebGL2 no Portfolio; outras páginas ou navegadores incompatíveis usam Standard.",
      high: 'Alto',
      highDesc: "Ainda não implementado. Usa o modo alternativo Standard.",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "Modo leve ativo com efeitos e carga visual reduzidos.",
      saved: 'As preferências estão ativas neste navegador.',
      storageLimited: 'O armazenamento do navegador está indisponível. As preferências durarão apenas nesta sessão.',
      browserOnly: 'As preferências ficam neste dispositivo e não são enviadas a um servidor.',
      runtimeNote: "Medium usa WebGL2 para a cena orbital do Portfolio quando disponível; outras páginas e navegadores incompatíveis usam Standard. High ainda não foi implementado.",
      detailCopyNote: 'Alguns textos detalhados do projeto ainda não estão no catálogo de tradução e permanecem em inglês.',
      settingsButton: 'Preferências'
    },
    ja: {
      preferences: '設定',
      siteExperience: 'サイト / エクスペリエンス',
      close: '設定を閉じる',
      appearance: '表示テーマ',
      appearanceHint: 'ウェブサイトの外観を選択します。',
      themeSystem: 'システム',
      themeLight: 'ライト',
      themeDark: 'ダーク',
      language: '言語',
      languageHint: 'ウェブサイトの表示言語を選択します。',
      rendering: 'レンダリングモード',
      renderingHint: "このページのビジュアルシーンに適したモードを選択します。",
      standard: '標準',
      standardDesc: '幅広い互換性を備えたバランスのよい基本設定。',
      medium: '中',
      mediumDesc: "Portfolio の軌道シーンで WebGL2 を使用します。他のページや非対応ブラウザーでは Standard を使用します。",
      high: '高',
      highDesc: "まだ実装されていません。Standard にフォールバックします。",
      lowRemix: 'Low-Remix',
      lowRemixDesc: "エフェクトと視覚負荷を抑えた軽量モードです。",
      saved: 'このブラウザーで設定が有効です。',
      storageLimited: 'ブラウザーの保存領域を利用できません。設定はこのセッション中のみ有効です。',
      browserOnly: '設定はこの端末に保存され、サーバーには送信されません。',
      runtimeNote: "Medium は利用可能な場合、Portfolio の軌道シーンに WebGL2 を使用します。他のページや非対応ブラウザーでは Standard を使用します。High は未実装です。",
      detailCopyNote: '翻訳カタログにまだ含まれていない詳細なプロジェクト文章は英語のまま表示されます。',
      settingsButton: '設定'
    }
  };

  const pageCopy = {
    "Skip to content": {
        "id": "Lewati ke konten",
        "zh-CN": "跳转到内容",
        "es": "Saltar al contenido",
        "fr": "Aller au contenu",
        "ar": "انتقل إلى المحتوى",
        "pt-BR": "Pular para o conteúdo",
        "ja": "コンテンツへスキップ",
        "de": "Zum Inhalt springen",
        "ru": "Перейти к содержимому",
        "th": "ข้ามไปยังเนื้อหา",
        "vi": "Chuyển đến nội dung"
    },
    "Studio": {
        "id": "Studio",
        "zh-CN": "工作室",
        "es": "Estudio",
        "fr": "Studio",
        "ar": "الاستوديو",
        "pt-BR": "Estúdio",
        "ja": "スタジオ",
        "de": "Studio",
        "ru": "Студия",
        "th": "สตูดิโอ",
        "vi": "Studio"
    },
    "Games": {
        "id": "Game",
        "zh-CN": "游戏",
        "es": "Juegos",
        "fr": "Jeux",
        "ar": "الألعاب",
        "pt-BR": "Jogos",
        "ja": "ゲーム",
        "de": "Spiele",
        "ru": "Игры",
        "th": "เกม",
        "vi": "Trò chơi"
    },
    "Portfolio": {
        "id": "Portofolio",
        "zh-CN": "作品集",
        "es": "Portafolio",
        "fr": "Portfolio",
        "ar": "الأعمال",
        "pt-BR": "Portfólio",
        "ja": "ポートフォリオ",
        "de": "Portfolio",
        "ru": "Портфолио",
        "th": "ผลงาน",
        "vi": "Hồ sơ năng lực"
    },
    "Status": {
        "id": "Status",
        "zh-CN": "状态",
        "es": "Estado",
        "fr": "État",
        "ar": "الحالة",
        "pt-BR": "Status",
        "ja": "ステータス",
        "de": "Status",
        "ru": "Статус",
        "th": "สถานะ",
        "vi": "Trạng thái"
    },
    "Versions": {
        "id": "Versi",
        "zh-CN": "版本",
        "es": "Versiones",
        "fr": "Versions",
        "ar": "الإصدارات",
        "pt-BR": "Versões",
        "ja": "バージョン",
        "de": "Versionen",
        "ru": "Версии",
        "th": "เว版本",
        "vi": "Phiên bản"
    },
    "Explore the work ↗": {
        "id": "Jelajahi karya ↗",
        "zh-CN": "探索作品 ↗",
        "es": "Explorar el trabajo ↗",
        "fr": "Explorer les projets ↗",
        "ar": "استكشف الأعمال ↗",
        "pt-BR": "Explore os trabalhos ↗",
        "ja": "作品を見る ↗",
        "de": "Arbeiten entdecken ↗",
        "ru": "Посмотреть проекты ↗",
        "th": "สำรวจผลงาน ↗",
        "vi": "Khám phá các dự án ↗"
    },
    "Explore tools ↗": {
        "id": "Jelajahi alat ↗",
        "zh-CN": "探索工具 ↗",
        "es": "Explorar herramientas ↗",
        "fr": "Explorer les outils ↗",
        "ar": "استكشف الأدوات ↗",
        "pt-BR": "Explorar ferramentas ↗",
        "ja": "ツールを見る ↗",
        "de": "Tools entdecken ↗",
        "ru": "Посмотреть инструменты ↗",
        "th": "สำรวจเครื่องมือ ↗",
        "vi": "Khám phá công cụ ↗"
    },
    "Explore Metaphy games ↗": {
        "id": "Jelajahi game Metaphy ↗",
        "zh-CN": "探索 Metaphy 游戏 ↗",
        "es": "Explorar juegos de Metaphy ↗",
        "fr": "Explorer les jeux Metaphy ↗",
        "ar": "استكشف ألعاب Metaphy ↗",
        "pt-BR": "Explorar jogos Metaphy ↗",
        "ja": "Metaphyのゲームを見る ↗",
        "de": "Metaphy-Spiele entdecken ↗",
        "ru": "Исследовать игры Metaphy ↗",
        "th": "สำรวจเกม Metaphy ↗",
        "vi": "Khám phá trò chơi Metaphy ↗"
    },
    "View selected work →": {
        "id": "Lihat karya pilihan →",
        "zh-CN": "查看精选作品 →",
        "es": "Ver trabajos seleccionados →",
        "fr": "Voir les projets sélectionnés →",
        "ar": "عرض الأعمال المختارة →",
        "pt-BR": "Ver trabalhos selecionados →",
        "ja": "注目作品を見る →",
        "de": "Ausgewählte Arbeiten ansehen →",
        "ru": "Посмотреть избранные проекты →",
        "th": "ดูผลงานที่คัดสรร →",
        "vi": "Xem các dự án tiêu biểu →"
    },
    "All games ↗": {
        "id": "Semua game ↗",
        "zh-CN": "全部游戏 ↗",
        "es": "Todos los juegos ↗",
        "fr": "Tous les jeux ↗",
        "ar": "جميع الألعاب ↗",
        "pt-BR": "Todos os jogos ↗",
        "ja": "すべてのゲーム ↗",
        "de": "Alle Spiele ↗",
        "ru": "Все игры ↗",
        "th": "เกมทั้งหมด ↗",
        "vi": "Tất cả trò chơi ↗"
    },
    "Game profile ↗": {
        "id": "Profil game ↗",
        "zh-CN": "游戏介绍 ↗",
        "es": "Perfil del juego ↗",
        "fr": "Fiche du jeu ↗",
        "ar": "ملف اللعبة ↗",
        "pt-BR": "Perfil do jogo ↗",
        "ja": "ゲーム紹介 ↗",
        "de": "Spielprofil ↗",
        "ru": "Страница игры ↗",
        "th": "ข้อมูลเกม ↗",
        "vi": "Hồ sơ trò chơi ↗"
    },
    "See project status ↗": {
        "id": "Lihat status proyek ↗",
        "zh-CN": "查看项目状态 ↗",
        "es": "Ver el estado del proyecto ↗",
        "fr": "Voir l’état du projet ↗",
        "ar": "اعرض حالة المشروع ↗",
        "pt-BR": "Ver status do projeto ↗",
        "ja": "プロジェクト状況を見る ↗",
        "de": "Projektstatus ansehen ↗",
        "ru": "Посмотреть статус проекта ↗",
        "th": "ดูสถานะโครงการ ↗",
        "vi": "Xem trạng thái dự án ↗"
    },
    "DevTools": {
        "id": "DevTools",
        "zh-CN": "开发工具",
        "es": "DevTools",
        "fr": "DevTools",
        "ar": "أدوات التطوير",
        "pt-BR": "DevTools",
        "ja": "開発ツール",
        "de": "Entwicklertools",
        "ru": "Инструменты разработки",
        "th": "เครื่องมือพัฒนา",
        "vi": "Công cụ phát triển"
    },
    "Build worlds.": {
        "id": "Bangun dunia.",
        "zh-CN": "构建世界。",
        "es": "Construye mundos.",
        "fr": "Construire des mondes.",
        "ar": "ابنِ عوالم.",
        "pt-BR": "Construa mundos.",
        "ja": "世界を創る。",
        "de": "Welten erschaffen.",
        "ru": "Создавайте миры.",
        "th": "สร้างโลก",
        "vi": "Kiến tạo thế giới."
    },
    "Shape systems.": {
        "id": "Rancang sistem.",
        "zh-CN": "塑造系统。",
        "es": "Da forma a los sistemas.",
        "fr": "Façonner des systèmes.",
        "ar": "صمّم الأنظمة.",
        "pt-BR": "Dê forma aos sistemas.",
        "ja": "システムを形にする。",
        "de": "Systeme gestalten.",
        "ru": "Формируйте системы.",
        "th": "ออกแบบระบบ",
        "vi": "Định hình hệ thống."
    },
    "One studio.": {
        "id": "Satu studio.",
        "zh-CN": "一个工作室。",
        "es": "Un estudio.",
        "fr": "Un studio.",
        "ar": "استوديو واحد.",
        "pt-BR": "Um estúdio.",
        "ja": "ひとつのスタジオ。",
        "de": "Ein Studio.",
        "ru": "Одна студия.",
        "th": "หนึ่งสตูดิโอ",
        "vi": "Một studio."
    },
    "Three product worlds.": {
        "id": "Tiga dunia produk.",
        "zh-CN": "三个产品世界。",
        "es": "Tres mundos de productos.",
        "fr": "Trois univers de produits.",
        "ar": "ثلاثة عوالم من المنتجات.",
        "pt-BR": "Três universos de produtos.",
        "ja": "3つのプロダクトの世界。",
        "de": "Drei Produktwelten.",
        "ru": "Три мира продуктов.",
        "th": "สามโลกของผลิตภัณฑ์",
        "vi": "Ba thế giới sản phẩm."
    },
    "Three worlds.": {
        "id": "Tiga dunia.",
        "zh-CN": "三个世界。",
        "es": "Tres mundos.",
        "fr": "Trois mondes.",
        "ar": "ثلاثة عوالم.",
        "pt-BR": "Três mundos.",
        "ja": "3つの世界。",
        "de": "Drei Welten.",
        "ru": "Три мира.",
        "th": "สามโลก",
        "vi": "Ba thế giới."
    },
    "One creative umbrella.": {
        "id": "Satu payung kreatif.",
        "zh-CN": "一个创意体系。",
        "es": "Un mismo paraguas creativo.",
        "fr": "Un même ensemble créatif.",
        "ar": "مظلة إبداعية واحدة.",
        "pt-BR": "Um só guarda-chuva criativo.",
        "ja": "ひとつのクリエイティブな傘。",
        "de": "Ein gemeinsames kreatives Dach.",
        "ru": "Единая творческая экосистема.",
        "th": "ร่มสร้างสรรค์เดียวกัน",
        "vi": "Một hệ sinh thái sáng tạo chung."
    },
    "Original games": {
        "id": "Game orisinal",
        "zh-CN": "原创游戏",
        "es": "Juegos originales",
        "fr": "Jeux originaux",
        "ar": "ألعاب أصلية",
        "pt-BR": "Jogos originais",
        "ja": "オリジナルゲーム",
        "de": "Originalspiele",
        "ru": "Оригинальные игры",
        "th": "เกมต้นฉบับ",
        "vi": "Trò chơi nguyên bản"
    },
    "Build the worlds behind the games.": {
        "id": "Bangun dunia di balik game.",
        "zh-CN": "构建游戏背后的世界。",
        "es": "Construye los mundos que dan vida a los juegos.",
        "fr": "Construire les mondes qui donnent vie aux jeux.",
        "ar": "ابنِ العوالم التي تقف خلف الألعاب.",
        "pt-BR": "Construa os mundos por trás dos jogos.",
        "ja": "ゲームを支える世界を創る。",
        "de": "Erschaffe die Welten hinter den Spielen.",
        "ru": "Создавайте миры, стоящие за играми.",
        "th": "สร้างโลกเบื้องหลังเกม",
        "vi": "Xây dựng thế giới phía sau trò chơi."
    },
    "Creative software. Independent purpose.": {
        "id": "Perangkat lunak kreatif. Tujuan mandiri.",
        "zh-CN": "创意软件，各有独立目标。",
        "es": "Software creativo. Propósito independiente.",
        "fr": "Logiciels créatifs. Objectif indépendant.",
        "ar": "برمجيات إبداعية. هدف مستقل.",
        "pt-BR": "Software criativo. Propósito independente.",
        "ja": "創造的なソフトウェア。それぞれの目的。",
        "de": "Kreative Software. Eigenständiger Zweck.",
        "ru": "Творческие программы. Самостоятельное назначение.",
        "th": "ซอฟต์แวร์สร้างสรรค์ เพื่อเป้าหมายที่เป็นอิสระ",
        "vi": "Phần mềm sáng tạo. Mục tiêu độc lập."
    },
    "Worlds worth getting lost in.": {
        "id": "Dunia untuk dijelajahi.",
        "zh-CN": "值得沉浸其中的世界。",
        "es": "Mundos en los que vale la pena perderse.",
        "fr": "Des mondes où se perdre avec plaisir.",
        "ar": "عوالم تستحق أن تتوه فيها.",
        "pt-BR": "Mundos que merecem ser explorados.",
        "ja": "夢中になれる世界。",
        "de": "Welten, in denen man sich gern verliert.",
        "ru": "Миры, в которых хочется затеряться.",
        "th": "โลกที่ควรค่าแก่การหลงใหล",
        "vi": "Những thế giới đáng để đắm mình khám phá."
    },
    "A clear view of the work.": {
        "id": "Gambaran karya yang jelas.",
        "zh-CN": "清晰呈现创作进展。",
        "es": "Una visión clara del trabajo.",
        "fr": "Une vision claire du travail.",
        "ar": "صورة واضحة عن العمل.",
        "pt-BR": "Uma visão clara do trabalho.",
        "ja": "取り組みを明確に。",
        "de": "Ein klarer Überblick über die Arbeit.",
        "ru": "Понятная картина текущей работы.",
        "th": "ภาพรวมของผลงานอย่างชัดเจน",
        "vi": "Cái nhìn rõ ràng về công việc."
    },
    "Built in iterations.": {
        "id": "Dibangun bertahap.",
        "zh-CN": "迭代构建。",
        "es": "Construido por iteraciones.",
        "fr": "Construit par itérations.",
        "ar": "يُبنى على مراحل متتابعة.",
        "pt-BR": "Construído em iterações.",
        "ja": "反復を重ねて構築。",
        "de": "Schrittweise entwickelt.",
        "ru": "Создаётся итерациями.",
        "th": "พัฒนาเป็นรอบ",
        "vi": "Được xây dựng qua từng vòng lặp."
    },
    "Different work. Clear identities.": {
        "id": "Karya berbeda. Identitas jelas.",
        "zh-CN": "不同的作品，清晰的身份。",
        "es": "Trabajos distintos. Identidades claras.",
        "fr": "Des projets distincts. Des identités claires.",
        "ar": "أعمال مختلفة وهويات واضحة.",
        "pt-BR": "Trabalhos distintos. Identidades claras.",
        "ja": "異なる仕事。それぞれの明確な個性。",
        "de": "Unterschiedliche Arbeiten. Klare Identitäten.",
        "ru": "Разные проекты. Чёткие идентичности.",
        "th": "ผลงานต่างกัน อัตลักษณ์ชัดเจน",
        "vi": "Các dự án khác nhau. Bản sắc rõ ràng."
    },
    "One craft. Many disciplines.": {
        "id": "Satu keahlian. Banyak disiplin.",
        "zh-CN": "一门技艺，多种领域。",
        "es": "Un oficio. Muchas disciplinas.",
        "fr": "Un savoir-faire. Plusieurs disciplines.",
        "ar": "حرفة واحدة ومجالات متعددة.",
        "pt-BR": "Um ofício. Muitas disciplinas.",
        "ja": "ひとつの技。広がる専門領域。",
        "de": "Ein Handwerk. Viele Disziplinen.",
        "ru": "Одно мастерство. Множество направлений.",
        "th": "หนึ่งทักษะ หลายสาขา",
        "vi": "Một chuyên môn. Nhiều lĩnh vực."
    },
    "Three identities. Clear boundaries.": {
        "id": "Tiga identitas. Batas yang jelas.",
        "zh-CN": "三种身份，边界清晰。",
        "es": "Tres identidades. Límites claros.",
        "fr": "Trois identités. Des frontières claires.",
        "ar": "ثلاث هويات وحدود واضحة.",
        "pt-BR": "Três identidades. Limites claros.",
        "ja": "3つのアイデンティティ。明確な境界。",
        "de": "Drei Identitäten. Klare Grenzen.",
        "ru": "Три идентичности. Чёткие границы.",
        "th": "สามอัตลักษณ์ ขอบเขตชัดเจน",
        "vi": "Ba bản sắc. Ranh giới rõ ràng."
    },
    "Follow the work as it takes shape.": {
        "id": "Ikuti proses saat karya berkembang.",
        "zh-CN": "关注作品逐步成形的过程。",
        "es": "Sigue el proceso mientras el trabajo toma forma.",
        "fr": "Suivez le travail au fil de sa création.",
        "ar": "تابع العمل وهو يتشكل.",
        "pt-BR": "Acompanhe o trabalho enquanto ganha forma.",
        "ja": "形になっていく制作の歩みを追う。",
        "de": "Verfolge, wie die Arbeit Gestalt annimmt.",
        "ru": "Следите, как формируется работа.",
        "th": "ติดตามผลงานที่ค่อย ๆ เป็นรูปเป็นร่าง",
        "vi": "Theo dõi quá trình hình thành các dự án."
    },
    "UnRenatx is the studio identity behind original games and creative software. Metaphy is the original-game brand. ASTProject is the studio's separate software family.": {
        "id": "UnRenatx adalah identitas studio di balik game orisinal dan perangkat lunak kreatif. Metaphy adalah merek game orisinal. ASTProject merupakan keluarga perangkat lunak terpisah milik studio.",
        "zh-CN": "UnRenatx 是原创游戏和创意软件背后的工作室品牌。Metaphy 是原创游戏品牌。ASTProject 是工作室独立的软件系列。",
        "es": "UnRenatx es la identidad del estudio detrás de los juegos originales y el software creativo. Metaphy es la marca de juegos originales. ASTProject es la familia de software independiente del estudio.",
        "de": "UnRenatx ist die Studioidentität hinter Originalspielen und kreativer Software. Metaphy ist die Marke für Originalspiele. ASTProject ist die eigenständige Softwarefamilie des Studios.",
        "fr": "UnRenatx est l’identité du studio derrière les jeux originaux et les logiciels créatifs. Metaphy est la marque de jeux originaux. ASTProject est la famille logicielle indépendante du studio.",
        "ar": "UnRenatx هي هوية الاستوديو الذي يقف وراء الألعاب الأصلية والبرمجيات الإبداعية. Metaphy هي علامة الألعاب الأصلية. أما ASTProject فهي عائلة برمجيات مستقلة تابعة للاستوديو.",
        "pt-BR": "UnRenatx é a identidade do estúdio por trás de jogos originais e softwares criativos. Metaphy é a marca de jogos originais. ASTProject é uma família de softwares independente do estúdio.",
        "ja": "UnRenatxは、オリジナルゲームとクリエイティブソフトウェアを手がけるスタジオのブランドです。Metaphyはオリジナルゲームのブランドで、ASTProjectはスタジオ独立のソフトウェアシリーズです。",
        "ru": "UnRenatx — студийный бренд, стоящий за оригинальными играми и творческими программами. Metaphy — бренд оригинальных игр. ASTProject — отдельное семейство программного обеспечения студии.",
        "th": "UnRenatx คืออัตลักษณ์ของสตูดิโอที่อยู่เบื้องหลังเกมต้นฉบับและซอฟต์แวร์สร้างสรรค์ Metaphy คือแบรนด์เกมต้นฉบับ ส่วน ASTProject คือกลุ่มซอฟต์แวร์อิสระของสตูดิโอ",
        "vi": "UnRenatx là thương hiệu studio đứng sau các trò chơi nguyên bản và phần mềm sáng tạo. Metaphy là thương hiệu trò chơi nguyên bản. ASTProject là hệ sản phẩm phần mềm độc lập của studio."
    },
    "UnRenatx develops original interactive experiences and creative software with clear product identities.": {
        "id": "UnRenatx mengembangkan pengalaman interaktif orisinal dan perangkat lunak kreatif dengan identitas produk yang jelas.",
        "zh-CN": "UnRenatx 致力于开发具有明确产品身份的原创互动体验和创意软件。",
        "es": "UnRenatx desarrolla experiencias interactivas originales y software creativo con identidades de producto bien definidas.",
        "de": "UnRenatx entwickelt originelle interaktive Erlebnisse und kreative Software mit klaren Produktidentitäten.",
        "fr": "UnRenatx développe des expériences interactives originales et des logiciels créatifs aux identités de produit bien définies.",
        "ar": "تطوّر UnRenatx تجارب تفاعلية أصلية وبرمجيات إبداعية بهويات واضحة لكل منتج.",
        "pt-BR": "A UnRenatx desenvolve experiências interativas originais e softwares criativos com identidades de produto bem definidas.",
        "ja": "UnRenatxは、明確な製品アイデンティティを持つ独自のインタラクティブ体験とクリエイティブソフトウェアを開発しています。",
        "ru": "UnRenatx разрабатывает оригинальные интерактивные проекты и творческие программы с чёткой идентичностью каждого продукта.",
        "th": "UnRenatx พัฒนาประสบการณ์อินเทอร์แอกทีฟต้นฉบับและซอฟต์แวร์สร้างสรรค์ โดยกำหนดอัตลักษณ์ของแต่ละผลิตภัณฑ์อย่างชัดเจน",
        "vi": "UnRenatx phát triển trải nghiệm tương tác nguyên bản và phần mềm sáng tạo với bản sắc sản phẩm rõ ràng."
    },
    "MetaphyProject is the umbrella for these three titles. It is not a fourth game. MetaphyDungeon is a dungeon-tool foundation in the DevTools family.": {
        "id": "MetaphyProject adalah payung bagi ketiga judul ini, bukan game keempat. MetaphyDungeon merupakan fondasi alat dungeon dalam keluarga DevTools.",
        "zh-CN": "MetaphyProject 是这三款游戏的总项目，并不是第四款游戏。MetaphyDungeon 是 DevTools 系列中的地牢工具基础。",
        "es": "MetaphyProject reúne estos tres títulos; no es un cuarto juego. MetaphyDungeon es una base de herramientas de mazmorras dentro de la familia DevTools.",
        "de": "MetaphyProject ist das Dach für diese drei Titel und kein viertes Spiel. MetaphyDungeon ist eine Grundlage für Dungeon-Tools innerhalb der DevTools-Familie.",
        "fr": "MetaphyProject regroupe ces trois titres ; ce n’est pas un quatrième jeu. MetaphyDungeon est une base d’outils de donjon au sein de la famille DevTools.",
        "ar": "MetaphyProject هو المظلّة التي تجمع هذه العناوين الثلاثة، وليس لعبة رابعة. MetaphyDungeon هو أساس لأدوات تصميم الزنزانات ضمن عائلة DevTools.",
        "pt-BR": "MetaphyProject é o guarda-chuva desses três títulos, não um quarto jogo. MetaphyDungeon é uma base de ferramentas de masmorras dentro da família DevTools.",
        "ja": "MetaphyProjectはこの3作品をまとめる枠組みであり、4作目のゲームではありません。MetaphyDungeonはDevToolsファミリーに属するダンジョン制作ツールの基盤です。",
        "ru": "MetaphyProject объединяет эти три игры и не является четвёртой игрой. MetaphyDungeon — основа инструментов для создания подземелий в семействе DevTools.",
        "th": "MetaphyProject เป็นกรอบรวมเกมทั้งสามเรื่องนี้ ไม่ใช่เกมเรื่องที่สี่ ส่วน MetaphyDungeon เป็นรากฐานเครื่องมือสร้างดันเจียนในกลุ่ม DevTools",
        "vi": "MetaphyProject là hệ thống bao quát ba tựa game này, không phải trò chơi thứ tư. MetaphyDungeon là nền tảng công cụ tạo hầm ngục thuộc nhóm DevTools."
    },
    "Internal validation is separate from public game reviews. A checkpoint is evidence about a defined test run, not a product or player rating.": {
        "id": "Validasi internal berbeda dari ulasan game publik. Sebuah checkpoint adalah bukti dari rangkaian pengujian tertentu, bukan peringkat produk atau pemain.",
        "zh-CN": "内部验证与公开游戏评价是两回事。检查点记录的是特定测试运行的证据，并非产品评分或玩家评分。",
        "es": "La validación interna es distinta de las reseñas públicas. Un punto de control documenta una prueba concreta, no una calificación del producto ni de los jugadores.",
        "de": "Interne Validierung ist von öffentlichen Spielerezensionen getrennt. Ein Checkpoint dokumentiert einen bestimmten Testlauf und ist weder eine Produkt- noch eine Spielerbewertung.",
        "fr": "La validation interne est distincte des avis publics sur les jeux. Un point de contrôle documente un test précis, et non une note de produit ou de joueur.",
        "ar": "يختلف التحقق الداخلي عن مراجعات الألعاب العامة. نقطة التحقق هي دليل على تشغيل اختبار محدد، وليست تقييماً للمنتج أو للاعبين.",
        "pt-BR": "A validação interna é diferente das avaliações públicas dos jogos. Um checkpoint registra evidências de uma execução de teste específica, não uma nota do produto ou dos jogadores.",
        "ja": "内部検証は一般公開されるゲームレビューとは異なります。チェックポイントは特定のテスト実行の証拠であり、製品評価やプレイヤー評価ではありません。",
        "ru": "Внутренняя проверка не является публичным обзором игры. Контрольная точка фиксирует результаты конкретного тестового запуска, а не рейтинг продукта или оценку игроков.",
        "th": "การตรวจสอบภายในแยกจากรีวิวเกมสาธารณะ จุดตรวจสอบคือหลักฐานจากการทดสอบรอบที่กำหนด ไม่ใช่คะแนนผลิตภัณฑ์หรือคะแนนจากผู้เล่น",
        "vi": "Việc kiểm định nội bộ khác với đánh giá trò chơi công khai. Một checkpoint là bằng chứng của một lần chạy thử cụ thể, không phải điểm xếp hạng sản phẩm hay đánh giá từ người chơi."
    },
    "A story-first, turn-based game experience within the MetaphyProject family. Detailed public information is pending.": {
        "id": "Pengalaman game berbasis cerita dan turn-based dalam keluarga MetaphyProject. Informasi publik yang lebih rinci masih menunggu konfirmasi.",
        "zh-CN": "MetaphyProject 系列中的一款以故事为核心的回合制游戏。更多公开信息有待确认。",
        "es": "Una experiencia narrativa por turnos dentro de la familia MetaphyProject. La información pública detallada está pendiente.",
        "de": "Ein storyorientiertes, rundenbasiertes Spielerlebnis innerhalb der MetaphyProject-Familie. Detaillierte öffentliche Informationen stehen noch aus.",
        "fr": "Une expérience narrative au tour par tour au sein de la famille MetaphyProject. Les informations publiques détaillées restent à confirmer.",
        "ar": "تجربة لعب تعتمد على القصة والأدوار ضمن عائلة MetaphyProject. لا تزال التفاصيل العامة قيد التأكيد.",
        "pt-BR": "Uma experiência de jogo narrativa e por turnos dentro da família MetaphyProject. As informações públicas detalhadas ainda estão pendentes.",
        "ja": "MetaphyProjectファミリーに属する、ストーリー重視のターン制ゲームです。詳細な公開情報は準備中です。",
        "ru": "Сюжетная пошаговая игра во вселенной MetaphyProject. Подробная публичная информация пока готовится.",
        "th": "ประสบการณ์เกมเน้นเนื้อเรื่องและการเล่นแบบผลัดตาในตระกูล MetaphyProject ข้อมูลสาธารณะโดยละเอียดกำลังรอการยืนยัน",
        "vi": "Trải nghiệm trò chơi theo lượt, lấy cốt truyện làm trọng tâm trong gia đình MetaphyProject. Thông tin công khai chi tiết sẽ được cập nhật sau."
    },
    "A PC-first RPG prototype focused on character systems, combat, progression and procedural worlds.": {
        "id": "Prototipe RPG yang mengutamakan PC, berfokus pada sistem karakter, pertarungan, progresi, dan dunia prosedural.",
        "zh-CN": "一款以 PC 为优先平台的 RPG 原型，重点关注角色系统、战斗、成长和程序生成世界。",
        "es": "Un prototipo de RPG orientado primero a PC, centrado en sistemas de personajes, combate, progresión y mundos procedurales.",
        "de": "Ein PC-orientierter RPG-Prototyp mit Fokus auf Charaktersysteme, Kampf, Fortschritt und prozedurale Welten.",
        "fr": "Un prototype de RPG conçu d’abord pour PC, axé sur les systèmes de personnages, le combat, la progression et les mondes procéduraux.",
        "ar": "نموذج أولي للعبة تقمّص أدوار موجه للحاسوب، يركّز على أنظمة الشخصيات والقتال والتقدم والعوالم المُولّدة إجرائياً.",
        "pt-BR": "Um protótipo de RPG com foco inicial em PC, centrado em sistemas de personagens, combate, progressão e mundos procedurais.",
        "ja": "キャラクターシステム、戦闘、成長、プロシージャル生成の世界に重点を置いた、PC向けRPGプロトタイプです。",
        "ru": "Прототип RPG в первую очередь для ПК, ориентированный на системы персонажей, сражения, развитие и процедурно создаваемые миры.",
        "th": "ต้นแบบเกม RPG ที่พัฒนาโดยเน้น PC เป็นหลัก มุ่งเน้นระบบตัวละคร การต่อสู้ ความก้าวหน้า และโลกที่สร้างขึ้นแบบโพรซีเยอร์",
        "vi": "Bản mẫu RPG ưu tiên PC, tập trung vào hệ thống nhân vật, chiến đấu, phát triển và thế giới được tạo theo thủ tục."
    },
    "UnRenatx Studio — Games, DevTools & Creative Software": {
        "id": "UnRenatx Studio — Game, DevTools & Perangkat Lunak Kreatif",
        "zh-CN": "UnRenatx 工作室 — 游戏、开发工具与创意软件",
        "es": "UnRenatx Studio — Juegos, herramientas de desarrollo y software creativo",
        "de": "UnRenatx Studio — Spiele, Entwicklungstools und kreative Software",
        "fr": "UnRenatx Studio — Jeux, outils de développement et logiciels créatifs",
        "ar": "استوديو UnRenatx — الألعاب وأدوات التطوير والبرمجيات الإبداعية",
        "pt-BR": "UnRenatx Studio — Jogos, ferramentas de desenvolvimento e software criativo",
        "ja": "UnRenatx Studio — ゲーム、開発ツール、クリエイティブソフトウェア",
        "ru": "Студия UnRenatx — игры, инструменты разработки и творческие программы",
        "th": "UnRenatx Studio — เกม เครื่องมือพัฒนา และซอฟต์แวร์สร้างสรรค์",
        "vi": "UnRenatx Studio — Trò chơi, DevTools và phần mềm sáng tạo"
    },
    "Independent creative studio · Original IP & software": {
        "id": "Studio kreatif independen · IP orisinal & perangkat lunak",
        "zh-CN": "独立创意工作室 · 原创知识产权与软件",
        "es": "Estudio creativo independiente · Propiedad intelectual original y software",
        "de": "Unabhängiges Kreativstudio · Eigene IPs und Software",
        "fr": "Studio créatif indépendant · Propriétés intellectuelles originales et logiciels",
        "ar": "استوديو إبداعي مستقل · ملكية فكرية أصلية وبرمجيات",
        "pt-BR": "Estúdio criativo independente · Propriedade intelectual original e software",
        "ja": "独立系クリエイティブスタジオ · オリジナルIPとソフトウェア",
        "ru": "Независимая творческая студия · Оригинальные проекты и программное обеспечение",
        "th": "สตูดิโอสร้างสรรค์อิสระ · ทรัพย์สินทางปัญญาต้นฉบับและซอฟต์แวร์",
        "vi": "Studio sáng tạo độc lập · Sở hữu trí tuệ nguyên bản và phần mềm"
    },
    "groups three distinct games, supported by a separate DevTools family.": {
        "id": "menaungi tiga game berbeda yang didukung oleh keluarga DevTools tersendiri.",
        "zh-CN": "旗下包含三款不同的游戏，并由独立的 DevTools 系列提供支持。",
        "es": "agrupa tres juegos distintos, respaldados por una familia independiente de herramientas de desarrollo.",
        "de": "fasst drei eigenständige Spiele zusammen, die von einer separaten DevTools-Familie unterstützt werden.",
        "fr": "réunit trois jeux distincts, soutenus par une famille d’outils de développement séparée.",
        "ar": "تجمع ثلاث ألعاب مستقلة تدعمها عائلة منفصلة من أدوات التطوير.",
        "pt-BR": "reúne três jogos distintos, apoiados por uma família separada de ferramentas de desenvolvimento.",
        "ja": "3つの異なるゲームをまとめ、それらを独立したDevToolsファミリーが支えています。",
        "ru": "объединяет три самостоятельные игры, поддержку которым оказывает отдельное семейство DevTools.",
        "th": "รวบรวมเกมที่แตกต่างกันสามเกม โดยมีตระกูล DevTools แยกต่างหากคอยสนับสนุน",
        "vi": "tập hợp ba trò chơi riêng biệt, được hỗ trợ bởi một nhóm DevTools độc lập."
    },
    "is an independent software family under UnRenatx, not under Metaphy.": {
        "id": "adalah keluarga perangkat lunak independen di bawah UnRenatx, bukan Metaphy.",
        "zh-CN": "是 UnRenatx 旗下的独立软件系列，而不属于 Metaphy。",
        "es": "es una familia de software independiente de UnRenatx, no de Metaphy.",
        "de": "ist eine eigenständige Softwarefamilie unter UnRenatx und gehört nicht zu Metaphy.",
        "fr": "est une famille logicielle indépendante sous UnRenatx, et non sous Metaphy.",
        "ar": "هي عائلة برمجيات مستقلة تابعة لـ UnRenatx وليست تابعة لـ Metaphy.",
        "pt-BR": "é uma família de software independente da UnRenatx, não da Metaphy.",
        "ja": "はUnRenatx傘下の独立したソフトウェアシリーズであり、Metaphyには属しません。",
        "ru": "— самостоятельное семейство программного обеспечения UnRenatx, а не Metaphy.",
        "th": "เป็นกลุ่มซอฟต์แวร์อิสระภายใต้ UnRenatx ไม่ได้อยู่ภายใต้ Metaphy",
        "vi": "là một nhóm sản phẩm phần mềm độc lập thuộc UnRenatx, không thuộc Metaphy."
    },
    "A distinct original game in the MetaphyProject family. Its public synopsis and detailed feature list are not published yet.": {
        "id": "Game orisinal tersendiri dalam keluarga MetaphyProject. Sinopsis publik dan daftar fitur terperincinya belum diterbitkan.",
        "zh-CN": "MetaphyProject 系列中的一款独立原创游戏。其公开简介和详细功能列表尚未发布。",
        "es": "Un juego original e independiente de la familia MetaphyProject. Su sinopsis pública y la lista detallada de funciones aún no se han publicado.",
        "de": "Ein eigenständiges Originalspiel innerhalb der MetaphyProject-Familie. Die öffentliche Zusammenfassung und die detaillierte Funktionsliste wurden noch nicht veröffentlicht.",
        "fr": "Un jeu original à part entière au sein de la famille MetaphyProject. Son synopsis public et sa liste détaillée de fonctionnalités ne sont pas encore publiés.",
        "ar": "لعبة أصلية مستقلة ضمن عائلة MetaphyProject. لم يُنشر بعد ملخصها العام أو قائمة ميزاتها التفصيلية.",
        "pt-BR": "Um jogo original distinto dentro da família MetaphyProject. Sua sinopse pública e a lista detalhada de recursos ainda não foram publicadas.",
        "ja": "MetaphyProjectファミリーに属する独立したオリジナルゲームです。一般向けの概要と詳細な機能一覧はまだ公開されていません。",
        "ru": "Самостоятельная оригинальная игра в семействе MetaphyProject. Её публичное описание и подробный список функций пока не опубликованы.",
        "th": "เกมต้นฉบับอีกหนึ่งเกมในตระกูล MetaphyProject โดยยังไม่มีการเผยแพร่เรื่องย่อสาธารณะและรายการคุณสมบัติโดยละเอียด",
        "vi": "Một trò chơi nguyên bản riêng biệt trong gia đình MetaphyProject. Phần giới thiệu công khai và danh sách tính năng chi tiết vẫn chưa được công bố."
    },
    "Editors and supporting systems that help build Metaphy games. Character, dungeon and story authoring belong here, not in the game-title list.": {
        "id": "Editor dan sistem pendukung untuk membangun game Metaphy. Pembuatan karakter, dungeon, dan cerita termasuk di sini, bukan dalam daftar judul game.",
        "zh-CN": "用于制作 Metaphy 游戏的编辑器和支持系统。角色、地牢与故事创作属于这一类别，不应列入游戏标题列表。",
        "es": "Editores y sistemas de apoyo para crear juegos de Metaphy. La creación de personajes, mazmorras e historias pertenece aquí, no a la lista de juegos.",
        "de": "Editoren und unterstützende Systeme zur Entwicklung von Metaphy-Spielen. Die Erstellung von Figuren, Dungeons und Geschichten gehört hierher, nicht in die Spieleliste.",
        "fr": "Des éditeurs et systèmes de soutien pour créer les jeux Metaphy. La création de personnages, de donjons et d’histoires relève de cette catégorie, pas de la liste des jeux.",
        "ar": "محررات وأنظمة مساندة تساعد في إنشاء ألعاب Metaphy. يندرج تأليف الشخصيات والمتاهات والقصص هنا، وليس ضمن قائمة عناوين الألعاب.",
        "pt-BR": "Editores e sistemas de apoio para criar jogos Metaphy. A criação de personagens, masmorras e histórias pertence a esta categoria, não à lista de jogos.",
        "ja": "Metaphyのゲーム制作を支えるエディターと支援システムです。キャラクター、ダンジョン、物語の制作はここに含まれ、ゲームタイトル一覧には含まれません。",
        "ru": "Редакторы и вспомогательные системы для создания игр Metaphy. Инструменты для персонажей, подземелий и историй относятся сюда, а не к списку игр.",
        "th": "เอดิเตอร์และระบบสนับสนุนที่ช่วยสร้างเกม Metaphy เครื่องมือสร้างตัวละคร ดันเจียน และเรื่องราวจัดอยู่ในหมวดนี้ ไม่ใช่รายชื่อเกม",
        "vi": "Các trình biên tập và hệ thống hỗ trợ xây dựng trò chơi Metaphy. Công cụ tạo nhân vật, hầm ngục và cốt truyện thuộc nhóm này, không phải danh sách tựa game."
    },
    "A separate family of creative software concepts and prototypes, including CAD, writing, image, rigging and video tools. ASTProject does not use the Metaphy brand.": {
        "id": "Keluarga terpisah berisi konsep dan prototipe perangkat lunak kreatif, termasuk alat CAD, penulisan, gambar, rigging, dan video. ASTProject tidak menggunakan merek Metaphy.",
        "zh-CN": "一个独立的创意软件概念与原型系列，涵盖 CAD、写作、图像、绑定和视频工具。ASTProject 不使用 Metaphy 品牌。",
        "es": "Una familia independiente de conceptos y prototipos de software creativo, con herramientas de CAD, escritura, imagen, rigging y vídeo. ASTProject no utiliza la marca Metaphy.",
        "de": "Eine separate Familie kreativer Softwarekonzepte und Prototypen mit CAD-, Schreib-, Bild-, Rigging- und Videowerkzeugen. ASTProject verwendet nicht die Marke Metaphy.",
        "fr": "Une famille distincte de concepts et prototypes de logiciels créatifs comprenant des outils de CAO, d’écriture, d’image, de rigging et de vidéo. ASTProject n’utilise pas la marque Metaphy.",
        "ar": "عائلة منفصلة من مفاهيم ونماذج البرمجيات الإبداعية، تشمل أدوات CAD والكتابة والصور والتحريك الهيكلي والفيديو. لا تستخدم ASTProject علامة Metaphy.",
        "pt-BR": "Uma família separada de conceitos e protótipos de software criativo, incluindo ferramentas de CAD, escrita, imagem, rigging e vídeo. A ASTProject não utiliza a marca Metaphy.",
        "ja": "CAD、文章作成、画像、リギング、動画ツールを含む、独立したクリエイティブソフトウェアの構想とプロトタイプ群です。ASTProjectはMetaphyブランドを使用しません。",
        "ru": "Отдельное семейство концепций и прототипов творческого ПО, включая инструменты CAD, письма, обработки изображений, риггинга и видео. ASTProject не использует бренд Metaphy.",
        "th": "กลุ่มแนวคิดและต้นแบบซอฟต์แวร์สร้างสรรค์ที่แยกต่างหาก ครอบคลุมเครื่องมือ CAD การเขียน ภาพ การริกกิง และวิดีโอ โดย ASTProject ไม่ใช้แบรนด์ Metaphy",
        "vi": "Một nhóm ý tưởng và bản mẫu phần mềm sáng tạo riêng biệt, gồm công cụ CAD, viết lách, hình ảnh, rigging và video. ASTProject không sử dụng thương hiệu Metaphy."
    },
    "Recorded validation result for the CP-006 checkpoint.": {
        "id": "Hasil validasi yang tercatat untuk checkpoint CP-006.",
        "zh-CN": "CP-006 检查点的已记录验证结果。",
        "es": "Resultado de validación registrado para el checkpoint CP-006.",
        "de": "Dokumentiertes Validierungsergebnis für den Checkpoint CP-006.",
        "fr": "Résultat de validation enregistré pour le point de contrôle CP-006.",
        "ar": "نتيجة التحقق المسجلة لنقطة الفحص CP-006.",
        "pt-BR": "Resultado de validação registrado para o checkpoint CP-006.",
        "ja": "CP-006チェックポイントで記録された検証結果です。",
        "ru": "Зафиксированный результат проверки для контрольной точки CP-006.",
        "th": "ผลการตรวจสอบที่บันทึกไว้สำหรับจุดตรวจสอบ CP-006",
        "vi": "Kết quả xác minh đã được ghi nhận cho checkpoint CP-006."
    },
    "The independent studio identity behind the development and creative work.": {
        "id": "Identitas studio independen di balik pekerjaan pengembangan dan kreatif.",
        "zh-CN": "开展开发与创意工作的独立工作室品牌。",
        "es": "La identidad del estudio independiente que está detrás del desarrollo y del trabajo creativo.",
        "de": "Die unabhängige Studioidentität hinter der Entwicklungs- und Kreativarbeit.",
        "fr": "L’identité du studio indépendant à l’origine du développement et du travail créatif.",
        "ar": "هوية الاستوديو المستقل الذي يقف وراء أعمال التطوير والإبداع.",
        "pt-BR": "A identidade do estúdio independente por trás do desenvolvimento e do trabalho criativo.",
        "ja": "開発とクリエイティブ活動を担う独立スタジオのブランドです。",
        "ru": "Идентичность независимой студии, стоящей за разработкой и творческой работой.",
        "th": "อัตลักษณ์ของสตูดิโออิสระที่อยู่เบื้องหลังงานพัฒนาและงานสร้างสรรค์",
        "vi": "Bản sắc của studio độc lập đứng sau công việc phát triển và sáng tạo."
    },
    "The home of three MetaphyProject game titles and the DevTools built to support them.": {
        "id": "Rumah bagi tiga judul game MetaphyProject dan DevTools yang dibuat untuk mendukungnya.",
        "zh-CN": "汇集三款 MetaphyProject 游戏及其配套 DevTools 的平台。",
        "es": "El hogar de los tres títulos de MetaphyProject y de las herramientas de desarrollo creadas para respaldarlos.",
        "de": "Die Heimat der drei MetaphyProject-Spiele und der dafür entwickelten DevTools.",
        "fr": "Le foyer des trois jeux MetaphyProject et des outils de développement conçus pour les accompagner.",
        "ar": "موطن عناوين ألعاب MetaphyProject الثلاثة وأدوات DevTools التي صُممت لدعمها.",
        "pt-BR": "O espaço dos três títulos de MetaphyProject e das ferramentas de desenvolvimento criadas para apoiá-los.",
        "ja": "3つのMetaphyProjectゲームタイトルと、それらを支えるために開発されたDevToolsの拠点です。",
        "ru": "Дом для трёх игр MetaphyProject и инструментов DevTools, созданных для их поддержки.",
        "th": "พื้นที่รวมเกมทั้งสามเรื่องของ MetaphyProject และ DevTools ที่สร้างขึ้นเพื่อสนับสนุนเกมเหล่านั้น",
        "vi": "Nơi quy tụ ba tựa game MetaphyProject cùng bộ DevTools được xây dựng để hỗ trợ chúng."
    },
    "Original creative authorship is credited to MZ. Current public channels are gathered in the creator hub.": {
        "id": "Kepengarangan karya kreatif orisinal dikreditkan kepada MZ. Kanal publik saat ini dihimpun di pusat kreator.",
        "zh-CN": "原创创作署名归于 MZ。当前公开渠道集中展示在创作者主页中。",
        "es": "La autoría creativa original se atribuye a MZ. Los canales públicos actuales están reunidos en el centro del creador.",
        "de": "Die ursprüngliche kreative Urheberschaft wird MZ zugeschrieben. Die aktuellen öffentlichen Kanäle sind im Creator-Hub gebündelt.",
        "fr": "La création originale est créditée à MZ. Les canaux publics actuels sont regroupés dans l’espace du créateur.",
        "ar": "يُنسب التأليف الإبداعي الأصلي إلى MZ. وتُجمع القنوات العامة الحالية في مركز المبدع.",
        "pt-BR": "A autoria criativa original é creditada a MZ. Os canais públicos atuais estão reunidos no hub do criador.",
        "ja": "オリジナル作品の作者としてMZをクレジットしています。現在の公開チャンネルはクリエイターハブにまとめています。",
        "ru": "Авторство оригинальных творческих работ указано за MZ. Актуальные публичные каналы собраны в профиле автора.",
        "th": "ผลงานสร้างสรรค์ต้นฉบับให้เครดิตผู้สร้างแก่ MZ ช่องทางสาธารณะปัจจุบันรวบรวมไว้ที่ศูนย์รวมครีเอเตอร์",
        "vi": "Quyền tác giả sáng tạo nguyên bản được ghi nhận cho MZ. Các kênh công khai hiện tại được tập hợp tại trung tâm nhà sáng tạo."
    },
    "Games, tools and software move at different speeds. We publish their state separately, distinguish plans from implemented work, and avoid presenting a prototype as a finished product.": {
        "id": "Game, alat, dan perangkat lunak berkembang dengan kecepatan berbeda. Kami memublikasikan statusnya secara terpisah, membedakan rencana dari pekerjaan yang sudah diterapkan, dan tidak menyajikan prototipe sebagai produk jadi.",
        "zh-CN": "游戏、工具和软件的开发进度各不相同。我们分别公布它们的状态，区分计划与已实现的工作，并避免将原型描述为成品。",
        "es": "Los juegos, las herramientas y el software avanzan a ritmos distintos. Publicamos sus estados por separado, diferenciamos los planes del trabajo implementado y evitamos presentar un prototipo como un producto terminado.",
        "de": "Spiele, Tools und Software entwickeln sich unterschiedlich schnell. Wir veröffentlichen ihren Status getrennt, unterscheiden Pläne von bereits umgesetzter Arbeit und stellen Prototypen nicht als fertige Produkte dar.",
        "fr": "Les jeux, les outils et les logiciels avancent à des rythmes différents. Nous publions leur état séparément, distinguons les projets du travail réalisé et évitons de présenter un prototype comme un produit fini.",
        "ar": "تتقدم الألعاب والأدوات والبرمجيات بسرعات مختلفة. ننشر حالة كل منها بشكل منفصل، ونميز بين الخطط والعمل المنفذ، ونتجنب عرض النموذج الأولي على أنه منتج مكتمل.",
        "pt-BR": "Jogos, ferramentas e softwares evoluem em ritmos diferentes. Publicamos seus estados separadamente, distinguimos planos de trabalho implementado e evitamos apresentar um protótipo como produto final.",
        "ja": "ゲーム、ツール、ソフトウェアはそれぞれ異なる速度で進みます。状態を個別に公開し、計画と実装済みの作業を区別して、プロトタイプを完成品として紹介しないようにしています。",
        "ru": "Игры, инструменты и программы развиваются с разной скоростью. Мы публикуем их статусы отдельно, различаем планы и реализованную работу и не выдаём прототип за готовый продукт.",
        "th": "เกม เครื่องมือ และซอฟต์แวร์มีความคืบหน้าแตกต่างกัน เราเผยแพร่สถานะแยกจากกัน แยกแผนงานออกจากสิ่งที่ลงมือทำแล้ว และไม่แสดงต้นแบบราวกับเป็นผลิตภัณฑ์ที่เสร็จสมบูรณ์",
        "vi": "Trò chơi, công cụ và phần mềm phát triển với tốc độ khác nhau. Chúng tôi công bố trạng thái riêng biệt, phân biệt kế hoạch với phần đã triển khai và không giới thiệu bản mẫu như một sản phẩm hoàn chỉnh."
    },
    "No unannounced release dates, store listings or public scores are implied.": {
        "id": "Tidak ada tanggal rilis, daftar toko, atau skor publik yang belum diumumkan yang dimaksudkan.",
        "zh-CN": "此处并未暗示任何尚未公布的发布日期、商店页面或公开评分。",
        "es": "No se está insinuando ninguna fecha de lanzamiento, ficha en tiendas ni puntuación pública que no haya sido anunciada.",
        "de": "Es werden keine unangekündigten Veröffentlichungstermine, Store-Einträge oder öffentlichen Bewertungen angedeutet.",
        "fr": "Aucune date de sortie, fiche de boutique ou note publique non annoncée n’est sous-entendue.",
        "ar": "لا يتضمن ذلك أي إيحاء بمواعيد إصدار أو صفحات متاجر أو تقييمات عامة لم يُعلن عنها.",
        "pt-BR": "Não há qualquer indicação de datas de lançamento, páginas em lojas ou pontuações públicas que ainda não tenham sido anunciadas.",
        "ja": "未発表の発売日、ストア掲載、公開スコアを示唆するものではありません。",
        "ru": "Здесь не подразумеваются неанонсированные даты выпуска, страницы магазинов или публичные оценки.",
        "th": "ไม่มีการสื่อเป็นนัยถึงวันวางจำหน่าย รายการบนร้านค้า หรือคะแนนสาธารณะที่ยังไม่ได้ประกาศ",
        "vi": "Không hàm ý bất kỳ ngày phát hành, trang cửa hàng hay điểm đánh giá công khai nào chưa được công bố."
    },
    "UnRenatx Studio · Original game brand: Metaphy. Project states are published only when confirmed.": {
        "id": "UnRenatx Studio · Merek game orisinal: Metaphy. Status proyek hanya dipublikasikan setelah dikonfirmasi.",
        "zh-CN": "UnRenatx 工作室 · 原创游戏品牌：Metaphy。项目状态仅在确认后发布。",
        "es": "UnRenatx Studio · Marca de juegos originales: Metaphy. Los estados de los proyectos solo se publican cuando están confirmados.",
        "de": "UnRenatx Studio · Marke für Originalspiele: Metaphy. Projektstatus wird nur nach Bestätigung veröffentlicht.",
        "fr": "UnRenatx Studio · Marque de jeux originaux : Metaphy. L’état des projets n’est publié qu’après confirmation.",
        "ar": "استوديو UnRenatx · علامة الألعاب الأصلية: Metaphy. لا تُنشر حالات المشاريع إلا بعد التأكد منها.",
        "pt-BR": "UnRenatx Studio · Marca de jogos originais: Metaphy. Os estados dos projetos só são publicados após confirmação.",
        "ja": "UnRenatx Studio · オリジナルゲームブランド：Metaphy。プロジェクトの状態は確認後にのみ公開されます。",
        "ru": "UnRenatx Studio · Бренд оригинальных игр: Metaphy. Статусы проектов публикуются только после подтверждения.",
        "th": "UnRenatx Studio · แบรนด์เกมต้นฉบับ: Metaphy เผยแพร่สถานะโครงการเมื่อได้รับการยืนยันแล้วเท่านั้น",
        "vi": "UnRenatx Studio · Thương hiệu trò chơi nguyên bản: Metaphy. Trạng thái dự án chỉ được công bố khi đã xác nhận."
    },
    "MetaphyProject is the umbrella for three distinct original game titles: MetaphyRe:Memorized, MetaphyUnMemorized and MetaphyRPG. Each title has its own identity and public profile. The umbrella is not a fourth game.": {
        "id": "MetaphyProject adalah payung bagi tiga judul game orisinal yang berbeda: MetaphyRe:Memorized, MetaphyUnMemorized, dan MetaphyRPG. Setiap judul memiliki identitas dan profil publik sendiri. MetaphyProject bukan game keempat.",
        "zh-CN": "MetaphyProject 是三款不同原创游戏的总项目：MetaphyRe:Memorized、MetaphyUnMemorized 和 MetaphyRPG。每款游戏都有自己的身份和公开页面。这个总项目并不是第四款游戏。",
        "es": "MetaphyProject reúne tres títulos de juegos originales distintos: MetaphyRe:Memorized, MetaphyUnMemorized y MetaphyRPG. Cada título tiene su propia identidad y perfil público. El conjunto no es un cuarto juego.",
        "de": "MetaphyProject ist das Dach für drei eigenständige Originalspiele: MetaphyRe:Memorized, MetaphyUnMemorized und MetaphyRPG. Jeder Titel hat eine eigene Identität und ein eigenes öffentliches Profil. Das Dach ist kein viertes Spiel.",
        "fr": "MetaphyProject regroupe trois jeux originaux distincts : MetaphyRe:Memorized, MetaphyUnMemorized et MetaphyRPG. Chaque titre possède sa propre identité et son profil public. L’ensemble ne constitue pas un quatrième jeu.",
        "ar": "MetaphyProject هو المظلّة التي تجمع ثلاثة عناوين ألعاب أصلية ومختلفة: MetaphyRe:Memorized وMetaphyUnMemorized وMetaphyRPG. لكل عنوان هويته وملفه العام الخاص. هذه المظلّة ليست لعبة رابعة.",
        "pt-BR": "MetaphyProject reúne três títulos de jogos originais distintos: MetaphyRe:Memorized, MetaphyUnMemorized e MetaphyRPG. Cada título tem identidade e perfil público próprios. O conjunto não é um quarto jogo.",
        "ja": "MetaphyProjectは、MetaphyRe:Memorized、MetaphyUnMemorized、MetaphyRPGという3つの異なるオリジナルゲームをまとめる枠組みです。それぞれが独自のアイデンティティと公開プロフィールを持ち、4作目のゲームではありません。",
        "ru": "MetaphyProject объединяет три разные оригинальные игры: MetaphyRe:Memorized, MetaphyUnMemorized и MetaphyRPG. У каждой игры собственная идентичность и публичный профиль. Само объединение не является четвёртой игрой.",
        "th": "MetaphyProject เป็นกรอบรวมเกมต้นฉบับสามเรื่องที่แตกต่างกัน ได้แก่ MetaphyRe:Memorized, MetaphyUnMemorized และ MetaphyRPG แต่ละเรื่องมีอัตลักษณ์และโปรไฟล์สาธารณะของตนเอง กลุ่มโครงการนี้ไม่ใช่เกมเรื่องที่สี่",
        "vi": "MetaphyProject là hệ thống bao quát ba tựa game nguyên bản riêng biệt: MetaphyRe:Memorized, MetaphyUnMemorized và MetaphyRPG. Mỗi tựa game có bản sắc và hồ sơ công khai riêng. Hệ thống này không phải trò chơi thứ tư."
    },
    "MetaphyDungeon is a dungeon-editor foundation in Metaphy DevTools. It is not listed as a separate game title. Its legacy page remains available while the MetaphyDE naming relationship is reviewed.": {
        "id": "MetaphyDungeon adalah fondasi editor dungeon dalam Metaphy DevTools. Ini bukan judul game yang berdiri sendiri. Halaman lamanya tetap tersedia sementara hubungan penamaannya dengan MetaphyDE ditinjau.",
        "zh-CN": "MetaphyDungeon 是 Metaphy DevTools 中的地牢编辑器基础。它不是独立游戏标题。在审查其与 MetaphyDE 的命名关系期间，旧页面仍会保留。",
        "es": "MetaphyDungeon es una base de editor de mazmorras dentro de Metaphy DevTools. No figura como un juego independiente. Su página heredada seguirá disponible mientras se revisa su relación de nombre con MetaphyDE.",
        "de": "MetaphyDungeon ist eine Grundlage für den Dungeon-Editor innerhalb der Metaphy DevTools. Es wird nicht als eigenständiger Spieletitel geführt. Die bestehende Seite bleibt verfügbar, während die Namensbeziehung zu MetaphyDE geprüft wird.",
        "fr": "MetaphyDungeon est une base d’éditeur de donjons dans Metaphy DevTools. Il ne s’agit pas d’un jeu distinct. Son ancienne page reste disponible pendant l’examen de son lien de nommage avec MetaphyDE.",
        "ar": "MetaphyDungeon هو أساس محرر الزنزانات ضمن Metaphy DevTools. ولا يُدرج كعنوان لعبة مستقل. تظل صفحته القديمة متاحة أثناء مراجعة علاقته الاسمية بـ MetaphyDE.",
        "pt-BR": "MetaphyDungeon é uma base de editor de masmorras dentro do Metaphy DevTools. Não é listado como um jogo separado. Sua página antiga permanece disponível enquanto a relação de nomenclatura com MetaphyDE é revisada.",
        "ja": "MetaphyDungeonはMetaphy DevToolsに属するダンジョンエディターの基盤です。独立したゲームタイトルとしては扱いません。MetaphyDEとの名称上の関係を検討している間も、旧ページは利用できます。",
        "ru": "MetaphyDungeon — основа редактора подземелий в составе Metaphy DevTools. Это не отдельная игра. Старая страница остаётся доступной, пока пересматривается связь названия с MetaphyDE.",
        "th": "MetaphyDungeon เป็นรากฐานของเอดิเตอร์สร้างดันเจียนใน Metaphy DevTools ไม่ได้จัดเป็นชื่อเกมแยกต่างหาก หน้าเดิมยังคงเปิดใช้งานระหว่างการทบทวนความสัมพันธ์ของชื่อกับ MetaphyDE",
        "vi": "MetaphyDungeon là nền tảng trình chỉnh sửa hầm ngục trong Metaphy DevTools. Đây không phải một tựa game riêng. Trang cũ vẫn được giữ lại trong khi xem xét mối liên hệ tên gọi với MetaphyDE."
    },
    "Metaphy DevTools contains character, dungeon and story editing systems. These are development tools, not additional games.": {
        "id": "Metaphy DevTools mencakup sistem penyuntingan karakter, dungeon, dan cerita. Semuanya adalah alat pengembangan, bukan game tambahan.",
        "zh-CN": "Metaphy DevTools 包含角色、地牢和故事编辑系统。这些都是开发工具，而不是额外的游戏。",
        "es": "Metaphy DevTools umfasst Editiersysteme für Figuren, Dungeons und Geschichten. Dies sind Entwicklungswerkzeuge und keine zusätzlichen Spiele.",
        "de": "Metaphy DevTools comprend des systèmes d’édition de personnages, de donjons et d’histoires. Ce sont des outils de développement, pas des jeux supplémentaires.",
        "fr": "تتضمن Metaphy DevTools أنظمة لتحرير الشخصيات والزنزانات والقصص. هذه أدوات تطوير وليست ألعاباً إضافية.",
        "ar": "O Metaphy DevTools inclui sistemas de edição de personagens, masmorras e histórias. São ferramentas de desenvolvimento, não jogos adicionais.",
        "pt-BR": "Metaphy DevToolsには、キャラクター、ダンジョン、ストーリーを編集するシステムが含まれます。これらは開発ツールであり、追加のゲームではありません。",
        "ja": "Metaphy DevTools включает системы редактирования персонажей, подземелий и историй. Это инструменты разработки, а не дополнительные игры.",
        "ru": "Metaphy DevTools ประกอบด้วยระบบแก้ไขตัวละคร ดันเจียน และเรื่องราว สิ่งเหล่านี้เป็นเครื่องมือพัฒนา ไม่ใช่เกมเพิ่มเติม",
        "th": "Metaphy DevTools bao gồm các hệ thống chỉnh sửa nhân vật, hầm ngục và cốt truyện. Đây là công cụ phát triển, không phải các trò chơi bổ sung.",
        "vi": "Metaphy DevTools bao gồm các hệ thống chỉnh sửa nhân vật, hầm ngục và cốt truyện. Đây là công cụ phát triển, không phải các trò chơi bổ sung."
    },
    "MetaphyProject is the creative umbrella for three distinct Metaphy game titles. Each title has its own identity, direction and public profile. This page introduces the family; it is not a separate fourth game.": {
        "id": "MetaphyProject adalah payung kreatif bagi tiga judul game Metaphy yang berbeda. Masing-masing memiliki identitas, arah, dan profil publik sendiri. Halaman ini memperkenalkan keluarga tersebut, bukan game keempat.",
        "zh-CN": "MetaphyProject 是三款不同 Metaphy 游戏的创意总项目。每款游戏都有自己的身份、方向和公开页面。本页面介绍这一系列，而不是另一款第四游戏。",
        "es": "MetaphyProject ist das kreative Dach für drei unterschiedliche Metaphy-Spiele. Jeder Titel hat eine eigene Identität, Ausrichtung und ein öffentliches Profil. Diese Seite stellt die Reihe vor und ist kein eigenständiges viertes Spiel.",
        "de": "MetaphyProject est l’ensemble créatif qui réunit trois jeux Metaphy distincts. Chaque titre possède sa propre identité, son orientation et son profil public. Cette page présente la famille ; elle ne constitue pas un quatrième jeu.",
        "fr": "MetaphyProject هو الإطار الإبداعي الذي يجمع ثلاثة عناوين مختلفة من ألعاب Metaphy. لكل عنوان هويته واتجاهه وملفه العام. تقدم هذه الصفحة العائلة ولا تمثل لعبة رابعة مستقلة.",
        "ar": "MetaphyProject é o guarda-chuva criativo de três títulos distintos da Metaphy. Cada título tem identidade, direção e perfil público próprios. Esta página apresenta a família, não um quarto jogo separado.",
        "pt-BR": "MetaphyProjectは、異なる3つのMetaphyゲームタイトルをまとめるクリエイティブな枠組みです。各タイトルは独自のアイデンティティ、方向性、公開プロフィールを持ちます。このページはシリーズを紹介するもので、4作目のゲームではありません。",
        "ja": "MetaphyProject — творческое объединение трёх разных игр Metaphy. У каждой игры собственная идентичность, направление и публичный профиль. Эта страница представляет семейство, а не отдельную четвёртую игру.",
        "ru": "MetaphyProject เป็นกรอบสร้างสรรค์ที่รวมชื่อเกม Metaphy สามเรื่องซึ่งแตกต่างกัน แต่ละเรื่องมีอัตลักษณ์ แนวทาง และโปรไฟล์สาธารณะของตนเอง หน้านี้แนะนำกลุ่มเกม ไม่ใช่เกมเรื่องที่สี่",
        "th": "MetaphyProject là hệ thống sáng tạo bao quát ba tựa game Metaphy riêng biệt. Mỗi tựa game có bản sắc, định hướng và hồ sơ công khai riêng. Trang này giới thiệu nhóm game, không phải một trò chơi thứ tư.",
        "vi": "MetaphyProject là hệ thống sáng tạo bao quát ba tựa game Metaphy riêng biệt. Mỗi tựa game có bản sắc, định hướng và hồ sơ công khai riêng. Trang này giới thiệu nhóm game, không phải một trò chơi thứ tư."
    },
    "The MetaphyProject family brings together MetaphyRe:Memorized, MetaphyUnMemorized and MetaphyRPG. Shared branding does not make them one game; each title is developed and described separately.": {
        "id": "Keluarga MetaphyProject menyatukan MetaphyRe:Memorized, MetaphyUnMemorized, dan MetaphyRPG. Merek bersama tidak menjadikan ketiganya satu game; setiap judul dikembangkan dan dijelaskan secara terpisah.",
        "zh-CN": "MetaphyProject reúne MetaphyRe:Memorized, MetaphyUnMemorized y MetaphyRPG. Compartir una marca no los convierte en un solo juego; cada título se desarrolla y describe por separado.",
        "es": "Die MetaphyProject-Familie vereint MetaphyRe:Memorized, MetaphyUnMemorized und MetaphyRPG. Eine gemeinsame Marke macht daraus kein einziges Spiel; jeder Titel wird separat entwickelt und beschrieben.",
        "de": "La famille MetaphyProject réunit MetaphyRe:Memorized, MetaphyUnMemorized et MetaphyRPG. Le partage d’une marque n’en fait pas un seul jeu ; chaque titre est développé et présenté séparément.",
        "fr": "تجمع عائلة MetaphyProject بين MetaphyRe:Memorized وMetaphyUnMemorized وMetaphyRPG. لا تجعلهم العلامة المشتركة لعبة واحدة؛ إذ يُطوَّر كل عنوان ويُوصف بشكل منفصل.",
        "ar": "A família MetaphyProject reúne MetaphyRe:Memorized, MetaphyUnMemorized e MetaphyRPG. Compartilhar a mesma marca não os transforma em um único jogo; cada título é desenvolvido e descrito separadamente.",
        "pt-BR": "MetaphyProjectファミリーにはMetaphyRe:Memorized、MetaphyUnMemorized、MetaphyRPGが含まれます。ブランドを共有していても1つのゲームではなく、それぞれ個別に開発・紹介されます。",
        "ja": "Семейство MetaphyProject объединяет MetaphyRe:Memorized, MetaphyUnMemorized и MetaphyRPG. Общий бренд не превращает их в одну игру: каждый проект разрабатывается и описывается отдельно.",
        "ru": "ตระกูล MetaphyProject รวบรวม MetaphyRe:Memorized, MetaphyUnMemorized และ MetaphyRPG การใช้แบรนด์ร่วมกันไม่ได้ทำให้ทั้งสามเป็นเกมเดียว แต่ละเรื่องพัฒนาและอธิบายแยกจากกัน",
        "th": "Gia đình MetaphyProject tập hợp MetaphyRe:Memorized, MetaphyUnMemorized và MetaphyRPG. Việc dùng chung thương hiệu không biến chúng thành một trò chơi; mỗi tựa game được phát triển và mô tả riêng.",
        "vi": "Gia đình MetaphyProject tập hợp MetaphyRe:Memorized, MetaphyUnMemorized và MetaphyRPG. Việc dùng chung thương hiệu không biến chúng thành một trò chơi; mỗi tựa game được phát triển và mô tả riêng."
    },
    "MetaphyCE, MetaphyDE, MetaphySE and MetaphyStudio are part of the Metaphy development-tool family. They are not included in the game-title count.": {
        "id": "MetaphyCE, MetaphyDE, MetaphySE, dan MetaphyStudio termasuk dalam keluarga alat pengembangan Metaphy. Mereka tidak dihitung sebagai judul game.",
        "zh-CN": "MetaphyCE、MetaphyDE、MetaphySE 和 MetaphyStudio 属于 Metaphy 开发工具系列，不计入游戏标题数量。",
        "es": "MetaphyCE, MetaphyDE, MetaphySE und MetaphyStudio gehören zur Metaphy-Familie der Entwicklungstools. Sie werden nicht zur Anzahl der Spieletitel gezählt.",
        "de": "MetaphyCE, MetaphyDE, MetaphySE et MetaphyStudio font partie de la famille d’outils de développement Metaphy. Ils ne sont pas comptés comme des jeux.",
        "fr": "تنتمي MetaphyCE وMetaphyDE وMetaphySE وMetaphyStudio إلى عائلة أدوات تطوير Metaphy. ولا تدخل ضمن عدد عناوين الألعاب.",
        "ar": "MetaphyCE, MetaphyDE, MetaphySE e MetaphyStudio fazem parte da família de ferramentas de desenvolvimento Metaphy. Eles não entram na contagem de jogos.",
        "pt-BR": "MetaphyCE、MetaphyDE、MetaphySE、MetaphyStudioはMetaphyの開発ツールファミリーに属します。ゲームタイトルの数には含まれません。",
        "ja": "MetaphyCE, MetaphyDE, MetaphySE и MetaphyStudio входят в семейство инструментов разработки Metaphy. Они не учитываются как игровые проекты.",
        "ru": "MetaphyCE, MetaphyDE, MetaphySE และ MetaphyStudio อยู่ในกลุ่มเครื่องมือพัฒนา Metaphy ไม่นับรวมเป็นจำนวนชื่อเกม",
        "th": "MetaphyCE, MetaphyDE, MetaphySE và MetaphyStudio thuộc nhóm công cụ phát triển Metaphy. Chúng không được tính vào số lượng tựa game.",
        "vi": "MetaphyCE, MetaphyDE, MetaphySE và MetaphyStudio thuộc nhóm công cụ phát triển Metaphy. Chúng không được tính vào số lượng tựa game."
    },
    "A distinct original game within the MetaphyProject family. Its official public synopsis, world description and feature list have not yet been published.": {
        "id": "Game orisinal tersendiri dalam keluarga MetaphyProject. Sinopsis resmi untuk publik, deskripsi dunia, dan daftar fiturnya belum diterbitkan.",
        "zh-CN": "Un juego original independiente dentro de la familia MetaphyProject. Su sinopsis oficial, descripción del mundo y lista de funciones aún no se han publicado.",
        "es": "Ein eigenständiges Originalspiel innerhalb der MetaphyProject-Familie. Die offizielle öffentliche Zusammenfassung, Weltbeschreibung und Funktionsliste wurden noch nicht veröffentlicht.",
        "de": "Un jeu original distinct au sein de la famille MetaphyProject. Son synopsis officiel, la description de son univers et la liste de ses fonctionnalités n’ont pas encore été publiés.",
        "fr": "لعبة أصلية مستقلة ضمن عائلة MetaphyProject. لم يُنشر بعد ملخصها الرسمي أو وصف عالمها أو قائمة ميزاتها.",
        "ar": "Um jogo original distinto dentro da família MetaphyProject. Sua sinopse oficial, descrição do mundo e lista de recursos ainda não foram publicadas.",
        "pt-BR": "MetaphyProjectファミリーに属する独立したオリジナルゲームです。公式の公開概要、世界観の説明、機能一覧はまだ公開されていません。",
        "ja": "Самостоятельная оригинальная игра в семействе MetaphyProject. Официальное публичное описание, описание мира и список функций пока не опубликованы.",
        "ru": "เกมต้นฉบับแยกต่างหากในตระกูล MetaphyProject โดยยังไม่มีการเผยแพร่เรื่องย่ออย่างเป็นทางการ คำอธิบายโลก และรายการคุณสมบัติ",
        "th": "Một trò chơi nguyên bản riêng biệt trong gia đình MetaphyProject. Phần tóm tắt chính thức, mô tả thế giới và danh sách tính năng vẫn chưa được công bố.",
        "vi": "Một trò chơi nguyên bản riêng biệt trong gia đình MetaphyProject. Phần tóm tắt chính thức, mô tả thế giới và danh sách tính năng vẫn chưa được công bố."
    },
    "MetaphyRe:Memorized is one of the three game titles under MetaphyProject. This profile intentionally avoids inventing a synopsis, mechanics, release date or platform details that are not yet approved for public communication.": {
        "id": "MetaphyRe:Memorized adalah salah satu dari tiga judul game di bawah MetaphyProject. Profil ini sengaja tidak mengarang sinopsis, mekanik, tanggal rilis, atau detail platform yang belum disetujui untuk komunikasi publik.",
        "zh-CN": "MetaphyRe:Memorized es uno de los tres títulos de MetaphyProject. Este perfil evita deliberadamente inventar una sinopsis, mecánicas, fecha de lanzamiento o detalles de plataformas que aún no hayan sido aprobados para su comunicación pública.",
        "es": "MetaphyRe:Memorized ist einer von drei Spieletiteln unter MetaphyProject. Dieses Profil verzichtet bewusst auf erfundene Angaben zu Handlung, Mechaniken, Veröffentlichungsdatum oder Plattformen, die noch nicht zur öffentlichen Kommunikation freigegeben wurden.",
        "de": "MetaphyRe:Memorized est l’un des trois jeux de MetaphyProject. Ce profil évite volontairement d’inventer un synopsis, des mécaniques, une date de sortie ou des détails de plateforme qui n’ont pas encore été approuvés pour la communication publique.",
        "fr": "MetaphyRe:Memorized هو أحد عناوين الألعاب الثلاثة ضمن MetaphyProject. يتجنب هذا الملف عمداً اختلاق ملخص أو آليات لعب أو تاريخ إصدار أو تفاصيل منصات لم تتم الموافقة عليها بعد للنشر العام.",
        "ar": "MetaphyRe:Memorized é um dos três títulos de jogos do MetaphyProject. Este perfil evita intencionalmente inventar sinopse, mecânicas, data de lançamento ou detalhes de plataforma que ainda não tenham sido aprovados para comunicação pública.",
        "pt-BR": "MetaphyRe:MemorizedはMetaphyProjectに属する3つのゲームタイトルの1つです。このプロフィールでは、一般公開が承認されていないあらすじ、ゲームシステム、発売日、対応プラットフォームの情報を意図的に作り出していません。",
        "ja": "MetaphyRe:Memorized — одна из трёх игр MetaphyProject. В этом профиле намеренно не выдумываются сюжет, механики, дата выпуска или сведения о платформах, ещё не одобренные для публичного распространения.",
        "ru": "MetaphyRe:Memorized เป็นหนึ่งในสามชื่อเกมภายใต้ MetaphyProject โปรไฟล์นี้ตั้งใจไม่สร้างเรื่องย่อ กลไกการเล่น วันวางจำหน่าย หรือรายละเอียดแพลตฟอร์มที่ยังไม่ได้รับอนุมัติให้สื่อสารต่อสาธารณะ",
        "th": "MetaphyRe:Memorized là một trong ba tựa game thuộc MetaphyProject. Hồ sơ này chủ động không tự tạo phần tóm tắt, cơ chế chơi, ngày phát hành hay thông tin nền tảng khi những nội dung đó chưa được duyệt để công bố.",
        "vi": "MetaphyRe:Memorized là một trong ba tựa game thuộc MetaphyProject. Hồ sơ này chủ động không tự tạo phần tóm tắt, cơ chế chơi, ngày phát hành hay thông tin nền tảng khi những nội dung đó chưa được duyệt để công bố."
    },
    "Further world, story and feature information will be published when the direction is confirmed.": {
        "id": "Informasi lebih lanjut tentang dunia, cerita, dan fitur akan diterbitkan setelah arahnya dikonfirmasi.",
        "zh-CN": "Se publicará más información sobre el mundo, la historia y las funciones cuando se confirme la dirección del proyecto.",
        "es": "Weitere Informationen zu Welt, Geschichte und Funktionen werden veröffentlicht, sobald die Ausrichtung bestätigt ist.",
        "de": "Des informations supplémentaires sur l’univers, l’histoire et les fonctionnalités seront publiées lorsque l’orientation sera confirmée.",
        "fr": "سيتم نشر مزيد من المعلومات عن العالم والقصة والميزات عند تأكيد التوجه.",
        "ar": "Mais informações sobre o mundo, a história e os recursos serão publicadas quando a direção estiver confirmada.",
        "pt-BR": "世界観、ストーリー、機能に関する追加情報は、方向性が確定した時点で公開されます。",
        "ja": "Дополнительная информация о мире, сюжете и функциях будет опубликована после подтверждения направления проекта.",
        "ru": "ข้อมูลเพิ่มเติมเกี่ยวกับโลก เรื่องราว และคุณสมบัติจะเผยแพร่เมื่อยืนยันทิศทางของโครงการแล้ว",
        "th": "Thông tin bổ sung về thế giới, cốt truyện và tính năng sẽ được công bố khi định hướng được xác nhận.",
        "vi": "Thông tin bổ sung về thế giới, cốt truyện và tính năng sẽ được công bố khi định hướng được xác nhận."
    },
    "METAPHYPROJECT / GAME 02 · TURN-BASED NARRATIVE": {
        "id": "METAPHYPROJECT / GAME 02 · NARASI BERBASIS GILIRAN",
        "zh-CN": "METAPHYPROJECT / 游戏 02 · 回合制叙事",
        "es": "METAPHYPROJECT / SPIEL 02 · RUNDENBASIERTE ERZÄHLUNG",
        "de": "METAPHYPROJECT / JEU 02 · NARRATION AU TOUR PAR TOUR",
        "fr": "METAPHYPROJECT / اللعبة 02 · سرد قائم على الأدوار",
        "ar": "METAPHYPROJECT / JOGO 02 · NARRATIVA POR TURNOS",
        "pt-BR": "METAPHYPROJECT / ゲーム02 · ターン制ナラティブ",
        "ja": "METAPHYPROJECT / ИГРА 02 · ПОШАГОВОЕ ПОВЕСТВОВАНИЕ",
        "ru": "METAPHYPROJECT / เกม 02 · เนื้อเรื่องแบบผลัดตา",
        "th": "METAPHYPROJECT / GAME 02 · KỂ CHUYỆN THEO LƯỢT",
        "vi": "METAPHYPROJECT / GAME 02 · KỂ CHUYỆN THEO LƯỢT"
    },
    "A story-first, turn-based game experience within the MetaphyProject family. Further world, feature and release details will be published when confirmed.": {
        "id": "Pengalaman game berbasis cerita dan turn-based dalam keluarga MetaphyProject. Detail dunia, fitur, dan rilis akan dipublikasikan setelah dikonfirmasi.",
        "zh-CN": "Una experiencia de juego narrativa y por turnos dentro de la familia MetaphyProject. Los detalles del mundo, las funciones y el lanzamiento se publicarán cuando estén confirmados.",
        "es": "Ein storyorientiertes, rundenbasiertes Spielerlebnis innerhalb der MetaphyProject-Familie. Weitere Details zu Welt, Funktionen und Veröffentlichung werden nach Bestätigung veröffentlicht.",
        "de": "Une expérience narrative au tour par tour dans la famille MetaphyProject. Les détails sur l’univers, les fonctionnalités et la sortie seront publiés une fois confirmés.",
        "fr": "تجربة لعب قصصية قائمة على الأدوار ضمن عائلة MetaphyProject. سيتم نشر تفاصيل العالم والميزات والإصدار عند تأكيدها.",
        "ar": "Uma experiência narrativa por turnos dentro da família MetaphyProject. Mais detalhes sobre o mundo, os recursos e o lançamento serão publicados quando confirmados.",
        "pt-BR": "MetaphyProjectファミリーに属する、ストーリー重視のターン制ゲーム体験です。世界観、機能、リリースに関する詳細は確定後に公開されます。",
        "ja": "Сюжетная пошаговая игра в семействе MetaphyProject. Дополнительные сведения о мире, функциях и выпуске будут опубликованы после подтверждения.",
        "ru": "ประสบการณ์เกมเน้นเรื่องราวและการเล่นแบบผลัดตาในตระกูล MetaphyProject รายละเอียดโลก คุณสมบัติ และการวางจำหน่ายจะเผยแพร่เมื่อได้รับการยืนยัน",
        "th": "Trải nghiệm trò chơi theo lượt, lấy cốt truyện làm trọng tâm trong gia đình MetaphyProject. Thông tin về thế giới, tính năng và phát hành sẽ được công bố khi xác nhận.",
        "vi": "Trải nghiệm trò chơi theo lượt, lấy cốt truyện làm trọng tâm trong gia đình MetaphyProject. Thông tin về thế giới, tính năng và phát hành sẽ được công bố khi xác nhận."
    },
    "MetaphyUnMemorized is a distinct game title under MetaphyProject. Its intended main experience is story-first and turn-based. The detailed synopsis, systems and public schedule are not published yet.": {
        "id": "MetaphyUnMemorized adalah judul game tersendiri di bawah MetaphyProject. Pengalaman utamanya direncanakan berfokus pada cerita dan sistem turn-based. Sinopsis terperinci, sistem, dan jadwal publik belum diterbitkan.",
        "zh-CN": "MetaphyUnMemorized es un título independiente de MetaphyProject. La experiencia principal prevista se centra en la historia y los turnos. Su sinopsis detallada, sistemas y calendario público aún no se han publicado.",
        "es": "MetaphyUnMemorized ist ein eigenständiger Spieletitel unter MetaphyProject. Das geplante Haupterlebnis ist storyorientiert und rundenbasiert. Eine detaillierte Zusammenfassung, Systeme und ein öffentlicher Zeitplan wurden noch nicht veröffentlicht.",
        "de": "MetaphyUnMemorized est un jeu distinct de MetaphyProject. L’expérience principale prévue met l’accent sur l’histoire et le jeu au tour par tour. Le synopsis détaillé, les systèmes et le calendrier public ne sont pas encore publiés.",
        "fr": "MetaphyUnMemorized هو عنوان لعبة مستقل ضمن MetaphyProject. من المخطط أن تركز تجربته الأساسية على القصة واللعب القائم على الأدوار. لم يُنشر بعد الملخص التفصيلي أو الأنظمة أو الجدول العام.",
        "ar": "MetaphyUnMemorized é um título distinto do MetaphyProject. A experiência principal planejada prioriza a história e o sistema por turnos. A sinopse detalhada, os sistemas e o cronograma público ainda não foram publicados.",
        "pt-BR": "MetaphyUnMemorizedはMetaphyProjectに属する独立したゲームタイトルです。主な体験はストーリー重視のターン制を想定しています。詳細なあらすじ、システム、公開スケジュールはまだ発表されていません。",
        "ja": "MetaphyUnMemorized — самостоятельная игра в составе MetaphyProject. Основной игровой процесс задуман как сюжетный и пошаговый. Подробный синопсис, системы и публичный график пока не опубликованы.",
        "ru": "MetaphyUnMemorized เป็นชื่อเกมแยกต่างหากภายใต้ MetaphyProject โดยประสบการณ์หลักที่วางแผนไว้เน้นเรื่องราวและระบบผลัดตา ยังไม่มีการเผยแพร่เรื่องย่อโดยละเอียด ระบบต่าง ๆ และกำหนดการสาธารณะ",
        "th": "MetaphyUnMemorized là một tựa game riêng thuộc MetaphyProject. Trải nghiệm chính dự kiến tập trung vào cốt truyện và lối chơi theo lượt. Phần tóm tắt chi tiết, hệ thống và lịch trình công khai chưa được công bố.",
        "vi": "MetaphyUnMemorized là một tựa game riêng thuộc MetaphyProject. Trải nghiệm chính dự kiến tập trung vào cốt truyện và lối chơi theo lượt. Phần tóm tắt chi tiết, hệ thống và lịch trình công khai chưa được công bố."
    },
    "Character, world and gameplay information will be added when approved for public communication.": {
        "id": "Informasi karakter, dunia, dan gameplay akan ditambahkan setelah disetujui untuk komunikasi publik.",
        "zh-CN": "Se añadirá información sobre personajes, mundo y jugabilidad cuando se apruebe para su comunicación pública.",
        "es": "Informationen zu Figuren, Welt und Gameplay werden ergänzt, sobald sie für die öffentliche Kommunikation freigegeben sind.",
        "de": "Les informations sur les personnages, l’univers et le gameplay seront ajoutées lorsqu’elles seront approuvées pour la communication publique.",
        "fr": "ستُضاف المعلومات المتعلقة بالشخصيات والعالم وأسلوب اللعب بعد الموافقة على نشرها للجمهور.",
        "ar": "As informações sobre personagens, mundo e jogabilidade serão adicionadas quando forem aprovadas para comunicação pública.",
        "pt-BR": "キャラクター、世界観、ゲームプレイに関する情報は、一般公開の承認後に追加されます。",
        "ja": "Информация о персонажах, мире и игровом процессе будет добавлена после одобрения для публичного распространения.",
        "ru": "ข้อมูลเกี่ยวกับตัวละคร โลก และรูปแบบการเล่นจะเพิ่มเข้ามาเมื่อได้รับอนุมัติให้เผยแพร่ต่อสาธารณะ",
        "th": "Thông tin về nhân vật, thế giới và lối chơi sẽ được bổ sung khi được phê duyệt để công bố công khai.",
        "vi": "Thông tin về nhân vật, thế giới và lối chơi sẽ được bổ sung khi được phê duyệt để công bố công khai."
    },
    "An original PC-first RPG prototype under the Metaphy brand, developed within UnRenatx Studio. The design direction focuses on responsive character systems, readable combat, progression and procedural worlds.": {
        "id": "Prototipe RPG orisinal yang mengutamakan PC di bawah merek Metaphy, dikembangkan dalam UnRenatx Studio. Arah desainnya berfokus pada sistem karakter yang responsif, pertarungan yang mudah dibaca, progresi, dan dunia prosedural.",
        "zh-CN": "Un prototipo de RPG original con prioridad para PC bajo la marca Metaphy, desarrollado en UnRenatx Studio. Su diseño se centra en sistemas de personajes responsivos, combate legible, progresión y mundos procedurales.",
        "es": "Ein origineller, PC-orientierter RPG-Prototyp unter der Marke Metaphy, entwickelt bei UnRenatx Studio. Die Ausrichtung konzentriert sich auf reaktionsschnelle Charaktersysteme, gut lesbare Kämpfe, Fortschritt und prozedurale Welten.",
        "de": "Un prototype de RPG original conçu d’abord pour PC sous la marque Metaphy, développé au sein d’UnRenatx Studio. L’orientation met l’accent sur des systèmes de personnages réactifs, des combats lisibles, la progression et des mondes procéduraux.",
        "fr": "نموذج أولي أصلي للعبة تقمّص أدوار يركز على الحاسوب ضمن علامة Metaphy، ويُطوّر داخل UnRenatx Studio. يركز اتجاه التصميم على أنظمة شخصيات سريعة الاستجابة، وقتال واضح، وتقدم، وعوالم مُولّدة إجرائياً.",
        "ar": "Um protótipo original de RPG com foco inicial em PC sob a marca Metaphy, desenvolvido no UnRenatx Studio. A direção do design prioriza sistemas de personagens responsivos, combate legível, progressão e mundos procedurais.",
        "pt-BR": "UnRenatx Studioで開発されている、MetaphyブランドのPC優先オリジナルRPGプロトタイプです。反応のよいキャラクターシステム、分かりやすい戦闘、成長要素、プロシージャル生成の世界を設計の中心に据えています。",
        "ja": "Оригинальный прототип RPG под брендом Metaphy, в первую очередь рассчитанный на ПК и разрабатываемый в UnRenatx Studio. Дизайн сосредоточен на отзывчивых системах персонажей, понятных боях, развитии и процедурно создаваемых мирах.",
        "ru": "ต้นแบบเกม RPG ต้นฉบับภายใต้แบรนด์ Metaphy ที่เน้น PC เป็นหลัก พัฒนาโดย UnRenatx Studio แนวทางการออกแบบมุ่งเน้นระบบตัวละครที่ตอบสนองดี การต่อสู้ที่เข้าใจง่าย ความก้าวหน้า และโลกที่สร้างขึ้นแบบโพรซีเยอร์",
        "th": "Bản mẫu RPG nguyên bản ưu tiên PC dưới thương hiệu Metaphy, được phát triển trong UnRenatx Studio. Định hướng thiết kế tập trung vào hệ thống nhân vật phản hồi nhanh, chiến đấu dễ theo dõi, phát triển nhân vật và thế giới tạo theo thủ tục.",
        "vi": "Bản mẫu RPG nguyên bản ưu tiên PC dưới thương hiệu Metaphy, được phát triển trong UnRenatx Studio. Định hướng thiết kế tập trung vào hệ thống nhân vật phản hồi nhanh, chiến đấu dễ theo dõi, phát triển nhân vật và thế giới tạo theo thủ tục."
    },
    "The current work establishes the core play experience and the technical foundations for a coherent RPG. The project is developed iteratively, with checkpoints that distinguish implemented behavior from tested results.": {
        "id": "Pekerjaan saat ini membangun pengalaman bermain inti dan fondasi teknis untuk RPG yang terpadu. Proyek dikembangkan secara bertahap, dengan checkpoint yang membedakan perilaku yang sudah diterapkan dari hasil yang benar-benar diuji.",
        "zh-CN": "El trabajo actual establece la experiencia de juego principal y los fundamentos técnicos de un RPG coherente. El proyecto se desarrolla de forma iterativa, con puntos de control que distinguen el comportamiento implementado de los resultados probados.",
        "es": "Die aktuelle Arbeit schafft das zentrale Spielerlebnis und die technischen Grundlagen für ein stimmiges RPG. Das Projekt wird iterativ entwickelt; Checkpoints unterscheiden implementiertes Verhalten von tatsächlich getesteten Ergebnissen.",
        "de": "Le travail actuel établit l’expérience de jeu centrale et les bases techniques d’un RPG cohérent. Le projet avance par itérations, avec des points de contrôle qui distinguent les comportements implémentés des résultats réellement testés.",
        "fr": "يؤسس العمل الحالي تجربة اللعب الأساسية والبنية التقنية اللازمة للعبة تقمّص أدوار متماسكة. يُطوّر المشروع على مراحل، مع نقاط تحقق تميز بين السلوك المنفذ والنتائج التي اختُبرت فعلياً.",
        "ar": "O trabalho atual estabelece a experiência central de jogo e as bases técnicas para um RPG coeso. O projeto é desenvolvido de forma iterativa, com checkpoints que distinguem comportamentos implementados de resultados efetivamente testados.",
        "pt-BR": "現在の開発では、一貫性のあるRPGの中核となるプレイ体験と技術基盤を構築しています。プロジェクトは反復的に進められ、チェックポイントによって実装済みの動作と実際にテストされた結果を区別します。",
        "ja": "Текущая работа формирует основное игровое впечатление и техническую основу цельной RPG. Проект развивается итеративно, а контрольные точки помогают отличать реализованное поведение от проверенных результатов.",
        "ru": "งานปัจจุบันสร้างประสบการณ์การเล่นหลักและรากฐานทางเทคนิคสำหรับเกม RPG ที่เป็นหนึ่งเดียว โครงการพัฒนาแบบเป็นรอบ โดยมีจุดตรวจสอบเพื่อแยกพฤติกรรมที่นำไปใช้แล้วออกจากผลลัพธ์ที่ผ่านการทดสอบ",
        "th": "Công việc hiện tại xây dựng trải nghiệm chơi cốt lõi và nền tảng kỹ thuật cho một RPG nhất quán. Dự án được phát triển theo từng vòng lặp, với các checkpoint phân biệt hành vi đã triển khai và kết quả đã được kiểm thử.",
        "vi": "Công việc hiện tại xây dựng trải nghiệm chơi cốt lõi và nền tảng kỹ thuật cho một RPG nhất quán. Dự án được phát triển theo từng vòng lặp, với các checkpoint phân biệt hành vi đã triển khai và kết quả đã được kiểm thử."
    },
    "Responsive movement and a controller foundation for distinct character behaviors and animation states.": {
        "id": "Pergerakan responsif dan fondasi controller untuk berbagai perilaku karakter serta state animasi.",
        "zh-CN": "Movimiento responsivo y una base de controlador para distintos comportamientos de personajes y estados de animación.",
        "es": "Reaktionsschnelle Bewegung und eine Controller-Grundlage für unterschiedliche Figurenverhalten und Animationszustände.",
        "de": "Des déplacements réactifs et une base de contrôleur pour différents comportements de personnages et états d’animation.",
        "fr": "حركة سريعة الاستجابة وأساس للتحكم يدعم سلوكيات الشخصيات المختلفة وحالات الرسوم المتحركة.",
        "ar": "Movimentação responsiva e uma base de controle para diferentes comportamentos de personagens e estados de animação.",
        "pt-BR": "多様なキャラクターの動作やアニメーション状態に対応する、応答性の高い移動とコントローラー基盤。",
        "ja": "Отзывчивое управление движением и основа контроллера для разных моделей поведения персонажей и состояний анимации.",
        "ru": "การเคลื่อนไหวที่ตอบสนองดีและพื้นฐานคอนโทรลเลอร์สำหรับพฤติกรรมตัวละครและสถานะแอนิเมชันที่หลากหลาย",
        "th": "Di chuyển phản hồi nhanh và nền tảng điều khiển cho các hành vi nhân vật cũng như trạng thái hoạt ảnh khác nhau.",
        "vi": "Di chuyển phản hồi nhanh và nền tảng điều khiển cho các hành vi nhân vật cũng như trạng thái hoạt ảnh khác nhau."
    },
    "Readable combat feedback, defensive actions, stamina and magic management, and deliberate player decisions.": {
        "id": "Umpan balik pertarungan yang jelas, aksi bertahan, pengelolaan stamina dan sihir, serta keputusan pemain yang terarah.",
        "zh-CN": "Indicadores de combate claros, acciones defensivas, gestión de resistencia y magia, y decisiones deliberadas del jugador.",
        "es": "Gut verständliche Kampf-Rückmeldungen, Verteidigungsaktionen, Ausdauer- und Magieverwaltung sowie bewusste Spielerentscheidungen.",
        "de": "Des retours de combat lisibles, des actions défensives, la gestion de l’endurance et de la magie, ainsi que des décisions réfléchies du joueur.",
        "fr": "استجابة قتالية واضحة، وحركات دفاعية، وإدارة للتحمل والسحر، وقرارات مدروسة من اللاعب.",
        "ar": "Feedback de combate claro, ações defensivas, gerenciamento de vigor e magia, e decisões conscientes do jogador.",
        "pt-BR": "分かりやすい戦闘フィードバック、防御アクション、スタミナと魔法の管理、そしてプレイヤーによる意図的な判断。",
        "ja": "Понятная обратная связь в бою, защитные действия, управление выносливостью и магией, а также осознанные решения игрока.",
        "ru": "ข้อมูลตอบกลับการต่อสู้ที่ชัดเจน การกระทำเชิงป้องกัน การจัดการพลังความอึดและเวทมนตร์ รวมถึงการตัดสินใจของผู้เล่นอย่างรอบคอบ",
        "th": "Phản hồi chiến đấu rõ ràng, hành động phòng thủ, quản lý thể lực và phép thuật, cùng những quyết định có chủ đích của người chơi.",
        "vi": "Phản hồi chiến đấu rõ ràng, hành động phòng thủ, quản lý thể lực và phép thuật, cùng những quyết định có chủ đích của người chơi."
    },
    "Character growth and class direction built around meaningful unlocks.": {
        "id": "Perkembangan karakter dan arah kelas yang dibangun berdasarkan pembukaan kemampuan yang bermakna.",
        "zh-CN": "Crecimiento del personaje y orientación de clases basados en desbloqueos significativos.",
        "es": "Charakterentwicklung und Klassenrichtung auf Grundlage sinnvoller Freischaltungen.",
        "de": "Progression des personnages et orientation des classes reposant sur des déblocages significatifs.",
        "fr": "تطور الشخصية واتجاه الفئات مبنيان على فتح قدرات ذات قيمة.",
        "ar": "Evolução dos personagens e direção de classes estruturadas em desbloqueios significativos.",
        "pt-BR": "意味のあるアンロックを軸としたキャラクター成長とクラスの方向性。",
        "ja": "Развитие персонажа и направление классов строятся вокруг значимых открываемых возможностей.",
        "ru": "การเติบโตของตัวละครและแนวทางคลาสที่สร้างขึ้นจากการปลดล็อกที่มีความหมาย",
        "th": "Phát triển nhân vật và định hướng lớp nhân vật xoay quanh những nội dung mở khóa có ý nghĩa.",
        "vi": "Phát triển nhân vật và định hướng lớp nhân vật xoay quanh những nội dung mở khóa có ý nghĩa."
    },
    "PC-first layouts and readable HUD systems with low-overhead presentation.": {
        "id": "Tata letak yang mengutamakan PC dan sistem HUD yang mudah dibaca dengan penyajian ringan.",
        "zh-CN": "Diseños orientados primero a PC y sistemas HUD legibles con una presentación ligera.",
        "es": "PC-orientierte Layouts und gut lesbare HUD-Systeme mit ressourcenschonender Darstellung.",
        "de": "Des mises en page pensées d’abord pour PC et des HUD lisibles avec une présentation légère.",
        "fr": "تخطيطات تعطي الأولوية للحاسوب وأنظمة HUD واضحة مع عرض منخفض الحمل.",
        "ar": "Layouts pensados primeiro para PC e sistemas de HUD legíveis com apresentação leve.",
        "pt-BR": "PCを優先したレイアウトと、負荷を抑えた見やすいHUDシステム。",
        "ja": "Макеты в первую очередь для ПК и понятные HUD-системы с низкой нагрузкой на ресурсы.",
        "ru": "เลย์เอาต์ที่เน้น PC เป็นหลักและระบบ HUD ที่อ่านง่ายโดยใช้การนำเสนอที่ไม่หนักเครื่อง",
        "th": "Bố cục ưu tiên PC và hệ thống HUD dễ đọc với cách trình bày tiết kiệm tài nguyên.",
        "vi": "Bố cục ưu tiên PC và hệ thống HUD dễ đọc với cách trình bày tiết kiệm tài nguyên."
    },
    "Procedural dungeon foundations, elevation, encounters and progression spaces.": {
        "id": "Fondasi dungeon prosedural, elevasi, encounter, dan ruang progresi.",
        "zh-CN": "Bases de mazmorras procedurales, elevación, encuentros y espacios de progresión.",
        "es": "Grundlagen für prozedurale Dungeons, Höhenstufen, Begegnungen und Fortschrittsbereiche.",
        "de": "Bases de donjons procéduraux, élévation, rencontres et espaces de progression.",
        "fr": "أسس الزنزانات المولدة إجرائياً والارتفاعات والمواجهات ومساحات التقدم.",
        "ar": "Bases de masmorras procedurais, elevação, encontros e áreas de progressão.",
        "pt-BR": "プロシージャル生成ダンジョンの基盤、高低差、遭遇イベント、進行エリア。",
        "ja": "Основы процедурных подземелий, уровни высоты, встречи и пространства развития.",
        "ru": "รากฐานดันเจียนแบบโพรซีเยอร์ ระดับความสูง การเผชิญหน้า และพื้นที่สำหรับความก้าวหน้า",
        "th": "Nền tảng hầm ngục tạo theo thủ tục, độ cao, các cuộc chạm trán và không gian phát triển.",
        "vi": "Nền tảng hầm ngục tạo theo thủ tục, độ cao, các cuộc chạm trán và không gian phát triển."
    },
    "Character and dungeon editing workflows are developed as a separate supporting-tool ecosystem.": {
        "id": "Alur kerja penyuntingan karakter dan dungeon dikembangkan sebagai ekosistem alat pendukung yang terpisah.",
        "zh-CN": "Los flujos de edición de personajes y mazmorras se desarrollan como un ecosistema independiente de herramientas de apoyo.",
        "es": "Workflows zur Bearbeitung von Figuren und Dungeons werden als separates Ökosystem unterstützender Tools entwickelt.",
        "de": "Les flux de travail d’édition des personnages et des donjons sont développés dans un écosystème d’outils de soutien distinct.",
        "fr": "تُطوّر مسارات تحرير الشخصيات والزنزانات ضمن منظومة منفصلة من الأدوات المساندة.",
        "ar": "Os fluxos de edição de personagens e masmorras são desenvolvidos como um ecossistema separado de ferramentas de apoio.",
        "pt-BR": "キャラクターやダンジョンの編集ワークフローは、独立した支援ツールのエコシステムとして開発されています。",
        "ja": "Процессы редактирования персонажей и подземелий разрабатываются как отдельная экосистема вспомогательных инструментов.",
        "ru": "เวิร์กโฟลว์การแก้ไขตัวละครและดันเจียนได้รับการพัฒนาเป็นระบบนิเวศเครื่องมือสนับสนุนแยกต่างหาก",
        "th": "Quy trình chỉnh sửa nhân vật và hầm ngục được phát triển thành một hệ sinh thái công cụ hỗ trợ riêng.",
        "vi": "Quy trình chỉnh sửa nhân vật và hầm ngục được phát triển thành một hệ sinh thái công cụ hỗ trợ riêng."
    },
    "Internal QA is not a public player rating or a release claim.": {
        "id": "QA internal bukanlah peringkat pemain publik ataupun klaim bahwa game telah dirilis.",
        "zh-CN": "El control de calidad interno no es una valoración pública de jugadores ni una declaración de lanzamiento.",
        "es": "Interne Qualitätssicherung ist weder eine öffentliche Spielerbewertung noch eine Aussage über eine Veröffentlichung.",
        "de": "La validation qualité interne n’est ni une note publique des joueurs ni une annonce de sortie.",
        "fr": "اختبار الجودة الداخلي ليس تقييماً عاماً من اللاعبين ولا إعلاناً عن الإصدار.",
        "ar": "A validação interna de qualidade não é uma avaliação pública de jogadores nem uma declaração de lançamento.",
        "pt-BR": "内部QAは、一般公開されるプレイヤー評価でも、リリースを示すものでもありません。",
        "ja": "Внутренняя проверка качества не является публичной оценкой игроков или заявлением о выпуске игры.",
        "ru": "การประกันคุณภาพภายในไม่ใช่คะแนนจากผู้เล่นสาธารณะหรือการประกาศวางจำหน่าย",
        "th": "QA nội bộ không phải là đánh giá công khai của người chơi hay tuyên bố phát hành.",
        "vi": "QA nội bộ không phải là đánh giá công khai của người chơi hay tuyên bố phát hành."
    },
    "Metaphy DevTools is the editor and supporting-system family for Metaphy games. These products help create characters, dungeons and stories. They are development tools, not additional game titles.": {
        "id": "Metaphy DevTools adalah keluarga editor dan sistem pendukung untuk game Metaphy. Produk-produk ini membantu membuat karakter, dungeon, dan cerita. Semuanya merupakan alat pengembangan, bukan judul game tambahan.",
        "zh-CN": "Metaphy DevTools es la familia de editores y sistemas de apoyo para los juegos de Metaphy. Estos productos ayudan a crear personajes, mazmorras e historias. Son herramientas de desarrollo, no títulos de juegos adicionales.",
        "es": "Metaphy DevTools ist die Familie von Editoren und Unterstützungssystemen für Metaphy-Spiele. Diese Produkte helfen bei der Erstellung von Figuren, Dungeons und Geschichten. Es sind Entwicklungswerkzeuge, keine zusätzlichen Spieletitel.",
        "de": "Metaphy DevTools est la famille d’éditeurs et de systèmes de soutien pour les jeux Metaphy. Ces produits servent à créer des personnages, des donjons et des histoires. Ce sont des outils de développement, pas des jeux supplémentaires.",
        "fr": "Metaphy DevTools هي عائلة المحررات والأنظمة المساندة لألعاب Metaphy. تساعد هذه المنتجات في إنشاء الشخصيات والزنزانات والقصص. وهي أدوات تطوير وليست عناوين ألعاب إضافية.",
        "ar": "Metaphy DevTools é a família de editores e sistemas de apoio dos jogos Metaphy. Esses produtos ajudam a criar personagens, masmorras e histórias. São ferramentas de desenvolvimento, não títulos de jogos adicionais.",
        "pt-BR": "Metaphy DevToolsは、Metaphyゲーム向けのエディターと支援システムのファミリーです。キャラクター、ダンジョン、ストーリーの制作を支援する開発ツールであり、追加のゲームタイトルではありません。",
        "ja": "Metaphy DevTools — семейство редакторов и вспомогательных систем для игр Metaphy. Эти продукты помогают создавать персонажей, подземелья и истории. Это инструменты разработки, а не дополнительные игровые проекты.",
        "ru": "Metaphy DevTools เป็นกลุ่มเอดิเตอร์และระบบสนับสนุนสำหรับเกม Metaphy ผลิตภัณฑ์เหล่านี้ช่วยสร้างตัวละคร ดันเจียน และเรื่องราว โดยเป็นเครื่องมือพัฒนา ไม่ใช่ชื่อเกมเพิ่มเติม",
        "th": "Metaphy DevTools là nhóm trình biên tập và hệ thống hỗ trợ cho các trò chơi Metaphy. Những sản phẩm này giúp tạo nhân vật, hầm ngục và cốt truyện. Đây là công cụ phát triển, không phải các tựa game bổ sung.",
        "vi": "Metaphy DevTools là nhóm trình biên tập và hệ thống hỗ trợ cho các trò chơi Metaphy. Những sản phẩm này giúp tạo nhân vật, hầm ngục và cốt truyện. Đây là công cụ phát triển, không phải các tựa game bổ sung."
    },
    "Planned umbrella editor for the Metaphy series. The first RE + CE instance still needs a precise scope definition.": {
        "id": "Editor payung yang direncanakan untuk seri Metaphy. Cakupan pasti untuk instansi RE + CE pertama masih perlu ditentukan.",
        "zh-CN": "Editor general previsto para la serie Metaphy. El alcance exacto de la primera instancia RE + CE aún debe definirse.",
        "es": "Geplanter übergreifender Editor für die Metaphy-Reihe. Der genaue Umfang der ersten RE+CE-Instanz muss noch festgelegt werden.",
        "de": "Éditeur global prévu pour la série Metaphy. Le périmètre précis de la première instance RE + CE reste à définir.",
        "fr": "محرر شامل مخطط لسلسلة Metaphy. لا يزال النطاق الدقيق للنسخة الأولى RE + CE بحاجة إلى تحديد.",
        "ar": "Editor abrangente planejado para a série Metaphy. O escopo exato da primeira instância RE + CE ainda precisa ser definido.",
        "pt-BR": "Metaphyシリーズ向けに計画されている統合エディターです。最初のRE + CE構成の正確な範囲は、まだ定義する必要があります。",
        "ja": "Планируемый универсальный редактор для серии Metaphy. Точные границы первой версии RE + CE ещё предстоит определить.",
        "ru": "เอดิเตอร์แบบครอบคลุมที่วางแผนไว้สำหรับซีรีส์ Metaphy โดยยังต้องกำหนดขอบเขตที่ชัดเจนของอินสแตนซ์ RE + CE แรก",
        "th": "Trình biên tập tổng hợp được lên kế hoạch cho dòng Metaphy. Phạm vi chính xác của phiên bản RE + CE đầu tiên vẫn cần được xác định.",
        "vi": "Trình biên tập tổng hợp được lên kế hoạch cho dòng Metaphy. Phạm vi chính xác của phiên bản RE + CE đầu tiên vẫn cần được xác định."
    },
    "Character Editor for MetaphyRPG. UCC and StudioNewRCTD2 are iterations in this same editor development line, not separate products.": {
        "id": "Character Editor untuk MetaphyRPG. UCC dan StudioNewRCTD2 adalah iterasi dalam jalur pengembangan editor yang sama, bukan produk terpisah.",
        "zh-CN": "Editor de personajes para MetaphyRPG. UCC y StudioNewRCTD2 son iteraciones de esta misma línea de desarrollo, no productos independientes.",
        "es": "Character-Editor für MetaphyRPG. UCC und StudioNewRCTD2 sind Iterationen derselben Editor-Entwicklungslinie und keine eigenständigen Produkte.",
        "de": "Éditeur de personnages pour MetaphyRPG. UCC et StudioNewRCTD2 sont des itérations de cette même branche de développement, pas des produits distincts.",
        "fr": "محرر شخصيات MetaphyRPG. يُعد UCC وStudioNewRCTD2 تكرارات ضمن مسار تطوير المحرر نفسه، وليسا منتجين منفصلين.",
        "ar": "Editor de personagens para MetaphyRPG. UCC e StudioNewRCTD2 são iterações da mesma linha de desenvolvimento do editor, não produtos separados.",
        "pt-BR": "MetaphyRPG向けのキャラクターエディターです。UCCとStudioNewRCTD2は同じエディター開発ラインの反復であり、別製品ではありません。",
        "ja": "Редактор персонажей для MetaphyRPG. UCC и StudioNewRCTD2 — итерации одной линии разработки редактора, а не отдельные продукты.",
        "ru": "Character Editor สำหรับ MetaphyRPG โดย UCC และ StudioNewRCTD2 เป็นการพัฒนาต่อยอดในสายเอดิเตอร์เดียวกัน ไม่ใช่ผลิตภัณฑ์แยกกัน",
        "th": "Trình chỉnh sửa nhân vật cho MetaphyRPG. UCC và StudioNewRCTD2 là các phiên bản phát triển trong cùng một dòng editor, không phải sản phẩm riêng.",
        "vi": "Trình chỉnh sửa nhân vật cho MetaphyRPG. UCC và StudioNewRCTD2 là các phiên bản phát triển trong cùng một dòng editor, không phải sản phẩm riêng."
    },
    "Dungeon Editor direction for MetaphyRPG. The canonical public relationship to the existing MetaphyDungeon foundation is still being resolved.": {
        "id": "Arah Dungeon Editor untuk MetaphyRPG. Hubungan publik kanonis dengan fondasi MetaphyDungeon yang ada masih dalam proses penentuan.",
        "zh-CN": "Dirección de Dungeon Editor para MetaphyRPG. La relación pública canónica con la base existente de MetaphyDungeon aún está por resolverse.",
        "es": "Die Dungeon-Editor-Ausrichtung für MetaphyRPG. Die verbindliche öffentliche Beziehung zur bestehenden MetaphyDungeon-Grundlage wird noch geklärt.",
        "de": "Orientation de l’éditeur de donjons pour MetaphyRPG. Le lien public officiel avec la base MetaphyDungeon existante reste à clarifier.",
        "fr": "اتجاه محرر الزنزانات الخاص بـ MetaphyRPG. لا تزال العلاقة العامة المعتمدة مع أساس MetaphyDungeon الحالي قيد التحديد.",
        "ar": "Direção do Dungeon Editor para MetaphyRPG. A relação pública oficial com a base MetaphyDungeon existente ainda está sendo definida.",
        "pt-BR": "MetaphyRPG向けのダンジョンエディター構想です。既存のMetaphyDungeon基盤との正式な公開上の関係は、まだ調整中です。",
        "ja": "Направление Dungeon Editor для MetaphyRPG. Официальная публичная связь с существующей основой MetaphyDungeon ещё уточняется.",
        "ru": "แนวทาง Dungeon Editor สำหรับ MetaphyRPG โดยความสัมพันธ์อย่างเป็นทางการต่อสาธารณะกับรากฐาน MetaphyDungeon ที่มีอยู่ยังอยู่ระหว่างการกำหนด",
        "th": "Định hướng Dungeon Editor cho MetaphyRPG. Mối quan hệ chính thức khi công bố với nền tảng MetaphyDungeon hiện có vẫn đang được làm rõ.",
        "vi": "Định hướng Dungeon Editor cho MetaphyRPG. Mối quan hệ chính thức khi công bố với nền tảng MetaphyDungeon hiện có vẫn đang được làm rõ."
    },
    "A character editing / rigging-related subsystem inside MetaphyCE and intended to be applied to MetaphyDE.": {
        "id": "Subsistem penyuntingan karakter/rigging di dalam MetaphyCE yang direncanakan juga diterapkan pada MetaphyDE.",
        "zh-CN": "Un subsistema de edición de personajes y rigging dentro de MetaphyCE, previsto también para MetaphyDE.",
        "es": "Ein System zur Figurenbearbeitung und zum Rigging innerhalb von MetaphyCE, das auch für MetaphyDE vorgesehen ist.",
        "de": "Un sous-système d’édition de personnages et de rigging dans MetaphyCE, également destiné à être utilisé dans MetaphyDE.",
        "fr": "نظام فرعي لتحرير الشخصيات والهيكلة داخل MetaphyCE، ومن المخطط تطبيقه أيضاً في MetaphyDE.",
        "ar": "Um subsistema de edição de personagens e rigging dentro do MetaphyCE, também planejado para aplicação no MetaphyDE.",
        "pt-BR": "MetaphyCE内のキャラクター編集／リギング関連サブシステムで、MetaphyDEへの適用も想定されています。",
        "ja": "Подсистема редактирования персонажей и риггинга внутри MetaphyCE, которую также планируется применить в MetaphyDE.",
        "ru": "ระบบย่อยด้านการแก้ไขตัวละครและริกกิงภายใน MetaphyCE ซึ่งมีแผนจะนำไปใช้กับ MetaphyDE ด้วย",
        "th": "Một hệ thống phụ liên quan đến chỉnh sửa nhân vật và rigging bên trong MetaphyCE, dự kiến cũng được áp dụng cho MetaphyDE.",
        "vi": "Một hệ thống phụ liên quan đến chỉnh sửa nhân vật và rigging bên trong MetaphyCE, dự kiến cũng được áp dụng cho MetaphyDE."
    },
    "Visual effects and character animation functionality support the game and editor workflows. They are not currently listed as independent top-level products.": {
        "id": "Fungsi efek visual dan animasi karakter mendukung alur kerja game serta editor. Saat ini keduanya tidak dicantumkan sebagai produk tingkat atas yang berdiri sendiri.",
        "zh-CN": "Las funciones de efectos visuales y animación de personajes respaldan los flujos de trabajo del juego y de los editores. Actualmente no figuran como productos independientes de primer nivel.",
        "es": "Funktionen für visuelle Effekte und Figurenanimation unterstützen die Arbeitsabläufe von Spiel und Editor. Sie werden derzeit nicht als eigenständige Hauptprodukte geführt.",
        "de": "Les fonctions d’effets visuels et d’animation des personnages soutiennent les flux de travail du jeu et des éditeurs. Elles ne sont pas actuellement répertoriées comme produits principaux indépendants.",
        "fr": "تدعم وظائف المؤثرات البصرية وتحريك الشخصيات سير عمل اللعبة والمحررات. ولا تُدرج حالياً كمنتجات مستقلة على المستوى الأعلى.",
        "ar": "As funções de efeitos visuais e animação de personagens dão suporte aos fluxos de trabalho do jogo e dos editores. Atualmente, elas não são listadas como produtos independentes de nível principal.",
        "pt-BR": "視覚効果とキャラクターアニメーション機能は、ゲームやエディターのワークフローを支援します。現時点では独立した上位製品として掲載していません。",
        "ja": "Функции визуальных эффектов и анимации персонажей поддерживают рабочие процессы игры и редакторов. Сейчас они не представлены как самостоятельные продукты верхнего уровня.",
        "ru": "ฟังก์ชันเอฟเฟกต์ภาพและแอนิเมชันตัวละครช่วยสนับสนุนเวิร์กโฟลว์ของเกมและเอดิเตอร์ ปัจจุบันยังไม่ได้ระบุเป็นผลิตภัณฑ์ระดับบนที่แยกต่างหาก",
        "th": "Các chức năng hiệu ứng hình ảnh và hoạt ảnh nhân vật hỗ trợ quy trình làm việc của trò chơi và trình biên tập. Hiện chúng chưa được liệt kê như sản phẩm độc lập cấp cao.",
        "vi": "Các chức năng hiệu ứng hình ảnh và hoạt ảnh nhân vật hỗ trợ quy trình làm việc của trò chơi và trình biên tập. Hiện chúng chưa được liệt kê như sản phẩm độc lập cấp cao."
    },
    "Existing dungeon editor foundation retained under its legacy route while the public MetaphyDE naming relationship is evaluated.": {
        "id": "Fondasi editor dungeon yang ada tetap dipertahankan melalui rute lamanya sambil mengevaluasi hubungan penamaan publik MetaphyDE.",
        "zh-CN": "La base existente del editor de mazmorras se mantiene en su ruta heredada mientras se evalúa la relación de nombre público con MetaphyDE.",
        "es": "Die bestehende Dungeon-Editor-Grundlage bleibt unter ihrer alten Route erhalten, während die öffentliche Namensbeziehung zu MetaphyDE geprüft wird.",
        "de": "La base existante de l’éditeur de donjons est conservée sur son ancienne route pendant l’évaluation de son lien de nommage public avec MetaphyDE.",
        "fr": "يُحتفظ بأساس محرر الزنزانات الحالي ضمن مساره القديم أثناء تقييم علاقة التسمية العامة بـ MetaphyDE.",
        "ar": "A base existente do editor de masmorras é mantida em sua rota legada enquanto a relação pública de nomenclatura com o MetaphyDE é avaliada.",
        "pt-BR": "既存のダンジョンエディター基盤は、MetaphyDEとの公開名称の関係を評価する間、旧ルートで維持されます。",
        "ja": "Существующая основа редактора подземелий сохраняется по старому маршруту, пока оценивается публичная связь названия с MetaphyDE.",
        "ru": "คงรากฐานเอดิเตอร์ดันเจียนเดิมไว้ในเส้นทางเก่า ขณะประเมินความสัมพันธ์ด้านชื่อเรียก MetaphyDE ต่อสาธารณะ",
        "th": "Nền tảng trình chỉnh sửa hầm ngục hiện có vẫn được giữ tại đường dẫn cũ trong khi đánh giá mối quan hệ tên gọi công khai với MetaphyDE.",
        "vi": "Nền tảng trình chỉnh sửa hầm ngục hiện có vẫn được giữ tại đường dẫn cũ trong khi đánh giá mối quan hệ tên gọi công khai với MetaphyDE."
    },
    "the rigging / texture-layer tool is still called MeraphyRE or possibly MetaphyRE internally. MetaphyDev also remains an unresolved concept. Neither is presented here as an approved public product.": {
        "id": "Alat rigging/lapisan tekstur masih disebut MeraphyRE atau mungkin MetaphyRE secara internal. MetaphyDev juga masih berupa konsep yang belum diputuskan. Keduanya tidak ditampilkan di sini sebagai produk publik yang telah disetujui.",
        "zh-CN": "La herramienta de rigging y capas de textura todavía se denomina internamente MeraphyRE o quizá MetaphyRE. MetaphyDev también sigue siendo un concepto sin resolver. Ninguno se presenta aquí como producto público aprobado.",
        "es": "Das Rigging- und Textur-Ebenen-Tool heißt intern weiterhin MeraphyRE oder möglicherweise MetaphyRE. Auch MetaphyDev ist noch ein ungeklärtes Konzept. Keines von beiden wird hier als genehmigtes öffentliches Produkt dargestellt.",
        "de": "L’outil de rigging et de gestion des couches de texture est encore appelé en interne MeraphyRE, ou peut-être MetaphyRE. MetaphyDev reste également un concept non défini. Aucun des deux n’est présenté ici comme un produit public approuvé.",
        "fr": "لا تزال أداة الهيكلة وطبقات النسيج تُسمى داخلياً MeraphyRE أو ربما MetaphyRE. كما يظل MetaphyDev مفهوماً غير محسوم. ولا يُعرض أي منهما هنا كمنتج عام معتمد.",
        "ar": "A ferramenta de rigging e camadas de textura ainda é chamada internamente de MeraphyRE ou possivelmente MetaphyRE. MetaphyDev também continua sendo um conceito não definido. Nenhum dos dois é apresentado aqui como produto público aprovado.",
        "pt-BR": "リギング／テクスチャレイヤーツールは、内部では引き続きMeraphyRE、またはMetaphyREと呼ばれています。MetaphyDevも未確定の構想です。どちらも承認済みの公開製品としては紹介していません。",
        "ja": "Инструмент риггинга и текстурных слоёв внутри команды пока называется MeraphyRE или, возможно, MetaphyRE. MetaphyDev также остаётся неутверждённой концепцией. Ни один из них здесь не представлен как одобренный публичный продукт.",
        "ru": "เครื่องมือริกกิงและเลเยอร์พื้นผิวยังคงเรียกภายในว่า MeraphyRE หรืออาจเป็น MetaphyRE ส่วน MetaphyDev ยังเป็นแนวคิดที่ไม่ได้ข้อสรุป ทั้งสองอย่างไม่ได้ถูกนำเสนอในที่นี้ว่าเป็นผลิตภัณฑ์สาธารณะที่ได้รับอนุมัติแล้ว",
        "th": "Công cụ rigging/lớp texture hiện vẫn được gọi nội bộ là MeraphyRE hoặc có thể là MetaphyRE. MetaphyDev cũng vẫn là một ý tưởng chưa được chốt. Không mục nào được giới thiệu ở đây như sản phẩm công khai đã phê duyệt.",
        "vi": "Công cụ rigging/lớp texture hiện vẫn được gọi nội bộ là MeraphyRE hoặc có thể là MetaphyRE. MetaphyDev cũng vẫn là một ý tưởng chưa được chốt. Không mục nào được giới thiệu ở đây như sản phẩm công khai đã phê duyệt."
    },
    "This existing route is retained for continuity. MetaphyDungeon is the legacy dungeon-editing foundation in the Metaphy development-tool ecosystem, not a separate game title under MetaphyProject.": {
        "id": "Rute yang sudah ada ini dipertahankan demi kesinambungan. MetaphyDungeon adalah fondasi penyuntingan dungeon lama dalam ekosistem alat pengembangan Metaphy, bukan judul game terpisah di bawah MetaphyProject.",
        "zh-CN": "Esta ruta existente se conserva por continuidad. MetaphyDungeon es la base heredada de edición de mazmorras dentro del ecosistema de herramientas de desarrollo de Metaphy, no un título de juego independiente de MetaphyProject.",
        "es": "Diese bestehende Route bleibt aus Gründen der Kontinuität erhalten. MetaphyDungeon ist die ältere Grundlage zur Dungeon-Bearbeitung im Metaphy-Entwicklungstool-Ökosystem und kein eigener Spieletitel unter MetaphyProject.",
        "de": "Cette route existante est conservée pour assurer la continuité. MetaphyDungeon est l’ancienne base d’édition de donjons dans l’écosystème d’outils de développement Metaphy, et non un jeu distinct de MetaphyProject.",
        "fr": "يُحتفظ بهذا المسار الحالي لضمان الاستمرارية. MetaphyDungeon هو أساس تحرير الزنزانات القديم ضمن منظومة أدوات تطوير Metaphy، وليس عنوان لعبة منفصلاً ضمن MetaphyProject.",
        "ar": "Esta rota existente é mantida por continuidade. MetaphyDungeon é a base legada de edição de masmorras no ecossistema de ferramentas de desenvolvimento Metaphy, não um título de jogo separado do MetaphyProject.",
        "pt-BR": "既存ルートは継続性を保つために維持されています。MetaphyDungeonはMetaphy開発ツールエコシステムに属する旧来のダンジョン編集基盤であり、MetaphyProjectの独立したゲームタイトルではありません。",
        "ja": "Этот существующий маршрут сохранён для совместимости. MetaphyDungeon — прежняя основа редактирования подземелий в экосистеме инструментов разработки Metaphy, а не отдельная игра MetaphyProject.",
        "ru": "คงเส้นทางเดิมนี้ไว้เพื่อความต่อเนื่อง MetaphyDungeon เป็นรากฐานการแก้ไขดันเจียนรุ่นเดิมในระบบนิเวศเครื่องมือพัฒนา Metaphy ไม่ใช่ชื่อเกมแยกต่างหากภายใต้ MetaphyProject",
        "th": "Đường dẫn hiện có này được giữ lại để đảm bảo tính liên tục. MetaphyDungeon là nền tảng chỉnh sửa hầm ngục đời cũ trong hệ sinh thái công cụ phát triển Metaphy, không phải tựa game riêng thuộc MetaphyProject.",
        "vi": "Đường dẫn hiện có này được giữ lại để đảm bảo tính liên tục. MetaphyDungeon là nền tảng chỉnh sửa hầm ngục đời cũ trong hệ sinh thái công cụ phát triển Metaphy, không phải tựa game riêng thuộc MetaphyProject."
    },
    "The foundation supports dungeon authoring and reusable systems for MetaphyRPG. Its public product naming relationship to the planned MetaphyDE route is still being resolved, so this compatibility page remains available while the information architecture is migrated.": {
        "id": "Fondasi ini mendukung pembuatan dungeon dan sistem yang dapat digunakan kembali untuk MetaphyRPG. Hubungan nama produk publiknya dengan rute MetaphyDE yang direncanakan masih ditentukan, sehingga halaman kompatibilitas ini tetap tersedia selama migrasi arsitektur informasi.",
        "zh-CN": "La base admite la creación de mazmorras y sistemas reutilizables para MetaphyRPG. Su relación pública de nomenclatura con la ruta prevista de MetaphyDE aún se está resolviendo, por lo que esta página de compatibilidad sigue disponible durante la migración de la arquitectura de información.",
        "es": "Die Grundlage unterstützt die Dungeon-Erstellung und wiederverwendbare Systeme für MetaphyRPG. Die öffentliche Produktnamensbeziehung zur geplanten MetaphyDE-Route wird noch geklärt. Daher bleibt diese Kompatibilitätsseite während der Migration der Informationsarchitektur verfügbar.",
        "de": "Cette base prend en charge la création de donjons et des systèmes réutilisables pour MetaphyRPG. Son lien de nommage public avec la route MetaphyDE prévue reste à définir ; cette page de compatibilité demeure donc disponible pendant la migration de l’architecture d’information.",
        "fr": "يدعم هذا الأساس إنشاء الزنزانات والأنظمة القابلة لإعادة الاستخدام في MetaphyRPG. لا تزال علاقة اسم المنتج العامة بمسار MetaphyDE المخطط قيد التحديد، لذا تظل صفحة التوافق هذه متاحة أثناء ترحيل بنية المعلومات.",
        "ar": "Essa base oferece suporte à criação de masmorras e a sistemas reutilizáveis para MetaphyRPG. A relação pública do nome do produto com a rota planejada do MetaphyDE ainda está sendo definida; por isso, esta página de compatibilidade permanece disponível durante a migração da arquitetura de informação.",
        "pt-BR": "この基盤はMetaphyRPG向けのダンジョン制作と再利用可能なシステムを支えます。MetaphyDE予定ルートとの公開上の製品名の関係はまだ調整中のため、情報アーキテクチャの移行中も互換ページを維持します。",
        "ja": "Основа поддерживает создание подземелий и повторно используемые системы для MetaphyRPG. Публичная связь названия продукта с планируемым маршрутом MetaphyDE ещё уточняется, поэтому эта страница совместимости остаётся доступной во время миграции информационной архитектуры.",
        "ru": "รากฐานนี้รองรับการสร้างดันเจียนและระบบที่นำกลับมาใช้ใหม่ได้สำหรับ MetaphyRPG ความสัมพันธ์ของชื่อผลิตภัณฑ์ต่อสาธารณะกับเส้นทาง MetaphyDE ที่วางแผนไว้ยังอยู่ระหว่างการสรุป จึงคงหน้าความเข้ากันได้นี้ไว้ระหว่างย้ายสถาปัตยกรรมข้อมูล",
        "th": "Nền tảng này hỗ trợ tạo hầm ngục và các hệ thống có thể tái sử dụng cho MetaphyRPG. Mối quan hệ tên sản phẩm công khai với đường dẫn MetaphyDE dự kiến vẫn đang được xác định, vì vậy trang tương thích này tiếp tục hoạt động trong quá trình chuyển đổi kiến trúc thông tin.",
        "vi": "Nền tảng này hỗ trợ tạo hầm ngục và các hệ thống có thể tái sử dụng cho MetaphyRPG. Mối quan hệ tên sản phẩm công khai với đường dẫn MetaphyDE dự kiến vẫn đang được xác định, vì vậy trang tương thích này tiếp tục hoạt động trong quá trình chuyển đổi kiến trúc thông tin."
    },
    "This URL remains available while the MetaphyDE naming and route migration are evaluated. No redirect is applied in this phase.": {
        "id": "URL ini tetap tersedia selama penamaan dan migrasi rute MetaphyDE dievaluasi. Tidak ada pengalihan yang diterapkan pada fase ini.",
        "zh-CN": "Esta URL seguirá disponible mientras se evalúan el nombre y la migración de la ruta de MetaphyDE. En esta fase no se aplica ninguna redirección.",
        "es": "Diese URL bleibt verfügbar, während die Benennung und Routenmigration von MetaphyDE geprüft werden. In dieser Phase wird keine Weiterleitung eingerichtet.",
        "de": "Cette URL reste disponible pendant l’évaluation du nom et de la migration de route de MetaphyDE. Aucune redirection n’est appliquée au cours de cette phase.",
        "fr": "يظل عنوان URL هذا متاحاً أثناء تقييم تسمية MetaphyDE ونقل مساره. ولا يُطبّق أي تحويل في هذه المرحلة.",
        "ar": "Esta URL permanece disponível enquanto o nome e a migração de rota do MetaphyDE são avaliados. Nenhum redirecionamento é aplicado nesta fase.",
        "pt-BR": "MetaphyDEの名称とルート移行を検討している間、このURLは引き続き利用できます。この段階ではリダイレクトを適用しません。",
        "ja": "Этот URL остаётся доступным, пока оцениваются название и перенос маршрута MetaphyDE. На данном этапе перенаправление не применяется.",
        "ru": "URL นี้ยังคงใช้งานได้ระหว่างประเมินชื่อและการย้ายเส้นทางของ MetaphyDE โดยจะไม่มีการเปลี่ยนเส้นทางในเฟสนี้",
        "th": "URL này vẫn khả dụng trong khi đánh giá tên gọi và việc chuyển đổi đường dẫn MetaphyDE. Giai đoạn này chưa áp dụng chuyển hướng.",
        "vi": "URL này vẫn khả dụng trong khi đánh giá tên gọi và việc chuyển đổi đường dẫn MetaphyDE. Giai đoạn này chưa áp dụng chuyển hướng."
    },
    "ASTProject is a separate software family developed under UnRenatx Studio. It is not part of the Metaphy original-game brand. The products below distinguish prototypes from future plans and unresolved concepts.": {
        "id": "ASTProject adalah keluarga perangkat lunak terpisah yang dikembangkan di bawah UnRenatx Studio. ASTProject bukan bagian dari merek game orisinal Metaphy. Produk di bawah ini membedakan prototipe, rencana masa depan, dan konsep yang belum diputuskan.",
        "zh-CN": "ASTProject es una familia de software independiente desarrollada bajo UnRenatx Studio. No forma parte de la marca de juegos originales Metaphy. Los productos siguientes distinguen entre prototipos, planes futuros y conceptos aún sin resolver.",
        "es": "ASTProject ist eine eigenständige Softwarefamilie von UnRenatx Studio. Sie gehört nicht zur Marke Metaphy für Originalspiele. Die folgenden Produkte unterscheiden zwischen Prototypen, Zukunftsplänen und noch offenen Konzepten.",
        "de": "ASTProject est une famille logicielle distincte développée par UnRenatx Studio. Elle ne fait pas partie de la marque de jeux originaux Metaphy. Les produits ci-dessous distinguent les prototypes, les projets futurs et les concepts encore à définir.",
        "fr": "ASTProject هي عائلة برمجيات مستقلة تطورها UnRenatx Studio. وهي ليست جزءاً من علامة Metaphy للألعاب الأصلية. تميز المنتجات أدناه بين النماذج الأولية والخطط المستقبلية والمفاهيم التي لم تُحسم بعد.",
        "ar": "ASTProject é uma família de software separada desenvolvida pela UnRenatx Studio. Ela não faz parte da marca de jogos originais Metaphy. Os produtos abaixo distinguem protótipos, planos futuros e conceitos ainda não definidos.",
        "pt-BR": "ASTProjectはUnRenatx Studioが開発する独立したソフトウェアシリーズです。Metaphyのオリジナルゲームブランドには属しません。以下の製品では、プロトタイプ、将来計画、未確定の構想を区別しています。",
        "ja": "ASTProject — отдельное семейство программного обеспечения, разрабатываемое UnRenatx Studio. Оно не входит в бренд оригинальных игр Metaphy. Ниже прототипы отделены от будущих планов и ещё не утверждённых концепций.",
        "ru": "ASTProject เป็นกลุ่มซอฟต์แวร์แยกต่างหากที่พัฒนาโดย UnRenatx Studio ไม่ได้เป็นส่วนหนึ่งของแบรนด์เกมต้นฉบับ Metaphy ผลิตภัณฑ์ด้านล่างแยกให้เห็นระหว่างต้นแบบ แผนในอนาคต และแนวคิดที่ยังไม่ได้ข้อสรุป",
        "th": "ASTProject là nhóm phần mềm riêng biệt do UnRenatx Studio phát triển. Nó không thuộc thương hiệu trò chơi nguyên bản Metaphy. Các sản phẩm dưới đây phân biệt rõ bản mẫu, kế hoạch tương lai và ý tưởng chưa được chốt.",
        "vi": "ASTProject là nhóm phần mềm riêng biệt do UnRenatx Studio phát triển. Nó không thuộc thương hiệu trò chơi nguyên bản Metaphy. Các sản phẩm dưới đây phân biệt rõ bản mẫu, kế hoạch tương lai và ý tưởng chưa được chốt."
    },
    "A CAD-like application concept. This project has not been uploaded to the public GitHub repository.": {
        "id": "Konsep aplikasi bergaya CAD. Proyek ini belum diunggah ke repositori GitHub publik.",
        "zh-CN": "Concepto de aplicación similar a CAD. Este proyecto aún no se ha subido al repositorio público de GitHub.",
        "es": "Konzept für eine CAD-ähnliche Anwendung. Dieses Projekt wurde noch nicht in das öffentliche GitHub-Repository hochgeladen.",
        "de": "Concept d’application de type CAO. Ce projet n’a pas encore été téléversé dans le dépôt GitHub public.",
        "fr": "مفهوم لتطبيق يشبه برامج CAD. لم يُرفع هذا المشروع إلى مستودع GitHub العام بعد.",
        "ar": "Conceito de aplicativo semelhante a CAD. Este projeto ainda não foi enviado ao repositório público do GitHub.",
        "pt-BR": "CADに似たアプリケーションの構想です。このプロジェクトはまだ公開GitHubリポジトリにアップロードされていません。",
        "ja": "Концепция приложения, похожего на CAD. Этот проект ещё не загружен в публичный репозиторий GitHub.",
        "ru": "แนวคิดแอปพลิเคชันลักษณะคล้าย CAD โครงการนี้ยังไม่ได้อัปโหลดไปยังคลัง GitHub สาธารณะ",
        "th": "Ý tưởng ứng dụng kiểu CAD. Dự án này chưa được tải lên kho GitHub công khai.",
        "vi": "Ý tưởng ứng dụng dạng CAD. Dự án này chưa được tải lên kho GitHub công khai."
    },
    "Novel editor. The canonical public name is still under consideration.": {
        "id": "Editor novel. Nama publik kanonisnya masih dipertimbangkan.",
        "zh-CN": "Editor de novelas. El nombre público definitivo aún está en consideración.",
        "es": "Roman-Editor. Der endgültige öffentliche Name wird noch geprüft.",
        "de": "Éditeur de romans. Le nom public officiel est encore à l’étude.",
        "fr": "محرر للروايات. لا يزال الاسم العام المعتمد قيد الدراسة.",
        "ar": "Editor de romances. O nome público oficial ainda está em avaliação.",
        "pt-BR": "小説エディターです。正式な公開名称はまだ検討中です。",
        "ja": "Редактор романов. Окончательное публичное название ещё рассматривается.",
        "ru": "เอดิเตอร์สำหรับเขียนนิยาย โดยชื่อทางการสำหรับเผยแพร่ยังอยู่ระหว่างการพิจารณา",
        "th": "Trình biên tập tiểu thuyết. Tên chính thức để công bố vẫn đang được cân nhắc.",
        "vi": "Trình biên tập tiểu thuyết. Tên chính thức để công bố vẫn đang được cân nhắc."
    },
    "Future software concept. Its product type has not yet been defined.": {
        "id": "Konsep perangkat lunak masa depan. Jenis produknya belum ditentukan.",
        "zh-CN": "Concepto de software futuro. Su tipo de producto aún no está definido.",
        "es": "Zukünftiges Softwarekonzept. Die Produktart wurde noch nicht festgelegt.",
        "de": "Concept de logiciel futur. Le type de produit n’a pas encore été défini.",
        "fr": "مفهوم برمجي مستقبلي. لم يُحدد نوع المنتج بعد.",
        "ar": "Conceito de software futuro. O tipo de produto ainda não foi definido.",
        "pt-BR": "将来に向けたソフトウェア構想です。製品の種類はまだ定義されていません。",
        "ja": "Будущая концепция программного обеспечения. Тип продукта ещё не определён.",
        "ru": "แนวคิดซอฟต์แวร์ในอนาคต โดยยังไม่ได้กำหนดประเภทผลิตภัณฑ์",
        "th": "Ý tưởng phần mềm trong tương lai. Loại sản phẩm vẫn chưa được xác định.",
        "vi": "Ý tưởng phần mềm trong tương lai. Loại sản phẩm vẫn chưa được xác định."
    },
    "Image editor prototype. Future ambitions are not presented as current implemented features.": {
        "id": "Prototipe editor gambar. Ambisi pengembangan di masa depan tidak disajikan sebagai fitur yang sudah diterapkan saat ini.",
        "zh-CN": "Prototipo de editor de imágenes. Las ambiciones futuras no se presentan como funciones ya implementadas.",
        "es": "Prototyp eines Bildeditors. Zukünftige Ziele werden nicht als bereits implementierte Funktionen dargestellt.",
        "de": "Prototype d’éditeur d’images. Les ambitions futures ne sont pas présentées comme des fonctionnalités déjà implémentées.",
        "fr": "نموذج أولي لمحرر صور. لا تُعرض الطموحات المستقبلية على أنها ميزات منفذة حالياً.",
        "ar": "Protótipo de editor de imagens. As ambições futuras não são apresentadas como recursos já implementados.",
        "pt-BR": "画像エディターのプロトタイプです。将来の目標を、現時点で実装済みの機能として紹介していません。",
        "ja": "Прототип графического редактора. Будущие планы не представлены как уже реализованные функции.",
        "ru": "ต้นแบบโปรแกรมแก้ไขภาพ โดยไม่นำเสนอเป้าหมายในอนาคตราวกับเป็นฟีเจอร์ที่พัฒนาเสร็จแล้ว",
        "th": "Bản mẫu trình chỉnh sửa hình ảnh. Các mục tiêu tương lai không được trình bày như tính năng đã triển khai hiện tại.",
        "vi": "Bản mẫu trình chỉnh sửa hình ảnh. Các mục tiêu tương lai không được trình bày như tính năng đã triển khai hiện tại."
    },
    "Planned rigging tool under the ASTProject software family.": {
        "id": "Alat rigging yang direncanakan dalam keluarga perangkat lunak ASTProject.",
        "zh-CN": "Herramienta de rigging prevista dentro de la familia de software ASTProject.",
        "es": "Geplantes Rigging-Tool innerhalb der ASTProject-Softwarefamilie.",
        "de": "Outil de rigging prévu au sein de la famille logicielle ASTProject.",
        "fr": "أداة للهيكلة والتحريك مخطط لها ضمن عائلة برمجيات ASTProject.",
        "ar": "Ferramenta de rigging planejada para a família de software ASTProject.",
        "pt-BR": "ASTProjectソフトウェアシリーズで計画されているリギングツールです。",
        "ja": "Планируемый инструмент риггинга в семействе программ ASTProject.",
        "ru": "เครื่องมือริกกิงที่วางแผนไว้ภายใต้กลุ่มซอฟต์แวร์ ASTProject",
        "th": "Công cụ rigging được lên kế hoạch trong nhóm phần mềm ASTProject.",
        "vi": "Công cụ rigging được lên kế hoạch trong nhóm phần mềm ASTProject."
    },
    "Planned super-lightweight video editor. SL means Super Lightweight.": {
        "id": "Editor video super ringan yang direncanakan. SL berarti Super Lightweight.",
        "zh-CN": "Editor de vídeo superligero previsto. SL significa Super Lightweight.",
        "es": "Geplanter besonders leichter Videoeditor. SL steht für Super Lightweight.",
        "de": "Éditeur vidéo ultra-léger prévu. SL signifie Super Lightweight.",
        "fr": "محرر فيديو خفيف للغاية قيد التخطيط. يشير SL إلى Super Lightweight.",
        "ar": "Editor de vídeo superleve planejado. SL significa Super Lightweight.",
        "pt-BR": "超軽量ビデオエディターとして計画されています。SLはSuper Lightweightの略です。",
        "ja": "Планируемый сверхлёгкий видеоредактор. SL означает Super Lightweight.",
        "ru": "โปรแกรมตัดต่อวิดีโอน้ำหนักเบาพิเศษที่วางแผนไว้ SL ย่อมาจาก Super Lightweight",
        "th": "Trình chỉnh sửa video siêu nhẹ đang được lên kế hoạch. SL là viết tắt của Super Lightweight.",
        "vi": "Trình chỉnh sửa video siêu nhẹ đang được lên kế hoạch. SL là viết tắt của Super Lightweight."
    },
    "ASTProject belongs to UnRenatx Studio, not to Metaphy. Product descriptions and development states will be expanded only when confirmed.": {
        "id": "ASTProject berada di bawah UnRenatx Studio, bukan Metaphy. Deskripsi produk dan status pengembangannya hanya akan diperluas setelah dikonfirmasi.",
        "zh-CN": "ASTProject pertenece a UnRenatx Studio, no a Metaphy. Las descripciones de productos y sus estados de desarrollo solo se ampliarán cuando estén confirmados.",
        "es": "ASTProject gehört zu UnRenatx Studio, nicht zu Metaphy. Produktbeschreibungen und Entwicklungsstände werden erst nach Bestätigung erweitert.",
        "de": "ASTProject appartient à UnRenatx Studio, et non à Metaphy. Les descriptions des produits et leur état de développement ne seront détaillés qu’après confirmation.",
        "fr": "تنتمي ASTProject إلى UnRenatx Studio وليس إلى Metaphy. لن تُوسّع أوصاف المنتجات وحالات تطويرها إلا بعد تأكيدها.",
        "ar": "ASTProject pertence à UnRenatx Studio, não à Metaphy. As descrições dos produtos e seus estados de desenvolvimento só serão ampliados após confirmação.",
        "pt-BR": "ASTProjectはMetaphyではなくUnRenatx Studioに属します。製品説明や開発状況は、確認が取れた場合にのみ詳しく掲載します。",
        "ja": "ASTProject относится к UnRenatx Studio, а не к Metaphy. Описания продуктов и статусы разработки будут расширяться только после подтверждения.",
        "ru": "ASTProject อยู่ภายใต้ UnRenatx Studio ไม่ใช่ Metaphy โดยจะเพิ่มรายละเอียดผลิตภัณฑ์และสถานะการพัฒนาเมื่อได้รับการยืนยันแล้วเท่านั้น",
        "th": "ASTProject thuộc UnRenatx Studio, không thuộc Metaphy. Mô tả sản phẩm và trạng thái phát triển chỉ được mở rộng khi đã xác nhận.",
        "vi": "ASTProject thuộc UnRenatx Studio, không thuộc Metaphy. Mô tả sản phẩm và trạng thái phát triển chỉ được mở rộng khi đã xác nhận."
    },
    "Selected work across original games, development tools and creative software. Each project keeps its own identity and maturity status.": {
        "id": "Kumpulan karya terpilih yang mencakup game orisinal, alat pengembangan, dan perangkat lunak kreatif. Setiap proyek mempertahankan identitas dan status kematangannya sendiri.",
        "zh-CN": "Una selección de trabajos de juegos originales, herramientas de desarrollo y software creativo. Cada proyecto conserva su propia identidad y estado de madurez.",
        "es": "Ausgewählte Arbeiten aus Originalspielen, Entwicklungstools und kreativer Software. Jedes Projekt behält seine eigene Identität und seinen eigenen Reifegrad.",
        "de": "Une sélection de projets couvrant les jeux originaux, les outils de développement et les logiciels créatifs. Chaque projet conserve son identité et son niveau de maturité.",
        "fr": "أعمال مختارة تشمل الألعاب الأصلية وأدوات التطوير والبرمجيات الإبداعية. يحتفظ كل مشروع بهويته ومرحلة نضجه الخاصة.",
        "ar": "Uma seleção de trabalhos que abrange jogos originais, ferramentas de desenvolvimento e software criativo. Cada projeto mantém sua própria identidade e estágio de maturidade.",
        "pt-BR": "オリジナルゲーム、開発ツール、クリエイティブソフトウェアの主な作品を紹介します。各プロジェクトは独自のアイデンティティと成熟度を保っています。",
        "ja": "Подборка работ: оригинальные игры, инструменты разработки и творческое ПО. Каждый проект сохраняет собственную идентичность и стадию зрелости.",
        "ru": "ผลงานคัดสรรจากเกมต้นฉบับ เครื่องมือพัฒนา และซอฟต์แวร์สร้างสรรค์ แต่ละโครงการยังคงมีอัตลักษณ์และระดับความพร้อมของตนเอง",
        "th": "Các dự án tiêu biểu gồm trò chơi nguyên bản, công cụ phát triển và phần mềm sáng tạo. Mỗi dự án giữ bản sắc và mức độ hoàn thiện riêng.",
        "vi": "Các dự án tiêu biểu gồm trò chơi nguyên bản, công cụ phát triển và phần mềm sáng tạo. Mỗi dự án giữ bản sắc và mức độ hoàn thiện riêng."
    },
    "The work spans three areas: original games, tools that support game development, and separate creative software concepts. Planned scope is kept distinct from prototypes and validated implementation.": {
        "id": "Karya ini mencakup tiga bidang: game orisinal, alat pendukung pengembangan game, dan konsep perangkat lunak kreatif yang terpisah. Ruang lingkup yang direncanakan dibedakan dari prototipe dan implementasi yang telah divalidasi.",
        "zh-CN": "El trabajo abarca tres áreas: juegos originales, herramientas que apoyan el desarrollo de juegos y conceptos independientes de software creativo. El alcance previsto se mantiene separado de los prototipos y de la implementación validada.",
        "es": "Die Arbeit umfasst drei Bereiche: Originalspiele, Tools zur Unterstützung der Spieleentwicklung und separate Konzepte kreativer Software. Geplanter Umfang wird klar von Prototypen und validierter Umsetzung getrennt.",
        "de": "Le travail couvre trois domaines : les jeux originaux, les outils qui soutiennent leur développement et des concepts distincts de logiciels créatifs. Le périmètre prévu est séparé des prototypes et des implémentations validées.",
        "fr": "يشمل العمل ثلاثة مجالات: الألعاب الأصلية، والأدوات التي تدعم تطوير الألعاب، ومفاهيم البرمجيات الإبداعية المستقلة. ويظل النطاق المخطط منفصلاً عن النماذج الأولية والتنفيذ الذي تم التحقق منه.",
        "ar": "O trabalho abrange três áreas: jogos originais, ferramentas que apoiam o desenvolvimento de jogos e conceitos separados de software criativo. O escopo planejado é mantido distinto dos protótipos e das implementações validadas.",
        "pt-BR": "作品は3つの領域にまたがります。オリジナルゲーム、ゲーム開発を支えるツール、そして独立したクリエイティブソフトウェア構想です。計画段階の範囲は、プロトタイプや検証済みの実装と明確に区別しています。",
        "ja": "Работа охватывает три направления: оригинальные игры, инструменты поддержки разработки игр и отдельные концепции творческого ПО. Планируемый объём отделён от прототипов и проверенной реализации.",
        "ru": "ผลงานครอบคลุมสามด้าน ได้แก่ เกมต้นฉบับ เครื่องมือสนับสนุนการพัฒนาเกม และแนวคิดซอฟต์แวร์สร้างสรรค์ที่แยกต่างหาก โดยแยกขอบเขตที่วางแผนไว้ออกจากต้นแบบและการพัฒนาที่ผ่านการตรวจสอบแล้ว",
        "th": "Công việc bao gồm ba mảng: trò chơi nguyên bản, công cụ hỗ trợ phát triển game và các ý tưởng phần mềm sáng tạo độc lập. Phạm vi dự kiến được phân biệt với bản mẫu và phần triển khai đã xác minh.",
        "vi": "Công việc bao gồm ba mảng: trò chơi nguyên bản, công cụ hỗ trợ phát triển game và các ý tưởng phần mềm sáng tạo độc lập. Phạm vi dự kiến được phân biệt với bản mẫu và phần triển khai đã xác minh."
    },
    "A systems-focused RPG prototype built around responsive character control, readable combat, progression and procedural dungeon foundations.": {
        "id": "Prototipe RPG yang berfokus pada sistem, dibangun di sekitar kontrol karakter yang responsif, pertarungan yang mudah dibaca, progresi, dan fondasi dungeon prosedural.",
        "zh-CN": "Un prototipo de RPG centrado en los sistemas, construido en torno a un control de personaje responsivo, combates claros, progresión y bases de mazmorras procedurales.",
        "es": "Ein systemorientierter RPG-Prototyp mit reaktionsschneller Figurensteuerung, gut lesbaren Kämpfen, Fortschritt und Grundlagen für prozedurale Dungeons.",
        "de": "Un prototype de RPG axé sur les systèmes, fondé sur un contrôle réactif des personnages, des combats lisibles, la progression et des bases de donjons procéduraux.",
        "fr": "نموذج أولي للعبة RPG يركز على الأنظمة، ويقوم على تحكم سريع الاستجابة بالشخصيات وقتال واضح والتقدم وأسس الزنزانات المولدة إجرائياً.",
        "ar": "Um protótipo de RPG focado em sistemas, baseado em controles responsivos de personagens, combate legível, progressão e fundamentos de masmorras procedurais.",
        "pt-BR": "応答性の高いキャラクター操作、分かりやすい戦闘、成長要素、プロシージャル生成ダンジョンの基盤を中心に構築する、システム重視のRPGプロトタイプです。",
        "ja": "Системный прототип RPG с отзывчивым управлением персонажем, понятными боями, развитием и основой процедурных подземелий.",
        "ru": "ต้นแบบ RPG ที่เน้นระบบ โดยสร้างขึ้นบนพื้นฐานการควบคุมตัวละครที่ตอบสนองดี การต่อสู้ที่เข้าใจง่าย ความก้าวหน้า และรากฐานดันเจียนแบบโพรซีเยอร์",
        "th": "Bản mẫu RPG tập trung vào hệ thống, xoay quanh điều khiển nhân vật phản hồi nhanh, chiến đấu dễ theo dõi, phát triển và nền tảng hầm ngục tạo theo thủ tục.",
        "vi": "Bản mẫu RPG tập trung vào hệ thống, xoay quanh điều khiển nhân vật phản hồi nhanh, chiến đấu dễ theo dõi, phát triển và nền tảng hầm ngục tạo theo thủ tục."
    },
    "Movement, combat feedback, skills and character identity.": {
        "id": "Pergerakan, umpan balik pertarungan, kemampuan, dan identitas karakter.",
        "zh-CN": "Movimiento, respuesta del combate, habilidades e identidad del personaje.",
        "es": "Bewegung, Kampf-Rückmeldung, Fähigkeiten und Figurenidentität.",
        "de": "Déplacements, retours de combat, compétences et identité du personnage.",
        "fr": "الحركة واستجابة القتال والمهارات وهوية الشخصية.",
        "ar": "Movimentação, feedback de combate, habilidades e identidade do personagem.",
        "pt-BR": "移動、戦闘フィードバック、スキル、キャラクターの個性。",
        "ja": "Движение, обратная связь в бою, навыки и индивидуальность персонажа.",
        "ru": "การเคลื่อนไหว การตอบสนองของการต่อสู้ ทักษะ และอัตลักษณ์ตัวละคร",
        "th": "Di chuyển, phản hồi chiến đấu, kỹ năng và bản sắc nhân vật.",
        "vi": "Di chuyển, phản hồi chiến đấu, kỹ năng và bản sắc nhân vật."
    },
    "Character and dungeon editing tools are a separate supporting ecosystem.": {
        "id": "Alat penyuntingan karakter dan dungeon merupakan ekosistem pendukung yang terpisah.",
        "zh-CN": "Las herramientas de edición de personajes y mazmorras forman un ecosistema de apoyo independiente.",
        "es": "Tools zur Bearbeitung von Figuren und Dungeons bilden ein separates Unterstützungssystem.",
        "de": "Les outils d’édition des personnages et des donjons constituent un écosystème de soutien distinct.",
        "fr": "أدوات تحرير الشخصيات والزنزانات تشكل منظومة دعم منفصلة.",
        "ar": "As ferramentas de edição de personagens e masmorras formam um ecossistema de apoio separado.",
        "pt-BR": "キャラクターとダンジョンの編集ツールは、独立した支援エコシステムです。",
        "ja": "Инструменты редактирования персонажей и подземелий образуют отдельную вспомогательную экосистему.",
        "ru": "เครื่องมือแก้ไขตัวละครและดันเจียนเป็นระบบนิเวศสนับสนุนแยกต่างหาก",
        "th": "Công cụ chỉnh sửa nhân vật và hầm ngục là một hệ sinh thái hỗ trợ riêng.",
        "vi": "Công cụ chỉnh sửa nhân vật và hầm ngục là một hệ sinh thái hỗ trợ riêng."
    },
    "The existing dungeon-editing foundation and reusable systems for authoring and bringing generated spaces into the RPG. It is not a separate game title.": {
        "id": "Fondasi penyuntingan dungeon yang sudah ada beserta sistem authoring yang dapat digunakan kembali untuk membawa ruang hasil generasi ke dalam RPG. Ini bukan judul game tersendiri.",
        "zh-CN": "La base existente de edición de mazmorras y los sistemas reutilizables para crear e incorporar espacios generados al RPG. No es un título de juego independiente.",
        "es": "Die bestehende Dungeon-Editor-Grundlage und wiederverwendbare Systeme zur Erstellung und Integration generierter Räume in das RPG. Es handelt sich nicht um einen eigenen Spieletitel.",
        "de": "La base existante d’édition de donjons et les systèmes réutilisables permettant de créer des espaces générés et de les intégrer au RPG. Ce n’est pas un jeu distinct.",
        "fr": "أساس تحرير الزنزانات الحالي والأنظمة القابلة لإعادة الاستخدام لتأليف المساحات المولدة وإدخالها إلى لعبة RPG. وهو ليس عنوان لعبة مستقلاً.",
        "ar": "A base existente de edição de masmorras e os sistemas reutilizáveis para criar e integrar espaços gerados ao RPG. Não é um título de jogo separado.",
        "pt-BR": "既存のダンジョン編集基盤と、生成した空間を制作してRPGに取り込むための再利用可能なシステムです。独立したゲームタイトルではありません。",
        "ja": "Существующая основа редактора подземелий и повторно используемые системы для создания генерируемых пространств и переноса их в RPG. Это не отдельная игра.",
        "ru": "รากฐานการแก้ไขดันเจียนเดิมและระบบที่นำกลับมาใช้ได้สำหรับสร้างพื้นที่ที่สร้างขึ้นและนำเข้าสู่เกม RPG สิ่งนี้ไม่ใช่ชื่อเกมแยกต่างหาก",
        "th": "Nền tảng chỉnh sửa hầm ngục hiện có cùng các hệ thống tái sử dụng để tạo và đưa không gian được sinh vào RPG. Đây không phải một tựa game riêng.",
        "vi": "Nền tảng chỉnh sửa hầm ngục hiện có cùng các hệ thống tái sử dụng để tạo và đưa không gian được sinh vào RPG. Đây không phải một tựa game riêng."
    },
    "MetaphyStudio, MetaphyCE, MetaphyDE and MetaphySE sit in the development-tool family. RCTD2 is a subsystem, not a standalone product.": {
        "id": "MetaphyStudio, MetaphyCE, MetaphyDE, dan MetaphySE berada dalam keluarga alat pengembangan. RCTD2 adalah subsistem, bukan produk mandiri.",
        "zh-CN": "MetaphyStudio, MetaphyCE, MetaphyDE y MetaphySE pertenecen a la familia de herramientas de desarrollo. RCTD2 es un subsistema, no un producto independiente.",
        "es": "MetaphyStudio, MetaphyCE, MetaphyDE und MetaphySE gehören zur Familie der Entwicklungstools. RCTD2 ist ein Subsystem und kein eigenständiges Produkt.",
        "de": "MetaphyStudio, MetaphyCE, MetaphyDE et MetaphySE appartiennent à la famille des outils de développement. RCTD2 est un sous-système, pas un produit autonome.",
        "fr": "تنتمي MetaphyStudio وMetaphyCE وMetaphyDE وMetaphySE إلى عائلة أدوات التطوير. أما RCTD2 فهو نظام فرعي وليس منتجاً مستقلاً.",
        "ar": "MetaphyStudio, MetaphyCE, MetaphyDE e MetaphySE fazem parte da família de ferramentas de desenvolvimento. RCTD2 é um subsistema, não um produto independente.",
        "pt-BR": "MetaphyStudio、MetaphyCE、MetaphyDE、MetaphySEは開発ツールファミリーに属します。RCTD2はサブシステムであり、単独製品ではありません。",
        "ja": "MetaphyStudio, MetaphyCE, MetaphyDE и MetaphySE относятся к семейству инструментов разработки. RCTD2 — подсистема, а не самостоятельный продукт.",
        "ru": "MetaphyStudio, MetaphyCE, MetaphyDE และ MetaphySE อยู่ในกลุ่มเครื่องมือพัฒนา ส่วน RCTD2 เป็นระบบย่อย ไม่ใช่ผลิตภัณฑ์เดี่ยว",
        "th": "MetaphyStudio, MetaphyCE, MetaphyDE và MetaphySE thuộc nhóm công cụ phát triển. RCTD2 là một hệ thống phụ, không phải sản phẩm độc lập.",
        "vi": "MetaphyStudio, MetaphyCE, MetaphyDE và MetaphySE thuộc nhóm công cụ phát triển. RCTD2 là một hệ thống phụ, không phải sản phẩm độc lập."
    },
    "A separate software family, ranging from an image-editor prototype to future writing, CAD, rigging and video-tool plans.": {
        "id": "Keluarga perangkat lunak terpisah, mulai dari prototipe editor gambar hingga rencana alat penulisan, CAD, rigging, dan video di masa depan.",
        "zh-CN": "Una familia de software independiente que abarca desde un prototipo de editor de imágenes hasta futuros planes de herramientas de escritura, CAD, rigging y vídeo.",
        "es": "Eine eigenständige Softwarefamilie, die von einem Bildeditor-Prototyp bis zu zukünftigen Schreib-, CAD-, Rigging- und Videowerkzeugen reicht.",
        "de": "Une famille logicielle distincte, allant d’un prototype d’éditeur d’images à de futurs projets d’outils d’écriture, de CAO, de rigging et de vidéo.",
        "fr": "عائلة برمجيات مستقلة تمتد من نموذج أولي لمحرر صور إلى خطط مستقبلية لأدوات الكتابة وCAD والهيكلة والفيديو.",
        "ar": "Uma família de software separada, que vai de um protótipo de editor de imagens a planos futuros de ferramentas de escrita, CAD, rigging e vídeo.",
        "pt-BR": "画像エディターのプロトタイプから、将来の文章作成、CAD、リギング、動画ツールの計画までを含む独立したソフトウェアシリーズです。",
        "ja": "Отдельное семейство программ: от прототипа графического редактора до будущих планов инструментов для письма, CAD, риггинга и видео.",
        "ru": "กลุ่มซอฟต์แวร์แยกต่างหาก ตั้งแต่ต้นแบบโปรแกรมแก้ไขภาพไปจนถึงแผนเครื่องมือเขียน CAD ริกกิง และวิดีโอในอนาคต",
        "th": "Một nhóm phần mềm riêng biệt, từ bản mẫu trình chỉnh sửa hình ảnh đến kế hoạch tương lai cho công cụ viết, CAD, rigging và video.",
        "vi": "Một nhóm phần mềm riêng biệt, từ bản mẫu trình chỉnh sửa hình ảnh đến kế hoạch tương lai cho công cụ viết, CAD, rigging và video."
    },
    "The work moves between creative direction and technical structure. Each discipline is presented as a work area, not as a claim that every product is complete.": {
        "id": "Pekerjaan ini bergerak di antara arahan kreatif dan struktur teknis. Setiap disiplin disajikan sebagai bidang kerja, bukan klaim bahwa semua produk telah selesai.",
        "zh-CN": "El trabajo combina dirección creativa y estructura técnica. Cada disciplina se presenta como un área de trabajo, no como una afirmación de que todos los productos estén terminados.",
        "es": "Die Arbeit bewegt sich zwischen kreativer Leitung und technischer Struktur. Jede Disziplin wird als Arbeitsbereich dargestellt, nicht als Behauptung, dass jedes Produkt fertiggestellt sei.",
        "de": "Le travail se situe entre direction créative et structure technique. Chaque discipline est présentée comme un domaine de travail, sans prétendre que tous les produits sont terminés.",
        "fr": "يجمع العمل بين التوجيه الإبداعي والبنية التقنية. ويُعرض كل تخصص بوصفه مجال عمل، لا باعتباره ادعاءً بأن جميع المنتجات مكتملة.",
        "ar": "O trabalho transita entre direção criativa e estrutura técnica. Cada disciplina é apresentada como uma área de atuação, não como uma afirmação de que todos os produtos estão concluídos.",
        "pt-BR": "この取り組みは、クリエイティブな方向性と技術的な構造の両方にまたがります。各分野は作業領域として紹介しており、すべての製品が完成していると主張するものではありません。",
        "ja": "Работа объединяет творческое направление и техническую структуру. Каждая дисциплина представлена как область деятельности, а не как заявление о завершённости всех продуктов.",
        "ru": "งานนี้เชื่อมโยงระหว่างทิศทางสร้างสรรค์กับโครงสร้างทางเทคนิค โดยนำเสนอแต่ละสาขาเป็นพื้นที่ทำงาน ไม่ใช่การอ้างว่าผลิตภัณฑ์ทุกชิ้นเสร็จสมบูรณ์แล้ว",
        "th": "Công việc kết hợp định hướng sáng tạo và cấu trúc kỹ thuật. Mỗi lĩnh vực được trình bày như một mảng công việc, không phải khẳng định rằng mọi sản phẩm đều đã hoàn thiện.",
        "vi": "Công việc kết hợp định hướng sáng tạo và cấu trúc kỹ thuật. Mỗi lĩnh vực được trình bày như một mảng công việc, không phải khẳng định rằng mọi sản phẩm đều đã hoàn thiện."
    },
    "Core loops, combat logic, progression and resource decisions.": {
        "id": "Core loop, logika pertarungan, progresi, dan keputusan pengelolaan sumber daya.",
        "zh-CN": "Bucles principales, lógica de combate, progresión y decisiones sobre recursos.",
        "es": "Kernschleifen, Kampflogik, Fortschritt und Ressourcenentscheidungen.",
        "de": "Boucles de jeu principales, logique de combat, progression et décisions liées aux ressources.",
        "fr": "الحلقات الأساسية ومنطق القتال والتقدم وقرارات إدارة الموارد.",
        "ar": "Ciclos principais, lógica de combate, progressão e decisões sobre recursos.",
        "pt-BR": "コアループ、戦闘ロジック、成長、リソース管理の判断。",
        "ja": "Основные игровые циклы, логика боя, развитие и решения по управлению ресурсами.",
        "ru": "วงจรการเล่นหลัก ตรรกะการต่อสู้ ความก้าวหน้า และการตัดสินใจเกี่ยวกับทรัพยากร",
        "th": "Vòng lặp cốt lõi, logic chiến đấu, phát triển và quyết định quản lý tài nguyên.",
        "vi": "Vòng lặp cốt lõi, logic chiến đấu, phát triển và quyết định quản lý tài nguyên."
    },
    "HUDs, menus, editor workflows and readable interaction states.": {
        "id": "HUD, menu, alur kerja editor, dan status interaksi yang mudah dipahami.",
        "zh-CN": "HUD, menús, flujos de trabajo de edición y estados de interacción claros.",
        "es": "HUDs, Menüs, Editor-Workflows und gut verständliche Interaktionszustände.",
        "de": "HUD, menus, flux de travail des éditeurs et états d’interaction lisibles.",
        "fr": "واجهات HUD والقوائم وسير عمل المحررات وحالات التفاعل الواضحة.",
        "ar": "HUDs, menus, fluxos de trabalho dos editores e estados de interação claros.",
        "pt-BR": "HUD、メニュー、エディターワークフロー、分かりやすいインタラクション状態。",
        "ja": "HUD, меню, рабочие процессы редакторов и понятные состояния взаимодействия.",
        "ru": "HUD เมนู เวิร์กโฟลว์ของเอดิเตอร์ และสถานะการโต้ตอบที่เข้าใจง่าย",
        "th": "HUD, menu, quy trình làm việc của trình biên tập và trạng thái tương tác dễ hiểu.",
        "vi": "HUD, menu, quy trình làm việc của trình biên tập và trạng thái tương tác dễ hiểu."
    },
    "Setting, atmosphere, character roles and narrative direction.": {
        "id": "Latar, atmosfer, peran karakter, dan arah naratif.",
        "zh-CN": "Ambientación, atmósfera, roles de personajes y dirección narrativa.",
        "es": "Setting, Atmosphäre, Figurenrollen und erzählerische Ausrichtung.",
        "de": "Cadre, atmosphère, rôles des personnages et orientation narrative.",
        "fr": "العالم والأجواء وأدوار الشخصيات والاتجاه السردي.",
        "ar": "Cenário, atmosfera, papéis dos personagens e direção narrativa.",
        "pt-BR": "舞台設定、雰囲気、キャラクターの役割、物語の方向性。",
        "ja": "Мир, атмосфера, роли персонажей и направление повествования.",
        "ru": "ฉาก บรรยากาศ บทบาทตัวละคร และทิศทางการเล่าเรื่อง",
        "th": "Bối cảnh, bầu không khí, vai trò nhân vật và định hướng tự sự.",
        "vi": "Bối cảnh, bầu không khí, vai trò nhân vật và định hướng tự sự."
    },
    "Playable prototypes, modular architecture and iterative validation.": {
        "id": "Prototipe yang dapat dimainkan, arsitektur modular, dan validasi iteratif.",
        "zh-CN": "Prototipos jugables, arquitectura modular y validación iterativa.",
        "es": "Spielbare Prototypen, modulare Architektur und iterative Validierung.",
        "de": "Prototypes jouables, architecture modulaire et validation itérative.",
        "fr": "نماذج أولية قابلة للعب وبنية معيارية وتحقق تكراري.",
        "ar": "Protótipos jogáveis, arquitetura modular e validação iterativa.",
        "pt-BR": "プレイ可能なプロトタイプ、モジュール型アーキテクチャ、反復的な検証。",
        "ja": "Играбельные прототипы, модульная архитектура и итеративная проверка.",
        "ru": "ต้นแบบที่เล่นได้ สถาปัตยกรรมแบบโมดูลาร์ และการตรวจสอบแบบวนซ้ำ",
        "th": "Bản mẫu có thể chơi, kiến trúc mô-đun và xác minh theo từng vòng lặp.",
        "vi": "Bản mẫu có thể chơi, kiến trúc mô-đun và xác minh theo từng vòng lặp."
    },
    "Asset workflows, versioning, editor tooling and traceable decisions.": {
        "id": "Alur kerja aset, pengelolaan versi, perkakas editor, dan keputusan yang dapat ditelusuri.",
        "zh-CN": "Flujos de trabajo de recursos, control de versiones, herramientas de edición y decisiones trazables.",
        "es": "Asset-Workflows, Versionsverwaltung, Editor-Werkzeuge und nachvollziehbare Entscheidungen.",
        "de": "Flux de travail des ressources, gestion des versions, outils d’édition et décisions traçables.",
        "fr": "سير عمل الأصول وإدارة الإصدارات وأدوات المحررات والقرارات القابلة للتتبع.",
        "ar": "Fluxos de ativos, versionamento, ferramentas de edição e decisões rastreáveis.",
        "pt-BR": "アセットのワークフロー、バージョン管理、エディターツール、追跡可能な意思決定。",
        "ja": "Процессы работы с ресурсами, версии, инструменты редакторов и отслеживаемые решения.",
        "ru": "เวิร์กโฟลว์สินทรัพย์ การจัดการเวอร์ชัน เครื่องมือเอดิเตอร์ และการตัดสินใจที่ตรวจสอบย้อนกลับได้",
        "th": "Quy trình tài nguyên, quản lý phiên bản, công cụ biên tập và các quyết định có thể truy vết.",
        "vi": "Quy trình tài nguyên, quản lý phiên bản, công cụ biên tập và các quyết định có thể truy vết."
    },
    "Lightweight creative-tool concepts and prototypes under ASTProject.": {
        "id": "Konsep dan prototipe alat kreatif ringan di bawah ASTProject.",
        "zh-CN": "Conceptos y prototipos de herramientas creativas ligeras dentro de ASTProject.",
        "es": "Konzepte und Prototypen leichter Kreativwerkzeuge unter ASTProject.",
        "de": "Concepts et prototypes d’outils créatifs légers au sein d’ASTProject.",
        "fr": "مفاهيم ونماذج أولية لأدوات إبداعية خفيفة ضمن ASTProject.",
        "ar": "Conceitos e protótipos de ferramentas criativas leves da ASTProject.",
        "pt-BR": "ASTProjectに属する軽量クリエイティブツールの構想とプロトタイプ。",
        "ja": "Концепции и прототипы лёгких творческих инструментов в рамках ASTProject.",
        "ru": "แนวคิดและต้นแบบเครื่องมือสร้างสรรค์น้ำหนักเบาภายใต้ ASTProject",
        "th": "Ý tưởng và bản mẫu công cụ sáng tạo nhẹ thuộc ASTProject.",
        "vi": "Ý tưởng và bản mẫu công cụ sáng tạo nhẹ thuộc ASTProject."
    },
    "Large worlds are built through small, traceable decisions. The process favours a clear brief, a working implementation, and evidence before declaring a milestone complete.": {
        "id": "Dunia yang luas dibangun melalui keputusan kecil yang dapat ditelusuri. Prosesnya mengutamakan brief yang jelas, implementasi yang berfungsi, dan bukti sebelum menyatakan sebuah milestone selesai.",
        "zh-CN": "Los mundos grandes se construyen mediante pequeñas decisiones trazables. El proceso prioriza un encargo claro, una implementación funcional y pruebas antes de declarar completado un hito.",
        "es": "Große Welten entstehen durch kleine, nachvollziehbare Entscheidungen. Der Prozess bevorzugt einen klaren Auftrag, eine funktionierende Umsetzung und Belege, bevor ein Meilenstein als abgeschlossen gilt.",
        "de": "Les grands univers se construisent à travers de petites décisions traçables. Le processus privilégie un brief clair, une implémentation fonctionnelle et des preuves avant de déclarer une étape terminée.",
        "fr": "تُبنى العوالم الكبيرة من خلال قرارات صغيرة قابلة للتتبع. وتعطي العملية الأولوية لموجز واضح وتنفيذ يعمل وأدلة قبل إعلان اكتمال أي مرحلة.",
        "ar": "Grandes mundos são construídos por meio de pequenas decisões rastreáveis. O processo prioriza um briefing claro, uma implementação funcional e evidências antes de declarar um marco concluído.",
        "pt-BR": "大きな世界は、小さく追跡可能な意思決定の積み重ねで作られます。明確な要件、動作する実装、そしてマイルストーン完了を宣言する前の証拠を重視します。",
        "ja": "Большие миры создаются через небольшие отслеживаемые решения. Процесс опирается на чёткое задание, работающую реализацию и доказательства, прежде чем объявлять этап завершённым.",
        "ru": "โลกขนาดใหญ่สร้างขึ้นจากการตัดสินใจเล็ก ๆ ที่ตรวจสอบย้อนกลับได้ กระบวนการให้ความสำคัญกับบรีฟที่ชัดเจน การพัฒนาที่ใช้งานได้ และหลักฐานก่อนประกาศว่าแต่ละหมุดหมายเสร็จสมบูรณ์",
        "th": "Những thế giới lớn được xây dựng từ các quyết định nhỏ có thể truy vết. Quy trình ưu tiên bản mô tả rõ ràng, phần triển khai hoạt động và bằng chứng trước khi tuyên bố hoàn thành một cột mốc.",
        "vi": "Những thế giới lớn được xây dựng từ các quyết định nhỏ có thể truy vết. Quy trình ưu tiên bản mô tả rõ ràng, phần triển khai hoạt động và bằng chứng trước khi tuyên bố hoàn thành một cột mốc."
    },
    "Clarify the purpose, constraints and system boundaries.": {
        "id": "Perjelas tujuan, batasan, dan batas sistem.",
        "zh-CN": "Aclarar el propósito, las restricciones y los límites del sistema.",
        "es": "Zweck, Einschränkungen und Systemgrenzen klären.",
        "de": "Clarifier l’objectif, les contraintes et les limites du système.",
        "fr": "توضيح الغرض والقيود وحدود النظام.",
        "ar": "Esclarecer o objetivo, as restrições e os limites do sistema.",
        "pt-BR": "目的、制約、システムの境界を明確にします。",
        "ja": "Уточнить цель, ограничения и границы системы.",
        "ru": "ทำให้วัตถุประสงค์ ข้อจำกัด และขอบเขตของระบบชัดเจน",
        "th": "Làm rõ mục đích, các ràng buộc và ranh giới hệ thống.",
        "vi": "Làm rõ mục đích, các ràng buộc và ranh giới hệ thống."
    },
    "Create a working slice and iterate in focused steps.": {
        "id": "Buat bagian kerja yang berfungsi dan lakukan iterasi secara terfokus.",
        "zh-CN": "Crear una parte funcional e iterar en pasos enfocados.",
        "es": "Einen funktionsfähigen Ausschnitt erstellen und gezielt iterieren.",
        "de": "Créer une tranche fonctionnelle et itérer par étapes ciblées.",
        "fr": "إنشاء جزء عملي قابل للتشغيل والتكرار بخطوات مركزة.",
        "ar": "Criar uma parte funcional e iterar em etapas focadas.",
        "pt-BR": "動作する小さな実装を作り、焦点を絞った段階で反復します。",
        "ja": "Создать рабочий фрагмент и последовательно улучшать его целенаправленными итерациями.",
        "ru": "สร้างส่วนงานที่ใช้งานได้และปรับปรุงซ้ำเป็นขั้นตอนอย่างมีเป้าหมาย",
        "th": "Tạo một phần chức năng và cải tiến theo các bước tập trung.",
        "vi": "Tạo một phần chức năng và cải tiến theo các bước tập trung."
    },
    "Record what was tested and keep plans separate from evidence.": {
        "id": "Catat apa yang telah diuji dan pisahkan rencana dari bukti.",
        "zh-CN": "Registrar lo que se probó y mantener los planes separados de las pruebas.",
        "es": "Dokumentieren, was getestet wurde, und Pläne von Nachweisen trennen.",
        "de": "Consigner les tests effectués et séparer les plans des preuves.",
        "fr": "تسجيل ما تم اختباره وفصل الخطط عن الأدلة.",
        "ar": "Registrar o que foi testado e manter os planos separados das evidências.",
        "pt-BR": "何をテストしたかを記録し、計画と証拠を分けて管理します。",
        "ja": "Фиксировать результаты тестирования и отделять планы от доказательств.",
        "ru": "บันทึกสิ่งที่ทดสอบแล้วและแยกแผนออกจากหลักฐาน",
        "th": "Ghi lại những gì đã kiểm thử và tách kế hoạch khỏi bằng chứng.",
        "vi": "Ghi lại những gì đã kiểm thử và tách kế hoạch khỏi bằng chứng."
    },
    "Studio, original-game brand and author credit are intentionally distinct. ASTProject is a separate UnRenatx software family, not a Metaphy product.": {
        "id": "Identitas studio, merek game orisinal, dan kredit penulis sengaja dibedakan. ASTProject adalah keluarga perangkat lunak UnRenatx yang terpisah, bukan produk Metaphy.",
        "zh-CN": "La identidad del estudio, la marca de juegos originales y el crédito de autor se mantienen diferenciados. ASTProject es una familia de software independiente de UnRenatx, no un producto de Metaphy.",
        "es": "Studioidentität, Marke für Originalspiele und Autorenangabe sind bewusst getrennt. ASTProject ist eine eigenständige Softwarefamilie von UnRenatx und kein Metaphy-Produkt.",
        "de": "L’identité du studio, la marque de jeux originaux et le crédit d’auteur sont volontairement distincts. ASTProject est une famille logicielle séparée d’UnRenatx, et non un produit Metaphy.",
        "fr": "يتم الفصل عمداً بين هوية الاستوديو وعلامة الألعاب الأصلية واعتماد المؤلف. ASTProject عائلة برمجيات مستقلة تابعة لـ UnRenatx وليست منتجاً من Metaphy.",
        "ar": "A identidade do estúdio, a marca de jogos originais e o crédito de autoria são intencionalmente distintos. ASTProject é uma família de software separada da UnRenatx, não um produto Metaphy.",
        "pt-BR": "スタジオのアイデンティティ、オリジナルゲームブランド、作者クレジットは意図的に区別しています。ASTProjectはUnRenatxの独立したソフトウェアシリーズであり、Metaphyの製品ではありません。",
        "ja": "Идентичность студии, бренд оригинальных игр и авторский кредит намеренно разделены. ASTProject — отдельное семейство программ UnRenatx, а не продукт Metaphy.",
        "ru": "เราแยกอัตลักษณ์สตูดิโอ แบรนด์เกมต้นฉบับ และเครดิตผู้สร้างออกจากกันอย่างชัดเจน ASTProject เป็นกลุ่มซอฟต์แวร์แยกต่างหากของ UnRenatx ไม่ใช่ผลิตภัณฑ์ Metaphy",
        "th": "Bản sắc studio, thương hiệu trò chơi nguyên bản và ghi nhận tác giả được phân biệt rõ ràng. ASTProject là nhóm phần mềm riêng của UnRenatx, không phải sản phẩm Metaphy.",
        "vi": "Bản sắc studio, thương hiệu trò chơi nguyên bản và ghi nhận tác giả được phân biệt rõ ràng. ASTProject là nhóm phần mềm riêng của UnRenatx, không phải sản phẩm Metaphy."
    },
    "Original-game brand: MetaphyProject and its three titles, with supporting DevTools.": {
        "id": "Merek game orisinal: MetaphyProject beserta tiga judulnya dan DevTools pendukung.",
        "zh-CN": "Marca de juegos originales: MetaphyProject y sus tres títulos, con las herramientas de desarrollo que los respaldan.",
        "es": "Marke für Originalspiele: MetaphyProject mit seinen drei Titeln und den unterstützenden DevTools.",
        "de": "Marque de jeux originaux : MetaphyProject et ses trois titres, avec les DevTools qui les accompagnent.",
        "fr": "علامة الألعاب الأصلية: MetaphyProject وعناوينها الثلاثة مع أدوات DevTools الداعمة.",
        "ar": "Marca de jogos originais: MetaphyProject e seus três títulos, com as ferramentas DevTools de apoio.",
        "pt-BR": "オリジナルゲームブランド：MetaphyProjectとその3作品、およびそれらを支えるDevTools。",
        "ja": "Бренд оригинальных игр: MetaphyProject и три её проекта с поддерживающими инструментами DevTools.",
        "ru": "แบรนด์เกมต้นฉบับ: MetaphyProject และเกมทั้งสามเรื่อง พร้อม DevTools ที่สนับสนุน",
        "th": "Thương hiệu trò chơi nguyên bản: MetaphyProject cùng ba tựa game và bộ DevTools hỗ trợ.",
        "vi": "Thương hiệu trò chơi nguyên bản: MetaphyProject cùng ba tựa game và bộ DevTools hỗ trợ."
    },
    "Author credit for the original creative work.": {
        "id": "Kredit penulis untuk karya kreatif orisinal.",
        "zh-CN": "Crédito de autoría de la obra creativa original.",
        "es": "Autorenangabe für das ursprüngliche kreative Werk.",
        "de": "Crédit d’auteur pour l’œuvre créative originale.",
        "fr": "اعتماد المؤلف للعمل الإبداعي الأصلي.",
        "ar": "Crédito de autoria pelo trabalho criativo original.",
        "pt-BR": "オリジナルの創作物に対する作者クレジット。",
        "ja": "Авторский кредит за оригинальную творческую работу.",
        "ru": "เครดิตผู้สร้างผลงานสร้างสรรค์ต้นฉบับ",
        "th": "Ghi nhận tác giả cho tác phẩm sáng tạo nguyên bản.",
        "vi": "Ghi nhận tác giả cho tác phẩm sáng tạo nguyên bản."
    },
    "Follow the creator hub for public channels and project updates.": {
        "id": "Ikuti pusat kreator untuk melihat kanal publik dan pembaruan proyek.",
        "zh-CN": "Sigue el centro del creador para conocer los canales públicos y las novedades de los proyectos.",
        "es": "Folge dem Creator-Hub für öffentliche Kanäle und Projektupdates.",
        "de": "Suivez l’espace du créateur pour accéder aux canaux publics et aux actualités des projets.",
        "fr": "تابع مركز المبدع للاطلاع على القنوات العامة وتحديثات المشاريع.",
        "ar": "Acompanhe o hub do criador para ver os canais públicos e as atualizações dos projetos.",
        "pt-BR": "公開チャンネルやプロジェクトの最新情報は、クリエイターハブをご覧ください。",
        "ja": "Следите за публичными каналами и обновлениями проектов в профиле автора.",
        "ru": "ติดตามศูนย์รวมครีเอเตอร์เพื่อดูช่องทางสาธารณะและการอัปเดตโครงการ",
        "th": "Theo dõi trung tâm nhà sáng tạo để cập nhật các kênh công khai và thông tin dự án.",
        "vi": "Theo dõi trung tâm nhà sáng tạo để cập nhật các kênh công khai và thông tin dự án."
    },
    "Product lifecycle and internal QA checkpoints are separate. This dashboard does not count a checkpoint as a game or present internal tests as public player ratings.": {
        "id": "Siklus hidup produk dan checkpoint QA internal merupakan hal yang terpisah. Dasbor ini tidak menghitung checkpoint sebagai game dan tidak menyajikan tes internal sebagai peringkat pemain publik.",
        "zh-CN": "El ciclo de vida del producto y los puntos de control de QA interno son distintos. Este panel no cuenta un checkpoint como juego ni presenta pruebas internas como valoraciones públicas de jugadores.",
        "es": "Produktlebenszyklus und interne QA-Checkpoints sind getrennte Dinge. Dieses Dashboard zählt einen Checkpoint nicht als Spiel und stellt interne Tests nicht als öffentliche Spielerbewertungen dar.",
        "de": "Le cycle de vie du produit et les points de contrôle qualité internes sont distincts. Ce tableau de bord ne compte pas un point de contrôle comme un jeu et ne présente pas les tests internes comme des notes publiques de joueurs.",
        "fr": "دورة حياة المنتج ونقاط التحقق الداخلية للجودة أمران منفصلان. لا يحتسب هذا العرض نقطة التحقق كلعبة ولا يعرض الاختبارات الداخلية كتقييمات عامة من اللاعبين.",
        "ar": "O ciclo de vida do produto e os checkpoints internos de QA são distintos. Este painel não conta um checkpoint como jogo nem apresenta testes internos como avaliações públicas de jogadores.",
        "pt-BR": "製品のライフサイクルと内部QAチェックポイントは別のものです。このダッシュボードではチェックポイントをゲーム数に含めず、内部テストを一般プレイヤーの評価として表示しません。",
        "ja": "Жизненный цикл продукта и внутренние контрольные точки QA — разные вещи. Эта панель не считает контрольную точку игрой и не выдаёт внутренние тесты за публичные оценки игроков.",
        "ru": "วงจรชีวิตผลิตภัณฑ์และจุดตรวจสอบ QA ภายในเป็นคนละส่วน แดชบอร์ดนี้ไม่นับจุดตรวจสอบเป็นเกม และไม่แสดงผลการทดสอบภายในเป็นคะแนนจากผู้เล่นสาธารณะ",
        "th": "Vòng đời sản phẩm và các checkpoint QA nội bộ là hai phần riêng biệt. Bảng điều khiển này không tính checkpoint như một trò chơi và không trình bày kiểm thử nội bộ như đánh giá công khai của người chơi.",
        "vi": "Vòng đời sản phẩm và các checkpoint QA nội bộ là hai phần riêng biệt. Bảng điều khiển này không tính checkpoint như một trò chơi và không trình bày kiểm thử nội bộ như đánh giá công khai của người chơi."
    },
    "MetaphyProject is a family hub for these three titles. It is not a fourth game, and MetaphyDungeon is a legacy dungeon-tool foundation.": {
        "id": "MetaphyProject adalah pusat keluarga bagi ketiga judul ini. Ini bukan game keempat, sedangkan MetaphyDungeon merupakan fondasi alat dungeon warisan.",
        "zh-CN": "MetaphyProject es el centro que agrupa estos tres títulos. No es un cuarto juego, y MetaphyDungeon es una base heredada de herramientas para mazmorras.",
        "es": "MetaphyProject ist die gemeinsame Plattform für diese drei Titel. Es ist kein viertes Spiel, und MetaphyDungeon ist eine ältere Grundlage für Dungeon-Tools.",
        "de": "MetaphyProject est le regroupement de ces trois titres. Ce n’est pas un quatrième jeu, et MetaphyDungeon est une ancienne base d’outils de donjon.",
        "fr": "MetaphyProject هو مركز يجمع هذه العناوين الثلاثة. وليس لعبة رابعة، بينما MetaphyDungeon هو أساس قديم لأدوات الزنزانات.",
        "ar": "MetaphyProject é o hub que reúne esses três títulos. Não é um quarto jogo, e MetaphyDungeon é uma base legada de ferramentas de masmorras.",
        "pt-BR": "MetaphyProjectはこの3作品をまとめるハブです。4作目のゲームではなく、MetaphyDungeonは旧来のダンジョンツール基盤です。",
        "ja": "MetaphyProject — объединяющая площадка для этих трёх игр, а не четвёртая игра. MetaphyDungeon — прежняя основа инструментов для подземелий.",
        "ru": "MetaphyProject เป็นศูนย์รวมเกมทั้งสามเรื่อง ไม่ใช่เกมเรื่องที่สี่ ส่วน MetaphyDungeon เป็นรากฐานเครื่องมือดันเจียนรุ่นเดิม",
        "th": "MetaphyProject là trung tâm quy tụ ba tựa game này, không phải trò chơi thứ tư; MetaphyDungeon là nền tảng công cụ hầm ngục đời cũ.",
        "vi": "MetaphyProject là trung tâm quy tụ ba tựa game này, không phải trò chơi thứ tư; MetaphyDungeon là nền tảng công cụ hầm ngục đời cũ."
    },
    "An internal PASS is not a public review score or a release declaration.": {
        "id": "Status PASS internal bukan skor ulasan publik atau pernyataan bahwa game telah dirilis.",
        "zh-CN": "Un PASS interno no es una puntuación de reseñas públicas ni una declaración de lanzamiento.",
        "es": "Ein internes PASS ist weder eine öffentliche Bewertung noch eine Veröffentlichungserklärung.",
        "de": "Un PASS interne n’est ni une note d’avis public ni une annonce de sortie.",
        "fr": "إن نتيجة PASS الداخلية ليست تقييماً عاماً ولا إعلاناً عن الإصدار.",
        "ar": "Um PASS interno não é uma nota de avaliação pública nem uma declaração de lançamento.",
        "pt-BR": "内部テストのPASSは、公開レビューのスコアでもリリースの告知でもありません。",
        "ja": "Внутренний статус PASS не является публичной оценкой или объявлением о выпуске.",
        "ru": "ผล PASS ภายในไม่ใช่คะแนนรีวิวสาธารณะหรือการประกาศวางจำหน่าย",
        "th": "PASS nội bộ không phải điểm đánh giá công khai hay tuyên bố phát hành.",
        "vi": "PASS nội bộ không phải điểm đánh giá công khai hay tuyên bố phát hành."
    },
    "A version-first record separated by product family. Planned work is not a shipped changelog entry, and internal QA checkpoints are labelled separately from public releases.": {
        "id": "Catatan yang berorientasi versi dan dipisahkan menurut keluarga produk. Pekerjaan yang direncanakan bukan entri changelog yang sudah dirilis, dan checkpoint QA internal diberi label terpisah dari rilis publik.",
        "zh-CN": "Un registro centrado en versiones y separado por familia de productos. El trabajo planificado no es una entrada de cambios publicada, y los checkpoints de QA interno se etiquetan por separado de los lanzamientos públicos.",
        "es": "Ein versionsorientiertes Protokoll, getrennt nach Produktfamilien. Geplante Arbeiten sind keine veröffentlichten Changelog-Einträge, und interne QA-Checkpoints werden getrennt von öffentlichen Releases gekennzeichnet.",
        "de": "Un historique organisé par version et séparé par famille de produits. Le travail prévu n’est pas une entrée de journal des modifications publiée, et les points de contrôle qualité internes sont distingués des sorties publiques.",
        "fr": "سجل يركز على الإصدارات ومقسم حسب عائلة المنتج. العمل المخطط ليس إدخالاً في سجل تغييرات منشور، وتُوسم نقاط التحقق الداخلية للجودة بشكل منفصل عن الإصدارات العامة.",
        "ar": "Um registro organizado por versão e separado por família de produtos. Trabalho planejado não é uma entrada de changelog publicada, e os checkpoints internos de QA são identificados separadamente dos lançamentos públicos.",
        "pt-BR": "製品ファミリーごとに分けたバージョン中心の記録です。計画中の作業は公開済みの変更履歴ではなく、内部QAチェックポイントは公開リリースと分けて表示します。",
        "ja": "Журнал версий разделён по семействам продуктов. Запланированная работа не считается опубликованной записью изменений, а внутренние контрольные точки QA отмечаются отдельно от публичных релизов.",
        "ru": "บันทึกที่จัดตามเวอร์ชันและแยกตามกลุ่มผลิตภัณฑ์ งานที่วางแผนไว้ไม่ถือเป็นรายการ changelog ที่เผยแพร่แล้ว และจุดตรวจสอบ QA ภายในจะแยกป้ายกำกับจากการเปิดตัวสาธารณะ",
        "th": "Bản ghi theo phiên bản và tách biệt theo nhóm sản phẩm. Công việc dự kiến không phải mục changelog đã phát hành, còn checkpoint QA nội bộ được gắn nhãn riêng với các bản phát hành công khai.",
        "vi": "Bản ghi theo phiên bản và tách biệt theo nhóm sản phẩm. Công việc dự kiến không phải mục changelog đã phát hành, còn checkpoint QA nội bộ được gắn nhãn riêng với các bản phát hành công khai."
    },
    "Public studio landing page, games overview, portfolio, project profiles, status dashboard and version-history foundation.": {
        "id": "Halaman utama studio publik, ringkasan game, portofolio, profil proyek, dasbor status, dan fondasi riwayat versi.",
        "zh-CN": "Página pública del estudio, resumen de juegos, portafolio, perfiles de proyectos, panel de estado y base del historial de versiones.",
        "es": "Öffentliche Studio-Startseite, Spieleübersicht, Portfolio, Projektprofile, Status-Dashboard und Grundlage für die Versionshistorie.",
        "de": "Page d’accueil publique du studio, aperçu des jeux, portfolio, profils de projets, tableau de bord des statuts et base de l’historique des versions.",
        "fr": "الصفحة العامة للاستوديو ونظرة عامة على الألعاب ومعرض الأعمال وملفات المشاريع ولوحة الحالة وأساس سجل الإصدارات.",
        "ar": "Página pública do estúdio, visão geral dos jogos, portfólio, perfis de projetos, painel de status e base do histórico de versões.",
        "pt-BR": "スタジオの公開トップページ、ゲーム概要、ポートフォリオ、プロジェクトプロフィール、ステータスダッシュボード、バージョン履歴の基盤。",
        "ja": "Публичная главная страница студии, обзор игр, портфолио, страницы проектов, панель статуса и основа истории версий.",
        "ru": "หน้าแรกสาธารณะของสตูดิโอ ภาพรวมเกม พอร์ตโฟลิโอ โปรไฟล์โครงการ แดชบอร์ดสถานะ และรากฐานประวัติเวอร์ชัน",
        "th": "Trang chủ studio công khai, tổng quan trò chơi, danh mục dự án, hồ sơ dự án, bảng trạng thái và nền tảng lịch sử phiên bản.",
        "vi": "Trang chủ studio công khai, tổng quan trò chơi, danh mục dự án, hồ sơ dự án, bảng trạng thái và nền tảng lịch sử phiên bản."
    },
    "MetaphyRe:Memorized, MetaphyUnMemorized and MetaphyRPG are represented as sibling titles under one umbrella. The umbrella is not a fourth game.": {
        "id": "MetaphyRe:Memorized, MetaphyUnMemorized, dan MetaphyRPG ditampilkan sebagai tiga judul sejajar di bawah satu payung. Payung tersebut bukan game keempat.",
        "zh-CN": "MetaphyRe:Memorized, MetaphyUnMemorized y MetaphyRPG aparecen como títulos hermanos bajo un mismo paraguas. Ese conjunto no es un cuarto juego.",
        "es": "MetaphyRe:Memorized, MetaphyUnMemorized und MetaphyRPG werden als gleichrangige Titel unter einem gemeinsamen Dach dargestellt. Dieses Dach ist kein viertes Spiel.",
        "de": "MetaphyRe:Memorized, MetaphyUnMemorized et MetaphyRPG sont présentés comme trois titres frères sous un même ensemble. Cet ensemble n’est pas un quatrième jeu.",
        "fr": "تُعرض MetaphyRe:Memorized وMetaphyUnMemorized وMetaphyRPG كعناوين متوازية تحت مظلة واحدة. هذه المظلة ليست لعبة رابعة.",
        "ar": "MetaphyRe:Memorized, MetaphyUnMemorized e MetaphyRPG são apresentados como títulos irmãos sob um único guarda-chuva. Esse conjunto não é um quarto jogo.",
        "pt-BR": "MetaphyRe:Memorized、MetaphyUnMemorized、MetaphyRPGは、1つの枠組みの下に並ぶ3つのタイトルとして紹介されています。その枠組み自体は4作目のゲームではありません。",
        "ja": "MetaphyRe:Memorized, MetaphyUnMemorized и MetaphyRPG представлены как три равноправные игры под одной общей концепцией. Эта концепция не является четвёртой игрой.",
        "ru": "MetaphyRe:Memorized, MetaphyUnMemorized และ MetaphyRPG ถูกนำเสนอเป็นชื่อเกมสามเรื่องที่อยู่ในระดับเดียวกันภายใต้กรอบเดียวกัน โดยกรอบดังกล่าวไม่ใช่เกมเรื่องที่สี่",
        "th": "MetaphyRe:Memorized, MetaphyUnMemorized và MetaphyRPG được thể hiện như ba tựa game ngang hàng dưới cùng một hệ thống. Hệ thống bao quát đó không phải trò chơi thứ tư.",
        "vi": "MetaphyRe:Memorized, MetaphyUnMemorized và MetaphyRPG được thể hiện như ba tựa game ngang hàng dưới cùng một hệ thống. Hệ thống bao quát đó không phải trò chơi thứ tư."
    },
    "Recorded internal checkpoint result: 36 of 36 checks passed. This is an engineering QA record, not a public release or player rating.": {
        "id": "Hasil checkpoint internal yang tercatat: 36 dari 36 pemeriksaan berhasil. Ini adalah catatan QA engineering, bukan rilis publik atau peringkat pemain.",
        "zh-CN": "Resultado registrado del checkpoint interno: 36 de 36 comprobaciones superadas. Es un registro de QA técnico, no un lanzamiento público ni una valoración de jugadores.",
        "es": "Dokumentiertes Ergebnis des internen Checkpoints: 36 von 36 Prüfungen bestanden. Dies ist ein technischer QA-Nachweis und weder eine öffentliche Veröffentlichung noch eine Spielerbewertung.",
        "de": "Résultat enregistré du point de contrôle interne : 36 vérifications sur 36 réussies. Il s’agit d’un relevé d’assurance qualité technique, pas d’une sortie publique ni d’une note de joueur.",
        "fr": "النتيجة المسجلة لنقطة التحقق الداخلية: اجتياز 36 اختباراً من أصل 36. هذا سجل ضمان جودة هندسي وليس إصداراً عاماً أو تقييماً من اللاعبين.",
        "ar": "Resultado registrado do checkpoint interno: 36 de 36 verificações aprovadas. Este é um registro de QA de engenharia, não um lançamento público nem uma avaliação de jogadores.",
        "pt-BR": "記録された内部チェックポイントの結果：36項目中36項目に合格。これはエンジニアリングQAの記録であり、公開リリースやプレイヤー評価ではありません。",
        "ja": "Зафиксированный результат внутренней контрольной точки: пройдено 36 из 36 проверок. Это инженерная запись QA, а не публичный релиз или оценка игроков.",
        "ru": "ผลจุดตรวจสอบภายในที่บันทึกไว้: ผ่านการตรวจสอบ 36 จาก 36 รายการ นี่คือบันทึก QA ทางวิศวกรรม ไม่ใช่การเปิดตัวสาธารณะหรือคะแนนจากผู้เล่น",
        "th": "Kết quả checkpoint nội bộ được ghi nhận: đạt 36/36 lượt kiểm tra. Đây là hồ sơ QA kỹ thuật, không phải bản phát hành công khai hay đánh giá của người chơi.",
        "vi": "Kết quả checkpoint nội bộ được ghi nhận: đạt 36/36 lượt kiểm tra. Đây là hồ sơ QA kỹ thuật, không phải bản phát hành công khai hay đánh giá của người chơi."
    },
    "MetaphyStudio, MetaphyCE, MetaphyDE and MetaphySE belong to the development-tool family. MetaphyDungeon is retained as a legacy dungeon-editor foundation while naming and migration are reviewed. No public tool release is announced here.": {
        "id": "MetaphyStudio, MetaphyCE, MetaphyDE, dan MetaphySE termasuk keluarga alat pengembangan. MetaphyDungeon dipertahankan sebagai fondasi editor dungeon lama selama penamaan dan migrasi ditinjau. Tidak ada rilis alat publik yang diumumkan di sini.",
        "zh-CN": "MetaphyStudio, MetaphyCE, MetaphyDE y MetaphySE pertenecen a la familia de herramientas de desarrollo. MetaphyDungeon se conserva como base heredada del editor de mazmorras mientras se revisan el nombre y la migración. Aquí no se anuncia ningún lanzamiento público de herramientas.",
        "es": "MetaphyStudio, MetaphyCE, MetaphyDE und MetaphySE gehören zur Familie der Entwicklungstools. MetaphyDungeon bleibt als ältere Dungeon-Editor-Grundlage erhalten, während Benennung und Migration geprüft werden. Hier wird keine öffentliche Tool-Veröffentlichung angekündigt.",
        "de": "MetaphyStudio, MetaphyCE, MetaphyDE et MetaphySE appartiennent à la famille des outils de développement. MetaphyDungeon est conservé comme ancienne base d’éditeur de donjons pendant l’examen du nom et de la migration. Aucune sortie publique d’outil n’est annoncée ici.",
        "fr": "تنتمي MetaphyStudio وMetaphyCE وMetaphyDE وMetaphySE إلى عائلة أدوات التطوير. ويُحتفظ بـ MetaphyDungeon كأساس قديم لمحرر الزنزانات أثناء مراجعة التسمية والترحيل. ولا يُعلن هنا عن إصدار عام لأي أداة.",
        "ar": "MetaphyStudio, MetaphyCE, MetaphyDE e MetaphySE pertencem à família de ferramentas de desenvolvimento. MetaphyDungeon é mantido como uma base legada de editor de masmorras enquanto o nome e a migração são revisados. Nenhum lançamento público de ferramenta é anunciado aqui.",
        "pt-BR": "MetaphyStudio、MetaphyCE、MetaphyDE、MetaphySEは開発ツールファミリーに属します。名称と移行を検討する間、MetaphyDungeonは旧来のダンジョンエディター基盤として維持されます。ここではツールの公開リリースを発表していません。",
        "ja": "MetaphyStudio, MetaphyCE, MetaphyDE и MetaphySE относятся к семейству инструментов разработки. MetaphyDungeon сохраняется как прежняя основа редактора подземелий, пока пересматриваются название и миграция. Публичный выпуск инструментов здесь не анонсируется.",
        "ru": "MetaphyStudio, MetaphyCE, MetaphyDE และ MetaphySE อยู่ในกลุ่มเครื่องมือพัฒนา โดยคง MetaphyDungeon ไว้เป็นรากฐานเอดิเตอร์ดันเจียนรุ่นเดิมระหว่างทบทวนชื่อและการย้ายระบบ ทั้งนี้ไม่ได้ประกาศเปิดตัวเครื่องมือสู่สาธารณะในที่นี้",
        "th": "MetaphyStudio, MetaphyCE, MetaphyDE và MetaphySE thuộc nhóm công cụ phát triển. MetaphyDungeon được giữ lại như nền tảng trình chỉnh sửa hầm ngục đời cũ trong khi xem xét tên gọi và việc chuyển đổi. Ở đây không công bố phát hành công cụ công khai.",
        "vi": "MetaphyStudio, MetaphyCE, MetaphyDE và MetaphySE thuộc nhóm công cụ phát triển. MetaphyDungeon được giữ lại như nền tảng trình chỉnh sửa hầm ngục đời cũ trong khi xem xét tên gọi và việc chuyển đổi. Ở đây không công bố phát hành công cụ công khai."
    },
    "ASTProject remains a separate UnRenatx Studio software family. Its prototypes and future concepts will receive version entries only when a confirmed milestone is ready to publish.": {
        "id": "ASTProject tetap menjadi keluarga perangkat lunak terpisah milik UnRenatx Studio. Prototipe dan konsep masa depannya baru akan mendapat entri versi ketika milestone yang telah dikonfirmasi siap dipublikasikan.",
        "zh-CN": "ASTProject sigue siendo una familia de software independiente de UnRenatx Studio. Sus prototipos y conceptos futuros solo recibirán entradas de versión cuando haya un hito confirmado listo para publicarse.",
        "es": "ASTProject bleibt eine eigenständige Softwarefamilie von UnRenatx Studio. Für Prototypen und Zukunftskonzepte werden erst dann Versionseinträge erstellt, wenn ein bestätigter Meilenstein zur Veröffentlichung bereit ist.",
        "de": "ASTProject reste une famille logicielle indépendante d’UnRenatx Studio. Ses prototypes et concepts futurs ne recevront des entrées de version que lorsqu’une étape confirmée sera prête à être publiée.",
        "fr": "تظل ASTProject عائلة برمجيات مستقلة تابعة لـ UnRenatx Studio. ولن تحصل نماذجها الأولية ومفاهيمها المستقبلية على إدخالات إصدارات إلا عندما تصبح مرحلة مؤكدة جاهزة للنشر.",
        "ar": "ASTProject continua sendo uma família de software separada da UnRenatx Studio. Seus protótipos e conceitos futuros só receberão entradas de versão quando um marco confirmado estiver pronto para publicação.",
        "pt-BR": "ASTProjectは引き続きUnRenatx Studioの独立したソフトウェアシリーズです。プロトタイプや将来構想のバージョン履歴は、確認済みのマイルストーンが公開可能になった時点でのみ追加します。",
        "ja": "ASTProject остаётся отдельным семейством программ UnRenatx Studio. Записи о версиях прототипов и будущих концепций появятся только тогда, когда подтверждённый этап будет готов к публикации.",
        "ru": "ASTProject ยังคงเป็นกลุ่มซอฟต์แวร์แยกต่างหากของ UnRenatx Studio โดยต้นแบบและแนวคิดในอนาคตจะได้รับรายการเวอร์ชันเมื่อมีหมุดหมายที่ยืนยันแล้วและพร้อมเผยแพร่เท่านั้น",
        "th": "ASTProject vẫn là nhóm phần mềm riêng của UnRenatx Studio. Các bản mẫu và ý tưởng tương lai chỉ được ghi phiên bản khi một cột mốc đã xác nhận sẵn sàng công bố.",
        "vi": "ASTProject vẫn là nhóm phần mềm riêng của UnRenatx Studio. Các bản mẫu và ý tưởng tương lai chỉ được ghi phiên bản khi một cột mốc đã xác nhận sẵn sàng công bố."
    },
    "Version labels and checkpoint states remain conservative. Planned items belong in a roadmap, implemented work must be distinguishable from validated work, and internal tests are never represented as public player ratings.": {
        "id": "Label versi dan status checkpoint tetap digunakan secara hati-hati. Item yang direncanakan ditempatkan dalam roadmap, pekerjaan yang diterapkan harus dapat dibedakan dari pekerjaan yang tervalidasi, dan tes internal tidak pernah disajikan sebagai peringkat pemain publik.",
        "zh-CN": "Las etiquetas de versión y los estados de los checkpoints se mantienen prudentes. Los elementos planificados pertenecen a la hoja de ruta, el trabajo implementado debe distinguirse del validado y las pruebas internas nunca se presentan como valoraciones públicas de jugadores.",
        "es": "Versionsbezeichnungen und Checkpoint-Status bleiben zurückhaltend. Geplante Punkte gehören in eine Roadmap, implementierte Arbeit muss von validierter Arbeit unterscheidbar sein, und interne Tests werden niemals als öffentliche Spielerbewertungen dargestellt.",
        "de": "Les libellés de version et les états des points de contrôle restent prudents. Les éléments prévus appartiennent à une feuille de route, le travail implémenté doit être distingué du travail validé et les tests internes ne sont jamais présentés comme des notes publiques de joueurs.",
        "fr": "تظل تسميات الإصدارات وحالات نقاط التحقق متحفظة. توضع العناصر المخطط لها في خارطة الطريق، ويجب تمييز العمل المنفذ عن العمل الذي تم التحقق منه، ولا تُعرض الاختبارات الداخلية أبداً كتقييمات عامة من اللاعبين.",
        "ar": "Os rótulos de versão e os estados dos checkpoints permanecem conservadores. Itens planejados pertencem ao roteiro, o trabalho implementado deve ser distinguido do trabalho validado e testes internos nunca são apresentados como avaliações públicas de jogadores.",
        "pt-BR": "バージョン表記とチェックポイントの状態は慎重に扱います。計画項目はロードマップに記載し、実装済みの作業と検証済みの作業を区別します。内部テストを一般プレイヤーの評価として扱うことはありません。",
        "ja": "Обозначения версий и статусы контрольных точек остаются сдержанными. Запланированные задачи относятся к дорожной карте, реализованная работа должна отличаться от проверенной, а внутренние тесты никогда не выдаются за публичные оценки игроков.",
        "ru": "ป้ายกำกับเวอร์ชันและสถานะจุดตรวจสอบจะใช้ด้วยความระมัดระวัง รายการที่วางแผนไว้ต้องอยู่ในโรดแมป งานที่นำไปใช้แล้วต้องแยกจากงานที่ผ่านการตรวจสอบ และจะไม่นำผลทดสอบภายในไปแสดงเป็นคะแนนจากผู้เล่นสาธารณะ",
        "th": "Nhãn phiên bản và trạng thái checkpoint được giữ ở mức thận trọng. Hạng mục dự kiến thuộc roadmap, phần đã triển khai phải phân biệt với phần đã xác minh và kiểm thử nội bộ không bao giờ được trình bày như đánh giá công khai của người chơi.",
        "vi": "Nhãn phiên bản và trạng thái checkpoint được giữ ở mức thận trọng. Hạng mục dự kiến thuộc roadmap, phần đã triển khai phải phân biệt với phần đã xác minh và kiểm thử nội bộ không bao giờ được trình bày như đánh giá công khai của người chơi."
    }
}

  const supplementaryLocaleOrder = ["id","zh-CN","es","de","fr","ar","pt-BR","ja","ru","th","vi"];
  const supplementaryPageCopy = {
    "INDEPENDENT STUDIO": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Studio independen","独立工作室","Estudio independiente","Unabhängiges Studio","Studio indépendant","استوديو مستقل","Estúdio independente","独立系スタジオ","Независимая студия","สตูดิโออิสระ","Studio độc lập"][index]])),
    "Explore the work": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Jelajahi karya","探索作品","Explora el trabajo","Arbeiten entdecken","Explorer les projets","استكشف الأعمال","Explore os trabalhos","作品を見る","Изучить работы","สำรวจผลงาน","Khám phá các dự án"][index]])),
    "ONE STUDIO. DISTINCT WORLDS AND TOOLS.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["SATU STUDIO. DUNIA DAN ALAT YANG BERBEDA.","一个工作室。不同的世界与工具。","UN ESTUDIO. MUNDOS Y HERRAMIENTAS DISTINTOS.","EIN STUDIO. UNTERSCHIEDLICHE WELTEN UND WERKZEUGE.","UN STUDIO. DES MONDES ET DES OUTILS DISTINCTS.","استوديو واحد. عوالم وأدوات متمايزة.","UM ESTÚDIO. MUNDOS E FERRAMENTAS DISTINTOS.","ひとつのスタジオ。異なる世界とツール。","ОДНА СТУДИЯ. РАЗНЫЕ МИРЫ И ИНСТРУМЕНТЫ.","หนึ่งสตูดิโอ หลายโลกและเครื่องมือที่แตกต่าง","MỘT STUDIO. NHỮNG THẾ GIỚI VÀ CÔNG CỤ RIÊNG BIỆT."][index]])),
    "Explore Metaphy games": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Jelajahi game Metaphy","探索 Metaphy 游戏","Explora los juegos de Metaphy","Metaphy-Spiele entdecken","Explorer les jeux Metaphy","استكشف ألعاب Metaphy","Explore os jogos Metaphy","Metaphyのゲームを見る","Исследовать игры Metaphy","สำรวจเกม Metaphy","Khám phá trò chơi Metaphy"][index]])),
    "View selected work": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Lihat karya pilihan","查看精选作品","Ver trabajos seleccionados","Ausgewählte Arbeiten ansehen","Voir les projets sélectionnés","عرض الأعمال المختارة","Ver trabalhos selecionados","注目作品を見る","Посмотреть избранные работы","ดูผลงานที่คัดสรร","Xem các dự án tiêu biểu"][index]])),
    "STUDIO OVERVIEW": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["IKHTISAR STUDIO","工作室概览","RESUMEN DEL ESTUDIO","STUDIOÜBERBLICK","APERÇU DU STUDIO","نظرة عامة على الاستوديو","VISÃO GERAL DO ESTÚDIO","スタジオ概要","ОБЗОР СТУДИИ","ภาพรวมสตูดิโอ","TỔNG QUAN STUDIO"][index]])),
    "ORIGINAL GAMES": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["GAME ORISINAL","原创游戏","JUEGOS ORIGINALES","ORIGINALSPIELE","JEUX ORIGINAUX","ألعاب أصلية","JOGOS ORIGINAIS","オリジナルゲーム","ОРИГИНАЛЬНЫЕ ИГРЫ","เกมต้นฉบับ","TRÒ CHƠI NGUYÊN BẢN"][index]])),
    "DEVELOPMENT TOOLS": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["ALAT PENGEMBANGAN","开发工具","HERRAMIENTAS DE DESARROLLO","ENTWICKLUNGSWERKZEUGE","OUTILS DE DÉVELOPPEMENT","أدوات التطوير","FERRAMENTAS DE DESENVOLVIMENTO","開発ツール","ИНСТРУМЕНТЫ РАЗРАБОТКИ","เครื่องมือพัฒนา","CÔNG CỤ PHÁT TRIỂN"][index]])),
    "CREATIVE SOFTWARE": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["PERANGKAT LUNAK KREATIF","创意软件","SOFTWARE CREATIVO","KREATIVE SOFTWARE","LOGICIELS CRÉATIFS","برمجيات إبداعية","SOFTWARE CRIATIVO","クリエイティブソフトウェア","ТВОРЧЕСКОЕ ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ","ซอฟต์แวร์สร้างสรรค์","PHẦN MỀM SÁNG TẠO"][index]])),
    "SYSTEMS DESIGN": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["DESAIN SISTEM","系统设计","DISEÑO DE SISTEMAS","SYSTEMDESIGN","CONCEPTION DE SYSTÈMES","تصميم الأنظمة","DESIGN DE SISTEMAS","システム設計","ПРОЕКТИРОВАНИЕ СИСТЕМ","การออกแบบระบบ","THIẾT KẾ HỆ THỐNG"][index]])),
    "Three games. One universe": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tiga game. Satu semesta","三款游戏。同一个世界。","Tres juegos. Un universo","Drei Spiele. Ein Universum","Trois jeux. Un univers","ثلاث ألعاب. عالم واحد.","Três jogos. Um universo","3つのゲーム。ひとつの世界。","Три игры. Одна вселенная.","สามเกม หนึ่งจักรวาล","Ba trò chơi. Một vũ trụ."][index]])),
    "All games": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Semua game","全部游戏","Todos los juegos","Alle Spiele","Tous les jeux","جميع الألعاب","Todos os jogos","すべてのゲーム","Все игры","เกมทั้งหมด","Tất cả trò chơi"][index]])),
    "Details pending": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Detail menyusul","详情待补充","Detalles pendientes","Details ausstehend","Détails à venir","التفاصيل قيد الإعداد","Detalhes pendentes","詳細は後日公開","Подробности уточняются","รายละเอียดรอการยืนยัน","Thông tin chi tiết đang chờ cập nhật"][index]])),
    "TYPE": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["JENIS","类型","TIPO","TYP","TYPE","النوع","TIPO","種類","ТИП","ประเภท","LOẠI"][index]])),
    "Original game": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Game orisinal","原创游戏","Juego original","Originalspiel","Jeu original","لعبة أصلية","Jogo original","オリジナルゲーム","Оригинальная игра","เกมต้นฉบับ","Trò chơi nguyên bản"][index]])),
    "PUBLIC INFO": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["INFO PUBLIK","公开信息","INFORMACIÓN PÚBLICA","ÖFFENTLICHE INFOS","INFORMATIONS PUBLIQUES","معلومات عامة","INFORMAÇÕES PÚBLICAS","公開情報","ПУБЛИЧНАЯ ИНФОРМАЦИЯ","ข้อมูลสาธารณะ","THÔNG TIN CÔNG KHAI"][index]])),
    "PUBLIC SCORE": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["SKOR PUBLIK","公开评分","PUNTUACIÓN PÚBLICA","ÖFFENTLICHE BEWERTUNG","NOTE PUBLIQUE","التقييم العام","NOTA PÚBLICA","公開スコア","ПУБЛИЧНАЯ ОЦЕНКА","คะแนนสาธารณะ","ĐIỂM ĐÁNH GIÁ CÔNG KHAI"][index]])),
    "Not rated": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Belum dinilai","暂无评分","Sin calificación","Nicht bewertet","Non noté","غير مُقيّم","Sem avaliação","未評価","Нет оценки","ยังไม่มีคะแนน","Chưa được đánh giá"][index]])),
    "Game profile": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Profil game","游戏介绍","Perfil del juego","Spielprofil","Profil du jeu","ملف اللعبة","Perfil do jogo","ゲーム紹介","Профиль игры","ข้อมูลเกม","Hồ sơ trò chơi"][index]])),
    "In development": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Dalam pengembangan","开发中","En desarrollo","In Entwicklung","En développement","قيد التطوير","Em desenvolvimento","開発中","В разработке","อยู่ระหว่างการพัฒนา","Đang phát triển"][index]])),
    "Different tools. Different purpose": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Alat berbeda. Tujuan berbeda.","不同的工具。不同的用途。","Herramientas distintas. Propósitos distintos.","Unterschiedliche Werkzeuge. Unterschiedliche Zwecke.","Des outils différents. Des objectifs différents.","أدوات مختلفة. أهداف مختلفة.","Ferramentas diferentes. Propósitos diferentes.","異なるツール。それぞれの目的。","Разные инструменты. Разные задачи.","เครื่องมือต่างกัน จุดประสงค์ต่างกัน","Công cụ khác nhau. Mục đích khác nhau."][index]])),
    "Explore Metaphy DevTools": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Jelajahi Metaphy DevTools","探索 Metaphy 开发工具","Explora Metaphy DevTools","Metaphy DevTools entdecken","Explorer Metaphy DevTools","استكشف أدوات Metaphy","Explore o Metaphy DevTools","Metaphy DevToolsを見る","Изучить Metaphy DevTools","สำรวจ Metaphy DevTools","Khám phá Metaphy DevTools"][index]])),
    "Explore ASTProject": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Jelajahi ASTProject","探索 ASTProject","Explora ASTProject","ASTProject entdecken","Explorer ASTProject","استكشف ASTProject","Explore o ASTProject","ASTProjectを見る","Изучить ASTProject","สำรวจ ASTProject","Khám phá ASTProject"][index]])),
    "Progress is measured.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Kemajuan diukur.","进展有据可查。","El progreso se mide.","Fortschritt wird gemessen.","Les progrès sont mesurés.","يُقاس التقدم.","O progresso é medido.","進捗は測定する。","Прогресс измеряется.","ความคืบหน้าวัดผลได้","Tiến độ được đo lường."][index]])),
    "Not invented.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Bukan dikarang.","而非凭空编造。","No se inventa.","Nicht erfunden.","Rien n’est inventé.","لا شيء مختلق.","Nada é inventado.","作り話ではない。","Ничего не выдумано.","ไม่ใช่สิ่งที่แต่งขึ้น","Không bịa đặt."][index]])),
    "See project status": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Lihat status proyek","查看项目状态","Ver el estado del proyecto","Projektstatus ansehen","Voir l’état du projet","اعرض حالة المشروع","Ver status do projeto","プロジェクト状況を見る","Посмотреть статус проекта","ดูสถานะโครงการ","Xem trạng thái dự án"][index]])),
    "RECORDED CHECKPOINT": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["CHECKPOINT TERCATAT","已记录检查点","PUNTO DE CONTROL REGISTRADO","DOKUMENTIERTER CHECKPOINT","POINT DE CONTRÔLE ENREGISTRÉ","نقطة تحقق مسجلة","CHECKPOINT REGISTRADO","記録済みチェックポイント","ЗАПИСАННАЯ КОНТРОЛЬНАЯ ТОЧКА","จุดตรวจสอบที่บันทึกไว้","MỐC KIỂM TRA ĐÃ GHI NHẬN"][index]])),
    "PASS": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["LULUS","通过","APROBADO","BESTANDEN","RÉUSSI","اجتاز","APROVADO","合格","ПРОЙДЕНО","ผ่าน","ĐẠT"][index]])),
    "INTERNAL QA": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["QA INTERNAL","内部质量保证","QA INTERNA","INTERNE QA","QA INTERNE","ضمان الجودة الداخلي","QA INTERNA","内部QA","ВНУТРЕННЯЯ ПРОВЕРКА","QA ภายใน","QA NỘI BỘ"][index]])),
    "PUBLIC PLAYER / CRITIC SCORE": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["SKOR PEMAIN / KRITIKUS PUBLIK","玩家 / 评论家公开评分","PUNTUACIÓN PÚBLICA DE JUGADORES / CRÍTICA","ÖFFENTLICHE SPIELER- / KRITIKERBEWERTUNG","NOTE PUBLIQUE DES JOUEURS / CRITIQUES","تقييم اللاعبين والنقاد للجمهور","NOTA PÚBLICA DE JOGADORES / CRÍTICA","プレイヤー／批評家の公開評価","ПУБЛИЧНАЯ ОЦЕНКА ИГРОКОВ И КРИТИКОВ","คะแนนจากผู้เล่น / นักวิจารณ์","ĐIỂM CÔNG KHAI TỪ NGƯỜI CHƠI / NHÀ PHÊ BÌNH"][index]])),
    "No public review score has been claimed.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Belum ada klaim skor ulasan publik.","尚未宣称任何公开评测分数。","No se ha atribuido ninguna puntuación de reseñas públicas.","Es wurde keine öffentliche Bewertung beansprucht.","Aucune note d’avis public n’a été revendiquée.","لم يتم الادعاء بوجود تقييم عام.","Nenhuma nota de avaliação pública foi reivindicada.","公開レビュー評価を主張していません。","Публичная оценка рецензентов не заявлялась.","ยังไม่มีการกล่าวอ้างคะแนนรีวิวสาธารณะ","Chưa có điểm đánh giá công khai nào được công bố."][index]])),
    "Explore games": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Jelajahi game","探索游戏","Explorar juegos","Spiele entdecken","Explorer les jeux","استكشف الألعاب","Explorar jogos","ゲームを見る","Изучить игры","สำรวจเกม","Khám phá trò chơi"][index]])),
    "Creator profile": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Profil kreator","创作者主页","Perfil del creador","Creator-Profil","Profil du créateur","ملف المبدع","Perfil do criador","クリエイタープロフィール","Профиль автора","โปรไฟล์ผู้สร้าง","Hồ sơ nhà sáng tạo"][index]])),
    "Designed with intent.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Dirancang dengan tujuan.","有目的地设计。","Diseñado con intención.","Mit Absicht gestaltet.","Conçu avec intention.","مصمم بهدف واضح.","Projetado com propósito.","意図を持って設計する。","Создано с замыслом.","ออกแบบอย่างมีเป้าหมาย","Được thiết kế có chủ đích."][index]])),
    "Built with evidence.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Dibangun dengan bukti.","以证据为基础构建。","Construido con evidencia.","Auf Basis von Belegen entwickelt.","Construit avec des preuves.","مبني على الأدلة.","Construído com evidências.","根拠に基づいて構築する。","Создано на основе доказательств.","สร้างขึ้นจากหลักฐาน","Được xây dựng dựa trên bằng chứng."][index]])),
    "Define": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tentukan","定义","Definir","Definieren","Définir","حدّد","Definir","定義","Определить","กำหนด","Xác định"][index]])),
    "Build": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Bangun","构建","Construir","Erstellen","Construire","ابنِ","Construir","構築","Создать","สร้าง","Xây dựng"][index]])),
    "Verify": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Verifikasi","验证","Verificar","Überprüfen","Vérifier","تحقّق","Verificar","検証","Проверить","ตรวจสอบ","Xác minh"][index]])),
    "Purpose & boundaries": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tujuan & batasan","目的与边界","Propósito y límites","Zweck und Grenzen","Objectif et limites","الهدف والحدود","Propósito e limites","目的と範囲","Цель и границы","จุดประสงค์และขอบเขต","Mục đích và giới hạn"][index]])),
    "Focused implementation": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Implementasi terarah","聚焦实施","Implementación enfocada","Fokussierte Umsetzung","Mise en œuvre ciblée","تنفيذ مركّز","Implementação focada","集中した実装","Целенаправленная реализация","การพัฒนาที่มุ่งเน้น","Triển khai có trọng tâm"][index]])),
    "Evidence before claims": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Bukti sebelum klaim","先有证据，再作声明","Evidencia antes de afirmaciones","Belege vor Behauptungen","Des preuves avant les affirmations","الأدلة قبل الادعاءات","Evidências antes das afirmações","主張する前に証拠を示す","Сначала доказательства, затем заявления","มีหลักฐานก่อนกล่าวอ้าง","Có bằng chứng trước khi đưa ra tuyên bố"][index]])),
    "Follow the work": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Ikuti prosesnya","关注项目进展","Sigue el trabajo","Verfolge die Arbeit","Suivre le travail","تابع العمل","Acompanhe o trabalho","制作の進捗を追う","Следите за работой","ติดตามผลงาน","Theo dõi quá trình thực hiện"][index]])),
    "Explore portfolio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Jelajahi portofolio","浏览作品集","Explorar el portafolio","Portfolio entdecken","Explorer le portfolio","استكشف معرض الأعمال","Explorar o portfólio","ポートフォリオを見る","Посмотреть портфолио","ดูผลงาน","Khám phá hồ sơ năng lực"][index]])),
    "Read version history": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Baca riwayat versi","查看版本历史","Leer el historial de versiones","Versionsverlauf lesen","Lire l’historique des versions","اقرأ سجل الإصدارات","Ler o histórico de versões","バージョン履歴を読む","Читать историю версий","อ่านประวัติเวอร์ชัน","Đọc lịch sử phiên bản"][index]])),
    "Creator links ↗": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tautan kreator ↗","创作者链接 ↗","Enlaces del creador ↗","Creator-Links ↗","Liens du créateur ↗","روابط المبدع ↗","Links do criador ↗","クリエイターリンク ↗","Ссылки автора ↗","ลิงก์ผู้สร้าง ↗","Liên kết nhà sáng tạo ↗"][index]])),
    "Explore tools": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Jelajahi alat","探索工具","Explorar herramientas","Tools entdecken","Explorer les outils","استكشف الأدوات","Explorar ferramentas","ツールを見る","Изучить инструменты","สำรวจเครื่องมือ","Khám phá công cụ"][index]])),
    "Tools support the titles.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Alat mendukung tiap judul game.","工具为各个游戏提供支持。","Las herramientas respaldan los títulos.","Werkzeuge unterstützen die Spiele.","Les outils accompagnent les jeux.","الأدوات تدعم عناوين الألعاب.","As ferramentas dão suporte aos jogos.","ツールが各タイトルを支える。","Инструменты поддерживают игровые проекты.","เครื่องมือช่วยสนับสนุนเกมแต่ละเรื่อง","Công cụ hỗ trợ các tựa game."][index]])),
    "Tools by purpose": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Alat berdasarkan tujuan","按用途分类的工具","Herramientas por propósito","Werkzeuge nach Zweck","Outils par objectif","أدوات حسب الغرض","Ferramentas por finalidade","目的別ツール","Инструменты по назначению","เครื่องมือตามจุดประสงค์","Công cụ theo mục đích"][index]])),
    "View legacy foundation": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Lihat fondasi lama","查看旧版基础系统","Ver la base heredada","Legacy-Grundlage ansehen","Voir la base historique","اعرض الأساس القديم","Ver a base legada","旧基盤を見る","Посмотреть прежнюю основу","ดูรากฐานเดิม","Xem nền tảng kế thừa"][index]])),
    "Subsystems, not separate products.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Subsistem, bukan produk terpisah.","子系统，而非独立产品。","Subsistemas, no productos independientes.","Subsysteme, keine eigenständigen Produkte.","Des sous-systèmes, pas des produits distincts.","أنظمة فرعية وليست منتجات مستقلة.","Subsistemas, não produtos separados.","独立した製品ではなくサブシステム。","Подсистемы, а не отдельные продукты.","ระบบย่อย ไม่ใช่ผลิตภัณฑ์แยกต่างหาก","Hệ thống con, không phải sản phẩm riêng."][index]])),
    "VFX & Animation": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["VFX & Animasi","视觉特效与动画","VFX y animación","VFX und Animation","VFX et animation","المؤثرات البصرية والرسوم المتحركة","VFX e animação","VFXとアニメーション","VFX и анимация","VFX และแอนิเมชัน","VFX và hoạt ảnh"][index]])),
    "Creative software.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Perangkat lunak kreatif.","创意软件。","Software creativo.","Kreative Software.","Logiciels créatifs.","برمجيات إبداعية.","Software criativo.","クリエイティブソフトウェア。","Творческое программное обеспечение.","ซอฟต์แวร์สร้างสรรค์","Phần mềm sáng tạo."][index]])),
    "Independent purpose.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tujuan yang mandiri.","独立的用途。","Propósito independiente.","Eigenständiger Zweck.","Objectif indépendant.","غرض مستقل.","Propósito independente.","独立した目的。","Самостоятельное назначение.","จุดประสงค์ที่เป็นอิสระ","Mục đích độc lập."][index]])),
    "ASTProject catalogue": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Katalog ASTProject","ASTProject 项目目录","Catálogo de ASTProject","ASTProject-Katalog","Catalogue ASTProject","كتالوج ASTProject","Catálogo ASTProject","ASTProjectカタログ","Каталог ASTProject","แค็ตตาล็อก ASTProject","Danh mục ASTProject"][index]])),
    "Three games under one umbrella": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tiga game dalam satu payung","同一项目体系下的三款游戏","Tres juegos bajo un mismo paraguas","Drei Spiele unter einem gemeinsamen Dach","Trois jeux sous une même bannière","ثلاث ألعاب ضمن مظلة واحدة","Três jogos sob o mesmo guarda-chuva","ひとつの枠組みに属する3つのゲーム","Три игры в рамках одного проекта","สามเกมภายใต้กรอบเดียวกัน","Ba trò chơi trong cùng một hệ sinh thái"][index]])),
    "No public game launch announced": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Belum ada peluncuran game publik yang diumumkan","尚未公布公开游戏发行计划","No se ha anunciado ningún lanzamiento público.","Es wurde kein öffentlicher Spielstart angekündigt.","Aucun lancement public de jeu n’a été annoncé.","لم يتم الإعلان عن إطلاق لعبة للجمهور.","Nenhum lançamento público de jogo foi anunciado.","ゲームの一般公開はまだ発表されていません。","Публичный запуск игры не объявлялся.","ยังไม่มีการประกาศเปิดตัวเกมสู่สาธารณะ","Chưa có thông báo phát hành trò chơi công khai."][index]])),
    "Not published": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Belum dipublikasikan","尚未发布","No publicado","Nicht veröffentlicht","Non publié","لم يُنشر","Não publicado","未公開","Не опубликовано","ยังไม่เผยแพร่","Chưa công bố"][index]])),
    "Product states vary; see DevTools notes": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Status produk bervariasi; lihat catatan DevTools","各产品状态不同，请参阅 DevTools 说明","Los estados varían; consulta las notas de DevTools.","Produktstatus unterscheiden sich; siehe DevTools-Hinweise.","Les états des produits varient ; voir les notes DevTools.","تختلف حالات المنتجات؛ راجع ملاحظات DevTools.","Os estados dos produtos variam; consulte as notas do DevTools.","製品ごとに状態が異なります。DevToolsの注記を参照してください。","Статусы продуктов различаются; см. заметки DevTools.","สถานะผลิตภัณฑ์แตกต่างกัน โปรดดูหมายเหตุ DevTools","Trạng thái sản phẩm khác nhau; xem ghi chú DevTools."][index]])),
    "Not announced": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Belum diumumkan","尚未公布","No anunciado","Nicht angekündigt","Non annoncé","لم يُعلن عنه","Não anunciado","未発表","Не объявлено","ยังไม่ประกาศ","Chưa công bố"][index]])),
    "Choose a world.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Pilih sebuah dunia.","选择一个世界。","Elige un mundo.","Wähle eine Welt.","Choisissez un monde.","اختر عالماً.","Escolha um mundo.","世界を選ぼう。","Выберите мир.","เลือกโลกของคุณ","Hãy chọn một thế giới."][index]])),
    "View development tools": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Lihat alat pengembangan","查看开发工具","Ver las herramientas de desarrollo","Entwicklungswerkzeuge ansehen","Voir les outils de développement","اعرض أدوات التطوير","Ver ferramentas de desenvolvimento","開発ツールを見る","Посмотреть инструменты разработки","ดูเครื่องมือพัฒนา","Xem công cụ phát triển"][index]])),
    "Back to MetaphyProject": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Kembali ke MetaphyProject","返回 MetaphyProject","Volver a MetaphyProject","Zurück zu MetaphyProject","Retour à MetaphyProject","العودة إلى MetaphyProject","Voltar ao MetaphyProject","MetaphyProjectに戻る","Вернуться к MetaphyProject","กลับไปที่ MetaphyProject","Quay lại MetaphyProject"][index]])),
    "A story-first direction.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Arah yang mengutamakan cerita.","以故事为核心的方向。","Una propuesta centrada en la historia.","Eine erzählerisch ausgerichtete Ausrichtung.","Une approche centrée sur le récit.","توجّه يضع القصة في المقام الأول.","Uma proposta com foco na narrativa.","ストーリーを重視する方向性。","Направление с акцентом на сюжет.","แนวทางที่เน้นเนื้อเรื่องเป็นหลัก","Định hướng lấy cốt truyện làm trọng tâm."][index]])),
    "Story-first / Turn-based": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Berbasis cerita / Bergiliran","叙事优先 / 回合制","Narrativa / Por turnos","Storyorientiert / Rundenbasiert","Narratif / Au tour par tour","القصة أولاً / تناوب الأدوار","Narrativa / Por turnos","ストーリー重視 / ターン制","Сюжетная / Пошаговая","เน้นเนื้อเรื่อง / ผลัดตา","Cốt truyện / Theo lượt"][index]])),
    "Details after confirmation.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Detail menyusul setelah dikonfirmasi.","详情将在确认后公布。","Detalles después de la confirmación.","Details nach Bestätigung.","Détails après confirmation.","التفاصيل بعد التأكيد.","Detalhes após a confirmação.","確認後に詳細を公開します。","Подробности после подтверждения.","รายละเอียดหลังจากยืนยันแล้ว","Chi tiết sẽ được cập nhật sau khi xác nhận."][index]])),
    "Prototype": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Prototipe","原型","Prototipo","Prototyp","Prototype","نموذج أولي","Protótipo","プロトタイプ","Прототип","ต้นแบบ","Bản mẫu"][index]])),
    "Evidence, not a public rating.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Bukti, bukan penilaian publik.","这是证据，而非公开评分。","Evidencia, no una calificación pública.","Ein Nachweis, keine öffentliche Bewertung.","Une preuve, pas une note publique.","دليل، وليس تقييماً عاماً.","Evidência, não uma avaliação pública.","公開評価ではなく、検証の証拠。","Доказательства, а не публичная оценка.","หลักฐาน ไม่ใช่คะแนนสาธารณะ","Bằng chứng, không phải điểm đánh giá công khai."][index]])),
    "Systems before spectacle.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Sistem sebelum kemegahan visual.","先构建系统，再追求表现。","Sistemas antes que espectáculo.","Systeme vor Effekten.","Les systèmes avant le spectacle.","الأنظمة قبل المظاهر.","Sistemas antes do espetáculo.","見栄えよりもシステムを。","Сначала системы, затем зрелище.","ให้ความสำคัญกับระบบก่อนภาพอลังการ","Ưu tiên hệ thống trước phần trình diễn."][index]])),
    "Dungeon editor foundation": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Fondasi editor dungeon","地牢编辑器基础","Base del editor de mazmorras","Grundlage des Dungeon-Editors","Socle de l’éditeur de donjons","أساس محرر الأبراج المحصنة","Base do editor de masmorras","ダンジョンエディターの基盤","Основа редактора подземелий","รากฐานของตัวแก้ไขดันเจียน","Nền tảng trình chỉnh sửa hầm ngục"][index]])),
    "Under review": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Dalam peninjauan","审核中","En revisión","In Prüfung","En cours d’examen","قيد المراجعة","Em análise","確認中","На рассмотрении","อยู่ระหว่างตรวจสอบ","Đang được xem xét"][index]])),
    "Legacy route preserved.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Rute lama dipertahankan.","保留旧版路径。","Se conserva la ruta heredada.","Die bisherige Route bleibt erhalten.","L’ancienne route est conservée.","تم الحفاظ على المسار القديم.","A rota legada foi preservada.","旧ルートを維持しています。","Старый маршрут сохранён.","คงเส้นทางเดิมไว้","Đường dẫn cũ được giữ lại."][index]])),
    "Back to Metaphy DevTools": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Kembali ke Metaphy DevTools","返回 Metaphy 开发工具","Volver a Metaphy DevTools","Zurück zu Metaphy DevTools","Retour à Metaphy DevTools","العودة إلى أدوات Metaphy","Voltar ao Metaphy DevTools","Metaphy DevToolsに戻る","Вернуться к Metaphy DevTools","กลับไปที่ Metaphy DevTools","Quay lại Metaphy DevTools"][index]])),
    "Metaphy Original Games | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Game Orisinal Metaphy | UnRenatx Studio","Metaphy 原创游戏 | UnRenatx Studio","Juegos originales de Metaphy | UnRenatx Studio","Originalspiele von Metaphy | UnRenatx Studio","Jeux originaux Metaphy | UnRenatx Studio","ألعاب Metaphy الأصلية | UnRenatx Studio","Jogos originais Metaphy | UnRenatx Studio","Metaphyオリジナルゲーム | UnRenatx Studio","Оригинальные игры Metaphy | UnRenatx Studio","เกมต้นฉบับ Metaphy | UnRenatx Studio","Trò chơi nguyên bản Metaphy | UnRenatx Studio"][index]])),
    "Metaphy DevTools | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Metaphy DevTools | UnRenatx Studio","Metaphy 开发工具 | UnRenatx Studio","Metaphy DevTools | UnRenatx Studio","Metaphy DevTools | UnRenatx Studio","Metaphy DevTools | UnRenatx Studio","أدوات Metaphy | UnRenatx Studio","Metaphy DevTools | UnRenatx Studio","Metaphy DevTools | UnRenatx Studio","Инструменты Metaphy | UnRenatx Studio","Metaphy DevTools | UnRenatx Studio","Metaphy DevTools | UnRenatx Studio"][index]])),
    "ASTProject Software | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Perangkat Lunak ASTProject | UnRenatx Studio","ASTProject 软件 | UnRenatx Studio","Software ASTProject | UnRenatx Studio","ASTProject-Software | UnRenatx Studio","Logiciels ASTProject | UnRenatx Studio","برمجيات ASTProject | UnRenatx Studio","Software ASTProject | UnRenatx Studio","ASTProjectソフトウェア | UnRenatx Studio","Программное обеспечение ASTProject | UnRenatx Studio","ซอฟต์แวร์ ASTProject | UnRenatx Studio","Phần mềm ASTProject | UnRenatx Studio"][index]])),
    "Selected Work | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Karya Pilihan | UnRenatx Studio","精选作品 | UnRenatx Studio","Trabajos seleccionados | UnRenatx Studio","Ausgewählte Arbeiten | UnRenatx Studio","Projets sélectionnés | UnRenatx Studio","أعمال مختارة | UnRenatx Studio","Trabalhos selecionados | UnRenatx Studio","注目作品 | UnRenatx Studio","Избранные работы | UnRenatx Studio","ผลงานที่คัดสรร | UnRenatx Studio","Dự án tiêu biểu | UnRenatx Studio"][index]])),
    "Development Status | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Status Pengembangan | UnRenatx Studio","开发状态 | UnRenatx Studio","Estado del desarrollo | UnRenatx Studio","Entwicklungsstatus | UnRenatx Studio","État du développement | UnRenatx Studio","حالة التطوير | UnRenatx Studio","Status de desenvolvimento | UnRenatx Studio","開発状況 | UnRenatx Studio","Статус разработки | UnRenatx Studio","สถานะการพัฒนา | UnRenatx Studio","Trạng thái phát triển | UnRenatx Studio"][index]])),
    "Versions & Changelog | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Versi & Catatan Perubahan | UnRenatx Studio","版本与更新日志 | UnRenatx Studio","Versiones y registro de cambios | UnRenatx Studio","Versionen und Änderungsprotokoll | UnRenatx Studio","Versions et journal des modifications | UnRenatx Studio","الإصدارات وسجل التغييرات | UnRenatx Studio","Versões e registro de alterações | UnRenatx Studio","バージョンと変更履歴 | UnRenatx Studio","Версии и журнал изменений | UnRenatx Studio","เวอร์ชันและบันทึกการเปลี่ยนแปลง | UnRenatx Studio","Phiên bản và nhật ký thay đổi | UnRenatx Studio"][index]])),
    "MetaphyProject | Three Game Titles": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyProject | Tiga Judul Game","MetaphyProject | 三款游戏","MetaphyProject | Tres títulos de juegos","MetaphyProject | Drei Spieletitel","MetaphyProject | Trois titres de jeu","MetaphyProject | ثلاثة عناوين ألعاب","MetaphyProject | Três títulos de jogos","MetaphyProject | 3つのゲームタイトル","MetaphyProject | Три игровые作品","MetaphyProject | สามชื่อเกม","MetaphyProject | Ba tựa game"][index]])),
    "MetaphyRe:Memorized | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio","MetaphyRe:Memorized | UnRenatx Studio"][index]])),
    "MetaphyUnMemorized | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio","MetaphyUnMemorized | UnRenatx Studio"][index]])),
    "MetaphyRPG | UnRenatx Studio": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio","MetaphyRPG | UnRenatx Studio"][index]])),
    "MetaphyDungeon Foundation | Metaphy DevTools": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Fondasi MetaphyDungeon | Metaphy DevTools","MetaphyDungeon 基础 | Metaphy 开发工具","Base de MetaphyDungeon | Metaphy DevTools","MetaphyDungeon-Grundlage | Metaphy DevTools","Fondation MetaphyDungeon | Metaphy DevTools","أساس MetaphyDungeon | أدوات Metaphy","Base do MetaphyDungeon | Metaphy DevTools","MetaphyDungeonの基盤 | Metaphy DevTools","Основа MetaphyDungeon | Инструменты Metaphy","รากฐาน MetaphyDungeon | Metaphy DevTools","Nền tảng MetaphyDungeon | Metaphy DevTools"][index]])),
    "UnRenatx is the independent studio behind Metaphy original games and the separate ASTProject software family. Author credit: MZ.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["UnRenatx adalah studio independen di balik game orisinal Metaphy dan keluarga perangkat lunak ASTProject yang terpisah. Kredit pencipta: MZ.","UnRenatx 是一家独立工作室，负责开发 Metaphy 原创游戏及独立的 ASTProject 软件系列。作者署名：MZ。","UnRenatx es el estudio independiente detrás de los juegos originales de Metaphy y de la familia de software ASTProject, que es independiente. Autor: MZ.","UnRenatx ist das unabhängige Studio hinter den Originalspielen von Metaphy und der eigenständigen Softwarefamilie ASTProject. Autor: MZ.","UnRenatx est le studio indépendant à l’origine des jeux originaux Metaphy et de la famille logicielle distincte ASTProject. Auteur : MZ.","UnRenatx هو الاستوديو المستقل وراء ألعاب Metaphy الأصلية وعائلة برامج ASTProject المنفصلة. اسم المؤلف: MZ.","A UnRenatx é o estúdio independente por trás dos jogos originais Metaphy e da família de software separada ASTProject. Créditos de autoria: MZ.","UnRenatxは、Metaphyのオリジナルゲームと独立したソフトウェアシリーズASTProjectを手がける独立スタジオです。作者：MZ。","UnRenatx — независимая студия, стоящая за оригинальными играми Metaphy и отдельным семейством программ ASTProject. Автор: MZ.","UnRenatx คือสตูดิโออิสระผู้อยู่เบื้องหลังเกมต้นฉบับ Metaphy และกลุ่มซอฟต์แวร์ ASTProject ที่แยกจากกัน เครดิตผู้สร้าง: MZ.","UnRenatx là studio độc lập đứng sau các trò chơi nguyên bản Metaphy và hệ sản phẩm phần mềm ASTProject riêng biệt. Tác giả: MZ."][index]])),
    "Three original games under MetaphyProject: MetaphyRe:Memorized, MetaphyUnMemorized and MetaphyRPG.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tiga game orisinal di bawah MetaphyProject: MetaphyRe:Memorized, MetaphyUnMemorized, dan MetaphyRPG.","MetaphyProject 旗下的三款原创游戏：MetaphyRe:Memorized、MetaphyUnMemorized 和 MetaphyRPG。","Tres juegos originales de MetaphyProject: MetaphyRe:Memorized, MetaphyUnMemorized y MetaphyRPG.","Drei Originalspiele unter MetaphyProject: MetaphyRe:Memorized, MetaphyUnMemorized und MetaphyRPG.","Trois jeux originaux sous MetaphyProject : MetaphyRe:Memorized, MetaphyUnMemorized et MetaphyRPG.","ثلاث ألعاب أصلية ضمن MetaphyProject: MetaphyRe:Memorized وMetaphyUnMemorized وMetaphyRPG.","Três jogos originais sob MetaphyProject: MetaphyRe:Memorized, MetaphyUnMemorized e MetaphyRPG.","MetaphyProjectの3つのオリジナルゲーム：MetaphyRe:Memorized、MetaphyUnMemorized、MetaphyRPG。","Три оригинальные игры в рамках MetaphyProject: MetaphyRe:Memorized, MetaphyUnMemorized и MetaphyRPG.","เกมต้นฉบับสามเกมภายใต้ MetaphyProject ได้แก่ MetaphyRe:Memorized, MetaphyUnMemorized และ MetaphyRPG","Ba trò chơi nguyên bản thuộc MetaphyProject: MetaphyRe:Memorized, MetaphyUnMemorized và MetaphyRPG."][index]])),
    "Metaphy DevTools contains development editors and supporting systems for Metaphy games.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Metaphy DevTools mencakup editor pengembangan dan sistem pendukung untuk game Metaphy.","Metaphy DevTools 包含用于开发 Metaphy 游戏的编辑器和支持系统。","Metaphy DevTools incluye editores de desarrollo y sistemas de apoyo para los juegos de Metaphy.","Metaphy DevTools umfasst Entwicklungseditoren und unterstützende Systeme für Metaphy-Spiele.","Metaphy DevTools comprend des éditeurs de développement et des systèmes de support pour les jeux Metaphy.","تتضمن Metaphy DevTools محررات تطوير وأنظمة مساندة لألعاب Metaphy.","O Metaphy DevTools reúne editores de desenvolvimento e sistemas de apoio para os jogos Metaphy.","Metaphy DevToolsには、Metaphyゲーム向けの開発エディターと支援システムが含まれます。","Metaphy DevTools включает редакторы разработки и вспомогательные системы для игр Metaphy.","Metaphy DevTools ประกอบด้วยตัวแก้ไขสำหรับการพัฒนาและระบบสนับสนุนเกม Metaphy","Metaphy DevTools bao gồm các trình chỉnh sửa phát triển và hệ thống hỗ trợ cho trò chơi Metaphy."][index]])),
    "ASTProject is a separate creative software family under UnRenatx Studio, independent from the Metaphy game brand.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["ASTProject adalah keluarga perangkat lunak kreatif terpisah di bawah UnRenatx Studio, independen dari merek game Metaphy.","ASTProject 是 UnRenatx Studio 旗下独立的创意软件系列，与 Metaphy 游戏品牌分开。","ASTProject es una familia independiente de software creativo de UnRenatx Studio, separada de la marca de juegos Metaphy.","ASTProject ist eine eigenständige Familie kreativer Software von UnRenatx Studio und unabhängig von der Spielemarke Metaphy.","ASTProject est une famille distincte de logiciels créatifs au sein d’UnRenatx Studio, indépendante de la marque de jeux Metaphy.","ASTProject هي عائلة منفصلة من البرمجيات الإبداعية ضمن UnRenatx Studio، ومستقلة عن علامة ألعاب Metaphy.","ASTProject é uma família separada de softwares criativos da UnRenatx Studio, independente da marca de jogos Metaphy.","ASTProjectはUnRenatx Studioの独立したクリエイティブソフトウェアシリーズで、Metaphyゲームブランドとは別です。","ASTProject — отдельное семейство творческих программ UnRenatx Studio, не связанное с игровым брендом Metaphy.","ASTProject เป็นกลุ่มซอฟต์แวร์สร้างสรรค์แยกต่างหากภายใต้ UnRenatx Studio ไม่เกี่ยวกับแบรนด์เกม Metaphy","ASTProject là hệ sản phẩm phần mềm sáng tạo riêng của UnRenatx Studio, độc lập với thương hiệu trò chơi Metaphy."][index]])),
    "Selected work across Metaphy games, game-development tools and ASTProject creative software.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Karya pilihan dari game Metaphy, alat pengembangan game, dan perangkat lunak kreatif ASTProject.","精选作品涵盖 Metaphy 游戏、游戏开发工具和 ASTProject 创意软件。","Trabajos seleccionados de juegos Metaphy, herramientas de desarrollo de juegos y software creativo ASTProject.","Ausgewählte Arbeiten aus Metaphy-Spielen, Spieleentwicklungswerkzeugen und kreativer ASTProject-Software.","Sélection de projets autour des jeux Metaphy, des outils de développement de jeux et des logiciels créatifs ASTProject.","أعمال مختارة من ألعاب Metaphy وأدوات تطوير الألعاب وبرمجيات ASTProject الإبداعية.","Trabalhos selecionados de jogos Metaphy, ferramentas de desenvolvimento de jogos e softwares criativos ASTProject.","Metaphyのゲーム、ゲーム開発ツール、ASTProjectのクリエイティブソフトウェアから選んだ作品を紹介します。","Избранные работы: игры Metaphy, инструменты разработки игр и творческие программы ASTProject.","ผลงานคัดสรรจากเกม Metaphy เครื่องมือพัฒนาเกม และซอฟต์แวร์สร้างสรรค์ ASTProject","Các dự án tiêu biểu về trò chơi Metaphy, công cụ phát triển trò chơi và phần mềm sáng tạo ASTProject."][index]])),
    "Product status and internal QA records for Metaphy games, DevTools and ASTProject software.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Status produk dan catatan QA internal untuk game Metaphy, DevTools, dan perangkat lunak ASTProject.","Metaphy 游戏、DevTools 和 ASTProject 软件的产品状态及内部 QA 记录。","Estados de productos y registros de QA interna de juegos Metaphy, DevTools y software ASTProject.","Produktstatus und interne QA-Aufzeichnungen für Metaphy-Spiele, DevTools und ASTProject-Software.","État des produits et dossiers d’assurance qualité interne pour les jeux Metaphy, DevTools et les logiciels ASTProject.","حالة المنتجات وسجلات ضمان الجودة الداخلية لألعاب Metaphy وأدوات DevTools وبرامج ASTProject.","Status dos produtos e registros de QA interna dos jogos Metaphy, DevTools e softwares ASTProject.","Metaphyのゲーム、DevTools、ASTProjectソフトウェアの製品状況と内部QA記録です。","Статусы продуктов и записи внутреннего контроля качества для игр Metaphy, DevTools и программ ASTProject.","สถานะผลิตภัณฑ์และบันทึก QA ภายในสำหรับเกม Metaphy, DevTools และซอฟต์แวร์ ASTProject","Trạng thái sản phẩm và hồ sơ QA nội bộ của trò chơi Metaphy, DevTools và phần mềm ASTProject."][index]])),
    "Confirmed website, game, development-tool and software milestones from UnRenatx Studio.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Tonggak situs web, game, alat pengembangan, dan perangkat lunak UnRenatx Studio yang telah dikonfirmasi.","UnRenatx Studio 已确认的网站、游戏、开发工具和软件里程碑。","Hitos confirmados del sitio web, los juegos, las herramientas de desarrollo y el software de UnRenatx Studio.","Bestätigte Meilensteine der Website, Spiele, Entwicklungswerkzeuge und Software von UnRenatx Studio.","Jalons confirmés du site web, des jeux, des outils de développement et des logiciels d’UnRenatx Studio.","المحطات المؤكدة للموقع والألعاب وأدوات التطوير والبرمجيات في UnRenatx Studio.","Marcos confirmados do site, dos jogos, das ferramentas de desenvolvimento e dos softwares da UnRenatx Studio.","UnRenatx Studioのウェブサイト、ゲーム、開発ツール、ソフトウェアに関する確認済みの節目です。","Подтверждённые этапы развития сайта, игр, инструментов и программного обеспечения UnRenatx Studio.","หมุดหมายที่ยืนยันแล้วของเว็บไซต์ เกม เครื่องมือพัฒนา และซอฟต์แวร์จาก UnRenatx Studio","Các cột mốc đã xác nhận về website, trò chơi, công cụ phát triển và phần mềm của UnRenatx Studio."][index]])),
    "MetaphyProject is the umbrella for MetaphyRe:Memorized, MetaphyUnMemorized and MetaphyRPG.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyProject adalah payung bagi MetaphyRe:Memorized, MetaphyUnMemorized, dan MetaphyRPG.","MetaphyProject 是 MetaphyRe:Memorized、MetaphyUnMemorized 和 MetaphyRPG 的统合项目。","MetaphyProject reúne MetaphyRe:Memorized, MetaphyUnMemorized y MetaphyRPG bajo un mismo paraguas.","MetaphyProject vereint MetaphyRe:Memorized, MetaphyUnMemorized und MetaphyRPG unter einem Dach.","MetaphyProject regroupe MetaphyRe:Memorized, MetaphyUnMemorized et MetaphyRPG sous une même bannière.","MetaphyProject هي المظلة التي تجمع MetaphyRe:Memorized وMetaphyUnMemorized وMetaphyRPG.","MetaphyProject reúne MetaphyRe:Memorized, MetaphyUnMemorized e MetaphyRPG sob o mesmo guarda-chuva.","MetaphyProjectはMetaphyRe:Memorized、MetaphyUnMemorized、MetaphyRPGをまとめるプロジェクトです。","MetaphyProject объединяет MetaphyRe:Memorized, MetaphyUnMemorized и MetaphyRPG в рамках одного проекта.","MetaphyProject เป็นโครงการที่รวบรวม MetaphyRe:Memorized, MetaphyUnMemorized และ MetaphyRPG ไว้ด้วยกัน","MetaphyProject là hệ thống bao quát MetaphyRe:Memorized, MetaphyUnMemorized và MetaphyRPG."][index]])),
    "MetaphyRe:Memorized is one of the three original games under MetaphyProject.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyRe:Memorized adalah salah satu dari tiga game orisinal di bawah MetaphyProject.","MetaphyRe:Memorized 是 MetaphyProject 旗下三款原创游戏之一。","MetaphyRe:Memorized es uno de los tres juegos originales de MetaphyProject.","MetaphyRe:Memorized ist eines der drei Originalspiele unter MetaphyProject.","MetaphyRe:Memorized est l’un des trois jeux originaux de MetaphyProject.","MetaphyRe:Memorized هي واحدة من ثلاث ألعاب أصلية ضمن MetaphyProject.","MetaphyRe:Memorized é um dos três jogos originais sob MetaphyProject.","MetaphyRe:MemorizedはMetaphyProjectに属する3つのオリジナルゲームのひとつです。","MetaphyRe:Memorized — одна из трёх оригинальных игр MetaphyProject.","MetaphyRe:Memorized เป็นหนึ่งในสามเกมต้นฉบับภายใต้ MetaphyProject","MetaphyRe:Memorized là một trong ba trò chơi nguyên bản thuộc MetaphyProject."][index]])),
    "MetaphyUnMemorized is a story-first, turn-based game under MetaphyProject.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyUnMemorized adalah game berbasis cerita dan sistem giliran di bawah MetaphyProject.","MetaphyUnMemorized 是 MetaphyProject 旗下以故事为核心的回合制游戏。","MetaphyUnMemorized es un juego narrativo por turnos de MetaphyProject.","MetaphyUnMemorized ist ein storyorientiertes, rundenbasiertes Spiel unter MetaphyProject.","MetaphyUnMemorized est un jeu narratif au tour par tour de MetaphyProject.","MetaphyUnMemorized هي لعبة تعتمد على القصة والأدوار ضمن MetaphyProject.","MetaphyUnMemorized é um jogo narrativo por turnos sob MetaphyProject.","MetaphyUnMemorizedはMetaphyProjectに属するストーリー重視のターン制ゲームです。","MetaphyUnMemorized — сюжетная пошаговая игра в рамках MetaphyProject.","MetaphyUnMemorized เป็นเกมเน้นเนื้อเรื่องและการเล่นแบบผลัดตาภายใต้ MetaphyProject","MetaphyUnMemorized là trò chơi theo lượt lấy cốt truyện làm trọng tâm thuộc MetaphyProject."][index]])),
    "MetaphyRPG is a PC-first RPG prototype under the Metaphy game brand.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["MetaphyRPG adalah prototipe RPG yang mengutamakan PC di bawah merek game Metaphy.","MetaphyRPG 是 Metaphy 游戏品牌旗下的一款 PC 优先 RPG 原型。","MetaphyRPG es un prototipo de RPG centrado primero en PC bajo la marca de juegos Metaphy.","MetaphyRPG ist ein PC-orientierter RPG-Prototyp unter der Spielemarke Metaphy.","MetaphyRPG est un prototype de RPG conçu d’abord pour PC sous la marque de jeux Metaphy.","MetaphyRPG هو نموذج أولي للعبة تقمّص أدوار يركز على الحاسوب ضمن علامة Metaphy.","MetaphyRPG é um protótipo de RPG com foco inicial em PC sob a marca de jogos Metaphy.","MetaphyRPGはMetaphyゲームブランドのPC向けRPGプロトタイプです。","MetaphyRPG — прототип RPG в первую очередь для ПК под брендом игр Metaphy.","MetaphyRPG เป็นต้นแบบเกม RPG ที่เน้น PC เป็นหลักภายใต้แบรนด์เกม Metaphy","MetaphyRPG là bản mẫu RPG ưu tiên PC thuộc thương hiệu trò chơi Metaphy."][index]])),
    "Legacy MetaphyDungeon route for the dungeon-editing foundation within Metaphy DevTools. Not a standalone game.": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Rute lama MetaphyDungeon untuk fondasi editor dungeon dalam Metaphy DevTools. Bukan game mandiri.","MetaphyDungeon 旧路径，用于 Metaphy DevTools 中的地牢编辑基础系统。它不是独立游戏。","Ruta heredada de MetaphyDungeon para la base de edición de mazmorras de Metaphy DevTools. No es un juego independiente.","Legacy-Route von MetaphyDungeon für die Dungeon-Editor-Grundlage innerhalb der Metaphy DevTools. Kein eigenständiges Spiel.","Ancienne route MetaphyDungeon pour la base de l’éditeur de donjons de Metaphy DevTools. Il ne s’agit pas d’un jeu indépendant.","مسار MetaphyDungeon القديم لأساس تحرير الأبراج المحصنة ضمن Metaphy DevTools. ليس لعبة مستقلة.","Rota legada do MetaphyDungeon para a base do editor de masmorras no Metaphy DevTools. Não é um jogo independente.","Metaphy DevToolsのダンジョン編集基盤に対応するMetaphyDungeonの旧ルートです。独立したゲームではありません。","Старый маршрут MetaphyDungeon для основы редактора подземелий в Metaphy DevTools. Это не отдельная игра.","เส้นทางเดิมของ MetaphyDungeon สำหรับรากฐานตัวแก้ไขดันเจียนใน Metaphy DevTools ไม่ใช่เกมแยกต่างหาก","Đường dẫn cũ của MetaphyDungeon dành cho nền tảng chỉnh sửa hầm ngục trong Metaphy DevTools. Đây không phải trò chơi độc lập."][index]])),
    "UnRenatx Studio home": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Beranda UnRenatx Studio","UnRenatx Studio 首页","Inicio de UnRenatx Studio","Startseite von UnRenatx Studio","Accueil d’UnRenatx Studio","الصفحة الرئيسية لاستوديو UnRenatx","Início da UnRenatx Studio","UnRenatx Studioホーム","Главная UnRenatx Studio","หน้าแรก UnRenatx Studio","Trang chủ UnRenatx Studio"][index]])),
    "Toggle navigation": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Alihkan navigasi","切换导航","Alternar navegación","Navigation umschalten","Basculer la navigation","تبديل التنقل","Alternar navegação","ナビゲーションを切り替える","Переключить навигацию","สลับเมนูนำทาง","Bật/tắt điều hướng"][index]])),
    "Primary navigation": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Navigasi utama","主导航","Navegación principal","Hauptnavigation","Navigation principale","التنقل الرئيسي","Navegação principal","メインナビゲーション","Основная навигация","เมนูนำทางหลัก","Điều hướng chính"][index]])),
    "Abstract UnRenatx studio identity artwork": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Ilustrasi abstrak identitas studio UnRenatx","UnRenatx 工作室品牌抽象图像","Ilustración abstracta de la identidad del estudio UnRenatx","Abstrakte Darstellung der UnRenatx-Studioidentität","Illustration abstraite de l’identité du studio UnRenatx","عمل فني تجريدي لهوية استوديو UnRenatx","Arte abstrata da identidade do estúdio UnRenatx","UnRenatxスタジオのアイデンティティを表す抽象アート","Абстрактное изображение фирменного стиля UnRenatx Studio","งานศิลป์นามธรรมแสดงอัตลักษณ์สตูดิโอ UnRenatx","Hình minh họa trừu tượng về bản sắc studio UnRenatx"][index]])),
    "Studio focus": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Fokus studio","工作室重点","Enfoque del estudio","Schwerpunkte des Studios","Axes du studio","محاور الاستوديو","Foco do estúdio","スタジオの重点分野","Основные направления студии","จุดเน้นของสตูดิโอ","Trọng tâm của studio"][index]])),
    "View MetaphyRe:Memorized": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Lihat MetaphyRe:Memorized","查看 MetaphyRe:Memorized","Ver MetaphyRe:Memorized","MetaphyRe:Memorized ansehen","Voir MetaphyRe:Memorized","اعرض MetaphyRe:Memorized","Ver MetaphyRe:Memorized","MetaphyRe:Memorizedを見る","Посмотреть MetaphyRe:Memorized","ดู MetaphyRe:Memorized","Xem MetaphyRe:Memorized"][index]])),
    "View MetaphyUnMemorized": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Lihat MetaphyUnMemorized","查看 MetaphyUnMemorized","Ver MetaphyUnMemorized","MetaphyUnMemorized ansehen","Voir MetaphyUnMemorized","اعرض MetaphyUnMemorized","Ver MetaphyUnMemorized","MetaphyUnMemorizedを見る","Посмотреть MetaphyUnMemorized","ดู MetaphyUnMemorized","Xem MetaphyUnMemorized"][index]])),
    "View MetaphyRPG": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Lihat MetaphyRPG","查看 MetaphyRPG","Ver MetaphyRPG","MetaphyRPG ansehen","Voir MetaphyRPG","اعرض MetaphyRPG","Ver MetaphyRPG","MetaphyRPGを見る","Посмотреть MetaphyRPG","ดู MetaphyRPG","Xem MetaphyRPG"][index]])),
    "Abstract orbital artwork representing connected creative systems": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Ilustrasi orbit abstrak yang mewakili sistem kreatif saling terhubung","象征相互连接的创意系统的抽象轨道图","Ilustración orbital abstracta que representa sistemas creativos conectados","Abstrakte Orbitalgrafik für miteinander verbundene kreative Systeme","Illustration orbitale abstraite représentant des systèmes créatifs connectés","عمل فني مداري تجريدي يرمز إلى أنظمة إبداعية مترابطة","Arte orbital abstrata que representa sistemas criativos conectados","つながる創造的システムを表す抽象的な軌道アート","Абстрактное орбитальное изображение взаимосвязанных творческих систем","งานศิลป์วงโคจรนามธรรมที่สื่อถึงระบบสร้างสรรค์ที่เชื่อมโยงกัน","Hình minh họa quỹ đạo trừu tượng thể hiện các hệ thống sáng tạo liên kết"][index]])),
    "Areas of focus": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Bidang fokus","重点领域","Áreas de enfoque","Schwerpunkte","Domaines d’intérêt","مجالات التركيز","Áreas de foco","重点分野","Области внимания","ด้านที่มุ่งเน้น","Các lĩnh vực trọng tâm"][index]])),
    "Scrollable game title dashboard": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Dasbor judul game yang dapat digulir","可水平滚动的游戏标题面板","Panel de títulos de juegos desplazable","Horizontal scrollbares Spieletitel-Dashboard","Tableau des titres de jeux défilant horizontalement","لوحة عناوين الألعاب القابلة للتمرير","Painel de títulos de jogos roláveis","横スクロール可能なゲーム一覧","Прокручиваемая таблица игровых проектов","แดชบอร์ดรายชื่อเกมที่เลื่อนได้","Bảng danh sách trò chơi có thể cuộn"][index]])),
    "Scrollable product families": Object.fromEntries(supplementaryLocaleOrder.map((locale, index) => [locale, ["Keluarga produk yang dapat digulir","可水平滚动的产品系列","Familias de productos desplazables","Horizontal scrollbare Produktfamilien","Familles de produits défilant horizontalement","عائلات المنتجات القابلة للتمرير","Famílias de produtos roláveis","横スクロール可能な製品一覧","Прокручиваемые семейства продуктов","กลุ่มผลิตภัณฑ์ที่เลื่อนได้","Các nhóm sản phẩm có thể cuộn"][index]]))
  };
  Object.entries(supplementaryPageCopy).forEach(([key, translations]) => {
    if (!pageCopy[key]) pageCopy[key] = translations;
  });
;

  function detectLocale() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];
    for (const candidate of candidates) {
      const primary = String(candidate).toLowerCase().split('-')[0];
      if (primary === 'zh') return 'zh-CN';
      if (primary === 'pt') return 'pt-BR';
      const match = LOCALES.find(locale => locale.toLowerCase() === primary);
      if (match) return match;
    }
    return 'en';
  }

  function readPreferences() {
    const defaults = { theme: 'system', locale: detectLocale(), renderMode: 'standard' };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        theme: ['system', 'light', 'dark'].includes(saved.theme) ? saved.theme : defaults.theme,
        locale: LOCALES.includes(saved.locale) ? saved.locale : defaults.locale,
        renderMode: ['standard', 'medium', 'high', 'low-remix'].includes(saved.renderMode)
          ? saved.renderMode
          : defaults.renderMode
      };
    } catch (error) {
      storageAvailable = false;
      return defaults;
    }
  }

  let storageAvailable = true;
  let preferences = readPreferences();
  let dialog;
  let preferenceButton;
  const systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function persistPreferences() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
    }
  }

  function effectiveTheme() {
    if (preferences.theme === 'system') return systemDark && systemDark.matches ? 'dark' : 'light';
    return preferences.theme;
  }

  function applyTheme() {
    const root = document.documentElement;
    root.dataset.theme = effectiveTheme();
    root.dataset.themePreference = preferences.theme;
    root.dataset.renderMode = preferences.renderMode;
  }

  function translated(key) {
    const dictionary = messages[preferences.locale] || messages.en;
    return dictionary[key] || (pageCopy[key] && pageCopy[key][preferences.locale]) || messages.en[key] || key;
  }

  function applyLanguage() {
    const root = document.documentElement;
    root.lang = preferences.locale;
    root.dir = preferences.locale === 'ar' ? 'rtl' : 'ltr';
    root.dataset.locale = preferences.locale;

    const localizedTitle = pageCopy[originalDocumentTitle] && pageCopy[originalDocumentTitle][preferences.locale];
    document.title = localizedTitle || originalDocumentTitle;

    capturedAttributeValues.forEach(entry => {
      if (!entry.node.isConnected) return;
      const localized = (pageCopy[entry.original] && pageCopy[entry.original][preferences.locale]) || entry.original;
      entry.node.setAttribute(entry.attribute, localized);
    });

    document.querySelectorAll('[data-i18n]').forEach(node => {
      node.textContent = translated(node.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(node => {
      node.setAttribute('aria-label', translated(node.dataset.i18nAria));
    });

    capturedTextNodes.forEach(entry => {
      if (!entry.node.isConnected) return;
      const raw = entry.original;
      const source = raw.trim();
      const localized = (pageCopy[source] && pageCopy[source][preferences.locale]) || source;
      if (localized === source) {
        entry.node.nodeValue = raw;
      } else {
        const leading = (raw.match(/^\s*/) || [''])[0];
        const trailing = (raw.match(/\s*$/) || [''])[0];
        entry.node.nodeValue = leading + localized + trailing;
      }
    });
  }

  function updateSelectionUI() {
    if (!dialog) return;
    dialog.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === preferences.theme));
    });
    dialog.querySelectorAll('[data-render-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.renderChoice === preferences.renderMode));
    });
    const languageSelect = dialog.querySelector('#experience-language');
    if (languageSelect) languageSelect.value = preferences.locale;
    const status = dialog.querySelector('#experience-save-status');
    if (status) status.textContent = storageAvailable ? translated('saved') : translated('storageLimited');
  }

  function announceChange() {
    persistPreferences();
    applyTheme();
    applyLanguage();
    updateSelectionUI();
    document.dispatchEvent(new CustomEvent('unrenatx:preferenceschange', {
      detail: Object.freeze({ ...preferences, effectiveTheme: effectiveTheme() })
    }));
  }

  function buildDialog() {
    preferenceButton = document.createElement('button');
    preferenceButton.type = 'button';
    preferenceButton.className = 'experience-open';
    preferenceButton.dataset.i18n = 'settingsButton';
    preferenceButton.setAttribute('aria-haspopup', 'dialog');
    preferenceButton.setAttribute('aria-controls', 'experience-preferences');
    preferenceButton.textContent = translated('settingsButton');

    const header = document.querySelector('.site-header');
    if (header) {
      const cta = header.querySelector('.header-cta');
      if (cta) header.insertBefore(preferenceButton, cta);
      else header.appendChild(preferenceButton);
    }

    dialog = document.createElement('dialog');
    dialog.id = 'experience-preferences';
    dialog.className = 'experience-dialog';
    dialog.setAttribute('aria-labelledby', 'experience-preferences-title');
    dialog.innerHTML = [
      '<div class="experience-dialog-inner">',
        '<div class="experience-dialog-head">',
          '<div><p class="eyebrow" data-i18n="siteExperience">SITE / EXPERIENCE</p>',
          '<h2 id="experience-preferences-title" data-i18n="preferences">Preferences</h2></div>',
          '<button class="experience-close" type="button" data-i18n-aria="close" aria-label="Close preferences"><span aria-hidden="true">×</span></button>',
        '</div>',
        '<section class="experience-section" aria-labelledby="experience-appearance-title">',
          '<div class="experience-section-copy"><h3 id="experience-appearance-title" data-i18n="appearance">Appearance</h3><p data-i18n="appearanceHint">Choose how the website should look.</p></div>',
          '<div class="experience-choice-row" role="group" aria-labelledby="experience-appearance-title">',
            '<button type="button" data-theme-choice="system" aria-pressed="true" data-i18n="themeSystem">System</button>',
            '<button type="button" data-theme-choice="light" aria-pressed="false" data-i18n="themeLight">Light</button>',
            '<button type="button" data-theme-choice="dark" aria-pressed="false" data-i18n="themeDark">Dark</button>',
          '</div>',
        '</section>',
        '<section class="experience-section experience-language-section" aria-labelledby="experience-language-title">',
          '<div class="experience-section-copy"><h3 id="experience-language-title" data-i18n="language">Language</h3><p data-i18n="languageHint">Choose the language used by the website.</p></div>',
          '<select id="experience-language" name="language" aria-labelledby="experience-language-title"></select>',
        '</section>',
        '<section class="experience-section experience-render-section" aria-labelledby="experience-render-title">',
          '<div class="experience-section-copy"><h3 id="experience-render-title" data-i18n="rendering">Rendering mode</h3><p data-i18n="renderingHint">Choose a visual mode preference for future runtime features.</p></div>',
          '<div class="experience-render-grid" role="group" aria-labelledby="experience-render-title">',
            '<button type="button" class="experience-render-card" data-render-choice="standard" aria-pressed="true"><span class="experience-render-name" data-i18n="standard">Standard</span><span class="experience-render-desc" data-i18n="standardDesc">Balanced baseline with broad compatibility.</span></button>',
            '<button type="button" class="experience-render-card" data-render-choice="medium" aria-pressed="false"><span class="experience-render-name" data-i18n="medium">Medium</span><span class="experience-render-desc" data-i18n="mediumDesc">Moderate visual detail and effects.</span></button>',
            '<button type="button" class="experience-render-card" data-render-choice="high" aria-pressed="false"><span class="experience-render-name" data-i18n="high">High</span><span class="experience-render-desc" data-i18n="highDesc">High-detail target.</span></button>',
            '<button type="button" class="experience-render-card" data-render-choice="low-remix" aria-pressed="false"><span class="experience-render-name" data-i18n="lowRemix">Low-Remix</span><span class="experience-render-desc" data-i18n="lowRemixDesc">Lightweight target with reduced effects and visual load.</span></button>',
          '</div>',
        '</section>',
        '<div class="experience-dialog-foot">',
          '<p id="experience-save-status" class="experience-save-status" role="status" aria-live="polite"></p>',
          '<p data-i18n="browserOnly">Preferences stay on this device and are not sent to a server.</p>',
          '<p class="experience-runtime-note" data-i18n="runtimeNote">Rendering mode is saved as a preference only.</p>',
          '<p class="experience-copy-note" data-i18n="detailCopyNote">Detailed project copy may remain in English.</p>',
        '</div>',
      '</div>'
    ].join('');

    const select = dialog.querySelector('#experience-language');
    localeNames.forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      select.appendChild(option);
    });

    document.body.appendChild(dialog);
    document.querySelectorAll('[data-i18n]').forEach(node => {
      if (node.dataset.i18n === 'settingsButton') node.textContent = translated('settingsButton');
    });

    preferenceButton.addEventListener('click', () => {
      updateSelectionUI();
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });

    dialog.querySelector('.experience-close').addEventListener('click', () => {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    });

    dialog.addEventListener('click', event => {
      if (event.target === dialog && typeof dialog.close === 'function') dialog.close();
    });

    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const focusable = Array.from(dialog.querySelectorAll(
        'button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )).filter(node => node.getClientRects().length > 0 && node.getAttribute('aria-hidden') !== 'true');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || active === dialog)) {
        event.preventDefault();
        first.focus();
      }
    }, true);

    dialog.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.addEventListener('click', () => {
        preferences.theme = button.dataset.themeChoice;
        announceChange();
      });
    });

    dialog.querySelectorAll('[data-render-choice]').forEach(button => {
      button.addEventListener('click', () => {
        preferences.renderMode = button.dataset.renderChoice;
        announceChange();
      });
    });

    select.addEventListener('change', () => {
      if (LOCALES.includes(select.value)) {
        preferences.locale = select.value;
        announceChange();
      }
    });

    applyLanguage();
    updateSelectionUI();
  }

  const capturedTextNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,noscript,svg,code,pre,textarea')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) {
    capturedTextNodes.push({ node: walker.currentNode, original: walker.currentNode.nodeValue });
  }

  const capturedAttributeValues = [];
  buildDialog();
  const captureAttribute = (node, attribute) => {
    if (attribute === 'aria-label' && node.hasAttribute('data-i18n-aria')) return;
    const original = node.getAttribute(attribute);
    if (original) capturedAttributeValues.push({ node, attribute, original });
  };
  document.querySelectorAll('[aria-label], [alt], [title], [placeholder]').forEach(node => {
    ['aria-label', 'alt', 'title', 'placeholder'].forEach(attribute => captureAttribute(node, attribute));
  });
  document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach(node => {
    captureAttribute(node, 'content');
  });
  applyTheme();
  applyLanguage();

  if (systemDark) {
    const onSystemThemeChange = () => {
      if (preferences.theme === 'system') applyTheme();
    };
    if (typeof systemDark.addEventListener === 'function') systemDark.addEventListener('change', onSystemThemeChange);
    else if (typeof systemDark.addListener === 'function') systemDark.addListener(onSystemThemeChange);
  }

  window.UnRenatxExperience = Object.freeze({
    getPreferences() {
      return Object.freeze({ ...preferences, effectiveTheme: effectiveTheme() });
    }
  });
})();