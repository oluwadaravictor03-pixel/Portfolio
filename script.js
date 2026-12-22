// script.js - Portfolio  Interactivity

// 1. Automatically updat copyright year 
const yearSpan = 
document.querySelector('#current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
const observerOptions = {
    threshold: 0.15
};
const observer = new
IntersectionObserver((enteries, observer) => {
    enteries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)'
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// --- Cursor Glow Tracker ---
const cursorGlow =
document.querySelector('.cursor-glow');

if (cursorGlow) {
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        //Smoothly position the glow center on the cursor
       cursorGlow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });
}

// --- Interactive Project Modal Logic ---
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.querySelector(".close-btn");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalLink = document.getElementById("modal-link");

    // Explicitly target your project links
    const projectTriggers = document.querySelectorAll(".project-link");

  projectTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
        e.preventDefault();

        const card = trigger.closest(".project-card");
        const title = card ? card.querySelector("h3").textContent : "Project Details";
        const desc = card ? card.querySelector("p").textContent : "Explore the full details behind this project.";
        const link = trigger.getAttribute("href");

        modalTitle.textContent = title;
        modalDesc.textContent = desc;
const metaEl = document.getElementById("modal-meta");
        const tagsEl = document.getElementById("modal-tags");

        if (metaEl) {
            const parts = [
                trigger.dataset.role ? `Role: ${trigger.dataset.role}` : "",
                trigger.dataset.stack ? `Tools: ${trigger.dataset.stack}` : "",
                trigger.dataset.outcome ? `Impact: ${trigger.dataset.outcome}` : ""
            ].filter(Boolean);

            metaEl.textContent = parts.join(" • ");
            metaEl.style.display = parts.length ? "block" : "none";
        }

        if (tagsEl && card) {
            const cardTags = [...card.querySelectorAll(".project-tags span")].map(el => el.textContent);
            tagsEl.innerHTML = cardTags.map(tag => `<span>${tag}</span>`).join("");
        }
        if (link && link !== "#") {
            modalLink.href = link;
            modalLink.target = "_blank";
            modalLink.rel = "noopener noreferrer";
            modalLink.style.display = "inline-block";
        } else {
            modalLink.removeAttribute("href");
            modalLink.style.display = "none";
        }

        modal.style.display = "flex";
    });
});
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
});
