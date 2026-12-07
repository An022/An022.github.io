(() => {
  const root = document.querySelector('[data-story-deck]');
  if (!root) return;

  const locale = document.body.dataset.storyLanguage || 'en';
  const copy = ({
    en: {
      overview: {
        eyebrow: 'Audit · Product · Financial technology',
        title: ['Business fluency', 'Technical range', 'Practical delivery'],
        lead: 'I bring the judgment of an auditor, the adaptability of a startup builder, and the discipline to make financial workflows reliable.',
        note: 'The tools changed. The way I work became stronger.',
        capabilityLabel: 'Capabilities carried across every role',
        capabilities: [
          ['Business & risk', 'Context, controls, evidence, financial processes'],
          ['Software & data', 'Python, SQL, JavaScript, APIs, automation'],
          ['Product thinking', 'User needs, workflow design, practical iteration'],
          ['Ways of working', 'Structured thinking, ownership, clarity, adaptability']
        ],
        credential: 'CISA examination passed',
        credentialNote: 'Certification application in progress',
        scroll: 'Explore the three chapters'
      },
      chapters: [
        {
          id: 'pwc', number: '01', company: 'PwC Taiwan', period: 'AUDIT · SENIOR ASSOCIATE',
          icon: 'audit', overline: 'Learning the business from the inside',
          title: ['Understand', 'before improving'],
          statement: 'Audit trained me to look beyond the number—to trace the evidence, understand the process, and explain why the risk matters.',
          hardLabel: 'Professional toolkit',
          hard: ['Financial audit', 'Risk & controls', 'Process analysis', 'Data validation'],
          softLabel: 'How I worked',
          soft: ['Professional judgment', 'Attention to detail', 'Stakeholder communication', 'Calm under pressure'],
          takeaway: 'A reliable answer starts with the right question.'
        },
        {
          id: 'mimir', number: '02', company: 'The Mimir', period: 'CODING STARTUP · PRODUCT ENGINEERING',
          icon: 'code', overline: 'Building when the map is still changing',
          title: ['Learn fast', 'Build clearly'],
          statement: 'At a coding startup, I turned new technical concepts into a working product—shaping features around how people actually learn and use them.',
          hardLabel: 'Technical toolkit',
          hard: ['Full-stack development', 'AI integration', 'APIs & cloud', 'Product iteration'],
          softLabel: 'How I worked',
          soft: ['Learning agility', 'End-to-end ownership', 'Resourcefulness', 'Cross-functional collaboration'],
          takeaway: 'Progress comes from learning, testing, and refining.'
        },
        {
          id: 'madison', number: '03', company: 'Madison Davis', period: 'FINANCIAL TECHNOLOGY · CURRENT',
          icon: 'workflow', overline: 'Bringing both sides together',
          title: ['Connect context', 'Build reliability'],
          statement: 'Now I combine financial context with software engineering to automate loan and risk workflows and make complex operations easier to run and understand.',
          hardLabel: 'Technical toolkit',
          hard: ['Workflow automation', 'Financial data', 'System integration', 'Process design'],
          softLabel: 'How I work',
          soft: ['Business–technical translation', 'Systems thinking', 'Prioritization', 'Trust & accountability'],
          takeaway: 'The strongest systems understand both the work and the people doing it.'
        }
      ],
      connect: 'Continue the conversation'
    },
    'zh-Hant': {
      overview: {
        eyebrow: '審計 · 產品 · 金融科技',
        title: ['理解商業', '掌握技術', '務實交付'],
        lead: '我結合審計工作的判斷力、初創環境的適應力，以及讓金融流程可靠運作的執行力。',
        note: '工具持續改變，而我的工作方法也更加完整。',
        capabilityLabel: '貫穿每段經歷的能力',
        capabilities: [
          ['商業與風險', '情境、控制、證據、金融流程'],
          ['軟體與資料', 'Python、SQL、JavaScript、API、自動化'],
          ['產品思維', '使用者需求、流程設計、務實迭代'],
          ['工作方法', '結構化思考、主動負責、清楚溝通、適應力']
        ],
        credential: '已通過 CISA 考試',
        credentialNote: '認證申請進行中',
        scroll: '往下閱讀三段經歷'
      },
      chapters: [
        {
          id: 'pwc', number: '01', company: 'PwC Taiwan', period: '審計 · 資深審計員', icon: 'audit',
          overline: '從內部理解商業如何運作', title: ['先理解', '再改善'],
          statement: '審計訓練我不只看數字，也追查證據、理解流程，並清楚說明風險為何重要。',
          hardLabel: '專業能力', hard: ['財務審計', '風險與控制', '流程分析', '資料驗證'],
          softLabel: '工作方式', soft: ['專業判斷', '注重細節', '利害關係人溝通', '壓力下保持穩定'],
          takeaway: '可靠的答案，始於正確的問題。'
        },
        {
          id: 'mimir', number: '02', company: 'The Mimir', period: '軟體新創 · 產品工程', icon: 'code',
          overline: '在方向持續變化時動手打造', title: ['快速學習', '清楚建構'],
          statement: '在軟體新創，我把新的技術概念做成真正可用的產品，並依照使用者實際學習與操作的方式調整功能。',
          hardLabel: '技術能力', hard: ['全端開發', 'AI 整合', 'API 與雲端', '產品迭代'],
          softLabel: '工作方式', soft: ['快速學習', '端到端負責', '靈活解題', '跨職能協作'],
          takeaway: '學習、測試、修正，讓想法持續前進。'
        },
        {
          id: 'madison', number: '03', company: 'Madison Davis', period: '金融科技 · 現職', icon: 'workflow',
          overline: '讓兩種背景真正結合', title: ['連結情境', '建立可靠性'],
          statement: '現在，我結合金融情境與軟體工程，自動化貸款與風險相關流程，讓複雜作業更容易執行與理解。',
          hardLabel: '技術能力', hard: ['流程自動化', '金融資料', '系統整合', '流程設計'],
          softLabel: '工作方式', soft: ['商業與技術轉譯', '系統思考', '優先順序判斷', '信任與責任感'],
          takeaway: '最好的系統，同時理解工作，也理解使用它的人。'
        }
      ],
      connect: '繼續交流'
    },
    ja: {
      overview: {
        eyebrow: '監査 · プロダクト · 金融テクノロジー',
        title: ['ビジネスを理解', '技術を活用', '着実に実現'],
        lead: '監査で培った判断力、スタートアップで磨いた適応力、金融業務を安定した仕組みに変える実行力を組み合わせています。',
        note: '使うツールが変わるたびに、仕事の進め方も強くなりました。',
        capabilityLabel: 'すべての経験に共通する力',
        capabilities: [
          ['ビジネスとリスク', '背景、統制、証拠、金融プロセス'],
          ['ソフトウェアとデータ', 'Python、SQL、JavaScript、API、自動化'],
          ['プロダクト思考', '利用者のニーズ、業務設計、実践的な改善'],
          ['仕事の進め方', '構造的思考、主体性、明確な対話、適応力']
        ],
        credential: 'CISA 試験合格',
        credentialNote: '認定申請を準備中',
        scroll: '三つの経験を見る'
      },
      chapters: [
        {
          id: 'pwc', number: '01', company: 'PwC Taiwan', period: '監査 · シニアアソシエイト', icon: 'audit',
          overline: 'ビジネスを内側から理解する', title: ['理解してから', '改善する'],
          statement: '監査を通して、数字の先にある証拠と業務プロセスをたどり、リスクの意味を明確に伝える力を身につけました。',
          hardLabel: '専門スキル', hard: ['財務監査', 'リスクと統制', '業務分析', 'データ検証'],
          softLabel: '仕事の進め方', soft: ['専門的な判断', '細部への配慮', '関係者との対話', 'プレッシャー下の冷静さ'],
          takeaway: '信頼できる答えは、適切な問いから始まります。'
        },
        {
          id: 'mimir', number: '02', company: 'The Mimir', period: 'ソフトウェアスタートアップ · プロダクト開発', icon: 'code',
          overline: '変化の中で学び、形にする', title: ['素早く学び', '明確に作る'],
          statement: 'ソフトウェアスタートアップでは、新しい技術を実際に使えるプロダクトへ落とし込み、利用者の学び方に合わせて機能を磨きました。',
          hardLabel: '技術スキル', hard: ['フルスタック開発', 'AI 統合', 'API とクラウド', 'プロダクト改善'],
          softLabel: '仕事の進め方', soft: ['学習の速さ', '一貫したオーナーシップ', '柔軟な問題解決', '部門横断の協働'],
          takeaway: '学び、試し、整えることで、アイデアを前へ進めます。'
        },
        {
          id: 'madison', number: '03', company: 'Madison Davis', period: '金融テクノロジー · 現在', icon: 'workflow',
          overline: '二つの専門性をひとつにする', title: ['背景をつなぎ', '信頼性を築く'],
          statement: '現在は金融の知識とソフトウェア開発を組み合わせ、融資とリスクに関わるワークフローを自動化し、複雑な業務をわかりやすく整えています。',
          hardLabel: '技術スキル', hard: ['ワークフロー自動化', '金融データ', 'システム統合', '業務設計'],
          softLabel: '仕事の進め方', soft: ['ビジネスと技術の橋渡し', 'システム思考', '優先順位の判断', '信頼と責任感'],
          takeaway: '強いシステムは、業務と、それを使う人の両方を理解しています。'
        }
      ],
      connect: 'つながる'
    },
    es: {
      overview: {
        eyebrow: 'Auditoría · Producto · Tecnología financiera',
        title: ['Visión de negocio', 'Alcance técnico', 'Ejecución práctica'],
        lead: 'Combino el criterio de auditoría, la adaptabilidad de una startup y la disciplina necesaria para crear flujos financieros confiables.',
        note: 'Las herramientas cambiaron. Mi forma de trabajar se hizo más sólida.',
        capabilityLabel: 'Capacidades presentes en cada etapa',
        capabilities: [
          ['Negocio y riesgo', 'Contexto, controles, evidencia y procesos financieros'],
          ['Software y datos', 'Python, SQL, JavaScript, APIs y automatización'],
          ['Pensamiento de producto', 'Necesidades del usuario, diseño de flujos e iteración'],
          ['Forma de trabajar', 'Pensamiento estructurado, autonomía, claridad y adaptación']
        ],
        credential: 'Examen CISA aprobado',
        credentialNote: 'Solicitud de certificación en proceso',
        scroll: 'Explorar las tres etapas'
      },
      chapters: [
        {
          id: 'pwc', number: '01', company: 'PwC Taiwan', period: 'AUDITORÍA · SENIOR ASSOCIATE', icon: 'audit',
          overline: 'Entender el negocio desde dentro', title: ['Comprender', 'antes de mejorar'],
          statement: 'La auditoría me enseñó a mirar más allá de las cifras: seguir la evidencia, entender el proceso y explicar por qué importa el riesgo.',
          hardLabel: 'Herramientas profesionales', hard: ['Auditoría financiera', 'Riesgos y controles', 'Análisis de procesos', 'Validación de datos'],
          softLabel: 'Cómo trabajé', soft: ['Criterio profesional', 'Atención al detalle', 'Comunicación con equipos', 'Calma bajo presión'],
          takeaway: 'Una respuesta confiable comienza con la pregunta correcta.'
        },
        {
          id: 'mimir', number: '02', company: 'The Mimir', period: 'STARTUP DE SOFTWARE · PRODUCT ENGINEERING', icon: 'code',
          overline: 'Construir mientras cambia el camino', title: ['Aprender rápido', 'Construir con claridad'],
          statement: 'En una startup convertí conceptos técnicos nuevos en un producto funcional, ajustando cada función a la forma real en que las personas aprenden y la utilizan.',
          hardLabel: 'Herramientas técnicas', hard: ['Desarrollo full-stack', 'Integración de IA', 'APIs y nube', 'Iteración de producto'],
          softLabel: 'Cómo trabajé', soft: ['Agilidad para aprender', 'Responsabilidad integral', 'Ingenio práctico', 'Colaboración interdisciplinaria'],
          takeaway: 'Aprender, probar y ajustar convierte una idea en progreso.'
        },
        {
          id: 'madison', number: '03', company: 'Madison Davis', period: 'TECNOLOGÍA FINANCIERA · ACTUALIDAD', icon: 'workflow',
          overline: 'Unir las dos perspectivas', title: ['Conectar contexto', 'Crear confiabilidad'],
          statement: 'Hoy combino el contexto financiero con la ingeniería de software para automatizar flujos de préstamos y riesgo y facilitar operaciones complejas.',
          hardLabel: 'Herramientas técnicas', hard: ['Automatización de flujos', 'Datos financieros', 'Integración de sistemas', 'Diseño de procesos'],
          softLabel: 'Cómo trabajo', soft: ['Traducción entre negocio y tecnología', 'Pensamiento sistémico', 'Priorización', 'Confianza y responsabilidad'],
          takeaway: 'Los mejores sistemas entienden el trabajo y también a las personas que lo realizan.'
        }
      ],
      connect: 'Conectar'
    }
  })[locale] || null;

  if (!copy) return;
  const updated = {"en": ["CISA certified", "View credential on Credly", "Selected work", "Explore my work", "Banking & Financial Systems", "Financial judgment and software development, brought together through experience in PwC audit, learning technology and banking systems.", [["CECL · A workflow people can run", "A shared CECL workflow brings preparation, checks and review together, with guidance that enables colleagues to operate it independently.", "Role: Initiated and led development"], ["IFRS 9 · Estimates on demand", "On-demand reserve forecasting gives Finance access to future estimates alongside the monthly head-office model process.", "Role: Designed and developed forecasting"], ["The Mimir · AI in a working product", "AI-generated questions, assessment and speech transcription support everyday learning within a production platform.", "Role: Delivered backend services and AI features"], ["Applybook · From need to product", "Reusable experience content, tailored résumés, application tracking and interview stories come together in one workspace, with PDF export and user-level data isolation.", "Role: Founder & full-stack developer"]]], "zh-Hant": ["已取得 CISA 認證", "在 Credly 查看認證", "精選成果", "瀏覽我的作品", "銀行與金融系統", "財務判斷與軟體開發，在 PwC 審計、學習科技與銀行系統的實務經驗中交會。", [["CECL · 讓同事能獨立操作的流程", "共同的 CECL 流程整合資料準備、檢查與覆核，搭配清楚的操作指引，讓同事能獨立執行。", "負責：主動發起並主導開發"], ["IFRS 9 · 隨需取得準備金預估", "隨需預估功能讓財務團隊能估算未來準備金，與每月總行正式模型流程並行。", "負責：預估功能設計與開發"], ["The Mimir · 把 AI 做進正式產品", "AI 題目生成、評估與語音轉錄，融入正式學習平台的日常使用體驗。", "負責：後端服務與 AI 功能交付"], ["Applybook · 從需求到完整產品", "經歷內容庫、客製履歷、求職追蹤與面試故事，整合於同一個工作空間，並支援 PDF 匯出與使用者資料隔離。", "角色：創辦人暨全端開發者"]]], "ja": ["CISA 認定取得", "Credly で認定を確認", "主な実績", "実績を見る", "銀行・金融システム", "PwC での監査、学習サービス、銀行システムの実務経験が、財務の判断力とソフトウェア開発をつないでいます。", [["CECL · 同僚が運用できる仕組み", "共通の CECL ワークフローに準備・検証・承認を集約。操作ガイドとともに、同僚が独立して運用できる仕組みです。", "担当：企画提案・開発の主導"], ["IFRS 9 · 必要な時に引当金を予測", "必要な時に将来の引当金を見積もれる機能。毎月の本店モデルのプロセスと並行して財務部門を支えます。", "担当：予測機能の設計・開発"], ["The Mimir · 製品に組み込む AI", "AI による問題生成・評価と音声文字起こしを、稼働中の学習プラットフォームに組み込んだ機能です。", "担当：バックエンド・AI 機能の実装"], ["Applybook · ニーズから製品へ", "経歴のコンテンツ、応募別の履歴書、応募管理、面接エピソードを一つの場所に集約。PDF 出力と利用者ごとのデータ分離にも対応しています。", "役割：創業者・フルスタック開発者"]]], "es": ["Certificación CISA obtenida", "Ver credencial en Credly", "Trabajo seleccionado", "Explorar mi trabajo", "Sistemas bancarios y financieros", "El criterio financiero y el desarrollo de software se encuentran en una trayectoria que abarca auditoría en PwC, tecnología educativa y sistemas bancarios.", [["CECL · Un proceso que el equipo puede operar", "Un flujo CECL compartido reúne preparación, validaciones y revisión, con guías que permiten al equipo operarlo de forma independiente.", "Contribución: iniciativa y liderazgo del desarrollo"], ["IFRS 9 · Estimaciones cuando se necesitan", "La previsión de reservas bajo demanda permite a Finanzas acceder a estimaciones futuras en paralelo al proceso mensual del modelo de la sede central.", "Contribución: diseño y desarrollo de previsiones"], ["The Mimir · IA dentro de un producto", "La generación de preguntas, la evaluación con IA y la transcripción de voz forman parte de la experiencia cotidiana de una plataforma educativa en producción.", "Contribución: servicios backend y funciones de IA"], ["Applybook · De la necesidad al producto", "Contenido profesional reutilizable, currículums adaptados, candidaturas e historias de entrevista se conectan en un solo espacio, con exportación PDF y aislamiento de datos por usuario.", "Rol: fundadora y desarrolladora full-stack"]]]}[locale];
  copy.overview.credential = updated[0];
  copy.overview.credentialNote = updated[1];
  copy.overview.capabilityLabel = updated[2];
  copy.overview.capabilities = updated[6];
  copy.overview.scroll = updated[3];
  copy.overview.lead = updated[5];
  copy.chapters[2].company = 'Madison-Davis, LLC';
  copy.chapters[2].period = updated[4];
  const chapterStatements = {"en": ["PwC audit work covered financial reporting, accounting estimates, internal controls and due diligence. Responsibilities included leading engagements, tracing evidence and explaining findings to client management.", "Production learning features connected backend services, AI assessment and the needs of learners and staff. Contributions spanned implementation, integration and improvements to the user experience.", "Banking workflows bring financial context and software together. Contributions include initiating CECL automation, developing separate IFRS 9 forecasting, and coordinating validation and colleague adoption."], "zh-Hant": ["PwC 的審計工作涵蓋財報、會計估計、內控與盡職調查。負責帶領專案、追查證據，並向客戶管理階層說明發現與建議。", "正式平台的學習功能連結後端服務、AI 評估與師生需求。負責功能實作、整合，以及使用體驗的持續改善。", "銀行流程結合金融情境與軟體開發。負責發起 CECL 自動化、開發獨立的 IFRS 9 預估功能，並協調驗證與同事使用交接。"], "ja": ["PwC での監査業務は、財務報告、会計上の見積り、内部統制、デューデリジェンスを対象としていました。案件の主導、証拠の検証、顧客経営陣への説明を担当しました。", "学習機能はバックエンド、AI 評価、学習者とスタッフのニーズをつなぎます。機能の実装・統合と利用体験の改善を担当しました。", "金融業務の理解と開発を組み合わせ、CECL 自動化の提案、独立した IFRS 9 予測機能の開発、検証や同僚への引き継ぎを担当しました。"], "es": ["El trabajo en PwC abarcó información financiera, estimaciones contables, controles internos y diligencia debida. Las responsabilidades incluyeron liderar encargos, revisar evidencia y comunicar hallazgos a la dirección del cliente.", "Las funciones educativas conectan servicios backend, evaluación con IA y necesidades de estudiantes y personal. La contribución incluyó implementación, integración y mejoras en la experiencia de uso.", "Los procesos bancarios combinan contexto financiero y software. La contribución incluye iniciar la automatización CECL, desarrollar previsiones IFRS 9 independientes y coordinar la validación y adopción por el equipo."]}[locale];
  copy.chapters.forEach((chapter, index) => { chapter.statement = chapterStatements[index]; });



  const sequenceCopy = {"en": ["Financial judgment in practice", "Audit engagements connected financial reporting, accounting estimates and internal controls with clear recommendations to client management.", "Role: Led audit and advisory engagements", "CECL workflow automation and separate IFRS 9 forecasting support preparation, review and on-demand reserve estimates.", "Role: Initiated CECL development; designed IFRS 9 forecasting", "Independent product", ["From experience", "to product"], ["Content library", "Tailored résumés", "Application tracking", "Interview stories"], ["Product design", "Full-stack delivery", "Data isolation", "Deployment"]], "zh-Hant": ["實務中的財務判斷", "審計專案連結財報、會計估計與內控，並向客戶管理階層提出清楚的發現與建議。", "負責：帶領審計與顧問專案", "CECL 流程自動化支援資料準備與覆核；獨立的 IFRS 9 功能提供隨需準備金預估。", "負責：發起 CECL 開發；設計 IFRS 9 預估功能", "自主開發產品", ["從實際需求", "到完整產品"], ["經歷內容庫", "客製履歷", "求職追蹤", "面試故事"], ["產品設計", "全端交付", "資料隔離", "部署"]], "ja": ["実務で培う財務判断", "財務報告、会計上の見積り、内部統制を検証し、顧客経営陣へ発見事項と提言を伝える監査業務。", "担当：監査・アドバイザリー案件の主導", "CECL の自動化で準備とレビューを支援。独立した IFRS 9 機能により、必要な時に引当金を予測できます。", "担当：CECL 開発の提案・主導、IFRS 9 予測の設計", "自主開発プロダクト", ["ニーズから", "製品へ"], ["経歴コンテンツ", "応募別の履歴書", "応募管理", "面接エピソード"], ["製品設計", "フルスタック開発", "データ分離", "デプロイ"]], "es": ["Criterio financiero en la práctica", "Los encargos conectaron información financiera, estimaciones contables y controles internos con recomendaciones claras para la dirección del cliente.", "Contribución: liderazgo de encargos de auditoría y asesoría", "La automatización CECL facilita preparación y revisión; una función IFRS 9 independiente permite estimar reservas bajo demanda.", "Contribución: iniciativa CECL y diseño de previsiones IFRS 9", "Producto independiente", ["De la necesidad", "al producto"], ["Contenido reutilizable", "Currículums adaptados", "Candidaturas", "Historias de entrevista"], ["Diseño de producto", "Desarrollo full-stack", "Aislamiento de datos", "Despliegue"]]}[locale];
  const originalCases = copy.overview.capabilities;
  copy.overview.capabilities = [
    ['PwC · ' + sequenceCopy[0], sequenceCopy[1], sequenceCopy[2]],
    originalCases[2],
    ['Madison-Davis · CECL & IFRS 9', sequenceCopy[3], sequenceCopy[4]],
    originalCases[3]
  ];
  copy.chapters.push({
    id: 'applybook', number: '04', company: 'Applybook', period: sequenceCopy[5],
    icon: 'code', overline: originalCases[3][2], title: sequenceCopy[6],
    statement: originalCases[3][1], hardLabel: copy.chapters[1].hardLabel,
    hard: sequenceCopy[7], softLabel: copy.chapters[1].softLabel,
    soft: sequenceCopy[8], takeaway: originalCases[3][2]
  });

  // Traditional Chinese is written for Taiwanese readers, independently of English phrasing.
  if (locale === 'zh-Hant') {
    Object.assign(copy.overview, {
      eyebrow: '審計 · 產品 · 金融科技',
      title: ['財務專業', '× 軟體開發'],
      lead: '從審計、軟體新創到金融領域，結合風險判斷與開發經驗，將業務需求轉化為實際可用的系統。',
      note: '跨越不同領域，持續累積分析問題、溝通協調與改善流程的能力。',
      capabilityLabel: '精選經歷與作品',
      capabilities: [
        ['PwC · 審計與風險評估', '從財報、會計估計與內部控制辨識風險，以查核證據支持專業判斷。', '負責查核規劃、執行與客戶溝通'],
        ['The Mimir · 學習平台開發', '將 AI 出題、評估與語音轉錄整合至學習平台，支援實際教學與使用需求。', '參與後端開發與功能整合'],
        ['Madison-Davis · 財務流程改善', '主導 CECL 資料流程自動化，另開發 IFRS 9 準備金預估功能，支援財務團隊的日常作業與分析。', '從需求釐清、系統開發到操作流程設計'],
        ['Applybook · 求職管理工具', '整合履歷素材、版本管理、應徵進度與面試故事，讓求職準備更有條理。', '獨立規劃、開發與維護']
      ],
      credential: '已取得 CISA 認證',
      credentialNote: '查看數位證書',
      scroll: '探索工作經歷與作品'
    });
    const chapters = [
      {
        period: '審計 · 資深審計員', overline: '從財務資訊辨識企業風險',
        title: ['風險評估', '× 專業判斷'],
        statement: '在 PwC 負責財報查核，涵蓋 IFRS、會計估計與內部控制，並參與盡職調查。透過查核證據釐清風險，與客戶討論發現的問題，提出有依據的判斷。',
        hard: ['財報查核', '風險評估', '內控檢視', '盡職調查'],
        soft: ['專業判斷', '細節掌握', '溝通協調', '時程管理'],
        takeaway: '以證據支持判斷，清楚說明風險與影響。'
      },
      {
        period: '軟體新創 · 產品開發', overline: '將學習需求轉化為產品功能',
        title: ['軟體開發', '× 產品應用'],
        statement: '在 The Mimir 參與學習平台的後端開發，整合 AI 題目生成、評估與語音轉錄功能。與團隊釐清使用情境，將新技術融入既有產品，持續調整功能與使用體驗。',
        hard: ['後端開發', 'AI 功能整合', '系統串接', '功能測試'],
        soft: ['快速學習', '團隊協作', '問題分析', '主動負責'],
        takeaway: '從使用需求出發，讓技術成為實際可用的功能。'
      },
      {
        period: '銀行業務 · 財務系統', overline: '以財務經驗改善作業流程',
        title: ['財務分析', '× 流程整合'],
        statement: '主動發起並主導 CECL 資料流程自動化，整合資料檢查、修正紀錄與覆核步驟，讓財務團隊能獨立操作。另設計 IFRS 9 準備金預估功能，供財務團隊按需求進行估算，與每月總行正式模型流程並行。',
        hard: ['財務分析', '流程設計', '資料驗證', '系統整合'],
        soft: ['需求釐清', '跨部門協調', '全局思考', '持續改善'],
        takeaway: '兼顧財務需求與覆核機制，讓流程更清楚、作業更順暢。'
      },
      {
        period: '個人作品 · 求職管理工具', overline: '從自身需求出發，完成一項產品',
        title: ['需求探索', '× 產品實作'],
        statement: '獨立打造 Applybook，將履歷素材、客製版本、應徵紀錄與面試故事集中管理，並支援 PDF 匯出。從功能規劃、介面設計到系統開發與部署，也處理不同使用者之間的資料隔離。',
        hard: ['全端開發', '介面設計', '資料管理', '部署維護'],
        soft: ['需求探索', '自主規劃', '使用者思維', '持續改進'],
        takeaway: '將日常遇到的問題，逐步做成可持續使用的工具。'
      }
    ];
    chapters.forEach((chapter, index) => Object.assign(copy.chapters[index], chapter, {
      hardLabel: '專業能力', softLabel: '工作特質'
    }));
  }

  // Locale-specific editorial copy: preserve facts without mirroring English sentence structure.
  const editorialCopy = {
  "en": {
    "overview": {
      "title": [
        "Financial insight",
        "Software expertise"
      ],
      "lead": "Experience in PwC audit, software startups and banking brings financial judgment and hands-on development together—turning business needs into useful systems.",
      "note": "A consistent approach across different fields: assess the risk, clarify the need and build with care.",
      "capabilityLabel": "Selected experience & projects",
      "scroll": "Explore experience & projects",
      "capabilities": [
        [
          "PwC · Audit & risk",
          "Financial reporting, accounting estimates and internal controls examined through evidence-based audit work.",
          "Led audit planning, execution and client communication"
        ],
        [
          "The Mimir · Learning technology",
          "AI-generated questions, assessment and speech transcription integrated into a live learning platform.",
          "Contributed backend services and feature integrations"
        ],
        [
          "Madison-Davis · Financial workflows",
          "CECL automation and a separate IFRS 9 forecasting tool support the finance team’s preparation, review and analysis.",
          "Initiated and led CECL development; designed IFRS 9 forecasting"
        ],
        [
          "Applybook · A product of my own",
          "Résumé content, tailored versions, applications and interview stories organized in one workspace.",
          "Independently designed, developed and maintained"
        ]
      ]
    },
    "chapters": [
      {
        "overline": "A clear view of business risk",
        "title": [
          "Assess risk",
          "Exercise judgment"
        ],
        "statement": "At PwC, I led financial audit work covering IFRS, accounting estimates and internal controls, and contributed to due diligence. Responsibilities included gathering evidence, discussing findings with clients and forming well-supported conclusions.",
        "hard": [
          "Financial reporting",
          "Risk assessment",
          "Internal controls",
          "Due diligence"
        ],
        "soft": [
          "Professional judgment",
          "Attention to detail",
          "Client communication",
          "Time management"
        ],
        "takeaway": "Sound judgment rests on evidence and a clear explanation of the risks."
      },
      {
        "period": "SOFTWARE STARTUP · PRODUCT DEVELOPMENT",
        "overline": "From learning needs to working features",
        "title": [
          "Develop software",
          "Shape the product"
        ],
        "statement": "At The Mimir, I contributed to backend development for a live learning platform, integrating AI question generation, assessment and speech transcription. Working with the team, I helped clarify user needs and refine features within the existing product.",
        "hard": [
          "Backend development",
          "AI feature integration",
          "System integration",
          "Feature testing"
        ],
        "soft": [
          "Learning agility",
          "Team collaboration",
          "Problem solving",
          "Initiative"
        ],
        "takeaway": "Useful technology starts with understanding how people will use it."
      },
      {
        "overline": "Financial knowledge put to work",
        "title": [
          "Financial insight",
          "Better workflows"
        ],
        "statement": "My work on CECL began with proposing and leading workflow automation, bringing data checks, correction logs and review steps into a process the finance team can run independently. A separate project involved designing IFRS 9 forecasting so the finance team can estimate future reserves on demand, alongside the monthly head-office model process.",
        "hard": [
          "Financial analysis",
          "Workflow design",
          "Data validation",
          "System integration"
        ],
        "soft": [
          "Clarifying requirements",
          "Cross-team coordination",
          "Systems thinking",
          "Continuous improvement"
        ],
        "takeaway": "Clear workflows support both everyday finance work and the reviews it depends on."
      },
      {
        "period": "INDEPENDENT PROJECT · JOB SEARCH TOOL",
        "overline": "An everyday need, developed into a product",
        "title": [
          "Explore a need",
          "Build a product"
        ],
        "statement": "Applybook is a product I designed and built independently to organize résumé content, tailored versions, applications and interview stories, with PDF export. Work spans product planning, interface design, development and deployment, including keeping each user’s data separate.",
        "hard": [
          "Full-stack development",
          "Interface design",
          "Data management",
          "Deployment & maintenance"
        ],
        "soft": [
          "Needs discovery",
          "Self-directed planning",
          "User-centered thinking",
          "Iterative improvement"
        ],
        "takeaway": "A practical tool shaped by the work it helps people do."
      }
    ]
  },
  "ja": {
    "overview": {
      "eyebrow": "監査 · プロダクト開発 · 金融技術",
      "title": [
        "財務の知見",
        "システム開発"
      ],
      "lead": "PwC での監査、スタートアップでの開発、銀行の財務業務。その経験を活かし、業務上の課題を、現場で使えるシステムへとつなげています。",
      "note": "分野が変わっても、リスクを見極め、課題を整理し、改善につなげる姿勢は変わりません。",
      "capabilityLabel": "主な経験と開発実績",
      "scroll": "経歴と開発実績を見る",
      "credential": "CISA 認定取得",
      "credentialNote": "デジタル認定証を見る",
      "capabilities": [
        [
          "PwC · 監査とリスク評価",
          "財務報告、会計上の見積り、内部統制を検証し、監査証拠に基づいてリスクを評価。",
          "担当：監査の計画・実施、クライアントとの調整"
        ],
        [
          "The Mimir · 学習サービス開発",
          "AI による問題生成・評価と音声の文字起こしを、運用中の学習サービスに実装。",
          "担当：バックエンド開発、機能の組み込み"
        ],
        [
          "Madison-Davis · 財務業務の改善",
          "CECL の業務自動化と、別途開発した IFRS 9 の引当金予測機能で、財務チームの日常業務と分析を支援。",
          "担当：CECL 開発の提案・主導、IFRS 9 予測機能の設計"
        ],
        [
          "Applybook · 求職活動の管理ツール",
          "経歴の素材、応募先別の履歴書、応募状況、面接で伝えるエピソードを一か所で管理。",
          "個人で企画・開発・保守"
        ]
      ]
    },
    "chapters": [
      {
        "period": "監査 · シニアアソシエイト",
        "overline": "財務情報からリスクを見極める",
        "title": [
          "リスクを見極める",
          "根拠をもって判断"
        ],
        "statement": "PwC では財務諸表監査を担当し、IFRS、会計上の見積り、内部統制を検証。デューデリジェンスにも携わりました。監査証拠からリスクを整理し、クライアントと論点を確認しながら、根拠のある判断につなげました。",
        "hard": [
          "財務諸表監査",
          "リスク評価",
          "内部統制の検証",
          "デューデリジェンス"
        ],
        "soft": [
          "専門的な判断力",
          "細部への注意",
          "関係者との調整",
          "スケジュール管理"
        ],
        "takeaway": "証拠をもとに判断し、リスクとその影響をわかりやすく伝える。"
      },
      {
        "period": "スタートアップ · 製品開発",
        "overline": "学習のニーズを機能にする",
        "title": [
          "技術を活かす",
          "使える機能にする"
        ],
        "statement": "The Mimir では、学習サービスのバックエンド開発に参加。AI による問題生成・評価と音声の文字起こしを組み込みました。チームで利用場面を整理し、既存のサービスに合う形で機能を実装・改善しました。",
        "hard": [
          "バックエンド開発",
          "AI 機能の実装",
          "システム連携",
          "機能テスト"
        ],
        "soft": [
          "新しい技術の習得",
          "チームでの協力",
          "課題の分析",
          "主体的な取り組み"
        ],
        "takeaway": "利用する人の目的を理解し、技術を役立つ機能に変える。"
      },
      {
        "period": "銀行業務 · 財務システム",
        "overline": "財務の知見を業務改善に活かす",
        "title": [
          "財務を理解する",
          "業務をつなぐ"
        ],
        "statement": "CECL の業務自動化を提案し、開発を主導。データ検証、修正履歴、レビューを一つの流れにまとめ、財務チームだけで運用できる仕組みを整えました。別途、IFRS 9 の引当金予測機能も設計・開発。財務チームが必要な時に試算でき、本店の月次正式モデルによる処理と並行して利用できます。",
        "hard": [
          "財務分析",
          "業務フロー設計",
          "データ検証",
          "システム連携"
        ],
        "soft": [
          "要件の整理",
          "部門間の調整",
          "全体を捉える視点",
          "継続的な改善"
        ],
        "takeaway": "日々の使いやすさと、確認・レビューのしやすさを両立する。"
      },
      {
        "period": "個人開発 · 求職活動の管理ツール",
        "overline": "自分の課題を、一つのサービスに",
        "title": [
          "ニーズを捉える",
          "自ら形にする"
        ],
        "statement": "Applybook を個人で企画・開発。経歴の素材、応募先別の履歴書、応募状況、面接用のエピソードをまとめて管理し、PDF 出力にも対応しています。機能設計から画面づくり、開発、公開・運用まで担当し、利用者ごとにデータを分離する仕組みも実装しました。",
        "hard": [
          "フルスタック開発",
          "画面設計",
          "データ管理",
          "公開・保守"
        ],
        "soft": [
          "ニーズの把握",
          "自律的な計画",
          "利用者の視点",
          "試行と改善"
        ],
        "takeaway": "日常の課題から出発し、使い続けられるツールへ育てる。"
      }
    ]
  },
  "es": {
    "overview": {
      "eyebrow": "Auditoría · Producto · Tecnología financiera",
      "title": [
        "Criterio financiero",
        "Desarrollo de software"
      ],
      "lead": "Una trayectoria en auditoría en PwC, desarrollo en startups y sistemas bancarios que combina criterio financiero y experiencia técnica para resolver necesidades reales.",
      "note": "En cada etapa, una misma forma de trabajar: evaluar riesgos, aclarar necesidades y mejorar procesos.",
      "capabilityLabel": "Experiencia y proyectos destacados",
      "scroll": "Explorar experiencia y proyectos",
      "credential": "Certificación CISA",
      "credentialNote": "Ver credencial digital",
      "capabilities": [
        [
          "PwC · Auditoría y riesgos",
          "Revisión de información financiera, estimaciones contables y controles internos para evaluar riesgos con base en evidencia.",
          "Responsabilidad: planificación de auditorías, ejecución y comunicación con clientes"
        ],
        [
          "The Mimir · Tecnología educativa",
          "Generación de preguntas con IA, evaluación y transcripción de voz integradas en una plataforma educativa en uso.",
          "Contribución: desarrollo backend e integración de funciones"
        ],
        [
          "Madison-Davis · Procesos financieros",
          "La automatización de CECL y una herramienta independiente de previsión IFRS 9 apoyan la preparación, revisión y análisis del equipo financiero.",
          "Responsabilidad: impulsar y liderar CECL; diseñar la previsión IFRS 9"
        ],
        [
          "Applybook · Un producto propio",
          "Contenido para currículums, versiones adaptadas, candidaturas y ejemplos para entrevistas organizados en un solo lugar.",
          "Diseño, desarrollo y mantenimiento independientes"
        ]
      ]
    },
    "chapters": [
      {
        "period": "AUDITORÍA · SENIOR ASSOCIATE",
        "overline": "Entender las cifras y evaluar el riesgo",
        "title": [
          "Evaluar riesgos",
          "Aplicar criterio"
        ],
        "statement": "En PwC, dirigí trabajos de auditoría financiera que abarcaban IFRS, estimaciones contables y controles internos, y participé en procesos de debida diligencia. El trabajo incluía reunir evidencia, analizar los hallazgos con los clientes y formular conclusiones fundamentadas.",
        "hard": [
          "Auditoría financiera",
          "Evaluación de riesgos",
          "Control interno",
          "Debida diligencia"
        ],
        "soft": [
          "Criterio profesional",
          "Atención al detalle",
          "Comunicación con clientes",
          "Gestión del tiempo"
        ],
        "takeaway": "Fundamentar las conclusiones y explicar con claridad los riesgos y sus implicaciones."
      },
      {
        "period": "STARTUP DE SOFTWARE · DESARROLLO DE PRODUCTO",
        "overline": "De las necesidades educativas a funciones útiles",
        "title": [
          "Desarrollar software",
          "Dar forma al producto"
        ],
        "statement": "En The Mimir, participé en el desarrollo backend de una plataforma educativa, integrando generación de preguntas con IA, evaluación y transcripción de voz. En colaboración con el equipo, definí necesidades de uso y adapté las funciones al producto existente.",
        "hard": [
          "Desarrollo backend",
          "Integración de IA",
          "Integración de sistemas",
          "Pruebas funcionales"
        ],
        "soft": [
          "Aprendizaje ágil",
          "Trabajo en equipo",
          "Análisis de problemas",
          "Iniciativa"
        ],
        "takeaway": "La tecnología aporta valor cuando responde a una necesidad de uso concreta."
      },
      {
        "period": "BANCA · SISTEMAS FINANCIEROS",
        "overline": "Aplicar la experiencia financiera a los procesos",
        "title": [
          "Análisis financiero",
          "Procesos conectados"
        ],
        "statement": "Propuse y lideré la automatización de CECL, integrando controles de datos, registros de correcciones y revisiones en un proceso que el equipo financiero puede gestionar de forma autónoma. Por separado, diseñé y desarrollé una función de previsión IFRS 9 para que ese equipo estime provisiones cuando lo necesite, en paralelo al proceso mensual del modelo oficial de la sede central.",
        "hard": [
          "Análisis financiero",
          "Diseño de procesos",
          "Validación de datos",
          "Integración de sistemas"
        ],
        "soft": [
          "Definición de requisitos",
          "Coordinación entre equipos",
          "Visión de conjunto",
          "Mejora continua"
        ],
        "takeaway": "Facilitar el trabajo diario sin perder de vista los controles y la revisión."
      },
      {
        "period": "PROYECTO PROPIO · GESTIÓN DE LA BÚSQUEDA DE EMPLEO",
        "overline": "Una necesidad cotidiana convertida en producto",
        "title": [
          "Identificar necesidades",
          "Crear soluciones"
        ],
        "statement": "Diseñé y desarrollé Applybook para organizar contenido profesional, currículums adaptados, candidaturas y ejemplos para entrevistas, con exportación a PDF. El trabajo abarca la planificación, la interfaz, el desarrollo y la puesta en marcha, incluida la separación de los datos de cada usuario.",
        "hard": [
          "Desarrollo full-stack",
          "Diseño de interfaces",
          "Gestión de datos",
          "Despliegue y mantenimiento"
        ],
        "soft": [
          "Identificación de necesidades",
          "Planificación autónoma",
          "Enfoque en el usuario",
          "Mejora iterativa"
        ],
        "takeaway": "Crear una herramienta útil a partir de una necesidad real y seguir mejorándola."
      }
    ]
  }
}[locale];
  if (editorialCopy) {
    Object.assign(copy.overview, editorialCopy.overview);
    editorialCopy.chapters.forEach((chapter, index) => Object.assign(copy.chapters[index], chapter, {
      hardLabel: { en: "Professional skills", ja: "専門スキル", es: "Competencias técnicas" }[locale],
      softLabel: { en: "Ways of working", ja: "仕事で大切にしていること", es: "Forma de trabajar" }[locale]
    }));
  }

  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const iconPaths = {
    audit: 'M4 10v7h3v-7H4Zm6 0v7h4v-7h-4Zm7 0v7h3v-7h-3ZM2 22h20v-3H2v3ZM12 2 2 7v2h20V7L12 2Z',
    code: 'm8.7 16.6-1.4 1.4L1.3 12l6-6 1.4 1.4L4.1 12l4.6 4.6Zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6 6-6 6-1.4-1.4Z',
    workflow: 'M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm2-9h7a3 3 0 0 1 3 3v3h-2V9a1 1 0 0 0-1-1H8V6Zm0 11h5v2H8v-2Z',
    linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128Zm1.782 13.019H3.555V9H7.12v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0Z',
    github: 'M12 .297a12 12 0 0 0-3.79 23.388c.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57A12.005 12.005 0 0 0 24 12.297C24 5.67 18.627.297 12 .297Z',
    // Font Awesome Free 5.15.4 fa-link, https://fontawesome.com/license/free
    link: 'M326.612 185.391c59.747 59.809 58.927 155.698.36 214.59-.11.12-.24.25-.36.37l-67.2 67.2c-59.27 59.27-155.699 59.262-214.96 0-59.27-59.26-59.27-155.7 0-214.96l37.106-37.106c9.84-9.84 26.786-3.3 27.294 10.606.648 17.722 3.826 35.527 9.69 52.721 1.986 5.822.567 12.262-3.783 16.612l-13.087 13.087c-28.026 28.026-28.905 73.66-1.155 101.96 28.024 28.579 74.086 28.749 102.325.51l67.2-67.19c28.191-28.191 28.073-73.757 0-101.83-3.701-3.694-7.429-6.564-10.341-8.569a16.037 16.037 0 0 1-6.947-12.606c-.396-10.567 3.348-21.456 11.698-29.806l21.054-21.055c5.521-5.521 14.182-6.199 20.584-1.731a152.482 152.482 0 0 1 20.522 17.197zM467.547 44.449c-59.261-59.262-155.69-59.27-214.96 0l-67.2 67.2c-.12.12-.25.25-.36.37-58.566 58.892-59.387 154.781.36 214.59a152.454 152.454 0 0 0 20.521 17.196c6.402 4.468 15.064 3.789 20.584-1.731l21.054-21.055c8.35-8.35 12.094-19.239 11.698-29.806a16.037 16.037 0 0 0-6.947-12.606c-2.912-2.005-6.64-4.875-10.341-8.569-28.073-28.073-28.191-73.639 0-101.83l67.2-67.19c28.239-28.239 74.3-28.069 102.325.51 27.75 28.3 26.872 73.934-1.155 101.96l-13.087 13.087c-4.35 4.35-5.769 10.79-3.783 16.612 5.864 17.194 9.042 34.999 9.69 52.721.509 13.906 17.454 20.446 27.294 10.606l37.106-37.106c59.271-59.259 59.271-155.699.001-214.959z',
    external: 'M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3Zm5 16H5V5h6V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6h-2v6Z',
    down: 'm12 17.2 6.6-6.6 1.4 1.4-8 8-8-8 1.4-1.4 6.6 6.6V4h2v13.2Z'
  };

  const icon = (name, className = '') => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', name === 'link' ? '0 0 512 512' : '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    if (className) svg.setAttribute('class', className);
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', iconPaths[name]);
    svg.append(path);
    return svg;
  };

  document.querySelectorAll('.story-external-links a').forEach((link) => {
    if (link.querySelector('svg')) return;
    const label = link.textContent.trim().toLowerCase();
    if (label.startsWith('linkedin')) link.prepend(icon('linkedin', 'brand-icon'));
    else if (label.startsWith('github')) link.prepend(icon('github', 'brand-icon'));
    else link.prepend(icon('link', 'brand-icon'));
  });

  const languagePicker = document.querySelector('[data-language-picker]');
  const languageTrigger = document.querySelector('[data-language-trigger]');
  const languageMenu = document.querySelector('[data-language-menu]');
  const closeLanguageMenu = () => {
    if (!languageMenu || !languageTrigger) return;
    languageMenu.hidden = true;
    languageTrigger.setAttribute('aria-expanded', 'false');
    languagePicker?.classList.remove('is-open');
  };
  if (languagePicker && languageTrigger && languageMenu) {
    languageTrigger.addEventListener('click', () => {
      const willOpen = languageMenu.hidden;
      languageMenu.hidden = !willOpen;
      languageTrigger.setAttribute('aria-expanded', String(willOpen));
      languagePicker.classList.toggle('is-open', willOpen);
      if (willOpen) languageMenu.querySelector('.is-active')?.focus();
    });
    document.addEventListener('click', (event) => {
      if (!languagePicker.contains(event.target)) closeLanguageMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || languageMenu.hidden) return;
      closeLanguageMenu();
      languageTrigger.focus();
    });
  }

  const shell = create('div', 'career-profile');
  shell.id = 'profile-top';

  const overview = create('section', 'career-overview reveal-section');
  overview.id = 'career-overview';
  overview.setAttribute('aria-labelledby', 'career-overview-title');
  const overviewCopy = create('div', 'career-overview__copy');
  overviewCopy.append(create('p', 'career-kicker', copy.overview.eyebrow));
  const overviewTitle = create('h1', 'career-overview__title');
  overviewTitle.id = 'career-overview-title';
  copy.overview.title.forEach((line, index) => overviewTitle.append(create('span', index === 1 ? 'is-accent' : '', line)));
  overviewCopy.append(overviewTitle, create('p', 'career-overview__lead', copy.overview.lead), create('p', 'career-overview__note', copy.overview.note));

  const capabilityPanel = create('div', 'career-capabilities');
  capabilityPanel.append(create('p', 'career-capabilities__label', copy.overview.capabilityLabel));
  const capabilityList = create('ol', 'career-capabilities__list');
  copy.overview.capabilities.forEach(([title, detail, role], index) => {
    const item = create('li');
    item.append(create('span', 'career-capabilities__number', String(index + 1).padStart(2, '0')));
    const itemCopy = create('div');
    itemCopy.append(create('strong', '', title), create('p', '', detail));
    if (role) itemCopy.append(create('p', 'career-case-role', role));
    item.append(itemCopy);
    capabilityList.append(item);
  });
  capabilityPanel.append(capabilityList);
  const credential = create('a', 'career-credential');
  credential.href = 'https://www.credly.com/earner/earned/badge/2a2c8c91-d89e-48ce-91d9-72a7ed803751';
  credential.target = '_blank';
  credential.rel = 'noopener noreferrer';
  credential.append(create('span', '', 'CISA'), create('strong', '', copy.overview.credential), create('small', '', copy.overview.credentialNote));
  capabilityPanel.append(credential);
  const scrollCue = create('a', 'career-scroll-cue');
  scrollCue.href = '#career-pwc';
  scrollCue.append(create('span', '', copy.overview.scroll), icon('down', 'material-icon'));
  overview.append(overviewCopy, capabilityPanel, scrollCue);
  shell.append(overview);

  const progress = create('nav', 'career-progress');
  progress.setAttribute('aria-label', copy.overview.scroll);
  copy.chapters.forEach((chapter) => {
    const link = create('a');
    link.href = `#career-${chapter.id}`;
    link.dataset.chapterLink = chapter.id;
    link.setAttribute('aria-label', chapter.company);
    link.append(create('span', '', chapter.number));
    progress.append(link);
  });
  // Navigation follows the natural page flow; no floating shortcut rail.

  const addSkillGroup = (parent, label, values, type) => {
    const group = create('div', `career-skill-group career-skill-group--${type}`);
    group.append(create('p', 'career-skill-group__label', label));
    const list = create('ul');
    values.forEach((value, index) => {
      const item = create('li');
      item.append(create('span', '', String(index + 1).padStart(2, '0')), create('strong', '', value));
      list.append(item);
    });
    group.append(list);
    parent.append(group);
  };

  copy.chapters.forEach((chapter, chapterIndex) => {
    const section = create('section', `career-chapter career-chapter--${chapter.id} reveal-section`);
    section.id = `career-${chapter.id}`;
    section.dataset.careerChapter = chapter.id;
    section.dataset.chapterNumber = chapter.number;
    section.style.setProperty('--chapter-index', chapterIndex);
    section.setAttribute('aria-labelledby', `career-title-${chapter.id}`);

    const meta = create('header', 'career-chapter__meta');
    const company = create('div', 'career-chapter__company');
    company.append(create('strong', '', chapter.company));
    meta.append(company, create('p', '', chapter.period), create('span', 'career-chapter__count', `${chapter.number} / ${String(copy.chapters.length).padStart(2, '0')}`));

    const main = create('div', 'career-chapter__main');
    const narrative = create('div', 'career-chapter__narrative');
    narrative.append(create('p', 'career-kicker', chapter.overline));
    const title = create('h2', 'career-chapter__title');
    title.id = `career-title-${chapter.id}`;
    chapter.title.forEach((line, index) => title.append(create('span', index === 1 ? 'is-accent' : '', line)));
    narrative.append(title, create('p', 'career-chapter__statement', chapter.statement));

    const skills = create('div', 'career-chapter__skills');
    addSkillGroup(skills, chapter.hardLabel, chapter.hard, 'hard');
    addSkillGroup(skills, chapter.softLabel, chapter.soft, 'soft');
    main.append(narrative, skills);

    const footer = create('footer', 'career-chapter__footer');
    footer.append(create('span', '', '—'), create('p', '', chapter.takeaway));
    section.append(meta, main, footer);
    shell.append(section);
  });

  root.replaceChildren(shell);
  root.removeAttribute('tabindex');
  root.setAttribute('aria-label', 'An Lee career profile');
  document.querySelector('.story-logo')?.setAttribute('href', '#profile-top');
  document.querySelector('.story-logo')?.removeAttribute('data-story-jump');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = [...shell.querySelectorAll('.reveal-section')];
  if (reducedMotion) sections.forEach((section) => section.classList.add('is-visible'));
  else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        const chapterId = entry.target.dataset.careerChapter;
        if (chapterId) {
          progress.querySelectorAll('a').forEach((link) => link.classList.toggle('is-active', link.dataset.chapterLink === chapterId));
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });
    sections.forEach((section) => observer.observe(section));
  }
  window.requestAnimationFrame(() => overview.classList.add('is-visible'));
})();
