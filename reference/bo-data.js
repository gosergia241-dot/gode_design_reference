// ===== GODE Back Office — mock data (démonstration) =====
window.BO = (function(){
  const USERS = [
    {id:'U-10482', nm:'John Kiaz',        h:'@john',     ini:'J', phone:'06 612 45 90', kyc:'verified',  bal:285000,  trust:89, status:'active',    joined:'mars 2025', city:'Brazzaville'},
    {id:'U-10488', nm:'Awa Diop',         h:'@awad',     ini:'A', phone:'05 540 11 02', kyc:'verified',  bal:142500,  trust:82, status:'active',    joined:'avr. 2025', city:'Pointe-Noire'},
    {id:'U-10501', nm:'Brel Mavoungou',   h:'@brelm',    ini:'B', phone:'06 778 30 14', kyc:'pending',   bal:38000,   trust:61, status:'active',    joined:'mai 2026',  city:'Dolisie'},
    {id:'U-10455', nm:'Clarisse Obami',   h:'@clarisse', ini:'C', phone:'04 220 88 71', kyc:'verified',  bal:512000,  trust:94, status:'active',    joined:'janv. 2025',city:'Brazzaville'},
    {id:'U-10510', nm:'Patrick Nguesso',  h:'@patn',     ini:'P', phone:'06 901 22 38', kyc:'standard',  bal:74000,   trust:55, status:'suspended', joined:'mai 2026',  city:'Owando'},
    {id:'U-10399', nm:'Maya Loemba',      h:'@maya',     ini:'M', phone:'05 333 47 19', kyc:'verified',  bal:206500,  trust:78, status:'active',    joined:'déc. 2024', city:'Pointe-Noire'},
    {id:'U-10523', nm:'Sandra Mabiala',   h:'@sandra',   ini:'S', phone:'06 145 90 63', kyc:'pending',   bal:19500,   trust:48, status:'active',    joined:'juin 2026', city:'Nkayi'},
    {id:'U-10302', nm:'Thierry Bouanga',  h:'@thierryb', ini:'T', phone:'04 870 12 55', kyc:'verified',  bal:888000,  trust:91, status:'active',    joined:'oct. 2024', city:'Brazzaville'}
  ];

  const KYC = [
    {id:'KYC-2026-0418', nm:'Brel Mavoungou',  ini:'B', doc:'CNI',       time:'il y a 3 min',  status:'pending'},
    {id:'KYC-2026-0417', nm:'Sandra Mabiala',  ini:'S', doc:'Passeport', time:'il y a 11 min', status:'pending'},
    {id:'KYC-2026-0416', nm:'Aristide Samba',  ini:'A', doc:'CNI',       time:'il y a 24 min', status:'pending'},
    {id:'KYC-2026-0415', nm:'Prisca Ndongo',   ini:'P', doc:'Permis',    time:'il y a 38 min', status:'pending'},
    {id:'KYC-2026-0414', nm:'Gildas Mouele',   ini:'G', doc:'CNI',       time:'il y a 52 min', status:'pending'},
    {id:'KYC-2026-0409', nm:'Carine Tchibota', ini:'C', doc:'CNI',       time:'aujourd\'hui · 09:02', status:'approved'},
    {id:'KYC-2026-0405', nm:'Davy Kombo',      ini:'D', doc:'Passeport', time:'aujourd\'hui · 08:40', status:'approved'},
    {id:'KYC-2026-0402', nm:'Lina Massamba',   ini:'L', doc:'Permis',    time:'hier · 18:22', status:'rejected', motif:'Pièce floue'}
  ];
  const MOTIFS = ['Pièce floue','Pièce expirée','Selfie non conforme','Informations incohérentes'];

  const AGENTS = [
    {id:'AG-2048', nm:'Guichet Kinkala',  ini:'G', city:'Kinkala Centre',      float:1250000, comm:142300, status:'active',  cashin:412000, cashout:287500},
    {id:'AG-1907', nm:'Maya Express',     ini:'M', city:'Brazzaville · Poto-Poto', float:3420000, comm:268900, status:'active', cashin:980000, cashout:642000},
    {id:'AG-2211', nm:'Dolisie Cash',     ini:'D', city:'Dolisie',             float:680000,  comm:94150,  status:'low',     cashin:210000, cashout:188000},
    {id:'AG-1455', nm:'Pointe-Noire 24',  ini:'P', city:'Pointe-Noire',        float:2105000, comm:312400, status:'off',     cashin:0,      cashout:0},
    {id:'AG-2302', nm:'Owando Relais',    ini:'O', city:'Owando',              float:540000,  comm:61200,  status:'active',  cashin:175000, cashout:120000}
  ];

  const MERCHANTS = [
    {id:'MR-3010', nm:'Marché Sandaga',   ini:'S', type:'Boutique',   ca:4820000, pmts:1240, status:'active'},
    {id:'MR-3025', nm:'Pharmacie Liberté',ini:'P', type:'Pharmacie',  ca:2310000, pmts:680,  status:'active'},
    {id:'MR-3041', nm:'Resto Mami Wata',  ini:'R', type:'Restaurant', ca:1690000, pmts:910,  status:'active'},
    {id:'MR-3052', nm:'TechStore CG',     ini:'T', type:'Entreprise', ca:8740000, pmts:430,  status:'review'},
    {id:'MR-3063', nm:'Épicerie Bacongo', ini:'E', type:'Boutique',   ca:980000,  pmts:520,  status:'suspended'}
  ];

  const TX = [
    {ref:'GODE-48155', type:'Transfert',         from:'John K.',    to:'Awa D.',          amt:15000,  fee:225,  status:'done',   time:'10:24'},
    {ref:'GODE-48154', type:'Dépôt',             from:'Guichet Kinkala', to:'Maya L.',     amt:50000,  fee:0,    status:'done',   time:'10:22'},
    {ref:'GODE-48153', type:'Paiement marchand', from:'Marie L.',   to:'Marché Sandaga',  amt:2300,   fee:35,   status:'done',   time:'10:19'},
    {ref:'GODE-48152', type:'Investissement',    from:'John K.',    to:'GODE Croissance', amt:250000, fee:3750, status:'pending',time:'10:09'},
    {ref:'GODE-48151', type:'Retrait',           from:'Maya Express', to:'Sandra M.',     amt:120000, fee:0,    status:'review', time:'10:14'},
    {ref:'GODE-48150', type:'Tontine',           from:'Tontine Mbongui', to:'Cagnotte',   amt:300000, fee:4500, status:'done',   time:'09:58'},
    {ref:'GODE-48149', type:'Crédit',            from:'GODE',       to:'Clarisse O.',     amt:200000, fee:3000, status:'done',   time:'09:41'},
    {ref:'GODE-48148', type:'Facture',           from:'Thierry B.', to:'Énergie du Congo',amt:34500,  fee:518,  status:'done',   time:'09:33'}
  ];

  const TONTINES = [
    {id:'TN-0712', nm:'Tontine Mbongui',  members:6,  pot:300000,  benef:'Awa Diop',       turn:'3/6', status:'active'},
    {id:'TN-0688', nm:'Cercle Familial',  members:8,  pot:480000,  benef:'En cours',       turn:'5/8', status:'active'},
    {id:'TN-0654', nm:'Amis de Bacongo',  members:5,  pot:250000,  benef:'Patrick N.',     turn:'2/5', status:'litige'},
    {id:'TN-0601', nm:'Collègues GODE',   members:10, pot:1000000, benef:'Clarisse Obami', turn:'7/10',status:'active'}
  ];

  const CREDITS = [
    {id:'CR-2026-0912', nm:'Clarisse Obami', ini:'C', product:'Mini-prêt Express', amt:200000, due:'15 juil. 2026', status:'active',  late:0},
    {id:'CR-2026-0908', nm:'Maya Loemba',    ini:'M', product:'Avance salaire',    amt:90000,  due:'30 juin 2026',  status:'active',  late:0},
    {id:'CR-2026-0901', nm:'Patrick Nguesso',ini:'P', product:'Mini-prêt Express', amt:150000, due:'05 juin 2026',  status:'late',    late:5},
    {id:'CR-2026-0889', nm:'Thierry Bouanga',ini:'T', product:'Avance tontine',    amt:210000, due:'20 juil. 2026', status:'pending', late:0},
    {id:'CR-2026-0875', nm:'John Kiaz',      ini:'J', product:'Mini-prêt Express', amt:100000, due:'12 mai 2026',   status:'repaid',  late:0}
  ];

  // Investissements (synthèse fonds — gestionnaires génériques)
  const FUNDS = [
    {nm:'GODE Trésor',      spec:'monétaire',     aum:4.2,  perf:'+3,6',  invs:3120, status:'open'},
    {nm:'GODE Prudence',    spec:'obligataire',   aum:18.7, perf:'+5,4',  invs:2840, status:'open'},
    {nm:'GODE Équilibre',   spec:'diversifié',    aum:12.4, perf:'+8,6',  invs:4210, status:'open'},
    {nm:'GODE Croissance',  spec:'actions',       aum:15.3, perf:'+14,3', invs:3460, status:'open'},
    {nm:'GODE Impact PME',  spec:'capital-inv.',  aum:6.1,  perf:'+11,2', invs:980,  status:'closed'},
    {nm:'GODE Infrastructures', spec:'infrastructures', aum:11.2, perf:'+9,8', invs:1210, status:'open'}
  ];

  const TICKETS = [
    {id:'TK-5521', subj:'Dépôt non crédité', user:'Maya Loemba',     cat:'Paiement',       pr:'high', status:'open',    time:'il y a 8 min'},
    {id:'TK-5519', subj:'KYC refusé — recours', user:'Lina Massamba',cat:'KYC',            pr:'med',  status:'open',    time:'il y a 22 min'},
    {id:'TK-5517', subj:'Échéance crédit', user:'Patrick Nguesso',   cat:'Crédit',         pr:'high', status:'progress',time:'il y a 41 min'},
    {id:'TK-5512', subj:'Litige tontine', user:'Amis de Bacongo',    cat:'Tontine',        pr:'med',  status:'progress',time:'il y a 1 h'},
    {id:'TK-5508', subj:'Retrait fonds', user:'John Kiaz',           cat:'Investissement', pr:'low',  status:'open',    time:'il y a 2 h'},
    {id:'TK-5499', subj:'Modification @handle', user:'Awa Diop',     cat:'Compte',         pr:'low',  status:'resolved',time:'aujourd\'hui · 08:10'}
  ];

  const AUDIT = [
    {who:'Nadia Okemba',  what:'a validé le KYC de Davy Kombo',          tag:'KYC',       sensitive:false, time:'10:21'},
    {who:'Admin Finance', what:'a modifié le plafond Vérifié → 2 000 000', tag:'Plafonds',sensitive:true,  time:'09:58'},
    {who:'Nadia Okemba',  what:'a suspendu le compte U-10510',           tag:'Compte',    sensitive:true,  time:'09:44'},
    {who:'Admin Crédit',  what:'a rééchelonné le crédit CR-2026-0901',   tag:'Crédit',    sensitive:true,  time:'09:30'},
    {who:'Système',       what:'connexion admin depuis Brazzaville',     tag:'Connexion', sensitive:false, time:'08:55'},
    {who:'Admin Ops',     what:'a ajusté la commission agent AG-2211',   tag:'Agents',    sensitive:true,  time:'08:40'}
  ];

  const ROLES = [
    {nm:'Super Admin',     ic:'shield',    desc:'Accès total · gestion des rôles et paramètres système', users:2},
    {nm:'Admin Opérations',ic:'sliders',   desc:'Agents, marchands, flottes, transactions', users:5},
    {nm:'Admin KYC',       ic:'user',      desc:'Validation des identités · plafonds', users:4},
    {nm:'Admin Crédit',    ic:'card',      desc:'Octroi, suivi et rééchelonnement des crédits', users:3},
    {nm:'Admin Support',   ic:'message',   desc:'Tickets, litiges et relation client', users:7},
    {nm:'Admin Finance',   ic:'chart',     desc:'Revenus, distributions, rapprochements', users:2}
  ];

  // ===== Coffres (épargne) — types : libre, objectif, verrouillé, commun, arrondi =====
  const COFFRES = [
    {id:'CF-7012', nm:'Voyage Dubaï',     owner:'Awa Diop',        ini:'A', type:'objectif',  bal:850000,  goal:2000000, date:'déc. 2026',  status:'active'},
    {id:'CF-7008', nm:'Épargne libre',    owner:'John Kiaz',       ini:'J', type:'libre',      bal:320000,  goal:0,       date:'—',          status:'active'},
    {id:'CF-6995', nm:'Scolarité 2026',   owner:'Clarisse Obami',  ini:'C', type:'verrouille', bal:1200000, goal:1500000, date:'sept. 2026', status:'locked'},
    {id:'CF-6980', nm:'Cagnotte Famille', owner:'Cercle Familial', ini:'F', type:'commun',     bal:2400000, goal:3000000, date:'—',          status:'active', members:8},
    {id:'CF-6977', nm:'Arrondi auto',     owner:'Maya Loemba',     ini:'M', type:'arrondi',    bal:47500,   goal:0,       date:'continu',    status:'active'},
    {id:'CF-6964', nm:'Fonds Mariage',    owner:'Sandra Mabiala',  ini:'S', type:'objectif',   bal:600000,  goal:600000,  date:'atteint',    status:'reached'},
    {id:'CF-6951', nm:'Projet Boutique',  owner:'Thierry Bouanga', ini:'T', type:'objectif',   bal:4100000, goal:5000000, date:'janv. 2027', status:'active'},
    {id:'CF-6940', nm:'Coffre Urgence',   owner:'Patrick Nguesso', ini:'P', type:'verrouille', bal:180000,  goal:0,       date:'verrouillé', status:'locked'}
  ];
  const COFFRE_TYPES = {libre:'Coffre libre', objectif:'Coffre à objectif', verrouille:'Coffre verrouillé', commun:'Coffre commun', arrondi:'Arrondi automatique'};

  // ===== Transport — supervision de l'activité (lignes / opérateurs) =====
  const TRANSPORT = [
    {id:'TR-Bus-12', nm:'Ligne 12 · Bacongo–Centre',  ini:'12', type:'Bus urbains', courses:340,  pax:5120, rev:512000,  qr:71, status:'active'},
    {id:'TR-Tax-04', nm:'Taxis Étoile · Brazzaville',  ini:'T',  type:'Taxi',        courses:1240, pax:1240, rev:1860000, qr:64, status:'active'},
    {id:'TR-Mot-09', nm:'Moto Express · Pointe-Noire', ini:'M',  type:'Moto-taxi',   courses:2100, pax:2100, rev:630000,  qr:58, status:'active'},
    {id:'TR-Int-02', nm:'Interurbain Brazza–Pointe-Noire', ini:'I', type:'Interurbain', courses:86, pax:3440, rev:4300000, qr:82, status:'active'},
    {id:'TR-Bus-03', nm:'Ligne 3 · Pointe-Noire',      ini:'3',  type:'Bus urbains', courses:210,  pax:3180, rev:318000,  qr:69, status:'low'},
    {id:'TR-Mot-14', nm:'Réseau Moto Bacongo',         ini:'B',  type:'Moto-taxi',   courses:1640, pax:1640, rev:492000,  qr:46, status:'active'}
  ];
  const TRANSPORT_TYPES = ['Bus urbains','Taxi','Moto-taxi','Interurbain'];

  // ===== Flottes — une flotte ≠ uniquement un bus =====
  const FLOTTES = [
    {id:'FL-3001', nm:'Société Trans-Congo', ini:'T', cat:'Société de bus',       mgr:'Régis Okemba',  veh:42,  drv:58,  rev:12400000, status:'active'},
    {id:'FL-3002', nm:'Taxis Étoile',        ini:'E', cat:'Entreprise de taxis',  mgr:'Carine Mbemba', veh:28,  drv:31,  rev:6800000,  status:'active'},
    {id:'FL-3003', nm:'Moto Réseau Bacongo', ini:'M', cat:'Réseau de motos',      mgr:'Joël Samba',    veh:120, drv:120, rev:4100000,  status:'active'},
    {id:'FL-3004', nm:'Congo Logistique',    ini:'C', cat:'Entreprise logistique',mgr:'Diane Loubota', veh:18,  drv:22,  rev:9200000,  status:'active'},
    {id:'FL-3005', nm:'VIP Privé Brazza',    ini:'V', cat:'Transport privé',      mgr:'Alain Ngoma',   veh:6,   drv:8,   rev:2300000,  status:'low'},
    {id:'FL-3006', nm:'Express Niari',       ini:'N', cat:'Société de bus',       mgr:'Paul Bouiti',   veh:15,  drv:19,  rev:0,        status:'suspended'}
  ];
  const FLOTTE_CATS = ['Société de bus','Entreprise de taxis','Réseau de motos','Entreprise logistique','Transport privé'];

  // ===== Finance GODE — revenus par module (cumul du mois, en milliers de FCFA) =====
  const REVENUE = [
    {mod:'P2P · envois (1,5%)',     pct:38, amtK:7068, col:'gold'},
    {mod:'Marchands · QR',          pct:20, amtK:3720, col:''},
    {mod:'Crédit',                  pct:14, amtK:2604, col:''},
    {mod:'Investissements',         pct:10, amtK:1860, col:'green'},
    {mod:'Transport',               pct:7,  amtK:1302, col:''},
    {mod:'Agents · cash-in/out',    pct:5,  amtK:930,  col:''},
    {mod:'Tontines',                pct:4,  amtK:744,  col:''},
    {mod:'Coffres',                 pct:2,  amtK:372,  col:''}
  ];
  const REV_MONTHS = [['Jan',61],['Fév',66],['Mar',72],['Avr',79],['Mai',88],['Juin',100]]; // indice → mois courant = 18,6 M

  // ===== Fraude & Alertes =====
  const ALERTS = [
    {id:'AL-9043', kind:'Volume anormal',        target:'Patrick Nguesso', ref:'U-10510',          sev:'high', detail:'Pic de retraits · +480 % vs habitude', status:'open',   time:'il y a 4 min'},
    {id:'AL-9041', kind:'Tentative frauduleuse', target:'Retrait 120 000', ref:'GODE-48151',       sev:'high', detail:'PIN erroné × 5 puis montant inhabituel', status:'open',   time:'il y a 12 min'},
    {id:'AL-9038', kind:'Connexions multiples',  target:'Sandra Mabiala',  ref:'U-10523',          sev:'med',  detail:'3 appareils · 2 villes en 1 h',         status:'watch',  time:'il y a 27 min'},
    {id:'AL-9034', kind:'Activité inhabituelle', target:'Awa Diop',        ref:'U-10488',          sev:'low',  detail:'Opération à horaire atypique · 03:14',  status:'open',   time:'il y a 1 h'},
    {id:'AL-9021', kind:'Volume anormal',        target:'TechStore CG',    ref:'MR-3052',          sev:'med',  detail:'Encaissements groupés inhabituels',     status:'watch',  time:'il y a 2 h'},
    {id:'AL-9010', kind:'Tentative frauduleuse', target:'Compte enquêté',  ref:'U-10399',          sev:'high', detail:'Bloqué après enquête — clôturé',        status:'closed', time:'aujourd\'hui · 08:02'}
  ];
  const DETECTIONS = [
    {nm:'Volume anormal',          n:6, col:'gold'},
    {nm:'Connexions multiples',    n:4, col:''},
    {nm:'Tentatives frauduleuses', n:3, col:''},
    {nm:'Activité inhabituelle',   n:5, col:'green'}
  ];

  // ===== Investissements — portefeuilles, souscriptions, distributions =====
  const PORTFOLIOS = [
    {inv:'Clarisse Obami',  ini:'C', invested:3200000, value:3580000, funds:3, status:'active'},
    {inv:'Thierry Bouanga', ini:'T', invested:5000000, value:5720000, funds:4, status:'active'},
    {inv:'John Kiaz',       ini:'J', invested:1250000, value:1342000, funds:2, status:'active'},
    {inv:'Maya Loemba',     ini:'M', invested:800000,  value:861000,  funds:2, status:'active'},
    {inv:'Awa Diop',        ini:'A', invested:450000,  value:472000,  funds:1, status:'active'}
  ];
  const SUBSCRIPTIONS = [
    {id:'SB-2210', inv:'John Kiaz',       fund:'GODE Croissance',     amt:250000,  date:'auj. · 10:09', status:'pending'},
    {id:'SB-2208', inv:'Clarisse Obami',  fund:'GODE Équilibre',      amt:500000,  date:'auj. · 09:14', status:'pending'},
    {id:'SB-2205', inv:'Maya Loemba',     fund:'GODE Trésor',         amt:200000,  date:'hier · 16:40', status:'validated'},
    {id:'SB-2201', inv:'Thierry Bouanga', fund:'GODE Infrastructures',amt:1000000, date:'hier · 11:22', status:'validated'},
    {id:'SB-2198', inv:'Awa Diop',        fund:'GODE Prudence',       amt:150000,  date:'02 juin',      status:'validated'}
  ];
  const DISTRIBUTIONS = [
    {fund:'GODE Croissance', period:'T2 2026', gain:62000000, invs:3460, status:'pending'},
    {fund:'GODE Équilibre',  period:'T2 2026', gain:41000000, invs:4210, status:'pending'},
    {fund:'GODE Impact PME', period:'T2 2026', gain:41000000, invs:980,  status:'pending'},
    {fund:'GODE Trésor',     period:'T1 2026', gain:28000000, invs:3120, status:'done'},
    {fund:'GODE Prudence',   period:'T1 2026', gain:36000000, invs:2840, status:'done'}
  ];
  // ===== Fonds — gestionnaires partenaires (génériques, conforme mémo) =====
  const MANAGERS = [
    {nm:'Gestionnaire Monétaire Partenaire',  ini:'M', type:'Monétaire & obligataire', aum:22.9, funds:2, status:'active'},
    {nm:'Gestionnaire Diversifié Partenaire', ini:'D', type:'Diversifié & actions',    aum:27.7, funds:2, status:'active'},
    {nm:'Gestionnaire Capital Partenaire',    ini:'C', type:'Capital-investissement',  aum:6.1,  funds:1, status:'active'},
    {nm:'Gestionnaire Infrastructures',       ini:'I', type:'Infrastructures',         aum:11.2, funds:1, status:'active'}
  ];

  // ===== Notifications — agrégées par type =====
  const NOTIFS = [
    {type:'fraude',  title:'Volume anormal détecté',        detail:'Patrick Nguesso · pic de retraits +480 %',  time:'il y a 4 min',  level:'high'},
    {type:'kyc',     title:'Nouveau dossier KYC',           detail:'Brel Mavoungou · CNI à examiner',           time:'il y a 3 min',  level:'med'},
    {type:'support', title:'Ticket prioritaire',            detail:'Maya Loemba · dépôt non crédité',           time:'il y a 8 min',  level:'med'},
    {type:'credit',  title:'Échéance crédit dépassée',      detail:'Patrick Nguesso · CR-2026-0901 · +5 j',     time:'il y a 41 min', level:'high'},
    {type:'kyc',     title:'File KYC · seuil dépassé',      detail:'5 dossiers en attente > 30 min',            time:'il y a 12 min', level:'med'},
    {type:'fraude',  title:'Connexions multiples',          detail:'Sandra Mabiala · 3 appareils / 2 villes',   time:'il y a 27 min', level:'med'},
    {type:'support', title:'Litige tontine ouvert',         detail:'Amis de Bacongo · médiation requise',       time:'il y a 1 h',    level:'med'},
    {type:'systeme', title:'Sauvegarde quotidienne OK',     detail:'Base & journaux · 03:00',                   time:'auj. · 03:00',  level:'low'},
    {type:'systeme', title:'Barème agents appliqué',        detail:'Commission 0,25 % · passerelle mise à jour',time:'auj. · 08:40',  level:'low'}
  ];
  const NOTIF_TYPES = {kyc:'KYC', credit:'Crédit', fraude:'Fraude', systeme:'Système', support:'Support'};

  // ===== Centre de rapports =====
  const REPORTS = [
    {nm:'Rapport Utilisateurs',   cat:'Utilisateurs',  ic:'users',      desc:'Base, KYC, Trust Score, activité',      vol:'24 706 comptes',  updated:'auj. · 06:00'},
    {nm:'Rapport KYC',            cat:'KYC',           ic:'shield',     desc:'Dossiers validés, refusés, en attente', vol:'5 764 vérifiés',  updated:'auj. · 06:00'},
    {nm:'Rapport Agents',         cat:'Agents',        ic:'user-plus',  desc:'Réseau, commissions, volumes cash',     vol:'183 agents',      updated:'auj. · 06:00'},
    {nm:'Rapport Marchands',      cat:'Marchands',     ic:'store',      desc:'Encaissements QR, succursales, caisses',vol:'1 204 marchands', updated:'auj. · 06:00'},
    {nm:'Journal des transactions',cat:'Transactions', ic:'clock',      desc:'Toutes opérations · frais · statuts',   vol:'1,2 M lignes',    updated:'temps réel'},
    {nm:'Rapport Coffres',        cat:'Coffres',       ic:'lock',       desc:'Épargne bloquée, objectifs, déblocages',vol:'1,42 Md FCFA',    updated:'auj. · 06:00'},
    {nm:'Rapport Tontines',       cat:'Tontines',      ic:'users',      desc:'Cagnottes, rotations, litiges',         vol:'2 318 tontines',  updated:'auj. · 06:00'},
    {nm:'Portefeuille Crédit',    cat:'Crédit',        ic:'card',       desc:'Encours, retards, provisions',          vol:'312 M FCFA',      updated:'auj. · 06:00'},
    {nm:'Rapport Investissement', cat:'Investissements',ic:'chart',     desc:'Encours, souscriptions, distributions', vol:'98,4 Md FCFA',    updated:'auj. · 06:00'},
    {nm:'Rapport Transport',      cat:'Transport',     ic:'bus',        desc:'Courses, billets, revenus',             vol:'5 616 courses/j', updated:'temps réel'},
    {nm:'Rapport Flottes',        cat:'Flottes',       ic:'building',   desc:'Véhicules, chauffeurs, recettes',       vol:'86 flottes',      updated:'auj. · 06:00'},
    {nm:'Finance GODE consolidée',cat:'Finance GODE',  ic:'wallet',     desc:'Revenus par module · marges · commissions',vol:'18,6 M / mois', updated:'auj. · 06:00'},
    {nm:'Rapport Support',        cat:'Support',       ic:'message',    desc:'Tickets, litiges, délais, résolution',  vol:'92 % résolu',     updated:'temps réel'}
  ];
  const REPORT_CITIES = ['Toutes les villes','Brazzaville','Pointe-Noire','Dolisie','Nkayi','Ouesso','Owando'];
  const REPORT_UTYPES = ['Tous les profils','Standard','Vérifié','Agent','Marchand','Suspendu'];
  const REPORT_PERIODS = ["Aujourd'hui",'7 derniers jours','30 derniers jours','Trimestre en cours','Année en cours','Personnalisé…'];

  // ===== Tarification — frais GODE par opération (modifiable sans code) =====
  const PRICING = [
    {mod:'Wallet → Wallet',               fee:'1,5',  unit:'%',     note:'Envoi P2P entre comptes GODE'},
    {mod:'Wallet → Mobile Money',         fee:'1,5',  unit:'%',     note:'Transfert vers MTN / Airtel'},
    {mod:'Tontines',                      fee:'1,5',  unit:'%',     note:'Sur versement de cotisation'},
    {mod:'Crédit',                        fee:'2',    unit:'%/sem', note:'Pénalité de retard sur impayé'},
    {mod:'Investissement',                fee:'1,5',  unit:'%',     note:'Frais d\'entrée fonds'},
    {mod:'Marchands · encaissement QR',   fee:'1,5',  unit:'%',     note:'Paiement marchand'},
    {mod:'Transport · billet & course',   fee:'1,5',  unit:'%',     note:'Paiement wallet / QR'},
    {mod:'Agents · dépôt & retrait',      fee:'0,25', unit:'%',     note:'Pris en charge par GODE · client 0 F', locked:true}
  ];

  // ===== Commissions réseau (reversées par GODE aux acteurs) =====
  const COMMISSIONS = [
    {mod:'Commission Agent',       fee:'0,25', unit:'%', note:'Dépôt & retrait · portée par GODE', locked:true},
    {mod:'Commission Superviseur', fee:'0,10', unit:'%', note:'Sur volume cash de ses agents'},
    {mod:'Commission Marchand',    fee:'0,15', unit:'%', note:'Programme fidélité encaissements'},
    {mod:'Commission Transporteur',fee:'0,30', unit:'%', note:'Reversement courses & billets'}
  ];

  // ===== Plafonds par type de compte (FCFA) =====
  const PLAFONDS = [
    {nm:'Compte Standard', sub:'Non vérifié', solde:'200 000',   mois:'—',          op:'100 000'},
    {nm:'Compte Vérifié',  sub:'KYC validé',  solde:'2 000 000', mois:'10 000 000', op:'1 000 000'},
    {nm:'Agent',           sub:'Float caisse',solde:'5 000 000', mois:'50 000 000', op:'2 000 000'},
    {nm:'Marchand',        sub:'Encaissement',solde:'10 000 000',mois:'100 000 000',op:'5 000 000'}
  ];

  // ===== Journal des modifications de la grille (qui · ancien · nouveau · date · heure) =====
  const PRICING_LOG = [
    {who:'Régis Mabiala', field:'Frais Wallet → Mobile Money', old:'2,0 %',       neu:'1,5 %',        date:'10 juin 2026', time:'09:58'},
    {who:'Régis Mabiala', field:'Plafond Vérifié · solde max', old:'1 500 000 F', neu:'2 000 000 F',  date:'08 juin 2026', time:'14:12'},
    {who:'Admin Ops',     field:'Commission Transporteur',     old:'0,25 %',      neu:'0,30 %',       date:'05 juin 2026', time:'11:30'},
    {who:'Nadia Okemba',  field:'Frais Investissement',        old:'2,0 %',       neu:'1,5 %',        date:'01 juin 2026', time:'16:45'},
    {who:'Régis Mabiala', field:'Plafond Standard · solde max',old:'150 000 F',   neu:'200 000 F',    date:'28 mai 2026',  time:'10:05'}
  ];

  // ===== Rôles & permissions — matrice =====
  const ACCESS_ROLES = [
    {nm:'Super Admin', ic:'shield',  users:2, scope:'Accès total · gestion des rôles & système'},
    {nm:'Finance',     ic:'wallet',  users:3, scope:'Revenus, tarification, distributions'},
    {nm:'KYC',         ic:'user',    users:4, scope:'Identités & plafonds'},
    {nm:'Crédit',      ic:'card',    users:3, scope:'Octroi & recouvrement'},
    {nm:'Support',     ic:'message', users:7, scope:'Tickets & litiges'},
    {nm:'Commercial',  ic:'store',   users:5, scope:'Agents, marchands, flottes'},
    {nm:'Opérations',  ic:'sliders', users:6, scope:'Transactions, transport, système'}
  ];
  const PERM_COLS = ['Supervision','Services fin.','Investir','Transport','Finance','Risque','Rapports','Système'];
  const PERM_MATRIX = { // 2 = complet · 1 = lecture · 0 = aucun (ordre = PERM_COLS)
    'Super Admin':[2,2,2,2,2,2,2,2],
    'Finance':    [1,1,2,1,2,1,2,0],
    'KYC':        [2,1,0,0,0,1,1,0],
    'Crédit':     [1,2,0,0,1,1,1,0],
    'Support':    [1,1,1,1,0,1,1,0],
    'Commercial': [1,2,1,2,0,0,1,0],
    'Opérations': [2,2,0,2,0,1,1,1]
  };

  // ===== ORGANISATION — collaborateurs internes & gouvernance =====
  const TEAM = [
    {id:'GD-001', first:'Nadia',   last:'Okemba',    fn:'Directrice Générale',  dept:'Direction',  role:'Super Admin', email:'n.okemba@gode.cg',   phone:'06 600 10 01', joined:'janv. 2024', status:'active',    seen:'il y a 3 min'},
    {id:'GD-014', first:'Régis',   last:'Mabiala',   fn:'Directeur Financier',  dept:'Finance',    role:'Finance',     email:'r.mabiala@gode.cg',  phone:'06 600 10 14', joined:'mars 2024',  status:'active',    seen:'il y a 21 min'},
    {id:'GD-022', first:'Carine',  last:'Tchibinda', fn:'Responsable KYC',      dept:'KYC',        role:'KYC',         email:'c.tchibinda@gode.cg',phone:'05 540 22 09', joined:'juin 2024',  status:'active',    seen:'il y a 8 min'},
    {id:'GD-031', first:'Joël',    last:'Samba',     fn:'Analyste Risque',      dept:'Risque',     role:'Risque',      email:'j.samba@gode.cg',    phone:'06 778 31 14', joined:'sept. 2024', status:'active',    seen:'il y a 42 min'},
    {id:'GD-038', first:'Diane',   last:'Loubota',   fn:'Lead Opérations',      dept:'Opérations', role:'Opérations',  email:'d.loubota@gode.cg',  phone:'04 220 38 71', joined:'oct. 2024',  status:'active',    seen:'il y a 1 h'},
    {id:'GD-045', first:'Alain',   last:'Ngoma',     fn:'Responsable Support',  dept:'Support',    role:'Support',     email:'a.ngoma@gode.cg',    phone:'06 901 45 38', joined:'nov. 2024',  status:'active',    seen:'il y a 5 min'},
    {id:'GD-052', first:'Prisca',  last:'Ndongo',    fn:'Ingénieure Backend',   dept:'Technique',  role:'Technique',   email:'p.ndongo@gode.cg',   phone:'05 333 52 19', joined:'déc. 2024',  status:'active',    seen:'il y a 12 min'},
    {id:'GD-060', first:'Gildas',  last:'Mouele',    fn:'Commercial Agents',    dept:'Commercial', role:'Commercial',  email:'g.mouele@gode.cg',   phone:'06 145 60 63', joined:'févr. 2025', status:'active',    seen:'hier · 18:40'},
    {id:'GD-067', first:'Lina',    last:'Massamba',  fn:'Chargée KYC',          dept:'KYC',        role:'KYC',         email:'l.massamba@gode.cg', phone:'04 870 67 55', joined:'avr. 2025',  status:'suspended', seen:'il y a 3 j'},
    {id:'GD-072', first:'Davy',    last:'Kombo',     fn:'Analyste Finance',     dept:'Finance',    role:'Finance',     email:'d.kombo@gode.cg',    phone:'06 612 72 90', joined:'mai 2025',   status:'active',    seen:'il y a 30 min'}
  ];
  const DEPTS = ['Direction','Opérations','Finance','Risque','KYC','Support','Technique','Commercial'];

  // Rôles & permissions (CRUD) — 9 profils
  const ORG_ROLES = ['Super Admin','Direction','Finance','Opérations','KYC','Risque','Support','Commercial','Technique'];
  const CRUD = ['Lecture','Création','Modification','Validation','Suppression'];
  const PERM_MODS = ['Utilisateurs','KYC','Agents','Marchands','Transactions','Coffres','Tontines','Crédit','Investissements','Transport','Finance','Risque & Fraude','Rapports','Système'];
  // niveau d'accès par rôle : base appliquée à tous les modules + surcharges ciblées
  // niveau → CRUD : 0 aucun · 1 lecture · 2 +création/modif · 3 +validation · 4 +suppression
  const ROLE_ACCESS = {
    'Super Admin': {base:4},
    'Direction':   {base:3, over:{'Système':1}},
    'Finance':     {base:1, over:{Finance:4, Investissements:3, Transactions:3, Rapports:4}},
    'Opérations':  {base:1, over:{Transactions:4, Transport:4, Agents:3, Marchands:3, 'Système':2}},
    'KYC':         {base:0, over:{Utilisateurs:3, KYC:4, 'Risque & Fraude':1, Rapports:1}},
    'Risque':      {base:1, over:{'Risque & Fraude':4, Transactions:2, Utilisateurs:2, KYC:2}},
    'Support':     {base:1, over:{Tontines:2, Crédit:1, Rapports:1, Utilisateurs:1}},
    'Commercial':  {base:0, over:{Agents:4, Marchands:4, Transport:3, Coffres:1, Rapports:1}},
    'Technique':   {base:1, over:{'Système':4, Rapports:1}}
  };

  const JOURNAL = [
    {user:'Nadia Okemba',  action:'a validé le KYC de Davy Kombo',          module:'KYC',           time:'auj. · 10:21', ip:'196.20.14.3',  result:'success', type:'validation'},
    {user:'Régis Mabiala', action:'a modifié la grille tarifaire P2P',      module:'Tarification',  time:'auj. · 09:58', ip:'196.20.14.8',  result:'success', type:'modification'},
    {user:'Lina Massamba', action:'tentative d\'accès au module Finance',   module:'Finance',       time:'auj. · 09:46', ip:'41.214.7.22',  result:'denied',  type:'lecture'},
    {user:'Nadia Okemba',  action:'a suspendu le compte U-10510',           module:'Utilisateurs',  time:'auj. · 09:44', ip:'196.20.14.3',  result:'success', type:'modification'},
    {user:'Diane Loubota', action:'a exporté le journal des transactions',  module:'Rapports',      time:'auj. · 09:30', ip:'196.20.14.19', result:'success', type:'lecture'},
    {user:'Joël Samba',    action:'a levé l\'alerte AL-9034',               module:'Fraude',        time:'auj. · 09:12', ip:'196.20.14.31', result:'success', type:'validation'},
    {user:'Gildas Mouele', action:'a créé l\'agent AG-2302',                module:'Agents',        time:'auj. · 08:55', ip:'197.214.9.4',  result:'success', type:'création'},
    {user:'Alain Ngoma',   action:'a clôturé le ticket TK-5499',            module:'Support',       time:'auj. · 08:40', ip:'196.20.14.45', result:'success', type:'modification'},
    {user:'Prisca Ndongo', action:'déploiement passerelle agents v2.4',     module:'Système',       time:'auj. · 03:02', ip:'10.0.0.12',    result:'success', type:'modification'},
    {user:'Davy Kombo',    action:'a initié une distribution · GODE Trésor',module:'Investissements',time:'hier · 17:20', ip:'196.20.14.72', result:'pending', type:'validation'}
  ];
  const JOURNAL_TYPES = ['lecture','création','modification','validation','suppression'];

  const APPROVALS = [
    {id:'AP-3012', req:'Déblocage de compte · U-10510',         init:'Joël Samba',     dept:'Risque',     level:'1/2', kind:'Compte',    status:'pending',  hist:['Initiée · Risque']},
    {id:'AP-3010', req:'Crédit important · 2 000 000 F',         init:'Diane Loubota',  dept:'Opérations', level:'2/3', kind:'Crédit',    status:'pending',  hist:['Initiée · Opérations','Validé · Crédit']},
    {id:'AP-3008', req:'Retrait exceptionnel · 5 000 000 F',     init:'Régis Mabiala',  dept:'Finance',    level:'1/2', kind:'Retrait',   status:'pending',  hist:['Initiée · Finance']},
    {id:'AP-3005', req:'KYC sensible · PPE détectée',            init:'Carine Tchibinda',dept:'KYC',       level:'2/2', kind:'KYC',       status:'approved', hist:['Initiée · KYC','Validé · Risque','Approuvé · Direction']},
    {id:'AP-3001', req:'Mouvement inter-fonds · 12 000 000 F',   init:'Davy Kombo',     dept:'Finance',    level:'3/3', kind:'Mouvement', status:'approved', hist:['Initiée · Finance','Validé · DAF','Approuvé · Direction']},
    {id:'AP-2998', req:'Suppression collaborateur · GD-067',     init:'Nadia Okemba',   dept:'Direction',  level:'1/2', kind:'RH',        status:'rejected', hist:['Initiée · Direction','Refusé · Conformité']}
  ];

  return {USERS,KYC,MOTIFS,AGENTS,MERCHANTS,TX,TONTINES,CREDITS,FUNDS,TICKETS,AUDIT,ROLES,
          COFFRES,COFFRE_TYPES,TRANSPORT,TRANSPORT_TYPES,FLOTTES,FLOTTE_CATS,REVENUE,REV_MONTHS,ALERTS,DETECTIONS,
          PORTFOLIOS,SUBSCRIPTIONS,DISTRIBUTIONS,MANAGERS,NOTIFS,NOTIF_TYPES,REPORTS,REPORT_CITIES,REPORT_UTYPES,REPORT_PERIODS,PRICING,COMMISSIONS,PLAFONDS,PRICING_LOG,ACCESS_ROLES,PERM_COLS,PERM_MATRIX,
          TEAM,DEPTS,ORG_ROLES,CRUD,PERM_MODS,ROLE_ACCESS,JOURNAL,JOURNAL_TYPES,APPROVALS};
})();
