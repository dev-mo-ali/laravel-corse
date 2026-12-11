// Laravel Mind Map & Atlas: data and behaviour shared by lessons/en and lessons/ar.
// Structure follows the Laravel 13.x documentation sidebar (https://laravel.com/php/docs).
(() => {
  const map = document.getElementById('map');
  if (!map) return;

  const ar = document.documentElement.lang === 'ar';
  const rtl = document.documentElement.dir === 'rtl';
  const L = (en, arabic) => (ar ? arabic : en);
  const DOCS = 'https://laravel.com/php/docs/13.x/';

  // Page: [title, slug, English summary, Arabic summary, topics, full title when the short one is ambiguous].
  // Titles and topics stay in English because that is how they appear in the documentation.
  const SECTIONS = [
    { id: 'prologue', en: 'Prologue', ar: 'تمهيد', blurb: ['What changed, how to upgrade and how to contribute.', 'ما الذي تغيّر، وكيف تُرقّي مشروعك، وكيف تساهم.'], pages: [
      ['Release Notes', 'releases', 'The versioning scheme, the support policy and what is new in Laravel 13.', 'نظام ترقيم الإصدارات وسياسة الدعم والجديد في Laravel 13.', ['Versioning', 'Support policy', 'New features']],
      ['Upgrade Guide', 'upgrade', 'The changes to make when moving an application from Laravel 12 to 13.', 'التغييرات المطلوبة لنقل تطبيقك من Laravel 12 إلى 13.', ['Breaking changes', 'Impact levels', 'Dependencies']],
      ['Contribution Guide', 'contributions', 'How to report bugs, propose features and send pull requests to the framework.', 'كيف تبلّغ عن الأخطاء وتقترح الميزات وترسل pull requests إلى الإطار.', ['Bug reports', 'Pull requests', 'Coding style', 'Security reports']],
    ] },
    { id: 'getting-started', en: 'Getting Started', ar: 'البداية', blurb: ['Install Laravel, configure it and learn the project layout.', 'ثبّت Laravel واضبط إعداداته وتعرّف على بنية المشروع.'], pages: [
      ['Installation', 'installation', 'Create a new application, set up PHP and a database, and choose a local environment.', 'أنشئ تطبيقًا جديدًا وجهّز PHP وقاعدة البيانات واختر بيئة التطوير المحلية.', ['Laravel installer', 'Herd', 'Sail', 'First configuration']],
      ['Configuration', 'configuration', 'Environment files, the config directory, debug mode and maintenance mode.', 'ملفات البيئة ومجلد config ووضع التصحيح ووضع الصيانة.', ['.env', 'config()', 'Config caching', 'Maintenance mode']],
      ['Agentic Development', 'ai', 'Why Laravel’s conventions suit AI coding agents, and how Laravel Boost equips them.', 'لماذا تناسب أعراف Laravel وكلاء البرمجة بالذكاء الاصطناعي، وكيف يجهّزهم Laravel Boost.', ['AI coding agents', 'Laravel Boost', 'MCP tools', 'Guidelines']],
      ['Directory Structure', 'structure', 'What each top-level folder and each folder inside app/ is for.', 'وظيفة كل مجلد رئيسي وكل مجلد داخل app/ في المشروع.', ['app/', 'bootstrap/', 'routes/', 'storage/']],
      ['Frontend', 'frontend', 'The ways to build an interface: Blade with Livewire, or Inertia with React or Vue.', 'طرق بناء الواجهة: Blade مع Livewire، أو Inertia مع React أو Vue.', ['Blade', 'Livewire', 'Inertia', 'Vite']],
      ['Starter Kits', 'starter-kits', 'Ready-made applications with login, registration and a dashboard already built.', 'تطبيقات جاهزة فيها تسجيل الدخول وإنشاء الحساب ولوحة تحكم.', ['React', 'Vue', 'Livewire', 'Authentication screens']],
      ['Deployment', 'deployment', 'Server requirements, web server setup and the optimisations to run in production.', 'متطلبات الخادم وإعداد خادم الويب والتحسينات اللازمة لبيئة الإنتاج.', ['Nginx', 'optimize', 'Debug mode', 'Health route']],
    ] },
    { id: 'architecture', en: 'Architecture Concepts', ar: 'مفاهيم البنية', blurb: ['How the framework boots and wires its parts together.', 'كيف يُقلع الإطار ويربط أجزاءه ببعضها.'], pages: [
      ['Request Lifecycle', 'lifecycle', 'The path of a request from public/index.php through providers and routing to a response.', 'رحلة الطلب من public/index.php عبر مزوّدي الخدمات والتوجيه حتى الاستجابة.', ['index.php', 'HTTP kernel', 'Service providers', 'Router']],
      ['Service Container', 'container', 'The tool that builds classes and injects the dependencies they ask for.', 'الأداة التي تبني الأصناف وتحقن فيها ما تطلبه من اعتماديات.', ['Binding', 'Singletons', 'Contextual binding', 'Auto-resolution']],
      ['Service Providers', 'providers', 'Where the application and every package registers bindings and boots services.', 'المكان الذي يسجّل فيه التطبيق وكل حزمة ارتباطاتها وتُقلع فيه خدماتها.', ['register()', 'boot()', 'Deferred providers']],
      ['Facades', 'facades', 'Static-looking shortcuts to services in the container, and when to prefer injection.', 'اختصارات تبدو ساكنة (static) لخدمات في الحاوية، ومتى يكون الحقن أفضل منها.', ['Facades vs. injection', 'Real-time facades', 'Class reference']],
    ] },
    { id: 'basics', en: 'The Basics', ar: 'الأساسيات', blurb: ['Everything a request touches: routes, controllers, views and validation.', 'كل ما يمرّ به الطلب: المسارات والمتحكمات والعروض والتحقق.'], pages: [
      ['Routing', 'routing', 'Map URLs to closures and controllers, with parameters, names, groups and model binding.', 'اربط العناوين بالدوال والمتحكمات، مع المعاملات والأسماء والمجموعات وربط النماذج.', ['Route parameters', 'Named routes', 'Route groups', 'Model binding', 'Rate limiting']],
      ['Middleware', 'middleware', 'Filters that inspect a request before or after it reaches your code.', 'مرشّحات تفحص الطلب قبل وصوله إلى كودك أو بعده.', ['Global middleware', 'Groups', 'Aliases', 'Parameters', 'Terminable']],
      ['CSRF Protection', 'csrf', 'How Laravel blocks cross-site request forgery with a per-session token.', 'كيف يمنع Laravel تزوير الطلبات عبر المواقع برمز خاص بكل جلسة.', ['@csrf', 'X-CSRF-TOKEN', 'Excluding URIs']],
      ['Controllers', 'controllers', 'Group request handling into classes: resource, single-action and injected controllers.', 'اجمع معالجة الطلبات في أصناف: متحكمات الموارد والمتحكمات ذات الإجراء الواحد وحقن الاعتماديات.', ['Resource controllers', 'Single action', 'Controller middleware', 'Dependency injection']],
      ['Requests', 'requests', 'Read input, files, headers and cookies from the current HTTP request.', 'اقرأ المدخلات والملفات والترويسات وملفات تعريف الارتباط من طلب HTTP الحالي.', ['Input', 'Files', 'Old input', 'Trusted proxies']],
      ['Responses', 'responses', 'Return strings, JSON, redirects, downloads and streamed responses.', 'أعد نصوصًا أو JSON أو إعادة توجيه أو تنزيلات أو استجابات متدفقة.', ['Redirects', 'JSON', 'Downloads', 'Streaming', 'Macros']],
      ['Views', 'views', 'Render HTML templates and pass data to them.', 'اعرض قوالب HTML ومرّر إليها البيانات.', ['View data', 'View composers', 'Nested views', 'View caching']],
      ['Blade Templates', 'blade', 'Laravel’s template language: directives, components, layouts and forms.', 'لغة القوالب في Laravel: التوجيهات والمكوّنات والتخطيطات والنماذج.', ['Directives', 'Components', 'Slots', 'Layouts', 'Stacks']],
      ['Asset Bundling', 'vite', 'Bundle CSS and JavaScript with Vite and load the built files from Blade.', 'حزّم ملفات CSS و JavaScript بأداة Vite وحمّل الناتج من Blade.', ['@vite', 'Hot reload', 'Aliases', 'SSR', 'Prefetching']],
      ['URL Generation', 'urls', 'Build URLs to routes, controller actions and signed links.', 'أنشئ روابط إلى المسارات وإجراءات المتحكمات والروابط الموقّعة.', ['url()', 'route()', 'Signed URLs', 'Default values']],
      ['Session', 'session', 'Keep data between requests in files, cookies, the database or Redis.', 'احفظ البيانات بين الطلبات في الملفات أو ملفات تعريف الارتباط أو قاعدة البيانات أو Redis.', ['Drivers', 'Flash data', 'Session blocking', 'Custom drivers']],
      ['Validation', 'validation', 'Check incoming data against rules and show the errors.', 'افحص البيانات الواردة وفق قواعد التحقق واعرض الأخطاء.', ['Form requests', 'Available rules', 'Error messages', 'Custom rules', 'Conditional rules']],
      ['Error Handling', 'errors', 'Report and render exceptions, and customise the error pages.', 'سجّل الاستثناءات واعرضها، وخصّص صفحات الخطأ.', ['Reporting', 'Rendering', 'Custom exceptions', 'HTTP error pages']],
      ['Logging', 'logging', 'Write log messages to files, the system log, Slack and other channels.', 'اكتب رسائل السجل إلى الملفات أو سجل النظام أو Slack أو قنوات أخرى.', ['Channels', 'Stacks', 'Log levels', 'Context', 'Pail']],
    ] },
    { id: 'digging-deeper', en: 'Digging Deeper', ar: 'التعمّق', blurb: ['The services you add as an application grows.', 'الخدمات التي تضيفها كلما كبر التطبيق.'], pages: [
      ['Artisan Console', 'artisan', 'Run and write command-line commands for your application.', 'شغّل أوامر سطر الأوامر الخاصة بتطبيقك واكتب أوامرك.', ['Writing commands', 'Arguments and options', 'Prompting', 'Tinker']],
      ['Broadcasting', 'broadcasting', 'Push server events to the browser over WebSockets.', 'ادفع أحداث الخادم إلى المتصفح عبر WebSockets.', ['Channels', 'Channel authorization', 'Echo', 'Presence channels']],
      ['Cache', 'cache', 'Store expensive results in Redis, the database, files or memory.', 'خزّن النتائج المكلفة مؤقتًا في Redis أو قاعدة البيانات أو الملفات أو الذاكرة.', ['Stores', 'remember()', 'Atomic locks', 'Cache tags']],
      ['Collections', 'collections', 'A fluent wrapper around arrays with more than a hundred chainable methods.', 'غلاف سلس للمصفوفات فيه أكثر من مئة دالة قابلة للتسلسل.', ['map / filter / reduce', 'Lazy collections', 'Higher-order messages', 'Macros']],
      ['Concurrency', 'concurrency', 'Run several independent closures at the same time.', 'شغّل عدة دوال مستقلة في الوقت نفسه.', ['Concurrency::run', 'Deferred tasks', 'Drivers']],
      ['Context', 'context', 'Carry shared information across requests, jobs and commands, and into every log line.', 'انقل معلومات مشتركة بين الطلبات والمهام والأوامر، وأضفها إلى كل سطر في السجل.', ['Adding context', 'Hidden context', 'Stacks', 'Dehydrating']],
      ['Contracts', 'contracts', 'The interfaces that define Laravel’s core services.', 'الواجهات (interfaces) التي تعرّف خدمات Laravel الأساسية.', ['Contracts vs. facades', 'Type-hinting', 'Contract reference']],
      ['Events', 'events', 'Announce that something happened and react to it in listeners.', 'أعلن أن شيئًا حدث وتفاعل معه في المستمعين.', ['Listeners', 'Queued listeners', 'Subscribers', 'Event discovery']],
      ['File Storage', 'filesystem', 'One API for local disks, Amazon S3 and other file systems.', 'واجهة واحدة للأقراص المحلية و Amazon S3 وأنظمة الملفات الأخرى.', ['Disks', 'Uploads', 'Temporary URLs', 'Visibility']],
      ['Helpers', 'helpers', 'Global functions for arrays, numbers, paths, URLs and more.', 'دوال عامة للمصفوفات والأرقام والمسارات والروابط وغيرها.', ['Arr', 'Number', 'Paths', 'Benchmark', 'Pipeline', 'Sleep']],
      ['HTTP Client', 'http-client', 'Make outgoing HTTP requests with a small, testable API.', 'أرسل طلبات HTTP إلى خدمات خارجية بواجهة صغيرة سهلة الاختبار.', ['Requests', 'Retries', 'Concurrent requests', 'Macros', 'Faking']],
      ['Images', 'images', 'Resize, crop, encode and store images with a fluent API built on Intervention Image.', 'غيّر حجم الصور واقتصّها ورمّزها وخزّنها بواجهة سلسة مبنية على Intervention Image.', ['Reading', 'Manipulating', 'Encoding', 'Storing', 'GD / Imagick'], 'Image Manipulation'],
      ['Localization', 'localization', 'Translate the interface with language files, placeholders and plural forms.', 'ترجم الواجهة بملفات اللغة والمتغيرات وصيغ الجمع.', ['Translation strings', 'Placeholders', 'Pluralization', 'Locale']],
      ['Mail', 'mail', 'Build and send email with mailables, Markdown templates and queues.', 'أنشئ البريد وأرسله باستخدام mailables وقوالب Markdown والطوابير.', ['Mailables', 'Markdown mail', 'Attachments', 'Queued mail', 'Drivers']],
      ['Notifications', 'notifications', 'Send short messages by mail, SMS, Slack, the database or broadcast.', 'أرسل إشعارات قصيرة بالبريد أو SMS أو Slack أو قاعدة البيانات أو البث.', ['Channels', 'Database notifications', 'Queued', 'On-demand']],
      ['Package Development', 'packages', 'Build reusable packages with their own routes, views, config and migrations.', 'ابنِ حزمًا قابلة لإعادة الاستخدام لها مساراتها وعروضها وإعداداتها وترحيلاتها.', ['Discovery', 'Publishing', 'Resources', 'Commands']],
      ['Processes', 'processes', 'Start and manage external operating-system processes.', 'شغّل عمليات نظام التشغيل الخارجية وتحكّم فيها.', ['Invoking', 'Asynchronous', 'Pools', 'Faking']],
      ['Queues', 'queues', 'Move slow work to background jobs that workers handle.', 'انقل العمل البطيء إلى طوابير من المهام الخلفية ينفّذها العمّال (workers).', ['Jobs', 'Dispatching', 'Workers', 'Batches', 'Failed jobs', 'Job middleware']],
      ['Rate Limiting', 'rate-limiting', 'Limit how often an action may run within a time window.', 'حدّد عدد مرات تنفيذ إجراء معيّن خلال فترة زمنية.', ['RateLimiter', 'Attempts', 'Cache-backed']],
      ['Search', 'search', 'Laravel’s search options: full-text, semantic and vector search, reranking and Scout.', 'خيارات البحث في Laravel: البحث النصي الكامل والبحث الدلالي والمتجهي وإعادة الترتيب و Scout.', ['Full-text search', 'Vector search', 'Reranking', 'Scout', 'Combining techniques']],
      ['Strings', 'strings', 'Helpers for working with text, including the fluent Str class.', 'دوال للتعامل مع النصوص، ومنها الصنف السلس Str.', ['Str methods', 'Fluent strings', 'Markdown', 'Plurals']],
      ['Task Scheduling', 'scheduling', 'Define recurring tasks in code and run them all from a single cron entry.', 'عرّف المهام المتكررة في الكود وشغّلها كلها بسطر cron واحد.', ['Frequencies', 'Overlap prevention', 'One server', 'Sub-minute tasks', 'Hooks']],
    ] },
    { id: 'security', en: 'Security', ar: 'الأمان', blurb: ['Who the user is and what they may do.', 'من هو المستخدم وما المسموح له.'], pages: [
      ['Authentication', 'authentication', 'Identify users with guards and providers, log them in and protect routes.', 'تعرّف على المستخدمين عبر guards و providers، وسجّل دخولهم واحمِ المسارات.', ['Guards', 'Providers', 'Login', 'Protecting routes', 'Password confirmation']],
      ['Authorization', 'authorization', 'Decide what a logged-in user may do, with gates and policies.', 'حدّد صلاحيات المستخدم المسجّل وما يحق له فعله باستخدام gates و policies.', ['Gates', 'Policies', 'can middleware', '@can']],
      ['Email Verification', 'verification', 'Ask users to confirm their email address before they use protected pages.', 'اطلب من المستخدمين تأكيد بريدهم الإلكتروني قبل دخول الصفحات المحمية.', ['MustVerifyEmail', 'Verification routes', 'verified middleware']],
      ['Encryption', 'encryption', 'Encrypt and decrypt values with the application key.', 'شفّر القيم وفكّ تشفيرها بمفتاح التطبيق.', ['APP_KEY', 'Crypt', 'Key rotation']],
      ['Hashing', 'hashing', 'Store passwords safely with Bcrypt or Argon2.', 'خزّن كلمات المرور بأمان باستخدام Bcrypt أو Argon2.', ['Hash::make', 'Hash::check', 'Rehashing', 'Work factor']],
      ['Password Reset', 'passwords', 'Let users request a reset link and choose a new password.', 'اسمح للمستخدمين بطلب رابط إعادة التعيين واختيار كلمة مرور جديدة.', ['Reset link', 'Tokens', 'Password broker', 'Customization'], 'Resetting Passwords'],
    ] },
    { id: 'database', en: 'Database', ar: 'قاعدة البيانات', blurb: ['Connections, queries, schema and data stores.', 'الاتصالات والاستعلامات وبنية الجداول ومخازن البيانات.'], pages: [
      ['Getting Started', 'database', 'Configure connections, run raw SQL and wrap work in transactions.', 'اضبط الاتصالات ونفّذ استعلامات SQL مباشرة وضع العمل داخل معاملات (transactions).', ['Connections', 'Raw queries', 'Transactions', 'Read / write hosts'], 'Database: Getting Started'],
      ['Query Builder', 'queries', 'Build SQL queries with a fluent, injection-safe PHP API.', 'ابنِ استعلامات SQL بواجهة PHP سلسة ومحمية من الحقن.', ['Selects', 'Joins', 'Where clauses', 'Aggregates', 'Locking', 'Chunking']],
      ['Pagination', 'pagination', 'Split query results into pages and render the links.', 'قسّم نتائج الاستعلام إلى صفحات واعرض روابط التنقل.', ['paginate()', 'Simple pagination', 'Cursor pagination', 'Custom views']],
      ['Migrations', 'migrations', 'Keep the schema in version control: tables, columns, indexes and foreign keys.', 'احفظ بنية قاعدة البيانات في نظام إدارة النسخ: الجداول والأعمدة والفهارس والمفاتيح الأجنبية.', ['Tables', 'Columns', 'Indexes', 'Foreign keys', 'Squashing']],
      ['Seeding', 'seeding', 'Fill the database with starting data or test data.', 'املأ قاعدة البيانات ببيانات أولية أو بيانات اختبار.', ['Seeder classes', 'Model factories', 'db:seed']],
      ['Redis', 'redis', 'Talk to Redis directly: commands, pipelines, transactions and pub/sub.', 'تعامل مع Redis مباشرة: الأوامر و pipelines والمعاملات و pub/sub.', ['PhpRedis / Predis', 'Commands', 'Pipelines', 'Pub/Sub']],
      ['MongoDB', 'mongodb', 'Use MongoDB with Eloquent through the official integration package.', 'استخدم MongoDB مع Eloquent عبر حزمة التكامل الرسمية.', ['Installation', 'Configuration', 'Eloquent models']],
    ] },
    { id: 'eloquent', en: 'Eloquent ORM', ar: 'Eloquent ORM', blurb: ['Work with database tables as PHP models.', 'تعامل مع جداول قاعدة البيانات كنماذج PHP.'], pages: [
      ['Getting Started', 'eloquent', 'Define models and use them to query, insert, update and delete rows.', 'عرّف النماذج واستخدمها للاستعلام عن الصفوف وإضافتها وتعديلها وحذفها.', ['Models', 'Conventions', 'Mass assignment', 'Soft deletes', 'Scopes', 'Events'], 'Eloquent: Getting Started'],
      ['Relationships', 'eloquent-relationships', 'Connect models: one-to-one, one-to-many, many-to-many and polymorphic.', 'اربط النماذج: واحد لواحد، وواحد لمتعدد، ومتعدد لمتعدد، والعلاقات متعددة الأشكال.', ['hasMany / belongsTo', 'Many-to-many', 'Polymorphic', 'Eager loading', 'Pivot data'], 'Eloquent: Relationships'],
      ['Collections', 'eloquent-collections', 'The collection class that Eloquent queries return, and its extra methods.', 'صنف المجموعات الذي تعيده استعلامات Eloquent ودواله الإضافية.', ['Model-aware methods', 'Custom collections'], 'Eloquent: Collections'],
      ['Mutators / Casts', 'eloquent-mutators', 'Transform attribute values as you read and write them.', 'حوّل قيم الخصائص عند قراءتها وكتابتها.', ['Accessors', 'Mutators', 'Attribute casting', 'Custom casts', 'Enum casts'], 'Eloquent: Mutators & Casting'],
      ['API Resources', 'eloquent-resources', 'Turn models into the JSON that your API returns.', 'حوّل النماذج إلى JSON الذي تعيده واجهتك البرمجية (API).', ['Resource classes', 'Resource collections', 'Conditional attributes', 'Pagination data'], 'Eloquent: API Resources'],
      ['Serialization', 'eloquent-serialization', 'Convert models and their relations to arrays and JSON.', 'حوّل النماذج وعلاقاتها إلى مصفوفات و JSON.', ['toArray / toJson', 'Hidden attributes', 'Appended values', 'Date format'], 'Eloquent: Serialization'],
      ['Factories', 'eloquent-factories', 'Generate fake model data for tests and seeding.', 'ولّد بيانات وهمية للنماذج من أجل الاختبارات والبذر (seeding).', ['Definitions', 'States', 'Sequences', 'Factory relationships'], 'Eloquent: Factories'],
    ] },
    { id: 'ai', en: 'AI', ar: 'الذكاء الاصطناعي', blurb: ['First-party packages for agents, chat bots and AI tooling.', 'حزم رسمية للوكلاء وروبوتات المحادثة وأدوات الذكاء الاصطناعي.'], pages: [
      ['Getting Started', 'ai-getting-started', 'An overview of Laravel’s first-party AI packages and where to begin.', 'نظرة عامة على حزم الذكاء الاصطناعي الرسمية في Laravel ومن أين تبدأ.', ['Adding AI to an existing app', 'Building a new agent'], 'AI: Getting Started'],
      ['AI SDK', 'ai-sdk', 'One API for OpenAI, Anthropic, Gemini and other providers: agents, images, audio and embeddings.', 'واجهة واحدة لمزوّدين مثل OpenAI و Anthropic و Gemini: وكلاء وصور وصوت و embeddings.', ['Agents', 'Tools', 'Structured output', 'Embeddings', 'Vector stores', 'Failover'], 'Laravel AI SDK'],
      ['Converse', 'converse', 'Build chat bots for Slack, Telegram, GitHub, Microsoft Teams and your own web pages.', 'ابنِ روبوتات محادثة تعمل في Slack و Telegram و GitHub و Microsoft Teams وصفحات موقعك.', ['Platforms', 'Bots', 'Handlers', 'Threads', 'Cards', 'Web chat'], 'Laravel Converse'],
      ['MCP', 'mcp', 'Let AI clients work with your application through the Model Context Protocol.', 'اسمح لعملاء الذكاء الاصطناعي بالتعامل مع تطبيقك عبر Model Context Protocol.', ['Servers', 'Tools', 'Prompts', 'Resources', 'Authentication'], 'Laravel MCP'],
      ['Boost', 'boost', 'Guidelines, agent skills and a documentation API that help AI agents write good Laravel code.', 'إرشادات ومهارات للوكلاء وواجهة للتوثيق تساعد وكلاء الذكاء الاصطناعي على كتابة كود Laravel جيد.', ['MCP server', 'AI guidelines', 'Agent skills', 'Documentation API'], 'Laravel Boost'],
      ['Agent Kit', 'agent-kit', 'A starter kit for AI agents that work in Slack, Telegram, GitHub and Microsoft Teams.', 'حزمة بداية لوكلاء ذكاء اصطناعي يعملون في Slack و Telegram و GitHub و Microsoft Teams.', ['AI SDK + Converse + MCP', 'Memory', 'Webhook routing', 'Queues']],
    ] },
    { id: 'testing', en: 'Testing', ar: 'الاختبار', blurb: ['Prove the application works, from HTTP calls to the browser.', 'تأكّد أن التطبيق يعمل، من طلبات HTTP إلى المتصفح.'], pages: [
      ['Getting Started', 'testing', 'How tests are organised and run with Pest or PHPUnit.', 'كيف تُنظَّم الاختبارات وتُشغَّل باستخدام Pest أو PHPUnit.', ['Feature and unit tests', 'Creating tests', 'Running tests', 'Parallel testing'], 'Testing: Getting Started'],
      ['HTTP Tests', 'http-tests', 'Send requests to your application and assert on the response.', 'أرسل طلبات إلى تطبيقك وتحقّق من الاستجابة.', ['Requests', 'JSON assertions', 'Acting as a user', 'File uploads']],
      ['Console Tests', 'console-tests', 'Test Artisan commands: their input, output and exit codes.', 'اختبر أوامر Artisan: مدخلاتها ومخرجاتها ورموز الخروج.', ['Input expectations', 'Output expectations', 'Exit codes']],
      ['Browser Tests', 'dusk', 'Drive a real browser to test pages end to end with Laravel Dusk.', 'شغّل متصفحًا حقيقيًا لاختبار الصفحات من البداية إلى النهاية باستخدام Laravel Dusk.', ['Dusk', 'Selectors', 'Waiting', 'Page objects'], 'Browser Tests (Laravel Dusk)'],
      ['Database', 'database-testing', 'Reset the database between tests and assert on its contents.', 'أعد ضبط قاعدة البيانات بين الاختبارات وتحقّق من محتواها.', ['RefreshDatabase', 'Factories', 'Seeders', 'Database assertions'], 'Database Testing'],
      ['Mocking', 'mocking', 'Replace services with fakes, mocks and spies, and control the clock.', 'استبدل الخدمات ببدائل وهمية (fakes و mocks و spies) وتحكّم في الوقت.', ['Mocking objects', 'Facade fakes', 'Spies', 'Time travel']],
    ] },
    { id: 'packages', en: 'Packages', ar: 'الحزم', blurb: ['Official add-ons for billing, sign-in, queues, monitoring and local development.', 'إضافات رسمية للفوترة وتسجيل الدخول والطوابير والمراقبة وبيئة التطوير المحلية.'], pages: [
      ['Cashier (Stripe)', 'billing', 'Subscription billing with Stripe.', 'فوترة الاشتراكات عبر Stripe.', ['Subscriptions', 'Trials', 'Invoices', 'Checkout', 'Webhooks'], 'Laravel Cashier (Stripe)'],
      ['Cashier (Paddle)', 'cashier-paddle', 'Subscription billing with Paddle.', 'فوترة الاشتراكات عبر Paddle.', ['Subscriptions', 'Checkout', 'Transactions', 'Webhooks'], 'Laravel Cashier (Paddle)'],
      ['Dusk', 'dusk', 'Browser automation and end-to-end testing with a simple API.', 'أتمتة المتصفح والاختبار الشامل بواجهة بسيطة.', ['Browsers', 'Elements', 'Assertions', 'Pages', 'Continuous integration'], 'Laravel Dusk'],
      ['Envoy', 'envoy', 'Run common tasks on remote servers from Blade-style scripts.', 'نفّذ المهام المتكررة على الخوادم البعيدة بسكربتات بصيغة Blade.', ['Tasks', 'Stories', 'Servers', 'Notifications'], 'Laravel Envoy'],
      ['Fortify', 'fortify', 'An authentication backend without a UI: login, registration, password reset and two-factor.', 'خلفية مصادقة بلا واجهة: تسجيل الدخول وإنشاء الحساب وإعادة تعيين كلمة المرور والتحقق بخطوتين.', ['Login', 'Registration', 'Two-factor', 'Password reset'], 'Laravel Fortify'],
      ['Folio', 'folio', 'Page-based routing: a Blade file in a folder becomes a route.', 'توجيه مبني على الصفحات: ملف Blade داخل مجلد يصبح مسارًا.', ['Page routes', 'Route parameters', 'Middleware', 'Named routes'], 'Laravel Folio'],
      ['Head', 'head', 'Manage the document head: titles, meta tags, Open Graph, canonical URLs and structured data.', 'تحكّم في عنصر head: العناوين ووسوم meta و Open Graph والروابط الأساسية (canonical) والبيانات المنظمة.', ['Metadata', 'Open Graph', 'Icons and PWA', 'Schemas', 'Rendering'], 'Laravel Head'],
      ['Homestead', 'homestead', 'A Vagrant virtual machine for local development. An older option; most projects now use Sail or Herd.', 'آلة افتراضية على Vagrant للتطوير المحلي. خيار قديم، وأغلب المشاريع تستخدم اليوم Sail أو Herd.', ['Vagrant', 'Sites', 'Services'], 'Laravel Homestead'],
      ['Horizon', 'horizon', 'A dashboard and code-driven configuration for Redis queues.', 'لوحة متابعة وإعدادات مكتوبة في الكود لطوابير Redis.', ['Dashboard', 'Supervisors', 'Balancing', 'Metrics', 'Notifications'], 'Laravel Horizon'],
      ['Mix', 'mix', 'A webpack wrapper for compiling assets. New applications use Vite instead.', 'غلاف حول webpack لتجميع الملفات. التطبيقات الجديدة تستخدم Vite بدلًا منه.', ['webpack', 'Older asset pipeline'], 'Laravel Mix'],
      ['Octane', 'octane', 'Serve the application faster by keeping it in memory with FrankenPHP, Swoole or RoadRunner.', 'شغّل التطبيق أسرع بإبقائه في الذاكرة عبر FrankenPHP أو Swoole أو RoadRunner.', ['FrankenPHP', 'Swoole', 'RoadRunner', 'Workers', 'Memory leaks'], 'Laravel Octane'],
      ['Passport', 'passport', 'A full OAuth2 server for your API.', 'خادم OAuth2 كامل لواجهتك البرمجية (API).', ['OAuth2 grants', 'Clients', 'Token scopes', 'PKCE'], 'Laravel Passport'],
      ['Pennant', 'pennant', 'Feature flags for gradual rollouts and A/B tests.', 'أعلام الميزات (feature flags) للإطلاق التدريجي واختبارات A/B.', ['Defining features', 'Checking features', 'Scope', 'Rich values'], 'Laravel Pennant'],
      ['Pint', 'pint', 'An opinionated PHP code style fixer.', 'أداة تصلح تنسيق كود PHP وفق أسلوب محدد.', ['Running Pint', 'Presets', 'Rules', 'Continuous integration'], 'Laravel Pint'],
      ['Precognition', 'precognition', 'Live validation: run the backend validation rules before the form is submitted.', 'تحقق فوري: نفّذ قواعد التحقق في الخادم قبل إرسال النموذج.', ['Live validation', 'Vue', 'React', 'Alpine'], 'Laravel Precognition'],
      ['Prompts', 'prompts', 'Friendly, validated forms for command-line applications.', 'نماذج إدخال سهلة مع تحقق لتطبيقات سطر الأوامر.', ['Text', 'Select', 'Confirm', 'Search', 'Progress bars'], 'Laravel Prompts'],
      ['Pulse', 'pulse', 'A dashboard of application performance and usage at a glance.', 'لوحة تعرض أداء التطبيق واستخدامه في نظرة واحدة.', ['Dashboard', 'Recorders', 'Cards', 'Slow queries'], 'Laravel Pulse'],
      ['Reverb', 'reverb', 'A first-party WebSocket server for real-time applications.', 'خادم WebSocket رسمي للتطبيقات الفورية.', ['Running the server', 'Scaling', 'Monitoring', 'Production'], 'Laravel Reverb'],
      ['Sail', 'sail', 'A Docker development environment controlled by one command.', 'بيئة تطوير على Docker تتحكم فيها بأمر واحد.', ['Docker', 'sail up', 'MySQL and Redis', 'Running commands'], 'Laravel Sail'],
      ['Sanctum', 'sanctum', 'Lightweight authentication for single-page apps, mobile apps and simple API tokens.', 'مصادقة خفيفة لتطبيقات الصفحة الواحدة وتطبيقات الجوال ورموز API البسيطة.', ['API tokens', 'Abilities', 'SPA authentication', 'Mobile apps'], 'Laravel Sanctum'],
      ['Scout', 'scout', 'Full-text search for Eloquent models with interchangeable engines.', 'بحث نصي كامل لنماذج Eloquent مع محركات قابلة للتبديل.', ['Searchable models', 'Indexing', 'Algolia', 'Meilisearch', 'Typesense'], 'Laravel Scout'],
      ['Socialite', 'socialite', 'Sign in with Google, GitHub, Facebook and other OAuth providers.', 'تسجيل الدخول عبر Google و GitHub و Facebook وغيرها من مزوّدي OAuth.', ['Redirect', 'Callback', 'User details', 'Scopes'], 'Laravel Socialite'],
      ['Telescope', 'telescope', 'A debugging assistant that records requests, queries, jobs and exceptions during local development.', 'مساعد تصحيح يسجّل الطلبات والاستعلامات والمهام والاستثناءات أثناء التطوير المحلي.', ['Watchers', 'Dashboard', 'Filtering', 'Pruning'], 'Laravel Telescope'],
      ['Valet', 'valet', 'A minimal macOS development environment that serves your sites with Nginx.', 'بيئة تطوير خفيفة لنظام macOS تخدّم مواقعك عبر Nginx.', ['park / link', 'Secure sites', 'Sharing', 'PHP versions'], 'Laravel Valet'],
    ] },
  ];

  // One request, stop by stop: [English name, Arabic name, English text, Arabic text, page slugs].
  const JOURNEY = [
    ['Entry point', 'نقطة الدخول', 'Every request enters through public/index.php, which loads the autoloader and creates the application.', 'يدخل كل طلب من public/index.php الذي يحمّل autoloader وينشئ التطبيق.', ['lifecycle', 'structure']],
    ['Bootstrap', 'الإقلاع', 'Service providers register bindings in the container and boot the framework’s services.', 'يسجّل مزوّدو الخدمات ارتباطاتهم في الحاوية وتُقلع خدمات الإطار.', ['providers', 'container', 'configuration']],
    ['Middleware', 'الطبقات الوسيطة', 'The request passes through layers that start the session, check the CSRF token and confirm who is logged in.', 'يمرّ الطلب بطبقات middleware تبدأ الجلسة وتفحص رمز CSRF وتتأكد من هوية المستخدم.', ['middleware', 'session', 'csrf', 'authentication']],
    ['Routing', 'التوجيه', 'The router matches the URL and the HTTP method to a route.', 'يطابق الموجّه العنوان وطريقة HTTP مع مسار معرّف.', ['routing', 'urls']],
    ['Controller', 'المتحكم', 'The route’s controller method receives the request and its injected dependencies.', 'تستقبل دالة المتحكم الطلب والاعتماديات المحقونة فيها.', ['controllers', 'requests']],
    ['Checks', 'الفحوص', 'Input is validated and the user’s permission is confirmed before any work is done.', 'تُفحص المدخلات ويُتأكد من صلاحية المستخدم قبل تنفيذ أي عمل.', ['validation', 'authorization']],
    ['Data', 'البيانات', 'Eloquent models and the query builder read and write the database, and the cache saves repeated work.', 'تقرأ نماذج Eloquent ومنشئ الاستعلامات من قاعدة البيانات وتكتب فيها، ويوفّر التخزين المؤقت العمل المتكرر.', ['eloquent', 'queries', 'cache']],
    ['Response', 'الاستجابة', 'The controller returns a view, JSON or a redirect, which travels back out through the middleware.', 'يعيد المتحكم عرضًا أو JSON أو إعادة توجيه، وتعود الاستجابة عبر الطبقات الوسيطة نفسها.', ['views', 'blade', 'responses', 'eloquent-resources']],
    ['After the response', 'بعد الاستجابة', 'Slow work goes to queues, events notify their listeners, and logs record what happened.', 'يذهب العمل البطيء إلى الطوابير، وتبلّغ الأحداث مستمعيها، ويُسجَّل ما حدث في السجل.', ['queues', 'events', 'notifications', 'logging']],
  ];

  // ---- DOM helpers ----
  const h = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value);
    }
    node.append(...kids);
    return node;
  };
  const $ = (id) => document.getElementById(id);
  const english = (text) => (ar ? h('bdi', { lang: 'en', text }) : text);
  const arrow = () => h('span', { 'aria-hidden': 'true', text: L('↗', '↖') });

  // On the Arabic page, wrap each run of Latin text in <bdi> so it keeps its own direction.
  const LATIN = /[A-Za-z0-9@$][A-Za-z0-9@$._:\/+#-]*(?: [A-Za-z0-9@$][A-Za-z0-9@$._:\/+#-]*)*/g;
  const rich = (text) => {
    if (!ar) return [text];
    const out = [];
    let last = 0;
    for (const match of text.matchAll(LATIN)) {
      const run = match[0].replace(/[.:]+$/, '');
      if (!/[A-Za-z]/.test(run)) continue;
      out.push(text.slice(last, match.index), h('bdi', { lang: 'en', text: run }));
      last = match.index + run.length;
    }
    out.push(text.slice(last));
    return out;
  };

  // Search ignores case, Arabic diacritics and the common alef / ya / ta-marbuta variants.
  const fold = (text) => text.toLowerCase().replace(/[ً-ْٰـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

  // ---- Build every element once ----
  const SVG = 'http://www.w3.org/2000/svg';
  const bySlug = new Map();
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  const root = h('a', { class: 'mm-root', href: 'https://laravel.com/php/docs', target: '_blank', rel: 'noopener', 'aria-label': L('Laravel 13.x documentation home (opens in a new tab)', 'الصفحة الرئيسية لتوثيق Laravel 13.x (تفتح في تبويب جديد)') },
    h('span', { lang: 'en', text: 'Laravel' }), h('small', {}, ...rich(L('13.x docs', 'توثيق 13.x'))));
  map.append(svg, root);

  SECTIONS.forEach((sec, i) => {
    sec.cls = 's' + i;
    sec.index = i;
    sec.name = L(sec.en, sec.ar);
    sec.pages = sec.pages.map(([t, slug, en, arabic, k, full]) => ({ t, slug, d: L(en, arabic), k, full: full || t, sec, hay: fold([t, full || '', slug, en, arabic, sec.en, sec.ar, ...k].join(' ')) }));

    sec.count = h('span', { class: 'mm-count', dir: 'ltr', text: sec.pages.length });
    sec.btn = h('button', { type: 'button', class: `mm-sec ${sec.cls}`, 'aria-expanded': 'false' }, h('span', {}, ...rich(sec.name)), sec.count);
    sec.btn.style.animationDelay = 80 + i * 45 + 'ms';
    sec.btn.addEventListener('click', () => toggle(sec));
    map.append(sec.btn);

    sec.grid = h('div', { class: 'region-grid' });
    sec.regionCount = h('span', { class: 'region-count' });
    const heading = h('h3', { id: 'rh-' + sec.id }, ...rich(sec.name));
    if (ar && sec.ar !== sec.en) heading.append(' ', h('bdi', { lang: 'en', class: 'region-en', text: sec.en }));
    sec.region = h('section', { class: `region ${sec.cls}`, id: 'r-' + sec.id, 'aria-labelledby': 'rh-' + sec.id },
      h('header', { class: 'region-head' },
        h('span', { class: 'region-no', text: String(i + 1).padStart(2, '0') }),
        h('div', {}, heading, h('p', {}, ...rich(L(...sec.blurb)))),
        sec.regionCount),
      sec.grid);
    $('atlas').append(sec.region);
    $('regions').append(h('a', { class: `chip ${sec.cls}`, href: '#r-' + sec.id, 'data-jump': '' }, h('span', { class: 'dot' }), ...rich(sec.name)));

    for (const page of sec.pages) {
      page.id = bySlug.has(page.slug) ? `p-${page.slug}-${sec.id}` : `p-${page.slug}`;
      if (!bySlug.has(page.slug)) bySlug.set(page.slug, page);
      page.url = DOCS + page.slug;

      page.leaf = h('button', { type: 'button', class: `mm-leaf ${sec.cls}`, 'aria-pressed': 'false', lang: 'en', dir: 'ltr', text: page.t });
      page.leaf.hidden = true;
      page.leaf.addEventListener('click', () => select(state.selected === page ? null : page));
      map.append(page.leaf);

      page.card = h('article', { class: `entry ${sec.cls}`, id: page.id },
        h('h4', {}, h('a', { href: page.url, target: '_blank', rel: 'noopener' }, english(page.full), ' ', arrow())),
        h('p', { class: 'entry-slug' }, h('bdi', { text: '/' + page.slug })),
        h('p', { class: 'entry-desc' }, ...rich(page.d)),
        h('ul', { class: 'topics' }, ...page.k.map((topic) => h('li', {}, english(topic)))));
      sec.grid.append(page.card);
    }
  });

  JOURNEY.forEach(([en, arabic, textEn, textAr, slugs], i) => {
    $('journey').append(h('li', { class: 'stop' },
      h('span', { class: 'stop-no', text: L(`Stop ${i + 1}`, `المحطة ${i + 1}`) }),
      h('h3', { text: L(en, arabic) }),
      h('p', {}, ...rich(L(textEn, textAr))),
      h('ul', {}, ...slugs.map((slug) => {
        const page = bySlug.get(slug);
        return h('li', {}, h('a', { class: `chip ${page.sec.cls}`, href: '#' + page.id, 'data-jump': '' }, h('span', { class: 'dot' }), english(page.full)));
      }))));
  });

  const pageTotal = bySlug.size;
  $('stat-sections').textContent = SECTIONS.length;
  $('stat-pages').textContent = pageTotal;

  // ---- State ----
  const state = { open: new Set(['getting-started']), terms: [], selected: null };

  function toggle(sec) {
    state.open.has(sec.id) ? state.open.delete(sec.id) : state.open.add(sec.id);
    layout();
  }

  function select(page) {
    if (state.selected) state.selected.leaf.setAttribute('aria-pressed', 'false');
    state.selected = page;
    $('detail-empty').hidden = Boolean(page);
    $('detail-body').hidden = !page;
    if (!page) return;
    page.leaf.setAttribute('aria-pressed', 'true');
    $('d-sec').replaceChildren(h('span', { class: `dot ${page.sec.cls}` }), ...rich(page.sec.name));
    $('d-title').replaceChildren(english(page.full));
    $('d-desc').replaceChildren(...rich(page.d));
    $('d-topics').replaceChildren(...page.k.map((topic) => h('li', {}, english(topic))));
    $('d-docs').href = page.url;
    $('d-atlas').href = '#' + page.id;
  }

  function search(value) {
    state.terms = fold(value).split(/\s+/).filter(Boolean);
    const active = state.terms.length > 0;
    let shown = 0;
    for (const sec of SECTIONS) {
      let hits = 0;
      for (const page of sec.pages) {
        page.match = state.terms.every((term) => page.hay.includes(term));
        page.card.hidden = !page.match;
        if (page.match) hits++;
      }
      sec.region.hidden = hits === 0;
      sec.btn.classList.toggle('is-dim', hits === 0);
      sec.count.textContent = active ? `${hits}/${sec.pages.length}` : sec.pages.length;
      sec.regionCount.textContent = active
        ? L(`${hits} of ${sec.pages.length} pages`, `${hits} من ${sec.pages.length}`)
        : L(`${sec.pages.length} pages`, `الصفحات: ${sec.pages.length}`);
      if (active) hits ? state.open.add(sec.id) : state.open.delete(sec.id);
      shown += hits;
    }
    $('atlas-empty').hidden = shown > 0;
    $('status').textContent = active
      ? L(`${shown} ${shown === 1 ? 'match' : 'matches'}`, `النتائج: ${shown}`)
      : L(`${pageTotal} pages`, `الصفحات: ${pageTotal}`);
    layout();
  }

  // ---- Mind map layout ----
  // Coordinates are computed for a left-to-right map; place() and X() mirror them on RTL pages.
  const SEC_H = 40, LEAF_H = 26, GAP = 12, PAD = 12, STAGGER = 14;
  const r = (n) => Math.round(n * 10) / 10;
  let W = 0, paths = [], introUntil = 0;
  const X = (x) => r(rtl ? W - x : x);

  // Puts the node's left or right edge on x. Returns true when the node ends up growing rightwards.
  function place(node, x, y, edge, width, height) {
    let onLeft = edge === 'left';
    if (rtl) { x = W - x; onLeft = !onLeft; }
    node.style.left = onLeft ? r(x) + 'px' : '';
    node.style.right = onLeft ? '' : r(W - x) + 'px';
    node.style.top = r(y) + 'px';
    node.style.width = width ? width + 'px' : '';
    node.style.height = height ? height + 'px' : '';
    return onLeft;
  }

  // A delay marks the path as new, which plays the draw-in animation.
  function draw(d, cls, delay) {
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', d);
    path.setAttribute('pathLength', '1');
    path.setAttribute('class', delay === undefined ? cls : cls + ' is-new');
    if (delay !== undefined) path.style.animationDelay = delay + 'ms';
    paths.push(path);
  }
  const curve = (x1, y1, x2, y2) => { const mx = r((X(x1) + X(x2)) / 2); return `M${X(x1)} ${r(y1)}C${mx} ${r(y1)} ${mx} ${r(y2)} ${X(x2)} ${r(y2)}`; };

  function showLeaf(page, index, x, y, edge, d) {
    const fresh = !page.shown;
    page.shown = true;
    if (fresh) page.leaf.style.animationDelay = index * STAGGER + 'ms';
    page.leaf.hidden = false;
    page.leaf.classList.toggle('is-left', !place(page.leaf, x, y - LEAF_H / 2, edge));
    draw(d, page.sec.cls, fresh ? index * STAGGER : undefined);
  }
  const hideLeaf = (page) => { page.shown = false; page.leaf.hidden = true; };

  function layout() {
    W = map.clientWidth;
    if (!W) return;
    const wide = W >= 1000;
    map.classList.toggle('is-stack', !wide);
    paths = [];
    let H;

    // The branches draw themselves in on the first render only.
    const intro = !introUntil || performance.now() < introUntil;
    if (!introUntil) introUntil = performance.now() + 500;
    const boughDelay = (sec) => (intro ? 80 + sec.index * 45 : undefined);

    // While a search is active, an open branch shows only its matching pages.
    const leavesOf = (sec) => (state.open.has(sec.id) ? sec.pages.filter((page) => page.match) : []);
    for (const sec of SECTIONS) {
      sec.btn.setAttribute('aria-expanded', state.open.has(sec.id));
      sec.shown = leavesOf(sec);
      for (const page of sec.pages) if (!sec.shown.includes(page)) hideLeaf(page);
    }

    if (wide) {
      // Two wings around a central root: the first five sections on one side, the rest on the other.
      const ROOT_W = 116, ROOT_H = 64, G1 = 40, SEC_W = 200, G2 = 30, cx = W / 2;
      const wings = [SECTIONS.slice(0, 5), SECTIONS.slice(5)];
      const blockH = (sec) => Math.max(SEC_H, sec.shown.length * LEAF_H);
      const wingH = wings.map((list) => list.reduce((sum, sec) => sum + blockH(sec), 0) + GAP * (list.length - 1));
      H = Math.max(...wingH, ROOT_H) + PAD * 2;
      const cy = H / 2;
      place(root, cx - ROOT_W / 2, cy - ROOT_H / 2, 'left', ROOT_W, ROOT_H);

      wings.forEach((list, wing) => {
        const dir = wing === 0 ? -1 : 1;
        const edge = dir === 1 ? 'left' : 'right';
        const secEdge = cx + dir * (ROOT_W / 2 + G1);
        const leafEdge = secEdge + dir * (SEC_W + G2);
        let y = (H - wingH[wing]) / 2;
        for (const sec of list) {
          const bh = blockH(sec);
          const sy = y + bh / 2;
          place(sec.btn, secEdge, sy - SEC_H / 2, edge, SEC_W);
          draw(curve(cx + dir * ROOT_W / 2, cy, secEdge, sy), `bough ${sec.cls}`, boughDelay(sec));
          const first = y + (bh - sec.shown.length * LEAF_H) / 2 + LEAF_H / 2;
          sec.shown.forEach((page, i) => {
            const ly = first + i * LEAF_H;
            showLeaf(page, i, leafEdge, ly, edge, curve(secEdge + dir * SEC_W, sy, leafEdge, ly));
          });
          y += bh + GAP;
        }
      });
    } else {
      // Narrow screens: a trunk runs down the starting edge and every branch hangs off it.
      const ROOT_H = 44, TRUNK = 22, SEC_X = 46, LEAF_X = 88, STEM = SEC_X + 20;
      place(root, 0, 0, 'left', 156, ROOT_H);
      let y = ROOT_H + 14, lastY = y;
      for (const sec of SECTIONS) {
        const sy = y + SEC_H / 2;
        lastY = sy;
        place(sec.btn, SEC_X, y, 'left', Math.min(W - SEC_X, 250));
        draw(`M${X(TRUNK)} ${sy - 10}Q${X(TRUNK)} ${sy} ${X(TRUNK + 10)} ${sy}H${X(SEC_X)}`, `bough ${sec.cls}`, boughDelay(sec));
        y += SEC_H;
        const stemTop = y;
        if (sec.shown.length) y += 4;
        sec.shown.forEach((page, i) => {
          const ly = y + LEAF_H / 2;
          showLeaf(page, i, LEAF_X, ly, 'left', `M${X(STEM)} ${stemTop}V${ly - 8}Q${X(STEM)} ${ly} ${X(STEM + 8)} ${ly}H${X(LEAF_X)}`);
          y += LEAF_H;
        });
        y += GAP;
      }
      draw(`M${X(TRUNK)} ${ROOT_H}V${lastY - 10}`, 'bough', intro ? 0 : undefined);
      H = y - GAP + PAD;
    }

    map.style.height = r(H) + 'px';
    svg.setAttribute('width', W);
    svg.setAttribute('height', r(H));
    svg.replaceChildren(...paths);
  }

  // ---- Wiring ----
  const input = $('q');
  input.addEventListener('input', () => search(input.value));
  $('expand-all').addEventListener('click', () => { state.open = new Set(SECTIONS.map((sec) => sec.id)); layout(); });
  $('collapse-all').addEventListener('click', () => { state.open.clear(); layout(); });
  $('d-close').addEventListener('click', () => { const leaf = state.selected && state.selected.leaf; select(null); if (leaf && !leaf.hidden) leaf.focus(); });

  // Links into the atlas must land on a visible entry, so clear any active search first.
  document.addEventListener('click', (event) => {
    if (event.target.closest('a[data-jump]') && state.terms.length) { input.value = ''; search(''); }
  });

  search(input.value);
  let lastWidth = map.clientWidth;
  new ResizeObserver(() => { if (map.clientWidth !== lastWidth) { lastWidth = map.clientWidth; layout(); } }).observe(map);
})();
