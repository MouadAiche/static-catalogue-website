/* ===================== */
/* SPLIT SCREEN BEHAVIOR */
/* ===================== */
const panels = document.querySelectorAll('.panel');
const header = document.querySelector('.main-header');

panels.forEach(panel => {
    panel.addEventListener('click', () => {

        // If already active → reset
        if (panel.classList.contains('active')) {
            panels.forEach(p => {
                p.classList.remove('active', 'shrink');
            });
            header.classList.remove('visible');
            return;
        }

        // Activate clicked
        panels.forEach(p => {
            p.classList.remove('active', 'shrink');
        });

        panel.classList.add('active');

        panels.forEach(p => {
            if (p !== panel) {
                p.classList.add('shrink');
            }
        });

        // Show header
        header.classList.add('visible');
    });
});


/* ===================== */
/* DARK MODE TOGGLE */
/* ===================== */
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});


/* ===================== */
/* LANGUAGE SWITCHER */
/* ===================== */
const langButtons = document.querySelectorAll('.lang');

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {

        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedLang = btn.dataset.lang;

        // Example: change brand text
        if (selectedLang === "fr") {
            document.querySelector('.brand').textContent = "WIKI MAROC";
        } else {
            document.querySelector('.brand').textContent = "WIKI MOROCCO";
        }
    });
});

