document.addEventListener("DOMContentLoaded", () => {
    if (typeof SITE_CONFIG === "undefined") return;

    // 1. Update Direct Sign-Up CTA buttons (High-Intent Conversion)
    const directSignupButtons = document.querySelectorAll(".direct-signup-cta");
    directSignupButtons.forEach((btn) => {
        if (SITE_CONFIG.directSignupLink) {
            btn.href = SITE_CONFIG.directSignupLink;
        }
    });

    // 2. Update Official Website / Demo Explore links
    const officialLinks = document.querySelectorAll(".official-cta");
    officialLinks.forEach((link) => {
        if (SITE_CONFIG.officialPlatformLink) {
            link.href = SITE_CONFIG.officialPlatformLink;
        }
    });

    // 3. Update Hero Person Image
    const heroImg = document.getElementById("heroPersonImg");
    if (heroImg && SITE_CONFIG.heroPersonImage) {
        heroImg.src = SITE_CONFIG.heroPersonImage;
    }

    // 4. Update Dynamic Text Fields
    const textElements = document.querySelectorAll("[data-config]");
    textElements.forEach((el) => {
        const key = el.getAttribute("data-config");
        if (SITE_CONFIG[key]) {
            el.textContent = SITE_CONFIG[key];
        }
    });
});
