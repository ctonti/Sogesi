/* ============================================================
   SOGESI — Upload e Confronto Buste Paga Esterne
   Carica file paghe fornito dal cliente, confronta con registri
   ============================================================ */

window.APP_PAGES['upload-paghe'] = {
    title: 'Upload Paghe',

    render: function (container) {
        var data = SOGESI_DATA.uploadPagheEsterne;

        /* ---- Wizard step renderer ---- */
        function renderWizard(activeStep, completedSteps) {
            var steps = [
                { num: 1, label: 'Caricamento File' },
                { num: 2, label: 'Analisi Automatica' },
                { num: 3, label: 'Report Incongruenze' }
            ];
            return '<div class="wizard-steps">' +
                steps.map(function (s) {
                    var cls = 'wizard-step';
                    if (s.num === activeStep) cls += ' active';
                    if (completedSteps.indexOf(s.num) !== -1) cls += ' completed';
                    var numContent = (completedSteps.indexOf(s.num) !== -1)
                        ? icon('check', 16)
                        : s.num;
                    return '<div class="' + cls + '">' +
                        '<div class="wizard-step-number">' + numContent + '</div>' +
                        '<div class="wizard-step-label">' + s.label + '</div>' +
                    '</div>';
                }).join('') +
            '</div>';
        }

        /* ---- Step 1 content ---- */
        function renderStep1() {
            return renderWizard(1, []) +

                '<div class="card" style="margin-bottom:var(--space-6)">' +
                    '<div class="card-body">' +
                        '<div class="form-row" style="margin-bottom:var(--space-6)">' +
                            '<div class="form-group" style="margin-bottom:0">' +
                                '<label class="form-label">Azienda Cliente</label>' +
                                '<select class="form-select" id="upload-paghe-azienda">' +
                                    '<option>Tecnoservice Italia S.r.l.</option>' +
                                    '<option selected>Meridiana Costruzioni S.p.A.</option>' +
                                    '<option>Logistica del Nord S.p.A.</option>' +
                                    '<option>Metal Engineering S.p.A.</option>' +
                                '</select>' +
                            '</div>' +
                            '<div class="form-group" style="margin-bottom:0">' +
                                '<label class="form-label">Periodo</label>' +
                                '<select class="form-select">' +
                                    '<option selected>Maggio 2026</option>' +
                                    '<option>Giugno 2026</option>' +
                                    '<option>Aprile 2026</option>' +
                                '</select>' +
                            '</div>' +
                            '<div class="form-group" style="margin-bottom:0">' +
                                '<label class="form-label">Piano Formativo</label>' +
                                '<select class="form-select">' +
                                    '<option selected>PF-2026-003 — Sicurezza sul Lavoro e Ambiente</option>' +
                                    '<option>PF-2026-004 — Supply Chain Management</option>' +
                                '</select>' +
                            '</div>' +
                        '</div>' +

                        /* Upload zone */
                        '<div class="file-upload-zone" id="upload-paghe-dropzone">' +
                            '<div class="file-upload-icon">' + icon('upload', 28) + '</div>' +
                            '<div class="file-upload-text">Trascina qui il file LUL oppure <span>sfoglia</span></div>' +
                            '<div class="file-upload-hint">Formati accettati: .xlsx, .xls, .csv — Dimensione massima: 25 MB</div>' +
                        '</div>' +

                        '<div style="display:flex;justify-content:flex-end;margin-top:var(--space-6)">' +
                            '<button class="btn btn-primary btn-lg" id="upload-paghe-start" onclick="window._uploadPagheStartAnalysis()">' +
                                icon('arrowRight') + ' Avvia Analisi' +
                            '</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +

                /* Info box */
                '<div class="card" style="border-left:4px solid var(--blue-500)">' +
                    '<div class="card-body">' +
                        '<div style="display:flex;gap:var(--space-4);align-items:flex-start">' +
                            '<div style="width:44px;height:44px;border-radius:var(--radius-lg);background:var(--blue-100);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--blue-600)">' +
                                icon('info', 22) +
                            '</div>' +
                            '<div>' +
                                '<h3 style="font-size:var(--text-md);font-weight:700;color:var(--text-primary);margin-bottom:var(--space-2)">Come funziona l\'upload</h3>' +
                                '<p style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.7">' +
                                    'Per le aziende in cui SOGESI gestisce solo la formazione, il cliente può fornire il file delle buste paga (LUL) in formato Excel. ' +
                                    'Il sistema analizza automaticamente il file, identifica i dipendenti in formazione e confronta le ore dichiarate con quelle registrate nei registri presenze.' +
                                '</p>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        /* ---- Step 2: loading / processing ---- */
        function renderStep2() {
            return renderWizard(2, [1]) +

                '<div class="card">' +
                    '<div class="card-body" style="text-align:center;padding:var(--space-12) var(--space-8)">' +
                        '<div style="width:80px;height:80px;border-radius:var(--radius-full);background:var(--primary-100);display:inline-flex;align-items:center;justify-content:center;margin-bottom:var(--space-5);animation:pulse 1.5s infinite;color:var(--primary-600)">' +
                            icon('search', 36) +
                        '</div>' +

                        '<h3 style="font-size:var(--text-lg);font-weight:700;margin-bottom:var(--space-3);color:var(--text-primary)">Analisi in corso…</h3>' +
                        '<p style="font-size:var(--text-sm);color:var(--text-secondary);margin-bottom:var(--space-6)">Confronto dei dati LUL con i registri formativi</p>' +

                        /* File progress bar */
                        '<div class="file-upload-progress" style="max-width:480px;margin:0 auto">' +
                            '<div class="file-upload-progress-icon">' + icon('fileSpreadsheet') + '</div>' +
                            '<div class="file-upload-progress-info" style="text-align:left">' +
                                '<div class="file-upload-progress-name">' + data.nomeFile + '</div>' +
                                '<div class="file-upload-progress-meta">' + data.dimensioneFile + ' · Elaborazione…</div>' +
                            '</div>' +
                        '</div>' +

                        /* Animated progress bar */
                        '<div style="max-width:480px;margin:var(--space-5) auto 0;background:var(--slate-100);border-radius:var(--radius-full);height:6px;overflow:hidden">' +
                            '<div id="upload-paghe-bar" style="width:0%;height:100%;background:linear-gradient(90deg,var(--primary-500),var(--primary-400));border-radius:var(--radius-full);transition:width 1.4s cubic-bezier(0.4,0,0.2,1)"></div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        /* ---- Step 3: results ---- */
        function renderStep3() {
            var riepilogo = data.riepilogo;

            /* Incongruenze table rows */
            var incRows = data.incongruenze.map(function (r) {
                var tipoBadge = '';
                switch (r.tipo) {
                    case 'ore_diverse':
                        tipoBadge = renderBadge('Ore Diverse', 'warning'); break;
                    case 'data_assente':
                        tipoBadge = renderBadge('Data Assente', 'error'); break;
                    case 'non_trovato':
                        tipoBadge = renderBadge('Non Trovato', 'error'); break;
                }
                return '<tr>' +
                    '<td><span class="table-cell-main">' + r.nome + '</span></td>' +
                    '<td>' + tipoBadge + '</td>' +
                    '<td>' + (r.lulOre !== null ? r.lulOre + 'h' : '—') + '</td>' +
                    '<td>' + r.registroOre + 'h</td>' +
                    '<td style="font-size:var(--text-xs);color:var(--text-secondary)">' + r.dettaglio + '</td>' +
                '</tr>';
            }).join('');

            return renderWizard(3, [1, 2, 3]) +

                /* File info card */
                '<div class="card" style="margin-bottom:var(--space-6);border-left:4px solid var(--emerald-500)">' +
                    '<div class="card-body" style="padding:var(--space-4) var(--space-6)">' +
                        '<div style="display:flex;align-items:center;gap:var(--space-4);flex-wrap:wrap">' +
                            '<div style="display:flex;align-items:center;gap:var(--space-3);flex:1;min-width:200px">' +
                                '<div style="width:44px;height:44px;border-radius:var(--radius-lg);background:var(--emerald-100);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--emerald-600)">' +
                                    icon('fileCheck', 22) +
                                '</div>' +
                                '<div>' +
                                    '<div style="font-size:var(--text-md);font-weight:700;color:var(--text-primary)">Analisi completata con successo</div>' +
                                    '<div style="font-size:var(--text-sm);color:var(--text-secondary)">' + data.nomeFile + ' · ' + data.dimensioneFile + '</div>' +
                                '</div>' +
                            '</div>' +
                            '<div style="display:flex;gap:var(--space-6);font-size:var(--text-sm)">' +
                                '<div><span style="color:var(--text-secondary)">Azienda:</span> <strong>' + data.azienda + '</strong></div>' +
                                '<div><span style="color:var(--text-secondary)">Periodo:</span> <strong>' + data.periodo + '</strong></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +

                /* Stat cards */
                '<div class="stats-grid">' +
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
                        value: riepilogo.nonTrovati,
                        label: 'Non Trovati',
                        accentColor: 'var(--red-500)',
                        bgColor: 'var(--red-50)',
                        iconColor: 'var(--red-600)'
                    }) +
                '</div>' +

                /* Incongruenze table */
                '<div class="card" style="margin-bottom:var(--space-6)">' +
                    '<div class="card-header">' +
                        '<div>' +
                            '<div class="card-header-title">' + icon('alertCircle', 18) + ' Incongruenze Rilevate (' + data.incongruenze.length + ')</div>' +
                            '<div class="card-header-subtitle">Elenco delle anomalie trovate durante il confronto</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="table-container">' +
                        '<table class="data-table">' +
                            '<thead><tr>' +
                                '<th>Dipendente</th>' +
                                '<th>Tipo</th>' +
                                '<th>Ore LUL</th>' +
                                '<th>Ore Registro</th>' +
                                '<th>Dettaglio</th>' +
                            '</tr></thead>' +
                            '<tbody>' + incRows + '</tbody>' +
                        '</table>' +
                    '</div>' +
                '</div>' +

                /* Action buttons */
                '<div style="display:flex;gap:var(--space-3);flex-wrap:wrap">' +
                    '<button class="btn btn-primary" onclick="showToast(\'Report completo scaricato in formato PDF\', \'success\')">' +
                        icon('download') + ' Scarica Report Completo' +
                    '</button>' +
                    '<button class="btn btn-secondary" onclick="showToast(\'File Excel generato con le incongruenze\', \'success\')">' +
                        icon('fileSpreadsheet') + ' Esporta Incongruenze Excel' +
                    '</button>' +
                    '<button class="btn btn-ghost" onclick="window._uploadPagheReset()">' +
                        icon('refresh') + ' Nuovo Confronto' +
                    '</button>' +
                '</div>';
        }

        /* ---- Initial render (Step 1) ---- */
        container.innerHTML =
            '<div class="page-header-row">' +
                '<div>' +
                    '<h1 class="page-title">Upload e Confronto Buste Paga</h1>' +
                    '<p class="page-subtitle">Carica il file delle buste paga fornito dal cliente e confrontalo con i registri formativi</p>' +
                '</div>' +
            '</div>' +
            '<div id="upload-paghe-content">' + renderStep1() + '</div>';

        /* ---- Drag & drop enhancement ---- */
        setTimeout(function () {
            var dropzone = document.getElementById('upload-paghe-dropzone');
            if (dropzone) {
                dropzone.addEventListener('dragover', function (e) {
                    e.preventDefault();
                    dropzone.classList.add('drag-over');
                });
                dropzone.addEventListener('dragleave', function () {
                    dropzone.classList.remove('drag-over');
                });
                dropzone.addEventListener('drop', function (e) {
                    e.preventDefault();
                    dropzone.classList.remove('drag-over');
                    showToast('File caricato: ' + (e.dataTransfer.files[0] ? e.dataTransfer.files[0].name : 'file.xlsx'), 'success');
                });
                dropzone.addEventListener('click', function () {
                    showToast('File selezionato: ' + data.nomeFile, 'info');
                });
            }
        }, 100);

        /* ---- Start analysis flow ---- */
        window._uploadPagheStartAnalysis = function () {
            var wrapper = document.getElementById('upload-paghe-content');
            if (!wrapper) return;

            /* Show step 2 - processing */
            wrapper.innerHTML = renderStep2();

            /* Animate progress bar */
            setTimeout(function () {
                var bar = document.getElementById('upload-paghe-bar');
                if (bar) bar.style.width = '100%';
            }, 100);

            /* After 1.5s transition to step 3 results */
            setTimeout(function () {
                wrapper.style.opacity = '0';
                wrapper.style.transition = 'opacity 0.3s ease';

                setTimeout(function () {
                    wrapper.innerHTML = renderStep3();
                    wrapper.style.opacity = '1';

                    /* Trigger stat card animations */
                    setTimeout(function () {
                        animateBarCharts();
                        animateNumbers();
                    }, 100);

                    showToast('Analisi completata — ' + data.incongruenze.length + ' incongruenze rilevate', 'warning');
                }, 300);
            }, 1500);
        };

        /* ---- Reset to step 1 ---- */
        window._uploadPagheReset = function () {
            var wrapper = document.getElementById('upload-paghe-content');
            if (!wrapper) return;

            wrapper.style.opacity = '0';
            wrapper.style.transition = 'opacity 0.3s ease';

            setTimeout(function () {
                wrapper.innerHTML = renderStep1();
                wrapper.style.opacity = '1';

                /* Reattach drag & drop */
                setTimeout(function () {
                    var dropzone = document.getElementById('upload-paghe-dropzone');
                    if (dropzone) {
                        dropzone.addEventListener('dragover', function (e) {
                            e.preventDefault();
                            dropzone.classList.add('drag-over');
                        });
                        dropzone.addEventListener('dragleave', function () {
                            dropzone.classList.remove('drag-over');
                        });
                        dropzone.addEventListener('drop', function (e) {
                            e.preventDefault();
                            dropzone.classList.remove('drag-over');
                            showToast('File caricato: ' + (e.dataTransfer.files[0] ? e.dataTransfer.files[0].name : 'file.xlsx'), 'success');
                        });
                        dropzone.addEventListener('click', function () {
                            showToast('File selezionato: ' + data.nomeFile, 'info');
                        });
                    }
                }, 100);
            }, 300);
        };
    }
};
