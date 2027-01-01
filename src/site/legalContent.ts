/**
 * Legal text shown on the website. The English text mirrors the in-app
 * "Privacy Policy & Terms of Use" (Anarchy AI app, Settings →
 * PrivacyPolicyContent.tsx). Keep the two in sync when either changes.
 */

export type Block = {
  num: string;
  title: string;
  body?: string[];
  list?: string[];
  yes?: string[];
  no?: string[];
  boxTitle?: string;
  after?: string[];
};

export type LegalDoc = {
  title: string;
  intro: string;
  blocks: Block[];
};

type Lang = 'en' | 'ar';

const JUNE_2026: Record<Lang, string> = { en: 'Last updated: June 12, 2026', ar: 'آخر تحديث: 12 حزيران 2026' };

export const LAST_UPDATED: Record<'privacy' | 'terms' | 'disclaimer', Record<Lang, string>> = {
  privacy: { en: 'Last updated: January 1, 2027', ar: 'آخر تحديث: 1 كانون الثاني 2027' },
  terms: JUNE_2026,
  disclaimer: JUNE_2026,
};

export const privacy: Record<Lang, LegalDoc> = {
  en: {
    title: 'Privacy Policy',
    intro: 'How information is handled when you use Anarchy AI.',
    blocks: [
      { num: '1.1', title: 'Overview', body: ['Anarchy AI is a privacy-first platform designed for architectural visualization and creative workflows. This policy explains how information is handled when using the platform.'] },
      {
        num: '1.2',
        title: 'Information We Collect',
        boxTitle: 'Local data (stored on your device)',
        body: ['The following data remains stored locally under user control:'],
        list: ['Application settings and preferences', 'Project files, workflows, and canvas data', 'Generated images and assets', 'History of actions and generations', 'Library items and saved resources'],
        after: [
          'Account information — when applicable, we may collect: email address; authentication credentials; account status and usage records; subscription or access entitlements.',
          'Free trial check — to give the free credits once per person, we keep a one-way fingerprint (hash) of your computer and of your email address. We do not receive your computer’s serial numbers. These fingerprints are kept after an account is deleted, so the free credits are not given twice.',
          'Processing data — to deliver core functionality, certain inputs may be processed through secure systems: text prompts; uploaded reference images; model parameters and generation settings. This processing is strictly required to execute user-requested features.',
        ],
      },
      {
        num: '1.3',
        title: 'External Service Providers',
        body: ['Anarchy AI may rely on trusted third-party infrastructure providers for:'],
        list: ['Authentication and account management', 'AI computation and processing', 'Temporary media handling for processing workflows', 'System monitoring and updates'],
        after: ['All providers operate under standard security and confidentiality practices.'],
      },
      {
        num: '1.4',
        title: 'Use of Information',
        body: ['Collected information is used exclusively for:'],
        list: ['Providing AI-powered generation and tools', 'Operating platform features', 'Maintaining system stability and performance', 'Improving user experience and functionality', 'Preventing abuse and ensuring platform integrity'],
      },
      {
        num: '1.5',
        title: 'Data Security',
        body: ['Anarchy AI applies industry-standard security measures including:'],
        list: ['Encrypted data transmission', 'Controlled system access', 'Secure cloud infrastructure', 'Local-first storage for user projects whenever possible'],
        after: ['No system can guarantee absolute security.'],
      },
      { num: '1.6', title: 'AI Training Policy', body: ['User content, prompts, and generated outputs are not used to train AI models without explicit consent.'] },
      {
        num: '1.7',
        title: 'Ownership of Data',
        list: ['Users retain full ownership of all projects, designs, and generated outputs.', 'Anarchy AI does not claim ownership over user content.', 'Content is processed solely to deliver requested functionality.'],
      },
      {
        num: '1.8',
        title: 'Architectural Confidentiality',
        body: ['Anarchy AI acknowledges the sensitive nature of architectural work:'],
        list: ['Projects remain private to the user', 'Content is not accessed for non-functional purposes', 'Confidentiality is a core operational principle'],
      },
      { num: '1.9', title: 'Age Requirement', body: ['Anarchy AI is intended for users aged 19 years and above.'] },
      { num: '1.10', title: 'Changes to Policy', body: ['This Privacy Policy may be updated at any time. Continued use of the platform constitutes acceptance of updates.'] },
    ],
  },
  ar: {
    title: 'سياسة الخصوصية',
    intro: 'كيف تُعامَل المعلومات عند استخدامك Anarchy AI.',
    blocks: [
      { num: '1.1', title: 'نظرة عامة', body: ['Anarchy AI منصة تضع الخصوصية أولاً، مصممة للتصوير المعماري وسير العمل الإبداعي. توضّح هذه السياسة كيف تُعامَل المعلومات عند استخدام المنصة.'] },
      {
        num: '1.2',
        title: 'المعلومات التي نجمعها',
        boxTitle: 'البيانات المحلية (مخزنة على جهازك)',
        body: ['تبقى البيانات التالية مخزنة محلياً تحت سيطرة المستخدم:'],
        list: ['إعدادات البرنامج وتفضيلاته', 'ملفات المشاريع وسير العمل وبيانات الكانفس', 'الصور والأصول المولّدة', 'سجل الإجراءات وعمليات التوليد', 'عناصر المكتبة والموارد المحفوظة'],
        after: [
          'معلومات الحساب — عند الحاجة، قد نجمع: البريد الإلكتروني؛ بيانات تسجيل الدخول؛ حالة الحساب وسجلات الاستخدام؛ صلاحيات الاشتراك أو الوصول.',
          'التحقق من التجربة المجانية — حتى يُمنح الكريدت المجاني مرة واحدة لكل شخص، نحفظ بصمة مشفّرة باتجاه واحد (hash) لجهازك ولبريدك الإلكتروني. لا تصلنا الأرقام التسلسلية لجهازك. وتبقى هذه البصمات محفوظة بعد حذف الحساب حتى لا يُمنح الكريدت المجاني مرتين.',
          'بيانات المعالجة — لتقديم الوظائف الأساسية، قد تُعالَج بعض المدخلات عبر أنظمة آمنة: الأوصاف النصية؛ الصور المرجعية المرفوعة؛ إعدادات النماذج والتوليد. وهذه المعالجة ضرورية فقط لتنفيذ الميزات التي يطلبها المستخدم.',
        ],
      },
      {
        num: '1.3',
        title: 'مزوّدو الخدمات الخارجيون',
        body: ['قد يعتمد Anarchy AI على مزوّدي بنية تحتية موثوقين من أطراف ثالثة في:'],
        list: ['تسجيل الدخول وإدارة الحسابات', 'حوسبة ومعالجة الذكاء الاصطناعي', 'التعامل المؤقت مع الوسائط أثناء المعالجة', 'مراقبة النظام والتحديثات'],
        after: ['يعمل جميع المزوّدين وفق ممارسات قياسية للأمان والسرية.'],
      },
      {
        num: '1.4',
        title: 'استخدام المعلومات',
        body: ['تُستخدم المعلومات المجمّعة حصراً من أجل:'],
        list: ['تقديم التوليد والأدوات المعتمدة على الذكاء الاصطناعي', 'تشغيل ميزات المنصة', 'الحفاظ على استقرار النظام وأدائه', 'تحسين تجربة المستخدم والوظائف', 'منع إساءة الاستخدام وضمان سلامة المنصة'],
      },
      {
        num: '1.5',
        title: 'أمن البيانات',
        body: ['يطبّق Anarchy AI إجراءات أمان قياسية، منها:'],
        list: ['تشفير نقل البيانات', 'التحكم في الوصول إلى النظام', 'بنية سحابية آمنة', 'تخزين مشاريع المستخدم محلياً أولاً كلما أمكن'],
        after: ['لا يوجد نظام يضمن أماناً مطلقاً.'],
      },
      { num: '1.6', title: 'سياسة تدريب الذكاء الاصطناعي', body: ['لا يُستخدم محتوى المستخدم أو أوصافه أو نتائجه المولّدة لتدريب نماذج الذكاء الاصطناعي دون موافقة صريحة.'] },
      {
        num: '1.7',
        title: 'ملكية البيانات',
        list: ['يحتفظ المستخدم بالملكية الكاملة لكل مشاريعه وتصاميمه ونتائجه المولّدة.', 'لا يدّعي Anarchy AI ملكية أي محتوى للمستخدم.', 'يُعالَج المحتوى فقط لتقديم الوظائف المطلوبة.'],
      },
      {
        num: '1.8',
        title: 'السرية المعمارية',
        body: ['يدرك Anarchy AI الطبيعة الحساسة للعمل المعماري:'],
        list: ['تبقى المشاريع خاصة بالمستخدم', 'لا يُطّلع على المحتوى لأغراض غير وظيفية', 'السرية مبدأ تشغيلي أساسي'],
      },
      { num: '1.9', title: 'شرط العمر', body: ['Anarchy AI مخصص للمستخدمين بعمر 19 سنة فما فوق.'] },
      { num: '1.10', title: 'تغييرات السياسة', body: ['يجوز تحديث سياسة الخصوصية هذه في أي وقت. ويُعدّ الاستمرار في استخدام المنصة قبولاً بالتحديثات.'] },
    ],
  },
};

export const terms: Record<Lang, LegalDoc> = {
  en: {
    title: 'Terms of Use',
    intro: 'The rules for using Anarchy AI and what you can expect from it.',
    blocks: [
      { num: '2.1', title: 'Acceptance', body: ['By using Anarchy AI, you agree to these Terms of Use. If you do not agree, you must discontinue use immediately.'] },
      {
        num: '2.2',
        title: 'Platform Nature',
        body: [
          'Anarchy AI is a software platform for architectural and creative workflows, including AI-assisted visualization, design exploration, and automation tools.',
          'It is not a substitute for licensed professional services.',
        ],
      },
      { num: '2.3', title: 'Permitted Use', yes: ['Architectural design and visualization', 'Commercial and client projects', 'Personal creative work', 'Educational and research purposes'] },
      {
        num: '2.4',
        title: 'Prohibited Use',
        body: ['Users must not:'],
        no: [
          'Use the platform for illegal or harmful purposes',
          'Attempt to extract, replicate, or reverse engineer system behavior or models',
          'Circumvent system limitations or security measures',
          'Use automated systems to abuse or overload the platform',
          'Violate intellectual property rights of others',
          'Use outputs for fraudulent or deceptive activities',
        ],
      },
      {
        num: '2.5',
        title: 'AI-Generated Content',
        list: [
          'Outputs are generated using artificial intelligence systems',
          'Results may be inaccurate or non-deterministic',
          'Users are responsible for reviewing outputs before use',
          'Outputs should not be treated as certified engineering or construction data',
        ],
      },
      {
        num: '2.6',
        title: 'Professional Disclaimer',
        boxTitle: 'Assistive tool only',
        body: ['Anarchy AI is an assistive tool only. It does NOT provide:'],
        list: ['Structural engineering validation', 'Building code compliance', 'Certified architectural approval', 'Safety verification'],
        after: ['All outputs must be reviewed by qualified professionals before implementation.'],
      },
      {
        num: '2.7',
        title: 'Economic Model',
        body: ['Certain features may operate under:'],
        list: ['Credit-based usage', 'Subscription access', 'Usage-based limitations'],
        after: ['System rules and pricing may evolve over time based on platform requirements.'],
      },
      {
        num: '2.8',
        title: 'Intellectual Property',
        list: [
          'Users retain ownership of all content they create',
          'The platform retains ownership of software, branding, and system architecture',
          "Users are responsible for ensuring their inputs do not infringe third-party rights",
        ],
      },
      {
        num: '2.9',
        title: 'Anti-System Abuse',
        body: ['Users must not:'],
        list: ['Extract system behavior or underlying models', 'Conduct large-scale automated interaction for analysis or replication', 'Attempt to build competing systems using platform outputs'],
      },
      { num: '2.10', title: 'Service Availability', body: ['Anarchy AI does not guarantee uninterrupted service availability. Features may depend on external infrastructure and may be modified or discontinued.'] },
      {
        num: '2.11',
        title: 'Limitation of Liability',
        body: ['To the maximum extent permitted by law:'],
        list: [
          'The platform is provided “as is”',
          'No guarantees are made regarding accuracy, reliability, or suitability of outputs',
          'The platform is not liable for direct or indirect damages including financial loss, project failure, or business interruption',
          'Total liability, if any, is limited to the amount paid for services within the last 12 months (if applicable)',
        ],
      },
      { num: '2.12', title: 'Indemnification', body: ['Users agree to indemnify and hold harmless Anarchy AI from any claims arising from misuse of the platform or violation of these Terms.'] },
      {
        num: '2.13',
        title: 'Suspension and Termination',
        body: ['Access may be suspended or terminated in cases of:'],
        list: ['Abuse of the platform', 'Illegal activity', 'Security violations', 'Breach of these Terms'],
      },
      { num: '2.14', title: 'Governing Law', body: ['These Terms are governed by applicable laws and regulations of the jurisdiction in which the platform operates.'] },
      { num: '2.15', title: 'Entire Agreement', body: ['These Terms and the Privacy Policy represent the entire agreement between the user and Anarchy AI.'] },
      { num: '2.16', title: 'Reservation of Rights', body: ['All rights not expressly granted are reserved by Anarchy AI.'] },
    ],
  },
  ar: {
    title: 'شروط الاستخدام',
    intro: 'قواعد استخدام Anarchy AI وما يمكنك توقّعه منه.',
    blocks: [
      { num: '2.1', title: 'القبول', body: ['باستخدامك Anarchy AI فإنك توافق على شروط الاستخدام هذه. وإذا لم توافق، يجب عليك التوقف عن الاستخدام فوراً.'] },
      {
        num: '2.2',
        title: 'طبيعة المنصة',
        body: [
          'Anarchy AI منصة برمجية لسير العمل المعماري والإبداعي، تشمل التصوير بمساعدة الذكاء الاصطناعي واستكشاف التصاميم وأدوات الأتمتة.',
          'وهي ليست بديلاً عن الخدمات المهنية المرخّصة.',
        ],
      },
      { num: '2.3', title: 'الاستخدام المسموح', yes: ['التصميم والتصوير المعماري', 'المشاريع التجارية ومشاريع العملاء', 'الأعمال الإبداعية الشخصية', 'الأغراض التعليمية والبحثية'] },
      {
        num: '2.4',
        title: 'الاستخدام المحظور',
        body: ['يجب على المستخدم ألّا:'],
        no: [
          'يستخدم المنصة لأغراض غير قانونية أو ضارة',
          'يحاول استخراج سلوك النظام أو نماذجه أو نسخها أو الهندسة العكسية لها',
          'يتجاوز قيود النظام أو إجراءات الأمان',
          'يستخدم أنظمة آلية لإساءة استخدام المنصة أو إثقالها',
          'ينتهك حقوق الملكية الفكرية للآخرين',
          'يستخدم النتائج في أنشطة احتيالية أو مضلِّلة',
        ],
      },
      {
        num: '2.5',
        title: 'المحتوى المولّد بالذكاء الاصطناعي',
        list: [
          'تُولَّد النتائج باستخدام أنظمة ذكاء اصطناعي',
          'قد تكون النتائج غير دقيقة أو غير ثابتة',
          'المستخدم مسؤول عن مراجعة النتائج قبل استخدامها',
          'لا تُعامَل النتائج كبيانات هندسية أو إنشائية معتمدة',
        ],
      },
      {
        num: '2.6',
        title: 'إخلاء المسؤولية المهنية',
        boxTitle: 'أداة مساعدة فقط',
        body: ['Anarchy AI أداة مساعدة فقط، ولا يقدّم:'],
        list: ['التحقق الإنشائي', 'المطابقة لأنظمة البناء', 'الاعتماد المعماري الرسمي', 'التحقق من السلامة'],
        after: ['يجب أن يراجع مختصون مؤهلون جميع النتائج قبل التنفيذ.'],
      },
      {
        num: '2.7',
        title: 'النموذج الاقتصادي',
        body: ['قد تعمل بعض الميزات وفق:'],
        list: ['استخدام قائم على الكريدت', 'وصول بالاشتراك', 'حدود قائمة على الاستخدام'],
        after: ['قد تتطور قواعد النظام والأسعار مع الوقت حسب متطلبات المنصة.'],
      },
      {
        num: '2.8',
        title: 'الملكية الفكرية',
        list: [
          'يحتفظ المستخدم بملكية كل المحتوى الذي ينشئه',
          'تحتفظ المنصة بملكية البرنامج والهوية وبنية النظام',
          'المستخدم مسؤول عن ضمان ألّا تنتهك مدخلاته حقوق الآخرين',
        ],
      },
      {
        num: '2.9',
        title: 'منع إساءة استخدام النظام',
        body: ['يجب على المستخدم ألّا:'],
        list: ['يستخرج سلوك النظام أو النماذج التي يقوم عليها', 'يجري تفاعلاً آلياً واسع النطاق بغرض التحليل أو النسخ', 'يحاول بناء أنظمة منافسة باستخدام نتائج المنصة'],
      },
      { num: '2.10', title: 'توفّر الخدمة', body: ['لا يضمن Anarchy AI توفّر الخدمة دون انقطاع. وقد تعتمد الميزات على بنية تحتية خارجية، وقد تُعدَّل أو تتوقف.'] },
      {
        num: '2.11',
        title: 'حدود المسؤولية',
        body: ['إلى أقصى حد يسمح به القانون:'],
        list: [
          'تُقدَّم المنصة «كما هي»',
          'لا توجد ضمانات بشأن دقة النتائج أو موثوقيتها أو ملاءمتها',
          'المنصة غير مسؤولة عن الأضرار المباشرة أو غير المباشرة، ومنها الخسارة المالية أو فشل المشروع أو توقف العمل',
          'المسؤولية الإجمالية، إن وُجدت، محدودة بالمبلغ المدفوع مقابل الخدمات خلال آخر 12 شهراً (إن وُجد)',
        ],
      },
      { num: '2.12', title: 'التعويض', body: ['يوافق المستخدم على تعويض Anarchy AI وإبراء ذمته من أي مطالبات ناتجة عن إساءة استخدام المنصة أو مخالفة هذه الشروط.'] },
      {
        num: '2.13',
        title: 'الإيقاف والإنهاء',
        body: ['قد يُوقَف الوصول أو يُنهى في حالات:'],
        list: ['إساءة استخدام المنصة', 'النشاط غير القانوني', 'المخالفات الأمنية', 'مخالفة هذه الشروط'],
      },
      { num: '2.14', title: 'القانون الحاكم', body: ['تخضع هذه الشروط للقوانين والأنظمة المعمول بها في الجهة القضائية التي تعمل فيها المنصة.'] },
      { num: '2.15', title: 'الاتفاق الكامل', body: ['تمثّل هذه الشروط وسياسة الخصوصية الاتفاق الكامل بين المستخدم و Anarchy AI.'] },
      { num: '2.16', title: 'حفظ الحقوق', body: ['جميع الحقوق غير الممنوحة صراحةً محفوظة لـ Anarchy AI.'] },
    ],
  },
};

/** The disclaimer page collects the Terms sections that limit what the outputs are. */
const DISCLAIMER_SECTIONS = ['2.2', '2.5', '2.6', '2.10', '2.11'];

export const disclaimer: Record<Lang, LegalDoc> = {
  en: {
    title: 'Disclaimer',
    intro: 'Taken from the Terms of Use: what Anarchy AI’s outputs are, and what they are not.',
    blocks: terms.en.blocks.filter((b) => DISCLAIMER_SECTIONS.includes(b.num)),
  },
  ar: {
    title: 'إخلاء المسؤولية',
    intro: 'مأخوذ من شروط الاستخدام: ما هي نتائج Anarchy AI، وما ليست هي.',
    blocks: terms.ar.blocks.filter((b) => DISCLAIMER_SECTIONS.includes(b.num)),
  },
};

export const summary: Record<Lang, string[]> = {
  en: [
    'Users fully own their projects and outputs',
    'Data is processed only to provide functionality',
    'AI outputs are assistive, not professional certification',
    'System abuse and model extraction are prohibited',
    'Platform may evolve with credits and subscriptions',
    'Liability is legally limited',
    'Privacy-first architecture is enforced',
  ],
  ar: [
    'المستخدم يملك مشاريعه ونتائجه بالكامل',
    'تُعالَج البيانات فقط لتقديم الوظائف',
    'نتائج الذكاء الاصطناعي مساعدة، وليست اعتماداً مهنياً',
    'إساءة استخدام النظام واستخراج النماذج محظوران',
    'قد تتطور المنصة بالكريدت والاشتراكات',
    'المسؤولية محدودة قانونياً',
    'بنية تضع الخصوصية أولاً',
  ],
};
