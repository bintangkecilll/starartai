/* ========================================
   STAR ART AI - Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initNavbar();
    initScrollEffects();
    initFAQ();
    initTOC();
    initFloatingButtons();
    initLazyLoading();
    initLightbox();
    initNewsletterForm();
    initShareButtons();
});

// ===== Navbar =====
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');
    const navLinks = document.querySelectorAll('.navbar-nav a');

    // Scroll effect
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navbarToggle) {
        navbarToggle.addEventListener('click', function () {
            this.classList.toggle('active');
            navbarMenu.classList.toggle('active');
            document.body.style.overflow = navbarMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close menu on link click
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (navbarToggle) {
                navbarToggle.classList.remove('active');
                navbarMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
        if (navbarMenu && navbarMenu.classList.contains('active')) {
            if (!navbarMenu.contains(e.target) && !navbarToggle.contains(e.target)) {
                navbarToggle.classList.remove('active');
                navbarMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
}

// ===== Scroll Effects =====
function initScrollEffects() {
    // Fade in animation on scroll
    const fadeElements = document.querySelectorAll('.fade-in');

    if (fadeElements.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        fadeElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 80;
                    const targetPosition = target.offsetTop - navbarHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ===== FAQ Accordion =====
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', function () {
                // Close other items
                faqItems.forEach(function (otherItem) {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });
}

// ===== Table of Contents =====
function initTOC() {
    const tocContainer = document.querySelector('.toc-container');
    const tocHeader = document.querySelector('.toc-header');
    const tocContent = document.querySelector('.toc-content');
    const tocList = document.querySelector('.toc-list');
    const blogArticle = document.querySelector('.blog-article');

    if (tocContainer && tocHeader) {
        // Toggle TOC
        tocHeader.addEventListener('click', function () {
            tocContainer.classList.toggle('collapsed');
        });
    }

    // Auto-generate TOC
    if (tocList && blogArticle) {
        const headings = blogArticle.querySelectorAll('h2, h3');
        let tocHTML = '';

        headings.forEach(function (heading, index) {
            const id = 'heading-' + index;
            heading.id = id;

            const isH3 = heading.tagName === 'H3';
            tocHTML += '<li class="' + (isH3 ? 'toc-h3' : 'toc-h2') + '">';
            tocHTML += '<a href="#' + id + '">' + heading.textContent + '</a>';
            tocHTML += '</li>';
        });

        tocList.innerHTML = tocHTML;
    }
}

// ===== Floating Buttons =====
function initFloatingButtons() {
    const btnTop = document.querySelector('.btn-top');

    if (btnTop) {
        // Show/hide back to top button
        window.addEventListener('scroll', function () {
            if (window.scrollY > 500) {
                btnTop.classList.add('visible');
            } else {
                btnTop.classList.remove('visible');
            }
        });

        // Scroll to top
        btnTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== Lazy Loading =====
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    lazyImages.forEach(function (img) {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', function () {
                this.classList.add('loaded');
            });
        }
    });
}

// ===== Lightbox =====
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryItems.length > 0) {
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = '<div class="lightbox-content"><img src="" alt=""></div><button class="lightbox-close">&times;</button>';
        document.body.appendChild(lightbox);

        const lightboxImg = lightbox.querySelector('img');
        const lightboxClose = lightbox.querySelector('.lightbox-close');

        // Open lightbox
        galleryItems.forEach(function (item) {
            item.addEventListener('click', function () {
                const img = this.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        // Close lightbox
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// ===== Newsletter Form =====
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');

            if (emailInput && emailInput.value) {
                // Simulate success
                alert('Terima kasih! Email Anda telah terdaftar.');
                emailInput.value = '';
            }
        });
    }
}

// ===== Share Buttons =====
function initShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');

    shareButtons.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();

            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);
            let shareUrl = '';

            if (this.classList.contains('share-wa')) {
                shareUrl = 'https://wa.me/?text=' + title + '%20' + url;
            } else if (this.classList.contains('share-fb')) {
                shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
            } else if (this.classList.contains('share-tw')) {
                shareUrl = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title;
            } else if (this.classList.contains('share-li')) {
                shareUrl = 'https://www.linkedin.com/shareArticle?mini=true&url=' + url + '&title=' + title;
            }

            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });

    // WhatsApp floating button
    const waBtn = document.querySelector('.btn-wa');
    if (waBtn) {
        waBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const waNumber = '6281234567890'; // Replace with actual number
            const waMessage = 'Halo, saya tertarik dengan Star Art AI!';
            window.open('https://wa.me/' + waNumber + '?text=' + encodeURIComponent(waMessage), '_blank');
        });
    }
}

// ===== Contact Form =====
function initContactForm() {
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Terima kasih! Pesan Anda telah terkirim.');
            this.reset();
        });
    }
}

// ===== Blog Search =====
function initBlogSearch() {
    const searchInput = document.querySelector('.blog-search input');
    const blogCards = document.querySelectorAll('.blog-card');

    if (searchInput && blogCards.length > 0) {
        searchInput.addEventListener('input', function () {
            const searchTerm = this.value.toLowerCase();

            blogCards.forEach(function (card) {
                const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                const excerpt = card.querySelector('.blog-excerpt')?.textContent.toLowerCase() || '';

                if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Initialize contact form and blog search if they exist
document.addEventListener('DOMContentLoaded', function () {
    initContactForm();
    initBlogSearch();
});
