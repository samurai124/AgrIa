/**
 * AgriAI - Frontend Logic
 */

const translations = {
    en: {
        nav_home: "Home",
        nav_prediction: "Scan Plant",
        nav_chatbot: "AI Assistant",
        nav_settings: "Settings",
        title_home: "Dashboard",
        title_prediction: "Plant Diagnosis",
        title_chatbot: "AgriAI Chat",
        title_settings: "Settings",
        hero_title: "Healthy Crops, Happy Farmers",
        hero_subtitle: "Expert agricultural advice and disease detection at your fingertips.",
        action_scan_title: "Start Scanning",
        action_scan_desc: "Upload a photo of a sick leaf for instant diagnosis.",
        action_chat_title: "Ask Agri-AI",
        action_chat_desc: "Get professional farming advice on crops and soil.",
        upload_text: "Drag & drop or click to upload leaf image",
        upload_btn: "Select Image",
        analyzing_text: "Agri-AI is analyzing your plant...",
        result_diagnosis: "Diagnosis",
        result_confidence: "Confidence",
        result_treatment: "Treatment Plan",
        result_products: "Recommended Products",
        chat_welcome: "Hello! I'm AgriAI. How can I help you with your crops today?",
        chat_placeholder: "Type your message here...",
        settings_title: "Application Settings",
        lang_select_label: "Language / اللغة / Langue",
        btn_new_scan: "New Scan",
        status_healthy: "Healthy",
        status_sick: "Infected"
    },
    fr: {
        nav_home: "Accueil",
        nav_prediction: "Scanner",
        nav_chatbot: "Assistant IA",
        nav_settings: "Paramètres",
        title_home: "Tableau de Bord",
        title_prediction: "Diagnostic de Plante",
        title_chatbot: "Chat AgriAI",
        title_settings: "Paramètres",
        hero_title: "Cultures Saines, Fermiers Heureux",
        hero_subtitle: "Conseils agricoles experts et détection de maladies à portée de main.",
        action_scan_title: "Commencer l'analyse",
        action_scan_desc: "Téléchargez une photo pour un diagnostic instantané.",
        action_chat_title: "Demander à AgriAI",
        action_chat_desc: "Obtenez des conseils professionnels sur les cultures.",
        upload_text: "Glissez ou cliquez pour télécharger une image",
        upload_btn: "Choisir un fichier",
        analyzing_text: "Agri-AI analyse votre plante...",
        result_diagnosis: "Diagnostic",
        result_confidence: "Confiance",
        result_treatment: "Plan de Traitement",
        result_products: "Produits Recommandés",
        chat_welcome: "Bonjour! Je suis AgriAI. Comment puis-je vous aider aujourd'hui?",
        chat_placeholder: "Écrivez votre message ici...",
        settings_title: "Paramètres de l'application",
        lang_select_label: "Langue",
        btn_new_scan: "Nouveau Scan",
        status_healthy: "Sain",
        status_sick: "Infecté"
    },
    ar: {
        nav_home: "الرئيسية",
        nav_prediction: "تشخيص النبات",
        nav_chatbot: "المساعد الذكي",
        nav_settings: "الإعدادات",
        title_home: "لوحة التحكم",
        title_prediction: "تشخيص أمراض النبات",
        title_chatbot: "محادثة AgriAI",
        title_settings: "الإعدادات",
        hero_title: "محاصيل سليمة، مزارعون سعداء",
        hero_subtitle: "نصائح زراعية خبيرة وكشف للأمراض بين يديك.",
        action_scan_title: "بدء التشخيص",
        action_scan_desc: "ارفع صورة لورقة مصابة للحصول على تشخيص فوري.",
        action_chat_title: "اسأل المساعد",
        action_chat_desc: "احصل على نصائح مهنية حول المحاصيل والتربة.",
        upload_text: "اسحب الصورة أو انقر للرفع",
        upload_btn: "اختر صورة",
        analyzing_text: "Agri-AI يقوم بتحليل نباتك...",
        result_diagnosis: "التشخيص",
        result_confidence: "الدقة",
        result_treatment: "خطة العلاج",
        result_products: "المنتجات الموصى بها",
        chat_welcome: "مرحباً! أنا AgriAI. كيف يمكنني مساعدتك في محاصيلك اليوم؟",
        chat_placeholder: "اكتب رسالتك هنا...",
        settings_title: "إعدادات التطبيق",
        lang_select_label: "اللغة",
        btn_new_scan: "فحص جديد",
        status_healthy: "سليم",
        status_sick: "مصاب"
    },
    darija: {
        nav_home: "الرئيسية",
        nav_prediction: "قلب النبات",
        nav_chatbot: "المساعد",
        nav_settings: "الإعدادات",
        title_home: "لوحة التحكم",
        title_prediction: "تشخيص المرض",
        title_chatbot: "الهضرة مع المساعد",
        title_settings: "الإعدادات",
        hero_title: "غرس صحيح، فلاح فرحان",
        hero_subtitle: "نصائح ديال الخبراء وكشف الأمراض بين يديك.",
        action_scan_title: "بدا التشخيص",
        action_scan_desc: "صيفط تصويرة ديال الورقة المريضة باش تعرف أش عندها.",
        action_chat_title: "سول المساعد",
        action_chat_desc: "خد نصائح فلاحية على الغرس والتربة.",
        upload_text: "حط التصويرة هنا ولا كليكي باش تختارها",
        upload_btn: "ختار تصويرة",
        analyzing_text: "Agri-AI كايقلب الغرسة ديالك...",
        result_diagnosis: "التشخيص",
        result_confidence: "الثقة",
        result_treatment: "خطة العلاج",
        result_products: "البرودويات اللي كنصحو بيهم",
        chat_welcome: "السلام! أنا AgriAI. باش نقدر نعاونك فالفلاحة ديالك اليوم؟",
        chat_placeholder: "اكتب هنا...",
        settings_title: "إعدادات التطبيق",
        lang_select_label: "اللغة",
        btn_new_scan: "فحص جديد",
        status_healthy: "صحيح",
        status_sick: "مريض"
    }
};

class AgriApp {
    constructor() {
        this.currentLanguage = localStorage.getItem('agri_lang') || 'en';
        this.chatHistory = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.applyLanguage();
        this.navigateTo('home');
    }

    bindEvents() {
        // Navigation clicks
        document.querySelectorAll('[data-page]').forEach(el => {
            el.addEventListener('click', (e) => {
                const page = el.getAttribute('data-page');
                this.navigateTo(page);
            });
        });

        // Language change
        document.getElementById('lang-select').value = this.currentLanguage;
        document.getElementById('lang-select').addEventListener('change', (e) => {
            this.setLanguage(e.target.value);
        });

        // Chat send
        document.getElementById('send-btn').addEventListener('click', () => this.handleChat());
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleChat();
        });

        // File upload
        const fileInput = document.getElementById('file-input');
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.processPrediction(e.target.files[0]);
            }
        });

        // Drag and drop
        const dropZone = document.getElementById('drop-zone');
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) {
                this.processPrediction(e.dataTransfer.files[0]);
            }
        });
    }

    navigateTo(pageId) {
        // Update UI active states
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) targetPage.classList.add('active');

        document.querySelectorAll('.nav-item').forEach(el => {
            if (el.getAttribute('data-page') === pageId) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        });

    }

    setLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('agri_lang', lang);
        this.applyLanguage();
        this.navigateTo(document.querySelector('.page.active').id.split('-')[0]);
    }

    applyLanguage() {
        const langData = translations[this.currentLanguage];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (langData[key]) el.textContent = langData[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (langData[key]) el.placeholder = langData[key];
        });

        document.getElementById('lang-display').textContent = this.currentLanguage.toUpperCase();

        // Handle RTL for Arabic and Darija
        if (['ar', 'darija'].includes(this.currentLanguage)) {
            document.body.classList.add('rtl');
        } else {
            document.body.classList.remove('rtl');
        }
    }

    // Prediction Logic
    async processPrediction(file) {
        // Preview image
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('result-preview').src = e.target.result;
        };
        reader.readAsDataURL(file);

        // Show loading
        document.getElementById('upload-section').classList.add('hidden');
        document.getElementById('processing-state').classList.remove('hidden');
        document.getElementById('result-section').classList.add('hidden');

        const formData = new FormData();
        formData.append('file', file);
        formData.append('language', this.currentLanguage);

        try {
            const response = await fetch('/api/predict', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('API Error');

            const data = await response.json();
            this.showResults(data);
        } catch (err) {
            console.error(err);
            alert("Error processing image. Please try again.");
            this.resetPrediction();
        }
    }

    showResults(data) {
        document.getElementById('processing-state').classList.add('hidden');
        document.getElementById('result-section').classList.remove('hidden');

        // Text data
        const isHealthy = data.class_name.toLowerCase().includes('healthy');
        const badgeEl = document.getElementById('status-badge');
        badgeEl.className = 'badge ' + (isHealthy ? 'badge-healthy' : 'badge-sick');
        badgeEl.textContent = translations[this.currentLanguage][isHealthy ? 'status_healthy' : 'status_sick'];

        document.getElementById('disease-name').textContent = data.class_name.replace(/_/g, ' ');
        document.getElementById('confidence-value').textContent = `${(data.confidence * 100).toFixed(1)}%`;
        document.getElementById('confidence-fill').style.width = `${data.confidence * 100}%`;

        // Simplified explanation & Solution
        document.getElementById('simplified-explanation').textContent = data.simplified_explanation || data.solution;

        // Treatment steps (reformulating simple text into list if needed)
        const treatmentEl = document.getElementById('treatment-content');
        treatmentEl.innerHTML = '';
        const steps = (data.solution).split('. ').filter(s => s.trim().length > 0);
        const ul = document.createElement('ul');
        steps.forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            ul.appendChild(li);
        });
        treatmentEl.appendChild(ul);

        // Product recommendations
        const productGrid = document.getElementById('product-grid');
        productGrid.innerHTML = '';

        if (data.recommended_products && data.recommended_products.length > 0) {
            data.recommended_products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <img class="product-img" src="${product.image_url}" alt="${product.name}" onerror="this.src='/products/fungicide_copper.png'">
                    <h4>${product.name}</h4>
                    <p>${product.description}</p>
                `;
                productGrid.appendChild(card);
            });
        }
    }

    resetPrediction() {
        document.getElementById('file-input').value = '';
        document.getElementById('upload-section').classList.remove('hidden');
        document.getElementById('processing-state').classList.add('hidden');
        document.getElementById('result-section').classList.add('hidden');
    }

    // Chat Logic
    async handleChat() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        if (!message) return;

        // User message
        this.addChatMessage('user', message);
        input.value = '';

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: message,
                    history: this.chatHistory,
                    language: this.currentLanguage
                })
            });

            const data = await response.json();
            const botResponse = data.response;

            this.addChatMessage('model', botResponse);
            this.chatHistory.push({ role: 'user', content: message });
            this.chatHistory.push({ role: 'model', content: botResponse });
        } catch (err) {
            this.addChatMessage('model', "Sorry, I'm having trouble connecting to the brain. Please try again later.");
        }
    }

    addChatMessage(role, text) {
        const container = document.getElementById('chat-messages');
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${role}`;
        msgDiv.innerHTML = `<div class="bubble">${text}</div>`;
        container.appendChild(msgDiv);
        container.scrollTop = container.scrollHeight;
    }
}

// Initialize the app
const app = new AgriApp();
window.app = app;
console.log("Agri-AI App Initialized");
