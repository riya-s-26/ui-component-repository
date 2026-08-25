// ========================================================
// UI COMPONENT REPOSITORY - SAFE PREVIEW ENGINE
// ========================================================

const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const sections = document.querySelectorAll(".component-section");
const emptyState = document.getElementById("emptyState");

let currentFilter = "all";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80";

const localFileMap = {
    "1": "components/button-1.html",
    "2": "components/button-2.html",
    "3": "components/button-3.html",
    "4": "components/button-4.html",
    "5": "components/button-5.html",
    "6": "components/card-1.html",
    "7": "components/card-2.html",
    "8": "components/card-3.html",
    "9": "components/card-4.html",
    "10": "components/card-5.html",
    "11": "components/input-1.html",
    "12": "components/input-2.html",
    "13": "components/input-3.html",
    "14": "components/input-4.html",
    "15": "components/input-5.html",
    "16": "components/loader-1.html",
    "17": "components/loader-2.html",
    "18": "components/loader-3.html",
    "19": "components/loader-4.html",
    "20": "components/loader-5.html",
    "21": "components/checkbox-1.html",
    "22": "components/checkbox-2.html",
    "23": "components/checkbox-3.html",
    "24": "components/checkbox-4.html",
    "25": "components/checkbox-5.html"
};

// =========================
// SEARCH & FILTER LOGIC
// =========================

function applySearchAndFilter() {
    if (!searchInput) return;
    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleCards = 0;

    sections.forEach(section => {
        const sectionCategory = [...section.classList].find(
            cls => cls !== "component-section"
        );

        const matchesFilter =
            currentFilter === "all" ||
            sectionCategory === currentFilter;

        let sectionHasVisibleCards = false;
        const cards = section.querySelectorAll(".component-card");

        cards.forEach(card => {
            const titleElement = card.querySelector("h3");
            const title = titleElement ? titleElement.textContent.toLowerCase() : "";
            const category = (sectionCategory || "").toLowerCase();

            const matchesSearch =
                title.includes(searchValue) ||
                category.includes(searchValue);

            if (matchesFilter && matchesSearch) {
                card.style.display = "block";
                sectionHasVisibleCards = true;
                visibleCards++;
            } else {
                card.style.display = "none";
            }
        });

        section.style.display = sectionHasVisibleCards ? "block" : "none";
    });

    if (emptyState) {
        emptyState.classList.toggle("hidden", visibleCards > 0);
    }
}

if (searchInput) {
    searchInput.addEventListener("input", applySearchAndFilter);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        currentFilter = button.dataset.filter;
        applySearchAndFilter();
    });
});

/// =========================
// MODAL CONTROLS
// =========================

const addComponentBtn = document.getElementById("addComponentBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");

if (addComponentBtn && modalBackdrop) {
    addComponentBtn.onclick = function () {
        modalBackdrop.classList.remove("hidden");
    };
}

if (closeModal && modalBackdrop) {
    closeModal.onclick = function () {
        modalBackdrop.classList.add("hidden");
    };
}

if (cancelModal && modalBackdrop) {
    cancelModal.onclick = function () {
        modalBackdrop.classList.add("hidden");
    };
}

if (modalBackdrop) {
    modalBackdrop.onclick = function (event) {
        if (event.target === modalBackdrop) {
            modalBackdrop.classList.add("hidden");
        }
    };
}

// =========================
// CARD CREATION ENGINE
// =========================

function createComponentCard(name, link, id, customImage = "") {
    const card = document.createElement("div");
    card.className = "component-card";

    const safeLink = link || "#";
    const localFile = typeof localFileMap !== "undefined" ? localFileMap[String(id)] : null;
    const isLocal = Boolean(localFile) || safeLink.startsWith("components/") || safeLink.startsWith("./") || safeLink.startsWith("/");

    let previewHTML = "";

    if (customImage && customImage.trim() !== "") {
        previewHTML = `
            <div class="image-preview-wrapper">
                <img src="${customImage}" alt="${name}" class="component-screenshot" loading="lazy">
            </div>
        `;
    } else if (isLocal) {
        previewHTML = `
            <div class="iframe-preview-wrapper">
                <iframe src="${localFile || safeLink}" title="${name}" class="component-preview-frame" scrolling="no"></iframe>
            </div>
        `;
    } else {
        // High-quality screenshot service that waits for JavaScript to load on Uiverse
        const screenshotUrl = `https://api.microlink.io/?url=${encodeURIComponent(safeLink)}&screenshot=true&meta=false&embed=screenshot.url&waitFor=2000`;

        previewHTML = `
            <div class="image-preview-wrapper">
                <img 
                    src="${screenshotUrl}" 
                    alt="${name}" 
                    class="component-screenshot" 
                    loading="lazy"
                    onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';"
                >
            </div>
        `;
    }

   card.innerHTML = `
        <div class="preview">
            ${previewHTML}
        </div>
        <div class="card-content">
            <h3>${name}</h3>
            <a href="${safeLink}" target="_blank" rel="noopener noreferrer" class="view-button">
                View Component 
            </a>
        </div>
    `;

    return card;
}
function appendToTargetGrid(card, category) {
    let targetGrid = null;
    const cat = (category || "").toLowerCase();
    switch (cat) {
        case "buttons": targetGrid = document.getElementById("buttonsGrid"); break;
        case "cards": targetGrid = document.getElementById("cardsGrid"); break;
        case "inputs": targetGrid = document.getElementById("inputsGrid"); break;
        case "loaders": targetGrid = document.getElementById("loadersGrid"); break;
        case "checkboxes": targetGrid = document.getElementById("checkboxesGrid"); break;
        default: targetGrid = document.getElementById("buttonsGrid");
    }

    if (targetGrid) {
        targetGrid.appendChild(card);
    }
}

// Clear search button functionality
const clearSearchBtn = document.getElementById("clearSearch");
if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        applySearchAndFilter();
    });
}

// =========================
// ADD COMPONENT FORM SUBMIT
// =========================

const addComponentForm = document.getElementById("addComponentForm");

if (addComponentForm) {
    addComponentForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const nameInput = document.getElementById("componentName");
        const categoryInput = document.getElementById("componentCategory");
        const linkInput = document.getElementById("componentLink");
        const previewFrame = document.getElementById("previewFrame");

        const name = nameInput ? nameInput.value.trim() : "";
        const category = categoryInput ? categoryInput.value.trim() : "";
        const link = linkInput ? linkInput.value.trim() : "";

        if (!name || !category || !link) {
            alert("Please fill all required fields");
            return;
        }

        // Capture screenshot from preview iframe
        let screenshot = "";
        if (previewFrame && previewFrame.src) {
            try {
                screenshot = await captureIframeScreenshot(previewFrame);
            } catch (err) {
                console.warn("Screenshot capture failed, proceeding without it", err);
            }
        }

        const newComponent = {
            name: name,
            category: category,
            link: link,
            image: screenshot
        };

        fetch("add_component.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newComponent)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("✅ Component Added Successfully with Screenshot!");
                location.reload();
            } else {
                alert("Error adding component: " + (data.error || "Unknown error"));
            }
        })
        .catch(err => {
            console.error("Error:", err);
            alert("Network or server error while adding component.");
        });
    });
}

// =========================
// SCREENSHOT CAPTURE FUNCTION
// =========================

async function captureIframeScreenshot(iframe) {
    return new Promise((resolve) => {
        try {
            // Wait for iframe to load
            iframe.onload = async () => {
                await new Promise(r => setTimeout(r, 500));
                
                const canvas = await html2canvas(iframe, {
                    scale: 2,
                    backgroundColor: '#ffffff',
                    useCORS: true,
                    logging: false,
                    width: iframe.clientWidth,
                    height: iframe.clientHeight
                });
                
                const imageData = canvas.toDataURL('image/png');
                resolve(imageData);
            };

            // Fallback timeout
            setTimeout(() => resolve(""), 3000);
        } catch (error) {
            console.warn("Screenshot failed:", error);
            resolve("");
        }
    });
}
// =========================
// LOAD COMPONENTS FROM MYSQL
// =========================

window.addEventListener("DOMContentLoaded", () => {
    fetch("get_components.php")
        .then(res => res.json())
        .then(savedComponents => {
            if (!Array.isArray(savedComponents)) {
                console.error("Expected array of components, got:", savedComponents);
                return;
            }

            savedComponents.forEach(component => {
                const componentLink = component.link || component.component_link || "";
                const componentImage = component.image || component.image_url || "";

                const card = createComponentCard(
                    component.name,
                    componentLink,
                    component.id,
                    componentImage
                );

                appendToTargetGrid(
                    card,
                    component.category
                );
            });

            applySearchAndFilter();
        })
        .catch(error => {
            console.error("Error loading components:", error);
        });
});

// Load html2canvas library for screenshots
const script = document.createElement('script');
script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
document.head.appendChild(script);