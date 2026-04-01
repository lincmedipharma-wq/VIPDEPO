(() => {
    const ASSET_VERSION = "20260401-2";
    let hasInitialized = false;

    function getRepoBasePath() {
        if (!window.location.hostname.endsWith("github.io")) {
            return "";
        }

        const segments = window.location.pathname.split("/").filter(Boolean);
        return segments.length ? `/${segments[0]}` : "";
    }

    const repoBasePath = getRepoBasePath();

    function uniquePaths(paths) {
        return [...new Set(paths.filter(Boolean))];
    }

    function getDataScriptCandidates() {
        return uniquePaths([
            `data/products.js?v=${ASSET_VERSION}`,
            "data/products.js",
            repoBasePath ? `${repoBasePath}/data/products.js?v=${ASSET_VERSION}` : "",
            repoBasePath ? `${repoBasePath}/data/products.js` : ""
        ]);
    }

    function getLogoCandidates() {
        return uniquePaths([
            `assets/images/logo.png?v=${ASSET_VERSION}`,
            "assets/images/logo.png",
            repoBasePath ? `${repoBasePath}/assets/images/logo.png?v=${ASSET_VERSION}` : "",
            repoBasePath ? `${repoBasePath}/assets/images/logo.png` : "",
            `logo.png?v=${ASSET_VERSION}`,
            "logo.png",
            repoBasePath ? `${repoBasePath}/logo.png?v=${ASSET_VERSION}` : "",
            repoBasePath ? `${repoBasePath}/logo.png` : ""
        ]);
    }

    function hasValidSiteData(data) {
        return Boolean(
            data &&
            Array.isArray(data.categoryData) &&
            Array.isArray(data.filterData) &&
            Array.isArray(data.featuredProducts)
        );
    }

    function prefersReducedMotion() {
        return typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function attachLogoFallbacks() {
        const fallbackCandidates = getLogoCandidates();

        document.querySelectorAll(".brand-logo").forEach((image) => {
            const originalSrc = image.getAttribute("src") || "";
            const candidates = uniquePaths([originalSrc, ...fallbackCandidates]);
            let currentIndex = 0;

            image.addEventListener("error", () => {
                currentIndex += 1;

                if (candidates[currentIndex]) {
                    image.src = candidates[currentIndex];
                }
            });
        });
    }

    function loadScriptWithFallback(candidates) {
        return new Promise((resolve, reject) => {
            const sources = [...candidates];

            function tryNext() {
                const nextSource = sources.shift();

                if (!nextSource) {
                    reject(new Error("No data script candidate could be loaded."));
                    return;
                }

                const script = document.createElement("script");
                script.src = nextSource;
                script.async = false;

                script.onload = () => resolve(nextSource);
                script.onerror = () => tryNext();

                document.body.appendChild(script);
            }

            tryNext();
        });
    }

    function bootWithData(siteData) {
        if (hasInitialized) {
            return;
        }

        const start = () => {
            if (hasInitialized) {
                return;
            }

            hasInitialized = true;
            initSite(siteData);
        };

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", start, { once: true });
        } else {
            start();
        }
    }

    function initSite(siteData) {
        const { categoryData, filterData, featuredProducts } = siteData;

        const categoriesGrid = document.getElementById("categoriesGrid");
        const filterRow = document.getElementById("filterRow");
        const featuredGrid = document.getElementById("featuredGrid");
        const mobileToggle = document.getElementById("mobileToggle");
        const navMenu = document.getElementById("navMenu");
        const siteHeader = document.getElementById("siteHeader");
        const navLinks = [...document.querySelectorAll(".nav-link")];
        const sections = navLinks
            .map((link) => document.querySelector(link.getAttribute("href")))
            .filter(Boolean);
        const faqItems = document.querySelectorAll(".faq-item");
        const contactForm = document.getElementById("contactForm");
        const formFeedback = document.getElementById("formFeedback");
        const formFeedbackText = document.getElementById("formFeedbackText");
        const whatsappPreparedLink = document.getElementById("whatsappPreparedLink");
        const currentYear = document.getElementById("currentYear");

        if (!categoriesGrid || !filterRow || !featuredGrid || !navMenu || !siteHeader) {
            console.error("VIP Site init aborted: required DOM nodes are missing.");
            return;
        }

        let activeFilter = "all";
        const canUseRevealObserver = "IntersectionObserver" in window && !prefersReducedMotion();
        const revealObserver = canUseRevealObserver
            ? new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" })
            : null;

        const validationMessages = {
            name: "Lütfen en az 3 karakterden oluşan ad soyad bilgisi girin.",
            phone: "Lütfen geçerli bir telefon numarası girin.",
            email: "Lütfen geçerli bir e-posta adresi girin.",
            subject: "Lütfen bir talep konusu seçin.",
            message: "Lütfen en az 12 karakter içeren bir mesaj yazın."
        };

        function renderCategories() {
            categoriesGrid.innerHTML = categoryData.map((item) => `
                <article class="category-card" data-reveal>
                    <div class="card-icon"><i class="${item.icon}" aria-hidden="true"></i></div>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="category-tags">
                        ${item.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}
                    </div>
                </article>
            `).join("");
        }

        function renderFilters() {
            filterRow.innerHTML = filterData.map((item) => `
                <button
                    class="filter-btn ${item.key === activeFilter ? "is-active" : ""}"
                    type="button"
                    data-filter="${item.key}"
                    aria-pressed="${item.key === activeFilter ? "true" : "false"}"
                >
                    ${item.label}
                </button>
            `).join("");
        }

        function renderFeatured() {
            const items = activeFilter === "all"
                ? featuredProducts
                : featuredProducts.filter((item) => item.category === activeFilter);

            if (!items.length) {
                featuredGrid.innerHTML = `
                    <div class="featured-empty">
                        Bu filtre altında gösterilecek ürün grubu bulunmuyor. Gerçek katalog geldiğinde aynı yapı üzerinden yeni kartlar doğrudan eklenebilir.
                    </div>
                `;
                return;
            }

            featuredGrid.innerHTML = items.map((item) => {
                const whatsappText = encodeURIComponent(`Merhaba, ${item.title} hakkında bilgi almak istiyorum.`);

                return `
                    <article class="featured-card" data-reveal>
                        <div class="featured-media">
                            <span class="featured-badge">${item.badge}</span>
                            <h3>${item.title}</h3>
                            <p>${item.summary}</p>
                            <i class="featured-icon ${item.icon}" aria-hidden="true"></i>
                        </div>
                        <div class="featured-content">
                            <div class="featured-meta">
                                <span class="featured-category">${filterData.find((filter) => filter.key === item.category)?.label || "Ürün Grubu"}</span>
                                <span class="featured-note">${item.note}</span>
                            </div>
                            <ul class="featured-list">
                                ${item.bullets.map((bullet) => `
                                    <li>
                                        <i class="fa-solid fa-check" aria-hidden="true"></i>
                                        <span>${bullet}</span>
                                    </li>
                                `).join("")}
                            </ul>
                            <div class="featured-actions">
                                <a class="btn" href="https://wa.me/902126427550?text=${whatsappText}" target="_blank" rel="noopener noreferrer">
                                    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
                                    Bilgi Al
                                </a>
                                <a class="btn-subtle" href="tel:+902126427550">
                                    <i class="fa-solid fa-phone" aria-hidden="true"></i>
                                    Telefon
                                </a>
                            </div>
                        </div>
                    </article>
                `;
            }).join("");
        }

        function activateReveals() {
            document.querySelectorAll("[data-reveal]").forEach((element) => {
                if (!revealObserver) {
                    element.classList.add("is-visible");
                } else if (!element.classList.contains("is-visible")) {
                    revealObserver.observe(element);
                }
            });
        }

        function bindFilterEvents() {
            filterRow.addEventListener("click", (event) => {
                const button = event.target.closest("[data-filter]");

                if (!button) {
                    return;
                }

                activeFilter = button.dataset.filter;
                renderFilters();
                renderFeatured();
                activateReveals();
            });
        }

        function setMenuState(isOpen) {
            navMenu.classList.toggle("is-open", isOpen);

            if (mobileToggle) {
                mobileToggle.setAttribute("aria-expanded", String(isOpen));
                mobileToggle.innerHTML = isOpen
                    ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
                    : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
                mobileToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
            }

            document.body.classList.toggle("menu-open", isOpen);
        }

        if (mobileToggle) {
            mobileToggle.addEventListener("click", () => {
                const isOpen = !navMenu.classList.contains("is-open");
                setMenuState(isOpen);
            });
        }

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                if (window.innerWidth <= 920) {
                    setMenuState(false);
                }
            });
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
                setMenuState(false);
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 920) {
                setMenuState(false);
            }
        });

        function updateHeaderState() {
            siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
        }

        function updateActiveNav() {
            const offset = window.scrollY + 140;
            let currentId = sections[0]?.id || "";

            sections.forEach((section) => {
                if (section.offsetTop <= offset) {
                    currentId = section.id;
                }
            });

            navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${currentId}`;
                link.classList.toggle("is-active", isActive);
            });
        }

        window.addEventListener("scroll", updateHeaderState, { passive: true });
        window.addEventListener("scroll", updateActiveNav, { passive: true });
        updateHeaderState();
        updateActiveNav();

        function toggleFaq(item, forceOpen = null) {
            const button = item.querySelector(".faq-question");
            const answer = item.querySelector(".faq-answer");

            if (!button || !answer) {
                return;
            }

            const shouldOpen = forceOpen !== null ? forceOpen : !item.classList.contains("is-open");

            faqItems.forEach((faq) => {
                if (faq !== item) {
                    faq.classList.remove("is-open");
                    faq.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
                    const faqAnswer = faq.querySelector(".faq-answer");

                    if (faqAnswer) {
                        faqAnswer.style.maxHeight = "0px";
                    }
                }
            });

            item.classList.toggle("is-open", shouldOpen);
            button.setAttribute("aria-expanded", String(shouldOpen));
            answer.style.maxHeight = shouldOpen ? `${answer.scrollHeight}px` : "0px";
        }

        faqItems.forEach((item, index) => {
            const button = item.querySelector(".faq-question");

            if (!button) {
                return;
            }

            button.addEventListener("click", () => toggleFaq(item));

            if (index === 0) {
                toggleFaq(item, true);
            }
        });

        function getPhoneDigits(value) {
            return value.replace(/\D/g, "");
        }

        function validateField(field) {
            const wrapper = field.closest(".field");
            const errorEl = wrapper?.querySelector(".field-error");
            let message = "";

            if (!wrapper || !errorEl) {
                return true;
            }

            if (field.name === "name") {
                if (field.value.trim().length < 3) {
                    message = validationMessages.name;
                }
            } else if (field.name === "phone") {
                const digits = getPhoneDigits(field.value);
                if (digits.length < 10) {
                    message = validationMessages.phone;
                }
            } else if (field.name === "email") {
                if (field.value.trim() && !field.checkValidity()) {
                    message = validationMessages.email;
                }
            } else if (field.name === "subject") {
                if (!field.value) {
                    message = validationMessages.subject;
                }
            } else if (field.name === "message") {
                if (field.value.trim().length < 12) {
                    message = validationMessages.message;
                }
            }

            wrapper.classList.toggle("is-invalid", Boolean(message));
            field.setAttribute("aria-invalid", String(Boolean(message)));
            errorEl.textContent = message;
            return !message;
        }

        if (contactForm && formFeedback && formFeedbackText && whatsappPreparedLink) {
            contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
                field.addEventListener("blur", () => validateField(field));
                field.addEventListener("input", () => {
                    if (field.closest(".field")?.classList.contains("is-invalid")) {
                        validateField(field);
                    }
                });
            });

            contactForm.addEventListener("submit", (event) => {
                event.preventDefault();

                const fields = [...contactForm.querySelectorAll("input, select, textarea")];
                const isValid = fields.map(validateField).every(Boolean);

                if (!isValid) {
                    const firstInvalid = contactForm.querySelector("[aria-invalid='true']");
                    if (firstInvalid) {
                        firstInvalid.focus();
                    }
                    formFeedback.classList.remove("is-visible");
                    return;
                }

                const formData = new FormData(contactForm);
                const name = formData.get("name").toString().trim();
                const phone = formData.get("phone").toString().trim();
                const company = formData.get("company").toString().trim();
                const email = formData.get("email").toString().trim();
                const subject = formData.get("subject").toString().trim();
                const message = formData.get("message").toString().trim();

                const whatsappMessage = [
                    "Merhaba, iletişim formunu doldurdum.",
                    `Ad Soyad: ${name}`,
                    `Telefon: ${phone}`,
                    company ? `İşletme/Kurum: ${company}` : "",
                    email ? `E-posta: ${email}` : "",
                    `Konu: ${subject}`,
                    `Mesaj: ${message}`
                ].filter(Boolean).join("\n");

                whatsappPreparedLink.href = `https://wa.me/902126427550?text=${encodeURIComponent(whatsappMessage)}`;
                formFeedbackText.textContent = `${name} için hazırlanan talep özeti WhatsApp üzerinden doğrudan paylaşılabilir. Dilerseniz ayrıca telefonla da hızlı görüşme sağlayabilirsiniz.`;
                formFeedback.classList.add("is-visible");
                contactForm.reset();
                contactForm.querySelectorAll(".field").forEach((wrapper) => wrapper.classList.remove("is-invalid"));
                contactForm.querySelectorAll(".field-error").forEach((error) => {
                    error.textContent = "";
                });
                contactForm.querySelectorAll("[aria-invalid]").forEach((field) => {
                    field.setAttribute("aria-invalid", "false");
                });
            });
        }

        if (currentYear) {
            currentYear.textContent = new Date().getFullYear();
        }

        renderCategories();
        renderFilters();
        renderFeatured();
        bindFilterEvents();
        activateReveals();
    }

    attachLogoFallbacks();

    if (hasValidSiteData(window.VIPSiteData)) {
        bootWithData(window.VIPSiteData);
        return;
    }

    loadScriptWithFallback(getDataScriptCandidates())
        .then(() => {
            if (hasValidSiteData(window.VIPSiteData)) {
                bootWithData(window.VIPSiteData);
                return;
            }

            console.error("VIPSiteData loaded script but no valid data object was found.");
        })
        .catch((error) => {
            console.error("VIP site data could not be loaded.", error);
        });
})();
