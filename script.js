/**
 * Konfigurasi data jenjang, kelas (1-3), dan mata pelajaran Portal UAS Darul Ulum 2026.
 * Untuk mengaktifkan link ujian per kelas, ganti nilai `url: '#'` dengan tautan Google Forms yang sesuai.
 */
const CLASS_LIST = ['1', '2', '3'];

const PORTAL_DATA = {
    smp: {
        name: 'SMPS Plus Darul Ulum',
        subtitle: 'SMPS Plus Darul Ulum 2026',
        logo: 'assets/logo-smp.png',
        theme: {
            accentText: 'text-brand',
            hoverText: 'group-hover:text-brand',
            hoverBorder: 'hover:border-brand/40',
            hoverShadow: 'hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5),0_0_20px_-5px_rgba(16,185,129,0.2)]',
            iconHoverBg: 'group-hover:bg-gradient-brand',
            subtitleClass: 'text-brand',
        },
        classes: {
            '1': [
                { name: 'IPS', icon: 'ph-globe-hemisphere-west', url: '#' },
                { name: 'TIK', icon: 'ph-desktop', url: '#' },
                { name: 'IPA', icon: 'ph-flask', url: '#' },
                { name: 'PRAKARYA', icon: 'ph-palette', url: '#' },
                { name: 'B. INGGRIS', icon: 'ph-translate', url: '#' },
                { name: 'MATEMATIKA', icon: 'ph-calculator', url: '#' },
                { name: 'B. INDONESIA', icon: 'ph-book-open-text', url: '#' },
                { name: 'B. DAERAH', icon: 'ph-chats', url: '#' },
                { name: 'PKN', icon: 'ph-scales', url: '#' },
                { name: 'PAI/FIQIH', icon: 'ph-book-bookmark', url: '#' },
                { name: 'AQOID', icon: 'ph-hands-praying', url: '#' },
                { name: 'PJOK', icon: 'ph-basketball', url: '#' },
                { name: 'AKHLAK', icon: 'ph-heart', url: '#' },
            ],
            '2': [
                { name: 'IPS', icon: 'ph-globe-hemisphere-west', url: '#' },
                { name: 'TIK', icon: 'ph-desktop', url: '#' },
                { name: 'IPA', icon: 'ph-flask', url: '#' },
                { name: 'PRAKARYA', icon: 'ph-palette', url: '#' },
                { name: 'B. INGGRIS', icon: 'ph-translate', url: '#' },
                { name: 'MATEMATIKA', icon: 'ph-calculator', url: '#' },
                { name: 'B. INDONESIA', icon: 'ph-book-open-text', url: '#' },
                { name: 'B. DAERAH', icon: 'ph-chats', url: '#' },
                { name: 'PKN', icon: 'ph-scales', url: '#' },
                { name: 'PAI/FIQIH', icon: 'ph-book-bookmark', url: '#' },
                { name: 'AQOID', icon: 'ph-hands-praying', url: '#' },
                { name: 'PJOK', icon: 'ph-basketball', url: '#' },
                { name: 'AKHLAK', icon: 'ph-heart', url: '#' },
            ],
            '3': [
                { name: 'IPS', icon: 'ph-globe-hemisphere-west', url: '#' },
                { name: 'TIK', icon: 'ph-desktop', url: '#' },
                { name: 'IPA', icon: 'ph-flask', url: '#' },
                { name: 'PRAKARYA', icon: 'ph-palette', url: '#' },
                { name: 'B. INGGRIS', icon: 'ph-translate', url: '#' },
                { name: 'MATEMATIKA', icon: 'ph-calculator', url: '#' },
                { name: 'B. INDONESIA', icon: 'ph-book-open-text', url: '#' },
                { name: 'B. DAERAH', icon: 'ph-chats', url: '#' },
                { name: 'PKN', icon: 'ph-scales', url: '#' },
                { name: 'PAI/FIQIH', icon: 'ph-book-bookmark', url: '#' },
                { name: 'AQOID', icon: 'ph-hands-praying', url: '#' },
                { name: 'PJOK', icon: 'ph-basketball', url: '#' },
                { name: 'AKHLAK', icon: 'ph-heart', url: '#' },
            ],
        },
    },
    smk: {
        name: 'SMK Darul Ulum',
        subtitle: 'SMK Darul Ulum 2026',
        logo: 'assets/logo-smk.png',
        theme: {
            accentText: 'text-brand-secondary',
            hoverText: 'group-hover:text-brand-secondary',
            hoverBorder: 'hover:border-brand-secondary/40',
            hoverShadow: 'hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5),0_0_20px_-5px_rgba(59,130,246,0.25)]',
            iconHoverBg: 'group-hover:bg-gradient-smk',
            subtitleClass: 'text-brand-secondary',
        },
        classes: {
            '1': [
                { name: 'FIQIH', icon: 'ph-book-bookmark', url: '#' },
                { name: 'TIK', icon: 'ph-desktop', url: '#' },
                { name: 'DESAIN GRAFIS', icon: 'ph-pen-nib', url: '#' },
                { name: 'PRAKARYA', icon: 'ph-palette', url: '#' },
                { name: 'B. INGGRIS', icon: 'ph-translate', url: '#' },
                { name: 'MATEMATIKA', icon: 'ph-calculator', url: '#' },
                { name: 'B. INDONESIA', icon: 'ph-book-open-text', url: '#' },
                { name: 'PKN', icon: 'ph-scales', url: '#' },
                { name: 'SENI BUDAYA', icon: 'ph-music-notes', url: '#' },
                { name: 'TAUHID', icon: 'ph-hands-praying', url: '#' },
                { name: 'NAHWU', icon: 'ph-scroll', url: '#' },
                { name: 'AKHLAK', icon: 'ph-heart', url: '#' },
                { name: 'KWU', icon: 'ph-briefcase', url: '#' },
                { name: 'HADIST', icon: 'ph-book-open', url: '#' },
                { name: 'PJOK', icon: 'ph-basketball', url: '#' },
                { name: 'B. DAERAH', icon: 'ph-chats', url: '#' },
            ],
            '2': [
                { name: 'FIQIH', icon: 'ph-book-bookmark', url: '#' },
                { name: 'TIK', icon: 'ph-desktop', url: '#' },
                { name: 'DESAIN GRAFIS', icon: 'ph-pen-nib', url: '#' },
                { name: 'PRAKARYA', icon: 'ph-palette', url: '#' },
                { name: 'B. INGGRIS', icon: 'ph-translate', url: '#' },
                { name: 'MATEMATIKA', icon: 'ph-calculator', url: '#' },
                { name: 'B. INDONESIA', icon: 'ph-book-open-text', url: '#' },
                { name: 'PKN', icon: 'ph-scales', url: '#' },
                { name: 'SENI BUDAYA', icon: 'ph-music-notes', url: '#' },
                { name: 'TAUHID', icon: 'ph-hands-praying', url: '#' },
                { name: 'NAHWU', icon: 'ph-scroll', url: '#' },
                { name: 'AKHLAK', icon: 'ph-heart', url: '#' },
                { name: 'KWU', icon: 'ph-briefcase', url: '#' },
                { name: 'HADIST', icon: 'ph-book-open', url: '#' },
                { name: 'PJOK', icon: 'ph-basketball', url: '#' },
                { name: 'B. DAERAH', icon: 'ph-chats', url: '#' },
            ],
            '3': [
                { name: 'FIQIH', icon: 'ph-book-bookmark', url: '#' },
                { name: 'TIK', icon: 'ph-desktop', url: '#' },
                { name: 'DESAIN GRAFIS', icon: 'ph-pen-nib', url: '#' },
                { name: 'PRAKARYA', icon: 'ph-palette', url: '#' },
                { name: 'B. INGGRIS', icon: 'ph-translate', url: '#' },
                { name: 'MATEMATIKA', icon: 'ph-calculator', url: '#' },
                { name: 'B. INDONESIA', icon: 'ph-book-open-text', url: '#' },
                { name: 'PKN', icon: 'ph-scales', url: '#' },
                { name: 'SENI BUDAYA', icon: 'ph-music-notes', url: '#' },
                { name: 'TAUHID', icon: 'ph-hands-praying', url: '#' },
                { name: 'NAHWU', icon: 'ph-scroll', url: '#' },
                { name: 'AKHLAK', icon: 'ph-heart', url: '#' },
                { name: 'KWU', icon: 'ph-briefcase', url: '#' },
                { name: 'HADIST', icon: 'ph-book-open', url: '#' },
                { name: 'PJOK', icon: 'ph-basketball', url: '#' },
                { name: 'B. DAERAH', icon: 'ph-chats', url: '#' },
            ],
        },
    },
};

const DEFAULT_HEADER = {
    title: 'Portal UAS Darul Ulum 2026',
    subtitle: 'SMK & SMPS Plus Darul Ulum 2026',
    description: 'Pilih jenjang pendidikan Anda di bawah ini untuk memulai ujian.',
    subtitleClass: 'text-brand',
};

document.addEventListener('DOMContentLoaded', () => {
    const landingHeader = document.getElementById('landing-header');
    const schoolHeader = document.getElementById('school-header');
    const schoolLogo = document.getElementById('school-logo');
    const schoolName = document.getElementById('school-name');
    const levelSelection = document.getElementById('level-selection');
    if (!levelSelection) return;
    const levelGrid = document.getElementById('level-grid');
    const classSelection = document.getElementById('class-selection');
    const classGrid = document.getElementById('class-grid');
    const subjectsSection = document.getElementById('subjects-section');
    const subjectsGrid = document.getElementById('subjects-grid');
    const toastEl = document.getElementById('toast');
    const toastMessageEl = document.getElementById('toast-message');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeToggleIcon = document.getElementById('theme-toggle-icon');

    const THEME_KEY = 'portal_uas_theme';
    let currentLevelKey = null;
    let currentClassNumber = null;
    let toastTimer = null;

    function applyTheme(theme) {
        const isLight = theme === 'light';
        document.documentElement.classList.toggle('light-mode', isLight);
        if (themeToggleIcon) {
            themeToggleIcon.className = isLight
                ? 'ph-bold ph-moon text-lg'
                : 'ph-bold ph-sun text-lg';
        }
    }

    applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = document.documentElement.classList.contains('light-mode') ? 'dark' : 'light';
            localStorage.setItem(THEME_KEY, nextTheme);
            applyTheme(nextTheme);
        });
    }

    /** Menampilkan notifikasi singkat saat tautan ujian belum tersedia. */
    function showToast(message) {
        toastMessageEl.textContent = message;
        toastEl.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
        toastEl.classList.add('opacity-100', 'translate-y-0');

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
            toastEl.classList.remove('opacity-100', 'translate-y-0');
        }, 3000);
    }

    /** Memicu ulang animasi fade-up berurutan pada kartu di dalam container. */
    function animateCards(container) {
        const cards = container.querySelectorAll('.card');
        cards.forEach((card, index) => {
            card.classList.remove('animate-in');
            void card.offsetWidth;
            card.style.animationDelay = `${index * 0.08}s`;
            card.classList.add('animate-in');
        });
    }

    /** Memasang efek cahaya interaktif mengikuti posisi kursor pada container kartu. */
    function attachGlowEffect(container) {
        container.addEventListener('mousemove', (e) => {
            const cards = container.querySelectorAll('.card');
            for (const card of cards) {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            }
        });
    }

    /** Membangun elemen kartu pilihan kelas (Kelas 1 - 3). */
    function createClassCard(levelKey, classNumber, level) {
        const { theme } = level;

        const card = document.createElement('button');
        card.type = 'button';
        card.className = [
            'card group text-left flex items-center gap-4 sm:flex-col sm:items-start sm:gap-5 p-4 sm:p-6 rounded-2xl',
            'bg-slate-800/40 border border-white/10 backdrop-blur-md opacity-0 translate-y-5',
            'transition-all duration-300 hover:bg-slate-800/70 hover:-translate-y-1',
            'relative overflow-hidden card-glow cursor-pointer',
            theme.hoverBorder,
            theme.hoverShadow,
        ].join(' ');

        const iconBox = document.createElement('div');
        iconBox.className = [
            'w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/5 flex items-center justify-center',
            'font-heading font-bold text-xl sm:text-2xl shrink-0 transition-all duration-300',
            'relative z-10 group-hover:text-white group-hover:scale-110 group-hover:rotate-[5deg]',
            theme.accentText,
            theme.iconHoverBg,
        ].join(' ');
        iconBox.textContent = classNumber;

        const content = document.createElement('div');
        content.className = 'flex-1 min-w-0 relative z-10';

        const title = document.createElement('h3');
        title.className = `font-heading text-slate-50 text-lg sm:text-xl font-bold mb-0.5 sm:mb-1 transition-colors duration-300 ${theme.hoverText}`;
        title.textContent = `Kelas ${classNumber}`;

        const actionLabel = document.createElement('span');
        actionLabel.className = 'text-slate-400 text-xs sm:text-sm inline-flex items-center gap-1.5 font-medium transition-colors duration-300 group-hover:text-slate-50';
        actionLabel.innerHTML = 'Pilih Kelas <i class="ph-bold ph-arrow-right transition-transform duration-300 group-hover:translate-x-1"></i>';

        content.append(title, actionLabel);
        card.append(iconBox, content);

        card.addEventListener('click', () => {
            showSubjects(levelKey, classNumber, true);
        });

        return card;
    }

    /** Membangun elemen kartu mata pelajaran. */
    function createSubjectCard(subject, level, classNumber) {
        const { theme } = level;
        const isPlaceholder = !subject.url || subject.url === '#';

        const card = document.createElement('a');
        card.href = isPlaceholder ? '#belum-tersedia' : subject.url;
        if (!isPlaceholder) {
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
        }

        card.className = [
            'card group w-full sm:w-[calc(50%-0.5rem)] lg:w-[270px] flex items-center gap-3.5 sm:gap-4 p-4 rounded-2xl bg-slate-800/40 border border-white/10',
            'backdrop-blur-md opacity-0 translate-y-5 transition-all duration-300',
            'hover:bg-slate-800/70 hover:-translate-y-1 relative overflow-hidden card-glow',
            theme.hoverBorder,
            theme.hoverShadow,
        ].join(' ');

        const iconBox = document.createElement('div');
        iconBox.className = [
            'w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl shrink-0',
            'transition-all duration-300 relative z-10 group-hover:text-white group-hover:scale-110 group-hover:rotate-[5deg]',
            theme.accentText,
            theme.iconHoverBg,
        ].join(' ');

        const icon = document.createElement('i');
        icon.className = `ph-duotone ${subject.icon}`;
        iconBox.appendChild(icon);

        const content = document.createElement('div');
        content.className = 'flex-1 min-w-0 relative z-10';

        const title = document.createElement('h3');
        title.className = `font-heading text-slate-50 text-base sm:text-lg font-semibold mb-0.5 sm:mb-1 transition-colors duration-300 ${theme.hoverText}`;
        title.textContent = subject.name;

        const actionLabel = document.createElement('span');
        actionLabel.className = 'text-slate-400 text-xs sm:text-sm flex items-center gap-1.5 font-medium transition-colors duration-300 group-hover:text-slate-50';

        if (isPlaceholder) {
            actionLabel.innerHTML = 'Link Segera Hadir <i class="ph-bold ph-clock"></i>';
            card.addEventListener('click', (e) => {
                e.preventDefault();
                showToast(`Link ujian ${subject.name} (${level.name} Kelas ${classNumber}) belum tersedia.`);
            });
        } else {
            actionLabel.innerHTML = 'Mulai Ujian <i class="ph-bold ph-arrow-right transition-transform duration-300 group-hover:translate-x-1"></i>';
        }

        content.append(title, actionLabel);
        card.append(iconBox, content);
        return card;
    }

    /** Memperbarui identitas sekolah. */
    function updateSchoolHeader(level) {
        schoolLogo.src = level.logo;
        schoolLogo.alt = `Logo ${level.name}`;
        schoolName.textContent = level.name;
    }

    /** Menampilkan halaman pilihan jenjang awal. */
    function showLevelSelection(updateHash = true) {
        currentLevelKey = null;
        currentClassNumber = null;
        landingHeader.classList.remove('hidden');
        schoolHeader.classList.add('hidden');
        schoolHeader.classList.remove('flex');
        classSelection.classList.add('hidden');
        classSelection.classList.remove('flex');
        subjectsSection.classList.add('hidden');
        subjectsSection.classList.remove('flex');
        levelSelection.classList.remove('hidden');

        document.title = DEFAULT_HEADER.title;

        if (updateHash && window.location.hash) {
            history.pushState(null, '', window.location.pathname + window.location.search);
        }

        animateCards(levelGrid);
    }

    /** Menampilkan halaman pilihan kelas (1-3) untuk jenjang yang dipilih. */
    function showClassSelection(levelKey, updateHash = true) {
        const level = PORTAL_DATA[levelKey];
        if (!level) {
            showLevelSelection(false);
            return;
        }

        currentLevelKey = levelKey;
        currentClassNumber = null;
        landingHeader.classList.add('hidden');
        schoolHeader.classList.remove('hidden');
        schoolHeader.classList.add('flex');
        levelSelection.classList.add('hidden');
        subjectsSection.classList.add('hidden');
        subjectsSection.classList.remove('flex');
        classSelection.classList.remove('hidden');
        classSelection.classList.add('flex');

        document.title = `Portal UAS ${level.subtitle}`;
        updateSchoolHeader(level);

        classGrid.replaceChildren(
            ...CLASS_LIST.map((classNumber) => createClassCard(levelKey, classNumber, level))
        );

        if (updateHash && window.location.hash !== `#${levelKey}`) {
            history.pushState(null, '', `#${levelKey}`);
        }

        animateCards(classGrid);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /** Mengecek apakah mata pelajaran sedang berada dalam rentang jadwal ujian. */
    function isSubjectScheduledNow(subject) {
        const now = new Date();
        if (subject.mulai) {
            const start = new Date(subject.mulai);
            if (!Number.isNaN(start.getTime()) && now < start) return false;
        }
        if (subject.selesai) {
            const end = new Date(subject.selesai);
            if (!Number.isNaN(end.getTime()) && now > end) return false;
        }
        return true;
    }

    /** Menampilkan daftar mata pelajaran sesuai jenjang dan kelas yang dipilih. */
    function showSubjects(levelKey, classNumber, updateHash = true) {
        const level = PORTAL_DATA[levelKey];
        const subjects = level && level.classes[classNumber];
        if (!level || !subjects) {
            showLevelSelection(false);
            return;
        }

        currentLevelKey = levelKey;
        currentClassNumber = classNumber;
        landingHeader.classList.add('hidden');
        schoolHeader.classList.remove('hidden');
        schoolHeader.classList.add('flex');
        levelSelection.classList.add('hidden');
        classSelection.classList.add('hidden');
        classSelection.classList.remove('flex');
        subjectsSection.classList.remove('hidden');
        subjectsSection.classList.add('flex');

        document.title = `Portal UAS ${level.subtitle} - Kelas ${classNumber}`;
        updateSchoolHeader(level);

        const activeSubjects = subjects.filter(isSubjectScheduledNow);
        const sortedSubjects = [...activeSubjects].sort((a, b) => a.name.localeCompare(b.name, 'id'));

        if (sortedSubjects.length === 0) {
            const emptyBox = document.createElement('div');
            emptyBox.className = 'col-span-full text-center py-10 px-4 rounded-2xl bg-slate-800/40 border border-white/10 text-slate-400 text-sm';
            emptyBox.textContent = 'Belum ada jadwal ujian yang sedang berlangsung untuk kelas ini.';
            subjectsGrid.replaceChildren(emptyBox);
        } else {
            subjectsGrid.replaceChildren(
                ...sortedSubjects.map((subject) => createSubjectCard(subject, level, classNumber))
            );
        }

        const targetHash = `#${levelKey}-${classNumber}`;
        if (updateHash && window.location.hash !== targetHash) {
            history.pushState(null, '', targetHash);
        }

        animateCards(subjectsGrid);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /** Menentukan tampilan awal atau saat tombol Back/Forward browser ditekan. */
    function syncViewFromHash() {
        const rawHash = window.location.hash.replace('#', '').toLowerCase();
        const [levelKey, classNumber] = rawHash.split('-');

        if (PORTAL_DATA[levelKey] && classNumber && PORTAL_DATA[levelKey].classes[classNumber]) {
            showSubjects(levelKey, classNumber, false);
        } else if (PORTAL_DATA[levelKey]) {
            showClassSelection(levelKey, false);
        } else {
            showLevelSelection(false);
        }
    }

    levelGrid.querySelectorAll('[data-level]').forEach((button) => {
        button.addEventListener('click', () => {
            showClassSelection(button.dataset.level, true);
        });
    });

    window.addEventListener('hashchange', syncViewFromHash);

    attachGlowEffect(levelGrid);
    attachGlowEffect(classGrid);
    attachGlowEffect(subjectsGrid);
    syncViewFromHash();

    // Sinkronkan link terbaru dari Google Sheets jika PORTAL_API_URL sudah diatur
    if (typeof PORTAL_API_URL === 'string' && PORTAL_API_URL.trim()) {
        fetch(PORTAL_API_URL)
            .then((res) => res.json())
            .then((json) => {
                if (!json.ok || !Array.isArray(json.data)) return;
                const grouped = {};
                for (const row of json.data) {
                    if (!PORTAL_DATA[row.jenjang]?.classes[row.kelas]) continue;
                    const key = `${row.jenjang}|${row.kelas}`;
                    if (!grouped[key]) grouped[key] = [];
                    grouped[key].push({
                        name: row.mapel,
                        icon: row.ikon || 'ph-book-open-text',
                        url: row.url || '#',
                        mulai: row.mulai || '',
                        selesai: row.selesai || '',
                    });
                }
                for (const [key, subjects] of Object.entries(grouped)) {
                    const [jenjang, kelas] = key.split('|');
                    PORTAL_DATA[jenjang].classes[kelas] = subjects;
                }
                if (currentLevelKey && currentClassNumber) {
                    showSubjects(currentLevelKey, currentClassNumber, false);
                }
            })
            .catch(() => {
                // Tetap gunakan data bawaan jika gagal terhubung ke Spreadsheet
            });
    }
});
