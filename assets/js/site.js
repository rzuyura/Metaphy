(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('[data-year]').forEach(node => {
    node.textContent = String(new Date().getFullYear());
  });

  const STORAGE_KEY = 'unrenatx.experience-preferences.v1';
  const LOCALES = ['en', 'zh-CN', 'es', 'hi', 'fr', 'ar', 'pt-BR', 'ja', 'id'];
  const localeNames = [
    ['en', 'English'],
    ['zh-CN', '简体中文'],
    ['es', 'Español'],
    ['hi', 'हिन्दी'],
    ['fr', 'Français'],
    ['ar', 'العربية'],
    ['pt-BR', 'Português (Brasil)'],
    ['ja', '日本語'],
    ['id', 'Bahasa Indonesia']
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
      renderingHint: 'Choose a visual mode preference for future runtime features.',
      standard: 'Standard',
      standardDesc: 'Balanced baseline with broad compatibility.',
      medium: 'Medium',
      mediumDesc: 'Moderate visual detail and effects.',
      high: 'High',
      highDesc: 'High-detail target. WebGPU with WebGL2 fallback is planned for the runtime phase.',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'Lightweight target with reduced effects and visual load.',
      saved: 'Preferences are active in this browser.',
      storageLimited: 'Browser storage is unavailable. Preferences will last for this session only.',
      browserOnly: 'Preferences stay on this device and are not sent to a server.',
      runtimeNote: 'Rendering mode is saved as a preference only. Engine activation is not part of this phase.',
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
      renderingHint: 'Pilih preferensi mode visual untuk fitur runtime mendatang.',
      standard: 'Standar',
      standardDesc: 'Tampilan seimbang dengan kompatibilitas luas.',
      medium: 'Menengah',
      mediumDesc: 'Detail visual dan efek tingkat sedang.',
      high: 'Tinggi',
      highDesc: 'Target detail tinggi. WebGPU dengan fallback WebGL2 direncanakan pada fase runtime.',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'Target ringan dengan efek dan beban visual yang dikurangi.',
      saved: 'Preferensi aktif di browser ini.',
      storageLimited: 'Penyimpanan browser tidak tersedia. Preferensi hanya berlaku selama sesi ini.',
      browserOnly: 'Preferensi tersimpan di perangkat ini dan tidak dikirim ke server.',
      runtimeNote: 'Mode rendering hanya disimpan sebagai preferensi. Aktivasi engine belum termasuk fase ini.',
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
      renderingHint: '为未来的运行时功能选择视觉模式偏好。',
      standard: '标准',
      standardDesc: '均衡的基础显示，兼容性广泛。',
      medium: '中等',
      mediumDesc: '适中的视觉细节与效果。',
      high: '高',
      highDesc: '高细节目标。运行时阶段计划采用 WebGPU，并以 WebGL2 作为回退方案。',
      lowRemix: 'Low-Remix',
      lowRemixDesc: '轻量化目标，减少特效与视觉负载。',
      saved: '偏好设置已在此浏览器中启用。',
      storageLimited: '浏览器存储不可用，偏好设置仅在本次会话中有效。',
      browserOnly: '偏好设置仅保存在此设备上，不会发送到服务器。',
      runtimeNote: '渲染模式目前仅作为偏好设置保存。本阶段尚未启用图形引擎。',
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
      renderingHint: 'Elige una preferencia visual para futuras funciones de ejecución.',
      standard: 'Estándar',
      standardDesc: 'Base equilibrada y ampliamente compatible.',
      medium: 'Medio',
      mediumDesc: 'Nivel moderado de detalle visual y efectos.',
      high: 'Alto',
      highDesc: 'Objetivo de alto detalle. WebGPU con alternativa WebGL2 está previsto para la fase de runtime.',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'Objetivo ligero con menos efectos y carga visual.',
      saved: 'Preferencias activas en este navegador.',
      storageLimited: 'El almacenamiento del navegador no está disponible. Las preferencias solo durarán esta sesión.',
      browserOnly: 'Las preferencias permanecen en este dispositivo y no se envían a un servidor.',
      runtimeNote: 'El modo de renderizado solo se guarda como preferencia. La activación del motor no forma parte de esta fase.',
      detailCopyNote: 'Algunos textos detallados del proyecto aún no están en el catálogo de traducción y permanecen en inglés.',
      settingsButton: 'Preferencias'
    },
    hi: {
      preferences: 'प्राथमिकताएँ',
      siteExperience: 'वेबसाइट / अनुभव',
      close: 'प्राथमिकताएँ बंद करें',
      appearance: 'रूप',
      appearanceHint: 'वेबसाइट का रूप चुनें।',
      themeSystem: 'सिस्टम',
      themeLight: 'हल्का',
      themeDark: 'गहरा',
      language: 'भाषा',
      languageHint: 'वेबसाइट की भाषा चुनें।',
      rendering: 'रेंडरिंग मोड',
      renderingHint: 'आने वाली रनटाइम सुविधाओं के लिए दृश्य मोड की प्राथमिकता चुनें।',
      standard: 'मानक',
      standardDesc: 'व्यापक अनुकूलता वाला संतुलित आधार।',
      medium: 'मध्यम',
      mediumDesc: 'मध्यम स्तर का दृश्य विवरण और प्रभाव।',
      high: 'उच्च',
      highDesc: 'उच्च विवरण का लक्ष्य। रनटाइम चरण में WebGL2 फ़ॉलबैक के साथ WebGPU की योजना है।',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'कम प्रभावों और दृश्य भार वाला हल्का विकल्प।',
      saved: 'इस ब्राउज़र में प्राथमिकताएँ सक्रिय हैं।',
      storageLimited: 'ब्राउज़र स्टोरेज उपलब्ध नहीं है। प्राथमिकताएँ केवल इस सत्र तक रहेंगी।',
      browserOnly: 'प्राथमिकताएँ इसी डिवाइस पर रहती हैं और सर्वर पर नहीं भेजी जातीं।',
      runtimeNote: 'रेंडरिंग मोड अभी केवल प्राथमिकता के रूप में सहेजा जाता है। इस चरण में ग्राफ़िक्स इंजन सक्रिय नहीं होता।',
      detailCopyNote: 'वर्तमान अनुवाद सूची में शामिल न किए गए कुछ विस्तृत प्रोजेक्ट विवरण अंग्रेज़ी में ही रहेंगे।',
      settingsButton: 'प्राथमिकताएँ'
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
      renderingHint: 'Choisissez une préférence visuelle pour les futures fonctions d’exécution.',
      standard: 'Standard',
      standardDesc: 'Base équilibrée et largement compatible.',
      medium: 'Moyen',
      mediumDesc: 'Niveau modéré de détails visuels et d’effets.',
      high: 'Élevé',
      highDesc: 'Objectif haute fidélité. WebGPU avec repli WebGL2 est prévu pour la phase runtime.',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'Option légère avec moins d’effets et de charge visuelle.',
      saved: 'Les préférences sont actives dans ce navigateur.',
      storageLimited: 'Le stockage du navigateur est indisponible. Les préférences ne dureront que pendant cette session.',
      browserOnly: 'Les préférences restent sur cet appareil et ne sont pas envoyées à un serveur.',
      runtimeNote: 'Le mode de rendu est uniquement enregistré comme préférence. L’activation du moteur ne fait pas partie de cette phase.',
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
      renderingHint: 'اختر تفضيلًا بصريًا لميزات التشغيل المستقبلية.',
      standard: 'قياسي',
      standardDesc: 'إعداد متوازن مع توافق واسع.',
      medium: 'متوسط',
      mediumDesc: 'تفاصيل وتأثيرات بصرية بمستوى متوسط.',
      high: 'مرتفع',
      highDesc: 'هدف عالي التفاصيل. من المخطط استخدام WebGPU مع بديل WebGL2 في مرحلة التشغيل.',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'هدف خفيف مع تقليل التأثيرات والحمل البصري.',
      saved: 'التفضيلات نشطة في هذا المتصفح.',
      storageLimited: 'تخزين المتصفح غير متاح. ستظل التفضيلات صالحة لهذه الجلسة فقط.',
      browserOnly: 'تبقى التفضيلات على هذا الجهاز ولا تُرسل إلى أي خادم.',
      runtimeNote: 'يُحفظ وضع العرض كتفضيل فقط. تفعيل محرك الرسوميات ليس ضمن هذه المرحلة.',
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
      renderingHint: 'Escolha uma preferência visual para os futuros recursos de execução.',
      standard: 'Padrão',
      standardDesc: 'Base equilibrada e amplamente compatível.',
      medium: 'Médio',
      mediumDesc: 'Nível moderado de detalhes visuais e efeitos.',
      high: 'Alto',
      highDesc: 'Objetivo de alta fidelidade. WebGPU com alternativa WebGL2 está planejado para a fase de runtime.',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'Opção leve com menos efeitos e carga visual.',
      saved: 'As preferências estão ativas neste navegador.',
      storageLimited: 'O armazenamento do navegador está indisponível. As preferências durarão apenas nesta sessão.',
      browserOnly: 'As preferências ficam neste dispositivo e não são enviadas a um servidor.',
      runtimeNote: 'O modo de renderização é salvo apenas como preferência. A ativação da engine não faz parte desta fase.',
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
      renderingHint: '今後のランタイム機能に向けた表示モードを選択します。',
      standard: '標準',
      standardDesc: '幅広い互換性を備えたバランスのよい基本設定。',
      medium: '中',
      mediumDesc: '視覚的な詳細とエフェクトを適度に設定します。',
      high: '高',
      highDesc: '高精細を目指す設定。ランタイム段階でWebGPUとWebGL2フォールバックを予定しています。',
      lowRemix: 'Low-Remix',
      lowRemixDesc: 'エフェクトと視覚負荷を抑えた軽量設定。',
      saved: 'このブラウザーで設定が有効です。',
      storageLimited: 'ブラウザーの保存領域を利用できません。設定はこのセッション中のみ有効です。',
      browserOnly: '設定はこの端末に保存され、サーバーには送信されません。',
      runtimeNote: 'レンダリングモードは設定値として保存されるだけです。この段階では描画エンジンは有効化されません。',
      detailCopyNote: '翻訳カタログにまだ含まれていない詳細なプロジェクト文章は英語のまま表示されます。',
      settingsButton: '設定'
    }
  };

  const pageCopy = {
    'Skip to content': { id: 'Lewati ke konten', 'zh-CN': '跳转到内容', es: 'Saltar al contenido', hi: 'मुख्य सामग्री पर जाएँ', fr: 'Aller au contenu', ar: 'انتقل إلى المحتوى', 'pt-BR': 'Pular para o conteúdo', ja: 'コンテンツへスキップ' },
    'Studio': { id: 'Studio', 'zh-CN': '工作室', es: 'Estudio', hi: 'स्टूडियो', fr: 'Studio', ar: 'الاستوديو', 'pt-BR': 'Estúdio', ja: 'スタジオ' },
    'Games': { id: 'Game', 'zh-CN': '游戏', es: 'Juegos', hi: 'गेम', fr: 'Jeux', ar: 'الألعاب', 'pt-BR': 'Jogos', ja: 'ゲーム' },
    'Portfolio': { id: 'Portofolio', 'zh-CN': '作品集', es: 'Portafolio', hi: 'पोर्टफोलियो', fr: 'Portfolio', ar: 'الأعمال', 'pt-BR': 'Portfólio', ja: 'ポートフォリオ' },
    'Status': { id: 'Status', 'zh-CN': '状态', es: 'Estado', hi: 'स्थिति', fr: 'État', ar: 'الحالة', 'pt-BR': 'Status', ja: 'ステータス' },
    'Versions': { id: 'Versi', 'zh-CN': '版本', es: 'Versiones', hi: 'संस्करण', fr: 'Versions', ar: 'الإصدارات', 'pt-BR': 'Versões', ja: 'バージョン' },
    'Explore the work ↗': { id: 'Jelajahi karya ↗', 'zh-CN': '探索作品 ↗', es: 'Explorar el trabajo ↗', hi: 'काम देखें ↗', fr: 'Explorer les projets ↗', ar: 'استكشف الأعمال ↗', 'pt-BR': 'Explore os trabalhos ↗', ja: '作品を見る ↗' },
    'Explore tools ↗': { id: 'Jelajahi alat ↗', 'zh-CN': '探索工具 ↗', es: 'Explorar herramientas ↗', hi: 'टूल देखें ↗', fr: 'Explorer les outils ↗', ar: 'استكشف الأدوات ↗', 'pt-BR': 'Explorar ferramentas ↗', ja: 'ツールを見る ↗' },
    'Explore Metaphy games ↗': { id: 'Jelajahi game Metaphy ↗', 'zh-CN': '探索 Metaphy 游戏 ↗', es: 'Explorar juegos de Metaphy ↗', hi: 'Metaphy गेम देखें ↗', fr: 'Explorer les jeux Metaphy ↗', ar: 'استكشف ألعاب Metaphy ↗', 'pt-BR': 'Explorar jogos Metaphy ↗', ja: 'Metaphyのゲームを見る ↗' },
    'View selected work →': { id: 'Lihat karya pilihan →', 'zh-CN': '查看精选作品 →', es: 'Ver trabajos seleccionados →', hi: 'चुने हुए काम देखें →', fr: 'Voir les projets sélectionnés →', ar: 'عرض الأعمال المختارة →', 'pt-BR': 'Ver trabalhos selecionados →', ja: '注目作品を見る →' },
    'All games ↗': { id: 'Semua game ↗', 'zh-CN': '全部游戏 ↗', es: 'Todos los juegos ↗', hi: 'सभी गेम ↗', fr: 'Tous les jeux ↗', ar: 'جميع الألعاب ↗', 'pt-BR': 'Todos os jogos ↗', ja: 'すべてのゲーム ↗' },
    'Game profile ↗': { id: 'Profil game ↗', 'zh-CN': '游戏介绍 ↗', es: 'Perfil del juego ↗', hi: 'गेम प्रोफ़ाइल ↗', fr: 'Fiche du jeu ↗', ar: 'ملف اللعبة ↗', 'pt-BR': 'Perfil do jogo ↗', ja: 'ゲーム紹介 ↗' },
    'See project status ↗': { id: 'Lihat status proyek ↗', 'zh-CN': '查看项目状态 ↗', es: 'Ver el estado del proyecto ↗', hi: 'प्रोजेक्ट स्थिति देखें ↗', fr: 'Voir l’état du projet ↗', ar: 'اعرض حالة المشروع ↗', 'pt-BR': 'Ver status do projeto ↗', ja: 'プロジェクト状況を見る ↗' },
    'DevTools': { id: 'DevTools', 'zh-CN': '开发工具', es: 'DevTools', hi: 'डेवटूल्स', fr: 'DevTools', ar: 'أدوات التطوير', 'pt-BR': 'DevTools', ja: '開発ツール' },
    'Build worlds.': {
      id: 'Bangun dunia.', 'zh-CN': '构建世界。', es: 'Construye mundos.', hi: 'दुनियाएँ बनाइए।',
      fr: 'Construire des mondes.', ar: 'ابنِ عوالم.', 'pt-BR': 'Construa mundos.', ja: '世界を創る。'
    },
    'Shape systems.': {
      id: 'Rancang sistem.', 'zh-CN': '塑造系统。', es: 'Da forma a los sistemas.', hi: 'प्रणालियों को आकार दें।',
      fr: 'Façonner des systèmes.', ar: 'صمّم الأنظمة.', 'pt-BR': 'Dê forma aos sistemas.', ja: 'システムを形にする。'
    },
    'One studio.': {
      id: 'Satu studio.', 'zh-CN': '一个工作室。', es: 'Un estudio.', hi: 'एक स्टूडियो।',
      fr: 'Un studio.', ar: 'استوديو واحد.', 'pt-BR': 'Um estúdio.', ja: 'ひとつのスタジオ。'
    },
    'Three product worlds.': {
      id: 'Tiga dunia produk.', 'zh-CN': '三个产品世界。', es: 'Tres mundos de productos.', hi: 'उत्पादों की तीन दुनिया।',
      fr: 'Trois univers de produits.', ar: 'ثلاثة عوالم من المنتجات.', 'pt-BR': 'Três universos de produtos.', ja: '3つのプロダクトの世界。'
    },
    'Three worlds.': {
      id: 'Tiga dunia.', 'zh-CN': '三个世界。', es: 'Tres mundos.', hi: 'तीन दुनिया।',
      fr: 'Trois mondes.', ar: 'ثلاثة عوالم.', 'pt-BR': 'Três mundos.', ja: '3つの世界。'
    },
    'One creative umbrella.': {
      id: 'Satu payung kreatif.', 'zh-CN': '一个创意体系。', es: 'Un mismo paraguas creativo.', hi: 'एक साझा रचनात्मक छतरी।',
      fr: 'Un même ensemble créatif.', ar: 'مظلة إبداعية واحدة.', 'pt-BR': 'Um só guarda-chuva criativo.', ja: 'ひとつのクリエイティブな傘。'
    },
    'Original games': {
      id: 'Game orisinal', 'zh-CN': '原创游戏', es: 'Juegos originales', hi: 'मौलिक गेम',
      fr: 'Jeux originaux', ar: 'ألعاب أصلية', 'pt-BR': 'Jogos originais', ja: 'オリジナルゲーム'
    },
    'Build the worlds behind the games.': {
      id: 'Bangun dunia di balik game.', 'zh-CN': '构建游戏背后的世界。', es: 'Construye los mundos que dan vida a los juegos.', hi: 'गेम के पीछे की दुनिया बनाएँ।',
      fr: 'Construire les mondes qui donnent vie aux jeux.', ar: 'ابنِ العوالم التي تقف خلف الألعاب.', 'pt-BR': 'Construa os mundos por trás dos jogos.', ja: 'ゲームを支える世界を創る。'
    },
    'Creative software. Independent purpose.': {
      id: 'Perangkat lunak kreatif. Tujuan mandiri.', 'zh-CN': '创意软件，各有独立目标。', es: 'Software creativo. Propósito independiente.', hi: 'रचनात्मक सॉफ़्टवेयर। स्वतंत्र उद्देश्य।',
      fr: 'Logiciels créatifs. Objectif indépendant.', ar: 'برمجيات إبداعية. هدف مستقل.', 'pt-BR': 'Software criativo. Propósito independente.', ja: '創造的なソフトウェア。それぞれの目的。'
    },
    'Worlds worth getting lost in.': {
      id: 'Dunia untuk dijelajahi.', 'zh-CN': '值得沉浸其中的世界。', es: 'Mundos en los que vale la pena perderse.', hi: 'ऐसी दुनिया जिनमें खो जाना अच्छा लगे।',
      fr: 'Des mondes où se perdre avec plaisir.', ar: 'عوالم تستحق أن تتوه فيها.', 'pt-BR': 'Mundos que merecem ser explorados.', ja: '夢中になれる世界。'
    },
    'A clear view of the work.': {
      id: 'Gambaran karya yang jelas.', 'zh-CN': '清晰呈现创作进展。', es: 'Una visión clara del trabajo.', hi: 'काम की स्पष्ट झलक।',
      fr: 'Une vision claire du travail.', ar: 'صورة واضحة عن العمل.', 'pt-BR': 'Uma visão clara do trabalho.', ja: '取り組みを明確に。'
    },
    'Built in iterations.': {
      id: 'Dibangun bertahap.', 'zh-CN': '迭代构建。', es: 'Construido por iteraciones.', hi: 'चरणबद्ध तरीके से निर्मित।',
      fr: 'Construit par itérations.', ar: 'يُبنى على مراحل متتابعة.', 'pt-BR': 'Construído em iterações.', ja: '反復を重ねて構築。'
    },
    'Different work. Clear identities.': {
      id: 'Karya berbeda. Identitas jelas.', 'zh-CN': '不同的作品，清晰的身份。', es: 'Trabajos distintos. Identidades claras.', hi: 'अलग काम। स्पष्ट पहचान।',
      fr: 'Des projets distincts. Des identités claires.', ar: 'أعمال مختلفة وهويات واضحة.', 'pt-BR': 'Trabalhos distintos. Identidades claras.', ja: '異なる仕事。それぞれの明確な個性。'
    },
    'One craft. Many disciplines.': {
      id: 'Satu keahlian. Banyak disiplin.', 'zh-CN': '一门技艺，多种领域。', es: 'Un oficio. Muchas disciplinas.', hi: 'एक कौशल। अनेक विधाएँ।',
      fr: 'Un savoir-faire. Plusieurs disciplines.', ar: 'حرفة واحدة ومجالات متعددة.', 'pt-BR': 'Um ofício. Muitas disciplinas.', ja: 'ひとつの技。広がる専門領域。'
    },
    'Three identities. Clear boundaries.': {
      id: 'Tiga identitas. Batas yang jelas.', 'zh-CN': '三种身份，边界清晰。', es: 'Tres identidades. Límites claros.', hi: 'तीन पहचान। स्पष्ट सीमाएँ।',
      fr: 'Trois identités. Des frontières claires.', ar: 'ثلاث هويات وحدود واضحة.', 'pt-BR': 'Três identidades. Limites claros.', ja: '3つのアイデンティティ。明確な境界。'
    },
    'Follow the work as it takes shape.': {
      id: 'Ikuti proses saat karya berkembang.', 'zh-CN': '关注作品逐步成形的过程。', es: 'Sigue el proceso mientras el trabajo toma forma.', hi: 'काम को आकार लेते हुए देखें।',
      fr: 'Suivez le travail au fil de sa création.', ar: 'تابع العمل وهو يتشكل.', 'pt-BR': 'Acompanhe o trabalho enquanto ganha forma.', ja: '形になっていく制作の歩みを追う。'
    }
  };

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
    return dictionary[key] || messages.en[key] || key;
  }

  function applyLanguage() {
    const root = document.documentElement;
    root.lang = preferences.locale;
    root.dir = preferences.locale === 'ar' ? 'rtl' : 'ltr';
    root.dataset.locale = preferences.locale;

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

  buildDialog();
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