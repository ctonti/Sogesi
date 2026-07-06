/* ============================================================
   SOGESI — Pagina Reportistica e Analisi
   Report esecutivi, statistiche e analisi dati
   ============================================================ */

window.APP_PAGES = window.APP_PAGES || {};

window.APP_PAGES['reportistica'] = {
    title: 'Reportistica',

    render: function (container) {
        var data = SOGESI_DATA.dashboard;

        var html = '';

        /* -------- Page Header -------- */
        html += '<div class="page-header-row">';
        html += '  <div>';
        html += '    <h1 class="page-title">Reportistica e Analisi</h1>';
        html += '    <p class="page-subtitle">Statistiche avanzate, report esecutivi e analisi dei dati formativi</p>';
        html += '  </div>';
        html += '  <div style="display:flex;gap:var(--space-3);align-items:center;flex-shrink:0">';
        html += '    <button class="btn btn-primary" onclick="window.APP_PAGES.reportistica._openGeneraReportModal()">' + icon('file') + ' Genera Report</button>';
        html += '    <button class="btn btn-secondary">' + icon('download') + ' Esporta Dati</button>';
        html += '  </div>';
        html += '</div>';

        /* -------- 4 Stat Cards -------- */
        html += '<div class="stats-grid">';

        html += renderStatCard({
            label: 'Tasso Completamento',
            value: '73%',
            icon: 'target',
            accentColor: 'var(--emerald-500)',
            bgColor: 'var(--emerald-50)',
            iconColor: 'var(--emerald-600)'
        });

        html += renderStatCard({
            label: 'Budget Utilizzato',
            value: '€682K/€892K',
            icon: 'euro',
            accentColor: 'var(--primary-500)',
            bgColor: 'var(--primary-50)',
            iconColor: 'var(--primary-600)'
        });

        html += renderStatCard({
            label: 'Ore Erogate',
            value: '4.820',
            icon: 'clock',
            accentColor: '#8B5CF6',
            bgColor: '#F5F3FF',
            iconColor: '#8B5CF6'
        });

        html += renderStatCard({
            label: 'Partecipanti',
            value: '1.245',
            icon: 'users',
            accentColor: 'var(--amber-500)',
            bgColor: 'var(--amber-50)',
            iconColor: 'var(--amber-600)'
        });

        html += '</div>'; // end stats-grid

        /* -------- Progetti per Stato — horizontal bar chart -------- */
        html += '<div class="content-grid cols-2" style="margin-bottom:var(--space-6)">';

        html += '<div class="card">';
        html += '  <div class="card-header">';
        html += '    <div>';
        html += '      <div class="card-header-title">Progetti per Stato</div>';
        html += '      <div class="card-header-subtitle">Distribuzione degli 8 progetti attivi</div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="card-body">';

        var progettiStato = [
            { label: 'In Progettazione', valore: 1, displayValue: '1 progetto' },
            { label: 'Approvato', valore: 1, displayValue: '1 progetto' },
            { label: 'In Erogazione', valore: 4, displayValue: '4 progetti' },
            { label: 'Rendicontazione', valore: 1, displayValue: '1 progetto' },
            { label: 'Completato', valore: 1, displayValue: '1 progetto' }
        ];

        html += renderBarChart(progettiStato, {
            colors: ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#64748B']
        });

        html += '  </div>';
        html += '</div>';

        /* -------- Top 5 Aziende per Ore Formazione -------- */
        html += '<div class="card">';
        html += '  <div class="card-header">';
        html += '    <div>';
        html += '      <div class="card-header-title">Top 5 Aziende per Ore Formazione</div>';
        html += '      <div class="card-header-subtitle">Classifica per volume ore erogate</div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="card-body no-padding">';

        var topAziende = [
            { nome: 'Metal Engineering', ore: 860, partecipanti: 60, completamento: 71 },
            { nome: 'Meridiana Costruzioni', ore: 780, partecipanti: 85, completamento: 98 },
            { nome: 'Logistica del Nord', ore: 640, partecipanti: 45, completamento: 60 },
            { nome: 'Tecnoservice Italia', ore: 480, partecipanti: 32, completamento: 65 },
            { nome: 'Elettronica Veneta', ore: 400, partecipanti: 25, completamento: 0 }
        ];

        html += '<table style="width:100%;border-collapse:collapse">';
        html += '<thead>';
        html += '  <tr style="background:var(--slate-50)">';
        html += '    <th style="padding:var(--space-3) var(--space-4);text-align:left;font-size:var(--text-xs);font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.05em">Azienda</th>';
        html += '    <th style="padding:var(--space-3) var(--space-4);text-align:right;font-size:var(--text-xs);font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.05em">Ore</th>';
        html += '    <th style="padding:var(--space-3) var(--space-4);text-align:right;font-size:var(--text-xs);font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.05em">Part.</th>';
        html += '    <th style="padding:var(--space-3) var(--space-4);text-align:left;font-size:var(--text-xs);font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.05em;min-width:110px">Avanzamento</th>';
        html += '  </tr>';
        html += '</thead>';
        html += '<tbody>';

        var maxOre = 860;
        topAziende.forEach(function (az) {
            var progressColor = az.completamento >= 75 ? 'var(--emerald-500)' :
                                az.completamento >= 40 ? 'var(--primary-500)' :
                                az.completamento > 0 ? 'var(--orange-500)' : 'var(--slate-300)';

            html += '<tr style="border-bottom:1px solid var(--border-light)">';
            html += '  <td style="padding:var(--space-3) var(--space-4)">';
            html += '    <span style="font-size:var(--text-sm);font-weight:600;color:var(--text-primary)">' + az.nome + '</span>';
            html += '  </td>';
            html += '  <td style="padding:var(--space-3) var(--space-4);text-align:right">';
            html += '    <span style="font-size:var(--text-sm);font-weight:700;color:var(--text-primary)">' + az.ore + 'h</span>';
            html += '  </td>';
            html += '  <td style="padding:var(--space-3) var(--space-4);text-align:right">';
            html += '    <span style="font-size:var(--text-sm);color:var(--text-secondary)">' + az.partecipanti + '</span>';
            html += '  </td>';
            html += '  <td style="padding:var(--space-3) var(--space-4)">';
            html += '    <div style="display:flex;align-items:center;gap:var(--space-2)">';
            html += '      <div style="flex:1;height:6px;background:var(--slate-100);border-radius:3px;overflow:hidden">';
            html += '        <div class="bar-chart-fill" style="width:0%;height:100%;background:' + progressColor + ';border-radius:3px" data-target-width="' + az.completamento + '%"></div>';
            html += '      </div>';
            html += '      <span style="font-size:var(--text-xs);font-weight:600;color:var(--text-secondary);min-width:32px;text-align:right">' + az.completamento + '%</span>';
            html += '    </div>';
            html += '  </td>';
            html += '</tr>';
        });

        html += '</tbody>';
        html += '</table>';

        html += '  </div>';
        html += '</div>';

        html += '</div>'; // end content-grid cols-2

        /* -------- Report Generati di Recente -------- */
        html += '<div class="card">';
        html += '  <div class="card-header">';
        html += '    <div>';
        html += '      <div class="card-header-title">Report Generati di Recente</div>';
        html += '      <div class="card-header-subtitle">Ultimi documenti creati dal sistema</div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="card-body no-padding">';

        var recentReports = [
            { titolo: 'Report Trimestrale Q2 2026', formato: 'PDF', data: '03 Lug 2026', iconName: 'file' },
            { titolo: 'Riepilogo Fondimpresa', formato: 'Excel', data: '01 Lug 2026', iconName: 'fileSpreadsheet' },
            { titolo: 'Statistiche Partecipanti H1', formato: 'PDF', data: '30 Giu 2026', iconName: 'file' },
            { titolo: 'Analisi Scostamenti Budget', formato: 'Excel', data: '28 Giu 2026', iconName: 'fileSpreadsheet' }
        ];

        recentReports.forEach(function (r, idx) {
            var isLast = (idx === recentReports.length - 1);
            var formatColor = r.formato === 'PDF' ? 'var(--red-500)' : 'var(--emerald-600)';
            var formatBg = r.formato === 'PDF' ? 'var(--red-50)' : 'var(--emerald-50)';

            html += '<div style="display:flex;align-items:center;padding:var(--space-4) var(--space-6);gap:var(--space-4);';
            if (!isLast) html += 'border-bottom:1px solid var(--border-light);';
            html += 'cursor:pointer;transition:var(--transition-fast)"';
            html += ' onmouseover="this.style.background=\'var(--slate-50)\'"';
            html += ' onmouseout="this.style.background=\'transparent\'">';

            /* file icon */
            html += '  <div style="width:40px;height:40px;border-radius:var(--radius-md);background:' + formatBg + ';display:flex;align-items:center;justify-content:center;color:' + formatColor + ';flex-shrink:0">';
            html += '    <span style="width:20px;height:20px;display:flex">' + icon(r.iconName) + '</span>';
            html += '  </div>';

            /* title + meta */
            html += '  <div style="flex:1;min-width:0">';
            html += '    <div style="font-size:var(--text-sm);font-weight:600;color:var(--text-primary)">' + r.titolo + '</div>';
            html += '    <div style="font-size:var(--text-xs);color:var(--text-tertiary);display:flex;align-items:center;gap:var(--space-2);margin-top:2px">';
            html += '      <span style="font-weight:600;color:' + formatColor + '">' + r.formato + '</span>';
            html += '      <span>·</span>';
            html += '      <span>' + r.data + '</span>';
            html += '    </div>';
            html += '  </div>';

            /* download button */
            html += '  <button class="btn btn-ghost" style="padding:var(--space-2)" onclick="event.stopPropagation();showToast(\'Download di ' + r.titolo.replace(/'/g, "\\'") + ' avviato\', \'success\')">';
            html += '    <span style="width:18px;height:18px;display:flex">' + icon('download') + '</span>';
            html += '  </button>';

            html += '</div>';
        });

        html += '  </div>';
        html += '</div>';

        /* -------- Render -------- */
        container.innerHTML = html;

        /* Animate bar charts & progress bars */
        animateBarCharts();
    },

    /* -------- Modal: Genera Report -------- */
    _openGeneraReportModal: function () {
        var bodyHTML = '';
        bodyHTML += '<div style="display:flex;flex-direction:column;gap:var(--space-5)">';

        /* Tipo Report */
        bodyHTML += '<div>';
        bodyHTML += '  <label style="display:block;font-size:var(--text-sm);font-weight:600;color:var(--text-primary);margin-bottom:var(--space-2)">Tipo Report</label>';
        bodyHTML += '  <select id="report-tipo" style="width:100%;padding:var(--space-2) var(--space-3);border:1px solid var(--border-default);border-radius:var(--radius-md);font-size:var(--text-sm);background:var(--bg-input);color:var(--text-primary);outline:none;transition:var(--transition-fast)">';
        bodyHTML += '    <option value="trimestrale">Report Trimestrale</option>';
        bodyHTML += '    <option value="riepilogo_fondo">Riepilogo per Fondo</option>';
        bodyHTML += '    <option value="partecipanti">Statistiche Partecipanti</option>';
        bodyHTML += '    <option value="scostamenti">Analisi Scostamenti Budget</option>';
        bodyHTML += '    <option value="rendicontazione">Report di Rendicontazione</option>';
        bodyHTML += '  </select>';
        bodyHTML += '</div>';

        /* Periodo */
        bodyHTML += '<div>';
        bodyHTML += '  <label style="display:block;font-size:var(--text-sm);font-weight:600;color:var(--text-primary);margin-bottom:var(--space-2)">Periodo</label>';
        bodyHTML += '  <select id="report-periodo" style="width:100%;padding:var(--space-2) var(--space-3);border:1px solid var(--border-default);border-radius:var(--radius-md);font-size:var(--text-sm);background:var(--bg-input);color:var(--text-primary);outline:none">';
        bodyHTML += '    <option value="q2_2026">Q2 2026 (Apr — Giu)</option>';
        bodyHTML += '    <option value="q1_2026">Q1 2026 (Gen — Mar)</option>';
        bodyHTML += '    <option value="h1_2026">H1 2026 (Gen — Giu)</option>';
        bodyHTML += '    <option value="anno_2026">Anno 2026</option>';
        bodyHTML += '    <option value="anno_2025">Anno 2025</option>';
        bodyHTML += '  </select>';
        bodyHTML += '</div>';

        /* Formato */
        bodyHTML += '<div>';
        bodyHTML += '  <label style="display:block;font-size:var(--text-sm);font-weight:600;color:var(--text-primary);margin-bottom:var(--space-2)">Formato</label>';
        bodyHTML += '  <div style="display:flex;gap:var(--space-4)">';

        bodyHTML += '    <label style="display:flex;align-items:center;gap:var(--space-2);cursor:pointer;font-size:var(--text-sm);color:var(--text-primary)">';
        bodyHTML += '      <input type="radio" name="report-formato" value="pdf" checked style="accent-color:var(--primary-600)">';
        bodyHTML += '      <span style="display:flex;align-items:center;gap:4px"><span style="width:14px;height:14px;display:inline-flex;color:var(--red-500)">' + icon('file') + '</span> PDF</span>';
        bodyHTML += '    </label>';

        bodyHTML += '    <label style="display:flex;align-items:center;gap:var(--space-2);cursor:pointer;font-size:var(--text-sm);color:var(--text-primary)">';
        bodyHTML += '      <input type="radio" name="report-formato" value="excel" style="accent-color:var(--primary-600)">';
        bodyHTML += '      <span style="display:flex;align-items:center;gap:4px"><span style="width:14px;height:14px;display:inline-flex;color:var(--emerald-600)">' + icon('fileSpreadsheet') + '</span> Excel</span>';
        bodyHTML += '    </label>';

        bodyHTML += '  </div>';
        bodyHTML += '</div>';

        bodyHTML += '</div>';

        var footerHTML = '';
        footerHTML += '<button class="btn btn-secondary" onclick="this.closest(\'.modal-overlay\').remove()">Annulla</button>';
        footerHTML += '<button class="btn btn-primary" onclick="';
        footerHTML += 'var tipo=document.getElementById(\'report-tipo\');';
        footerHTML += 'var tipoText=tipo.options[tipo.selectedIndex].text;';
        footerHTML += 'this.closest(\'.modal-overlay\').remove();';
        footerHTML += 'showToast(\'Report \\u00ab\' + tipoText + \'\\u00bb generato con successo!\', \'success\');';
        footerHTML += '">' + icon('file') + ' Genera</button>';

        showModal({
            title: 'Genera Nuovo Report',
            body: bodyHTML,
            footer: footerHTML
        });
    }
};
