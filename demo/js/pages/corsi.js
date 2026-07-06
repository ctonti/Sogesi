/* ============================================================
   SOGESI — Pagina Catalogo Corsi
   Gestione corsi, edizioni e registro presenze
   ============================================================ */

window.APP_PAGES['corsi'] = {
    title: 'Catalogo Corsi',

    render: function (container) {
        var corsi = SOGESI_DATA.corsi;
        var categorie = [];
        corsi.forEach(function (c) {
            if (categorie.indexOf(c.categoria) === -1) categorie.push(c.categoria);
        });

        container.innerHTML =
            '<div class="page-header-row">' +
                '<div>' +
                    '<h1 class="page-title">Catalogo Corsi</h1>' +
                    '<p class="page-subtitle">Gestione corsi, edizioni e iscrizioni</p>' +
                '</div>' +
                '<button class="btn btn-primary" onclick="showNuovoCorsoModal()">' +
                    icon('plus') + ' Nuovo Corso' +
                '</button>' +
            '</div>' +

            /* ---------- FILTER BAR ---------- */
            '<div class="filter-bar">' +
                '<span class="filter-bar-label">' + icon('filter') + ' Filtra</span>' +
                '<input class="form-input" type="text" id="corsi-search" placeholder="Cerca corso…" oninput="filterCorsi()">' +
                '<select class="form-select" id="corsi-categoria" onchange="filterCorsi()">' +
                    '<option value="">Tutte le categorie</option>' +
                    categorie.map(function (cat) {
                        return '<option value="' + cat + '">' + cat + '</option>';
                    }).join('') +
                '</select>' +
                '<select class="form-select" id="corsi-modalita" onchange="filterCorsi()">' +
                    '<option value="">Tutte le modalità</option>' +
                    '<option value="aula">Aula</option>' +
                    '<option value="streaming">Streaming</option>' +
                    '<option value="elearning">E-Learning</option>' +
                '</select>' +
                '<select class="form-select" id="corsi-stato" onchange="filterCorsi()">' +
                    '<option value="">Tutti gli stati</option>' +
                    '<option value="in_corso">In corso</option>' +
                    '<option value="pianificato">Pianificato</option>' +
                    '<option value="completato">Completato</option>' +
                '</select>' +
            '</div>' +

            /* ---------- CARDS GRID ---------- */
            '<div class="content-grid cols-3" id="corsi-grid">' +
                renderCorsiCards(corsi) +
            '</div>';
    }
};

/* ===================== RENDER CARDS ===================== */
function renderCorsiCards(corsi) {
    if (!corsi.length) {
        return renderEmptyState({
            icon: 'graduationCap',
            title: 'Nessun corso trovato',
            text: 'Modifica i filtri o aggiungi un nuovo corso.'
        });
    }

    return corsi.map(function (corso, idx) {
        var modalitaLabel = corso.modalita === 'elearning' ? 'E-Learning'
            : corso.modalita.charAt(0).toUpperCase() + corso.modalita.slice(1);

        var modalitaBadge = corso.modalita === 'aula' ? 'primary'
            : corso.modalita === 'streaming' ? 'info' : 'success';

        return '<div class="card animate-in" style="cursor:pointer;animation-delay:' + (idx * 0.04) + 's" onclick="showCorsoDetail(' + corso.id + ')">' +
            '<div class="card-body">' +
                /* Category chip */
                '<div style="margin-bottom:var(--space-3)">' +
                    renderBadge(corso.categoria, 'neutral') +
                '</div>' +

                /* Title */
                '<div class="font-semibold" style="margin-bottom:var(--space-1);line-height:1.4">' + corso.titolo + '</div>' +

                /* Instructor */
                '<div class="text-secondary text-sm" style="margin-bottom:var(--space-4)">' + corso.docente + '</div>' +

                /* Duration + Modality */
                '<div class="flex items-center gap-2" style="margin-bottom:var(--space-3);flex-wrap:wrap">' +
                    '<span class="badge badge-neutral" style="gap:4px">' + icon('clock') + ' ' + corso.durata + ' ore</span>' +
                    renderBadge(modalitaLabel, modalitaBadge) +
                '</div>' +

                /* Participants */
                '<div class="flex items-center gap-2 text-sm text-secondary" style="margin-bottom:var(--space-3)">' +
                    '<span style="display:inline-flex;width:16px;height:16px">' + icon('users') + '</span>' +
                    corso.partecipanti + ' partecipanti' +
                '</div>' +

                /* Status badge */
                '<div>' +
                    renderBadge(SOGESI_DATA.getStatoLabel(corso.stato), SOGESI_DATA.getStatoBadgeClass(corso.stato).replace('badge-', '')) +
                '</div>' +
            '</div>' +
        '</div>';
    }).join('');
}

/* ===================== FILTER LOGIC ===================== */
function filterCorsi() {
    var search = document.getElementById('corsi-search').value.toLowerCase();
    var cat = document.getElementById('corsi-categoria').value;
    var mod = document.getElementById('corsi-modalita').value;
    var stato = document.getElementById('corsi-stato').value;

    var filtered = SOGESI_DATA.corsi.filter(function (c) {
        if (search && c.titolo.toLowerCase().indexOf(search) === -1 && c.docente.toLowerCase().indexOf(search) === -1) return false;
        if (cat && c.categoria !== cat) return false;
        if (mod && c.modalita !== mod) return false;
        if (stato && c.stato !== stato) return false;
        return true;
    });

    document.getElementById('corsi-grid').innerHTML = renderCorsiCards(filtered);
}

/* ===================== DETAIL PANEL ===================== */
function showCorsoDetail(id) {
    var corso = SOGESI_DATA.corsi.find(function (c) { return c.id === id; });
    if (!corso) return;

    var modalitaLabel = corso.modalita === 'elearning' ? 'E-Learning'
        : corso.modalita.charAt(0).toUpperCase() + corso.modalita.slice(1);
    var modalitaBadge = corso.modalita === 'aula' ? 'primary'
        : corso.modalita === 'streaming' ? 'info' : 'success';

    /* Fake edition data */
    var edizione = {
        codice: 'ED-' + corso.id + '-2026A',
        dataInizio: '12 Mar 2026',
        dataFine: '18 Giu 2026',
        orario: '09:00 – 13:00',
        giornata: 'Mercoledì',
        sede: corso.modalita === 'aula' ? 'Aula Magna — Via Innovazione 5, Padova'
            : corso.modalita === 'streaming' ? 'Microsoft Teams (link dedicato)' : 'Piattaforma LMS SOGESI'
    };

    /* Fake attendance register */
    var registroPresenze = [
        { nome: 'Rossi Mario', data1: '✅', data2: '✅', data3: '✅', data4: '⚠️', ore: 14, stato: 'regolare' },
        { nome: 'Bianchi Anna', data1: '✅', data2: '✅', data3: '✅', data4: '✅', ore: 16, stato: 'regolare' },
        { nome: 'Verdi Giuseppe', data1: '✅', data2: '✅', data3: '❌', data4: '✅', ore: 12, stato: 'attenzione' },
        { nome: 'Ferrari Laura', data1: '✅', data2: '⚠️', data3: '✅', data4: '✅', ore: 14, stato: 'regolare' },
        { nome: 'Colombo Marco', data1: '❌', data2: '❌', data3: '✅', data4: '✅', ore: 8, stato: 'critico' },
        { nome: 'Romano Silvia', data1: '✅', data2: '✅', data3: '✅', data4: '✅', ore: 16, stato: 'regolare' }
    ];

    var body =
        /* ---- Top badges ---- */
        '<div class="flex items-center gap-2 mb-4" style="flex-wrap:wrap">' +
            renderBadge(corso.categoria, 'neutral') +
            renderBadge(modalitaLabel, modalitaBadge) +
            renderBadge(SOGESI_DATA.getStatoLabel(corso.stato), SOGESI_DATA.getStatoBadgeClass(corso.stato).replace('badge-', '')) +
        '</div>' +

        /* ---- Course info ---- */
        '<div class="detail-section">' +
            '<div class="detail-section-title">Informazioni Corso</div>' +
            '<div class="detail-field"><span class="detail-field-label">Docente</span><span class="detail-field-value">' + corso.docente + '</span></div>' +
            '<div class="detail-field"><span class="detail-field-label">Durata</span><span class="detail-field-value">' + corso.durata + ' ore</span></div>' +
            '<div class="detail-field"><span class="detail-field-label">Partecipanti</span><span class="detail-field-value">' + corso.partecipanti + '</span></div>' +
            '<div class="detail-field"><span class="detail-field-label">Modalità</span><span class="detail-field-value">' + modalitaLabel + '</span></div>' +
        '</div>' +

        /* ---- Edition details ---- */
        '<div class="detail-section">' +
            '<div class="detail-section-title">Dettagli Edizione</div>' +
            '<div class="detail-field"><span class="detail-field-label">Codice Edizione</span><span class="detail-field-value">' + edizione.codice + '</span></div>' +
            '<div class="detail-field"><span class="detail-field-label">Periodo</span><span class="detail-field-value">' + edizione.dataInizio + ' — ' + edizione.dataFine + '</span></div>' +
            '<div class="detail-field"><span class="detail-field-label">Orario</span><span class="detail-field-value">' + edizione.orario + '</span></div>' +
            '<div class="detail-field"><span class="detail-field-label">Giornata</span><span class="detail-field-value">' + edizione.giornata + '</span></div>' +
            '<div class="detail-field"><span class="detail-field-label">Sede</span><span class="detail-field-value" style="max-width:260px;text-align:right">' + edizione.sede + '</span></div>' +
        '</div>' +

        /* ---- Attendance register ---- */
        '<div class="detail-section">' +
            '<div class="detail-section-title">Registro Presenze (estratto)</div>' +
            '<div class="table-container">' +
                '<table class="data-table">' +
                    '<thead><tr>' +
                        '<th>Partecipante</th>' +
                        '<th style="text-align:center">12/03</th>' +
                        '<th style="text-align:center">19/03</th>' +
                        '<th style="text-align:center">26/03</th>' +
                        '<th style="text-align:center">02/04</th>' +
                        '<th style="text-align:center">Ore</th>' +
                        '<th>Stato</th>' +
                    '</tr></thead>' +
                    '<tbody>' +
                        registroPresenze.map(function (r) {
                            var statoBadge = r.stato === 'regolare' ? 'success'
                                : r.stato === 'attenzione' ? 'warning' : 'error';
                            var statoLabel = r.stato === 'regolare' ? 'Regolare'
                                : r.stato === 'attenzione' ? 'Attenzione' : 'Critico';
                            return '<tr>' +
                                '<td class="table-cell-main">' + r.nome + '</td>' +
                                '<td style="text-align:center">' + r.data1 + '</td>' +
                                '<td style="text-align:center">' + r.data2 + '</td>' +
                                '<td style="text-align:center">' + r.data3 + '</td>' +
                                '<td style="text-align:center">' + r.data4 + '</td>' +
                                '<td style="text-align:center;font-weight:600">' + r.ore + 'h</td>' +
                                '<td>' + renderBadge(statoLabel, statoBadge) + '</td>' +
                            '</tr>';
                        }).join('') +
                    '</tbody>' +
                '</table>' +
            '</div>' +
        '</div>' +

        /* ---- Actions ---- */
        '<div class="flex gap-3 mt-6">' +
            '<button class="btn btn-primary" onclick="showToast(\'Registro presenze esportato in PDF\', \'success\')">' + icon('download') + ' Esporta Registro</button>' +
            '<button class="btn btn-ghost" onclick="showToast(\'Modifica corso aperta\', \'info\')">' + icon('edit') + ' Modifica</button>' +
        '</div>';

    showDetailPanel({
        title: corso.titolo,
        body: body
    });
}

/* ===================== NUOVO CORSO MODAL ===================== */
function showNuovoCorsoModal() {
    var body =
        '<form onsubmit="handleNuovoCorso(event)">' +
            '<div class="form-group">' +
                '<label class="form-label">Titolo Corso <span class="required">*</span></label>' +
                '<input class="form-input" type="text" placeholder="es. Cybersecurity Avanzata" required>' +
            '</div>' +
            '<div class="form-row">' +
                '<div class="form-group" style="flex:1">' +
                    '<label class="form-label">Categoria <span class="required">*</span></label>' +
                    '<select class="form-select" required>' +
                        '<option value="">Seleziona…</option>' +
                        '<option>Digitale</option>' +
                        '<option>Management</option>' +
                        '<option>Sicurezza</option>' +
                        '<option>Operations</option>' +
                        '<option>Qualità</option>' +
                        '<option>Tecnico</option>' +
                        '<option>Innovazione</option>' +
                    '</select>' +
                '</div>' +
                '<div class="form-group" style="flex:1">' +
                    '<label class="form-label">Durata (ore) <span class="required">*</span></label>' +
                    '<input class="form-input" type="number" min="4" max="200" placeholder="es. 40" required>' +
                '</div>' +
            '</div>' +
            '<div class="form-row">' +
                '<div class="form-group" style="flex:1">' +
                    '<label class="form-label">Modalità <span class="required">*</span></label>' +
                    '<select class="form-select" required>' +
                        '<option value="">Seleziona…</option>' +
                        '<option value="aula">Aula</option>' +
                        '<option value="streaming">Streaming</option>' +
                        '<option value="elearning">E-Learning</option>' +
                    '</select>' +
                '</div>' +
                '<div class="form-group" style="flex:1">' +
                    '<label class="form-label">Stato</label>' +
                    '<select class="form-select">' +
                        '<option value="pianificato">Pianificato</option>' +
                        '<option value="in_corso">In corso</option>' +
                    '</select>' +
                '</div>' +
            '</div>' +
            '<div class="form-group">' +
                '<label class="form-label">Docente <span class="required">*</span></label>' +
                '<input class="form-input" type="text" placeholder="es. Prof. Marco Rossi" required>' +
            '</div>' +
            '<div class="form-group">' +
                '<label class="form-label">Descrizione</label>' +
                '<textarea class="form-textarea" rows="3" placeholder="Breve descrizione del corso…"></textarea>' +
            '</div>' +
        '</form>';

    showModal({
        title: 'Nuovo Corso',
        body: body,
        footer:
            '<button class="btn btn-ghost" onclick="this.closest(\'.modal-overlay\').remove()">Annulla</button> ' +
            '<button class="btn btn-primary" onclick="handleNuovoCorso(event)"><span style="display:inline-flex;width:16px;height:16px">' + icon('plus') + '</span> Crea Corso</button>'
    });
}

function handleNuovoCorso(event) {
    if (event) event.preventDefault();
    var overlay = document.querySelector('.modal-overlay');
    if (overlay) overlay.remove();
    showToast('Corso creato con successo!', 'success');
}
