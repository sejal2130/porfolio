
document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const root = document.documentElement;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ===================================
       1. LIGHT AND DARK MODE
    =================================== */

    const themeToggle = document.getElementById("theme-toggle");

    const themeKey = "sejal-portfolio-skyblue-v4";

    let currentTheme = "light";

    try {
        currentTheme =
            localStorage.getItem(themeKey) || "light";
    } catch (error) {
        currentTheme = "light";
    }

    function applyTheme(theme) {

        const selectedTheme =
            theme === "dark" ? "dark" : "light";

        root.dataset.theme = selectedTheme;

        if (themeToggle) {

            themeToggle.innerHTML =
                selectedTheme === "dark"
                    ? '<i class="fa-solid fa-sun"></i>'
                    : '<i class="fa-solid fa-moon"></i>';

            themeToggle.setAttribute(
                "aria-label",
                selectedTheme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );
        }

        try {
            localStorage.setItem(themeKey, selectedTheme);
        } catch (error) {
            console.log("Theme storage unavailable");
        }
    }

    applyTheme(currentTheme);

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            applyTheme(
                root.dataset.theme === "dark"
                    ? "light"
                    : "dark"
            );
        });
    }

    /* ===================================
       2. RESPONSIVE MOBILE NAVIGATION
    =================================== */

    const menuToggle =
        document.getElementById("menu-toggle");

    const navLinks =
        document.getElementById("nav-links");

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }
        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 950) {
                closeMenu();
            }
        });
    }

    /* ===================================
       3. TYPING ANIMATION
    =================================== */

    const typingText =
        document.getElementById("typing-text");

    const roles = [

        "AI Engineering",
        "Machine Learning",
        "Full Stack Development",
        "Cloud & DevOps",
        "Software Engineering"

    ];

    let roleIndex = 0;

    let characterIndex = 0;

    let deleting = false;

    function typeRole() {

        if (!typingText) return;

        const role = roles[roleIndex];

        if (deleting) {

            characterIndex--;

        } else {

            characterIndex++;
        }

        typingText.textContent =
            role.substring(0, characterIndex);

        let delay = deleting ? 45 : 85;

        if (!deleting && characterIndex === role.length) {

            deleting = true;

            delay = 1800;

        } else if (deleting && characterIndex === 0) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;

            delay = 300;
        }

        window.setTimeout(typeRole, delay);
    }

    if (typingText && !reduceMotion) {

        typingText.textContent = "";

        typeRole();
    }

    /* ===================================
       4. PROJECT CATEGORY FILTERS
    =================================== */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const projectCards =
        document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory =
                button.dataset.filter;

            filterButtons.forEach(item => {

                item.classList.remove("active");

                item.setAttribute(
                    "aria-pressed",
                    "false"
                );
            });

            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );

            projectCards.forEach(card => {

                const categories =
                    (card.dataset.category || "")
                        .split(/\s+/);

                const shouldShow =
                    selectedCategory === "all" ||
                    categories.includes(selectedCategory);

                card.hidden = !shouldShow;
            });
        });
    });

    /* ===================================
       5. SCROLL REVEAL ANIMATIONS
    =================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if (
        "IntersectionObserver" in window &&
        !reduceMotion
    ) {

        const revealObserver =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );
                    }
                });

            }, {
                threshold: 0.05
            });

        root.classList.add("js");

        revealElements.forEach(element => {

            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");
        });
    }

    /* ===================================
       6. SCROLL PROGRESS
    =================================== */

    const scrollProgress =
        document.getElementById("scroll-progress");

    const backTop =
        document.getElementById("back-top");

    const sections =
        document.querySelectorAll("main section[id]");

    const navigationItems =
        document.querySelectorAll(".nav-link");

    function updateScroll() {

        const scrollTop = window.scrollY;

        const totalHeight =
            root.scrollHeight - window.innerHeight;

        const percentage =
            totalHeight > 0
                ? (scrollTop / totalHeight) * 100
                : 0;

        if (scrollProgress) {

            scrollProgress.style.width =
                Math.min(100, percentage) + "%";
        }

        if (backTop) {

            backTop.classList.toggle(
                "visible",
                scrollTop > 450
            );
        }

        /* Active navigation section */

        let activeSection = "hero";

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top;

            if (sectionTop <= 150) {

                activeSection = section.id;
            }
        });

        navigationItems.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                "#" + activeSection;

            link.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );
            }
        });
    }

    window.addEventListener(
        "scroll",
        updateScroll,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateScroll
    );

    updateScroll();

    /* ===================================
       7. BACK TO TOP
    =================================== */

    if (backTop) {

        backTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: reduceMotion
                    ? "auto"
                    : "smooth"

            });
        });
    }

    /* ===================================
       8. RESUME AVAILABILITY
    =================================== */

    const resumeStatus =
        document.getElementById("resume-status");

    const resumeDownload =
        document.getElementById("resume-download");

    const resumeView =
        document.getElementById("resume-view");

    async function checkResume() {

        if (!resumeStatus) return;

        try {

            const response = await fetch(
                "./resume.pdf",
                {
                    method: "HEAD",
                    cache: "no-store"
                }
            );

            const contentType =
                response.headers.get("content-type") || "";

            if (
                !response.ok ||
                !contentType.includes("application/pdf")
            ) {

                throw new Error("Resume not available");
            }

            resumeStatus.textContent =
                "My resume is available to view and download.";

            if (resumeDownload) {

                resumeDownload.hidden = false;
            }

            if (resumeView) {

                resumeView.hidden = false;
            }

        } catch (error) {

            resumeStatus.textContent =
                "Resume PDF is not available yet. Please contact me for a copy.";
        }
    }

    if (window.location.protocol !== "file:") {

        checkResume();

    } else if (resumeStatus) {

        resumeStatus.textContent =
            "Open this website using Live Server to check resume availability.";
    }

    /* ===================================
       9. TOAST NOTIFICATION
    =================================== */

    const toast =
        document.getElementById("toast");

    let toastTimer;

    function showToast(message) {

        if (!toast) return;

        window.clearTimeout(toastTimer);

        toast.textContent = message;

        toast.classList.add("show");

        toastTimer = window.setTimeout(() => {

            toast.classList.remove("show");

        }, 2800);
    }

    /* ===================================
       10. COPY EMAIL ADDRESS
    =================================== */

    const copyEmail =
        document.getElementById("copy-email");

    if (copyEmail) {

        copyEmail.addEventListener("click", async () => {

            try {

                await navigator.clipboard.writeText(
                    "sejalbangar92@gmail.com"
                );

                showToast("Email address copied!");

            } catch (error) {

                showToast(
                    "Please copy the displayed email address manually."
                );
            }
        });
    }

    /* ===================================
       11. AUTOMATIC FOOTER YEAR
    =================================== */

    const year =
        document.getElementById("year");

    if (year) {

        year.textContent =
            new Date().getFullYear();
    }

    console.log(
        "Sejal Bangar Portfolio - Sky Blue V4 loaded successfully"
    );

});
