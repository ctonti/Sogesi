/* ============================================================
   SOGESI — Pagina Aziende Clienti
   Gestione anagrafica aziende, fondi e progetti
   ============================================================ */

window.APP_PAGES['aziende'] = {
    title: 'Aziende',
    render: function(container) {
        var aziende = SOGESI_DATA.aziende;

        /* ---------- Calcolo totali fondi per azienda ---------- */
        function getTotaleFondi(az) {
            return az.fondi.reduce(function(sum, f) { return sum + f.disponibile; }, 0);
        }

        /* ---------- Page Header ---------- */
        var headerHTML = '\
            <div class="page-header-row">\
                <div>\
                    <h1 class="page-title">Aziende Clienti</h1>\
                    <p class="page-subtitle">198 aziende gestite</p>\
                </div>\
                <button class="btn btn-primary" onclick="showNuovaAziendaModal()">\
                    ' + icon('plus') + ' Nuova Azienda\
                </button>\
            </div>';

        /* ---------- Filter Bar ---------- */
        var filterHTML = '\
            <div class="filter-bar">\
                <span class="filter-bar-label">' + icon('filter') + ' Filtri</span>\
                <input type="text" class="form-input" id="aziende-search" placeholder="Cerca ragione sociale, P.IVA..." style="min-width:220px;max-width:260px">\
                <select class="form-select" id="aziende-filter-tipo">\
                    <option value="">Tipo Gestione: Tutti</option>\
                    <option value="paghe">Solo Paghe</option>\
                    <option value="formazione">Solo Formazione</option>\
                    <option value="entrambi">Paghe + Formazione</option>\
                </select>\
                <select class="form-select" id="aziende-filter-fondo">\
                    <option value="">Fondo: Tutti</option>\
                    <option value="Fondimpresa">Fondimpresa</option>\
                    <option value="Fondirigenti">Fondirigenti</option>\
                </select>\
                <select class="form-select" id="aziende-filter-stato">\
                    <option value="">Stato: Tutti</option>\
                    <option value="attivo">Attivo</option>\
                    <option value="sospeso">Sospeso</option>\
                </select>\
            </div>';

        /* ---------- Data Table ---------- */
        function renderAziendeRows(list) {
            if (list.length === 0) {
                return '<tr><td colspan="8" style="text-align:center;padding:var(--space-8)">' +
                    renderEmptyState({ icon: 'building', title: 'Nessuna azienda trovata', text: 'Prova a modificare i filtri di ricerca.' }) +
                    '</td></tr>';
            }
            return list.map(function(az) {
                var totFondi = getTotaleFondi(az);
                var tipoLabel = SOGESI_DATA.getTipoGestioneLabel(az.tipoGestione);
                var tipoBadgeClass = SOGESI_DATA.getTipoGestioneBadgeClass(az.tipoGestione);
                var statoLabel = SOGESI_DATA.getStatoLabel(az.stato);
                var statoBadgeClass = SOGESI_DATA.getStatoBadgeClass(az.stato);

                return '\
                    <tr class="clickable" onclick="showAziendaDetail(' + az.id + ')">\
                        <td>\
                            <div class="table-cell-main">' + az.ragioneSociale + '</div>\
                            <div class="table-cell-sub">P.IVA ' + az.piva + '</div>\
                        </td>\
                        <td>' + az.settore + '</td>\
                        <td>' + renderBadge(tipoLabel, tipoBadgeClass.replace('badge-', '')) + '</td>\
                        <td style="text-align:center;font-weight:600">' + az.dipendenti + '</td>\
                        <td style="text-align:center">\
                            <span style="font-weight:700;color:' + (az.progettiAttivi > 0 ? 'var(--primary-600)' : 'var(--text-secondary)') + '">' + az.progettiAttivi + '</span>\
                        </td>\
                        <td style="font-weight:600;color:var(--emerald-600)">' + SOGESI_DATA.formatCurrency(totFondi) + '</td>\
                        <td>' + renderBadge(statoLabel, statoBadgeClass.replace('badge-', '')) + '</td>\
                        <td>\
                            <div class="table-actions">\
                                <button class="table-action-btn" title="Visualizza" onclick="event.stopPropagation(); showAziendaDetail(' + az.id + ')">' + icon('eye') + '</button>\
                                <button class="table-action-btn" title="Modifica" onclick="event.stopPropagation(); showToast(\'Modifica azienda in sviluppo\', \'info\')">' + icon('edit') + '</button>\
                            </div>\
                        </td>\
                    </tr>';
            }).join('');
        }

        var tableHTML = '\
            <div class="card animate-in">\
                <div class="card-header">\
                    <div>\
                        <div class="card-header-title">Elenco Aziende</div>\
                        <div class="card-header-subtitle">' + aziende.length + ' aziende nel database demo</div>\
                    </div>\
                    <button class="btn btn-ghost btn-sm" onclick="showToast(\'Export in corso...\', \'info\')">\
                        ' + icon('download') + ' Esporta\
                    </button>\
                </div>\
                <div class="card-body no-padding">\
                    <div class="table-container">\
                        <table class="data-table" id="aziende-table">\
                            <thead>\
                                <tr>\
                                    <th>Ragione Sociale</th>\
                                    <th>Settore</th>\
                                    <th>Tipo Gestione</th>\
                                    <th style="text-align:center">Dipendenti</th>\
                                    <th style="text-align:center">Progetti Attivi</th>\
                                    <th>Fondi Disponibili</th>\
                                    <th>Stato</th>\
                                    <th style="width:80px"></th>\
                                </tr>\
                            </thead>\
                            <tbody id="aziende-tbody">\
                                ' + renderAziendeRows(aziende) + '\
                            </tbody>\
                        </table>\
                    </div>\
                </div>\
            </div>';

        container.innerHTML = headerHTML + filterHTML + tableHTML;

        /* ---------- Filter Logic ---------- */
        function applyFilters() {
            var searchVal = document.getElementById('aziende-search').value.toLowerCase();
            var tipoVal = document.getElementById('aziende-filter-tipo').value;
            var fondoVal = document.getElementById('aziende-filter-fondo').value;
            var statoVal = document.getElementById('aziende-filter-stato').value;

            var filtered = aziende.filter(function(az) {
                var matchSearch = !searchVal ||
                    az.ragioneSociale.toLowerCase().indexOf(searchVal) >= 0 ||
                    az.piva.indexOf(searchVal) >= 0 ||
                    az.settore.toLowerCase().indexOf(searchVal) >= 0;
                var matchTipo = !tipoVal || az.tipoGestione === tipoVal;
                var matchFondo = !fondoVal || az.fondi.some(function(f) { return f.nome === fondoVal; });
                var matchStato = !statoVal || az.stato === statoVal;
                return matchSearch && matchTipo && matchFondo && matchStato;
            });

            var tbody = document.getElementById('aziende-tbody');
            if (tbody) tbody.innerHTML = renderAziendeRows(filtered);
        }

        document.getElementById('aziende-search').addEventListener('input', applyFilters);
        document.getElementById('aziende-filter-tipo').addEventListener('change', applyFilters);
        document.getElementById('aziende-filter-fondo').addEventListener('change', applyFilters);
        document.getElementById('aziende-filter-stato').addEventListener('change', applyFilters);
    }
};


/* ---------- DETAIL PANEL ---------- */
function showAziendaDetail(id) {
    var az = SOGESI_DATA.getAzienda(id);
    if (!az) return;

    var tipoLabel = SOGESI_DATA.getTipoGestioneLabel(az.tipoGestione);
    var tipoBadge = renderBadge(tipoLabel, SOGESI_DATA.getTipoGestioneBadgeClass(az.tipoGestione).replace('badge-', ''));
    var statoBadge = renderBadge(SOGESI_DATA.getStatoLabel(az.stato), SOGESI_DATA.getStatoBadgeClass(az.stato).replace('badge-', ''));

    /* Fondi con barre progresso */
    var fondiHTML = az.fondi.map(function(f) {
        var totale = f.disponibile + f.utilizzato;
        var pctUsato = totale > 0 ? Math.round((f.utilizzato / totale) * 100) : 0;
        var progressClass = pctUsato >= 85 ? 'danger' : (pctUsato >= 60 ? 'warning' : '');

        return '\
            <div style="margin-bottom:var(--space-4)">\
                <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-1)">\
                    <span style="font-size:var(--text-sm);font-weight:600">' + f.nome + (f.conto ? ' — ' + f.conto : '') + '</span>\
                    <span style="font-size:var(--text-xs);color:var(--text-secondary)">' + pctUsato + '% utilizzato</span>\
                </div>\
                <div class="progress-bar">\
                    <div class="progress-bar-fill ' + progressClass + '" style="width:' + pctUsato + '%"></div>\
                </div>\
                <div style="display:flex;justify-content:space-between;margin-top:var(--space-1);font-size:var(--text-xs);color:var(--text-secondary)">\
                    <span>Disponibile: <strong style="color:var(--emerald-600)">' + SOGESI_DATA.formatCurrency(f.disponibile) + '</strong></span>\
                    <span>Utilizzato: ' + SOGESI_DATA.formatCurrency(f.utilizzato) + '</span>\
                </div>\
            </div>';
    }).join('');

    /* Piani collegati */
    var pianiAz = SOGESI_DATA.getPianiByAzienda(id);

    var body = '\
        <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-6)">\
            ' + statoBadge + '\
            ' + tipoBadge + '\
        </div>\
        \
        <div class="detail-section">\
            <div class="detail-section-title">Anagrafica</div>\
            <div class="detail-field">\
                <span class="detail-field-label">Partita IVA</span>\
                <span class="detail-field-value">' + az.piva + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Codice Fiscale</span>\
                <span class="detail-field-value">' + az.codiceFiscale + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Codice ATECO</span>\
                <span class="detail-field-value">' + az.ateco + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Settore</span>\
                <span class="detail-field-value">' + az.settore + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Dimensione</span>\
                <span class="detail-field-value">' + az.dimensione + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Dipendenti</span>\
                <span class="detail-field-value">' + az.dipendenti + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Sede Legale</span>\
                <span class="detail-field-value" style="max-width:280px;text-align:right">' + az.sedeLegale + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Referente</span>\
                <span class="detail-field-value">' + az.referente + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Email</span>\
                <span class="detail-field-value">' + az.email + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">PEC</span>\
                <span class="detail-field-value">' + az.pec + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Telefono</span>\
                <span class="detail-field-value">' + az.telefono + '</span>\
            </div>\
            <div class="detail-field">\
                <span class="detail-field-label">Ultimo Aggiornamento</span>\
                <span class="detail-field-value">' + SOGESI_DATA.formatDate(az.ultimoAggiornamento) + '</span>\
            </div>\
        </div>\
        \
        <div class="detail-section">\
            <div class="detail-section-title">Fondi Interprofessionali</div>\
            ' + fondiHTML + '\
        </div>\
        \
        <div class="detail-section">\
            <div class="detail-section-title">Storico Progetti</div>\
            <div style="display:flex;gap:var(--space-6);margin-bottom:var(--space-4)">\
                <div style="text-align:center;flex:1;padding:var(--space-4);background:var(--slate-50);border-radius:var(--radius-md)">\
                    <div style="font-size:var(--text-2xl);font-weight:800;color:var(--primary-600)">' + az.progettiAttivi + '</div>\
                    <div style="font-size:var(--text-xs);color:var(--text-secondary);margin-top:var(--space-1)">Attivi</div>\
                </div>\
                <div style="text-align:center;flex:1;padding:var(--space-4);background:var(--slate-50);border-radius:var(--radius-md)">\
                    <div style="font-size:var(--text-2xl);font-weight:800;color:var(--text-primary)">' + az.progettiTotali + '</div>\
                    <div style="font-size:var(--text-xs);color:var(--text-secondary);margin-top:var(--space-1)">Totali</div>\
                </div>\
            </div>\
            ' + (pianiAz.length > 0 ? pianiAz.map(function(p) {
                return '\
                    <div style="display:flex;align-items:center;justify-content:space-between;padding:var(--space-3);background:var(--slate-50);border-radius:var(--radius-md);margin-bottom:var(--space-2);cursor:pointer" onclick="document.querySelector(\'.detail-panel-overlay\').remove(); showPianoDetail(\'' + p.id + '\')">\
                        <div>\
                            <div style="font-size:var(--text-sm);font-weight:600">' + p.titolo + '</div>\
                            <div style="font-size:var(--text-xs);color:var(--text-secondary)">' + p.id + ' · ' + p.fondo + '</div>\
                        </div>\
                        <div style="display:flex;align-items:center;gap:var(--space-2)">\
                            ' + renderBadge(SOGESI_DATA.getStatoLabel(p.stato), SOGESI_DATA.getStatoBadgeClass(p.stato).replace('badge-', '')) + '\
                            <span style="color:var(--slate-400)">' + icon('arrowRight') + '</span>\
                        </div>\
                    </div>';
            }).join('') : '<p style="font-size:var(--text-sm);color:var(--text-secondary)">Nessun piano formativo associato.</p>') + '\
        </div>\
        \
        <div style="display:flex;gap:var(--space-3);padding-top:var(--space-4);border-top:1px solid var(--border-light)">\
            <button class="btn btn-primary" onclick="document.querySelector(\'.detail-panel-overlay\').remove(); showToast(\'Funzione in sviluppo\', \'info\')">\
                ' + icon('edit') + ' Modifica\
            </button>\
            <button class="btn btn-ghost" onclick="document.querySelector(\'.detail-panel-overlay\').remove()">\
                Chiudi\
            </button>\
        </div>';

    showDetailPanel({
        title: az.ragioneSociale,
        body: body
    });
}


/* ---------- MODAL: Nuova Azienda ---------- */
function showNuovaAziendaModal() {
    var formBody = '\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">Ragione Sociale <span class="required">*</span></label>\
                <input type="text" class="form-input" placeholder="Es. Nuova Azienda S.r.l." id="new-az-nome">\
            </div>\
            <div class="form-group">\
                <label class="form-label">Partita IVA <span class="required">*</span></label>\
                <input type="text" class="form-input" placeholder="12345678901" id="new-az-piva">\
            </div>\
        </div>\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">Codice ATECO</label>\
                <input type="text" class="form-input" placeholder="Es. 28.29.10">\
            </div>\
            <div class="form-group">\
                <label class="form-label">Settore</label>\
                <select class="form-select">\
                    <option value="">Seleziona settore...</option>\
                    <option>Meccanica industriale</option>\
                    <option>Edilizia</option>\
                    <option>Alimentare</option>\
                    <option>Tecnologia</option>\
                    <option>Trasporti e Logistica</option>\
                    <option>Servizi professionali</option>\
                    <option>Farmaceutico</option>\
                    <option>Servizi sociali</option>\
                    <option>Metalmeccanico</option>\
                    <option>Sanitario</option>\
                    <option>Elettronica</option>\
                    <option>Agricoltura</option>\
                </select>\
            </div>\
        </div>\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">Tipo Gestione <span class="required">*</span></label>\
                <select class="form-select">\
                    <option value="">Seleziona...</option>\
                    <option value="paghe">Solo Paghe</option>\
                    <option value="formazione">Solo Formazione</option>\
                    <option value="entrambi">Paghe + Formazione</option>\
                </select>\
            </div>\
            <div class="form-group">\
                <label class="form-label">N° Dipendenti</label>\
                <input type="number" class="form-input" placeholder="Es. 50">\
            </div>\
        </div>\
        <div class="form-group">\
            <label class="form-label">Sede Legale</label>\
            <input type="text" class="form-input" placeholder="Via, CAP, Città (Prov.)">\
        </div>\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">Referente aziendale</label>\
                <input type="text" class="form-input" placeholder="Nome e cognome">\
            </div>\
            <div class="form-group">\
                <label class="form-label">Email</label>\
                <input type="email" class="form-input" placeholder="info@azienda.it">\
            </div>\
        </div>\
        <div class="form-row">\
            <div class="form-group">\
                <label class="form-label">PEC</label>\
                <input type="email" class="form-input" placeholder="azienda@pec.it">\
            </div>\
            <div class="form-group">\
                <label class="form-label">Telefono</label>\
                <input type="tel" class="form-input" placeholder="+39 ...">\
            </div>\
        </div>\
        <div class="form-group">\
            <label class="form-label">Note</label>\
            <textarea class="form-textarea" placeholder="Note aggiuntive..." rows="3"></textarea>\
        </div>';

    showModal({
        title: 'Registra Nuova Azienda',
        size: 'lg',
        body: formBody,
        footer: '\
            <button class="btn btn-ghost" onclick="this.closest(\'.modal-overlay\').remove()">Annulla</button>\
            <button class="btn btn-primary" onclick="this.closest(\'.modal-overlay\').remove(); showToast(\'Azienda registrata con successo\', \'success\')">\
                ' + icon('check') + ' Salva Azienda\
            </button>'
    });
}
