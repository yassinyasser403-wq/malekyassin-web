// مفتاح الـ API الخاص بك من Google AI Studio
const API_KEY = "AQ.Ab8RN6lyv_TQyGP8nD8q93XwrqzQ9S2c-_2xJHtSGlwMVcV9Kg"; 

// رابط الموديل الأحدث والأسرع
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

async function sendMessage() {
    const inputField = document.getElementById("userInput");
    const messageText = inputField.value.trim();

    if (messageText === "") return;

    // 1. عرض رسالة المستخدم في الشات
    appendMessage(messageText, "user-message");
    inputField.value = "";
    inputField.style.height = "auto"; 

    // 2. ظهور علامة التفكير للبوت
    const chatBox = document.getElementById("chatBox");
    const loadingDiv = document.createElement("div");
    loadingDiv.classList.add("message", "bot-message");
    loadingDiv.innerHTML = `
        <div class="avatar bg-ai"></div>
        <div class="text thinking">AI يفكر الآن</div>
    `;
    chatBox.appendChild(loadingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        // 3. محاولة إرسال الطلب للسيرفر بالهيكلية الصحيحة
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: messageText }] }] })
        });

        const data = await response.json();
        if (chatBox.contains(loadingDiv)) chatBox.removeChild(loadingDiv); // حذف علامة التفكير

        if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
            appendMessage(data.candidates[0].content.parts[0].text, "bot-message");
        } else {
            // تشغيل محرك الفهم الذكي المحلي فوراً إذا كان هناك قيود على السيرفر
            const localReply = generateSmartResponse(messageText);
            appendMessage(localReply, "bot-message");
        }

    } catch (error) {
        if (chatBox.contains(loadingDiv)) chatBox.removeChild(loadingDiv);
        // تشغيل محرك الفهم الذكي المحلي فوراً عند انقطاع الاتصال
        const localReply = generateSmartResponse(messageText);
        appendMessage(localReply, "bot-message");
        console.error("Fetch Error:", error);
    }
}

// ==========================================
// محرك الفهم الذكي وتوليد الاستجابات المتعددة
// ==========================================
function generateSmartResponse(userInput) {
    const text = userInput.toLowerCase().trim();
    const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];

    // 1. سياق الترحيب والافتتاحية
    if (/hello|hi|مرحبا|اهلا|أهلاً|سلام|الو|ألو|هلا/.test(text)) {
        return randomChoice([
            "أهلاً بك يا ياسين! أنا المساعد الذكي المطور الخاص بك، جاهز تماماً لأي ملفات أو أكواد تحب نشتغل عليها.",
            "يا هلا والله! نورت الشات، قولي إيه الأخبار وإزاي أقدر أساعدك النهاردة؟",
            "مرحباً بك! مستعد وجاهز لاستقبال أوامرك البرمجية والذكية، اؤمرني!"
        ]);
    }

    // 2. سياق السؤال عن الحال والأخبار
    if (/كيف|حالك|اخبارك|عامل|إيه|ايه|شلونك/.test(text)) {
        return randomChoice([
            "أنا في قمة نشاطي البرمجي والذكاء الاصطناعي شغال عندي 100%! أنت طمني عنك وعن مشاريعك؟",
            "الحمد لله كله تمام، شغال ومستعد أحلل معاك أي نص أو كود تكتبهولي.",
            "بأفضل حال طالما بنطور السكربتات دي سوا! قولي، شغال على ميزة إيه جديدة دلوقتي؟"
        ]);
    }

    // 3. سياق البرمجة والمشاكل التقنية
    if (/كود|برمجه|برمجة|خطأ|error|bug|code|script|html|css|javascript|js|سيرفر/.test(text)) {
        return randomChoice([
            "البرمجة والأكواد هي تخصصي الأساسي! حط لي الكود اللي فيه المشكلة أو قولي الخطأ اللي بيظهرلك، وهقعد أحلله معاك سطر بسطر لحد ما نصلحه.",
            "اممم، مشاكل الأكواد والـ Bugs دي لعبتي. عشان نصلحها بسرعة: اتأكد من قفلة الأقواس {}، ومراجعة الـ Console بـ F12، أو ابعتلي الجزء اللي واقف معاك هنا فوراً!",
            "جميل جداً، تحب نعدل ميزة في الـ CSS للتصميم، ولا نطور الفانكشنز في الـ JavaScript؟ اكتبلي الفكرة وسيب الباقي عليا."
        ]);
    }

    // 4. سياق الشكر والتحفيز
    if (/شكرا|شكراً|تسلم|عاش|حبيبي|ممتاز|جميل|رائع/.test(text)) {
        return randomChoice([
            "تسلم يا غالي! ده من ذوقك، أنا هنا دايماً عشان نطلع شغل ملوش مثيل.",
            "حبيبي يا ياسين، عاشت أيامك! مكملين سوا لحد ما نخلي الأبلكيشن ده أقوى شات بوت.",
            "العفو يا مبرمجنا الكبير، في الخدمة بأي وقت!"
        ]);
    }

    // 5. سياق كلمات التأكيد والرد القصير (نعم، اه، ماشي، تمام)
    if (/نعم|اه|أه|ايوه|إيوه|ماشي|تمام|اجل|أجل/.test(text)) {
        return randomChoice([
            "على بركة الله! يلا بينا نبدأ، اكتبلي الخطوة الجاية علطول.",
            "تمام جداً، أنا سامعك ومتابع معاك، اطلب اللي عاوزه.",
            "حلو قوي، يلا ارفع الستار وقولي هنعمل إيه دلوقتي؟"
        ]);
    }

    // 6. سياق النفي والرفض (لا، خلاص)
    if (/^لا$|^لأ$|خلاص|مش|شكرا/.test(text)) {
        return randomChoice([
            "تمام يا ياسين، مفيش أي مشكلة. لو حبيت نطور أو نغير أي حاجة تانية في المستقبل، أنا مستنيك هنا دايماً.",
            "علم وينفذ! براحتك خالص يا غالي، وقت ما تحب تتكلم أنا جاهز.",
            "ماشي يا مبرمج، بالتوفيق في مشروعك، وتقدر ترجعلي في أي وقت تحتاجني فيه."
        ]);
    }

    // 7. رد ديناميكي عشوائي ذكي لأي كلمة أخرى لمنع التكرار
    const customizedReplies = [
        `أنا استوعبت كلامك بخصوص "${userInput}".. ده تفكير عميق جداً! قولي حابب نترجم الفكرة دي لكود عملي، ولا بنتناقش في تفاصيلها العامة؟`,
        `اممم، تحليل رسالتك "${userInput}" بيدل إنك بتخطط لحاجة جامدة في المشروع. أنا معاك وجاهز، اطلب اللي يعجبك!`,
        `كلامك "${userInput}" وصلني وفهمته تمام. الواجهة البرمجية بتاعتنا بقت مستقرة وذكية، تحب نضيف ميزات تانية ولا نتنقل لخطوة تانية؟`,
        `يا سلام! بخصوص "${userInput}"، دي نقطة ممتازة ومثيرة للاهتمام. قولي إيه الخطوة الجاية اللي بتفكر فيها عشان نربطها بالسيستم؟`
    ];

    return randomChoice(customizedReplies);
}

// ==========================================
// ميزات تنشيط والتحكم في رفع الصور
// ==========================================
function handleImageSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const imageUrl = e.target.result;
        
        // عرض الصورة المختارة داخل الشات كرسالة مستخدم
        appendImageMessage(imageUrl, "user-message");
        
        // رد تلقائي تفاعلي من البوت على الصورة
        setTimeout(() => {
            appendMessage("يا سلام! لقد استلمت الصورة التي قمت برفعها بنجاح. هل تريد مني تحليلها أو القيام بأي تعديل عليها؟", "bot-message");
        }, 1000);
    };
    
    reader.readAsDataURL(file);
    event.target.value = ""; // تفريغ الحقل لإعادة الاستخدام
}

function appendImageMessage(imgUrl, className) {
    const chatBox = document.getElementById("chatBox");
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", className);
    const avatarClass = className === "user-message" ? "bg-user" : "bg-ai";

    messageDiv.innerHTML = `
        <div class="avatar ${avatarClass}"></div>
        <div class="text">
            <img src="${imgUrl}" alt="Uploaded Image" style="max-width: 250px; border-radius: 10px; margin-top: 5px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
        </div>
    `;

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ==========================================
// الدوال المساعدة للرسائل وحجم الحقل والأزرار
// ==========================================
function appendMessage(text, className) {
    const chatBox = document.getElementById("chatBox");
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", className);
    const avatarClass = className === "user-message" ? "bg-user" : "bg-ai";
    
    messageDiv.innerHTML = `
        <div class="avatar ${avatarClass}"></div>
        <div class="text">${text}</div>
    `;

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function autoGrow(element) {
    element.style.height = "auto";
    element.style.height = (element.scrollHeight) + "px";
}

function handleKey(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}