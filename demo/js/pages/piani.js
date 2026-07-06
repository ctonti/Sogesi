/* ============================================================
   SOGESI — Pagina Piani Formativi
   Gestione del ciclo di vita dei piani di formazione finanziata
   ============================================================ */

window.APP_PAGES['piani'] = {
    title: 'Piani Formativi',
    render: function(container) {
        var piani = SOGESI_DATA.piani;

        /* ---------- Calcolo KPI ---------- */
        var pianiAttivi = piani.filter(function(p) {
            return p.stato !== 'completato';
        }).length;
        var inErogazione = piani.filter(function(p) {
            return p.stato === 'in_erogazione';
        }).length;
        var inRendicontazione = piani.filter(function(p) {
            return p.stato === 'rendicontazione';
        }).length;

        /* ---------- Page Header ---------- */
        var headerHTML = '\
            <div class="page-header-row">\
                <div>\
                    <h1 class="page-title">Piani Formativi</h1>\
                    <p class="page-subtitle">Gestione del ciclo di vita dei piani</p>\
                </div>\
                <button class="btn btn-primary" onclick="showNuovoPianoModal()">\
                    ' + icon('plus') + ' Nuovo Piano\
                </button>\
            </div>';

        /* ---------- Stat Cards ---------- */
        var statsHTML = '\
            <div class="stats-grid">\
                ' + renderStatCard({
                    icon: 'folder',
                    value: pianiAttivi,
                    label: 'Piani Attivi',
                    accentColor: 'var(--emerald-500)',
                    bgColor: 'var(--emerald-50)',
                    iconColor: 'var(--emerald-600)'
                }) + '\
                ' + renderStatCard({
                    icon: 'graduationCap',
                    value: inErogazione,
                    label: 'In Erogazione',
                    accentColor: 'var(--primary-500)',
                    bgColor: 'var(--primary-50)',
                    iconColor: 'var(--primary-600)'
                }) + '\
                ' + renderStatCard({
                    icon: 'clipboard',
                    value: inRendicontazione,
                    label: 'In Rendicontazione',
                    accentColor: 'var(--orange-500)',
                    bgColor: 'var(--orange-50)',
                    iconColor: 'var(--orange-600)'
                }) + '\
            </div>';

        /* ---------- Data Table ---------- */
        function getProgressBarClass(pct) {
            if (pct >= 90) return 'success';
            if (pct >= 50) return '';
            if (pct > 0) return 'warning';
            return '';
        }

        function renderPianiRows(list) {
            if (list.length === 0) {
                return '<tr><td colspan="8" style="text-align:center;padding:var(--space-8)">' +
                    renderEmptyState({ icon: 'folder', title: 'Nessun piano trovato', text: 'Prova a modificare i filtri di ricerca.' }) +
                    '</td></tr>';
            }
            return list.map(function(p) {
                var statoLabel = SOGESI_DATA.getStatoLabel(p.stato);
                var statoBadgeClass = SOGESI_DATA.getStatoBadgeClass(p.stato).replace('badge-', '');
                var progressClass = getProgressBarClass(p.completamento);
                var scadenzaDisplay = p.scadenzaRendicontazione ? SOGESI_DATA.formatDate(p.scadenzaRendicontazione) : '—';

                return '\
                    <tr class="clickable" onclick="showPianoDetail(\'' + p.id + '\')">\
                        <td>\
                            <span style="font-family:monospace;font-size:var(--text-xs);font-weight:600;color:var(--primary-600);background:var(--primary-50);padding:2px 8px;border-radius:var(--radius-sm)">' + p.id + '</span>\
                        </td>\
                        <td>\
                            <div class="table-cell-main">' + p.titolo + '</div>\
                            <div class="table-cell-sub">' + p.azienda + '</div>\
                        </td>\
                        <td>\
                            <span class="chip">' + p.fondo + (p.conto ? ' · ' + p.conto.replace('Conto ', '') : '') + '</span>\
                        </td>\
                        <td>' + renderBadge(statoLabel, statoBadgeClass) + '</td>\
                        <td style="font-weight:600">' + (p.budgetApprovato > 0 ? SOGESI_DATA.formatCurrency(p.budgetApprovato) : '—') + '</td>\
                        <td style="min-width:140px">\
                            <div style="display:flex;align-items:center;gap:var(--space-2)">\
                                <div class="progress-bar" style="flex:1">\
                                    <div class="progress-bar-fill ' + progressClass + '" style="width:' + p.completamento + '%"></div>\
                                </div>\
                                <span style="font-size:var(--text-xs);font-weight:600;min-width:32px;text-align:right">' + p.completamento + '%</span>\
                            </div>\
                        </td>\
                        <td style="font-size:var(--text-sm);white-space:nowrap">' + scadenzaDisplay + '</td>\
                        <td>\
                            <div class="table-actions">\
                                <button class="table-action-btn" title="Visualizza" onclick="event.stopPropagation(); showPianoDetail(\'' + p.id + '\')">' + icon('eye') + '</button>\
                                <button class="table-action-btn" title="Modifica" onclick="event.stopPropagation(); showToast(\'Modifica piano in sviluppo\', \'info\')">' + icon('edit') + '</button>\
                            </div>\
                        </td>\
                    </tr>';
            }).join('');
        }

        var tableHTML = '\
            <div class="card animate-in">\
                <div class="card-header">\
                    <div>\
                        <div class="card-header-title">Tutti i Piani Formativi</div>\
                        <div class="card-header-subtitle">' + piani.length + ' piani nel sistema</div>\
                    </div>\
                    <button class="btn btn-ghost btn-sm" onclick="showToast(\'Export in corso...\', \'info\')">\
                        ' + icon('download') + ' Esporta\
                    </button>\
                </div>\
                <div class="card-body no-padding">\
                    <div class="table-container">\
                        <table class="data-table" id="piani-table">\
                            <thead>\
                                <tr>\
                                    <th>ID</th>\
                                    <th>Piano</th>\
                                    <th>Fondo</th>\
                                    <th>Stato</th>\
                                    <th>Budget</th>\
                                    <th>Completamento</th>\
                                    <th>Scadenza</th>\
                                    <th style="width:80px"></th>\
                                </tr>\
                            </thead>\
                            <tbody id="piani-tbody">\
                                ' + renderPianiRows(piani) + '\
                            </tbody>\
                        </table>\
                    </div>\
                </div>\
            </div>';

        container.innerHTML = headerHTML + statsHTML + tableHTML;
    }
};


/* ---------- DETAIL PANEL: Piano Formativo ---------- */
function showPianoDetail(pianoId) {
    var piano = SOGESI_DATA.piani.find(function(p) { return p.id === pianoId; });
    if (!piano) return;

    var statoLabel = SOGESI_DATA.getStatoLabel(piano.stato);
    var statoBadgeType = SOGESI_DATA.getStatoBadgeClass(piano.stato).replace('badge-', '');

    /* Progress ring */
    var progressRingHTML = renderProgressRing(piano.completamento, { size: 100, fontSize: 18 });

    /* Costi */
    var budgetUsedPct = piano.budgetApprovato > 0 ? Math.round((piano.costoSostenuto / piano.budgetApprovato) * 100) : 0;
    var budgetRimanente = piano.budgetApprovato - piano.costoSostenuto;
    var budgetProgressClass = budgetUsedPct >= 90 ? 'danger' : (budgetUsedPct >= 70 ? 'warning' : '');

    /* Corsi collegati */
    var corsiHTML = piano.corsi.map(function(c) {
        return '\
            <div style="display:flex;align-items:center;gap:var(--space-2);padding:var(--space-2) var(--space-3);background:var(--slate-50);border-radius:var(--radius-md);margin-bottom:var(--space-2)">\
                <span style="color:var(--primary-500)">' + icon('graduationCap') + '</span>\
                <span style="font-size:var(--text-sm);font-weight:500">' + c + '</span>\
            </div>';
    }).join('');

    /* Documentazione */
    var docCompletePct = piano.documentiTotali > 0 ? Math.round((piano.documentiCompleti / piano.documentiTotali) * 100) : 0;
    var docProgressClass = docCompletePct >= 90 ? 'success' : (docCompletePct >= 50 ? '' : 'warning');

    var body = '\
        <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-6)">\
            ' + renderBadge(statoLabel, statoBadgeType) + '\
            <span class="chip">' + piano.fondo + (piano.conto ? ' · ' + piano.conto : '') + '</span>\
        </div>\
        \
        <div style="display:flex;align-items:center;gap:var(--space-6);margin-bottom:var(--space-6);padding:var(--space-5);background:var(--slate-50);border-radius:var(--radius-lg)">\
            <div style="flex-shrink:0">' + progressRingHTML + '</div>\
            <div style="flex:1">\
                <div style="font-size:var(--text-sm);font-weight:600;margin-bottom:var(--space-2)">Avanzamento Complessivo</div>\
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3)">\
                    <div>\
                        <div style="font-size:var(--text-xs);color:var(--text-secondary)">Ore Erogate</div>\
                        <div style="font-size:var(--text-sm);font-weight:700">' + SOGESI_DATA.formatNumber(piano.oreErogate) + ' / ' + SOGESI_DATA.formatNumber(piano.oreFinanziate) + '</div>\
                    </div>\
                    <div>\
                        <div style="font-size:var(--text-xs);color:var(--text-secondary)">Partecipanti</div>\
                        <div style="font-size:var(--text-sm);font-weight:700">' + piano.partecipanti + '</div>\
                    </div>\
                </div>\
            </div>\
        </div>\
        \
        <div class="detail-section">\
            <div class="detail-section-title">Informazioni Piano</div>\
            <div class="detail-field">\
                <span class="detail-field-label">Azienda</span>\
                <span class="detail-field-value" style="cursor:pointer;color:var(--primary-600)" onclick="document.querySelector(\'.detail-panel-overlay\').remove(); showAziendaDetail(' + piano.aziendaId + ')">' + piano.azienda + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Data Inizio</span>\
                <span class="detail-field-value">' + SOGESI_DATA.formatDate(piano.dataInizio) + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Data Fine</span>\
                <span class="detail-field-value">' + SOGESI_DATA.formatDate(piano.dataFine) + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Scadenza Rendicontazione</span>\
                <span class="detail-field-value">' + SOGESI_DATA.formatDate(piano.scadenzaRendicontazione) + '</span>\
            </div>\
        </div>\
        \
        <div class="detail-section">\
            <div class="detail-section-title">Budget e Costi</div>\
            <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-2)">\
                <span style="font-size:var(--text-sm);font-weight:600">Costo sostenuto vs Budget</span>\
                <span style="font-size:var(--text-xs);color:var(--text-secondary)">' + budgetUsedPct + '%</span>\
            </div>\
            <div class="progress-bar" style="margin-bottom:var(--space-3)">\
                <div class="progress-bar-fill ' + budgetProgressClass + '" style="width:' + budgetUsedPct + '%"></div>\
            </div>\
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:var(--space-3);text-align:center">\
                <div style="padding:var(--space-3);background:var(--slate-50);border-radius:var(--radius-md)">\
                    <div style="font-size:var(--text-xs);color:var(--text-secondary)">Budget</div>\
                    <div style="font-size:var(--text-sm);font-weight:700">' + SOGESI_DATA.formatCurrency(piano.budgetApprovato) + '</div>\
                </div>\
                <div style="padding:var(--space-3);background:var(--slate-50);border-radius:var(--radius-md)">\
                    <div style="font-size:var(--text-xs);color:var(--text-secondary)">Sostenuto</div>\
                    <div style="font-size:var(--text-sm);font-weight:700;color:var(--orange-600)">' + SOGESI_DATA.formatCurrency(piano.costoSostenuto) + '</div>\
                </div>\
                <div style="padding:var(--space-3);background:var(--slate-50);border-radius:var(--radius-md)">\
                    <div style="font-size:var(--text-xs);color:var(--text-secondary)">Rimanente</div>\
                    <div style="font-size:var(--text-sm);font-weight:700;color:var(--emerald-600)">' + SOGESI_DATA.formatCurrency(budgetRimanente) + '</div>\
                </div>\
            </div>\
        </div>\
        \
        <div class="detail-section">\
            <div class="detail-section-title">Corsi Collegati (' + piano.corsi.length + ')</div>\
            ' + corsiHTML + '\
        </div>\
        \
        <div class="detail-section">\
            <div class="detail-section-title">Stato Documentazione</div>\
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-2)">\
                <span style="font-size:var(--text-sm);font-weight:600">Documenti completati</span>\
                <span style="font-size:var(--text-sm);font-weight:700">' + piano.documentiCompleti + ' / ' + piano.documentiTotali + '</span>\
            </div>\
            <div class="progress-bar" style="margin-bottom:var(--space-3)">\
                <div class="progress-bar-fill ' + docProgressClass + '" style="width:' + docCompletePct + '%"></div>\
            </div>\
            <div style="font-size:var(--text-xs);color:var(--text-secondary)">\
                ' + (piano.documentiTotali - piano.documentiCompleti > 0
                    ? (piano.documentiTotali - piano.documentiCompleti) + ' documenti ancora da completare'
                    : 'Tutta la documentazione è stata completata ' + icon('checkCircle')) + '\
            </div>\
        </div>\
        \
        <div style="display:flex;gap:var(--space-3);padding-top:var(--space-4);border-top:1px solid var(--border-light)">\
            <button class="btn btn-primary" onclick="document.querySelector(\'.detail-panel-overlay\').remove(); showToast(\'Funzione in sviluppo\', \'info\')">\
                ' + icon('edit') + ' Modifica Piano\
            </button>\
            <button class="btn btn-secondary" onclick="document.querySelector(\'.detail-panel-overlay\').remove(); navigateTo(\'rendicontazione\')">\
                ' + icon('clipboard') + ' Rendicontazione\
            </button>\
            <button class="btn btn-ghost" onclick="document.querySelector(\'.detail-panel-overlay\').remove()">\
                Chiudi\
            </button>\
        </div>';

    showDetailPanel({
        title: piano.titolo,
        body: body
    });
}


/* ---------- MODAL: Nuovo Piano Formativo ---------- */
function showNuovoPianoModal() {
    var wizardHTML = '\
        <div class="wizard-steps" style="margin-bottom:var(--space-8)">\
            <div class="wizard-step active">\
                <div class="wizard-step-number">1</div>\
                <div class="wizard-step-label">Dati Piano</div>\
            </div>\
            <div class="wizard-step">\
                <div class="wizard-step-number">2</div>\
                <div class="wizard-step-label">Azienda e Fondo</div>\
            </div>\
            <div class="wizard-step">\
                <div class="wizard-step-number">3</div>\
                <div class="wizard-step-label">Corsi</div>\
            </div>\
            <div class="wizard-step">\
                <div class="wizard-step-number">4</div>\
                <div class="wizard-step-label">Riepilogo</div>\
            </div>\
        </div>';

    var formBody = wizardHTML + '\
        <div class="form-group">\
            <label class="form-label">Titolo del Piano <span class="required">*</span></label>\
            <input type="text" class="form-input" placeholder="Es. Competenze Digitali per l\'Industria 4.0">\
        </div>\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">Azienda <span class="required">*</span></label>\
                <select class="form-select">\
                    <option value="">Seleziona azienda...</option>\
                    ' + SOGESI_DATA.aziende.map(function(az) {
                        return '<option value="' + az.id + '">' + az.ragioneSociale + '</option>';
                    }).join('') + '\
                </select>\
            </div>\
            <div class="form-group">\
                <label class="form-label">Fondo <span class="required">*</span></label>\
                <select class="form-select">\
                    <option value="">Seleziona fondo...</option>\
                    <option value="fondimpresa-cf">Fondimpresa — Conto Formazione</option>\
                    <option value="fondimpresa-cs">Fondimpresa — Conto Sistema</option>\
                    <option value="fondirigenti">Fondirigenti</option>\
                    <option value="fnc">Fondo Nuove Competenze</option>\
                    <option value="bandi">Bandi Regionali</option>\
                </select>\
            </div>\
        </div>\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">Data Inizio <span class="required">*</span></label>\
                <input type="date" class="form-input" value="2026-08-01">\
            </div>\
            <div class="form-group">\
                <label class="form-label">Data Fine <span class="required">*</span></label>\
                <input type="date" class="form-input" value="2027-01-31">\
            </div>\
        </div>\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">Budget Previsto</label>\
                <input type="number" class="form-input" placeholder="Es. 25000">\
                <div class="form-hint">Importo in euro, verrà confermato dopo approvazione</div>\
            </div>\
            <div class="form-group">\
                <label class="form-label">Ore Finanziate Previste</label>\
                <input type="number" class="form-input" placeholder="Es. 480">\
            </div>\
        </div>\
        <div class="form-group">\
            <label class="form-label">N° Partecipanti Previsti</label>\
            <input type="number" class="form-input" placeholder="Es. 30" style="max-width:200px">\
        </div>\
        <div class="form-group">\
            <label class="form-label">Note</label>\
            <textarea class="form-textarea" placeholder="Obiettivi formativi, dettagli aggiuntivi..." rows="3"></textarea>\
        </div>';

    showModal({
        title: 'Nuovo Piano Formativo',
        size: 'lg',
        body: formBody,
        footer: '\
            <button class="btn btn-ghost" onclick="this.closest(\'.modal-overlay\').remove()">Annulla</button>\
            <button class="btn btn-primary" onclick="this.closest(\'.modal-overlay\').remove(); showToast(\'Piano formativo creato con successo — In attesa di approvazione\', \'success\')">\
                ' + icon('check') + ' Crea Piano\
            </button>'
    });
}
