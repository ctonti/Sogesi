/* ============================================================
   SOGESI — Confronto LUL ↔ Registri
   Verifica automatica corrispondenza cedolini paga / registri
   ============================================================ */

window.APP_PAGES['confronto-lul'] = {
    title: 'Confronto LUL',

    render: function (container) {
        var data = SOGESI_DATA.confrontoLUL;
        var riepilogo = data.riepilogo;
        var dettaglio = data.dettaglio;

        /* ---- Stat cards ---- */
        var statsHTML = '<div class="stats-grid">' +
            renderStatCard({
                icon: 'users',
                value: riepilogo.totaleConfrontati,
                label: 'Totale Confrontati',
                accentColor: 'var(--primary-500)',
                bgColor: 'var(--primary-50)',
                iconColor: 'var(--primary-600)'
            }) +
            renderStatCard({
                icon: 'checkCircle',
                value: riepilogo.corrispondenze,
                label: 'Corrispondenze',
                accentColor: 'var(--emerald-500)',
                bgColor: 'var(--emerald-50)',
                iconColor: 'var(--emerald-600)'
            }) +
            renderStatCard({
                icon: 'alertCircle',
                value: riepilogo.discrepanze,
                label: 'Discrepanze',
                accentColor: 'var(--orange-500)',
                bgColor: 'var(--orange-50)',
                iconColor: 'var(--orange-600)'
            }) +
            renderStatCard({
                icon: 'xCircle',
                value: riepilogo.assenti,
                label: 'Assenti',
                accentColor: 'var(--red-500)',
                bgColor: 'var(--red-50)',
                iconColor: 'var(--red-600)'
            }) +
            '</div>';

        /* ---- Table rows ---- */
        var rowsHTML = dettaglio.map(function (r) {
            var esitoBadge = '';
            var borderStyle = '';
            var lulOreClass = '';
            var regOreClass = '';

            switch (r.stato) {
                case 'match':
                    esitoBadge = renderBadge('✅ Corrispondente', 'success');
                    break;
                case 'mismatch':
                    esitoBadge = renderBadge('⚠️ Discrepanza', 'warning');
                    borderStyle = 'border-left: 3px solid var(--orange-500);';
                    if (r.lulOre !== r.registroOre) {
                        lulOreClass = ' style="color:var(--red-600);font-weight:700"';
                        regOreClass = ' style="color:var(--red-600);font-weight:700"';
                    }
                    break;
                case 'assente_lul':
                    esitoBadge = renderBadge('❌ Assente LUL', 'error');
                    borderStyle = 'border-left: 3px solid var(--red-500);';
                    break;
                case 'assente_registro':
                    esitoBadge = renderBadge('❌ Assente Registro', 'error');
                    borderStyle = 'border-left: 3px solid var(--red-500);';
                    break;
            }

            return '<tr class="clickable" style="' + borderStyle + '" onclick="window._confrontoLULShowDetail(\'' + r.nome.replace(/'/g, "\\'") + '\', \'' + (r.nota || '').replace(/'/g, "\\'") + '\', \'' + r.stato + '\')">' +
                '<td><div class="table-cell-main">' + r.nome + '</div><div class="table-cell-sub">' + r.cf + '</div></td>' +
                '<td' + lulOreClass + '>' + r.lulOre + 'h</td>' +
                '<td' + regOreClass + '>' + r.registroOre + 'h</td>' +
                '<td>' + r.lulGiorni + '</td>' +
                '<td>' + r.registroGiorni + '</td>' +
                '<td>' + esitoBadge + '</td>' +
                '</tr>';
        }).join('');

        /* ---- Assemble page ---- */
        container.innerHTML =
            /* Header */
            '<div class="page-header-row">' +
                '<div>' +
                    '<h1 class="page-title">Confronto LUL ↔ Registri Formativi</h1>' +
                    '<p class="page-subtitle">Verifica automatica della corrispondenza tra cedolini paga e registri presenze</p>' +
                '</div>' +
            '</div>' +

            /* Selector row */
            '<div class="card" style="margin-bottom:var(--space-6)">' +
                '<div class="card-body" style="padding:var(--space-4) var(--space-6)">' +
                    '<div class="form-row" style="align-items:flex-end">' +
                        '<div class="form-group" style="margin-bottom:0">' +
                            '<label class="form-label">Azienda</label>' +
                            '<select class="form-select">' +
                                '<option selected>Tecnoservice Italia S.r.l.</option>' +
                                '<option>Logistica del Nord S.p.A.</option>' +
                                '<option>Metal Engineering S.p.A.</option>' +
                            '</select>' +
                        '</div>' +
                        '<div class="form-group" style="margin-bottom:0">' +
                            '<label class="form-label">Periodo</label>' +
                            '<select class="form-select">' +
                                '<option selected>Giugno 2026</option>' +
                                '<option>Maggio 2026</option>' +
                                '<option>Aprile 2026</option>' +
                            '</select>' +
                        '</div>' +
                        '<div class="form-group" style="margin-bottom:0">' +
                            '<label class="form-label">Piano Formativo</label>' +
                            '<select class="form-select">' +
                                '<option selected>PF-2026-001 — Competenze Digitali per l\'Industria 4.0</option>' +
                                '<option>PF-2026-005 — Innovazione di Processo</option>' +
                            '</select>' +
                        '</div>' +
                        '<div class="form-group" style="margin-bottom:0">' +
                            '<button class="btn btn-primary" onclick="navigateTo(\'confronto-lul\'); showToast(\'Confronto aggiornato con successo\', \'success\')">' +
                                icon('refresh') + ' Aggiorna Confronto' +
                            '</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +

            /* Stat cards */
            statsHTML +

            /* Summary bar */
            '<div class="card" style="margin-bottom:var(--space-6)">' +
                '<div style="padding:var(--space-3) var(--space-6);background:linear-gradient(135deg,var(--primary-50),var(--blue-50));display:flex;align-items:center;gap:var(--space-3);border-bottom:1px solid var(--border-light)">' +
                    '<div style="width:8px;height:8px;border-radius:var(--radius-full);background:var(--primary-500);animation:pulse 2s infinite"></div>' +
                    '<span style="font-size:var(--text-sm);font-weight:600;color:var(--primary-700)">' +
                        'Analisi completata — ' + data.azienda + ' · ' + data.periodo + ' · ' + data.pianoFormativo +
                    '</span>' +
                '</div>' +

            /* Data table */
                '<div class="table-container">' +
                    '<table class="data-table">' +
                        '<thead><tr>' +
                            '<th>Dipendente</th>' +
                            '<th>LUL Ore</th>' +
                            '<th>Registro Ore</th>' +
                            '<th>LUL Giorni</th>' +
                            '<th>Registro Giorni</th>' +
                            '<th>Esito</th>' +
                        '</tr></thead>' +
                        '<tbody>' + rowsHTML + '</tbody>' +
                    '</table>' +
                '</div>' +
            '</div>' +

            /* Action buttons */
            '<div style="display:flex;gap:var(--space-3);margin-bottom:var(--space-6);flex-wrap:wrap">' +
                '<button class="btn btn-primary" onclick="showToast(\'Report discrepanze esportato in PDF\', \'success\')">' +
                    icon('download') + ' Esporta Report Discrepanze' +
                '</button>' +
                '<button class="btn btn-secondary" onclick="showToast(\'Invio alla stampante in corso…\', \'info\')">' +
                    icon('printer') + ' Stampa Confronto' +
                '</button>' +
                '<button class="btn btn-ghost" onclick="showToast(\'Confronto segnato come verificato\', \'success\')">' +
                    icon('check') + ' Segna come Verificato' +
                '</button>' +
            '</div>' +

            /* Info card */
            '<div class="card" style="border-left:4px solid var(--primary-500)">' +
                '<div class="card-body">' +
                    '<div style="display:flex;gap:var(--space-4);align-items:flex-start">' +
                        '<div style="width:44px;height:44px;border-radius:var(--radius-lg);background:var(--primary-100);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--primary-600)">' +
                            icon('info', 22) +
                        '</div>' +
                        '<div>' +
                            '<h3 style="font-size:var(--text-md);font-weight:700;color:var(--text-primary);margin-bottom:var(--space-2)">Perché il Confronto LUL è importante?</h3>' +
                            '<p style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.7;margin-bottom:var(--space-3)">' +
                                'Per le aziende in cui SOGESI gestisce sia le paghe che la formazione finanziata, il confronto automatico tra il Libro Unico del Lavoro (LUL) e i registri presenze è un potente strumento di controllo. ' +
                                'Permette di individuare immediatamente le discrepanze tra le ore retribuite come formazione e le ore effettivamente registrate nei corsi, prevenendo contestazioni in sede di rendicontazione.' +
                            '</p>' +
                            '<p style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.7">' +
                                '<strong style="color:var(--text-primary)">Vantaggi concreti:</strong> Riduzione del rischio di decurtazione dei finanziamenti, automazione dei controlli che oggi vengono fatti manualmente su fogli Excel, ' +
                                'tracciabilità completa per audit e verifiche ispettive, alert automatici su anomalie rilevanti.' +
                            '</p>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';

        /* ---- Detail panel handler ---- */
        window._confrontoLULShowDetail = function (nome, nota, stato) {
            var statoLabel = '';
            var statoClass = '';
            switch (stato) {
                case 'match':
                    statoLabel = '✅ Corrispondente'; statoClass = 'badge-success'; break;
                case 'mismatch':
                    statoLabel = '⚠️ Discrepanza'; statoClass = 'badge-warning'; break;
                case 'assente_lul':
                    statoLabel = '❌ Assente LUL'; statoClass = 'badge-error'; break;
                case 'assente_registro':
                    statoLabel = '❌ Assente Registro'; statoClass = 'badge-error'; break;
            }

            var body =
                '<div style="margin-bottom:var(--space-5)">' +
                    '<span class="badge ' + statoClass + '"><span class="badge-dot"></span>' + statoLabel + '</span>' +
                '</div>';

            if (nota) {
                body +=
                    '<div style="background:var(--slate-50);border-radius:var(--radius-lg);padding:var(--space-4);border:1px solid var(--border-light);margin-bottom:var(--space-5)">' +
                        '<div style="font-size:var(--text-xs);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-secondary);margin-bottom:var(--space-2)">Dettaglio Anomalia</div>' +
                        '<p style="font-size:var(--text-sm);color:var(--text-primary);line-height:1.7">' + nota + '</p>' +
                    '</div>';
            } else {
                body +=
                    '<div style="background:var(--emerald-50);border-radius:var(--radius-lg);padding:var(--space-4);border:1px solid var(--emerald-200);margin-bottom:var(--space-5)">' +
                        '<p style="font-size:var(--text-sm);color:var(--emerald-700);line-height:1.7">' +
                            icon('checkCircle', 16) + ' Le ore ed i giorni corrispondono perfettamente tra LUL e registro presenze formativo.' +
                        '</p>' +
                    '</div>';
            }

            body +=
                '<div style="display:flex;gap:var(--space-3);margin-top:var(--space-4)">' +
                    '<button class="btn btn-primary btn-sm" onclick="showToast(\'Nota inviata al consulente paghe\', \'success\'); document.querySelector(\'.detail-panel-overlay\').remove()">' +
                        icon('send') + ' Segnala al Consulente' +
                    '</button>' +
                    '<button class="btn btn-ghost btn-sm" onclick="document.querySelector(\'.detail-panel-overlay\').remove()">' +
                        'Chiudi' +
                    '</button>' +
                '</div>';

            showDetailPanel({
                title: nome,
                body: body
            });
        };
    }
};
