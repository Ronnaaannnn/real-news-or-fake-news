// SatyaCheck Nepal Dashboard Controller

// Constants for cheatsheet
const CHEATSHEET_ENTRIES = [
    { roman: "ka", deva: "क" }, { roman: "kha", deva: "ख" },
    { roman: "ga", deva: "ग" }, { roman: "gha", deva: "घ" },
    { roman: "ca", deva: "च" }, { roman: "cha", deva: "छ" },
    { roman: "ja", deva: "ज" }, { roman: "jha", deva: "झ" },
    { roman: "Ta", deva: "ट" }, { roman: "Tha", deva: "ठ" },
    { roman: "Da", deva: "ड" }, { roman: "Dha", deva: "ढ" },
    { roman: "ta", deva: "त" }, { roman: "th", deva: "थ" },
    { roman: "da", deva: "द" }, { roman: "dh", deva: "ध" },
    { roman: "na", deva: "न" }, { roman: "pa", deva: "प" },
    { roman: "pha", deva: "फ" }, { roman: "ba", deva: "ब" },
    { roman: "bha", deva: "भ" }, { roman: "ma", deva: "म" },
    { roman: "ya", deva: "य" }, { roman: "ra", deva: "र" },
    { roman: "la", deva: "ल" }, { roman: "va/wa", deva: "व" },
    { roman: "sha", deva: "श" }, { roman: "Sha", deva: "ष" },
    { roman: "sa", deva: "स" }, { roman: "ha", deva: "ह" }
];

// Prepopulated Default Mock Samples (Matching the design image)
const DEFAULT_SAMPLES = [
    {
        id: "sample-1",
        text: "सरकारले पेट्रोलमा कर घटाउने निर्णय गरेको छ\nकाठमाडौँ, असार १५ — नेपाल सरकारले पेट्रोलियम पदार्थमा लगाइएको कर घटाउने निर्णय गरेको छ। आइतबार बसेको मन्त्रिपरिषद् बैठकले पेट्रोलमा प्रतिलिटर रु. २० र डिजेलमा प्रतिलिटर रु. ८ कर घटाउने निर्णय गरेको हो।\nअर्थमन्त्री जनार्दन शर्माले पत्रकार सम्मेलनमा जानकारी दिँदै यो निर्णयले सर्वसाधारणलाई राहत मिल्ने विश्वास व्यक्त गर्नुभयो। घटेको कर असार १६ गतेदेखि लागू हुनेछ।",
        verdict: "REAL",
        verdict_text: "यो समाचार वास्तविक देखिन्छ",
        confidence: 96,
        real_prob: 96,
        fake_prob: 4,
        category: "politics",
        category_confidence: 92,
        risk_score: 4,
        credibility_score: 96,
        sensationalism_score: 8,
        emotional_score: 12,
        keywords: [
            { word: "सरकार", weight: 3, is_important: true },
            { word: "निर्णय", weight: 3, is_important: true },
            { word: "कर", weight: 3, is_important: true },
            { word: "घटाउने", weight: 2, is_important: true },
            { word: "पेट्रोल", weight: 2, is_important: true },
            { word: "जनार्दन शर्मा", weight: 1, is_important: true },
            { word: "मन्त्रिपरिषद्", weight: 1, is_important: true },
            { word: "राहत", weight: 1, is_important: true },
            { word: "लागू", weight: 1, is_important: false },
            { word: "उपभोक्ता", weight: 1, is_important: false }
        ],
        total_keywords: 12,
        important_keywords: 8,
        analysis_time: 2.3,
        time_label: "२ मिनेट अघि"
    },
    {
        id: "sample-2",
        text: "नेपालमा लकडाउन हुने हल्ला! सामाजिक सञ्जालमा फैलिएको एक सनसनीपूर्ण खबरअनुसार, कोरोनाको नयाँ भेरियन्ट तीव्र रूपमा फैलिएको हुनाले सरकारले भोलिदेखि देशभर कडा लकडाउन गर्ने गोप्य निर्णय गरेको छ। बजारहरू र बैंकहरू सबै बन्द रहनेछन्।",
        verdict: "FAKE",
        verdict_text: "यो समाचार झुठो देखिन्छ",
        confidence: 89,
        real_prob: 11,
        fake_prob: 89,
        category: "public_safety",
        category_confidence: 88,
        risk_score: 89,
        credibility_score: 11,
        sensationalism_score: 85,
        emotional_score: 72,
        keywords: [
            { word: "लकडाउन", weight: 2, is_important: true },
            { word: "हल्ला", weight: 2, is_important: true },
            { word: "कोरोना", weight: 1, is_important: true },
            { word: "बजार", weight: 1, is_important: true },
            { word: "बन्द", weight: 1, is_important: true },
            { word: "गोप्य", weight: 1, is_important: true },
            { word: "सञ्जाल", weight: 1, is_important: true },
            { word: "भेरियन्ट", weight: 1, is_important: true }
        ],
        total_keywords: 10,
        important_keywords: 8,
        analysis_time: 1.8,
        time_label: "१५ मिनेट अघि"
    },
    {
        id: "sample-3",
        text: "टिकटकमा लगाइएको प्रतिबन्ध हटाउने मन्त्रिपरिषद्को निर्णय। सरकारले केही सर्तहरू पालना गर्ने गरी टिकटकको प्रतिबन्ध फुकुवा गरेको छ। सञ्चार तथा सूचना प्रविधि मन्त्रालयले यस सम्बन्धी निर्देशिका स्वीकृत भएको जनाएको छ।",
        verdict: "REAL",
        verdict_text: "यो समाचार वास्तविक देखिन्छ",
        confidence: 94,
        real_prob: 94,
        fake_prob: 6,
        category: "media",
        category_confidence: 90,
        risk_score: 6,
        credibility_score: 94,
        sensationalism_score: 14,
        emotional_score: 18,
        keywords: [
            { word: "टिकटक", weight: 2, is_important: true },
            { word: "प्रतिबन्ध", weight: 2, is_important: true },
            { word: "हटाउने", weight: 1, is_important: true },
            { word: "मन्त्रिपरिषद्", weight: 1, is_important: true },
            { word: "मन्त्रालय", weight: 1, is_important: true },
            { word: "निर्देशिका", weight: 1, is_important: true }
        ],
        total_keywords: 8,
        important_keywords: 6,
        analysis_time: 2.1,
        time_label: "१ घण्टा अघि"
    },
    {
        id: "sample-4",
        text: "नेपालले छिमेकी राष्ट्र भारतसँगका सबै नाकाहरू पूर्ण रूपमा बन्द गर्ने। सीमा क्षेत्रमा विवाद बढेको भन्दै गृह मन्त्रालयले भोलि राति १२ बजेदेखि लागू हुने गरी सम्पूर्ण आवतजावत ठप्प पार्न निर्देशन दिएको छ।",
        verdict: "FAKE",
        verdict_text: "यो समाचार झुठो देखिन्छ",
        confidence: 84,
        real_prob: 16,
        fake_prob: 84,
        category: "diplomacy",
        category_confidence: 82,
        risk_score: 84,
        credibility_score: 16,
        sensationalism_score: 75,
        emotional_score: 65,
        keywords: [
            { word: "नाका", weight: 1, is_important: true },
            { word: "बन्द", weight: 1, is_important: true },
            { word: "भारत", weight: 1, is_important: true },
            { word: "विवाद", weight: 1, is_important: true },
            { word: "आवतजावत", weight: 1, is_important: true },
            { word: "गृह मन्त्रालय", weight: 1, is_important: true }
        ],
        total_keywords: 7,
        important_keywords: 6,
        analysis_time: 1.9,
        time_label: "२ घण्टा अघि"
    }
];

// App State
let inputMode = "roman"; // roman, direct, translate
let analysisHistory = [];
let currentLang = localStorage.getItem("satyacheck_lang") || "en"; // English UI mode by default

// Translations Dictionary for English and Nepali UI labels
const TRANSLATIONS = {
    en: {
        brand_subtitle: "Find truth, remove rumors",
        main_subtitle: "AI-Powered Nepali News Analysis System",
        cheatsheet_title: '<i class="fa-solid fa-keyboard"></i> Romanization Helper',
        cheatsheet_label: "Vowels and consonants mapping:",
        cheatsheet_toggle_examples: "More Examples",
        cheatsheet_toggle_collapse: "Collapse",
        cheatsheet_more: "More Examples",
        recent_title: '<i class="fa-solid fa-history"></i> Recent Analyses',
        view_all: "View All →",
        input_title: '<i class="fa-solid fa-file-invoice"></i> Input News Article',
        roman_label: "Type here (Roman):",
        roman_placeholder: "nepaal sarkaar le... (Space/Enter to convert word)",
        translate_placeholder: "Type or paste English news article text here...",
        translate_btn: "Translate<br>→ Nepali",
        main_placeholder: "Write or paste news here...",
        input_tip: "Tip: Write clear and complete news for best results",
        analyse_btn_title: "Analyse",
        analyse_btn_sub: "AI News Analysis",
        clear_btn_title: "Clear",
        clear_btn_sub: "Clear all contents",
        result_header: "AI Analysis Result",
        placeholder_title: "Analysis details will appear here",
        placeholder_sub: "Enter news on the left and click \"Analyse\" to begin.",
        prob_title: "Real vs Fake Probability",
        gauge_title: "CONFIDENCE SCORE",
        cat_title: "News Category",
        detected_cat: "Detected Category:",
        confidence_label: "Confidence:",
        keywords_title: "NLP Keywords Analysis",
        total_kw: "Total Keywords: ",
        imp_kw: "Important Keywords: ",
        safety_notice: "True information, safe society. This AI system only analyzes news, the final decision belongs to the user. Verify suspicious news from certified sources."
    },
    ne: {
        brand_subtitle: "सत्य पत्ता लगाऔं, अफवाह हटाऔं",
        main_subtitle: "AI शक्तिबाट सञ्चालित नेपाली समाचार विश्लेषण प्रणाली",
        cheatsheet_title: '<i class="fa-solid fa-keyboard"></i> रोमनिकरण सहयोगी',
        cheatsheet_label: "स्वर र व्यञ्जन सङ्केतहरू:",
        cheatsheet_toggle_examples: "Thuprai Examples",
        cheatsheet_toggle_collapse: "Collapse",
        cheatsheet_more: "थुपै उदाहरणहरू",
        recent_title: '<i class="fa-solid fa-history"></i> हालका विश्लेषणहरू',
        view_all: "सबै हेर्नुहोस् →",
        input_title: '<i class="fa-solid fa-file-invoice"></i> समाचार इनपुट गर्नुहोस्',
        roman_label: "Type here (Roman):",
        roman_placeholder: "nepaal sarkaar le... (Space/Enter to convert word)",
        translate_placeholder: "Type or paste English news article text here...",
        translate_btn: "Translate<br>→ नेपाली",
        main_placeholder: "नेपाली समाचार यहाँ लेख्नुहोस् वा टाँस्नुहोस्...",
        input_tip: "टिप: स्पष्ट र पूर्ण समाचार लेख्नुहोस् उत्तम परिणामको लागि",
        analyse_btn_title: "विश्लेषण गर्नुहोस्",
        analyse_btn_sub: "AI द्वारा समाचार विश्लेषण",
        clear_btn_title: "खाली गर्नुहोस्",
        clear_btn_sub: "सबै सामग्री हटाउनुहोस्",
        result_header: "AI विश्लेषण परिणाम",
        placeholder_title: "विश्लेषण विवरण यहाँ देखिनेछ",
        placeholder_sub: "बायाँपट्टी समाचार लेखेर \"विश्लेषण गर्नुहोस्\" बटन थिच्नुहोस्।",
        prob_title: "वास्तविक vs झुठो सम्भाव्यता",
        gauge_title: "विश्वास स्कोर",
        cat_title: "समाचार श्रेणी",
        detected_cat: "पत्ता लागेको श्रेणी:",
        confidence_label: "विश्वास:",
        keywords_title: "NLP Keywords Analysis",
        total_kw: "कुल कीवर्डहरू: ",
        imp_kw: "महत्त्वपूर्ण कीवर्डहरू: ",
        safety_notice: "सत्य सूचना, सुरक्षित समाज। यो AI प्रणालीले समाचारको विश्लेषण मात्र गर्छ, अन्तिम निर्णय प्रयोगकर्ताको हो। संदिग्ध समाचारलाई प्रमाणित स्रोतबाट जाँच गर्नुहोस्।"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // 1. Initialize cheatsheet
    populateCheatsheet();

    // 2. Set up event listeners for input mode tabs
    setupTabListeners();

    // 3. Setup key event listeners for transliteration
    setupTranslitListeners();

    // 4. Setup translation triggers
    setupTranslateListeners();

    // 5. Setup Action Buttons
    setupActionListeners();

    // 6. Init history from localStorage
    initHistory();

    // 7. Textarea dynamic count
    setupTextAreaCounter();
    
    // 8. Cheatsheet click/copy setups
    setupCheatsheetToggles();
    
    // 9. Setup Language Toggle Mode
    setupLanguageToggle();

    // 10. Setup Dark / Light Mode Theme Toggle
    setupThemeToggle();
}

// ─── Dark / Light Mode Toggle ───────────────────────────────────────────────
function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    // Restore saved preference (default = dark)
    const savedTheme = localStorage.getItem("satyacheck_theme") || "dark";
    applyTheme(savedTheme, btn);

    btn.addEventListener("click", () => {
        const currentTheme = document.body.classList.contains("light-mode") ? "light" : "dark";
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem("satyacheck_theme", nextTheme);
        applyTheme(nextTheme, btn);
    });
}

function applyTheme(theme, btn) {
    const icon = btn.querySelector("i");
    if (theme === "light") {
        document.body.classList.add("light-mode");
        if (icon) {
            icon.className = "fa-solid fa-sun";
            icon.style.color = "#D97706";
        }
        btn.title = "Switch to Dark Mode";
    } else {
        document.body.classList.remove("light-mode");
        if (icon) {
            icon.className = "fa-solid fa-moon";
            icon.style.color = "";
        }
        btn.title = "Switch to Light Mode";
    }
}

// Populate ITRANS Cheatsheet sidebar
function populateCheatsheet() {
    const grid = document.getElementById("cheatsheet-grid");
    if (!grid) return;
    
    grid.innerHTML = "";
    CHEATSHEET_ENTRIES.forEach(entry => {
        const pair = document.createElement("div");
        pair.className = "roman-pair";
        pair.title = `Click to type "${entry.roman}"`;
        pair.innerHTML = `
            <span class="roman-key">${entry.roman}</span>
            <span class="roman-val">${entry.deva}</span>
        `;
        pair.addEventListener("click", () => {
            const romanInput = document.getElementById("roman-box-input");
            if (inputMode === "roman" && romanInput) {
                romanInput.value += entry.roman;
                romanInput.focus();
            }
        });
        grid.appendChild(pair);
    });
}

// Mode Tabs logic
function setupTabListeners() {
    const tabs = [
        { id: "tab-roman", mode: "roman" },
        { id: "tab-direct", mode: "direct" },
        { id: "tab-translate", mode: "translate" }
    ];

    tabs.forEach(tabInfo => {
        const btn = document.getElementById(tabInfo.id);
        if (!btn) return;

        btn.addEventListener("click", () => {
            // Remove active classes
            tabs.forEach(t => document.getElementById(t.id).classList.remove("active"));
            
            // Add active to current
            btn.classList.add("active");
            inputMode = tabInfo.mode;

            // Update mode labels
            const labels = {
                roman: "Mode: Romanized (Type Roman → space)",
                direct: "Mode: Direct Nepali Typing",
                translate: "Mode: English to Nepali Translator"
            };
            document.getElementById("active-mode-label").innerText = labels[inputMode];

            // Hide/Show correct helper panels
            const romanHelper = document.getElementById("roman-helper-row");
            const translateHelper = document.getElementById("translate-helper-row");

            if (inputMode === "roman") {
                romanHelper.style.display = "flex";
                translateHelper.style.display = "none";
                document.getElementById("roman-box-input").focus();
            } else if (inputMode === "translate") {
                romanHelper.style.display = "none";
                translateHelper.style.display = "flex";
                document.getElementById("english-box-input").focus();
            } else {
                romanHelper.style.display = "none";
                translateHelper.style.display = "none";
                document.getElementById("nepali-news-textarea").focus();
            }
        });
    });
}

// Keyboard events for transliterating Romanized input
function setupTranslitListeners() {
    const romanInput = document.getElementById("roman-box-input");
    if (!romanInput) return;

    romanInput.addEventListener("keydown", async (e) => {
        // Space or Enter triggers transliteration
        if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            const romanWord = romanInput.value.trim();
            if (!romanWord) return;

            try {
                // Call back-end API
                const res = await fetch("/transliterate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ word: romanWord })
                });
                const data = await res.json();
                
                if (data.converted) {
                    insertTextAtCursor(data.converted + " ");
                }
            } catch (err) {
                console.error("Transliteration request failed:", err);
            }
            
            // Clear input box
            romanInput.value = "";
        } else if (e.key === "Backspace" && romanInput.value === "") {
            // Delete last character of the main textarea if helper input is empty
            const textarea = document.getElementById("nepali-news-textarea");
            const val = textarea.value;
            if (val.length > 0) {
                textarea.value = val.substring(0, val.length - 1);
                updateCharCount();
            }
        }
    });
}

// Handle English -> Nepali Translating trigger
function setupTranslateListeners() {
    const btnTranslate = document.getElementById("btn-translate-action");
    const englishInput = document.getElementById("english-box-input");
    if (!btnTranslate) return;

    btnTranslate.addEventListener("click", async () => {
        const text = englishInput.value.trim();
        if (!text) {
            alert("कृपया अनुवाद गर्नका लागि अंग्रेजी पाठ लेख्नुहोस् (Please write some English text to translate).");
            return;
        }

        // Show spinner state
        btnTranslate.disabled = true;
        const originalHTML = btnTranslate.innerHTML;
        btnTranslate.innerHTML = `<span class="spinner"></span> <span>Translating...</span>`;

        try {
            const res = await fetch("/translate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text })
            });
            const data = await res.json();
            
            if (data.translated) {
                const textarea = document.getElementById("nepali-news-textarea");
                if (textarea.value.trim()) {
                    textarea.value += "\n" + data.translated;
                } else {
                    textarea.value = data.translated;
                }
                updateCharCount();
                englishInput.value = "";
            } else if (data.error) {
                alert("Translation Error: " + data.error);
            }
        } catch (err) {
            console.error("Translation request failed:", err);
            alert("Translation failed. Make sure deep-translator is installed or check internet connection.");
        } finally {
            btnTranslate.disabled = false;
            btnTranslate.innerHTML = originalHTML;
        }
    });
}

// Character counter and limit
function setupTextAreaCounter() {
    const textarea = document.getElementById("nepali-news-textarea");
    if (!textarea) return;

    textarea.addEventListener("input", updateCharCount);
}

function updateCharCount() {
    const textarea = document.getElementById("nepali-news-textarea");
    const badge = document.getElementById("char-counter-badge");
    if (!textarea || !badge) return;

    const count = textarea.value.length;
    badge.innerText = `${count}/5000`;
    if (count > 5000) {
        badge.style.color = "var(--accent-red)";
    } else {
        badge.style.color = "var(--text-muted)";
    }
}

// Insert translated/transliterated words directly into text-area cursor position
function insertTextAtCursor(text) {
    const textarea = document.getElementById("nepali-news-textarea");
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const oldVal = textarea.value;

    textarea.value = oldVal.substring(0, start) + text + oldVal.substring(end);
    textarea.selectionStart = textarea.selectionEnd = start + text.length;
    textarea.focus();
    updateCharCount();
}

// Action Buttons: Analyse and Clear
function setupActionListeners() {
    const btnAnalyse = document.getElementById("btn-analyse-news");
    const btnClear = document.getElementById("btn-clear-news");
    const textarea = document.getElementById("nepali-news-textarea");

    if (btnAnalyse) {
        btnAnalyse.addEventListener("click", async () => {
            // Flush any remaining text in the Romanized helper box first
            const romanInput = document.getElementById("roman-box-input");
            if (inputMode === "roman" && romanInput && romanInput.value.trim()) {
                const triggerSpace = new KeyboardEvent("keydown", { key: " " });
                romanInput.dispatchEvent(triggerSpace);
                // Tiny timeout to let event fire and insert
                await new Promise(r => setTimeout(r, 100));
            }

            const text = textarea.value.trim();
            if (!text) {
                alert("विश्लेषण गर्नका लागि समाचार लेख्नुहोस् (Please write a news article to analyze).");
                return;
            }

            // Spinner
            btnAnalyse.disabled = true;
            const originalHTML = btnAnalyse.innerHTML;
            btnAnalyse.innerHTML = `<span class="spinner"></span> <span>विश्लेषण हुँदैछ...</span>`;

            try {
                const res = await fetch("/predict", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ text })
                });
                
                const data = await res.json();
                if (data.error) {
                    alert("Analysis failed: " + data.error);
                } else {
                    renderAnalysisResult(data);
                    
                    // Add to local history log
                    saveAnalysisToHistory(text, data);
                }
            } catch (err) {
                console.error("Analysis request failed:", err);
                alert("Could not complete analysis. Check server connection.");
            } finally {
                btnAnalyse.disabled = false;
                btnAnalyse.innerHTML = originalHTML;
            }
        });
    }

    if (btnClear) {
        btnClear.addEventListener("click", () => {
            textarea.value = "";
            const romanInput = document.getElementById("roman-box-input");
            if (romanInput) romanInput.value = "";
            const englishInput = document.getElementById("english-box-input");
            if (englishInput) englishInput.value = "";
            updateCharCount();
            
            // Hide result, show placeholder
            document.getElementById("results-placeholder-screen").style.display = "flex";
            document.getElementById("results-active-screen").style.display = "none";
            document.getElementById("analysis-time-badge").innerText = "⏱️ विश्लेषण समय: -- सेकेन्ड";
        });
    }
}

// Render dynamic results output
function renderAnalysisResult(data) {
    // Hide placeholder, show active screen
    document.getElementById("results-placeholder-screen").style.display = "none";
    const activeScreen = document.getElementById("results-active-screen");
    activeScreen.style.display = "flex";
    
    // Time badge
    document.getElementById("analysis-time-badge").innerText = currentLang === "en" ? 
        `⏱️ Analysis Time: ${data.analysis_time} seconds` : 
        `⏱️ विश्लेषण समय: ${data.analysis_time} सेकेन्ड`;

    // Verdict Badge Card styling
    const banner = document.getElementById("verdict-banner");
    const iconContainer = document.getElementById("verdict-icon-container");
    const vTitle = document.getElementById("verdict-title");
    const vSubtitle = document.getElementById("verdict-subtitle");

    if (data.verdict === "REAL") {
        banner.className = "verdict-card real";
        iconContainer.innerHTML = `<i class="fa-solid fa-shield-check"></i>`;
        vTitle.innerText = "REAL NEWS ✔";
        vSubtitle.innerText = currentLang === "en" ? "This news appears to be REAL" : (data.verdict_text || "यो समाचार वास्तविक देखिन्छ");
    } else {
        banner.className = "verdict-card fake";
        iconContainer.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
        vTitle.innerText = "FAKE NEWS 🚫";
        vSubtitle.innerText = currentLang === "en" ? "This news appears to be FAKE" : (data.verdict_text || "यो समाचार झुठो देखिन्छ");
    }

    // Confidence Circular Gauge SVG rendering
    const confidencePercentage = data.confidence;
    document.getElementById("confidence-percentage").innerText = `${Math.round(confidencePercentage)}%`;
    
    const evalLabel = document.getElementById("confidence-evaluation");
    if (confidencePercentage >= 85) {
        evalLabel.innerText = currentLang === "en" ? "High Confidence" : "अत्यधिक विश्वास";
        evalLabel.style.color = data.verdict === "REAL" ? "var(--accent-green)" : "var(--accent-red)";
    } else if (confidencePercentage >= 60) {
        evalLabel.innerText = currentLang === "en" ? "Medium Confidence" : "मध्यम विश्वास";
        evalLabel.style.color = "var(--accent-yellow)";
    } else {
        evalLabel.innerText = currentLang === "en" ? "Low Confidence" : "कम विश्वास";
        evalLabel.style.color = "var(--text-muted)";
    }

    const gaugeCircle = document.getElementById("confidence-gauge-circle");
    if (gaugeCircle) {
        // SVG circle perimeter is 2 * PI * r = 2 * 3.14159 * 42 = 263.89
        const perimeter = 263.89;
        const offset = perimeter - (confidencePercentage / 100) * perimeter;
        gaugeCircle.setAttribute("stroke-dashoffset", offset);
        
        // Match color scheme
        gaugeCircle.className.baseVal = `gauge-fill ${data.verdict.toLowerCase()}`;
    }

    // Real vs Fake horizontal probability bar split
    const realProb = data.real_prob;
    const fakeProb = data.fake_prob;
    
    document.getElementById("prob-bar-real").style.width = `${realProb}%`;
    document.getElementById("prob-bar-fake").style.width = `${fakeProb}%`;
    document.getElementById("prob-real-label").innerText = currentLang === "en" ? 
        `${Math.round(realProb)}% Real News` : 
        `${Math.round(realProb)}% वास्तविक समाचार`;
    document.getElementById("prob-fake-label").innerText = currentLang === "en" ? 
        `${Math.round(fakeProb)}% Fake News` : 
        `${Math.round(fakeProb)}% झुठो समाचार`;

    // 4 Core Sub-Metrics Update
    
    // Risk Meter (0 to 100)
    document.getElementById("metric-risk-val").innerText = data.risk_score;
    const riskBar = document.getElementById("metric-risk-bar");
    if (riskBar) riskBar.style.width = `${data.risk_score}%`;
    
    const riskDesc = document.getElementById("metric-risk-desc");
    if (data.risk_score < 15) riskDesc.innerText = currentLang === "en" ? "Very Low Risk" : "धेरै कम जोखिम";
    else if (data.risk_score < 40) riskDesc.innerText = currentLang === "en" ? "Low Risk" : "कम जोखिम";
    else if (data.risk_score < 70) riskDesc.innerText = currentLang === "en" ? "Medium Risk" : "मध्यम जोखिम";
    else riskDesc.innerText = currentLang === "en" ? "High Risk" : "उच्च जोखिम";

    // Source Credibility (0 to 100)
    document.getElementById("metric-cred-val").innerText = data.credibility_score;
    const credDesc = document.getElementById("metric-cred-desc");
    if (data.credibility_score > 80) credDesc.innerText = currentLang === "en" ? "Highly Credible Source" : "धेरै विश्वसनीय स्रोत";
    else if (data.credibility_score > 55) credDesc.innerText = currentLang === "en" ? "Credible Source" : "विश्वसनीय स्रोत";
    else if (data.credibility_score > 30) credDesc.innerText = currentLang === "en" ? "Medium Source" : "मध्यम स्रोत";
    else credDesc.innerText = currentLang === "en" ? "Untrustworthy Source" : "अविश्वासिलो स्रोत";

    // Emotional Manipulation (0 to 100)
    document.getElementById("metric-emotion-val").innerText = data.emotional_score;
    const emotionDesc = document.getElementById("metric-emotion-desc");
    if (data.emotional_score < 20) emotionDesc.innerText = currentLang === "en" ? "Low Emotional Appeal" : "कम भावनात्मक प्रभाव";
    else if (data.emotional_score < 50) emotionDesc.innerText = currentLang === "en" ? "Medium Appeal" : "मध्यम प्रभाव";
    else emotionDesc.innerText = currentLang === "en" ? "High Emotional Appeal" : "उच्च भावनात्मक प्रभाव";

    // Sensationalism Alert (0 to 100)
    document.getElementById("metric-sensation-val").innerText = data.sensationalism_score;
    const sensationDesc = document.getElementById("metric-sensation-desc");
    if (data.sensationalism_score < 15) sensationDesc.innerText = currentLang === "en" ? "Low Sensationalism" : "कम सनसनीखेजपन";
    else if (data.sensationalism_score < 45) sensationDesc.innerText = currentLang === "en" ? "Medium Sensationalism" : "मध्यम सनसनी";
    else sensationDesc.innerText = currentLang === "en" ? "High Sensationalism" : "उच्च सनसनीखेजपन";

    // Category Selector
    // Reset category highlight classes
    document.querySelectorAll(".category-icon-badge").forEach(badge => badge.classList.remove("active"));
    
    // Determine category mapping (map nested cats to the primary 5 icons in HTML)
    const normalizedCat = data.category.toLowerCase();
    let targetBadgeId = "cat-badge-politics"; // Default fallback
    
    if (normalizedCat.includes("politic") || normalizedCat.includes("diplomacy") || normalizedCat.includes("gov")) {
        targetBadgeId = "cat-badge-politics";
    } else if (normalizedCat.includes("econ") || normalizedCat.includes("finance") || normalizedCat.includes("money") || normalizedCat.includes("tour")) {
        targetBadgeId = "cat-badge-economy";
    } else if (normalizedCat.includes("health") || normalizedCat.includes("hospital") || normalizedCat.includes("covid") || normalizedCat.includes("disaster")) {
        targetBadgeId = "cat-badge-health";
    } else if (normalizedCat.includes("tech") || normalizedCat.includes("science") || normalizedCat.includes("cyber") || normalizedCat.includes("probi")) {
        targetBadgeId = "cat-badge-technology";
    } else if (normalizedCat.includes("sport") || normalizedCat.includes("game") || normalizedCat.includes("football")) {
        targetBadgeId = "cat-badge-sports";
    }
    
    const matchedBadge = document.getElementById(targetBadgeId);
    if (matchedBadge) matchedBadge.classList.add("active");

    // Translate category string to nice labels
    const catTranslations = {
        en: {
            politics: "Politics (राजनीति)", economy: "Economy (अर्थतन्त्र)", health: "Health (स्वास्थ्य)",
            healthcare: "Healthcare (स्वास्थ्य सेवा)", sports: "Sports (खेलकुद)", sport: "Sports (खेलकुद)",
            technology: "Technology (प्रविधि)", agriculture: "Agriculture (कृषि)", crime: "Crime (अपराध)",
            tourism: "Tourism (पर्यटन)", disaster: "Disaster (विपद्)", environment: "Environment (वातावरण)",
            science: "Science (विज्ञान)", culture: "Culture (संस्कृति)", weather: "Weather (मौसम)",
            transport: "Transport (यातायात)", transportation: "Transportation (यातायात)", energy: "Energy (ऊर्जा)",
            diplomacy: "Diplomacy (कूटनीति)", infrastructure: "Infrastructure (पूर्वाधार)", media: "Media (सञ्चार/मिडिया)",
            public_safety: "Public Safety (सार्वजनिक सुरक्षा)", society: "Society (समाज)", soc: "Society (समाज)"
        },
        ne: {
            politics: "राजनीति (Politics)", economy: "अर्थतन्त्र (Economy)", health: "स्वास्थ्य (Health)",
            healthcare: "स्वास्थ्य सेवा (Healthcare)", sports: "खेलकुद (Sports)", sport: "खेलकुद (Sports)",
            technology: "प्रविधि (Technology)", agriculture: "कृषि (Agriculture)", crime: "अपराध (Crime)",
            tourism: "पर्यटन (Tourism)", disaster: "विपद् (Disaster)", environment: "वातावरण (Environment)",
            science: "विज्ञान (Science)", culture: "संस्कृति (Culture)", weather: "मौसम (Weather)",
            transport: "यातायात (Transport)", transportation: "यातायात (Transportation)", energy: "ऊर्जा (Energy)",
            diplomacy: "कूटनीति (Diplomacy)", infrastructure: "पूर्वाधार (Infrastructure)", media: "सञ्चार/मिडिया (Media)",
            public_safety: "सार्वजनिक सुरक्षा (Public Safety)", society: "समाज (Society)", soc: "समाज (Society)"
        }
    };
    const translatedName = catTranslations[currentLang][normalizedCat] || data.category.replace("_", " ").toUpperCase();
    
    document.getElementById("detected-cat-name").innerText = translatedName;
    document.getElementById("detected-cat-conf").innerText = `${data.category_confidence}%`;

    // NLP Keywords rendering
    const cloud = document.getElementById("nlp-keywords-cloud");
    cloud.innerHTML = "";
    if (data.keywords && data.keywords.length > 0) {
        data.keywords.forEach(kw => {
            const badge = document.createElement("span");
            badge.className = `kw-badge ${kw.is_important ? 'important' : ''}`;
            
            let iconStr = kw.is_important ? `<i class="fa-solid fa-star"></i>` : "";
            badge.innerHTML = `${iconStr} ${kw.word} (${kw.weight})`;
            cloud.appendChild(badge);
        });
    } else {
        cloud.innerHTML = currentLang === "en" ? 
            `<span style="font-size: 0.8rem; color: var(--text-muted);">No keywords found</span>` : 
            `<span style="font-size: 0.8rem; color: var(--text-muted);">कुनै कीवर्डहरू भेटिएनन् (No keywords found)</span>`;
    }
    
    // Set keywords footer text dynamically preserving the values
    const t = TRANSLATIONS[currentLang];
    document.querySelector(".kw-footer span:first-child").innerHTML = t.total_kw + `<strong id="kw-total-count">${data.total_keywords || 0}</strong>`;
    document.querySelector(".kw-footer span:nth-child(2)").innerHTML = t.imp_kw + `<strong id="kw-important-count">${data.important_keywords || 0}</strong> <span class="star-count">⭐</span>`;
}

// Local Storage log history setup
function initHistory() {
    const raw = localStorage.getItem("satyacheck_history");
    if (raw) {
        analysisHistory = JSON.parse(raw);
    } else {
        // Pre-fill history with default samples
        analysisHistory = [...DEFAULT_SAMPLES];
        localStorage.setItem("satyacheck_history", JSON.stringify(analysisHistory));
    }
    renderHistorySidebar();
}

function renderHistorySidebar() {
    const container = document.getElementById("recent-analyses-container");
    if (!container) return;

    container.innerHTML = "";
    // Show only the 4 most recent items
    analysisHistory.slice(0, 4).forEach(item => {
        const div = document.createElement("div");
        div.className = "recent-item";
        div.title = currentLang === "en" ? "Click to load analysis results" : "विश्लेषण नतिजा हेर्न क्लिक गर्नुहोस्";
        
        const isReal = item.verdict === "REAL";
        const verdictClass = isReal ? "real" : "fake";
        const verdictText = isReal ? 
            (currentLang === "en" ? "Real News" : "वास्तविक समाचार") : 
            (currentLang === "en" ? "Fake News" : "झुठो समाचार");
        const indicatorIcon = isReal ? "🟢" : "🔴";

        // Translate mock time labels
        let timeText = item.time_label || "भर्खरै";
        if (currentLang === "en") {
            if (timeText === "२ मिनेट अघि") timeText = "2 mins ago";
            else if (timeText === "१५ मिनेट अघि") timeText = "15 mins ago";
            else if (timeText === "१ घण्टा अघि") timeText = "1 hour ago";
            else if (timeText === "२ घण्टा अघि") timeText = "2 hours ago";
            else if (timeText === "भर्खरै") timeText = "just now";
        }

        // Extract first 35 chars of text to show as title
        const shortText = item.text.split("\n")[0];

        div.innerHTML = `
            <div class="recent-text">${shortText}</div>
            <div class="recent-meta">
                <span class="recent-verdict ${verdictClass}">${indicatorIcon} ${verdictText}</span>
                <span class="recent-time">${timeText}</span>
            </div>
        `;
        
        div.addEventListener("click", () => {
            // Load text into main textarea
            document.getElementById("nepali-news-textarea").value = item.text;
            updateCharCount();
            
            // Instantly render results from history without hitting API
            renderAnalysisResult(item);
        });

        container.appendChild(div);
    });
}

function saveAnalysisToHistory(text, data) {
    // Check if matching text already exists in history to avoid duplication
    const index = analysisHistory.findIndex(h => h.text.trim() === text.trim());
    if (index !== -1) {
        // Remove old one to move it to top of list
        analysisHistory.splice(index, 1);
    }

    const newItem = {
        id: "analysis-" + Date.now(),
        text: text,
        verdict: data.verdict,
        verdict_text: data.verdict_text,
        confidence: data.confidence,
        real_prob: data.real_prob,
        fake_prob: data.fake_prob,
        category: data.category,
        category_confidence: data.category_confidence,
        risk_score: data.risk_score,
        credibility_score: data.credibility_score,
        sensationalism_score: data.sensationalism_score,
        emotional_score: data.emotional_score,
        keywords: data.keywords,
        total_keywords: data.total_keywords,
        important_keywords: data.important_keywords,
        analysis_time: data.analysis_time,
        time_label: "भर्खरै" // 'Just now' in Nepali
    };

    // Prepend to array
    analysisHistory.unshift(newItem);
    
    // Save to localStorage
    localStorage.setItem("satyacheck_history", JSON.stringify(analysisHistory));
    
    // Re-render
    renderHistorySidebar();
}

// View all analyses reset button click
document.getElementById("btn-view-all-analyses").addEventListener("click", (e) => {
    e.preventDefault();
    alert("तपाईंसँग हाल " + analysisHistory.length + " वटा समाचार विश्लेषणहरू भण्डारण गरिएका छन् (You currently have " + analysisHistory.length + " news analyses stored in your history).");
});

// Cheatsheet copy button click
function setupCheatsheetToggles() {
    const copyBtn = document.getElementById("btn-copy-cs");
    if (copyBtn) {
        copyBtn.addEventListener("click", () => {
            let csText = CHEATSHEET_ENTRIES.map(e => `${e.roman} = ${e.deva}`).join("\n");
            navigator.clipboard.writeText(csText).then(() => {
                alert("ITRANS Cheatsheet copied to clipboard!");
            });
        });
    }

    // Toggle view details cheatsheet link
    const toggleView = document.getElementById("cheatsheet-toggle-view");
    const viewLink = document.getElementById("cheatsheet-view-link");
    
    if (toggleView) {
        toggleView.addEventListener("click", () => {
            const container = document.querySelector(".romanization-container");
            if (container.style.maxHeight === "none") {
                container.style.maxHeight = "250px";
                toggleView.innerHTML = `<span>Thuprai Examples</span> <i class="fa-solid fa-chevron-down"></i>`;
            } else {
                container.style.maxHeight = "none";
                toggleView.innerHTML = `<span>Collapse</span> <i class="fa-solid fa-chevron-up"></i>`;
            }
        });
    }
    
    if (viewLink) {
        viewLink.addEventListener("click", (e) => {
            e.preventDefault();
            const toggleView = document.getElementById("cheatsheet-toggle-view");
            if (toggleView) toggleView.click();
        });
    }
}

// Setup Language Toggle Actions
function setupLanguageToggle() {
    const btnEn = document.getElementById("lang-en");
    const btnNe = document.getElementById("lang-ne");

    if (btnEn && btnNe) {
        // Highlight active lang btn
        if (currentLang === "en") {
            btnEn.classList.add("active");
            btnNe.classList.remove("active");
        } else {
            btnEn.classList.remove("active");
            btnNe.classList.add("active");
        }

        btnEn.addEventListener("click", () => {
            if (currentLang !== "en") {
                currentLang = "en";
                localStorage.setItem("satyacheck_lang", "en");
                btnEn.classList.add("active");
                btnNe.classList.remove("active");
                updateUILanguage();
            }
        });

        btnNe.addEventListener("click", () => {
            if (currentLang !== "ne") {
                currentLang = "ne";
                localStorage.setItem("satyacheck_lang", "ne");
                btnEn.classList.remove("active");
                btnNe.classList.add("active");
                updateUILanguage();
            }
        });
    }

    // Set initial translations on startup
    updateUILanguage();
}

// Update text labels across dashboard UI
function updateUILanguage() {
    const t = TRANSLATIONS[currentLang];

    // Brand section
    document.querySelector(".brand-names p").innerText = t.brand_subtitle;
    document.querySelector(".title-section p").innerText = t.main_subtitle;

    // Sidebar Romanization Helper
    const csCard = document.querySelector(".sidebar .card:first-child");
    if (csCard) {
        csCard.querySelector(".card-title span").innerHTML = t.cheatsheet_title;
        csCard.querySelector(".cheatsheet-header-row span").innerText = t.cheatsheet_label;
        document.getElementById("cheatsheet-view-link").innerText = t.cheatsheet_more;
        
        // Update label in toggle view button if it is collapsed/expanded
        const toggleView = document.getElementById("cheatsheet-toggle-view");
        if (toggleView) {
            const isExpanded = document.querySelector(".romanization-container").style.maxHeight === "none";
            if (isExpanded) {
                toggleView.innerHTML = `<span>${t.cheatsheet_toggle_collapse}</span> <i class="fa-solid fa-chevron-up"></i>`;
            } else {
                toggleView.innerHTML = `<span>${t.cheatsheet_toggle_examples}</span> <i class="fa-solid fa-chevron-down"></i>`;
            }
        }
    }

    // Sidebar Recent Analyses
    const recCard = document.querySelector(".sidebar .card:nth-child(2)");
    if (recCard) {
        recCard.querySelector(".card-title span").innerHTML = t.recent_title;
        document.getElementById("btn-view-all-analyses").innerText = t.view_all;
    }

    // Model Status Details
    const modelCard = document.querySelector(".model-status-card");
    if (modelCard) {
        modelCard.querySelector(".model-header span").innerText = currentLang === "en" ? "AI Model Status" : "AI Model Status";
        modelCard.querySelector(".model-active-badge").innerHTML = `<i class="fa-solid fa-check-circle"></i> ` + (currentLang === "en" ? "All systems active" : "सबै प्रणालीहरू सक्रिय छन्");
        
        const detailsParagraphs = modelCard.querySelectorAll(".model-details p");
        if (detailsParagraphs.length >= 2) {
            detailsParagraphs[0].innerHTML = currentLang === "en" ? `Model: <strong>NepaliBERT v2.1</strong>` : `Model: <strong>NepaliBERT v2.1</strong>`;
            detailsParagraphs[1].innerHTML = currentLang === "en" ? `Last Updated: Today, 10:30 AM` : `Last Updated: आज, 10:30 AM`;
        }
    }

    // Main workspace card title & tabs
    const wsCard = document.querySelector(".main-workspace .card");
    if (wsCard) {
        wsCard.querySelector(".card-title span").innerHTML = t.input_title;
        
        // Update mode label based on active tab
        const labels = {
            roman: currentLang === "en" ? "Mode: Romanized (Type Roman → space)" : "Mode: Romanized (Type Roman → space)",
            direct: currentLang === "en" ? "Mode: Direct Nepali Typing" : "Mode: Direct Nepali Typing",
            translate: currentLang === "en" ? "Mode: English to Nepali Translator" : "Mode: English to Nepali Translator"
        };
        document.getElementById("active-mode-label").innerText = labels[inputMode];

        // Tabs
        document.getElementById("tab-roman").innerHTML = `<i class="fa-solid fa-language"></i> ` + (currentLang === "en" ? "Roman → Nepali" : "A-&gt;क Roman → नेपाली");
        document.getElementById("tab-direct").innerHTML = `<i class="fa-solid fa-pen-clip"></i> ` + (currentLang === "en" ? "Direct Nepali" : "Direct नेपाली");
        document.getElementById("tab-translate").innerHTML = `<i class="fa-solid fa-globe"></i> ` + (currentLang === "en" ? "Translate → Nepali" : "Translate → नेपाली");

        // Helper labels
        document.querySelector("#roman-helper-row label").innerText = t.roman_label;
        document.getElementById("roman-box-input").placeholder = t.roman_placeholder;
        document.getElementById("english-box-input").placeholder = t.translate_placeholder;
        document.getElementById("btn-translate-action").querySelector("span").innerHTML = t.translate_btn;

        // Text area
        document.getElementById("nepali-news-textarea").placeholder = t.main_placeholder;
        document.querySelector(".input-tip span").innerText = t.input_tip;

        // Action buttons
        const btnAnalyse = document.getElementById("btn-analyse-news");
        btnAnalyse.querySelector(".btn-content-flex span").innerText = t.analyse_btn_title;
        btnAnalyse.querySelector(".btn-content-flex .btn-label-subtext").innerText = t.analyse_btn_sub;

        const btnClear = document.getElementById("btn-clear-news");
        btnClear.querySelector(".btn-content-flex span").innerText = t.clear_btn_title;
        btnClear.querySelector(".btn-content-flex .btn-label-subtext").innerText = t.clear_btn_sub;
    }

    // Results workspace
    const resHeader = document.querySelector(".results-workspace .result-header h3");
    if (resHeader) resHeader.innerText = t.result_header;

    // Results placeholder
    const placeholder = document.getElementById("results-placeholder-screen");
    if (placeholder) {
        placeholder.querySelector("p:nth-child(2)").innerText = t.placeholder_title;
        placeholder.querySelector("p:nth-child(3)").innerText = t.placeholder_sub;
    }

    // Active Results labels
    const activeScreen = document.getElementById("results-active-screen");
    if (activeScreen && activeScreen.style.display !== "none") {
        // Probability title
        document.querySelector(".real-fake-prob-container .prob-title").innerText = t.prob_title;
        
        // Gauge title
        document.querySelector(".gauge-text div:nth-child(2)").innerText = t.gauge_title;
        
        // Category headers
        document.querySelector(".category-selection-container div:first-child").innerText = t.cat_title;
        
        const catDesc = document.querySelector(".category-detected-desc");
        catDesc.querySelector("span:first-child").innerText = t.detected_cat;
        catDesc.querySelector("span:nth-child(3)").innerText = t.confidence_label;

        // Keywords header
        document.querySelector(".keywords-container div:first-child").innerText = t.keywords_title;

        // Trigger a minor refresh of the text labels on the active values
        const vTitle = document.getElementById("verdict-title");
        const vSubtitle = document.getElementById("verdict-subtitle");
        const isFake = vTitle.innerText.includes("FAKE");
        if (isFake) {
            vTitle.innerText = "FAKE NEWS 🚫";
            vSubtitle.innerText = currentLang === "en" ? "This news appears to be FAKE" : "यो समाचार झुठो देखिन्छ";
        } else {
            vTitle.innerText = "REAL NEWS ✔";
            vSubtitle.innerText = currentLang === "en" ? "This news appears to be REAL" : "यो समाचार वास्तविक देखिन्छ";
        }

        // Sub-metrics descriptions
        // Risk
        const riskVal = parseInt(document.getElementById("metric-risk-val").innerText);
        const riskDesc = document.getElementById("metric-risk-desc");
        if (riskVal < 15) riskDesc.innerText = currentLang === "en" ? "Very Low Risk" : "धेरै कम जोखिम";
        else if (riskVal < 40) riskDesc.innerText = currentLang === "en" ? "Low Risk" : "कम जोखिम";
        else if (riskVal < 70) riskDesc.innerText = currentLang === "en" ? "Medium Risk" : "मध्यम जोखिम";
        else riskDesc.innerText = currentLang === "en" ? "High Risk" : "उच्च जोखिम";

        // Credibility
        const credVal = parseInt(document.getElementById("metric-cred-val").innerText);
        const credDesc = document.getElementById("metric-cred-desc");
        if (credVal > 80) credDesc.innerText = currentLang === "en" ? "Highly Credible Source" : "धेरै विश्वसनीय स्रोत";
        else if (credVal > 55) credDesc.innerText = currentLang === "en" ? "Credible Source" : "विश्वसनीय स्रोत";
        else if (credVal > 30) credDesc.innerText = currentLang === "en" ? "Medium Source" : "मध्यम स्रोत";
        else credDesc.innerText = currentLang === "en" ? "Untrustworthy Source" : "अविश्वासिलो स्रोत";

        // Emotion
        const emotionVal = parseInt(document.getElementById("metric-emotion-val").innerText);
        const emotionDesc = document.getElementById("metric-emotion-desc");
        if (emotionVal < 20) emotionDesc.innerText = currentLang === "en" ? "Low Emotional Appeal" : "कम भावनात्मक प्रभाव";
        else if (emotionVal < 50) emotionDesc.innerText = currentLang === "en" ? "Medium Appeal" : "मध्यम प्रभाव";
        else emotionDesc.innerText = currentLang === "en" ? "High Emotional Appeal" : "उच्च भावनात्मक प्रभाव";

        // Sensation
        const sensationVal = parseInt(document.getElementById("metric-sensation-val").innerText);
        const sensationDesc = document.getElementById("metric-sensation-desc");
        if (sensationVal < 15) sensationDesc.innerText = currentLang === "en" ? "Low Sensationalism" : "कम सनसनीखेजपन";
        else if (sensationVal < 45) sensationDesc.innerText = currentLang === "en" ? "Medium Sensationalism" : "मध्यम सनसनी";
        else sensationDesc.innerText = currentLang === "en" ? "High Sensationalism" : "उच्च सनसनीखेजपन";

        // Category Translation label refresh
        const catNameLabel = document.getElementById("detected-cat-name");
        const activeBadge = document.querySelector(".category-icon-badge.active");
        if (activeBadge) {
            const catKey = activeBadge.getAttribute("data-cat");
            const catTranslations = {
                en: { politics: "Politics (राजनीति)", economy: "Economy (अर्थतन्त्र)", health: "Health (स्वास्थ्य)", technology: "Technology (प्रविधि)", sports: "Sports (खेलकुद)" },
                ne: { politics: "राजनीति (Politics)", economy: "अर्थतन्त्र (Economy)", health: "स्वास्थ्य (Health)", technology: "प्रविधि (Technology)", sports: "खेलकुद (Sports)" }
            };
            catNameLabel.innerText = catTranslations[currentLang][catKey] || catKey.toUpperCase();
        }

        // Keywords footer counts
        const kwTotal = document.getElementById("kw-total-count").innerText;
        const kwImportant = document.getElementById("kw-important-count").innerText;
        document.querySelector(".kw-footer span:first-child").innerHTML = t.total_kw + `<strong id="kw-total-count">${kwTotal}</strong>`;
        document.querySelector(".kw-footer span:nth-child(2)").innerHTML = t.imp_kw + `<strong id="kw-important-count">${kwImportant}</strong> <span class="star-count">⭐</span>`;
    }

    // Safety Notice in footer
    document.querySelector(".safety-notice span").innerText = t.safety_notice;

    // Refresh history sidebar elements to align with active language verdict
    renderHistorySidebar();
}
