/* ============================================================
   SOGESI — Pagina Dashboard
   Landing page principale con panoramica operativa
   ============================================================ */

window.APP_PAGES = window.APP_PAGES || {};

window.APP_PAGES['dashboard'] = {
    title: 'Dashboard',

    render: function (container) {
        var data = SOGESI_DATA.dashboard;

        /* -------- Page Header -------- */
        var html = '';
        html += '<div class="page-header-row">';
        html += '  <div>';
        html += '    <h1 class="page-title">Dashboard</h1>';
        html += '    <p class="page-subtitle">Panoramica operativa — Luglio 2026</p>';
        html += '  </div>';
        html += '</div>';

        /* -------- 4 Stat Cards -------- */
        html += '<div class="stats-grid">';

        html += renderStatCard({
            label: 'Aziende Gestite',
            value: 198,
            icon: 'building',
            trend: 12,
            accentColor: 'var(--primary-500)',
            bgColor: 'var(--primary-50)',
            iconColor: 'var(--primary-600)'
        });

        html += renderStatCard({
            label: 'Progetti Attivi',
            value: 26,
            icon: 'folder',
            trend: 8,
            accentColor: 'var(--emerald-500)',
            bgColor: 'var(--emerald-50)',
            iconColor: 'var(--emerald-600)'
        });

        html += renderStatCard({
            label: 'Ore Formazione 2026',
            value: '4.820',
            icon: 'clock',
            accentColor: '#8B5CF6',
            bgColor: '#F5F3FF',
            iconColor: '#8B5CF6'
        });

        html += renderStatCard({
            label: 'Finanziamenti in Corso',
            value: '€ 892.400',
            icon: 'euro',
            trend: 5,
            accentColor: 'var(--amber-500)',
            bgColor: 'var(--amber-50)',
            iconColor: 'var(--amber-600)'
        });

        html += '</div>'; // end stats-grid

        /* -------- Two-column layout -------- */
        html += '<div class="content-grid cols-2-1">';

        /* ===== LEFT COLUMN ===== */
        html += '<div>';

        /* ---- Distribuzione per Fondo ---- */
        html += '<div class="card" style="margin-bottom:var(--space-6)">';
        html += '  <div class="card-header">';
        html += '    <div>';
        html += '      <div class="card-header-title">Distribuzione per Fondo</div>';
        html += '      <div class="card-header-subtitle">Ripartizione finanziamenti attivi</div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="card-body">';
        html += renderDonutChart(data.fondoDistribuzione, { centerText: '€892K' });
        html += '  </div>';
        html += '</div>';

        /* ---- Andamento Mensile ---- */
        html += '<div class="card">';
        html += '  <div class="card-header">';
        html += '    <div>';
        html += '      <div class="card-header-title">Andamento Mensile</div>';
        html += '      <div class="card-header-subtitle">Ore formazione erogate — 2026</div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="card-body">';

        var barData = data.andamentoMensile.map(function (m) {
            return { label: m.mese, valore: m.ore, displayValue: m.ore + ' ore' };
        });
        html += renderBarChart(barData);

        html += '  </div>';
        html += '</div>';

        html += '</div>'; // end left column

        /* ===== RIGHT COLUMN ===== */
        html += '<div>';

        /* ---- Scadenze Imminenti ---- */
        html += '<div class="card" style="margin-bottom:var(--space-6)">';
        html += '  <div class="card-header">';
        html += '    <div>';
        html += '      <div class="card-header-title">Scadenze Imminenti</div>';
        html += '      <div class="card-header-subtitle">' + data.scadenzeImminenti.length + ' scadenze nei prossimi 40 giorni</div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="card-body no-padding">';

        var urgencyColors = {
            danger: 'var(--red-500)',
            warning: 'var(--amber-500)',
            info: 'var(--blue-500)'
        };
        var urgencyBadge = {
            danger: 'error',
            warning: 'warning',
            info: 'info'
        };
        var urgencyLabel = {
            danger: 'Urgente',
            warning: 'Attenzione',
            info: 'Informativo'
        };

        data.scadenzeImminenti.forEach(function (s) {
            var borderColor = urgencyColors[s.urgenza] || 'var(--slate-300)';
            html += '<div class="deadline-item" style="';
            html += 'padding:var(--space-4) var(--space-6);';
            html += 'border-left:3px solid ' + borderColor + ';';
            html += 'border-bottom:1px solid var(--border-light);';
            html += 'cursor:pointer;transition:var(--transition-fast);"';
            html += ' onmouseover="this.style.background=\'var(--slate-50)\'"';
            html += ' onmouseout="this.style.background=\'transparent\'"';
            html += ' onclick="showDetailPanel({';
            html += '   title: \'' + s.progetto.replace(/'/g, "\\'") + ' — ' + s.azienda.replace(/'/g, "\\'") + '\',';
            html += '   body: \'<div style=\\\'padding:var(--space-4)\\\'>';
            html += '<p style=\\\'margin-bottom:var(--space-3)\\\'><strong>Tipo:</strong> ' + s.tipo + '</p>';
            html += '<p style=\\\'margin-bottom:var(--space-3)\\\'><strong>Scadenza:</strong> ' + s.scadenza + '</p>';
            html += '<p><strong>Giorni rimanenti:</strong> ' + s.giorniRimanenti + '</p>';
            html += '</div>\' });">';

            html += '  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-1)">';
            html += '    <span style="font-weight:600;font-size:var(--text-sm);color:var(--text-primary)">' + s.progetto + '</span>';
            html += '    ' + renderBadge(urgencyLabel[s.urgenza] || s.urgenza, urgencyBadge[s.urgenza] || 'neutral');
            html += '  </div>';
            html += '  <div style="font-size:var(--text-sm);color:var(--text-secondary);margin-bottom:var(--space-1)">' + s.azienda + '</div>';
            html += '  <div style="display:flex;align-items:center;justify-content:space-between;font-size:var(--text-xs);color:var(--text-tertiary)">';
            html += '    <span>' + s.tipo + '</span>';
            html += '    <span style="display:flex;align-items:center;gap:4px">';
            html += '      <span style="width:14px;height:14px;display:inline-flex">' + icon('calendar') + '</span>';
            html += '      ' + SOGESI_DATA.formatDate(s.scadenza);
            html += '      <span style="font-weight:600;color:' + borderColor + '">&nbsp;(' + s.giorniRimanenti + 'gg)</span>';
            html += '    </span>';
            html += '  </div>';

            html += '</div>';
        });

        html += '  </div>';
        html += '</div>';

        /* ---- Attività Recenti ---- */
        html += '<div class="card">';
        html += '  <div class="card-header">';
        html += '    <div>';
        html += '      <div class="card-header-title">Attività Recenti</div>';
        html += '      <div class="card-header-subtitle">Ultime operazioni nel sistema</div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="card-body no-padding">';

        var activityIcons = {
            check: 'var(--emerald-500)',
            upload: 'var(--blue-500)',
            building: 'var(--primary-500)',
            send: 'var(--amber-500)',
            alert: 'var(--red-500)'
        };

        data.attivitaRecenti.forEach(function (a, idx) {
            var iconColor = activityIcons[a.icona] || 'var(--slate-400)';
            var isLast = (idx === data.attivitaRecenti.length - 1);

            html += '<div style="display:flex;gap:var(--space-3);padding:var(--space-4) var(--space-6);position:relative';
            if (!isLast) {
                html += ';border-bottom:1px solid var(--border-light)';
            }
            html += '">';

            /* timeline dot + connector */
            html += '  <div style="flex-shrink:0;position:relative;display:flex;flex-direction:column;align-items:center">';
            html += '    <div style="width:32px;height:32px;border-radius:var(--radius-md);background:' + iconColor + '12;display:flex;align-items:center;justify-content:center;color:' + iconColor + '">';
            html += '      <span style="width:16px;height:16px;display:flex">' + icon(a.icona) + '</span>';
            html += '    </div>';
            if (!isLast) {
                html += '    <div style="width:2px;flex:1;background:var(--border-light);margin-top:4px;border-radius:1px"></div>';
            }
            html += '  </div>';

            /* content */
            html += '  <div style="flex:1;min-width:0">';
            html += '    <div style="font-size:var(--text-sm);font-weight:600;color:var(--text-primary);margin-bottom:2px">' + a.azione + '</div>';
            html += '    <div style="font-size:var(--text-xs);color:var(--text-secondary);margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + a.dettaglio + '</div>';
            html += '    <div style="font-size:var(--text-xs);color:var(--text-tertiary)">';
            html += '      <span>' + a.utente + '</span>';
            html += '      <span style="margin:0 4px">·</span>';
            html += '      <span>' + a.tempo + '</span>';
            html += '    </div>';
            html += '  </div>';

            html += '</div>';
        });

        html += '  </div>';
        html += '</div>';

        html += '</div>'; // end right column
        html += '</div>'; // end content-grid

        /* -------- Render -------- */
        container.innerHTML = html;

        /* Animate bar charts */
        animateBarCharts();
    }
};
