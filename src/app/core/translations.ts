/**
 * Dictionary map for multi-language translations (English, French, Spanish, Arabic).
 */

export interface TranslationDict {
    title: string;
    description: string;
    author: string;
    presetsLabel: string;
    presetBenford: string;
    presetUniform: string;
    sampleSizeLabel: string;
    analyzingLabel: string;
    genBenfordSource: (size: string) => string;
    genUniformSource: (size: string) => string;
    
    // KPIs
    kpiRecords: string;
    kpiIgnored: string;
    kpiScore: string;
    kpiTest: string;
    kpiChisq: string;
    kpiChisqNoData: string;
    kpiChisqConsistent: string;
    kpiChisqDeviated: string;
    kpiChisqCalc: string;
    kpiChisqCrit: string;
    kpiChisqAccepted: string;
    kpiChisqRejected: string;
    kpiChisqEmpty: string;
    kpiLevelExcellent: string;
    kpiLevelGood: string;
    kpiLevelMarginal: string;
    kpiLevelNonconforming: string;
    kpiLevelNoData: string;

    // Chart
    chartTitle: string;
    chartTheoretical: string;
    chartObserved: string;
    tooltipExpected: (d: number) => string;
    tooltipObserved: (d: number) => string;
    tooltipCount: string;
    tooltipDev: string;

    // Uploader
    uploaderTitle: string;
    uploaderDragH4: string;
    uploaderDragP: string;
    uploaderOr: string;
    uploaderPlaceholder: string;
    uploaderButton: string;
    
    // Format Guide
    guideButtonShow: string;
    guideButtonHide: string;
    guideHeader: string;
    guideCsv: string;
    guideTxt: string;
    guideJson: string;
    guideLedger: string;

    // Explorer
    explorerTitle: string;
    explorerBadge: string;
    explorerDesc: (showing: number, total: string) => string;
    explorerDescEmpty: string;
    explorerHover: string;
    explorerEmpty: string;

    // Table
    tableTitle: string;
    tableDigit: string;
    tableObserved: string;
    tableExpected: string;
    tableDeviation: string;
    tableCount: string;
    tablePct: string;
    tableAbs: string;
    tableStatus: string;
    tableStatusExcellent: string;
    tableStatusNormal: string;
    tableStatusModerate: string;
    tableStatusHigh: string;
    tableNoData: (d: number) => string;

    // Explanations
    infoTitle: string;
    infoP1: string;
    infoP2: string;
    infoInterpretation: string;
    infoInterpretationBody: string;
    infoAppsTitle: string;
    infoApp1: string;
    infoApp2: string;
    infoApp3: string;
}

export const translations: Record<'en' | 'fr' | 'es' | 'ar', TranslationDict> = {
    en: {
        title: "Benford's Law Analyzer",
        description: "Detect fraud, analyze accounting records, and test statistical distributions against the logarithmic First-Digit Law.",
        author: "Ismail Boularbah",
        presetsLabel: "Data Presets:",
        presetBenford: "📈 Benford Dataset",
        presetUniform: "🎲 Uniform Dataset",
        sampleSizeLabel: "Size:",
        analyzingLabel: "Analyzing:",
        genBenfordSource: (size) => `Benford's Law Synthetic Generator (${size} samples)`,
        genUniformSource: (size) => `Uniform Random Generator (${size} samples)`,
        
        kpiRecords: "Dataset Records",
        kpiIgnored: "Ignored (zero/non-numeric):",
        kpiScore: "Conformity Score",
        kpiTest: "Conformity Test",
        kpiChisq: "Chi-Square Test",
        kpiChisqNoData: "No Data",
        kpiChisqConsistent: "Consistent",
        kpiChisqDeviated: "Deviation Significant",
        kpiChisqCalc: "Calculated",
        kpiChisqCrit: "Critical Threshold",
        kpiChisqAccepted: "Accepted: observed digit frequencies are statistically typical.",
        kpiChisqRejected: "Rejected: Frequencies deviate significantly from expected logarithmic curve.",
        kpiChisqEmpty: "Dataset required to compute statistical metrics.",
        kpiLevelExcellent: "Excellent Conformance",
        kpiLevelGood: "Good Conformance",
        kpiLevelMarginal: "Marginal Conformance",
        kpiLevelNonconforming: "Non-conforming",
        kpiLevelNoData: "No Data",

        chartTitle: "First Digit Distributions (%)",
        chartTheoretical: "Theoretical",
        chartObserved: "Observed",
        tooltipExpected: (d) => `Digit ${d} - Theoretical`,
        tooltipObserved: (d) => `Digit ${d} - Observed`,
        tooltipCount: "Count",
        tooltipDev: "Dev",

        uploaderTitle: "Upload Custom Dataset",
        uploaderDragH4: "Drag & Drop Data File",
        uploaderDragP: "Supports CSV, TXT, or JSON formats",
        uploaderOr: "OR",
        uploaderPlaceholder: "Paste numeric ledger data, transactional accounting, census populations, or unformatted text containing digits...",
        uploaderButton: "📝 Analyze Raw Text",

        guideButtonShow: "Format Guide ℹ️",
        guideButtonHide: "Hide Guide",
        guideHeader: "Our engine extracts numbers automatically from any format:",
        guideCsv: "Spreadsheets & CSV: Extracts all raw digits, ignoring headers/text columns.",
        guideTxt: "Plain TXT Lists: Values separated by commas, tabs, spaces, or lines.",
        guideJson: "JSON structures: Parses raw numeric arrays or nested value keys.",
        guideLedger: "Ledgers & Reports: Paste full paragraphs directly; letters are ignored.",

        explorerTitle: "Dataset Explorer",
        explorerBadge: "Active Numbers",
        explorerDesc: (showing, total) => `Showing first ${showing} of ${total} parsed numbers.`,
        explorerDescEmpty: "No active numbers loaded in the dataset.",
        explorerHover: "Full parsed value:",
        explorerEmpty: "Generate or upload data to explore parsed numbers here.",

        tableTitle: "Detailed Frequencies Table",
        tableDigit: "Digit (n)",
        tableObserved: "Observed (Data)",
        tableExpected: "Expected (Benford)",
        tableDeviation: "Deviation",
        tableCount: "Count",
        tablePct: "Percentage",
        tableAbs: "Absolute",
        tableStatus: "Status",
        tableStatusExcellent: "Excellent",
        tableStatusNormal: "Normal",
        tableStatusModerate: "Moderate",
        tableStatusHigh: "High",
        tableNoData: (d) => `No data available for digit ${d}`,

        infoTitle: "Understanding Benford's Law",
        infoP1: "Benford's Law, also known as the First-Digit Law, is an empirical observation that in many naturally occurring numerical datasets, the number 1 occurs as the leading significant digit about 30.1% of the time, while 9 appears as the leading significant digit less than 4.6% of the time.",
        infoP2: "Mathematically, the probability P(d) of a leading digit d is logarithmic and calculated as:",
        infoInterpretation: "How to interpret the Conformity Score?",
        infoInterpretationBody: "We calculate the Average Absolute Deviation (AAD) between expected Benford statistics and your dataset's actual percentages. Lower deviations yield a higher Conformity Score.",
        infoAppsTitle: "Real-World Applications:",
        infoApp1: "Financial Audit & Forensic Accounting: Uncover accounting fraud, tax evasion, or falsified ledger records.",
        infoApp2: "Election Verification: Evaluating polling data and election audits.",
        infoApp3: "Scientific Integrity: Validating astronomical, physical, and census metrics."
    },
    fr: {
        title: "Analyseur de Loi de Benford",
        description: "Détectez les fraudes, analysez les registres comptables et testez les distributions statistiques par rapport à la loi logarithmique du premier chiffre.",
        author: "Ismail Boularbah",
        presetsLabel: "Données prédéfinies :",
        presetBenford: "📈 Données Benford",
        presetUniform: "🎲 Données Uniformes",
        sampleSizeLabel: "Taille :",
        analyzingLabel: "Analyse :",
        genBenfordSource: (size) => `Générateur synthétique de la loi de Benford (${size} échantillons)`,
        genUniformSource: (size) => `Générateur aléatoire uniforme (${size} échantillons)`,
        
        kpiRecords: "Registres de données",
        kpiIgnored: "Ignorés (zéro/non numérique) :",
        kpiScore: "Score de conformité",
        kpiTest: "Test de conformité",
        kpiChisq: "Test du Chi-carré",
        kpiChisqNoData: "Pas de données",
        kpiChisqConsistent: "Conforme",
        kpiChisqDeviated: "Écart significatif",
        kpiChisqCalc: "Calculé",
        kpiChisqCrit: "Seuil critique",
        kpiChisqAccepted: "Accepté : les fréquences des chiffres observées sont statistiquement typiques.",
        kpiChisqRejected: "Rejeté : les fréquences s'écartent significativement de la courbe logarithmique.",
        kpiChisqEmpty: "Jeu de données requis pour calculer les métriques statistiques.",
        kpiLevelExcellent: "Excellente conformité",
        kpiLevelGood: "Bonne conformité",
        kpiLevelMarginal: "Conformité marginale",
        kpiLevelNonconforming: "Non conforme",
        kpiLevelNoData: "Pas de données",

        chartTitle: "Distributions du premier chiffre (%)",
        chartTheoretical: "Théorique",
        chartObserved: "Observé",
        tooltipExpected: (d) => `Chiffre ${d} - Théorique`,
        tooltipObserved: (d) => `Chiffre ${d} - Observé`,
        tooltipCount: "Nombre",
        tooltipDev: "Écart",

        uploaderTitle: "Télécharger un jeu de données",
        uploaderDragH4: "Glisser & Déposer un fichier",
        uploaderDragP: "Prend en charge les formats CSV, TXT ou JSON",
        uploaderOr: "OU",
        uploaderPlaceholder: "Coller des données comptables, des populations de recensement ou du texte brut contenant des chiffres...",
        uploaderButton: "📝 Analyser le texte brut",

        guideButtonShow: "Guide de format ℹ️",
        guideButtonHide: "Masquer le guide",
        guideHeader: "Notre moteur extrait automatiquement les nombres de n'importe quel format :",
        guideCsv: "Feuilles de calcul & CSV : Extrait tous les chiffres bruts, en ignorant le texte.",
        guideTxt: "Listes TXT : Valeurs séparées par des virgules, onglets, espaces ou lignes.",
        guideJson: "Structures JSON : Analyse les tableaux numériques ou les clés imbriquées.",
        guideLedger: "Registres & Rapports : Collez directement des paragraphes ; le texte est ignoré.",

        explorerTitle: "Explorateur de données",
        explorerBadge: "Nombres Actifs",
        explorerDesc: (showing, total) => `Affichage des ${showing} premiers sur ${total} nombres extraits.`,
        explorerDescEmpty: "Aucun nombre actif chargé dans le jeu de données.",
        explorerHover: "Valeur brute :",
        explorerEmpty: "Générez ou téléchargez des données pour explorer les nombres ici.",

        tableTitle: "Tableau détaillé des fréquences",
        tableDigit: "Chiffre (n)",
        tableObserved: "Observé (Data)",
        tableExpected: "Attendu (Benford)",
        tableDeviation: "Écart",
        tableCount: "Nombre",
        tablePct: "Pourcentage",
        tableAbs: "Absolu",
        tableStatus: "Statut",
        tableStatusExcellent: "Excellent",
        tableStatusNormal: "Normal",
        tableStatusModerate: "Modéré",
        tableStatusHigh: "Élevé",
        tableNoData: (d) => `Aucune donnée disponible pour le chiffre ${d}`,

        infoTitle: "Comprendre la loi de Benford",
        infoP1: "La loi de Benford, également appelée loi du premier chiffre, est une observation empirique selon laquelle, dans de nombreux jeux de données numériques réels, le chiffre 1 apparaît comme premier chiffre significatif environ 30,1 % du temps, tandis que le chiffre 9 apparaît moins de 4,6 % du temps.",
        infoP2: "Mathématiquement, la probabilité P(d) d'avoir un premier chiffre d est logarithmique :",
        infoInterpretation: "Comment interpréter le score de conformité ?",
        infoInterpretationBody: "Nous calculons l'écart absolu moyen (AAD) entre les statistiques attendues de Benford et les pourcentages réels de votre jeu de données. Des écarts plus faibles donnent un score de conformité plus élevé.",
        infoAppsTitle: "Applications concrètes :",
        infoApp1: "Audit financier & comptabilité judiciaire : Découvrir les fraudes comptables, l'évasion fiscale ou les écritures falsifiées.",
        infoApp2: "Vérification des élections : Évaluer la validité des résultats des scrutins.",
        infoApp3: "Intégrité scientifique : Valider les mesures astronomiques, physiques et démographiques."
    },
    es: {
        title: "Analizador de la Ley de Benford",
        description: "Detecte fraudes, analice registros contables y pruebe distribuciones estadísticas frente a la ley logarítmica del primer dígito.",
        author: "Ismail Boularbah",
        presetsLabel: "Ajustes de datos:",
        presetBenford: "📈 Datos de Benford",
        presetUniform: "🎲 Datos Uniformes",
        sampleSizeLabel: "Tamaño:",
        analyzingLabel: "Analizando:",
        genBenfordSource: (size) => `Generador sintético de la Ley de Benford (${size} muestras)`,
        genUniformSource: (size) => `Generador aleatorio uniforme (${size} muestras)`,
        
        kpiRecords: "Registros de datos",
        kpiIgnored: "Ignorados (cero/no numérico):",
        kpiScore: "Puntuación de conformidad",
        kpiTest: "Prueba de conformidad",
        kpiChisq: "Prueba de Chi-cuadrado",
        kpiChisqNoData: "Sin datos",
        kpiChisqConsistent: "Consistente",
        kpiChisqDeviated: "Desviación significativa",
        kpiChisqCalc: "Calculado",
        kpiChisqCrit: "Umbral crítico",
        kpiChisqAccepted: "Aceptado: las frecuencias de dígitos observadas son estadísticamente típicas.",
        kpiChisqRejected: "Rechazado: las frecuencias se desvían significativamente de la curva logarítmica.",
        kpiChisqEmpty: "Se requiere un conjunto de datos para calcular métricas estadísticas.",
        kpiLevelExcellent: "Excelente conformidad",
        kpiLevelGood: "Buena conformidad",
        kpiLevelMarginal: "Conformidad marginal",
        kpiLevelNonconforming: "No conforme",
        kpiLevelNoData: "Sin datos",

        chartTitle: "Distribuciones del primer dígito (%)",
        chartTheoretical: "Teórico",
        chartObserved: "Observado",
        tooltipExpected: (d) => `Dígito ${d} - Teórico`,
        tooltipObserved: (d) => `Dígito ${d} - Observado`,
        tooltipCount: "Recuento",
        tooltipDev: "Desviación",

        uploaderTitle: "Cargar conjunto de datos",
        uploaderDragH4: "Arrastrar y soltar archivo",
        uploaderDragP: "Soporta formatos CSV, TXT o JSON",
        uploaderOr: "O",
        uploaderPlaceholder: "Pegue datos contables, poblaciones de censos o texto sin formato que contenga números...",
        uploaderButton: "📝 Analizar texto sin formato",

        guideButtonShow: "Guía de formato ℹ️",
        guideButtonHide: "Ocultar guía",
        guideHeader: "Nuestro motor extrae números automáticamente de cualquier formato:",
        guideCsv: "Hojas de cálculo y CSV: Extrae todos los dígitos brutos, ignorando el texto.",
        guideTxt: "Listas TXT: Valores separados por comas, tabulaciones, espacios o líneas.",
        guideJson: "Estructuras JSON: Analiza arreglos numéricos o claves anidadas.",
        guideLedger: "Registros e informes: Pegue párrafos directamente; se ignora el texto.",

        explorerTitle: "Explorador de datos",
        explorerBadge: "Números Activos",
        explorerDesc: (showing, total) => `Mostrando los primeros ${showing} de ${total} números extraídos.`,
        explorerDescEmpty: "No hay números activos cargados en el conjunto de datos.",
        explorerHover: "Valor bruto:",
        explorerEmpty: "Genere o cargue datos para explorar los números aquí.",

        tableTitle: "Tabla detallada de frecuencias",
        tableDigit: "Dígito (n)",
        tableObserved: "Observado (Datos)",
        tableExpected: "Esperado (Benford)",
        tableDeviation: "Desviación",
        tableCount: "Recuento",
        tablePct: "Porcentaje",
        tableAbs: "Absoluto",
        tableStatus: "Estado",
        tableStatusExcellent: "Excelente",
        tableStatusNormal: "Normal",
        tableStatusModerate: "Moderado",
        tableStatusHigh: "Alto",
        tableNoData: (d) => `No hay datos disponibles para el dígito ${d}`,

        infoTitle: "Comprender la Ley de Benford",
        infoP1: "La Ley de Benford, también conocida como la ley del primer dígito, es una observación empírica de que en muchos conjuntos de datos numéricos reales, el número 1 aparece como primer dígito significativo aproximadamente el 30,1% de las veces, mientras que el 9 aparece menos del 4,6% de las veces.",
        infoP2: "Matemáticamente, la probabilidad P(d) de un primer dígito d es logarítmica y se calcula como:",
        infoInterpretation: "¿Cómo interpretar la puntuación de conformidad?",
        infoInterpretationBody: "Calculamos la desviación absoluta media (AAD) entre las estadísticas esperadas de Benford y los porcentajes reales de su conjunto de datos. Las desviaciones más bajas producen una puntuación de conformidad más alta.",
        infoAppsTitle: "Aplicaciones del mundo real:",
        infoApp1: "Auditoría financiera y contabilidad forense: Descubra fraudes contables, evasión fiscal o registros falsificados.",
        infoApp2: "Verificación de elecciones: Evaluar la validez de los resultados electorales.",
        infoApp3: "Integridad científica: Validar mediciones astronómicas, físicas y demográficas."
    },
    ar: {
        title: "محلل قانون بنفورد",
        description: "اكتشف عمليات الاحتيال، وحلل السجلات المحاسبية، واختبر التوزيعات الإحصائية مقابل قانون الرقم الأول اللوغاريتمي.",
        author: "إسماعيل بولرباح",
        presetsLabel: "قوالب البيانات:",
        presetBenford: "📈 بيانات بنفورد",
        presetUniform: "🎲 بيانات موحدة",
        sampleSizeLabel: "الحجم:",
        analyzingLabel: "التحليل الحالي:",
        genBenfordSource: (size) => `مولد قانون بنفورد الاصطناعي (${size} عينة)`,
        genUniformSource: (size) => `المولد العشوائي الموحد (${size} عينة)`,
        
        kpiRecords: "سجلات البيانات",
        kpiIgnored: "المستبعدة (غير عددية/صفرية):",
        kpiScore: "مؤشر المطابقة",
        kpiTest: "اختبار المطابقة",
        kpiChisq: "اختبار مربع كاي (χ²)",
        kpiChisqNoData: "لا توجد بيانات",
        kpiChisqConsistent: "متطابق إحصائياً",
        kpiChisqDeviated: "الانحراف ملحوظ",
        kpiChisqCalc: "المحسوبة",
        kpiChisqCrit: "القيمة الحرجة",
        kpiChisqAccepted: "مقبول: تكرارات الأرقام المرصودة متطابقة إحصائياً مع قانون بنفورد.",
        kpiChisqRejected: "مرفوض: تكرارات الأرقام تنحرف بشكل كبير عن المنحنى اللوغاريتمي المتوقع.",
        kpiChisqEmpty: "مطلوب إدخال بيانات لحساب الاختبارات الإحصائية.",
        kpiLevelExcellent: "مطابقة ممتازة",
        kpiLevelGood: "مطابقة جيدة",
        kpiLevelMarginal: "مطابقة هامشية",
        kpiLevelNonconforming: "غير مطابق",
        kpiLevelNoData: "لا توجد بيانات",

        chartTitle: "توزيعات الرقم الأول (%)",
        chartTheoretical: "النظري",
        chartObserved: "المرصود",
        tooltipExpected: (d) => `الرقم ${d} - النظري`,
        tooltipObserved: (d) => `الرقم ${d} - المرصود`,
        tooltipCount: "العدد",
        tooltipDev: "الانحراف",

        uploaderTitle: "تحميل بيانات مخصصة",
        uploaderDragH4: "اسحب وأسقط ملف البيانات هنا",
        uploaderDragP: "يدعم صيغ CSV أو TXT أو JSON",
        uploaderOr: "أو",
        uploaderPlaceholder: "قم بلصق بيانات الحسابات، أو سجلات التعداد، أو النصوص التي تحتوي على أرقام...",
        uploaderButton: "📝 تحليل النص الخام",

        guideButtonShow: "دليل الصيغ ℹ️",
        guideButtonHide: "إخفاء الدليل",
        guideHeader: "يقوم محركنا باستخراج الأرقام تلقائيًا من أي صيغة:",
        guideCsv: "الجداول وملفات CSV: يستخرج جميع الأرقام الخام، متجاهلاً النصوص والعناوين.",
        guideTxt: "قوائم النصوص TXT: أرقام مفصولة بفواصل، مسافات، أو أسطر جديدة.",
        guideJson: "تراكيب JSON: يقرأ المصفوفات الرقمية أو الحقول المتداخلة.",
        guideLedger: "التقارير والمستندات: الصق الفقرات مباشرة وسيقوم المحرك بتصفية الكلمات.",

        explorerTitle: "مستكشف البيانات",
        explorerBadge: "الأرقام النشطة",
        explorerDesc: (showing, total) => `عرض أول ${showing} من أصل ${total} رقم مستخرج.`,
        explorerDescEmpty: "لا توجد أرقام نشطة في مجموعة البيانات.",
        explorerHover: "القيمة الكاملة:",
        explorerEmpty: "قم بتوليد أو رفع بيانات لاستكشاف الأرقام المستخرجة هنا.",

        tableTitle: "جدول التكرارات التفصيلي",
        tableDigit: "الرقم (n)",
        tableObserved: "المرصود (البيانات)",
        tableExpected: "المتوقع (بنفورد)",
        tableDeviation: "الانحراف",
        tableCount: "العدد",
        tablePct: "النسبة المئوية",
        tableAbs: "المطلق",
        tableStatus: "الحالة",
        tableStatusExcellent: "ممتاز",
        tableStatusNormal: "طبيعي",
        tableStatusModerate: "متوسط",
        tableStatusHigh: "مرتفع",
        tableNoData: (d) => `لا توجد بيانات متاحة للرقم ${d}`,

        infoTitle: "فهم قانون بنفورد",
        infoP1: "قانون بنفورد، المعروف أيضاً بقانون الرقم الأول، هو ملاحظة تجريبية تشير إلى أنه في العديد من مجموعات البيانات الرقمية الطبيعية، يظهر الرقم 1 كرقم رئيسي أول بحوالي 30.1% من الحالات، بينما يظهر الرقم 9 كرقم أول في أقل من 4.6% من الحالات.",
        infoP2: "رياضياً، يتم حساب احتمالية ظهور الرقم الأول d كمعادلة لوغاريتمية:",
        infoInterpretation: "كيف يتم حساب مؤشر المطابقة؟",
        infoInterpretationBody: "نقوم بحساب متوسط الانحراف المطلق (AAD) بين نسب بنفورد المتوقعة والنسب الفعلية لبياناتك. كلما قل الانحراف، زاد مؤشر المطابقة.",
        infoAppsTitle: "تطبيقات العالم الحقيقي:",
        infoApp1: "التدقيق المالي والمحاسبة الجنائية: الكشف عن التلاعب بالحسابات، أو التهرب الضريبي، أو القيود المزورة.",
        infoApp2: "التحقق من الانتخابات: تقييم صحة وسلامة أصوات الناخبين.",
        infoApp3: "النزاهة العلمية: التحقق من دقة القياسات الفلكية، والفيزيائية، وتعداد السكان."
    }
};
