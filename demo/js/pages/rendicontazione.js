/* ============================================================
   SOGESI — Pagina Rendicontazione e Controllo Documentale
   La fase più critica della formazione finanziata
   ============================================================ */

window.APP_PAGES['rendicontazione'] = {
    title: 'Rendicontazione',

    render: function (container) {
        var piani = SOGESI_DATA.piani;
        var defaultPianoId = 'PF-2026-001';

        container.innerHTML =
            '<div class="page-header-row">' +
                '<div>' +
                    '<h1 class="page-title">Rendicontazione e Controllo Documentale</h1>' +
                    '<p class="page-subtitle">Gestione della documentazione e dei costi ammissibili</p>' +
                '</div>' +
            '</div>' +

            /* ---------- PROJECT SELECTOR ---------- */
            '<div class="filter-bar" style="margin-bottom:var(--space-6)">' +
                '<span class="filter-bar-label">' + icon('folder') + ' Progetto</span>' +
                '<select class="form-select" id="rend-piano-select" onchange="renderRendicontazioneContent()" style="max-width:420px;flex:1">' +
                    piani.map(function (p) {
                        return '<option value="' + p.id + '"' + (p.id === defaultPianoId ? ' selected' : '') + '>' +
                            p.id + ' — ' + p.titolo + ' (' + p.azienda + ')' +
                        '</option>';
                    }).join('') +
                '</select>' +
            '</div>' +

            /* ---------- DYNAMIC CONTENT ---------- */
            '<div id="rendicontazione-content"></div>';

        renderRendicontazioneContent();
    }
};

/* ===================== RENDER CONTENT ===================== */
function renderRendicontazioneContent() {
    var pianoId = document.getElementById('rend-piano-select').value;
    var piano = SOGESI_DATA.piani.find(function (p) { return p.id === pianoId; });
    if (!piano) return;

    var contentEl = document.getElementById('rendicontazione-content');

    /* ---- Compute values dynamically from piano data ---- */
    var budgetApprovato = piano.budgetApprovato;
    var costiSostenuti = piano.costoSostenuto;
    var oreErogate = piano.oreErogate;
    var oreFinanziate = piano.oreFinanziate;
    var docCompleti = piano.documentiCompleti;
    var docTotali = piano.documentiTotali;
    var percentualeBudget = budgetApprovato > 0 ? Math.round((costiSostenuti / budgetApprovato) * 100) : 0;

    /* Cost breakdown — proportional to costiSostenuti */
    var costiDocenza = Math.round(costiSostenuti * 0.42);
    var costiAule = Math.round(costiSostenuti * 0.14);
    var costiMateriali = Math.round(costiSostenuti * 0.07);
    var costiPersonale = Math.round(costiSostenuti * 0.25);
    var costiGenerali = costiSostenuti - costiDocenza - costiAule - costiMateriali - costiPersonale;
    var percGenerali = 100 - 42 - 14 - 7 - 25;

    contentEl.innerHTML =

        /* ================ STAT CARDS ================ */
        '<div class="stats-grid">' +
            renderStatCard({
                icon: 'euro',
                label: 'Budget Approvato',
                value: SOGESI_DATA.formatCurrency(budgetApprovato),
                accentColor: 'var(--primary-500)',
                bgColor: 'var(--primary-50)',
                iconColor: 'var(--primary-600)'
            }) +
            renderStatCard({
                icon: 'trendingUp',
                label: 'Costi Sostenuti',
                value: SOGESI_DATA.formatCurrency(costiSostenuti),
                accentColor: 'var(--emerald-500)',
                bgColor: 'var(--emerald-50)',
                iconColor: 'var(--emerald-600)',
                trend: percentualeBudget > 50 ? 12 : null
            }) +
            renderStatCard({
                icon: 'clock',
                label: 'Ore Erogate',
                value: SOGESI_DATA.formatNumber(oreErogate) + '/' + SOGESI_DATA.formatNumber(oreFinanziate),
                accentColor: 'var(--blue-500)',
                bgColor: 'var(--blue-50)',
                iconColor: 'var(--blue-600)'
            }) +
            renderStatCard({
                icon: 'fileCheck',
                label: 'Completamento Doc.',
                value: docCompleti + '/' + docTotali,
                accentColor: 'var(--orange-500)',
                bgColor: 'var(--orange-50)',
                iconColor: 'var(--orange-600)'
            }) +
        '</div>' +

        /* ================ TWO-COLUMN LAYOUT ================ */
        '<div class="content-grid cols-2" style="margin-bottom:var(--space-6)">' +

            /* ---------- LEFT: Checklist Documentale ---------- */
            '<div class="card">' +
                '<div class="card-header">' +
                    '<div>' +
                        '<div class="card-header-title">' + icon('listChecks') + ' Checklist Documentale</div>' +
                        '<div class="card-header-subtitle">' + docCompleti + ' di ' + docTotali + ' documenti completati</div>' +
                    '</div>' +
                '</div>' +
                '<div class="card-body no-padding">' +
                    '<ul class="checklist">' +
                        renderChecklistDocumenti() +
                    '</ul>' +
                '</div>' +
            '</div>' +

            /* ---------- RIGHT: Riepilogo Costi ---------- */
            '<div class="card">' +
                '<div class="card-header">' +
                    '<div>' +
                        '<div class="card-header-title">' + icon('pieChart') + ' Riepilogo Costi</div>' +
                        '<div class="card-header-subtitle">' + SOGESI_DATA.formatCurrency(costiSostenuti) + ' su ' + SOGESI_DATA.formatCurrency(budgetApprovato) + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="card-body">' +
                    /* Overall progress bar */
                    '<div style="margin-bottom:var(--space-6)">' +
                        '<div class="flex justify-between items-center mb-2">' +
                            '<span class="text-sm font-semibold">Budget utilizzato</span>' +
                            '<span class="text-sm font-semibold" style="color:var(--primary-600)">' + percentualeBudget + '%</span>' +
                        '</div>' +
                        '<div class="progress-bar" style="height:12px">' +
                            '<div class="progress-bar-fill" style="width:' + percentualeBudget + '%"></div>' +
                        '</div>' +
                    '</div>' +

                    /* Cost breakdown items */
                    renderCostBreakdownItem('Docenza', costiDocenza, 42, 'var(--primary-500)') +
                    renderCostBreakdownItem('Aule e Attrezzature', costiAule, 14, 'var(--violet-500)') +
                    renderCostBreakdownItem('Materiali Didattici', costiMateriali, 7, 'var(--blue-500)') +
                    renderCostBreakdownItem('Personale in Formazione', costiPersonale, 25, 'var(--emerald-500)') +
                    renderCostBreakdownItem('Spese Generali', costiGenerali, percGenerali, 'var(--orange-500)') +
                '</div>' +
            '</div>' +
        '</div>' +

        /* ================ AZIONI RAPIDE ================ */
        '<div class="card">' +
            '<div class="card-header">' +
                '<div class="card-header-title">' + icon('target') + ' Azioni Rapide</div>' +
            '</div>' +
            '<div class="card-body">' +
                '<div class="flex gap-4" style="flex-wrap:wrap">' +
                    '<button class="btn btn-primary" onclick="handleGeneraReport()">' +
                        icon('file') + ' Genera Report Rendicontazione' +
                    '</button>' +
                    '<button class="btn btn-secondary" onclick="handleEsportaFondimpresa()">' +
                        icon('download') + ' Esporta per Fondimpresa' +
                    '</button>' +
                    '<button class="btn btn-ghost" onclick="handleVerificaCompletezza()">' +
                        icon('shield') + ' Verifica Completezza' +
                    '</button>' +
                '</div>' +
            '</div>' +
        '</div>';

    /* Trigger animations */
    setTimeout(function () {
        animateBarCharts();
        animateNumbers();
    }, 100);
}

/* ===================== CHECKLIST RENDERER ===================== */
function renderChecklistDocumenti() {
    var documenti = SOGESI_DATA.documentiRendicontazione;

    return documenti.map(function (doc) {
        var iconClass, iconSvg;

        if (doc.stato === 'approvato') {
            iconClass = 'done';
            iconSvg = icon('check');
        } else if (doc.stato === 'in_revisione') {
            iconClass = 'pending';
            iconSvg = icon('clock');
        } else {
            iconClass = 'missing';
            iconSvg = icon('alert');
        }

        var statoLabel = SOGESI_DATA.getStatoLabel(doc.stato);
        var metaInfo = doc.dataUpload
            ? statoLabel + ' · Caricato il ' + SOGESI_DATA.formatDate(doc.dataUpload) + ' · ' + doc.formato
            : statoLabel + (doc.obbligatorio ? ' · Obbligatorio' : '');

        return '<li class="checklist-item">' +
            '<div class="checklist-icon ' + iconClass + '">' + iconSvg + '</div>' +
            '<div class="checklist-text">' +
                '<div class="checklist-title">' + doc.nome + '</div>' +
                '<div class="checklist-meta">' + metaInfo + '</div>' +
            '</div>' +
        '</li>';
    }).join('');
}

/* ===================== COST BREAKDOWN ITEM ===================== */
function renderCostBreakdownItem(label, amount, percentage, color) {
    return '<div style="margin-bottom:var(--space-4)">' +
        '<div class="flex justify-between items-center" style="margin-bottom:var(--space-1)">' +
            '<span class="text-sm">' + label + '</span>' +
            '<span class="text-sm text-secondary">' + SOGESI_DATA.formatCurrency(amount) + ' (' + percentage + '%)</span>' +
        '</div>' +
        '<div class="progress-bar" style="height:6px">' +
            '<div class="progress-bar-fill" style="width:' + percentage + '%;background:' + color + '"></div>' +
        '</div>' +
    '</div>';
}

/* ===================== AZIONI RAPIDE HANDLERS ===================== */
function handleGeneraReport() {
    showToast('Report di rendicontazione generato con successo! Download in corso…', 'success');
}

function handleEsportaFondimpresa() {
    showToast('Dati esportati nel formato Fondimpresa (.xlsx). File pronto per l\'upload.', 'success');
}

function handleVerificaCompletezza() {
    var body =
        '<div style="margin-bottom:var(--space-6)">' +
            '<p class="text-sm text-secondary" style="margin-bottom:var(--space-4)">Risultati della verifica di completezza documentale per il piano selezionato.</p>' +
        '</div>' +

        /* Results list */
        '<div style="display:flex;flex-direction:column;gap:var(--space-3)">' +

            /* Warnings */
            '<div style="display:flex;align-items:flex-start;gap:var(--space-3);padding:var(--space-3) var(--space-4);background:var(--orange-50);border-radius:var(--radius-md);border-left:3px solid var(--orange-500)">' +
                '<div style="width:24px;height:24px;flex-shrink:0;color:var(--orange-600);display:flex;align-items:center;justify-content:center">' + icon('alertCircle') + '</div>' +
                '<div>' +
                    '<div class="text-sm font-semibold" style="color:var(--orange-700)">Attenzione</div>' +
                    '<div class="text-sm" style="color:var(--orange-600)">Registro presenze "Data Analysis" è ancora in revisione. Completare la validazione prima della scadenza.</div>' +
                '</div>' +
            '</div>' +

            '<div style="display:flex;align-items:flex-start;gap:var(--space-3);padding:var(--space-3) var(--space-4);background:var(--orange-50);border-radius:var(--radius-md);border-left:3px solid var(--orange-500)">' +
                '<div style="width:24px;height:24px;flex-shrink:0;color:var(--orange-600);display:flex;align-items:center;justify-content:center">' + icon('alertCircle') + '</div>' +
                '<div>' +
                    '<div class="text-sm font-semibold" style="color:var(--orange-700)">Attenzione</div>' +
                    '<div class="text-sm" style="color:var(--orange-600)">Report presenze LMS (e-learning) non ancora caricato. Scadenza prevista: 30 giorni.</div>' +
                '</div>' +
            '</div>' +

            /* Error */
            '<div style="display:flex;align-items:flex-start;gap:var(--space-3);padding:var(--space-3) var(--space-4);background:var(--red-50);border-radius:var(--radius-md);border-left:3px solid var(--red-500)">' +
                '<div style="width:24px;height:24px;flex-shrink:0;color:var(--red-600);display:flex;align-items:center;justify-content:center">' + icon('xCircle') + '</div>' +
                '<div>' +
                    '<div class="text-sm font-semibold" style="color:var(--red-700)">Errore critico</div>' +
                    '<div class="text-sm" style="color:var(--red-600)">Fatture docenti Q1 2026 mancanti. Documento obbligatorio per la rendicontazione. Caricare immediatamente.</div>' +
                '</div>' +
            '</div>' +

            /* Success summary */
            '<div style="display:flex;align-items:flex-start;gap:var(--space-3);padding:var(--space-3) var(--space-4);background:var(--emerald-50);border-radius:var(--radius-md);border-left:3px solid var(--emerald-500);margin-top:var(--space-2)">' +
                '<div style="width:24px;height:24px;flex-shrink:0;color:var(--emerald-600);display:flex;align-items:center;justify-content:center">' + icon('checkCircle') + '</div>' +
                '<div>' +
                    '<div class="text-sm font-semibold" style="color:var(--emerald-700)">Riepilogo</div>' +
                    '<div class="text-sm" style="color:var(--emerald-600)">8 documenti su 12 sono completi e approvati. Rimangono 4 documenti da gestire.</div>' +
                '</div>' +
            '</div>' +

        '</div>';

    showModal({
        title: 'Verifica Completezza Documentale',
        body: body,
        size: 'lg',
        footer:
            '<button class="btn btn-ghost" onclick="this.closest(\'.modal-overlay\').remove()">Chiudi</button> ' +
            '<button class="btn btn-primary" onclick="this.closest(\'.modal-overlay\').remove(); showToast(\'Notifiche inviate ai responsabili per i documenti mancanti\', \'info\')">' +
                icon('send') + ' Invia Solleciti' +
            '</button>'
    });
}
