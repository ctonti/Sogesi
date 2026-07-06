/* ============================================================
   SOGESI — Mock Data
   Dati di esempio realistici per la demo interattiva
   ============================================================ */

window.SOGESI_DATA = {

    /* ---------- UTENTE CORRENTE ---------- */
    currentUser: {
        name: 'Marco Bianchi',
        initials: 'MB',
        role: 'Amministratore',
        email: 'marco.bianchi@sogesi.it'
    },

    /* ---------- AZIENDE ---------- */
    aziende: [
        {
            id: 1,
            ragioneSociale: 'Tecnoservice Italia S.r.l.',
            piva: '02345678901',
            codiceFiscale: '02345678901',
            ateco: '28.29.10',
            settore: 'Meccanica industriale',
            dimensione: 'Media impresa',
            dipendenti: 145,
            sedeLegale: 'Via Industriale 22, 35010 Padova (PD)',
            telefono: '+39 049 876 5432',
            email: 'info@tecnoservice.it',
            pec: 'tecnoservice@pec.it',
            referente: 'Dott.ssa Elena Ricci',
            tipoGestione: 'entrambi',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 28500, utilizzato: 18200 },
                { nome: 'Fondirigenti', disponibile: 12000, utilizzato: 4500 }
            ],
            progettiAttivi: 3,
            progettiTotali: 12,
            ultimoAggiornamento: '2026-07-03'
        },
        {
            id: 2,
            ragioneSociale: 'Meridiana Costruzioni S.p.A.',
            piva: '03456789012',
            codiceFiscale: '03456789012',
            ateco: '41.20.00',
            settore: 'Edilizia',
            dimensione: 'Grande impresa',
            dipendenti: 320,
            sedeLegale: 'Viale Europa 15, 37100 Verona (VR)',
            telefono: '+39 045 678 9012',
            email: 'info@meridiana-costruzioni.it',
            pec: 'meridiana@pec.it',
            referente: 'Ing. Paolo Colombo',
            tipoGestione: 'formazione',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Sistema', disponibile: 0, utilizzato: 45000 },
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 32100, utilizzato: 28900 }
            ],
            progettiAttivi: 4,
            progettiTotali: 18,
            ultimoAggiornamento: '2026-07-05'
        },
        {
            id: 3,
            ragioneSociale: 'Adriatica Food S.r.l.',
            piva: '04567890123',
            codiceFiscale: '04567890123',
            ateco: '10.71.10',
            settore: 'Alimentare',
            dimensione: 'Piccola impresa',
            dipendenti: 48,
            sedeLegale: 'Via del Porto 8, 30015 Chioggia (VE)',
            telefono: '+39 041 234 5678',
            email: 'info@adriaticafood.it',
            pec: 'adriaticafood@pec.it',
            referente: 'Sig. Antonio Ferraro',
            tipoGestione: 'paghe',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 8400, utilizzato: 3200 }
            ],
            progettiAttivi: 0,
            progettiTotali: 3,
            ultimoAggiornamento: '2026-06-28'
        },
        {
            id: 4,
            ragioneSociale: 'GreenTech Solutions S.r.l.',
            piva: '05678901234',
            codiceFiscale: '05678901234',
            ateco: '62.01.00',
            settore: 'Tecnologia',
            dimensione: 'Piccola impresa',
            dipendenti: 35,
            sedeLegale: 'Via Innovazione 5, 38122 Trento (TN)',
            telefono: '+39 0461 987 654',
            email: 'info@greentech-solutions.it',
            pec: 'greentech@pec.it',
            referente: 'Dott. Luca Moretti',
            tipoGestione: 'formazione',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondirigenti', disponibile: 15000, utilizzato: 9800 }
            ],
            progettiAttivi: 2,
            progettiTotali: 7,
            ultimoAggiornamento: '2026-07-04'
        },
        {
            id: 5,
            ragioneSociale: 'Logistica del Nord S.p.A.',
            piva: '06789012345',
            codiceFiscale: '06789012345',
            ateco: '52.10.10',
            settore: 'Trasporti e Logistica',
            dimensione: 'Grande impresa',
            dipendenti: 280,
            sedeLegale: 'Via dei Trasporti 100, 46100 Mantova (MN)',
            telefono: '+39 0376 543 210',
            email: 'info@logisticadelnord.it',
            pec: 'logisticadelnord@pec.it',
            referente: 'Dott.ssa Francesca Galli',
            tipoGestione: 'entrambi',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 42000, utilizzato: 31500 },
                { nome: 'Fondimpresa', conto: 'Conto Sistema', disponibile: 0, utilizzato: 22000 }
            ],
            progettiAttivi: 5,
            progettiTotali: 22,
            ultimoAggiornamento: '2026-07-06'
        },
        {
            id: 6,
            ragioneSociale: 'Studio Professionale Marchetti',
            piva: '07890123456',
            codiceFiscale: '07890123456',
            ateco: '69.20.01',
            settore: 'Servizi professionali',
            dimensione: 'Micro impresa',
            dipendenti: 12,
            sedeLegale: 'Piazza Vittoria 3, 25121 Brescia (BS)',
            telefono: '+39 030 456 7890',
            email: 'info@studiomarchetti.it',
            pec: 'studiomarchetti@pec.it',
            referente: 'Dott. Andrea Marchetti',
            tipoGestione: 'paghe',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondirigenti', disponibile: 5500, utilizzato: 2200 }
            ],
            progettiAttivi: 0,
            progettiTotali: 2,
            ultimoAggiornamento: '2026-06-15'
        },
        {
            id: 7,
            ragioneSociale: 'Farmaceutica Padana S.r.l.',
            piva: '08901234567',
            codiceFiscale: '08901234567',
            ateco: '21.20.09',
            settore: 'Farmaceutico',
            dimensione: 'Media impresa',
            dipendenti: 95,
            sedeLegale: 'Via della Ricerca 12, 36100 Vicenza (VI)',
            telefono: '+39 0444 321 654',
            email: 'info@farmapadana.it',
            pec: 'farmapadana@pec.it',
            referente: 'Dott.ssa Chiara Venturi',
            tipoGestione: 'formazione',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 19800, utilizzato: 14600 }
            ],
            progettiAttivi: 2,
            progettiTotali: 9,
            ultimoAggiornamento: '2026-07-02'
        },
        {
            id: 8,
            ragioneSociale: 'Cooperativa Sociale Aurora',
            piva: '09012345678',
            codiceFiscale: '09012345678',
            ateco: '88.99.00',
            settore: 'Servizi sociali',
            dimensione: 'Piccola impresa',
            dipendenti: 62,
            sedeLegale: 'Via Solidarietà 7, 31100 Treviso (TV)',
            telefono: '+39 0422 876 543',
            email: 'info@coopauroratv.it',
            pec: 'coopaurora@pec.it',
            referente: 'Dott. Matteo Zanetti',
            tipoGestione: 'formazione',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 11200, utilizzato: 7800 }
            ],
            progettiAttivi: 1,
            progettiTotali: 5,
            ultimoAggiornamento: '2026-06-30'
        },
        {
            id: 9,
            ragioneSociale: 'Metal Engineering S.p.A.',
            piva: '10123456789',
            codiceFiscale: '10123456789',
            ateco: '25.62.00',
            settore: 'Metalmeccanico',
            dimensione: 'Grande impresa',
            dipendenti: 410,
            sedeLegale: 'Via dell\'Acciaio 50, 36015 Schio (VI)',
            telefono: '+39 0445 654 321',
            email: 'info@metalengineering.it',
            pec: 'metaleng@pec.it',
            referente: 'Ing. Roberto Martini',
            tipoGestione: 'entrambi',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 56000, utilizzato: 42300 },
                { nome: 'Fondimpresa', conto: 'Conto Sistema', disponibile: 0, utilizzato: 35000 },
                { nome: 'Fondirigenti', disponibile: 18000, utilizzato: 11200 }
            ],
            progettiAttivi: 6,
            progettiTotali: 28,
            ultimoAggiornamento: '2026-07-06'
        },
        {
            id: 10,
            ragioneSociale: 'Centro Medico Salus S.r.l.',
            piva: '11234567890',
            codiceFiscale: '11234567890',
            ateco: '86.21.00',
            settore: 'Sanitario',
            dimensione: 'Piccola impresa',
            dipendenti: 28,
            sedeLegale: 'Via della Salute 18, 35122 Padova (PD)',
            telefono: '+39 049 765 4321',
            email: 'info@centrosalus.it',
            pec: 'centrosalus@pec.it',
            referente: 'Dott.ssa Maria Conti',
            tipoGestione: 'paghe',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 6200, utilizzato: 1800 }
            ],
            progettiAttivi: 0,
            progettiTotali: 1,
            ultimoAggiornamento: '2026-05-20'
        },
        {
            id: 11,
            ragioneSociale: 'Elettronica Veneta S.r.l.',
            piva: '12345678901',
            codiceFiscale: '12345678901',
            ateco: '26.11.00',
            settore: 'Elettronica',
            dimensione: 'Media impresa',
            dipendenti: 110,
            sedeLegale: 'Via dei Circuiti 30, 31033 Castelfranco Veneto (TV)',
            telefono: '+39 0423 987 654',
            email: 'info@elettronicaveneta.it',
            pec: 'elettronicaveneta@pec.it',
            referente: 'Ing. Davide Rossini',
            tipoGestione: 'formazione',
            stato: 'attivo',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 22400, utilizzato: 16700 }
            ],
            progettiAttivi: 3,
            progettiTotali: 11,
            ultimoAggiornamento: '2026-07-01'
        },
        {
            id: 12,
            ragioneSociale: 'Agricola San Marco S.s.',
            piva: '13456789012',
            codiceFiscale: '13456789012',
            ateco: '01.21.00',
            settore: 'Agricoltura',
            dimensione: 'Piccola impresa',
            dipendenti: 22,
            sedeLegale: 'Via dei Campi 5, 37045 Legnago (VR)',
            telefono: '+39 0442 123 456',
            email: 'info@agricolasanmarco.it',
            pec: 'agricolasanmarco@pec.it',
            referente: 'Sig. Giovanni Tosi',
            tipoGestione: 'formazione',
            stato: 'sospeso',
            fondi: [
                { nome: 'Fondimpresa', conto: 'Conto Formazione', disponibile: 3800, utilizzato: 1200 }
            ],
            progettiAttivi: 0,
            progettiTotali: 2,
            ultimoAggiornamento: '2026-04-10'
        }
    ],

    /* ---------- PIANI FORMATIVI ---------- */
    piani: [
        {
            id: 'PF-2026-001',
            titolo: 'Competenze Digitali per l\'Industria 4.0',
            fondo: 'Fondimpresa',
            conto: 'Conto Formazione',
            aziendaId: 1,
            azienda: 'Tecnoservice Italia S.r.l.',
            stato: 'in_erogazione',
            budgetApprovato: 18200,
            costoSostenuto: 12450,
            dataInizio: '2026-02-15',
            dataFine: '2026-09-30',
            scadenzaRendicontazione: '2026-11-30',
            partecipanti: 32,
            oreFinanziate: 480,
            oreErogate: 312,
            completamento: 65,
            corsi: ['Automazione Processi', 'Data Analysis', 'Cybersecurity base'],
            documentiCompleti: 8,
            documentiTotali: 12
        },
        {
            id: 'PF-2026-002',
            titolo: 'Leadership e Gestione del Cambiamento',
            fondo: 'Fondirigenti',
            conto: null,
            aziendaId: 4,
            azienda: 'GreenTech Solutions S.r.l.',
            stato: 'in_erogazione',
            budgetApprovato: 9800,
            costoSostenuto: 5600,
            dataInizio: '2026-03-01',
            dataFine: '2026-08-31',
            scadenzaRendicontazione: '2026-10-31',
            partecipanti: 8,
            oreFinanziate: 120,
            oreErogate: 72,
            completamento: 60,
            corsi: ['Executive Leadership', 'Change Management'],
            documentiCompleti: 6,
            documentiTotali: 10
        },
        {
            id: 'PF-2026-003',
            titolo: 'Sicurezza sul Lavoro e Ambiente — Avanzato',
            fondo: 'Fondimpresa',
            conto: 'Conto Sistema',
            aziendaId: 2,
            azienda: 'Meridiana Costruzioni S.p.A.',
            stato: 'rendicontazione',
            budgetApprovato: 45000,
            costoSostenuto: 42800,
            dataInizio: '2025-09-01',
            dataFine: '2026-04-30',
            scadenzaRendicontazione: '2026-07-31',
            partecipanti: 85,
            oreFinanziate: 1200,
            oreErogate: 1180,
            completamento: 98,
            corsi: ['RSPP Aggiornamento', 'Primo Soccorso', 'Antincendio', 'Lavori in Quota'],
            documentiCompleti: 14,
            documentiTotali: 16
        },
        {
            id: 'PF-2026-004',
            titolo: 'Supply Chain Management & Lean Logistics',
            fondo: 'Fondimpresa',
            conto: 'Conto Formazione',
            aziendaId: 5,
            azienda: 'Logistica del Nord S.p.A.',
            stato: 'in_erogazione',
            budgetApprovato: 31500,
            costoSostenuto: 19200,
            dataInizio: '2026-01-15',
            dataFine: '2026-10-31',
            scadenzaRendicontazione: '2026-12-31',
            partecipanti: 45,
            oreFinanziate: 640,
            oreErogate: 384,
            completamento: 60,
            corsi: ['Lean Management', 'WMS Avanzato', 'KPI Logistici'],
            documentiCompleti: 7,
            documentiTotali: 14
        },
        {
            id: 'PF-2026-005',
            titolo: 'Innovazione di Processo nella Produzione Metallurgica',
            fondo: 'Fondimpresa',
            conto: 'Conto Formazione',
            aziendaId: 9,
            azienda: 'Metal Engineering S.p.A.',
            stato: 'approvato',
            budgetApprovato: 42300,
            costoSostenuto: 0,
            dataInizio: '2026-07-15',
            dataFine: '2027-03-31',
            scadenzaRendicontazione: '2027-05-31',
            partecipanti: 60,
            oreFinanziate: 960,
            oreErogate: 0,
            completamento: 0,
            corsi: ['Saldatura Robotizzata', 'Controllo Qualità 4.0', 'Manutenzione Predittiva'],
            documentiCompleti: 3,
            documentiTotali: 16
        },
        {
            id: 'PF-2026-006',
            titolo: 'Competenze Manageriali per Dirigenti',
            fondo: 'Fondirigenti',
            conto: null,
            aziendaId: 9,
            azienda: 'Metal Engineering S.p.A.',
            stato: 'in_erogazione',
            budgetApprovato: 11200,
            costoSostenuto: 7800,
            dataInizio: '2026-04-01',
            dataFine: '2026-09-15',
            scadenzaRendicontazione: '2026-11-15',
            partecipanti: 6,
            oreFinanziate: 96,
            oreErogate: 68,
            completamento: 71,
            corsi: ['Strategic Planning', 'Financial Management'],
            documentiCompleti: 7,
            documentiTotali: 10
        },
        {
            id: 'PF-2025-012',
            titolo: 'Qualità e Normative GMP',
            fondo: 'Fondimpresa',
            conto: 'Conto Formazione',
            aziendaId: 7,
            azienda: 'Farmaceutica Padana S.r.l.',
            stato: 'completato',
            budgetApprovato: 14600,
            costoSostenuto: 14200,
            dataInizio: '2025-06-01',
            dataFine: '2025-12-31',
            scadenzaRendicontazione: '2026-02-28',
            partecipanti: 42,
            oreFinanziate: 360,
            oreErogate: 360,
            completamento: 100,
            corsi: ['GMP Avanzato', 'Validazione Processi', 'Data Integrity'],
            documentiCompleti: 16,
            documentiTotali: 16
        },
        {
            id: 'PF-2026-007',
            titolo: 'Digitalizzazione dei Processi Aziendali',
            fondo: 'Fondimpresa',
            conto: 'Conto Formazione',
            aziendaId: 11,
            azienda: 'Elettronica Veneta S.r.l.',
            stato: 'in_progettazione',
            budgetApprovato: 0,
            costoSostenuto: 0,
            dataInizio: '2026-09-01',
            dataFine: '2027-02-28',
            scadenzaRendicontazione: null,
            partecipanti: 25,
            oreFinanziate: 400,
            oreErogate: 0,
            completamento: 0,
            corsi: ['ERP Cloud', 'Business Intelligence'],
            documentiCompleti: 1,
            documentiTotali: 8
        }
    ],

    /* ---------- CATALOGO CORSI ---------- */
    corsi: [
        { id: 1, titolo: 'Automazione Processi Industriali', categoria: 'Innovazione', durata: 40, modalita: 'aula', docente: 'Prof. Alessandro Ferro', partecipanti: 18, stato: 'in_corso' },
        { id: 2, titolo: 'Data Analysis con Python e Power BI', categoria: 'Digitale', durata: 32, modalita: 'streaming', docente: 'Dott.ssa Sara Pellegrini', partecipanti: 22, stato: 'in_corso' },
        { id: 3, titolo: 'Cybersecurity Fondamentale', categoria: 'Digitale', durata: 24, modalita: 'elearning', docente: 'Ing. Marco De Luca', partecipanti: 32, stato: 'completato' },
        { id: 4, titolo: 'Executive Leadership Program', categoria: 'Management', durata: 48, modalita: 'aula', docente: 'Dott. Giorgio Santini', partecipanti: 8, stato: 'in_corso' },
        { id: 5, titolo: 'Change Management Strategico', categoria: 'Management', durata: 24, modalita: 'streaming', docente: 'Dott.ssa Laura Vitale', partecipanti: 8, stato: 'pianificato' },
        { id: 6, titolo: 'RSPP Aggiornamento Modulo B', categoria: 'Sicurezza', durata: 40, modalita: 'aula', docente: 'Ing. Fabio Costantini', partecipanti: 45, stato: 'completato' },
        { id: 7, titolo: 'Primo Soccorso — Aggiornamento', categoria: 'Sicurezza', durata: 8, modalita: 'aula', docente: 'Dott. Massimo Leone', partecipanti: 40, stato: 'completato' },
        { id: 8, titolo: 'Lean Management Operativo', categoria: 'Operations', durata: 32, modalita: 'aula', docente: 'Ing. Carla Mancini', partecipanti: 20, stato: 'in_corso' },
        { id: 9, titolo: 'WMS Avanzato — Gestione Magazzino', categoria: 'Operations', durata: 24, modalita: 'streaming', docente: 'Dott. Simone Bassi', partecipanti: 15, stato: 'pianificato' },
        { id: 10, titolo: 'GMP Avanzato Farmaceutico', categoria: 'Qualità', durata: 40, modalita: 'aula', docente: 'Dott.ssa Anna Greco', partecipanti: 42, stato: 'completato' },
        { id: 11, titolo: 'Saldatura Robotizzata', categoria: 'Tecnico', durata: 60, modalita: 'aula', docente: 'Ing. Pietro Sala', partecipanti: 20, stato: 'pianificato' },
        { id: 12, titolo: 'Strategic Planning per PMI', categoria: 'Management', durata: 32, modalita: 'aula', docente: 'Dott. Giorgio Santini', partecipanti: 6, stato: 'in_corso' }
    ],

    /* ---------- DATI CONFRONTO LUL ↔ REGISTRI ---------- */
    confrontoLUL: {
        azienda: 'Tecnoservice Italia S.r.l.',
        periodo: 'Giugno 2026',
        pianoFormativo: 'PF-2026-001 — Competenze Digitali per l\'Industria 4.0',
        riepilogo: {
            totaleConfrontati: 32,
            corrispondenze: 24,
            discrepanze: 6,
            assenti: 2
        },
        dettaglio: [
            { nome: 'Rossi Mario', cf: 'RSSMRA80A01H501Z', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Bianchi Anna', cf: 'BNCNNA85B41F205W', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Verdi Giuseppe', cf: 'VRDGPP78C15L781K', lulOre: 12, registroOre: 16, lulGiorni: '03, 10, 17 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'mismatch', nota: 'LUL: 12h vs Registro: 16h — Discrepanza di 4 ore. Il 24 Giu risulta assenza da LUL ma presente nel registro formativo.' },
            { nome: 'Ferrari Laura', cf: 'FRRLRA90D55G337N', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Colombo Marco', cf: 'CLMMRC82E20F839V', lulOre: 8, registroOre: 12, lulGiorni: '03, 10 Giu', registroGiorni: '03, 10, 17 Giu', stato: 'mismatch', nota: 'LUL: 8h vs Registro: 12h — Discrepanza di 4 ore. Il 17 Giu risulta in ferie da LUL.' },
            { nome: 'Romano Silvia', cf: 'RMNSLV88F45L219S', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Galli Roberto', cf: 'GLLRRT75G30A794D', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Conti Francesca', cf: 'CNTFNC91H50H223C', lulOre: 16, registroOre: 12, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17 Giu', stato: 'mismatch', nota: 'LUL: 16h vs Registro: 12h — Il 24 Giu il partecipante risulta in formazione da LUL ma assente nel registro presenze.' },
            { nome: 'Martinelli Fabio', cf: 'MRTFBA83L18B354U', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Pellegrini Andrea', cf: 'PLLNDR79A22D612Q', lulOre: 0, registroOre: 8, lulGiorni: '—', registroGiorni: '03, 10 Giu', stato: 'assente_lul', nota: 'Partecipante presente nel registro formativo ma non trovato nel LUL del mese. Verificare codice fiscale o posizione contrattuale.' },
            { nome: 'Zanetti Elena', cf: 'ZNTLNA87M65I472F', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'De Luca Stefano', cf: 'DLCSFN92B10C351P', lulOre: 4, registroOre: 8, lulGiorni: '03 Giu', registroGiorni: '03, 10 Giu', stato: 'mismatch', nota: 'LUL: 4h vs Registro: 8h — Il 10 Giu risulta malattia da LUL ma presente nel registro.' },
            { nome: 'Marchetti Giulia', cf: 'MRCGLA86P42E897T', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Ruggiero Paolo', cf: 'RGGPLA81S05G693M', lulOre: 8, registroOre: 0, lulGiorni: '03, 10 Giu', registroGiorni: '—', stato: 'assente_registro', nota: 'Dipendente in formazione da LUL ma non presente in nessun registro formativo del periodo. Verificare iscrizione al corso.' },
            { nome: 'Caruso Valentina', cf: 'CRSVNT93C50A662J', lulOre: 16, registroOre: 16, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 17, 24 Giu', stato: 'match' },
            { nome: 'Fontana Riccardo', cf: 'FNTRRD77D28B157R', lulOre: 16, registroOre: 12, lulGiorni: '03, 10, 17, 24 Giu', registroGiorni: '03, 10, 24 Giu', stato: 'mismatch', nota: 'LUL: 16h vs Registro: 12h — Il 17 Giu manca la firma nel registro presenze.' }
        ]
    },

    /* ---------- DATI UPLOAD PAGHE ESTERNE ---------- */
    uploadPagheEsterne: {
        azienda: 'Meridiana Costruzioni S.p.A.',
        periodo: 'Maggio 2026',
        pianoFormativo: 'PF-2026-003 — Sicurezza sul Lavoro e Ambiente',
        nomeFile: 'LUL_Meridiana_Maggio2026.xlsx',
        dimensioneFile: '2.4 MB',
        riepilogo: {
            totaleConfrontati: 45,
            corrispondenze: 38,
            discrepanze: 5,
            nonTrovati: 2
        },
        incongruenze: [
            { nome: 'Marchetti Giorgio', tipo: 'ore_diverse', lulOre: 8, registroOre: 16, dettaglio: 'LUL indica 8h di formazione, registro presenze ne riporta 16h' },
            { nome: 'Sala Federica', tipo: 'data_assente', lulOre: 0, registroOre: 8, dettaglio: 'Presente nel registro del 15/05 ma in ferie secondo LUL' },
            { nome: 'Rizzo Alberto', tipo: 'ore_diverse', lulOre: 16, registroOre: 12, dettaglio: 'Discrepanza: LUL 16h vs Registro 12h — manca firma per il 22/05' },
            { nome: 'Lombardi Marta', tipo: 'non_trovato', lulOre: null, registroOre: 8, dettaglio: 'Presente nel registro formativo ma codice fiscale non trovato nel file LUL caricato' },
            { nome: 'Moretti Davide', tipo: 'non_trovato', lulOre: null, registroOre: 12, dettaglio: 'Presente nel registro formativo ma nominativo non corrispondente nel file LUL' },
            { nome: 'Santini Clara', tipo: 'ore_diverse', lulOre: 8, registroOre: 4, dettaglio: 'LUL indica 8h di formazione, registro presenze ne riporta solo 4h' },
            { nome: 'Villa Emanuele', tipo: 'data_assente', lulOre: 0, registroOre: 4, dettaglio: 'Presente nel registro del 08/05 ma risulta in malattia da LUL' }
        ]
    },

    /* ---------- RENDICONTAZIONE ---------- */
    documentiRendicontazione: [
        { id: 1, nome: 'Dichiarazione di avvio attività', stato: 'approvato', dataUpload: '2026-02-10', formato: 'PDF', obbligatorio: true },
        { id: 2, nome: 'Piano formativo approvato', stato: 'approvato', dataUpload: '2026-02-01', formato: 'PDF', obbligatorio: true },
        { id: 3, nome: 'Convenzione firmata', stato: 'approvato', dataUpload: '2026-01-28', formato: 'PDF', obbligatorio: true },
        { id: 4, nome: 'Registro presenze — Automazione Processi', stato: 'approvato', dataUpload: '2026-06-28', formato: 'PDF', obbligatorio: true },
        { id: 5, nome: 'Registro presenze — Data Analysis', stato: 'in_revisione', dataUpload: '2026-06-30', formato: 'PDF', obbligatorio: true },
        { id: 6, nome: 'Registro presenze — Cybersecurity', stato: 'approvato', dataUpload: '2026-05-15', formato: 'PDF', obbligatorio: true },
        { id: 7, nome: 'CV Docente — Prof. Ferro', stato: 'approvato', dataUpload: '2026-02-05', formato: 'PDF', obbligatorio: true },
        { id: 8, nome: 'CV Docente — Dott.ssa Pellegrini', stato: 'approvato', dataUpload: '2026-02-05', formato: 'PDF', obbligatorio: true },
        { id: 9, nome: 'Fatture docenti — Q1 2026', stato: 'da_caricare', dataUpload: null, formato: null, obbligatorio: true },
        { id: 10, nome: 'Report presenze LMS (e-learning)', stato: 'da_caricare', dataUpload: null, formato: null, obbligatorio: true },
        { id: 11, nome: 'Dichiarazione ore formazione interne', stato: 'da_caricare', dataUpload: null, formato: null, obbligatorio: true },
        { id: 12, nome: 'Report finale di rendicontazione', stato: 'da_caricare', dataUpload: null, formato: null, obbligatorio: true }
    ],

    /* ---------- KPI DASHBOARD ---------- */
    dashboard: {
        aziendeGestite: 198,
        aziendeAttive: 142,
        progettiAttivi: 26,
        progettiInRendicontazione: 8,
        oreFormazione: 4820,
        partecipantiTotali: 1245,
        finanziamentiInCorso: 892400,
        scadenzeSettimana: 5,
        tassoCompletamento: 73,
        fondoDistribuzione: [
            { nome: 'Fondimpresa CF', valore: 385000, percentuale: 43 },
            { nome: 'Fondimpresa CS', valore: 248000, percentuale: 28 },
            { nome: 'Fondirigenti', valore: 156400, percentuale: 18 },
            { nome: 'FNC', valore: 62000, percentuale: 7 },
            { nome: 'Bandi Regionali', valore: 41000, percentuale: 4 }
        ],
        scadenzeImminenti: [
            { progetto: 'PF-2026-003', azienda: 'Meridiana Costruzioni', scadenza: '2026-07-31', tipo: 'Rendicontazione', giorniRimanenti: 25, urgenza: 'warning' },
            { progetto: 'PF-2026-001', azienda: 'Tecnoservice Italia', scadenza: '2026-07-15', tipo: 'Consegna registri', giorniRimanenti: 9, urgenza: 'danger' },
            { progetto: 'PF-2026-006', azienda: 'Metal Engineering', scadenza: '2026-07-20', tipo: 'Report intermedio', giorniRimanenti: 14, urgenza: 'warning' },
            { progetto: 'PF-2026-004', azienda: 'Logistica del Nord', scadenza: '2026-08-10', tipo: 'Aggiornamento piano', giorniRimanenti: 35, urgenza: 'info' },
            { progetto: 'PF-2026-002', azienda: 'GreenTech Solutions', scadenza: '2026-07-12', tipo: 'Caricamento CV docente', giorniRimanenti: 6, urgenza: 'danger' }
        ],
        attivitaRecenti: [
            { azione: 'Piano formativo approvato', dettaglio: 'PF-2026-005 — Metal Engineering S.p.A.', utente: 'Marco Bianchi', tempo: '2 ore fa', icona: 'check' },
            { azione: 'Documento caricato', dettaglio: 'Registro presenze — Data Analysis', utente: 'Giulia Moretti', tempo: '3 ore fa', icona: 'upload' },
            { azione: 'Nuova azienda registrata', dettaglio: 'Cooperativa Sociale Aurora', utente: 'Marco Bianchi', tempo: 'Ieri', icona: 'building' },
            { azione: 'Rendicontazione inviata', dettaglio: 'PF-2025-012 — Farmaceutica Padana', utente: 'Sara Pellegrini', tempo: 'Ieri', icona: 'send' },
            { azione: 'Alert: scadenza imminente', dettaglio: 'PF-2026-003 — Rendicontazione entro 25 giorni', utente: 'Sistema', tempo: '2 giorni fa', icona: 'alert' }
        ],
        andamentoMensile: [
            { mese: 'Gen', ore: 320, partecipanti: 85 },
            { mese: 'Feb', ore: 480, partecipanti: 120 },
            { mese: 'Mar', ore: 560, partecipanti: 145 },
            { mese: 'Apr', ore: 720, partecipanti: 190 },
            { mese: 'Mag', ore: 850, partecipanti: 215 },
            { mese: 'Giu', ore: 940, partecipanti: 248 },
            { mese: 'Lug', ore: 410, partecipanti: 110 }
        ]
    },

    /* ---------- HELPER METHODS ---------- */
    getAzienda(id) {
        return this.aziende.find(a => a.id === id);
    },
    getPianiByAzienda(aziendaId) {
        return this.piani.filter(p => p.aziendaId === aziendaId);
    },
    getStatoLabel(stato) {
        const labels = {
            'in_progettazione': 'In progettazione',
            'approvato': 'Approvato',
            'in_erogazione': 'In erogazione',
            'rendicontazione': 'In rendicontazione',
            'completato': 'Completato',
            'sospeso': 'Sospeso',
            'in_corso': 'In corso',
            'pianificato': 'Pianificato',
            'attivo': 'Attivo',
            'in_revisione': 'In revisione',
            'da_caricare': 'Da caricare'
        };
        return labels[stato] || stato;
    },
    getStatoBadgeClass(stato) {
        const classes = {
            'in_progettazione': 'badge-info',
            'approvato': 'badge-primary',
            'in_erogazione': 'badge-success',
            'rendicontazione': 'badge-warning',
            'completato': 'badge-neutral',
            'sospeso': 'badge-error',
            'in_corso': 'badge-success',
            'pianificato': 'badge-info',
            'attivo': 'badge-success',
            'in_revisione': 'badge-warning',
            'da_caricare': 'badge-error'
        };
        return classes[stato] || 'badge-neutral';
    },
    getTipoGestioneLabel(tipo) {
        const labels = {
            'paghe': 'Solo Paghe',
            'formazione': 'Solo Formazione',
            'entrambi': 'Paghe + Formazione'
        };
        return labels[tipo] || tipo;
    },
    getTipoGestioneBadgeClass(tipo) {
        const classes = {
            'paghe': 'badge-info',
            'formazione': 'badge-primary',
            'entrambi': 'badge-success'
        };
        return classes[tipo] || 'badge-neutral';
    },
    formatCurrency(value) {
        return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(value);
    },
    formatNumber(value) {
        return new Intl.NumberFormat('it-IT').format(value);
    },
    formatDate(dateStr) {
        if (!dateStr) return '—';
        const d = new Date(dateStr);
        return d.toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric' });
    }
};
