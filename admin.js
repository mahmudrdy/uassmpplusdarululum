document.addEventListener('DOMContentLoaded', () => {
    const loginView = document.getElementById('login-view');
    const editorView = document.getElementById('editor-view');
    const loginForm = document.getElementById('login-form');
    const pinInput = document.getElementById('pin-input');
    const togglePinBtn = document.getElementById('toggle-pin-btn');
    const togglePinIcon = document.getElementById('toggle-pin-icon');
    const loginError = document.getElementById('login-error');
    const loginSubmitBtn = document.getElementById('login-submit-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const apiWarning = document.getElementById('api-warning');
    const subjectsList = document.getElementById('admin-subjects-list');
    const reloadBtn = document.getElementById('reload-btn');
    const saveBtn = document.getElementById('save-btn');
    const statTotal = document.getElementById('stat-total');
    const statActive = document.getElementById('stat-active');
    const statEmpty = document.getElementById('stat-empty');
    const activeSchoolLabel = document.getElementById('active-school-label');
    const activeClassLabel = document.getElementById('active-class-label');

    // Sidebar mobile drawer
    const sidebar = document.getElementById('sidebar');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const openSidebarBtn = document.getElementById('open-sidebar-btn');
    const closeSidebarBtn = document.getElementById('close-sidebar-btn');

    // Modal Tambah / Edit Mapel
    const subjectModal = document.getElementById('subject-modal');
    const subjectModalTitle = document.getElementById('subject-modal-title');
    const openAddModalBtn = document.getElementById('open-add-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const cancelModalBtn = document.getElementById('cancel-modal-btn');
    const subjectForm = document.getElementById('subject-form');
    const subjectNameInput = document.getElementById('subject-name-input');
    const subjectIconInput = document.getElementById('subject-icon-input');
    const subjectUrlInput = document.getElementById('subject-url-input');
    const subjectDateInput = document.getElementById('subject-date-input');
    const subjectStartTimeInput = document.getElementById('subject-start-time-input');
    const subjectEndTimeInput = document.getElementById('subject-end-time-input');
    const presetTodayBtn = document.getElementById('preset-today-btn');
    const clearScheduleBtn = document.getElementById('clear-schedule-btn');
    const subjectApplyAllCheckbox = document.getElementById('subject-apply-all-classes');
    const subjectSubmitBtn = document.getElementById('subject-submit-btn');

    const toastEl = document.getElementById('toast');
    const toastMessageEl = document.getElementById('toast-message');
    const savePopupModal = document.getElementById('save-popup-modal');
    const savePopupIcon = document.getElementById('save-popup-icon');
    const savePopupTitle = document.getElementById('save-popup-title');
    const savePopupDesc = document.getElementById('save-popup-desc');
    const savePopupCloseBtn = document.getElementById('save-popup-close-btn');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeToggleIcon = document.getElementById('theme-toggle-icon');

    const SESSION_PIN_KEY = 'portal_uas_admin_pin';
    const THEME_KEY = 'portal_uas_theme';
    let activeLevel = 'smp';
    let activeClass = '1';
    let editingIndex = null;
    const dirtyClasses = new Set();
    let toastTimer = null;

    function applyTheme(theme) {
        const isLight = theme === 'light';
        document.documentElement.classList.toggle('light-mode', isLight);
        if (themeToggleIcon) {
            themeToggleIcon.className = isLight
                ? 'ph-bold ph-moon text-base sm:text-lg'
                : 'ph-bold ph-sun text-base sm:text-lg';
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

    function showToast(message) {
        toastMessageEl.textContent = message;
        toastEl.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
        toastEl.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
            toastEl.classList.remove('opacity-100', 'translate-y-0');
        }, 3200);
    }

    function hasApiUrl() {
        return typeof PORTAL_API_URL === 'string' && PORTAL_API_URL.trim().length > 0;
    }

    function toggleSidebar(open) {
        if (open) {
            sidebar.classList.remove('-translate-x-full');
            sidebarBackdrop.classList.remove('hidden');
        } else {
            sidebar.classList.add('-translate-x-full');
            sidebarBackdrop.classList.add('hidden');
        }
    }

    function openSubjectModal(index = null) {
        editingIndex = index;
        if (index !== null) {
            const subject = PORTAL_DATA[activeLevel]?.classes[activeClass]?.[index];
            if (!subject) return;
            subjectModalTitle.textContent = 'Edit Mata Pelajaran';
            subjectSubmitBtn.textContent = 'Simpan';
            subjectNameInput.value = subject.name;
            subjectIconInput.value = subject.icon || 'ph-book-open-text';
            subjectUrlInput.value = subject.url && subject.url !== '#' ? subject.url : '';
            const parseSchedule = (val) => {
                if (!val) return { date: '', time: '' };
                if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(val)) {
                    const [d, t] = val.split('T');
                    return { date: d, time: t.slice(0, 5) };
                }
                const parsed = new Date(val);
                if (Number.isNaN(parsed.getTime())) return { date: '', time: '' };
                const yyyy = parsed.getFullYear();
                const mm = String(parsed.getMonth() + 1).padStart(2, '0');
                const dd = String(parsed.getDate()).padStart(2, '0');
                const hh = String(parsed.getHours()).padStart(2, '0');
                const min = String(parsed.getMinutes()).padStart(2, '0');
                return { date: `${yyyy}-${mm}-${dd}`, time: `${hh}:${min}` };
            };
            const startParsed = parseSchedule(subject.mulai);
            const endParsed = parseSchedule(subject.selesai);
            subjectDateInput.value = startParsed.date || endParsed.date || '';
            subjectStartTimeInput.value = startParsed.time;
            subjectEndTimeInput.value = endParsed.time;
            if (subjectApplyAllCheckbox) subjectApplyAllCheckbox.checked = false;
        } else {
            subjectModalTitle.textContent = 'Tambah Mata Pelajaran';
            subjectSubmitBtn.textContent = 'Tambahkan';
            subjectForm.reset();
            if (subjectApplyAllCheckbox) subjectApplyAllCheckbox.checked = false;
        }
        subjectModal.classList.remove('hidden');
        subjectModal.classList.add('flex');
        subjectNameInput.focus();
    }

    function closeSubjectModal() {
        editingIndex = null;
        subjectModal.classList.add('hidden');
        subjectModal.classList.remove('flex');
        subjectForm.reset();
    }

    function updateTabStyles() {
        document.querySelectorAll('.level-tab').forEach((btn) => {
            const isActive = btn.dataset.level === activeLevel;
            btn.className = isActive
                ? 'level-tab w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-brand/15 text-brand border border-brand/25 transition-all cursor-pointer'
                : 'level-tab w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent transition-all cursor-pointer';
        });

        document.querySelectorAll('.class-tab').forEach((btn) => {
            const isActive = btn.dataset.class === activeClass;
            btn.className = isActive
                ? 'class-tab w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-brand-secondary/15 text-brand-secondary border border-brand-secondary/25 transition-all cursor-pointer'
                : 'class-tab w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent transition-all cursor-pointer';
        });
    }

    function updateStats() {
        const subjects = PORTAL_DATA[activeLevel]?.classes[activeClass] || [];
        const total = subjects.length;
        let active = 0;
        for (const subject of subjects) {
            if (subject.url && subject.url !== '#') active++;
        }
        statTotal.textContent = String(total);
        statActive.textContent = String(active);
        statEmpty.textContent = String(total - active);
    }

    function renderSubjectsEditor() {
        updateTabStyles();
        const level = PORTAL_DATA[activeLevel];
        const subjects = level?.classes[activeClass] || [];
        subjects.sort((a, b) => a.name.localeCompare(b.name, 'id'));
        activeSchoolLabel.textContent = level?.name || '';
        activeClassLabel.textContent = `Kelas ${activeClass}`;

        const rows = subjects.map((subject, index) => {
            const isFilled = subject.url && subject.url !== '#';

            const tr = document.createElement('tr');
            tr.className = 'hover:bg-white/[0.02] transition-colors';

            // No
            const tdNo = document.createElement('td');
            tdNo.className = 'py-3 px-2.5 sm:px-4 text-xs text-slate-400';
            tdNo.textContent = String(index + 1);

            // Mapel
            const tdName = document.createElement('td');
            tdName.className = 'py-3 px-2.5 sm:px-4';
            const nameWrap = document.createElement('div');
            nameWrap.className = 'flex items-center gap-2.5';
            const iconBox = document.createElement('div');
            iconBox.className = 'w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-base text-brand shrink-0';
            iconBox.innerHTML = `<i class="ph-duotone ${subject.icon}"></i>`;
            const nameText = document.createElement('span');
            nameText.className = 'font-heading font-semibold text-slate-100 text-xs sm:text-sm block';
            nameText.textContent = subject.name;

            const nameInfo = document.createElement('div');
            nameInfo.appendChild(nameText);
            if (subject.mulai || subject.selesai) {
                const schedText = document.createElement('span');
                schedText.className = 'text-[10px] sm:text-[11px] text-slate-400 block';
                const formatShort = (val) => val ? val.replace('T', ' ').slice(5, 16) : '...';
                schedText.textContent = `Jadwal: ${formatShort(subject.mulai)} - ${formatShort(subject.selesai)}`;
                nameInfo.appendChild(schedText);
            }

            nameWrap.append(iconBox, nameInfo);
            tdName.appendChild(nameWrap);

            // Status
            const tdStatus = document.createElement('td');
            tdStatus.className = 'py-3 px-2.5 sm:px-4';
            const statusBadge = document.createElement('span');
            statusBadge.className = `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${isFilled ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`;
            statusBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full ${isFilled ? 'bg-emerald-400' : 'bg-amber-400'}"></span>${isFilled ? 'Aktif' : 'Kosong'}`;
            tdStatus.appendChild(statusBadge);

            // Action
            const tdAction = document.createElement('td');
            tdAction.className = 'py-3 px-2.5 sm:px-4 text-center';
            const actionWrap = document.createElement('div');
            actionWrap.className = 'inline-flex items-center justify-center gap-1.5';

            const editBtn = document.createElement('button');
            editBtn.type = 'button';
            editBtn.title = `Edit ${subject.name}`;
            editBtn.className = 'inline-flex items-center justify-center p-2 rounded-lg bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary hover:bg-brand-secondary/20 transition-colors cursor-pointer';
            editBtn.innerHTML = '<i class="ph-bold ph-pencil-simple text-sm"></i>';
            editBtn.addEventListener('click', () => openSubjectModal(index));

            const testLink = document.createElement('a');
            testLink.href = isFilled ? subject.url : '#';
            testLink.target = '_blank';
            testLink.rel = 'noopener noreferrer';
            testLink.title = 'Buka link';
            testLink.className = `inline-flex items-center justify-center p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors ${isFilled ? '' : 'opacity-35 pointer-events-none'}`;
            testLink.innerHTML = '<i class="ph-bold ph-arrow-square-out text-sm"></i>';

            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.title = `Hapus ${subject.name}`;
            deleteBtn.className = 'inline-flex items-center justify-center p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition-colors cursor-pointer';
            deleteBtn.innerHTML = '<i class="ph-bold ph-trash text-sm"></i>';
            deleteBtn.addEventListener('click', () => deleteSubject(index));

            actionWrap.append(editBtn, testLink, deleteBtn);
            tdAction.appendChild(actionWrap);

            tr.append(tdNo, tdName, tdStatus, tdAction);
            return tr;
        });

        subjectsList.replaceChildren(...rows);
        updateStats();
    }

    async function loadFromSpreadsheet(silent = false) {
        if (!hasApiUrl()) {
            apiWarning.classList.remove('hidden');
            renderSubjectsEditor();
            return;
        }

        apiWarning.classList.add('hidden');
        try {
            const res = await fetch(PORTAL_API_URL);
            const json = await res.json();
            if (!json.ok || !Array.isArray(json.data)) {
                throw new Error(json.error || 'Format respons tidak valid.');
            }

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

            renderSubjectsEditor();
            if (!silent) showToast('Data berhasil dimuat dari Spreadsheet.');
        } catch (err) {
            renderSubjectsEditor();
            if (!silent) showToast(`Gagal memuat data: ${err.message}`);
        }
    }

    function showSavePopup(state, title, desc) {
        savePopupModal.classList.remove('hidden');
        savePopupModal.classList.add('flex');
        savePopupTitle.textContent = title;
        savePopupDesc.textContent = desc;

        if (state === 'loading') {
            savePopupIcon.innerHTML = '<i class="ph-bold ph-spinner animate-spin text-brand text-4xl"></i>';
            savePopupCloseBtn.classList.add('hidden');
        } else if (state === 'success') {
            savePopupIcon.innerHTML = '<i class="ph-fill ph-check-circle text-emerald-400 text-5xl"></i>';
            savePopupCloseBtn.classList.remove('hidden');
        } else {
            savePopupIcon.innerHTML = '<i class="ph-fill ph-x-circle text-rose-400 text-5xl"></i>';
            savePopupCloseBtn.classList.remove('hidden');
        }
    }

    function closeSavePopup() {
        savePopupModal.classList.add('hidden');
        savePopupModal.classList.remove('flex');
    }

    async function saveToSpreadsheet() {
        if (!hasApiUrl()) {
            showToast('Isi PORTAL_API_URL di config.js terlebih dahulu.');
            return;
        }

        const pin = sessionStorage.getItem(SESSION_PIN_KEY) || '';
        const classesToSave = new Set([activeClass, ...dirtyClasses]);
        const items = [];

        for (const cls of classesToSave) {
            const classSubjects = PORTAL_DATA[activeLevel]?.classes[cls] || [];
            for (const subject of classSubjects) {
                items.push({
                    jenjang: activeLevel,
                    kelas: cls,
                    mapel: subject.name,
                    oldMapel: subject.oldMapel || subject.name,
                    ikon: subject.icon,
                    url: subject.url || '#',
                    mulai: subject.mulai || '',
                    selesai: subject.selesai || '',
                });
            }
        }

        saveBtn.disabled = true;
        saveBtn.classList.add('opacity-60');
        showSavePopup('loading', 'Menyimpan Perubahan...', 'Sedang mengirim data ke Google Sheets, mohon tunggu.');

        try {
            const res = await fetch(PORTAL_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ pin, items }),
                redirect: 'follow',
            });
            const json = await res.json();
            if (!json.ok) {
                throw new Error(json.error || 'Gagal menyimpan.');
            }
            for (const cls of classesToSave) {
                (PORTAL_DATA[activeLevel]?.classes[cls] || []).forEach((s) => delete s.oldMapel);
            }
            dirtyClasses.clear();
            showSavePopup('success', 'Berhasil Disimpan!', `${json.updated} mata pelajaran berhasil disimpan ke Google Sheets.`);
        } catch (err) {
            if (err instanceof TypeError) {
                try {
                    await fetch(PORTAL_API_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({ pin, items }),
                    });
                    showSavePopup('success', 'Berhasil Disimpan!', 'Perubahan telah dikirim ke Google Sheets.');
                    setTimeout(() => loadFromSpreadsheet(true), 1200);
                    return;
                } catch (fallbackErr) {
                    showSavePopup('error', 'Gagal Menyimpan', fallbackErr.message);
                    return;
                }
            }
            showSavePopup('error', 'Gagal Menyimpan', err.message);
        } finally {
            saveBtn.disabled = false;
            saveBtn.classList.remove('opacity-60');
        }
    }

    async function deleteSubject(index) {
        const list = PORTAL_DATA[activeLevel]?.classes[activeClass];
        const subject = list?.[index];
        if (!subject) return;

        if (!confirm(`Hapus mata pelajaran ${subject.name} dari kelas ${activeClass}?`)) {
            return;
        }

        list.splice(index, 1);
        renderSubjectsEditor();

        if (!hasApiUrl()) {
            showToast(`${subject.name} dihapus dari pratinjau lokal.`);
            return;
        }

        const pin = sessionStorage.getItem(SESSION_PIN_KEY) || '';
        try {
            const res = await fetch(PORTAL_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    pin,
                    action: 'delete',
                    jenjang: activeLevel,
                    kelas: activeClass,
                    mapel: subject.name,
                }),
                redirect: 'follow',
            });
            const json = await res.json();
            if (!json.ok) throw new Error(json.error || 'Gagal menghapus.');
            showToast(`${subject.name} berhasil dihapus.`);
        } catch (err) {
            if (err instanceof TypeError) {
                await fetch(PORTAL_API_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        pin,
                        action: 'delete',
                        jenjang: activeLevel,
                        kelas: activeClass,
                        mapel: subject.name,
                    }),
                });
                showToast(`${subject.name} dihapus dari Spreadsheet.`);
            } else {
                showToast(`Gagal menghapus: ${err.message}`);
            }
        }
    }

    function openEditor() {
        loginView.classList.add('hidden');
        editorView.classList.remove('hidden');
        editorView.classList.add('flex');
        loadFromSpreadsheet(true);
    }

    if (togglePinBtn) {
        togglePinBtn.addEventListener('click', () => {
            const isHidden = pinInput.type === 'password';
            pinInput.type = isHidden ? 'text' : 'password';
            togglePinIcon.className = isHidden ? 'ph-bold ph-eye-slash text-base' : 'ph-bold ph-eye text-base';
        });
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pin = pinInput.value.trim();
        if (!pin) return;

        loginError.classList.add('hidden');
        loginSubmitBtn.disabled = true;
        loginSubmitBtn.classList.add('opacity-60');

        try {
            if (hasApiUrl()) {
                const res = await fetch(PORTAL_API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({ pin, action: 'verify' }),
                    redirect: 'follow',
                });
                const json = await res.json();
                if (!json.ok) {
                    throw new Error(json.error || 'PIN admin salah.');
                }
            } else if (pin !== '2026') {
                throw new Error('PIN admin salah.');
            }

            sessionStorage.setItem(SESSION_PIN_KEY, pin);
            pinInput.value = '';
            openEditor();
        } catch (err) {
            loginError.textContent = err instanceof TypeError ? 'Gagal terhubung ke server.' : err.message;
            loginError.classList.remove('hidden');
        } finally {
            loginSubmitBtn.disabled = false;
            loginSubmitBtn.classList.remove('opacity-60');
        }
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem(SESSION_PIN_KEY);
        editorView.classList.add('hidden');
        editorView.classList.remove('flex');
        loginView.classList.remove('hidden');
    });

    document.querySelectorAll('.level-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
            activeLevel = btn.dataset.level;
            renderSubjectsEditor();
            toggleSidebar(false);
        });
    });

    document.querySelectorAll('.class-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
            activeClass = btn.dataset.class;
            renderSubjectsEditor();
            toggleSidebar(false);
        });
    });

    openSidebarBtn.addEventListener('click', () => toggleSidebar(true));
    closeSidebarBtn.addEventListener('click', () => toggleSidebar(false));
    sidebarBackdrop.addEventListener('click', () => toggleSidebar(false));

    openAddModalBtn.addEventListener('click', () => openSubjectModal(null));
    closeModalBtn.addEventListener('click', closeSubjectModal);
    cancelModalBtn.addEventListener('click', closeSubjectModal);
    subjectModal.addEventListener('click', (e) => {
        if (e.target === subjectModal) closeSubjectModal();
    });
    savePopupCloseBtn.addEventListener('click', closeSavePopup);
    savePopupModal.addEventListener('click', (e) => {
        if (e.target === savePopupModal && !savePopupCloseBtn.classList.contains('hidden')) {
            closeSavePopup();
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSubjectModal();
            toggleSidebar(false);
            if (!savePopupCloseBtn.classList.contains('hidden')) closeSavePopup();
        }
    });

    if (presetTodayBtn) {
        presetTodayBtn.addEventListener('click', () => {
            const now = new Date();
            const yyyy = now.getFullYear();
            const mm = String(now.getMonth() + 1).padStart(2, '0');
            const dd = String(now.getDate()).padStart(2, '0');
            subjectDateInput.value = `${yyyy}-${mm}-${dd}`;
        });
    }

    document.querySelectorAll('.preset-time-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            subjectStartTimeInput.value = btn.dataset.start;
            subjectEndTimeInput.value = btn.dataset.end;
        });
    });

    if (clearScheduleBtn) {
        clearScheduleBtn.addEventListener('click', () => {
            subjectDateInput.value = '';
            subjectStartTimeInput.value = '';
            subjectEndTimeInput.value = '';
        });
    }

    subjectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = subjectNameInput.value.trim().toUpperCase();
        const icon = subjectIconInput.value;
        const url = subjectUrlInput.value.trim() || '#';
        const dateVal = subjectDateInput.value;
        const startTimeVal = subjectStartTimeInput.value;
        const endTimeVal = subjectEndTimeInput.value;
        const mulai = dateVal ? `${dateVal}T${startTimeVal || '00:00'}` : '';
        const selesai = dateVal ? `${dateVal}T${endTimeVal || '23:59'}` : '';
        if (!name) return;

        if (mulai && selesai && selesai < mulai) {
            showToast('Waktu selesai ujian tidak boleh lebih awal dari waktu mulai.');
            return;
        }

        const list = PORTAL_DATA[activeLevel]?.classes[activeClass];
        if (!list) return;

        const duplicate = list.some((s, idx) => s.name.toUpperCase() === name && idx !== editingIndex);
        if (duplicate) {
            showToast(`Mata pelajaran ${name} sudah ada di kelas ini.`);
            return;
        }

        if (editingIndex !== null && list[editingIndex]) {
            const existing = list[editingIndex];
            if (existing.name.toUpperCase() !== name && !existing.oldMapel) {
                existing.oldMapel = existing.name;
            }
            existing.name = name;
            existing.icon = icon;
            existing.url = url;
            existing.mulai = mulai;
            existing.selesai = selesai;

            if (subjectApplyAllCheckbox?.checked) {
                for (const cls of ['1', '2', '3']) {
                    if (cls === activeClass) continue;
                    const otherList = PORTAL_DATA[activeLevel]?.classes[cls] || [];
                    const match = otherList.find((s) => s.name.toUpperCase() === name);
                    if (match) {
                        match.mulai = mulai;
                        match.selesai = selesai;
                        dirtyClasses.add(cls);
                    }
                }
            }

            closeSubjectModal();
            renderSubjectsEditor();
            showToast(
                subjectApplyAllCheckbox?.checked
                    ? `Jadwal ${name} diterapkan ke semua kelas. Klik Simpan Perubahan.`
                    : `${name} diperbarui. Klik Simpan Perubahan untuk menyimpan ke Spreadsheet.`
            );
        } else {
            list.push({ name, icon, url, mulai, selesai });
            if (subjectApplyAllCheckbox?.checked) {
                for (const cls of ['1', '2', '3']) {
                    if (cls === activeClass) continue;
                    const otherList = PORTAL_DATA[activeLevel]?.classes[cls] || [];
                    const match = otherList.find((s) => s.name.toUpperCase() === name);
                    if (match) {
                        match.mulai = mulai;
                        match.selesai = selesai;
                        dirtyClasses.add(cls);
                    }
                }
            }
            closeSubjectModal();
            renderSubjectsEditor();
            showToast(`${name} ditambahkan. Klik Simpan Perubahan untuk menyimpan ke Spreadsheet.`);
        }
    });

    reloadBtn.addEventListener('click', () => loadFromSpreadsheet(false));
    saveBtn.addEventListener('click', saveToSpreadsheet);

    if (sessionStorage.getItem(SESSION_PIN_KEY)) {
        openEditor();
    }
});
