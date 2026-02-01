document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('[data-mobile-menu="trigger"]');
    const menuPanel = document.querySelector('[data-mobile-menu="panel"]');

    const toggleMenu = () => {
        if (!menuButton || !menuPanel) {
            return;
        }
        const isHidden = menuPanel.classList.toggle('hidden');
        menuButton.setAttribute('aria-expanded', String(!isHidden));
        if (!isHidden) {
            const firstLink = menuPanel.querySelector('a, button');
            firstLink?.focus();
        }
    };

    if (menuButton && menuPanel) {
        menuButton.addEventListener('click', () => {
            toggleMenu();
        });

        menuPanel.querySelectorAll('a, button').forEach((element) => {
            element.addEventListener('click', () => {
                if (!menuPanel.classList.contains('hidden')) {
                    toggleMenu();
                }
            });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !menuPanel.classList.contains('hidden')) {
                toggleMenu();
                menuButton.focus();
            }
        });
    }

    const yearHolder = document.getElementById('currentYear');
    if (yearHolder) {
        yearHolder.textContent = String(new Date().getFullYear());
    }

    const heroVideo = document.querySelector('video[data-hero-video]');
    if (heroVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        heroVideo.removeAttribute('autoplay');
        heroVideo.removeAttribute('loop');
        heroVideo.pause();
    }
});
