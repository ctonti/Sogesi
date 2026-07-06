/* ============================================================
   SOGESI — App Router & Shell
   Login, Sidebar, Header, Navigazione tra pagine
   ============================================================ */

/* ---------- GLOBAL PAGE REGISTRY ---------- */
window.APP_PAGES = window.APP_PAGES || {};
window.APP_CURRENT_PAGE = 'dashboard';

/* ---------- NAV ITEMS CONFIGURATION ---------- */
const NAV_ITEMS = [
    { section: 'Principale' },
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'aziende', label: 'Aziende', icon: 'building' },
    { section: 'Gestione Formazione' },
    { id: 'piani', label: 'Piani Formativi', icon: 'folder' },
    { id: 'corsi', label: 'Catalogo Corsi', icon: 'graduationCap' },
    { id: 'rendicontazione', label: 'Rendicontazione', icon: 'clipboard' },
    { section: 'Controllo Paghe' },
    { id: 'confronto-lul', label: 'Confronto LUL', icon: 'split', isNew: true },
    { id: 'upload-paghe', label: 'Upload Paghe', icon: 'fileUp', isNew: true },
    { section: 'Analisi' },
    { id: 'reportistica', label: 'Reportistica', icon: 'pieChart' },
];

/* ---------- LOGIN SCREEN ---------- */
function renderLogin() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="login-page">
            <div class="login-orb login-orb-1"></div>
            <div class="login-orb login-orb-2"></div>
            <div class="login-orb login-orb-3"></div>
            <div class="login-container">
                <div class="login-card">
                    <div class="login-logo">
                        <div class="login-logo-icon">
                            ${icon('graduationCap', 36)}
                        </div>
                        <h1>SOGESI</h1>
                        <p>Sistema Gestionale Formazione Finanziata</p>
                    </div>
                    <form class="login-form" onsubmit="handleLogin(event)">
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="nome@sogesi.it" value="marco.bianchi@sogesi.it" autocomplete="email">
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" placeholder="••••••••" value="demo12345" autocomplete="current-password">
                        </div>
                        <button type="submit" class="login-btn">
                            Accedi al sistema
                            <span class="shimmer"></span>
                        </button>
                    </form>
                    <div class="login-footer">
                        <p>Demo interattiva — Tutti i dati sono simulati</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function handleLogin(event) {
    event.preventDefault();
    const btn = event.target.querySelector('.login-btn');
    btn.textContent = 'Accesso in corso...';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
        renderAppShell();
        navigateTo('dashboard');
    }, 800);
}

/* ---------- APP SHELL (Sidebar + Header + Content) ---------- */
function renderAppShell() {
    const app = document.getElementById('app');
    const user = SOGESI_DATA.currentUser;

    app.innerHTML = `
        <div class="app-layout">
            <!-- SIDEBAR -->
            <aside class="sidebar" id="sidebar">
                <div class="sidebar-header">
                    <div class="sidebar-brand">
                        <div class="sidebar-brand-icon">
                            ${icon('graduationCap', 22)}
                        </div>
                        <div class="sidebar-brand-text">
                            <h2>SOGESI</h2>
                            <span>Gestionale Formazione</span>
                        </div>
                    </div>
                </div>
                <nav class="sidebar-nav" id="sidebar-nav">
                    ${renderSidebarNav('dashboard')}
                </nav>
                <div class="sidebar-footer">
                    <div class="sidebar-user">
                        <div class="sidebar-avatar">${user.initials}</div>
                        <div class="sidebar-user-info">
                            <div class="sidebar-user-name">${user.name}</div>
                            <div class="sidebar-user-role">${user.role}</div>
                        </div>
                        <button class="sidebar-logout" onclick="handleLogout()" title="Esci">
                            ${icon('logout')}
                        </button>
                    </div>
                </div>
            </aside>

            <!-- MAIN -->
            <main class="main-content">
                <header class="header" id="header">
                    <div class="header-breadcrumb" id="breadcrumb">
                        <span>${icon('home', 16)}</span>
                        <span>›</span>
                        <span class="current">Dashboard</span>
                    </div>
                    <div class="header-search">
                        ${icon('search')}
                        <input type="text" placeholder="Cerca aziende, piani, corsi..." id="global-search">
                    </div>
                    <div class="header-actions">
                        <button class="header-icon-btn" title="Notifiche" onclick="showNotificationsPanel()">
                            ${icon('bell')}
                            <span class="notif-dot"></span>
                        </button>
                        <button class="header-icon-btn" title="Impostazioni">
                            ${icon('settings')}
                        </button>
                    </div>
                </header>
                <div class="page-content" id="page-content">
                    <!-- Page content rendered here -->
                </div>
            </main>
        </div>
    `;

    // Setup global search
    const searchInput = document.getElementById('global-search');
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim().toLowerCase();
            if (query) {
                showToast(`Ricerca: "${searchInput.value}" — 12 risultati trovati`, 'info');
            }
        }
    });
}

function renderSidebarNav(activePage) {
    return NAV_ITEMS.map(item => {
        if (item.section) {
            return `<div class="sidebar-section-label">${item.section}</div>`;
        }
        return `
            <button class="sidebar-link ${item.id === activePage ? 'active' : ''}"
                    onclick="navigateTo('${item.id}')" data-page="${item.id}">
                ${icon(item.icon)}
                <span>${item.label}</span>
                ${item.isNew ? '<span class="badge-new">Nuovo</span>' : ''}
            </button>
        `;
    }).join('');
}

/* ---------- NAVIGATION ---------- */
function navigateTo(pageId) {
    window.APP_CURRENT_PAGE = pageId;

    // Update sidebar active state
    const nav = document.getElementById('sidebar-nav');
    if (nav) {
        nav.innerHTML = renderSidebarNav(pageId);
    }

    // Update breadcrumb
    const breadcrumb = document.getElementById('breadcrumb');
    const navItem = NAV_ITEMS.find(i => i.id === pageId);
    if (breadcrumb && navItem) {
        breadcrumb.innerHTML = `
            <span style="cursor:pointer" onclick="navigateTo('dashboard')">${icon('home', 16)}</span>
            <span>›</span>
            <span class="current">${navItem.label}</span>
        `;
    }

    // Render page content
    const content = document.getElementById('page-content');
    if (content) {
        content.style.opacity = '0';
        content.style.transform = 'translateY(10px)';

        setTimeout(() => {
            const page = window.APP_PAGES[pageId];
            if (page && page.render) {
                page.render(content);
            } else {
                content.innerHTML = renderEmptyState({
                    icon: 'folder',
                    title: `${navItem ? navItem.label : pageId}`,
                    text: 'Questa sezione sarà disponibile a breve.'
                });
            }

            content.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';

            // Trigger animations
            setTimeout(() => {
                animateBarCharts();
                animateNumbers();
            }, 100);
        }, 150);
    }
}

/* ---------- NOTIFICATIONS PANEL ---------- */
function showNotificationsPanel() {
    const activities = SOGESI_DATA.dashboard.attivitaRecenti;
    const body = `
        <div class="notification-list">
            ${activities.map((a, i) => `
                <div class="notification-item ${i < 2 ? 'unread' : ''}">
                    <div class="notification-icon" style="background:${i < 2 ? 'var(--primary-100)' : 'var(--slate-100)'}; color:${i < 2 ? 'var(--primary-600)' : 'var(--slate-500)'}">
                        ${icon(a.icona, 18)}
                    </div>
                    <div class="notification-text">
                        <div class="notification-title"><strong>${a.azione}</strong> — ${a.dettaglio}</div>
                        <div class="notification-time">${a.utente} · ${a.tempo}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    showModal({
        title: 'Notifiche',
        body: body,
        footer: '<button class="btn btn-ghost" onclick="this.closest(\'.modal-overlay\').remove()">Chiudi</button> <button class="btn btn-primary" onclick="this.closest(\'.modal-overlay\').remove(); showToast(\'Notifiche segnate come lette\', \'success\')">Segna tutte come lette</button>'
    });
}

/* ---------- LOGOUT ---------- */
function handleLogout() {
    const app = document.getElementById('app');
    app.style.opacity = '0';
    app.style.transition = 'opacity 0.3s ease';
    setTimeout(() => {
        renderLogin();
        app.style.opacity = '1';
    }, 300);
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
    renderLogin();
});
