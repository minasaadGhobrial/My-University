// Egyptian Colleges Data - Cleaned List
const collegesData = [
    {
        id: 1,
        name: "كلية الطب",
        englishName: "Faculty of Medicine",
        icon: "fas fa-user-md",
        description: "تختص بدراسة الطب البشري والعلوم الطبية",
        universities: 25,
        students: "120,000+",
        coordination: "91.56% فأكثر",
        minPercentage: 91.56,
        track: "علمي علوم",
        videoId: "2h7MI9iHmlw"
    },
    {
        id: 2,
        name: "كلية طب الأسنان",
        englishName: "Faculty of Dentistry",
        icon: "fas fa-tooth",
        description: "تختص بدراسة طب الأسنان والعلوم السنية",
        universities: 22,
        students: "45,000+",
        coordination: "90.63% فأكثر",
        minPercentage: 90.63,
        track: "علمي علوم",
        videoId: "NsWXb_4aDWY"
    },
    {
        id: 3,
        name: "كلية الهندسة",
        englishName: "Faculty of Engineering",
        icon: "fas fa-cogs",
        description: "تختص بدراسة الهندسة والتكنولوجيا",
        universities: 30,
        students: "200,000+",
        coordination: "88.44% فأكثر",
        minPercentage: 88.44,
        track: "علمي رياضة",
        videoId: "HtMTBG71IVg"
    },
    {
        id: 4,
        name: "كلية الإعلام",
        englishName: "Faculty of Media",
        icon: "fas fa-broadcast-tower",
        description: "تختص بدراسة الإعلام والاتصال الجماهيري",
        universities: 15,
        students: "80,000+",
        coordination: "81.3% فأكثر",
        minPercentage: 81.3,
        track: "أدبي / علمي",
        videoId: "kY9cndHPynI"
    },
    {
        id: 5,
        name: "كلية هندسة البترول",
        englishName: "Faculty of Petroleum Engineering",
        icon: "fas fa-oil-can",
        description: "تختص بدراسة هندسة البترول والغاز",
        universities: 8,
        students: "25,000+",
        coordination: "89% فأكثر",
        minPercentage: 89,
        track: "علمي رياضة",
        videoId: "FHFmk3RHwEw"
    },
    {
        id: 6,
        name: "كلية الحاسبات والمعلومات",
        englishName: "Faculty of Computer Science, Information and AI",
        icon: "fas fa-laptop-code",
        description: "تختص بدراسة علوم الحاسب ونظم المعلومات والذكاء الاصطناعي",
        universities: 35,
        students: "180,000+",
        coordination: "83% فأكثر",
        minPercentage: 83,
        track: "علمي رياضة / علوم",
        videoId: "8U5RLop_zw4"
    },
    {
        id: 7,
        name: "كلية التمريض",
        englishName: "Faculty of Nursing",
        icon: "fas fa-user-nurse",
        description: "تختص بدراسة التمريض والرعاية الصحية",
        universities: 20,
        students: "60,000+",
        coordination: "76% فأكثر",
        minPercentage: 76,
        track: "علمي علوم",
        videoId: "cyhnF1yn7VA",
        additionalVideos: ["BD0Ek3Pff9s"]
    },
    {
        id: 8,
        name: "كلية التربية الرياضية",
        englishName: "Faculty of Physical Education",
        icon: "fas fa-running",
        description: "تختص بدراسة التربية الرياضية والعلوم الرياضية",
        universities: 18,
        students: "45,000+",
        coordination: "50% فأكثر + قدرات",
        minPercentage: 50,
        track: "جميع الشعب",
        videoId: "E_0bLE565Wc",
        additionalVideos: ["F8vJtvN7OVE"]
    },
    {
        id: 9,
        name: "كلية الآداب",
        englishName: "Faculty of Arts",
        icon: "fas fa-book-open",
        description: "تختص بدراسة الآداب والعلوم الإنسانية",
        universities: 28,
        students: "150,000+",
        coordination: "64% فأكثر",
        minPercentage: 64,
        track: "أدبي / علمي",
        videoId: "ee5PfN6DC8U"
    },
    {
        id: 11,
        name: "كلية الألسن",
        englishName: "Faculty of Al-Alsun",
        icon: "fas fa-language",
        description: "تختص بدراسة اللغات والترجمة",
        universities: 10,
        students: "35,000+",
        coordination: "83% فأكثر",
        minPercentage: 83,
        track: "أدبي / علمي",
        videoId: "iRZWhflUhEE"
    },
    {
        id: 12,
        name: "كلية الزراعة",
        englishName: "Faculty of Agriculture",
        icon: "fas fa-seedling",
        description: "تختص بدراسة الزراعة والعلوم الزراعية",
        universities: 22,
        students: "70,000+",
        coordination: "68% فأكثر",
        minPercentage: 68,
        track: "علمي علوم",
        videoId: "Hbkr8xk6To8"
    },
    {
        id: 13,
        name: "كلية العلوم",
        englishName: "Faculty of Science",
        icon: "fas fa-flask",
        description: "تختص بدراسة العلوم الطبيعية والرياضيات",
        universities: 25,
        students: "120,000+",
        coordination: "68.75% فأكثر",
        minPercentage: 68.75,
        track: "علمي علوم / رياضة",
        videoId: "konlmSzdRh0"
    },
    {
        id: 14,
        name: "كلية التربية النوعية",
        englishName: "Faculty of Specific Education",
        icon: "fas fa-chalkboard-teacher",
        description: "تختص بدراسة التربية النوعية والمتخصصة",
        universities: 15,
        students: "50,000+",
        coordination: "راجع التنسيق حسب الجامعة",
        minPercentage: 50,
        track: "أدبي / علمي",
        videoId: "QiNFU8iAS88"
    },
    {
        id: 15,
        name: "كلية التربية للطفولة المبكرة",
        englishName: "Faculty of Early Childhood Education",
        icon: "fas fa-baby",
        description: "تختص بدراسة تربية الطفل في المراحل المبكرة",
        universities: 12,
        students: "30,000+",
        coordination: "راجع التنسيق حسب الجامعة",
        minPercentage: 50,
        track: "أدبي / علمي",
        videoId: "soG7zyPCHmQ"
    },
    {
        id: 16,
        name: "كلية الحقوق",
        englishName: "Faculty of Law",
        icon: "fas fa-balance-scale",
        description: "تختص بدراسة القانون والعلوم القانونية",
        universities: 20,
        students: "90,000+",
        coordination: "61.7% فأكثر",
        minPercentage: 61.7,
        track: "أدبي / علمي",
        videoId: "pbny6HLfHf4"
    },
    {
        id: 17,
        name: "كلية الصيدلة",
        englishName: "Faculty of Pharmacy",
        icon: "fas fa-pills",
        description: "تختص بدراسة الصيدلة والعلوم الصيدلية",
        universities: 18,
        students: "55,000+",
        coordination: "88.75% فأكثر",
        minPercentage: 88.75,
        track: "علمي علوم",
        videoId: "soG7zyPCHmQ"
    },
    {
        id: 18,
        name: "كلية العلاج الطبيعي",
        englishName: "Faculty of Physical Therapy",
        icon: "fas fa-hand-holding-heart",
        description: "تختص بدراسة العلاج الطبيعي وإعادة التأهيل",
        universities: 10,
        students: "25,000+",
        coordination: "89.69% فأكثر",
        minPercentage: 89.69,
        track: "علمي علوم",
        videoId: "DX3OG5rrmVw"
    },
    {
        id: 19,
        name: "كلية الطب البيطري",
        englishName: "Faculty of Veterinary Medicine",
        icon: "fas fa-paw",
        description: "تختص بدراسة الطب البيطري وعلوم الحيوان",
        universities: 12,
        students: "35,000+",
        coordination: "86% فأكثر",
        minPercentage: 86,
        track: "علمي علوم",
        videoId: "n_0EgroXta0"
    },
    {
        id: 20,
        name: "كلية السياحة والفنادق",
        englishName: "Faculty of Tourism and Hotels",
        icon: "fas fa-hotel",
        description: "تختص بدراسة السياحة وإدارة الفنادق",
        universities: 15,
        students: "40,000+",
        coordination: "59.5% فأكثر",
        minPercentage: 59.5,
        track: "أدبي / علمي",
        videoId: "lUrBVfGKJzM"
    },
    {
        id: 21,
        name: "كلية التربية",
        englishName: "Faculty of Education",
        icon: "fas fa-graduation-cap",
        description: "تختص بدراسة التربية وطرق التدريس",
        universities: 25,
        students: "100,000+",
        coordination: "67.5% فأكثر",
        minPercentage: 67.5,
        track: "أدبي / علمي",
        videoId: "B1x_34XHwbA",
        additionalVideos: ["QiNFU8iAS88"]
    },
    {
        id: 22,
        name: "كلية الفنون الجميلة",
        englishName: "Faculty of Fine Arts",
        icon: "fas fa-palette",
        description: "تختص بدراسة الفنون الجميلة والتشكيلية",
        universities: 8,
        students: "20,000+",
        coordination: "68.9% فأكثر + قدرات",
        minPercentage: 68.9,
        track: "أدبي / علمي",
        videoId: "2Gj-uVZMbCU"
    },
    {
        id: 23,
        name: "كلية الاقتصاد والعلوم السياسية",
        englishName: "Faculty of Economics and Political Science",
        icon: "fas fa-chart-line",
        description: "تختص بدراسة الاقتصاد والعلوم السياسية",
        universities: 12,
        students: "45,000+",
        coordination: "84.9% فأكثر",
        minPercentage: 84.9,
        track: "أدبي / علمي",
        videoId: "pD9Wm08LzWE"
    },
    {
        id: 24,
        name: "كلية الذكاء الاصطناعي",
        englishName: "Faculty of Artificial Intelligence",
        icon: "fas fa-brain",
        description: "تختص بدراسة الذكاء الاصطناعي والتعلم الآلي",
        universities: 8,
        students: "15,000+",
        coordination: "84% فأكثر",
        minPercentage: 84,
        track: "علمي رياضة / علوم",
        videoId: "SM69XPR6lFI"
    },
    {
        id: 25,
        name: "كلية الأعمال",
        englishName: "Faculty of Business",
        icon: "fas fa-briefcase",
        description: "تختص بدراسة إدارة الأعمال والتجارة",
        universities: 20,
        students: "80,000+",
        coordination: "68% فأكثر",
        minPercentage: 68,
        track: "أدبي / علمي",
        videoId: "4XR4TWZBzfw"
    }
];

const collegePageMap = {
    1: 'faculty-of-medicine.html',
    2: 'faculty-of-dentistry.html',
    3: 'faculty-of-engineering.html',
    4: 'faculty-of-media.html',
    5: 'faculty-of-petroleum-engineering.html',
    6: 'faculty-of-computer-science-information-and-ai.html',
    7: 'faculty-of-nursing.html',
    8: 'faculty-of-physical-education.html',
    9: 'faculty-of-arts.html',
    11: 'faculty-of-al-alsun.html',
    12: 'faculty-of-agriculture.html',
    13: 'faculty-of-science.html',
    14: 'Faculty of Specific Education.html',
    15: 'faculty-of-early-childhood-education.html',
    16: 'faculty-of-law.html',
    17: 'faculty-of-pharmacy.html',
    18: 'faculty-of-physical-therapy.html',
    19: 'faculty-of-veterinary-medicine.html',
    20: 'faculty-of-tourism-and-hotels.html',
    21: 'faculty-of-education.html',
    22: 'faculty-of-fine-arts.html',
    23: 'faculty-of-economics-and-political-science.html',
    24: 'faculty-of-artificial-intelligence.html',
    25: 'faculty-of-business.html'
};

function normalizeArabicText(value) {
    return String(value || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[ًٌٍَُِّْ]/g, "")
        .trim();
}

function parseCoordinationQuery(value) {
    const normalized = String(value || "").replace(/[٪%]/g, "").replace(",", ".").trim();
    const match = normalized.match(/\d+(?:\.\d+)?/);
    if (!match) return null;
    const numeric = Number(match[0]);
    if (!Number.isFinite(numeric)) return null;
    return numeric > 100 ? (numeric / 410) * 100 : numeric;
}

function isCoordinationSearch(value) {
    return /^\s*\d+(?:[\.,]\d+)?\s*[٪%]?\s*$/.test(String(value || ""));
}

// DOM Elements
const collegesGrid = document.getElementById('collegesGrid');
const searchInput = document.getElementById('searchInput');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(pointer: fine)');

// Interactive Features
let isDragging = false;
let mouseTrail = [];
let currentDragElement = null;
let dragOffset = { x: 0, y: 0 };
let dragDocumentListenersReady = false;
let mouseTrailFrame = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', initializePage);

function initializePage() {
    if (collegesGrid) {
        displayColleges(collegesData);
    }

    setupSearch();
    setupInteractiveFeatures();
    setupKeyboardNavigation();
    setupThemeToggle();
    setupSearchBoxEffects();

    if (shouldRunDecorativeEffects()) {
        createParticleSystem();
        setupMouseEffects();
        createLightingEffects();
    }
}

function shouldRunDecorativeEffects() {
    return finePointer.matches && !prefersReducedMotion.matches;
}

// Display colleges in the grid
function displayColleges(colleges) {
    if (!collegesGrid) return;

    collegesGrid.innerHTML = '';
    
    if (colleges.length === 0) {
        collegesGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search" style="font-size: 3rem; color: #667eea; margin-bottom: 1rem;"></i>
                <h3>لا توجد نتائج</h3>
                <p>No results found</p>
            </div>
        `;
        return;
    }

    const fragment = document.createDocumentFragment();

    colleges.forEach((college, index) => {
        const collegeCard = createCollegeCard(college, index);
        fragment.appendChild(collegeCard);
    });

    collegesGrid.appendChild(fragment);
}

// Create a college card element
function createCollegeCard(college, index) {
    const card = document.createElement('div');
    card.className = 'college-card fade-in';
    card.style.animationDelay = `${index * 0.07}s`;
    card.dataset.collegeId = college.id;
    card.dataset.coordination = college.minPercentage || '';
    card.tabIndex = 0;

    const coordination = college.coordination || "راجع التنسيق";
    const track = college.track || "حسب الشعبة";

    card.innerHTML = `
        <div class="card-shine"></div>
        <div class="college-icon-wrap">
            <i class="${college.icon}"></i>
        </div>
        <h3>${college.name}</h3>
        <p class="english-name">${college.englishName}</p>
        <p class="college-description">${college.description}</p>
        <div class="college-meta">
            <span class="coordination-badge"><i class="fas fa-chart-line"></i> تنسيق ${coordination}</span>
            <span class="track-badge"><i class="fas fa-stream"></i> ${track}</span>
        </div>
        <div class="stats">
            <div class="stat">
                <div class="number">${college.universities}</div>
                <div class="label">جامعة</div>
            </div>
            <div class="stat">
                <div class="number">${college.students}</div>
                <div class="label">طالب</div>
            </div>
        </div>
        <div class="card-overlay">
            <span class="click-hint"><i class="fas fa-arrow-left"></i> افتح صفحة الكلية</span>
        </div>
    `;

    card.addEventListener('click', (event) => {
        navigateToCollege(college);
    });

    card.addEventListener('mouseenter', () => {
        addGlowEffect(card);
        if (shouldRunDecorativeEffects()) {
            playHoverSound();
            createLightningEffect(card);
        }
    });

    card.addEventListener('mouseleave', () => {
        removeGlowEffect(card);
    });

    if (finePointer.matches) {
        card.addEventListener('mousemove', (event) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
            card.style.setProperty('--my', `${event.clientY - rect.top}px`);
        });
    }

    setupDragAndDrop(card);

    return card;
}

// Setup drag and drop for college cards
function setupDragAndDrop(card) {
    card.addEventListener('mousedown', startDrag);
    card.addEventListener('touchstart', startDrag, { passive: false });

    if (dragDocumentListenersReady) return;

    document.addEventListener('mousemove', drag);
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);
    dragDocumentListenersReady = true;
}

function getPointerPosition(event) {
    const point = event.touches?.[0] || event.changedTouches?.[0] || event;
    if (typeof point.clientX !== 'number' || typeof point.clientY !== 'number') return null;
    return { x: point.clientX, y: point.clientY };
}

function startDrag(e) {
    const pointer = getPointerPosition(e);
    if (!pointer) return;

    e.preventDefault();
    isDragging = true;
    currentDragElement = e.target.closest('.college-card');
    
    if (currentDragElement) {
        currentDragElement.style.zIndex = '1000';
        currentDragElement.style.transform = 'scale(1.05) rotate(2deg)';
        
        const rect = currentDragElement.getBoundingClientRect();
        dragOffset.x = pointer.x - rect.left;
        dragOffset.y = pointer.y - rect.top;
        
        // Add dragging class
        currentDragElement.classList.add('dragging');
    }
}

function drag(e) {
    if (!isDragging || !currentDragElement) return;
    const pointer = getPointerPosition(e);
    if (!pointer) return;

    e.preventDefault();
    
    const x = pointer.x - dragOffset.x;
    const y = pointer.y - dragOffset.y;
    
    currentDragElement.style.position = 'fixed';
    currentDragElement.style.left = x + 'px';
    currentDragElement.style.top = y + 'px';
    currentDragElement.style.pointerEvents = 'none';
}

function endDrag() {
    if (!isDragging || !currentDragElement) return;
    
    isDragging = false;
    
    // Reset card position
    currentDragElement.style.position = '';
    currentDragElement.style.left = '';
    currentDragElement.style.top = '';
    currentDragElement.style.zIndex = '';
    currentDragElement.style.transform = '';
    currentDragElement.style.pointerEvents = '';
    
    // Remove dragging class
    currentDragElement.classList.remove('dragging');
    
    currentDragElement = null;
}

// Navigate to individual college page
function navigateToCollege(college) {
    localStorage.setItem('selectedCollege', JSON.stringify(college));

    const pageUrl = collegePageMap[college.id] || 'college.html';
    window.location.href = pageUrl;
}

// Setup search functionality
function setupSearch() {
    if (!searchInput) return;

    searchInput.addEventListener('input', function() {
        const rawTerm = this.value;
        const textTerm = normalizeArabicText(rawTerm);
        const numericPercent = parseCoordinationQuery(rawTerm);
        const numericMode = isCoordinationSearch(rawTerm) && numericPercent !== null;

        const filteredColleges = collegesData.filter(college => {
            if (numericMode) {
                return Number(college.minPercentage || 0) <= numericPercent;
            }

            const searchableText = normalizeArabicText([
                college.name,
                college.englishName,
                college.description,
                college.coordination,
                college.track
            ].join(' '));

            return searchableText.includes(textTerm);
        }).sort((a, b) => {
            if (!numericMode) return 0;
            return Number(b.minPercentage || 0) - Number(a.minPercentage || 0);
        });

        displayColleges(filteredColleges);

        if (rawTerm.length > 0) {
            this.style.animation = 'searchGlow 0.5s ease-in-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        }
    });
}

// Setup interactive features
function setupInteractiveFeatures() {
    document.addEventListener('click', createClickEffect, { passive: true });
}

// Add glow effect to cards
function addGlowEffect(card) {
    card.style.boxShadow = '0 0 30px rgba(102, 126, 234, 0.6)';
    card.style.transform = 'translateY(-5px) scale(1.02)';
}

function removeGlowEffect(card) {
    card.style.boxShadow = '';
    card.style.transform = '';
}

// Create lightning effect
function createLightningEffect(card) {
    const lightning = document.createElement('div');
    lightning.className = 'lightning-effect';
    lightning.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        opacity: 0;
        animation: lightning 0.3s ease-out;
        pointer-events: none;
        z-index: 10;
        border-radius: 20px;
    `;
    
    card.appendChild(lightning);
    
    setTimeout(() => {
        lightning.remove();
    }, 300);
}

// Create particle system
function createParticleSystem() {
    if (!shouldRunDecorativeEffects()) return;

    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    document.body.appendChild(particleContainer);
    
    // Create particles
    for (let i = 0; i < 24; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(102, 126, 234, 0.6);
        border-radius: 50%;
        pointer-events: none;
        animation: float 6s infinite linear;
        filter: drop-shadow(0 0 5px rgba(102, 126, 234, 0.8));
    `;
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
    
    container.appendChild(particle);
}

// Create lighting effects
function createLightingEffects() {
    if (!shouldRunDecorativeEffects()) return;

    // Add ambient lighting
    const ambientLight = document.createElement('div');
    ambientLight.className = 'ambient-light';
    ambientLight.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at 50% 50%, rgba(102, 126, 234, 0.05) 0%, transparent 70%);
        pointer-events: none;
        z-index: -1;
        animation: ambientPulse 4s ease-in-out infinite;
    `;

    document.body.appendChild(ambientLight);

    // Add dynamic lighting orbs
    createDynamicLightingOrbs();

    // Add floating geometric shapes
    createFloatingShapes();

    // Add animated background patterns
    createAnimatedBackground();

    // Add interactive cursor effects
    createInteractiveCursor();

    // Add wave animations
    createWaveAnimations();
}

// Create dynamic lighting orbs that follow mouse
function createDynamicLightingOrbs() {
    for (let i = 0; i < 3; i++) {
        const orb = document.createElement('div');
        orb.className = 'dynamic-orb';
        orb.style.cssText = `
            position: fixed;
            width: ${60 + i * 20}px;
            height: ${60 + i * 20}px;
            background: radial-gradient(circle, rgba(102, 126, 234, ${0.3 - i * 0.1}) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            transition: transform 0.3s ease-out;
            filter: blur(${i * 2}px);
        `;
        document.body.appendChild(orb);
    }

    let latestPointer = null;
    let animationFrame = null;

    document.addEventListener('mousemove', (e) => {
        latestPointer = { x: e.clientX, y: e.clientY };
        if (animationFrame) return;

        animationFrame = requestAnimationFrame(() => {
            animationFrame = null;
            if (!latestPointer) return;

            const orbs = document.querySelectorAll('.dynamic-orb');
            orbs.forEach((orb, index) => {
                const width = parseInt(orb.style.width, 10);
                const offset = index * 12;
                const x = latestPointer.x - width / 2 - offset;
                const y = latestPointer.y - width / 2 - offset;
                orb.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }, { passive: true });
}

// Create floating geometric shapes
function createFloatingShapes() {
    const shapes = ['triangle', 'square', 'circle', 'hexagon'];
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];

    for (let i = 0; i < 15; i++) {
        const shape = document.createElement('div');
        const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];

        shape.className = `floating-shape ${shapeType}`;
        shape.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            width: ${20 + Math.random() * 30}px;
            height: ${20 + Math.random() * 30}px;
            background: ${color};
            opacity: 0.1;
            pointer-events: none;
            z-index: -1;
            animation: floatShape ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;

        // Add shape-specific styles
        if (shapeType === 'triangle') {
            shape.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
        } else if (shapeType === 'hexagon') {
            shape.style.clipPath = 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)';
        } else if (shapeType === 'circle') {
            shape.style.borderRadius = '50%';
        }

        document.body.appendChild(shape);
    }
}

// Create animated background patterns
function createAnimatedBackground() {
    const pattern = document.createElement('div');
    pattern.className = 'animated-pattern';
    pattern.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -2;
        background:
            radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(155, 89, 182, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(52, 152, 219, 0.1) 0%, transparent 50%);
        animation: patternShift 20s ease-in-out infinite;
    `;

    document.body.appendChild(pattern);
}

// Create interactive cursor effects
function createInteractiveCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'interactive-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.8) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease-out;
        mix-blend-mode: screen;
    `;

    document.body.appendChild(cursor);

    let latestPointer = null;
    let animationFrame = null;

    document.addEventListener('mousemove', (e) => {
        latestPointer = { x: e.clientX, y: e.clientY };
        if (animationFrame) return;

        animationFrame = requestAnimationFrame(() => {
            animationFrame = null;
            if (!latestPointer) return;
            cursor.style.left = latestPointer.x - 10 + 'px';
            cursor.style.top = latestPointer.y - 10 + 'px';
        });
    }, { passive: true });

    // Add hover effects for interactive elements
    document.addEventListener('mouseenter', (e) => {
        if (e.target.matches('.college-card, .nav-link, .theme-btn, button')) {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.background = 'radial-gradient(circle, rgba(155, 89, 182, 0.9) 0%, transparent 70%)';
        }
    }, true);

    document.addEventListener('mouseleave', (e) => {
        if (e.target.matches('.college-card, .nav-link, .theme-btn, button')) {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'radial-gradient(circle, rgba(102, 126, 234, 0.8) 0%, transparent 70%)';
        }
    }, true);
}

// Create wave animations
function createWaveAnimations() {
    const waveContainer = document.createElement('div');
    waveContainer.className = 'wave-container';
    waveContainer.style.cssText = `
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 200px;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;

    for (let i = 0; i < 3; i++) {
        const wave = document.createElement('div');
        wave.className = 'wave';
        wave.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            width: 200%;
            height: 200px;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0,60 C300,100 600,20 900,60 C1050,80 1200,40 1200,60 L1200,120 L0,120 Z" fill="rgba(102,126,234,0.1)"/></svg>');
            background-size: 50% 100%;
            background-repeat: repeat-x;
            animation: waveMove ${4 + i * 2}s linear infinite;
            animation-delay: ${i * 0.5}s;
            opacity: ${0.3 - i * 0.1};
        `;
        waveContainer.appendChild(wave);
    }

    document.body.appendChild(waveContainer);
}

// Add particle explosion effect on card clicks
function createParticleExplosion(x, y) {
    if (!shouldRunDecorativeEffects()) return;

    const explosionContainer = document.createElement('div');
    explosionContainer.className = 'particle-explosion';
    explosionContainer.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 0;
        height: 0;
        pointer-events: none;
        z-index: 9999;
    `;

    document.body.appendChild(explosionContainer);

    // Create explosion particles
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'explosion-particle';
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: ${['#667eea', '#764ba2', '#f093fb', '#f5576c'][Math.floor(Math.random() * 4)]};
            border-radius: 50%;
            animation: particleExplode ${0.5 + Math.random() * 0.5}s ease-out forwards;
        `;

        const angle = (Math.PI * 2 * i) / 12;
        const velocity = 50 + Math.random() * 100;
        particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
        particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');

        explosionContainer.appendChild(particle);
    }

    setTimeout(() => {
        explosionContainer.remove();
    }, 1000);
}

// Enhanced click effect with explosion
function createClickEffect(e) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 1000);

    // Add particle explosion for college cards
    if (shouldRunDecorativeEffects() && e.target.closest('.college-card')) {
        createParticleExplosion(e.clientX, e.clientY);
    }
}

// Setup keyboard navigation
function setupKeyboardNavigation() {
    if (!collegesGrid) return;

    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'Escape':
                if (searchInput) searchInput.value = '';
                displayColleges(collegesData);
                break;
            case 'ArrowUp':
                e.preventDefault();
                navigateCards('up');
                break;
            case 'ArrowDown':
                e.preventDefault();
                navigateCards('down');
                break;
            case 'Enter':
                const focusedCard = document.querySelector('.college-card:focus');
                if (focusedCard) {
                    const collegeId = focusedCard.dataset.collegeId;
                    const college = collegesData.find(c => c.id == collegeId);
                    if (college) navigateToCollege(college);
                }
                break;
        }
    });
}

// Navigate between cards with keyboard
function navigateCards(direction) {
    const cards = document.querySelectorAll('.college-card');
    if (!cards.length) return;
    const currentIndex = Array.from(cards).findIndex(card => card === document.activeElement);
    
    let nextIndex;
    if (direction === 'up') {
        nextIndex = currentIndex > 0 ? currentIndex - 1 : cards.length - 1;
    } else {
        nextIndex = currentIndex < cards.length - 1 ? currentIndex + 1 : 0;
    }
    
    cards[nextIndex].focus();
}

// Setup mouse effects
function setupMouseEffects() {
    if (!shouldRunDecorativeEffects()) return;

    // Add mouse trail effect
    mouseTrail = [];
    const maxTrailLength = 8;
    
    document.addEventListener('mousemove', (e) => {
        mouseTrail.push({ x: e.clientX, y: e.clientY, timestamp: Date.now() });
        
        if (mouseTrail.length > maxTrailLength) {
            mouseTrail.shift();
        }
        
        // Remove old trail points
        mouseTrail = mouseTrail.filter(point => Date.now() - point.timestamp < 1000);

        if (mouseTrailFrame) return;
        mouseTrailFrame = requestAnimationFrame(() => {
            mouseTrailFrame = null;
            updateMouseTrail();
        });
    }, { passive: true });
}

function updateMouseTrail() {
    // Remove existing trail
    const existingTrail = document.querySelectorAll('.mouse-trail');
    existingTrail.forEach(el => el.remove());
    
    mouseTrail.forEach((point, index) => {
        const trailPoint = document.createElement('div');
        trailPoint.className = 'mouse-trail';
        trailPoint.style.cssText = `
            position: fixed;
            left: ${point.x}px;
            top: ${point.y}px;
            width: 6px;
            height: 6px;
            background: rgba(102, 126, 234, ${0.8 - index * 0.04});
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: scale(${1 - index * 0.05});
            filter: drop-shadow(0 0 5px rgba(102, 126, 234, 0.8));
        `;
        
        document.body.appendChild(trailPoint);
        
        setTimeout(() => {
            trailPoint.remove();
        }, 100);
    });
}

// Play hover sound effect (visual feedback)
function playHoverSound() {
    if (!shouldRunDecorativeEffects()) return;

    // Create a subtle visual feedback instead of actual sound
    const audioFeedback = document.createElement('div');
    audioFeedback.className = 'audio-feedback';
    audioFeedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        pointer-events: none;
        z-index: 9998;
        animation: audioPulse 0.5s ease-out;
    `;
    
    document.body.appendChild(audioFeedback);
    
    setTimeout(() => {
        audioFeedback.remove();
    }, 500);
}

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');

    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.classList.toggle('light-mode', savedTheme === 'light');
    updateThemeIcon(themeToggle, savedTheme);

    themeToggle.addEventListener('click', function() {
        const isLightMode = document.body.classList.contains('light-mode');
        const newTheme = isLightMode ? 'dark' : 'light';

        document.body.classList.toggle('light-mode');
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(themeToggle, newTheme);
    });
}

function updateThemeIcon(themeToggle, theme) {
    const icon = themeToggle.querySelector('i');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function setupSearchBoxEffects() {
    // Add hover effects to search box
    const searchBox = document.querySelector('.search-box');
    if (!searchBox) return;

    searchBox.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
    });

    searchBox.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// Add CSS for new interactive elements
const interactiveStyles = `
    <style>
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(102, 126, 234, 0.6);
            transform: scale(0);
            animation: ripple-animation 1s linear;
            pointer-events: none;
            z-index: 9999;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .college-card.dragging {
            opacity: 0.8;
            transform: scale(1.05) rotate(2deg);
        }
        
        .card-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(102, 126, 234, 0.1);
            opacity: 0;
            transition: opacity 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 20px;
        }
        
        .college-card:hover .card-overlay {
            opacity: 1;
        }
        
        .click-hint {
            color: #667eea;
            font-weight: 600;
            font-size: 1.1rem;
        }
        
        .particle {
            animation: float 6s infinite linear;
        }
        
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        
        .audio-feedback {
            animation: audioPulse 0.5s ease-out;
        }
        
        @keyframes audioPulse {
            0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
        
        .college-card:focus {
            outline: 3px solid #667eea;
            outline-offset: 5px;
        }
        
        .lightning-effect {
            animation: lightning 0.3s ease-out;
        }
        
        @keyframes lightning {
            0% { opacity: 0; }
            50% { opacity: 1; }
            100% { opacity: 0; }
        }
        
        .ambient-light {
            animation: ambientPulse 4s ease-in-out infinite;
        }
        
        @keyframes ambientPulse {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }
        
        .no-results {
            text-align: center;
            color: #b0b0b0;
            padding: 3rem;
        }
        
        .no-results i {
            filter: drop-shadow(0 0 15px rgba(102, 126, 234, 0.8));
        }
    </style>
`;

// Inject interactive styles
document.head.insertAdjacentHTML('beforeend', interactiveStyles);
