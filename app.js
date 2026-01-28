// --- 1. DATA (From your handbook) ---
window.addEventListener('error', function (e) {
    alert("System Error: " + e.message + " | Line: " + e.lineno);
});


const gradePoints = {
    "A+": 4.0, "A": 4.0, "A-": 3.7,
    "B+": 3.3, "B": 3.0, "B-": 2.7,
    "C+": 2.3, "C": 2.0, "C-": 1.7,
    "D+": 1.3, "D": 1.0, "E": 0.0,
    "N/A": 0.0 // For unselected
};
const gradesList = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "E"];
const repeatGradesList = ["C", "C-", "D+", "D", "E"]; // Max grade is 'C'

// --- TOAST NOTIFICATION SYSTEM ---
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) {
        console.log(`[${type.toUpperCase()}] ${message}`);
        return;
    }

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${message}</span>`;
    container.appendChild(toast);

    // Remove after animation
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// --- LOADING SPINNER FUNCTIONS ---
function showLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.classList.add('active');
}

function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.classList.remove('active');
}

// All curriculum data for the faculty
const curriculum = {
    "ARMT": {
        "totalCredits": 126,
        "1-1": {
            "AS11201": { "name": "Anatomy and Physiology of Farm Animals", "credits": 2, "is_gpa": true },
            "BL11301": { "name": "Plant Physiology and Systematics", "credits": 3, "is_gpa": true },
            "CC11201": { "name": "Information and Communication Technology in Agriculture", "credits": 2, "is_gpa": true },
            "CS11201": { "name": "Principles of Agronomy", "credits": 2, "is_gpa": true },
            "EC11201": { "name": "Micro Economics", "credits": 2, "is_gpa": true },
            "EN11201": { "name": "Hydrology and Climatology", "credits": 2, "is_gpa": true },
            "FS11201": { "name": "Biochemistry", "credits": 2, "is_gpa": true },
            "CC11202": { "name": "English I", "credits": 2, "is_gpa": false }
        },
        "1-2": {
            "AS12301": { "name": "Animal Nutrition, Forage & Feed Technology", "credits": 3, "is_gpa": true },
            "BL12201": { "name": "Entomology", "credits": 2, "is_gpa": true },
            "CS12201": { "name": "Agroforestry and Silviculture", "credits": 2, "is_gpa": true },
            "EC12201": { "name": "Macro Economics", "credits": 2, "is_gpa": true },
            "EN12201": { "name": "Agricultural Machinery Engineering", "credits": 2, "is_gpa": true },
            "FS12201": { "name": "Food Chemistry", "credits": 2, "is_gpa": true },
            "SS12301": { "name": "Fundamentals of Soil Science", "credits": 3, "is_gpa": true },
            "CC12101": { "name": "Basic Technical Writing", "credits": 1, "is_gpa": false },
            "CC12202": { "name": "English II", "credits": 2, "is_gpa": false }
        },
        "2-1": {
            "AS21101": { "name": "Animal Genetics and Breeding", "credits": 1, "is_gpa": true },
            "AS21102": { "name": "Animal Products Technology", "credits": 1, "is_gpa": true },
            "BL21201": { "name": "Genetics and Plant Breeding", "credits": 2, "is_gpa": true },
            "CS21201": { "name": "Agroecology", "credits": 2, "is_gpa": true },
            "EC21201": { "name": "Agricultural Marketing", "credits": 2, "is_gpa": true },
            "EN21201": { "name": "Bioprocessing and Post-harvest Engineering", "credits": 2, "is_gpa": true },
            "FS21201": { "name": "Food and Nutrition", "credits": 2, "is_gpa": true },
            "SS21201": { "name": "Soil, Plant and Environment", "credits": 2, "is_gpa": true }
        },
        "2-2": {
            "AS22201": { "name": "Aquaculture and Non-ruminant Management", "credits": 2, "is_gpa": true },
            "AS22102": { "name": "Animal Health and Hygiene", "credits": 1, "is_gpa": true },
            "BL22201": { "name": "Molecular Biology, Biotechnology and Bioinformatics", "credits": 2, "is_gpa": true },
            "BL22202": { "name": "Plant Pathology", "credits": 2, "is_gpa": true },
            "CS22201": { "name": "Management of Spices and Beverage Crops", "credits": 2, "is_gpa": true },
            "CS22202": { "name": "Fruit Crop Management", "credits": 2, "is_gpa": true },
            "EC22201": { "name": "Farm Business Management", "credits": 2, "is_gpa": true },
            "EN22201": { "name": "GIS and Remote sensing", "credits": 2, "is_gpa": true }
        },
        "3-1": {
            "AS31201": { "name": "Ruminant Management", "credits": 2, "is_gpa": true },
            "CS31201": { "name": "Plantation Crop Management and Training", "credits": 2, "is_gpa": true },
            "EC31201": { "name": "Social Science Research Methods", "credits": 2, "is_gpa": true },
            "EN31201": { "name": "Irrigation and Water Resources Engineering", "credits": 2, "is_gpa": true },
            "FS31201": { "name": "Food Preservation and Processing", "credits": 2, "is_gpa": true },
            "SS31201": { "name": "Land Resource Management", "credits": 2, "is_gpa": true }
        },
        "3-2": {
            "AS32201": { "name": "Applied Livestock Production", "credits": 2, "is_gpa": true },
            "BL32201": { "name": "Field Biology in Agriculture", "credits": 2, "is_gpa": true },
            "CC32201": { "name": "Applied Statistics I", "credits": 2, "is_gpa": true },
            "CS32301": { "name": "Production Technology of Field Crops and Vegetables", "credits": 3, "is_gpa": true },
            "CS32102": { "name": "Protected Agriculture", "credits": 1, "is_gpa": true },
            "EC32201": { "name": "Extension Education", "credits": 2, "is_gpa": true },
            "EN32201": { "name": "Applied Agricultural Engineering and Environmental Technology", "credits": 2, "is_gpa": true },
            "SS32101": { "name": "Field Practices in Soil Science", "credits": 1, "is_gpa": true }
        },
        "4-1": {
            "CC41201": { "name": "Technical Writing and Communication Skills", "credits": 2, "is_gpa": true },
            "CC41202": { "name": "Applied Statistics II", "credits": 2, "is_gpa": true },
            "CC41203": { "name": "Professional Development", "credits": 2, "is_gpa": true }
            // Note: Specialization courses are added as electives by the user
        },
        "4-2": {
            "**42601": { "name": "Research project (Add Dept. Code)", "credits": 6, "is_gpa": true },
            "CC42302": { "name": "Internship", "credits": 3, "is_gpa": true }
        }
    },
    "ABM": {
        "totalCredits": 125,
        "1-1": {
            "AS11201": { "name": "Anatomy and Physiology of Farm Animals", "credits": 2, "is_gpa": true },
            "BL11301": { "name": "Plant Physiology and Systematics", "credits": 3, "is_gpa": true },
            "CC11201": { "name": "ICT in Agriculture", "credits": 2, "is_gpa": true },
            "CS11201": { "name": "Principles of Agronomy", "credits": 2, "is_gpa": true },
            "EC11201": { "name": "Micro Economics", "credits": 2, "is_gpa": true },
            "EC11202": { "name": "Economic Statistics", "credits": 2, "is_gpa": true },
            "FS11201": { "name": "Biochemistry", "credits": 2, "is_gpa": true },
            "CC11202": { "name": "English I", "credits": 2, "is_gpa": false }
        },
        "1-2": {
            "AS12301": { "name": "Animal Nutrition, Forage & Feed Technology", "credits": 3, "is_gpa": true },
            "CS12201": { "name": "Agroforestry and Silviculture", "credits": 2, "is_gpa": true },
            "EC12201": { "name": "Macro Economics", "credits": 2, "is_gpa": true },
            "EC12202": { "name": "Principles of Business Management", "credits": 2, "is_gpa": true },
            "EC12203": { "name": "Marketing Management", "credits": 2, "is_gpa": true },
            "EN12201": { "name": "Agricultural Machinery Engineering", "credits": 2, "is_gpa": true },
            "FS12201": { "name": "Food Chemistry", "credits": 2, "is_gpa": true },
            "SS12301": { "name": "Fundamentals of Soil Science", "credits": 3, "is_gpa": true },
            "CC12101": { "name": "Basic Technical Writing", "credits": 1, "is_gpa": false },
            "CC12202": { "name": "English II", "credits": 2, "is_gpa": false }
        },
        "2-1": {
            "AS21102": { "name": "Animal Products Technology", "credits": 1, "is_gpa": true },
            "CS21201": { "name": "Agroecology", "credits": 2, "is_gpa": true },
            "EC21201": { "name": "Agricultural Marketing", "credits": 2, "is_gpa": true },
            "EC21202": { "name": "Book Keeping & Accountancy", "credits": 2, "is_gpa": true },
            "EC21204": { "name": "Natural Resource Economics", "credits": 2, "is_gpa": true },
            "EC21205": { "name": "Consumer Behavior", "credits": 2, "is_gpa": true },
            "EN21201": { "name": "Bioprocessing and Post-harvest Engineering", "credits": 2, "is_gpa": true },
            "FS21201": { "name": "Food and Nutrition", "credits": 2, "is_gpa": true }
        },
        "2-2": {
            "AS22201": { "name": "Aquaculture and Non-ruminant Management", "credits": 2, "is_gpa": true },
            "CS22201": { "name": "Management of Spices and Beverage Crops", "credits": 2, "is_gpa": true },
            "CS22202": { "name": "Fruit Crop Management", "credits": 2, "is_gpa": true },
            "EC22201": { "name": "Farm Business Management", "credits": 2, "is_gpa": true },
            "EC22202": { "name": "Communication and diffusion of Innovation", "credits": 2, "is_gpa": true },
            "EC22203": { "name": "Human Resource Management", "credits": 2, "is_gpa": true },
            "EC22204": { "name": "Managerial Economics & Customer Relationship Mgt", "credits": 2, "is_gpa": true },
            "EC22205": { "name": "Strategic Management", "credits": 2, "is_gpa": true }
        },
        "3-1": {
            "CS31201": { "name": "Plantation Crop Management and Training", "credits": 2, "is_gpa": true },
            "EC31201": { "name": "Social Science Research Methods", "credits": 2, "is_gpa": true },
            "EC31203": { "name": "International Trade & Marketing", "credits": 2, "is_gpa": true },
            "EC31204": { "name": "Innovation and Knowledge Management", "credits": 2, "is_gpa": true },
            "EC31206": { "name": "Organizational Behavior", "credits": 2, "is_gpa": true },
            "FS31201": { "name": "Food Preservation and Processing", "credits": 2, "is_gpa": true }
        },
        "3-2": {
            "CC32201": { "name": "Applied Statistics I", "credits": 2, "is_gpa": true },
            "EC32201": { "name": "Extension Education", "credits": 2, "is_gpa": true },
            "EC32202": { "name": "Project Management", "credits": 2, "is_gpa": true },
            "EC32204": { "name": "Entrepreneurship", "credits": 2, "is_gpa": true },
            "EC32206": { "name": "Business Start-ups", "credits": 2, "is_gpa": true },
            "EC32207": { "name": "Financial Management", "credits": 2, "is_gpa": true }
        },
        "4-1": {
            "CC41201": { "name": "Technical Writing and Communication Skills", "credits": 2, "is_gpa": true },
            "CC41202": { "name": "Applied Statistics II", "credits": 2, "is_gpa": true },
            "CC41203": { "name": "Professional Development", "credits": 2, "is_gpa": true },
            "EC41201": { "name": "Natural Resource Management", "credits": 2, "is_gpa": true },
            "EC41202": { "name": "Agricultural Policy Analysis", "credits": 2, "is_gpa": true },
            "EC41203": { "name": "Econometrics", "credits": 2, "is_gpa": true }
        },
        "4-2": {
            "EC42601": { "name": "Research project", "credits": 6, "is_gpa": true },
            "CC42301": { "name": "Internship", "credits": 3, "is_gpa": true }
        }
    },
    "GT": {
        "totalCredits": 125,
        "1-1": {
            "CC11203": { "name": "Information and Communication Technology", "credits": 2, "is_gpa": true },
            "CS11201": { "name": "Principles of Agronomy", "credits": 2, "is_gpa": true },
            "EC11203": { "name": "Economic Principles", "credits": 2, "is_gpa": true },
            "EN11201": { "name": "Hydrology and Climatology", "credits": 2, "is_gpa": true },
            "EN11302": { "name": "Environmental Pollution, Toxicology and Remediation", "credits": 3, "is_gpa": true },
            "EN11203": { "name": "Natural and Cultural Heritage Conservation", "credits": 2, "is_gpa": true },
            "EN11204": { "name": "Environmental Law & Policy", "credits": 2, "is_gpa": true },
            "CC11202": { "name": "English I", "credits": 2, "is_gpa": false }
        },
        "1-2": {
            "BL12202": { "name": "Biodiversity Conservation", "credits": 2, "is_gpa": true },
            "BL12203": { "name": "Environmental Biotechnology", "credits": 2, "is_gpa": true },
            "EN12202": { "name": "Environmental Footprints", "credits": 2, "is_gpa": true },
            "EN12203": { "name": "Renewable Energy Systems I", "credits": 2, "is_gpa": true },
            "EN12204": { "name": "Climate Change Adaptation and Mitigation", "credits": 2, "is_gpa": true },
            "EN12205": { "name": "Green Chemistry", "credits": 2, "is_gpa": true },
            "SS12301": { "name": "Fundamentals of Soil Science", "credits": 3, "is_gpa": true },
            "CC12101": { "name": "Basic Technical Writing", "credits": 1, "is_gpa": false },
            "CC12202": { "name": "English II", "credits": 2, "is_gpa": false }
        },
        "2-1": {
            "CS21201": { "name": "Agroecology", "credits": 2, "is_gpa": true },
            "EC21206": { "name": "Environmental Economics", "credits": 2, "is_gpa": true },
            "EN21202": { "name": "Ergonomics", "credits": 2, "is_gpa": true },
            "EN21205": { "name": "Machinery Principles and Power Units", "credits": 2, "is_gpa": true },
            "EN21206": { "name": "Life Cycle Assessment", "credits": 2, "is_gpa": true },
            "EN21207": { "name": "Renewable Energy Systems II", "credits": 2, "is_gpa": true },
            "EN21208": { "name": "Productivity and Quality Management", "credits": 2, "is_gpa": true },
            "EN21209": { "name": "Energy Audit and Energy Asset Management", "credits": 2, "is_gpa": true }
        },
        "2-2": {
            "AS22204": { "name": "Sustainable Livestock Production Systems", "credits": 2, "is_gpa": true },
            "CS22206": { "name": "Landscaping and Green Interior Design", "credits": 2, "is_gpa": true },
            "EN22201": { "name": "GIS and Remote Sensing", "credits": 2, "is_gpa": true },
            "EN22202": { "name": "Precision Agricultural Technology", "credits": 2, "is_gpa": true },
            "EN22205": { "name": "Waste Water & Water Treatment Technologies", "credits": 2, "is_gpa": true },
            "EN22206": { "name": "Sustainable Solid Waste Management", "credits": 2, "is_gpa": true },
            "EN22207": { "name": "Industrial Resource Management and Cleaner Production", "credits": 2, "is_gpa": true },
            "SS22204": { "name": "Soil Biophysicochemical Dynamics and Contaminants", "credits": 2, "is_gpa": true }
        },
        "3-1": {
            "EC31207": { "name": "Business Management and Entrepreneurship", "credits": 2, "is_gpa": true },
            "EC31208": { "name": "Eco-tourism", "credits": 2, "is_gpa": true },
            "EN31201": { "name": "Irrigation and Water Resources Engineering", "credits": 2, "is_gpa": true },
            "EN31206": { "name": "Sustainable Post Harvest Technology", "credits": 2, "is_gpa": true },
            "EN31207": { "name": "Environmental Monitoring and Modelling", "credits": 2, "is_gpa": true },
            "EN31208": { "name": "Green Infrastructure and Smart Cities", "credits": 2, "is_gpa": true },
            "FS31204": { "name": "Functional Foods and Nutraceuticals", "credits": 2, "is_gpa": true }
        },
        "3-2": {
            "CC32201": { "name": "Applied Statistics I", "credits": 2, "is_gpa": true },
            "EC32202": { "name": "Project Management", "credits": 2, "is_gpa": true },
            "EC32208": { "name": "Environmental Impact Assessment", "credits": 2, "is_gpa": true },
            "EN32206": { "name": "Disaster Management and Resilience", "credits": 2, "is_gpa": true },
            "EN32207": { "name": "Product Design and Development Protocols", "credits": 2, "is_gpa": true },
            "EN32208": { "name": "Analytical Techniques and Green Solutions", "credits": 2, "is_gpa": true },
            "EN32209": { "name": "Coastal and Marine Resource Management", "credits": 2, "is_gpa": true }
        },
        "4-1": {
            "CC41202": { "name": "Applied Statistics II", "credits": 2, "is_gpa": true },
            "CC41203": { "name": "Professional Development", "credits": 2, "is_gpa": true },
            "EN41205": { "name": "Research Methodology and Scientific Writing", "credits": 2, "is_gpa": true },
            "EN41206": { "name": "Process Automation and Smart Control", "credits": 2, "is_gpa": true },
            "EN41207": { "name": "Case Studies in Environmental Technology", "credits": 2, "is_gpa": true },
            "EN41208": { "name": "Green Behavior and Sustainable Consumption Simulation", "credits": 2, "is_gpa": true }
        },
        "4-2": {
            "EN42601": { "name": "Research Study", "credits": 6, "is_gpa": true },
            "CC42301": { "name": "Internship", "credits": 3, "is_gpa": true }
        }
    }
};

const semesterNames = {
    "1-1": "Year 1, Semester 1", "1-2": "Year 1, Semester 2",
    "2-1": "Year 2, Semester 1", "2-2": "Year 2, Semester 2",
    "3-1": "Year 3, Semester 1", "3-2": "Year 3, Semester 2",
    "4-1": "Year 4, Semester 1", "4-2": "Year 4, Semester 2",
};


// --- 2. GETTING HTML ELEMENTS ---
// --- 2. GOOGLE APPS SCRIPT API CONFIGURAITON ---
const API_URL = 'https://script.google.com/macros/s/AKfycbx5cjclI_6wsEpsCFSgc7cNTLoOR6datWy8wUsj4P2zx83q6G8FNprKF4GJoxCiOd0PeQ/exec';

async function apiCall(action, params = {}, method = "GET", body = null) {
    const url = new URL(API_URL);
    url.searchParams.append('action', action);
    for (const key in params) {
        url.searchParams.append(key, params[key]);
    }

    const options = {
        method: method,
    };

    if (body) {
        options.body = JSON.stringify(body);
        options.headers = { 'Content-Type': 'text/plain' };
    }

    const maxRetries = 3;
    let attempt = 0;

    while (attempt < maxRetries) {
        try {
            const response = await fetch(url.toString(), options);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const json = await response.json();
            return json;
        } catch (e) {
            attempt++;
            console.warn(`API Call Verification Failed (Attempt ${attempt}/${maxRetries}):`, e);

            if (attempt >= maxRetries) {
                console.error("Max retries reached. API Call failed.");
                return { success: false, error: "Network busy. Please try again." }; // User friendly error
            }

            // Exponential Backoff: 1s, 2s, 4s...
            const delay = Math.pow(2, attempt - 1) * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}


// --- 2. GETTING HTML ELEMENTS (Safely) ---
const programSelect = document.getElementById('program-select');
const semesterSelect = document.getElementById('semester-select');
const coursesCard = document.getElementById('courses-card');
const compulsoryListDiv = document.getElementById('compulsory-list');
const electiveListDiv = document.getElementById('elective-list');
const addElectiveBtn = document.getElementById('add-elective-btn');
const resetAllBtn = document.getElementById('reset-all-btn');

// Result display elements
const resultArea = document.getElementById('result-area');
const sgpaResultEl = document.getElementById('sgpa-result');
const gpaCreditsEl = document.getElementById('gpa-credits');
const gradeCountsEl = document.getElementById('grade-counts');

// CGPA display elements
const cgpaResultEl = document.getElementById('cgpa-result');
const honoursClassEl = document.getElementById('honours-class');
const cgpaDetailsEl = document.getElementById('cgpa-details');
const cgpaChartCanvas = document.getElementById('cgpaChart');

// Goal Seeker & Analytics elements
const statusTotalCreditsEl = document.getElementById('status-total-credits');
const statusCompletedCreditsEl = document.getElementById('status-completed-credits');
const statusRemainingCreditsEl = document.getElementById('status-remaining-credits');
const bestSemesterEl = document.getElementById('best-semester');
const worstSemesterEl = document.getElementById('worst-semester');

const projFirstEl = document.getElementById('proj-first');
const projUpperEl = document.getElementById('proj-upper');
const projLowerEl = document.getElementById('proj-lower');

const scenarioInputsEl = document.getElementById('scenario-inputs');
const calculateScenarioBtn = document.getElementById('calculate-scenario-btn');
const scenarioResultEl = document.getElementById('scenario-result');

// Data Management elements
const exportDataBtn = document.getElementById('export-data-btn');
const importDataBtn = document.getElementById('import-data-btn');
const importFileInput = document.getElementById('import-file-input');

// Auth Elements
const loginForm = document.getElementById('login-form');
const loginBtn = document.querySelector('.login-btn'); // Select by class if ID missing

// --- 3. GLOBAL STATE & DATA STORAGE ---
let currentProgram = "";
let currentSemester = "";
let savedData = { "ARMT": {}, "ABM": {}, "GT": {} };
let cgpaChart = null;
let currentUser = null; // Store User Object { index: "...", name: "..." }

// --- 4. EVENT LISTENERS ---
let deferredPrompt; // PWA Install Prompt

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // Show Install Button if on Login Page
    const installBtn = document.getElementById('install-app-btn');
    if (installBtn) {
        installBtn.style.display = 'block';
        installBtn.addEventListener('click', () => {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the A2HS prompt');
                }
                deferredPrompt = null;
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', onAppLoad);

async function onAppLoad() {
    await checkAuth();

    // --- GLOBAL INITIALIZATION (Runs on ALL pages) ---
    loadTheme();
    registerServiceWorker();

    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // --- GPA CALCULATOR LOGIC (Runs only on Dashboard) ---
    if (programSelect) {
        loadAllData(); // Load Local First
        if (currentUser && currentUser.role !== 'guest') {
            try { await fetchCloudData(); } catch (e) { console.error("Cloud fetch failed", e); }
        }

        populateScenarioPlanner();

        // Listeners for Calculator
        programSelect.addEventListener('change', handleProgramSelect);
        semesterSelect.addEventListener('change', handleSemesterSelect);
        addElectiveBtn.addEventListener('click', addElectiveRow);
        coursesCard.addEventListener('change', handleLiveUpdate);
        coursesCard.addEventListener('click', handleCourseCardClick);

        if (calculateScenarioBtn) calculateScenarioBtn.addEventListener('click', calculateCustomScenario);
        const targetBtn = document.getElementById('calc-target-btn');
        if (targetBtn) targetBtn.addEventListener('click', calculateTargetGPA);

        if (exportDataBtn) exportDataBtn.addEventListener('click', exportData);
        if (importDataBtn) importDataBtn.addEventListener('click', () => importFileInput.click());
        if (importFileInput) importFileInput.addEventListener('change', importData);
        if (resetAllBtn) resetAllBtn.addEventListener('click', resetProgramData);

        const downBtn = document.getElementById('download-report-btn');
        if (downBtn) downBtn.addEventListener('click', downloadReport);

        // Tab Listeners
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

                btn.classList.add('active');
                document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
            });
        });

        // Update user welcome on dashboard
        if (currentUser) {
            const userNameEl = document.getElementById('user-name');
            if (userNameEl) {
                userNameEl.textContent = currentUser.name || currentUser.index || 'Guest';
            }
        }
    }

    // Login Page Logic
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);

        // Guest functionality
        document.getElementById('guest-login').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.setItem('currentUser', JSON.stringify({ index: 'guest', role: 'guest', name: 'Guest' }));
            window.location.href = 'dashboard.html';
        });

        // Password toggle
        const passwordToggle = document.getElementById('password-toggle');
        const passwordInput = document.getElementById('password');
        if (passwordToggle && passwordInput) {
            passwordToggle.addEventListener('click', () => {
                const isPassword = passwordInput.type === 'password';
                passwordInput.type = isPassword ? 'text' : 'password';
                passwordToggle.innerHTML = `<i class="fa-solid fa-eye${isPassword ? '-slash' : ''}"></i>`;
            });
        }
    }
}

// --- AUTH FUNCTIONS (GOOGLE API) ---
async function checkAuth() {
    const path = window.location.pathname;
    const page = path.split("/").pop().replace(".html", "") || "index";

    // 1. Check Local Storage
    const localUser = JSON.parse(localStorage.getItem('currentUser'));

    if (localUser) {
        currentUser = localUser;

        // If on Login Page -> Redirect to Dashboard
        if (page === 'index' || page === 'login') {
            window.location.href = 'dashboard.html';
        }
    } else {
        // No Session
        // If on Protected Page -> Redirect to Login
        if (page !== 'index' && page !== 'login') {
            window.location.href = 'index.html';
        }
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const indexInput = document.getElementById('index-number').value.trim();
    const password = document.getElementById('password').value;
    const fullNameInput = document.getElementById('full-name');
    const registrationFields = document.getElementById('registration-fields');

    if (!indexInput) { showToast("Please enter Index Number", "warning"); return; }
    if (!password) { showToast("Please enter Password", "warning"); return; }

    // Check if we are in "Registration Mode" (Reg fields visible)
    const isRegistering = registrationFields.style.display !== 'none';
    const rememberMe = document.getElementById('remember-me')?.checked || false;

    try {
        showLoading();
        if (loginBtn) loginBtn.innerHTML = 'Processing...';

        if (isRegistering) {
            // --- REGISTRATION FLOW ---
            const fullName = fullNameInput.value.trim();
            const year = document.getElementById('reg-year').value;
            const degree = document.getElementById('reg-degree').value;

            if (!fullName) {
                showToast("Please enter name with initials.", "warning");
                hideLoading();
                if (loginBtn) loginBtn.innerHTML = 'Register & Login';
                return;
            }

            // Construct Full Index: Year/Degree/Number
            // Example: 2020/AT/1234
            // Ensure indexInput is just the number part if the user entered only that
            // If user entered full index by mistake in the partial box during reg, handle it?
            // User instruction is to enter 4 digits. Let's assume they obey or we clean it.
            let cleanNumber = indexInput.split('/').pop(); // "1234" from "2020/GT/1234" or just "1234"
            const fullIndex = `${year}/${degree}/${cleanNumber}`;

            const result = await apiCall('register', {
                index_number: fullIndex,
                password: password,
                full_name: fullName
            }, "POST");

            hideLoading();
            if (result.success) {
                showToast("Registration Successful! Redirecting...", "success");
                // Auto login
                const user = { index: fullIndex, name: fullName, role: 'student' };
                localStorage.setItem('currentUser', JSON.stringify(user));
                if (rememberMe) localStorage.setItem('rememberUser', 'true');
                setTimeout(() => window.location.replace("dashboard.html"), 1000);
            } else {
                throw new Error(result.message || "Registration failed");
            }

        } else {
            // --- LOGIN FLOW ---
            const result = await apiCall('login', {
                index_number: indexInput,
                password: password
            });

            hideLoading();
            if (result.success) {
                showToast("Login Successful!", "success");
                const user = result.user;
                // Save session
                localStorage.setItem('currentUser', JSON.stringify(user));
                if (rememberMe) localStorage.setItem('rememberUser', 'true');

                setTimeout(() => {
                    if (user.role === 'admin') {
                        window.location.replace('admin.html');
                    } else {
                        window.location.replace('dashboard.html');
                    }
                }, 1000);
            } else {
                // Login Failed
                if (result.message && (result.message.includes('not found') || result.message.includes('Invalid type'))) {
                    const wantToRegister = confirm("User not found. Register as new user?");
                    if (wantToRegister) {
                        registrationFields.style.display = 'block';
                        fullNameInput.required = true;
                        loginBtn.innerHTML = 'Register & Login <i class="fa-solid fa-user-plus"></i>';
                        return;
                    }
                }
                throw new Error(result.message || "Invalid credentials");
            }
        }

    } catch (err) {
        hideLoading();
        showToast(err.message || "An error occurred", "error");
        console.error(err);
        if (loginBtn) {
            loginBtn.innerHTML = isRegistering ? 'Register & Login' : 'Login <i class="fa-solid fa-arrow-right"></i>';
        }
    }
}

function parseProgramFromIndex(index) {
    if (!index || index === 'guest') return "ARMT";
    const parts = index.toUpperCase().split('/');
    if (parts.includes('AB')) return "ABM";
    if (parts.includes('GT') || index.startsWith('GT')) return "GT";
    if (parts.includes('AT')) return "ARMT";
    return "ARMT";
}

async function handleLogout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberUser');
    showToast("Logged out successfully!", "info");
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

// --- DATA SYNC FUNCTIONS (GOOGLE API) ---

async function fetchCloudData() {
    if (!currentUser) return;

    const result = await apiCall('get_grades', { user_id: currentUser.index });

    if (result.success && result.records) {
        // Assuming user program is stored in local preferences or we deduce it
        // Since we don't store "program" in the remote user table separately in the simple script,
        // we might rely on the last selected program or deducing from index.

        let userProg = parseProgramFromIndex(currentUser.index);

        // Check if we have a locally saved program preference that differs
        const lastP = localStorage.getItem('lastProgram');
        if (lastP) userProg = lastP;

        if (!savedData[userProg]) savedData[userProg] = {};

        result.records.forEach(record => {
            let gradesJson = {};
            try {
                gradesJson = JSON.parse(record.data);
            } catch (e) { console.error("JSON Parse error", e); }

            savedData[userProg][record.semester] = gradesJson;
        });

        // Update UI
        if (!currentProgram || currentProgram !== userProg) {
            programSelect.value = userProg;
            handleProgramSelect();
        } else {
            updateCGPAdisplay();
            if (currentSemester) handleSemesterSelect();
        }
        console.log("Cloud data fetched.");
    }
}

async function syncDataToCloud() {
    if (!currentUser || currentUser.role === 'guest' || !currentProgram || !currentSemester) return;

    const semData = savedData[currentProgram][currentSemester];
    if (!semData || Object.keys(semData).length === 0) return; // Don't save empty

    // We send the entire semData object as JSON
    // IMPORTANT: Inject CURRENT CGPA so Admin can see it without recalculating
    const currentCGPA = parseFloat(document.getElementById('cgpa-result').textContent) || 0.00;
    const payload = { ...semData, current_cgpa: currentCGPA };

    // apiCall with POST body
    const result = await apiCall('save_grades', {
        user_id: currentUser.index,
        semester: currentSemester
    }, "POST", payload);

    if (result.success) {
        console.log(`Cloud Sync Success for ${currentSemester}`);
    } else {
        console.error("Cloud Sync Error:", result.error || result.message);
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    const themeToggleBtn = document.getElementById('theme-toggle');

    // Icon
    if (themeToggleBtn) {
        themeToggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }

    // Save
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // Update Chart if exists (to fix colors)
    if (cgpaChart) {
        // Simple hack: re-render chart to pick up new colors if we had dynamic colors,
        // but our chart uses hardcoded greens which look OK in dark mode too.
        // We could update grid lines color here if we wanted perfection.
        updateCGPAdisplay();
    }
}

function loadAllData() {
    const userId = currentUser ? currentUser.index : 'guest';

    // Try simplified key first (backward compatibility) or user specific key
    // Actually, let's just switch to user specific. Old data (global) might be lost for them unless we migrate it, 
    // but better to start clean for isolation.

    savedData.ARMT = JSON.parse(localStorage.getItem(`gpaData-ARMT-${userId}`)) || {};
    savedData.ABM = JSON.parse(localStorage.getItem(`gpaData-ABM-${userId}`)) || {};
    savedData.GT = JSON.parse(localStorage.getItem(`gpaData-GT-${userId}`)) || {};

    const lastProgram = localStorage.getItem(`lastProgram-${userId}`);
    if (lastProgram && curriculum[lastProgram]) {
        programSelect.value = lastProgram;
        handleProgramSelect();
    }
}

function saveData() {
    if (!currentProgram) return;

    // 1. Local Save
    const userId = currentUser ? currentUser.index : 'guest';
    localStorage.setItem(`gpaData-${currentProgram}-${userId}`, JSON.stringify(savedData[currentProgram]));
    localStorage.setItem(`lastProgram-${userId}`, currentProgram);

    // 2. Cloud Save (Debounced ideally, but direct call is ok for now as Save happens on change)
    if (currentUser) {
        syncDataToCloud();
    }
}

function handleProgramSelect() {
    currentProgram = programSelect.value;

    semesterSelect.innerHTML = '<option value="">-- Select Semester --</option>';
    if (currentProgram) {
        Object.keys(semesterNames).forEach(semKey => {
            semesterSelect.innerHTML += `<option value="${semKey}">${semesterNames[semKey]}</option>`;
        });
        semesterSelect.disabled = false;
    } else {
        semesterSelect.disabled = true;
    }

    coursesCard.style.display = 'none';
    resultArea.style.display = 'none';


    updateCGPAdisplay();
}

function handleSemesterSelect() {
    currentSemester = semesterSelect.value;

    if (!currentSemester) {
        if (coursesCard) coursesCard.style.display = 'none';
        if (resultArea) resultArea.style.display = 'none';
        return;
    }

    if (!coursesCard) {
        console.error("Error: coursesCard element not found!");
        return;
    }

    coursesCard.style.display = 'block';
    if (resultArea) resultArea.style.display = 'block';

    try {
        window.lastConfetti = 0; // Reset throttle for new semester
        populateCourses();
        handleLiveUpdate();
    } catch (e) {
        console.error(e);
        showToast("Error loading courses: " + e.message, "error");
    }
}

function populateCourses() {
    compulsoryListDiv.innerHTML = '';
    electiveListDiv.innerHTML = '';

    if (!currentProgram || !currentSemester) return;

    // DEBUG
    console.log("PopulateCourses:", currentProgram, currentSemester);

    if (!savedData[currentProgram]) {
        savedData[currentProgram] = {};
    }

    const compulsoryCourses = curriculum[currentProgram][currentSemester];
    const savedSemesterData = savedData[currentProgram][currentSemester] || {};
    const compulsoryGrades = savedSemesterData.compulsoryGrades || {};
    const electives = savedSemesterData.electives || [];

    // Populate Compulsory
    for (const [code, details] of Object.entries(compulsoryCourses)) {
        const grade = compulsoryGrades[code] ? compulsoryGrades[code].grade : "N/A";
        const isRepeat = compulsoryGrades[code] ? compulsoryGrades[code].isRepeat : false;
        compulsoryListDiv.innerHTML += createCompulsoryRowHTML(code, details, grade, isRepeat);
    }
    // Apply repeat logic
    compulsoryListDiv.querySelectorAll('.repeat-box').forEach(box => {
        toggleGradeOptions(box.dataset.code, box.checked, false);
    });

    // Populate Electives
    electives.forEach((elective) => {
        electiveListDiv.innerHTML += createElectiveRowHTML(elective.id, elective.code, elective.name, elective.credits, elective.grade, elective.isRepeat);
    });
    // Apply repeat logic for electives
    electiveListDiv.querySelectorAll('.repeat-box').forEach(box => {
        toggleGradeOptions(box.dataset.code, box.checked, false);
    });
}

function handleLiveUpdate(event) {
    if (!currentProgram || !currentSemester) return;

    if (event && event.target.classList.contains('repeat-box')) {
        const code = event.target.dataset.code;
        const isRepeat = event.target.checked;
        toggleGradeOptions(code, isRepeat, true);
    }

    let totalQualityPoints = 0.0;
    let totalGpaCredits = 0.0;
    let gradeCounts = {};
    gradesList.forEach(g => gradeCounts[g] = 0);
    gradeCounts["REPEAT"] = 0;

    let compulsoryGrades = {};
    let electives = [];

    // Compulsory
    const compulsoryRows = compulsoryListDiv.querySelectorAll('.course-item');
    compulsoryRows.forEach(row => {
        const code = row.dataset.code;
        const details = curriculum[currentProgram][currentSemester][code];
        const gradeSelect = row.querySelector('.grade-select');
        const repeatBox = row.querySelector('.repeat-box');
        const grade = gradeSelect.value;
        const isRepeat = repeatBox.checked;

        compulsoryGrades[code] = { grade, isRepeat };

        if (grade !== "N/A") gradeCounts[grade]++;
        if (isRepeat) gradeCounts["REPEAT"]++;

        if (details.is_gpa && grade !== "N/A") {
            totalQualityPoints += gradePoints[grade] * details.credits;
            totalGpaCredits += details.credits;
        }
    });

    // Electives
    const electiveRows = electiveListDiv.querySelectorAll('.elective-item');
    electiveRows.forEach(row => {
        const id = row.dataset.code;
        const code = row.querySelector('.elective-code').value || "ELEC";
        const name = row.querySelector('.elective-name').value || "Elective";
        const credits = parseFloat(row.querySelector('.elective-credits').value) || 0;
        const gradeSelect = row.querySelector('.grade-select');
        const repeatBox = row.querySelector('.repeat-box');
        const grade = gradeSelect.value;
        const isRepeat = repeatBox.checked;

        electives.push({ id, code, name, credits, grade, isRepeat });

        if (grade !== "N/A") gradeCounts[grade]++;
        if (isRepeat) gradeCounts["REPEAT"]++;

        if (grade !== "N/A" && credits > 0) {
            totalQualityPoints += gradePoints[grade] * credits;
            totalGpaCredits += credits;
        }
    });

    // Calc SGPA
    let sgpa = (totalGpaCredits > 0) ? (totalQualityPoints / totalGpaCredits) : 0.0;

    // Animation & Celebration
    if (sgpaResultEl) {
        animateValue(sgpaResultEl, parseFloat(sgpaResultEl.textContent) || 0, sgpa, 500);
    }
    if (sgpa >= 3.70 && totalGpaCredits > 0) {
        triggerConfetti();
    } else if (sgpaResultEl) {
        sgpaResultEl.style.color = "var(--primary-color)"; // Reset color
    }

    // sgpaResultEl.textContent = sgpa.toFixed(2); // Replaced by animateValue
    if (gpaCreditsEl) gpaCreditsEl.textContent = totalGpaCredits;
    displayGradeCounts(gradeCounts);
    if (resultArea) resultArea.style.display = 'block';

    // Save
    savedData[currentProgram][currentSemester] = {
        sgpa: sgpa,
        credits: totalGpaCredits,
        qualityPoints: totalQualityPoints,
        compulsoryGrades: compulsoryGrades,
        electives: electives
    };

    saveData();
    updateCGPAdisplay();
}

function handleCourseCardClick(event) {
    if (event.target.closest('.remove-btn')) {
        event.target.closest('.elective-item').remove();
        handleLiveUpdate();
    }
}

function updateCGPAdisplay() {
    if (!currentProgram) {
        cgpaResultEl.textContent = "0.00";
        honoursClassEl.textContent = "N/A";
        cgpaDetailsEl.textContent = "Select a program.";
        if (cgpaChart) cgpaChart.destroy();
        return;
    }

    let totalQualityPoints = 0.0;
    let totalGpaCredits = 0.0;
    const programData = savedData[currentProgram];

    let cgpaHistory = [];
    let bestSem = { name: "N/A", gpa: -1 };
    let worstSem = { name: "N/A", gpa: 5 };

    const semesterKeys = Object.keys(semesterNames);

    for (const semKey of semesterKeys) {
        if (programData[semKey] && (programData[semKey].credits > 0 || hasNonGpaGrades(programData[semKey]))) {
            const semQPs = programData[semKey].qualityPoints || 0;
            const semCreds = programData[semKey].credits || 0;
            const semSGPA = programData[semKey].sgpa || 0;

            totalQualityPoints += semQPs;
            totalGpaCredits += semCreds;

            // Calculate Current CGPA at this point
            let currentCGPA = (totalGpaCredits > 0) ? (totalQualityPoints / totalGpaCredits) : 0;

            cgpaHistory.push({
                semester: semKey,
                cgpa: currentCGPA,
                sgpa: semSGPA
            });

            // Analytics
            if (semCreds > 0) {
                if (semSGPA > bestSem.gpa) { bestSem = { name: semKey, gpa: semSGPA }; }
                if (semSGPA < worstSem.gpa) { worstSem = { name: semKey, gpa: semSGPA }; }
            }
        }
    }

    function hasNonGpaGrades(semData) {
        if (!semData || !semData.compulsoryGrades) return false;
        for (const grade of Object.values(semData.compulsoryGrades)) {
            if (grade.grade !== "N/A") return true;
        }
        return false;
    }

    let cgpa = (totalGpaCredits > 0) ? (totalQualityPoints / totalGpaCredits) : 0.0;

    // Honours Class (Handbook 5.4.11)
    let honoursClass = "Below Pass";
    if (cgpa >= 3.70) honoursClass = "First Class";
    else if (cgpa >= 3.30) honoursClass = "2nd Class (Upper)";
    else if (cgpa >= 3.00) honoursClass = "2nd Class (Lower)";
    else if (cgpa >= 2.00) honoursClass = "Pass";
    else if (totalGpaCredits === 0 && totalQualityPoints === 0) honoursClass = "N/A";

    const heroCgpa = document.getElementById('hero-cgpa');
    const heroClass = document.getElementById('hero-class');
    const heroUser = document.getElementById('hero-user-name'); // For username update

    if (heroCgpa) heroCgpa.textContent = cgpa.toFixed(2);
    if (heroClass) heroClass.textContent = honoursClass;
    if (heroUser && currentUser) heroUser.textContent = currentUser.name || "Student";

    cgpaResultEl.textContent = cgpa.toFixed(2);
    honoursClassEl.textContent = honoursClass;
    cgpaDetailsEl.textContent = `${totalGpaCredits} Credits | ${totalQualityPoints.toFixed(2)} QP`;

    // Update Analytics UI
    bestSemesterEl.textContent = (bestSem.gpa > -1) ? `${bestSem.gpa.toFixed(2)} (${bestSem.name})` : "N/A";
    worstSemesterEl.textContent = (worstSem.gpa < 5) ? `${worstSem.gpa.toFixed(2)} (${worstSem.name})` : "N/A";

    drawChart(cgpaHistory);
    updateGoalSeeker(totalGpaCredits, totalQualityPoints);
}

function resetProgramData() {
    if (!currentProgram) {
        showToast("Please select a program first.", "warning");
        return;
    }
    if (confirm(`Reset all data for ${currentProgram}?`)) {
        savedData[currentProgram] = {};
        saveData();
        updateCGPAdisplay();
        handleSemesterSelect();
        showToast(`${currentProgram} data has been reset.`, "success");
    }
}

// --- 6. ROW CREATION ---

function addElectiveRow() {
    const newId = `elective-${Date.now()}`;
    electiveListDiv.innerHTML += createElectiveRowHTML(newId, "", "", "", "N/A", false);
}

function createCompulsoryRowHTML(code, details, selectedGrade, isRepeat) {
    const grades = ["N/A", "A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "E"];
    let gradeOptions = grades.map(g => `<option value="${g}" ${g === selectedGrade ? 'selected' : ''}>${g}</option>`).join('');

    return `
        <div class="course-item ${details.is_gpa ? 'compulsory-gpa' : 'compulsory-nongpa'}" data-code="${code}">
            <div class="course-info">
                <strong>${code}</strong>
                <span>${details.name} (${details.credits} Credits)</span>
            </div>
            <label class="repeat-check" title="Repeat (Limits grade to C)">
                <input type="checkbox" class="repeat-box" data-code="${code}" ${isRepeat ? 'checked' : ''}> R
            </label>
            <select id="grade-${code}" class="grade-select" data-is-gpa="${details.is_gpa}">
                ${gradeOptions}
            </select>
        </div>
    `;
}

function createElectiveRowHTML(id, code, name, credits, selectedGrade, isRepeat) {
    const grades = ["N/A", "A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "E"];
    let gradeOptions = grades.map(g => `<option value="${g}" ${g === selectedGrade ? 'selected' : ''}>${g}</option>`).join('');

    return `
        <div class="elective-item" data-code="${id}">
            <input type="text" class="elective-code" placeholder="Code" value="${code}">
            <input type="text" class="elective-name" placeholder="Course Name" value="${name}">
            <input type="number" class="elective-credits" placeholder="Cr" value="${credits}">
            <label class="repeat-check">
                <input type="checkbox" class="repeat-box" data-code="${id}" ${isRepeat ? 'checked' : ''}> R
            </label>
            <select id="grade-${id}" class="grade-select" data-is-gpa="true">
                ${gradeOptions}
            </select>
            <button class="remove-btn" title="Remove"><i class="fa-solid fa-times"></i></button>
        </div>
    `;
}

function toggleGradeOptions(code, isRepeat, resetGrade) {
    const gradeSelect = document.getElementById(`grade-${code}`);
    if (!gradeSelect) return;
    if (gradeSelect.dataset.isGpa === "false") return;

    for (let i = 1; i <= 6; i++) {
        gradeSelect.options[i].disabled = isRepeat;
    }

    if (isRepeat && resetGrade && gradePoints[gradeSelect.value] > 2.0) {
        gradeSelect.value = "N/A";
    }
}

// --- 8. CELEBRATION & ANIMATION ---
function triggerConfetti() {
    // Only trigger if we haven't recently (throttle)
    if (window.lastConfetti && (Date.now() - window.lastConfetti < 2000)) return;

    window.lastConfetti = Date.now();
    sgpaResultEl.style.color = "#d63031"; // Highlight text momentarily
    setTimeout(() => sgpaResultEl.style.color = "var(--primary-color)", 1000);

    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}

function animateValue(obj, start, end, duration) {
    if (start === end) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const val = progress * (end - start) + start;
        obj.innerHTML = val.toFixed(2);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = end.toFixed(2);
        }
    };
    window.requestAnimationFrame(step);
}

// --- 7. NEW FEATURE FUNCTIONS ---

function updateGoalSeeker(currentCredits, currentQPs) {
    if (!currentProgram) return;

    const totalProgramCredits = curriculum[currentProgram].totalCredits;
    const remainingCredits = totalProgramCredits - currentCredits;

    if (statusTotalCreditsEl) statusTotalCreditsEl.textContent = totalProgramCredits;
    if (statusCompletedCreditsEl) statusCompletedCreditsEl.textContent = currentCredits;
    if (statusRemainingCreditsEl) statusRemainingCreditsEl.textContent = remainingCredits;

    if (remainingCredits <= 0) {
        projFirstEl.textContent = "N/A";
        projUpperEl.textContent = "N/A";
        projLowerEl.textContent = "N/A";
        return;
    }

    function getRequiredGpa(targetCGPA) {
        const targetQPs = targetCGPA * totalProgramCredits;
        const neededQPs = targetQPs - currentQPs;
        const requiredGPA = neededQPs / remainingCredits;

        if (requiredGPA > 4.0) return "Impossible";
        if (requiredGPA < 0) return "Achieved";
        return `${requiredGPA.toFixed(2)}`;
    }

    projFirstEl.textContent = getRequiredGpa(3.70);
    projUpperEl.textContent = getRequiredGpa(3.30);
    projLowerEl.textContent = getRequiredGpa(3.00);
}

function populateScenarioPlanner() {
    let html = "";
    gradesList.forEach(grade => {
        html += `
            <div class="scenario-input-group">
                <label>${grade}</label>
                <input type="number" id="scenario-${grade}" placeholder="-" min="0">
            </div>
        `;
    });
    scenarioInputsEl.innerHTML = html;
}

function calculateCustomScenario() {
    if (!currentProgram) {
        scenarioResultEl.textContent = "Select program first.";
        return;
    }

    let scenarioQPs = 0;
    let scenarioCredits = 0;

    let currentQPs = 0.0;
    let currentCredits = 0.0;
    const programData = savedData[currentProgram];
    for (const sem of Object.keys(programData)) {
        if (programData[sem]) {
            currentQPs += programData[sem].qualityPoints || 0;
            currentCredits += programData[sem].credits || 0;
        }
    }

    gradesList.forEach(grade => {
        const input = document.getElementById(`scenario-${grade}`);
        const credits = parseFloat(input.value) || 0;
        if (credits > 0) {
            scenarioCredits += credits;
            scenarioQPs += gradePoints[grade] * credits;
        }
    });

    if (scenarioCredits === 0) {
        scenarioResultEl.textContent = "Enter credits above.";
        return;
    }

    const finalQPs = currentQPs + scenarioQPs;
    const finalCredits = currentCredits + scenarioCredits;
    const finalCGPA = finalQPs / finalCredits;

    scenarioResultEl.textContent = `Projected CGPA: ${finalCGPA.toFixed(2)} (${finalCredits} Credits)`;
}

function calculateTargetGPA() {
    if (!currentProgram) {
        showToast("Please select a program first.", "warning");
        return;
    }

    const targetInput = document.getElementById('target-cgpa-input');
    const resultDisplay = document.getElementById('target-result-display');
    const target = parseFloat(targetInput.value);

    if (isNaN(target) || target < 0 || target > 4.0) {
        resultDisplay.innerHTML = `<span style="color:var(--danger)">Please enter a valid GPA (0.0 - 4.0).</span>`;
        return;
    }

    // Get current state
    let currentQPs = 0.0;
    let currentCredits = 0.0;
    const programData = savedData[currentProgram];
    for (const sem of Object.keys(programData)) {
        if (programData[sem]) {
            currentQPs += programData[sem].qualityPoints || 0;
            currentCredits += programData[sem].credits || 0;
        }
    }

    const totalProgramCredits = curriculum[currentProgram].totalCredits;
    const remainingCredits = totalProgramCredits - currentCredits;

    if (remainingCredits <= 0) {
        resultDisplay.innerHTML = `You have completed all credits. Final CGPA: <strong>${(currentQPs / currentCredits).toFixed(2)}</strong>`;
        return;
    }

    // Logic: (Target * Total) = CurrentQPs + (Required * Remaining)
    const totalRequiredQPs = target * totalProgramCredits;
    const neededQPs = totalRequiredQPs - currentQPs;
    const requiredGPA = neededQPs / remainingCredits;

    let message = "";
    let color = "var(--text-dark)";

    if (requiredGPA > 4.0) {
        message = `Impossible. Needed: <strong>${requiredGPA.toFixed(2)}</strong>`;
        color = "var(--danger)";
    } else if (requiredGPA < 0) {
        message = `Already Achieved! (You can fail everything and still pass)`;
        color = "var(--success)";
    } else {
        message = `You need <strong>${requiredGPA.toFixed(2)}</strong> average over the next ${remainingCredits} credits.`;
        color = "var(--primary-color)";
    }

    resultDisplay.innerHTML = `<p style="color:${color}; font-size:1.1rem; line-height:1.4">${message}</p>`;
}

function displayGradeCounts(counts) {
    let html = "";
    for (const grade of gradesList) {
        if (counts[grade] > 0) {
            html += `<span class="count-badge">${grade}: ${counts[grade]}</span>`;
        }
    }
    if (counts["REPEAT"] > 0) {
        html += `<span class="count-badge" style="color:red">R: ${counts["REPEAT"]}</span>`;
    }
    gradeCountsEl.innerHTML = html;
}

function downloadReport() {
    // We use html2canvas to capture the "container"
    const element = document.querySelector(".container");

    // Add print class to clean up UI
    document.body.classList.add('pricing-mode');

    // Wait for styles to apply
    setTimeout(() => {
        html2canvas(element, {
            backgroundColor: "#ffffff",
            scale: 2 // High res
        }).then(canvas => {
            // Remove print class
            document.body.classList.remove('pricing-mode');

            // Trigger download
            const link = document.createElement('a');
            link.download = `GPA_Report_${currentProgram || 'General'}.png`;
            link.href = canvas.toDataURL();
            link.click();
        }).catch(err => {
            console.error(err);
            showToast("Error generating report", "error");
            document.body.classList.remove('pricing-mode');
        });
    }, 100);
}

function drawChart(cgpaHistory) {
    const labels = cgpaHistory.map(item => item.semester);
    const dataCGPA = cgpaHistory.map(item => item.cgpa);
    const dataSGPA = cgpaHistory.map(item => item.sgpa);

    if (cgpaChart) cgpaChart.destroy();

    if (labels.length === 0) return;

    // Gradient for the line
    const ctx = cgpaChartCanvas.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 122, 61, 0.5)');
    gradient.addColorStop(1, 'rgba(0, 122, 61, 0.0)');

    cgpaChart = new Chart(cgpaChartCanvas, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'CGPA',
                    data: dataCGPA,
                    borderColor: '#007a3d',
                    backgroundColor: gradient,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#007a3d',
                    borderWidth: 3
                },
                {
                    label: 'SGPA',
                    data: dataSGPA,
                    borderColor: '#00b894',
                    borderDash: [5, 5],
                    fill: false,
                    tension: 0.4,
                    pointRadius: 3,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        boxWidth: 8
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    titleColor: '#000',
                    bodyColor: '#333',
                    borderColor: '#ddd',
                    borderWidth: 1,
                    displayColors: true,
                    boxPadding: 4
                }
            },
            scales: {
                y: {
                    min: 0,
                    max: 4.0,
                    grid: {
                        color: 'rgba(0,0,0,0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function exportData() {
    if (Object.keys(savedData.ARMT).length === 0 && Object.keys(savedData.ABM).length === 0 && Object.keys(savedData.GT).length === 0) {
        showToast("No data to export.", "warning");
        return;
    }
    const dataStr = JSON.stringify(savedData);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'foa_gpa_backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Backup exported successfully!", "success");
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const importedData = JSON.parse(e.target.result);
            // Basic validation of structure
            if (importedData.ARMT || importedData.ABM || importedData.GT) {
                // Merge or replace? Let's replace as it is an import.
                savedData = { ...savedData, ...importedData };

                // Update Local Storage
                if (savedData.ARMT) localStorage.setItem('gpaData-ARMT', JSON.stringify(savedData.ARMT));
                if (savedData.ABM) localStorage.setItem('gpaData-ABM', JSON.stringify(savedData.ABM));
                if (savedData.GT) localStorage.setItem('gpaData-GT', JSON.stringify(savedData.GT));

                // If user is logged in, these keys might have user-suffix in loadAllData.
                // But simplified import just puts it in default keys. 
                // To be safe let's assume standard structure.
                saveData(); // This handles saving to correct user-specific keys if currentUser is set

                showToast("Data imported successfully!", "success");

                // Refresh UI
                if (currentProgram) {
                    handleProgramSelect();
                } else {
                    // Try to auto-select a program if not selected
                    loadAllData();
                }
            } else {
                showToast("Invalid data file.", "error");
            }
        } catch (err) {
            console.error(err);
            showToast("Error parsing data file.", "error");
        }
    };
    reader.readAsText(file);
}

/*
// --- 9. MISSING FUNCTIONS IMPLEMENTATION ---

function updateCGPAdisplay() {
    // Calculates overall CGPA based on savedData
    if (!cgpaResultEl) return;

    let totalPoints = 0;
    let totalCredits = 0;

    // Loop through all programs and semesters in savedData
    // Ideally we only care about current user's program if we want to be strict,
    // but the data structure supports multiple programs. Let's just sum all valid data.

    // Actually, usually GPA is per program.
    const programData = savedData[currentProgram];
    if (programData) {
        Object.keys(programData).forEach(sem => {
            const semData = programData[sem];

            // Compulsory
            if (semData.compulsoryGrades) {
                Object.keys(semData.compulsoryGrades).forEach(courseCode => {
                    const entry = semData.compulsoryGrades[courseCode];
                    const details = getCourseDetails(currentProgram, sem, courseCode);
                    if (details && details.is_gpa && entry.grade !== "N/A") {
                        totalPoints += gradePoints[entry.grade] * details.credits;
                        totalCredits += details.credits;
                    }
                });
            }

            // Electives
            if (semData.electives) {
                semData.electives.forEach(elec => {
                    const grade = elec.grade;
                    const credits = parseFloat(elec.credits);
                    if (grade !== "N/A" && !isNaN(credits) && credits > 0) {
                        totalPoints += gradePoints[grade] * credits;
                        totalCredits += credits;
                    }
                });
            }
        });
    }

    const cgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";

    // Update Elements
    cgpaResultEl.textContent = cgpa;
    if (document.getElementById('hero-cgpa')) document.getElementById('hero-cgpa').textContent = cgpa;

    // Determine Class
    let className = "General Pass";
    const gpaVal = parseFloat(cgpa);
    if (gpaVal >= 3.70) className = "First Class";
    else if (gpaVal >= 3.30) className = "Second Class Upper";
    else if (gpaVal >= 3.00) className = "Second Class Lower";

    if (honoursClassEl) honoursClassEl.textContent = className;
    if (document.getElementById('hero-class')) document.getElementById('hero-class').textContent = className;
}

function handleLiveUpdate() {
    // Recalculate SGPA for the current semester view
    if (!sgpaResultEl) return;

    let totalPoints = 0;
    let totalCredits = 0;
    const gradeCounts = {};

    // 1. Scrape Compulsory
    const compulsoryItems = document.querySelectorAll('.compulsory-gpa');
    compulsoryItems.forEach(item => {
        const code = item.dataset.code;
        const gradeSelect = document.getElementById(`grade-${code}`);
        const grade = gradeSelect.value;
        const isRepeat = item.querySelector('.repeat-box').checked;

        // Get credits from curriculum
        const details = curriculum[currentProgram][currentSemester][code]; // Assume valid path if rendered

        if (grade !== "N/A") {
            const points = gradePoints[grade];
            totalPoints += points * details.credits;
            totalCredits += details.credits;

            // Count
            gradeCounts[grade] = (gradeCounts[grade] || 0) + 1;
        }

        // Save state immediately (auto-save)
        if (!savedData[currentProgram][currentSemester]) savedData[currentProgram][currentSemester] = {};
        if (!savedData[currentProgram][currentSemester].compulsoryGrades) savedData[currentProgram][currentSemester].compulsoryGrades = {};

        savedData[currentProgram][currentSemester].compulsoryGrades[code] = {
            grade: grade,
            isRepeat: isRepeat
        };
    });

    // 2. Scrape Electives
    const electiveItems = document.querySelectorAll('.elective-item');
    const electiveDataToSave = [];

    electiveItems.forEach(item => {
        const id = item.dataset.code;
        const codeVal = item.querySelector('.elective-code').value;
        const nameVal = item.querySelector('.elective-name').value;
        const creditsVal = parseFloat(item.querySelector('.elective-credits').value);
        const grade = item.querySelector('.grade-select').value;
        const isRepeat = item.querySelector('.repeat-box').checked;

        if (grade !== "N/A" && !isNaN(creditsVal)) {
            totalPoints += gradePoints[grade] * creditsVal;
            totalCredits += creditsVal;
            gradeCounts[grade] = (gradeCounts[grade] || 0) + 1;
        }

        electiveDataToSave.push({
            id: id,
            code: codeVal,
            name: nameVal,
            credits: creditsVal || 0,
            grade: grade,
            isRepeat: isRepeat
        });
    });

    // Save electives
    if (!savedData[currentProgram][currentSemester]) savedData[currentProgram][currentSemester] = {};
    savedData[currentProgram][currentSemester].electives = electiveDataToSave;

    saveData(); // Persist to LocalStorage/Cloud

    // Display Results
    const sgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
    sgpaResultEl.textContent = sgpa;
    if (gpaCreditsEl) gpaCreditsEl.textContent = totalCredits;

    // Trigger confetti if high GPA
    if (parseFloat(sgpa) >= 3.70) triggerConfetti();

    // Update CGPA too
    updateCGPAdisplay();

    // Show grade counts
    if (gradeCountsEl) {
        gradeCountsEl.innerHTML = Object.entries(gradeCounts)
            .map(([g, c]) => `<span class="count-badge">${g}: ${c}</span>`)
            .join('');
    }
}

function handleCourseCardClick(e) {
    if (e.target.closest('.remove-btn')) {
        const item = e.target.closest('.elective-item');
        item.remove();
        handleLiveUpdate();
    }

    if (e.target.classList.contains('repeat-box')) {
        const code = e.target.dataset.code;
        toggleGradeOptions(code, e.target.checked, true);
        handleLiveUpdate();
    }
}

function getCourseDetails(prog, sem, code) {
    try {
        return curriculum[prog][sem][code];
    } catch (e) {
        return null;
    }
}

// Ensure saveData is defined or add it if missing? 
// It was called in lines 793, so it might check existence.
// Actually saveData definition wasn't visible in snippets. 
// Assuming it exists or I should add it.
function saveData() {
    localStorage.setItem('savedData', JSON.stringify(savedData));
    // If cloud sync logic exists, call it here
}
*/

// ... existing code ...

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW failed', err));
        });
    }
}

// --- 9. MISSING FUNCTIONS STUBS (To prevent crash) ---

function populateScenarioPlanner() {
    // Basic implementation to prevent crash
    if (!scenarioInputsEl) return;

    // Clear existing
    scenarioInputsEl.innerHTML = '';

    // Add simple placeholder inputs for now
    if (!currentProgram) {
        scenarioInputsEl.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; color: var(--text-muted);">
                <p>Select Program to load simulator properly.</p>
            </div>
        `;
    } else {
        // Logic to add semester inputs could go here
        // For now, let's just add 4 generic inputs
        for (let i = 1; i <= 4; i++) {
            scenarioInputsEl.innerHTML += `
                <div class="scenario-input-group">
                    <label>Sem ${i}</label>
                    <input type="number" class="scenario-sem-gpa" placeholder="GPA" step="0.01" min="0" max="4.0" style="width:100%; text-align:center;">
                </div>
             `;
        }
    }
}

function calculateCustomScenario() {
    // Basic calculation stub
    if (!scenarioResultEl) return;

    const inputs = document.querySelectorAll('.scenario-sem-gpa');
    let total = 0;
    let count = 0;

    inputs.forEach(input => {
        const val = parseFloat(input.value);
        if (!isNaN(val)) {
            total += val;
            count++;
        }
    });

    if (count > 0) {
        const avg = total / count;
        scenarioResultEl.innerHTML = `Predicted CGPA: <span style="font-size:1.5rem; color:var(--primary-color);">${avg.toFixed(2)}</span>`;
    } else {
        scenarioResultEl.innerHTML = "Enter at least one semester GPA.";
    }
}

function getCourseDetails(prog, sem, code) {
    try {
        return curriculum[prog][sem][code];
    } catch (e) {
        return null;
    }
}