// ==============================
// 1. MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// ==============================
// 2. SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

revealElements.forEach((element) => observer.observe(element));


// ==============================
// 3. AUTOMATIC COPYRIGHT YEAR
// ==============================

const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}


// ==============================
// 4. ACTIVE NAV ON SCROLL
// ==============================

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll("#navLinks a[href^='#']");

const navObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const id = entry.target.getAttribute("id");
            navItems.forEach((link) => {
                const active = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("active", active);
                if (active) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    },
    {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0
    }
);

sections.forEach((section) => navObserver.observe(section));


// ==============================
// 5. HERO TYPING ANIMATION
// ==============================

const typedEl = document.getElementById("typedRole");
const roles = [
    "B.Tech CSE Final Year Student",
    "Aspiring Software Engineer",
    "AI & Frontend Builder"
];

if (typedEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
        const current = roles[roleIndex];
        charIndex += deleting ? -1 : 1;
        typedEl.textContent = current.slice(0, charIndex);

        let delay = deleting ? 45 : 85;

        if (!deleting && charIndex === current.length) {
            deleting = true;
            delay = 1400;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 300;
        }

        setTimeout(tick, delay);
    };

    tick();
} else if (typedEl) {
    typedEl.textContent = roles[0];
}


// ==============================
// 6. SKILL METER FILL
// ==============================

const skillsSection = document.getElementById("skills");

if (skillsSection) {
    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.querySelectorAll(".skill-card[data-level]").forEach((card) => {
                    const bar = card.querySelector(".skill-meter span");
                    if (bar) {
                        bar.style.setProperty("--skill-width", `${card.dataset.level}%`);
                    }
                });

                skillObserver.unobserve(entry.target);
            });
        },
        { threshold: 0.25 }
    );

    skillObserver.observe(skillsSection);
}


// ==============================
// 7. CV / ML / WEB DETAIL VIEW
// ==============================

const projectViews = {
    cv: {
        category: "COMPUTER VISION",
        title: "Smart Campus Digital Twin",
        summary: "A final-year B.Tech team project creating a digital representation of a campus environment to monitor spaces and support smart campus workflows.",
        points: [
            "Role: Collaborative team build covering frontend integration and core logic",
            "Tech stack: Python, Computer Vision, Deep Learning concepts",
            "Highlights: Spatial mapping concept, visual state overlays, and structured campus views",
            "Status: Active final-year project"
        ]
    },
    ml: {
        category: "MACHINE LEARNING",
        title: "Food Donation & Wastage Prediction",
        summary: "A machine learning project focused on predicting food surplus patterns so kitchens and shelters can coordinate donations and reduce wastage.",
        points: [
            "Focus: Predicting surplus trends and supporting timely pickup decisions",
            "Tech stack: Python, scikit-learn, Random Forest",
            "Highlights: Data preprocessing, feature selection, and model evaluation workflow",
            "Status: Academic concept & prototype"
        ]
    },
    web: {
        category: "WEB DEVELOPMENT",
        title: "Personal Developer Portfolio",
        summary: "A responsive, dark-themed portfolio built from scratch to showcase my skills, projects, education, and software development journey.",
        points: [
            "Features: Sticky MK navigation, typing hero intro, scroll-reveal animations, animated skill meters, and interactive CV/ML/WEB project switcher",
            "Tech stack: HTML5, CSS3, Vanilla JavaScript",
            "Highlights: Mobile-friendly navigation, scroll-spy active links, and accessible keyboard support",
            "Status: Live iterative build"
        ]
    }
};

const projectBoxes = document.getElementById("projectBoxes");
const projectDetail = document.getElementById("projectDetail");
const backToProjects = document.getElementById("backToProjects");
const detailCategory = document.getElementById("detailCategory");
const detailTitle = document.getElementById("detailTitle");
const detailSummary = document.getElementById("detailSummary");
const detailPoints = document.getElementById("detailPoints");
const projectsSection = document.getElementById("projects");

projectBoxes?.querySelectorAll(".project-box[data-project]").forEach((box) => {
    box.addEventListener("click", () => {
        const data = projectViews[box.dataset.project];
        if (!data || !projectDetail) return;

        detailCategory.textContent = data.category;
        detailTitle.textContent = data.title;
        detailSummary.textContent = data.summary;
        detailPoints.innerHTML = data.points.map((item) => `<li>${item}</li>`).join("");

        projectBoxes.hidden = true;
        projectDetail.hidden = false;

        projectsSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

backToProjects?.addEventListener("click", () => {
    if (!projectBoxes || !projectDetail) return;
    projectDetail.hidden = true;
    projectBoxes.hidden = false;
    projectsSection?.scrollIntoView({ behavior: "smooth", block: "start" });
});