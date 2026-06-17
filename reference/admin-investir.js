(function(){
  const fmt = n => Math.round(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' ');
  const $ = s => document.querySelector(s);

  // ---------- toast ----------
  let toastT; const toast = $('#toast');
  function showToast(m){ toast.textContent=m; toast.style.opacity='1'; toast.style.transform='translateX(-50%) translateY(0)'; clearTimeout(toastT); toastT=setTimeout(()=>{ toast.style.opacity='0'; toast.style.transform='translateX(-50%) translateY(20px)'; },1900); }

  // ---------- data ----------
  // encours (aum) en milliards FCFA ; perf annualisée illustrative
  const FUNDS = [
    {id:'treso',     nm:'GODE Trésor',           spec:'monétaire',                 ic:'wallet',   perf:'+3,6',  risk:1, riskL:'Très faible', horizon:'< 1 an', min:10000,  aum:4.2,  subs:3120, partner:'GP-01', status:'open',   alloc:[['Monétaire',80],['Obligations courtes',20]]},
    {id:'prudence',  nm:'GODE Prudence',         spec:'obligataire',               ic:'shield',   perf:'+5,4',  risk:2, riskL:'Faible',      horizon:'1–2 ans', min:25000, aum:18.7, subs:2840, partner:'GP-01', status:'open',   alloc:[['Obligations',65],['Monétaire',25],['Actions',10]]},
    {id:'equilibre', nm:'GODE Équilibre',        spec:'diversifié',                ic:'gauge',    perf:'+8,6',  risk:3, riskL:'Modéré',      horizon:'3 ans',  min:50000,  aum:12.4, subs:4210, partner:'GP-02', status:'open',   alloc:[['Actions',45],['Obligations',40],['Monétaire',15]]},
    {id:'immo',      nm:'GODE Immo CEMAC',       spec:'immobilier',                ic:'building', perf:'+9,1',  risk:3, riskL:'Modéré',      horizon:'4 ans',  min:75000,  aum:9.8,  subs:1640, partner:'GP-03', status:'open',   alloc:[['Bureaux',55],['Résidentiel',30],['Liquidités',15]]},
    {id:'impact',    nm:'GODE Impact PME',       spec:'capital-investissement',    ic:'users',    perf:'+11,2', risk:4, riskL:'Élevé',       horizon:'3–5 ans', min:50000, aum:6.1,  subs:980,  partner:'GP-04', status:'closed', alloc:[['PME non cotées',60],['Agri-business',25],['Liquidités',15]]},
    {id:'croissance',nm:'GODE Croissance',       spec:'actions',                   ic:'chart',    perf:'+14,3', risk:5, riskL:'Dynamique',   horizon:'5 ans +', min:100000,aum:15.3, subs:3460, partner:'GP-02', status:'open',   alloc:[['Actions Afrique',75],['Émergents',15],['Liquidités',10]]},
    {id:'infra',     nm:'GODE Infrastructures',  spec:'infrastructures',           ic:'building', perf:'+9,8',  risk:3, riskL:'Modéré',      horizon:'6 ans',  min:100000, aum:11.2, subs:1210, partner:'GP-05', status:'open',   alloc:[['Énergie',45],['Transport',35],['Télécoms',20]]},
    {id:'energie',   nm:'GODE Énergie',          spec:'transition énergétique',    ic:'bolt',     perf:'+10,4', risk:4, riskL:'Élevé',       horizon:'5 ans',  min:75000,  aum:7.5,  subs:870,  partner:'GP-05', status:'open',   alloc:[['Solaire',50],['Hydro',30],['Réseaux',20]]},
    {id:'agri',      nm:'GODE Agri Durable',     spec:'agriculture durable',       ic:'drop',     perf:'+9,6',  risk:4, riskL:'Élevé',       horizon:'4 ans',  min:50000,  aum:4.9,  subs:1130, partner:'GP-04', status:'open',   alloc:[['Filières agricoles',60],['Agro-transfo',25],['Liquidités',15]]},
    {id:'immo2',     nm:'GODE Immo Résidentiel', spec:'immobilier résidentiel',    ic:'home',     perf:'+8,4',  risk:3, riskL:'Modéré',      horizon:'5 ans',  min:60000,  aum:8.3,  subs:1490, partner:'GP-03', status:'open',   alloc:[['Logements neufs',55],['Locatif géré',30],['Liquidités',15]]}
  ];
  const FMAP = Object.fromEntries(FUNDS.map(f=>[f.id,f]));
  const totalAum = FUNDS.reduce((s,f)=>s+f.aum,0); // ~98.4

  const PARTNERS = [
    {code:'GP-01', spec:'Gestion monétaire & obligataire', ic:'shield',   since:'2021', funds:['treso','prudence']},
    {code:'GP-02', spec:'Gestion diversifiée & actions',   ic:'chart',    since:'2020', funds:['equilibre','croissance']},
    {code:'GP-03', spec:'Gestion immobilière',             ic:'building', since:'2022', funds:['immo','immo2']},
    {code:'GP-04', spec:'Capital-investissement & impact', ic:'users',    since:'2022', funds:['impact','agri']},
    {code:'GP-05', spec:'Infrastructures & énergie',       ic:'bolt',     since:'2023', funds:['infra','energie']}
  ];

  let SUBS = [
    {ref:'INV-645194', inv:'John Kiaz',        ini:'J', fund:'croissance', amt:250000, status:'pending',   time:"Aujourd'hui · 10:09"},
    {ref:'INV-645188', inv:'Awa Diop',         ini:'A', fund:'equilibre',  amt:100000, status:'confirmed', time:"Aujourd'hui · 09:54"},
    {ref:'INV-645170', inv:'Clarisse Obami',   ini:'C', fund:'prudence',   amt:75000,  status:'confirmed', time:"Aujourd'hui · 09:31"},
    {ref:'INV-645142', inv:'Patrick Nguesso',  ini:'P', fund:'immo',       amt:300000, status:'pending',   time:"Aujourd'hui · 08:58"},
    {ref:'INV-645119', inv:'Maya Loemba',      ini:'M', fund:'impact',     amt:50000,  status:'rejected',  time:"Aujourd'hui · 08:40", note:'Fonds fermé à la souscription'},
    {ref:'INV-645081', inv:'Brel Mavoungou',   ini:'B', fund:'treso',      amt:120000, status:'confirmed', time:'Hier · 17:22'},
    {ref:'INV-645060', inv:'Sandra Mabiala',   ini:'S', fund:'croissance', amt:200000, status:'pending',   time:'Hier · 16:05'}
  ];

  let DISTRIB = [
    {fund:'treso',     period:'T2 2026', gain:18.4, reinvest:62, status:'pending'},
    {fund:'prudence',  period:'T2 2026', gain:54.1, reinvest:48, status:'pending'},
    {fund:'equilibre', period:'T2 2026', gain:71.6, reinvest:55, status:'pending'},
    {fund:'immo',      period:'T1 2026', gain:42.3, reinvest:40, status:'paid'},
    {fund:'croissance',period:'T1 2026', gain:96.8, reinvest:58, status:'paid'},
    {fund:'infra',     period:'T1 2026', gain:39.0, reinvest:51, status:'paid'}
  ];

  // valuation queue (NAV à traiter)
  let VALQ = [
    {fund:'croissance', meta:'VL au 9 juin · à traiter'},
    {fund:'equilibre',  meta:'VL au 9 juin · à traiter'},
    {fund:'impact',     meta:'VL au 8 juin · à traiter'}
  ];

  // ---------- helpers ----------
  function riskDots(f){
    return '<span class="rdots r'+f.risk+'"><span class="dd"><i></i><i></i><i></i><i></i><i></i></span><span class="lab">'+f.riskL+'</span></span>';
  }
  function statusPill(s){
    if(s==='open')   return '<span class="pill pill-green">● Ouvert</span>';
    if(s==='closed') return '<span class="pill pill-ink">Fermé · souscription</span>';
    return '';
  }
  function subPill(s){
    if(s==='pending')   return '<span class="pill pill-gold">Valorisation J+1</span>';
    if(s==='confirmed') return '<span class="pill pill-green"><span class="ic" data-ic="check"></span>Confirmée</span>';
    return '<span class="pill pill-red">Rejetée</span>';
  }

  // ---------- views ----------
  function vOverview(){
    const pendingDist = DISTRIB.filter(d=>d.status==='pending').reduce((s,d)=>s+d.gain,0);
    const ranked = [...FUNDS].sort((a,b)=>b.aum-a.aum).slice(0,6);
    const maxAum = ranked[0].aum;
    return `
    <div class="kpis">
      <div class="kpi">
        <div class="top"><div class="ico" style="background:#15140F; color:var(--gold);"><span class="ic" data-ic="chart"></span></div><span class="delta up">+4,2%</span></div>
        <div class="v gold">${totalAum.toFixed(1).replace('.',',')} <small>Md FCFA</small></div>
        <div class="k">Encours total sous gestion</div>
      </div>
      <div class="kpi">
        <div class="top"><div class="ico" style="background:var(--green-soft); color:var(--green-deep);"><span class="ic" data-ic="arrow-up-right"></span></div><span class="delta up">+18,6%</span></div>
        <div class="v">1,84 <small>Md · 30 j</small></div>
        <div class="k">Collecte nette</div>
      </div>
      <div class="kpi">
        <div class="top"><div class="ico" style="background:var(--bg2); color:var(--ink);"><span class="ic" data-ic="users"></span></div><span class="delta up">+214</span></div>
        <div class="v">6 420</div>
        <div class="k">Investisseurs actifs</div>
      </div>
      <div class="kpi">
        <div class="top"><div class="ico" style="background:var(--gold-soft); color:var(--gold-deep);"><span class="ic" data-ic="gift"></span></div><span class="delta flat" id="ovDistDelta">3 fonds</span></div>
        <div class="v" id="ovDist">${pendingDist.toFixed(1).replace('.',',')} </div>
        <div class="k">Distributions à verser (M FCFA)</div>
      </div>
    </div>

    <div class="grid">
      <div class="panel">
        <div class="ph"><div><h3>Collecte nette · 7 mois</h3><div class="sub">En millions de FCFA · souscriptions − retraits</div></div><div class="act" data-toast="Export CSV de la collecte généré">Exporter</div></div>
        <div class="chart">
          <div class="bar"><div class="b" style="height:42%"><span class="val">820</span></div><div class="lab">Déc</div></div>
          <div class="bar"><div class="b" style="height:51%"><span class="val">1 010</span></div><div class="lab">Jan</div></div>
          <div class="bar"><div class="b" style="height:47%"><span class="val">930</span></div><div class="lab">Fév</div></div>
          <div class="bar"><div class="b" style="height:63%"><span class="val">1 240</span></div><div class="lab">Mar</div></div>
          <div class="bar"><div class="b" style="height:72%"><span class="val">1 420</span></div><div class="lab">Avr</div></div>
          <div class="bar"><div class="b" style="height:84%"><span class="val">1 660</span></div><div class="lab">Mai</div></div>
          <div class="bar acc"><div class="b" style="height:93%"><span class="val">1 840</span></div><div class="lab">Juin</div></div>
        </div>
      </div>

      <div class="panel">
        <div class="ph"><div><h3>Valorisations à traiter</h3><div class="sub"><span id="valCount">${VALQ.length}</span> fonds en attente de VL</div></div></div>
        <div class="vqueue" id="vqueue">
          ${VALQ.map(v=>{const f=FMAP[v.fund];return `
          <div class="vq" data-vq="${v.fund}">
            <div class="fi"><span class="ic" data-ic="${f.ic}"></span></div>
            <div class="txt"><div class="nm">${f.nm}</div><div class="meta">${v.meta}</div></div>
            <div class="btns"><button class="mini gold" data-val="ok"><span class="ic" data-ic="check"></span>Valoriser</button></div>
          </div>`;}).join('')}
        </div>
        <div class="infobox" style="margin-top:14px;"><span class="ic" data-ic="info"></span><div>La <b>valorisation (VL)</b> attribue les parts aux souscriptions en attente, à la valeur arrêtée par le partenaire. Effet <b>J+1</b>.</div></div>
      </div>
    </div>

    <div class="panel" style="margin-top:18px;">
      <div class="ph"><div><h3>Répartition des encours par fonds</h3><div class="sub">Top 6 · ${totalAum.toFixed(1).replace('.',',')} Md FCFA au total</div></div><div class="act" data-av-link="funds">Tous les fonds</div></div>
      <div class="barlist">
        ${ranked.map(f=>`
          <div class="alloc">
            <div class="row1"><span class="nm">${f.nm}</span><span class="amt">${f.aum.toFixed(1).replace('.',',')} Md</span><span class="pc">${Math.round(f.aum/totalAum*100)}%</span></div>
            <div class="track"><div class="fill" style="width:${Math.round(f.aum/maxAum*100)}%"></div></div>
          </div>`).join('')}
      </div>
    </div>`;
  }

  function vFunds(filter){
    filter = filter||'all';
    const rows = FUNDS.filter(f=>{
      if(filter==='all') return true;
      if(filter==='prudent')   return f.risk<=2;
      if(filter==='modere')    return f.risk===3;
      if(filter==='dynamique') return f.risk>=4;
      return true;
    });
    return `
    <div class="vhead">
      <div><h2>Catalogue des fonds</h2><div class="sub">${FUNDS.length} fonds · gérés par des partenaires agréés génériques</div></div>
      <div class="right"><button class="mini gh" data-toast="Création d'un fonds (formulaire partenaire)"><span class="ic" data-ic="plus"></span>Nouveau fonds</button></div>
    </div>
    <div class="toolbar">
      <div class="fseg" id="fseg">
        <div class="${filter==='all'?'on':''}" data-f="all">Tous</div>
        <div class="${filter==='prudent'?'on':''}" data-f="prudent">Prudent</div>
        <div class="${filter==='modere'?'on':''}" data-f="modere">Modéré</div>
        <div class="${filter==='dynamique'?'on':''}" data-f="dynamique">Dynamique</div>
      </div>
      <div class="sub" style="margin-left:auto; font-size:12.5px; color:var(--muted);">${rows.length} fonds affichés</div>
    </div>
    <div class="panel" style="padding:8px 20px;">
      <table>
        <thead><tr><th>Fonds</th><th>Gestionnaire</th><th>Encours</th><th>Perf / an*</th><th>Risque</th><th>Souscripteurs</th><th>Statut</th><th></th></tr></thead>
        <tbody>
          ${rows.map(f=>`
          <tr class="tap" data-fund="${f.id}">
            <td><div class="fcell"><div class="fi"><span class="ic" data-ic="${f.ic}"></span></div><div><div class="nm">${f.nm}</div><div class="sub">dès ${fmt(f.min)} F · ${f.horizon}</div></div></div></td>
            <td><span class="sub" style="color:var(--ink2); font-weight:600;">${f.partner}</span><div class="sub" style="color:var(--muted);">${f.spec}</div></td>
            <td class="num">${f.aum.toFixed(1).replace('.',',')} Md</td>
            <td class="perfpos">${f.perf}%</td>
            <td>${riskDots(f)}</td>
            <td class="num">${fmt(f.subs)}</td>
            <td data-statuscell="${f.id}">${statusPill(f.status)}</td>
            <td style="text-align:right;"><button class="mini gh" data-manage="${f.id}">Gérer</button></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="infobox" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>* Performances annualisées <b>illustratives</b> — ne préjugent pas des rendements futurs. Le capital n'est pas garanti.</div></div>`;
  }

  function vPartners(){
    return `
    <div class="vhead">
      <div><h2>Partenaires gestionnaires</h2><div class="sub">Sociétés de gestion agréées sélectionnées par GODE — référencées de façon générique</div></div>
    </div>
    <div class="infobox" style="margin-bottom:18px;"><span class="ic" data-ic="shield"></span><div>GODE ne gère pas les actifs : chaque fonds est confié à un <b>gestionnaire partenaire agréé</b>. Les partenaires sont identifiés par un <b>code générique</b> (GP-xx) — aucune société n'est nommée dans la maquette.</div></div>
    <div class="pgrid">
      ${PARTNERS.map(p=>{
        const aum = p.funds.reduce((s,id)=>s+FMAP[id].aum,0);
        return `
        <div class="pcard">
          <div class="ptop"><div class="pic"><span class="ic" data-ic="${p.ic}"></span></div><div><div class="pcode">${p.code}</div><div class="pname">${p.spec}</div></div></div>
          <div style="margin-top:14px;">
            <div class="pln"><span class="muted">Agrément</span><span class="pill pill-green" style="height:24px;"><span class="ic" data-ic="check"></span>Agréé</span></div>
            <div class="pln"><span class="muted">Fonds gérés</span><span class="num">${p.funds.length}</span></div>
            <div class="pln"><span class="muted">Encours confié</span><span class="num">${aum.toFixed(1).replace('.',',')} Md</span></div>
            <div class="pln"><span class="muted">Partenaire depuis</span><span class="num">${p.since}</span></div>
          </div>
          <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:6px;">
            ${p.funds.map(id=>`<span class="pill pill-ink" style="height:26px; font-size:11.5px;">${FMAP[id].nm}</span>`).join('')}
          </div>
        </div>`;}).join('')}
    </div>`;
  }

  function vSubs(filter){
    filter = filter||'all';
    const rows = SUBS.filter(s=> filter==='all' ? true : s.status===filter);
    const pend = SUBS.filter(s=>s.status==='pending').length;
    return `
    <div class="vhead">
      <div><h2>Souscriptions</h2><div class="sub">Ordres d'investissement · frais d'entrée GODE 1,5 %</div></div>
      <div class="right"><span class="pill pill-gold">${pend} en attente de valorisation</span></div>
    </div>
    <div class="toolbar">
      <div class="fseg" id="sseg">
        <div class="${filter==='all'?'on':''}" data-s="all">Toutes</div>
        <div class="${filter==='pending'?'on':''}" data-s="pending">En attente</div>
        <div class="${filter==='confirmed'?'on':''}" data-s="confirmed">Confirmées</div>
        <div class="${filter==='rejected'?'on':''}" data-s="rejected">Rejetées</div>
      </div>
    </div>
    <div class="panel" style="padding:8px 20px;">
      <table>
        <thead><tr><th>Référence</th><th>Investisseur</th><th>Fonds</th><th>Montant</th><th>Frais 1,5%</th><th>Statut</th><th>Horodatage</th></tr></thead>
        <tbody>
          ${rows.map(s=>{const f=FMAP[s.fund];const fee=Math.round(s.amt*0.015);return `
          <tr>
            <td class="mono" style="font-size:12px; font-weight:600;">${s.ref}</td>
            <td><div class="fcell"><div class="avatar" style="width:32px;height:32px;font-size:12px;">${s.ini}</div><div class="nm">${s.inv}</div></div></td>
            <td><span style="font-weight:600;">${f.nm}</span></td>
            <td class="num">${fmt(s.amt)}</td>
            <td class="num" style="color:var(--gold-deep);">${fmt(fee)}</td>
            <td>${subPill(s.status)}${s.note?'<div class="sub" style="color:var(--muted); margin-top:3px;">'+s.note+'</div>':''}</td>
            <td style="color:var(--muted); font-size:12.5px;">${s.time}</td>
          </tr>`;}).join('')}
        </tbody>
      </table>
    </div>`;
  }

  function vDistrib(){
    const pend = DISTRIB.filter(d=>d.status==='pending');
    const totalPend = pend.reduce((s,d)=>s+d.gain,0);
    return `
    <div class="dhero">
      <div class="lab">GAINS À DISTRIBUER · TRIMESTRE EN COURS</div>
      <div class="big">${totalPend.toFixed(1).replace('.',',')} <small>M FCFA</small></div>
      <div class="io">
        <div><div class="k">Fonds concernés</div><div class="v">${pend.length}</div></div>
        <div><div class="k">Réinvestissement moyen</div><div class="v">${Math.round(pend.reduce((s,d)=>s+d.reinvest,0)/(pend.length||1))} %</div></div>
        <div><div class="k">Versement</div><div class="v">au prorata des parts</div></div>
      </div>
    </div>
    <div class="vhead">
      <div><h2>Distributions par fonds</h2><div class="sub">Gains redistribués au prorata · réinvestis ou versés au wallet</div></div>
    </div>
    <div class="panel" style="padding:8px 20px;">
      <table>
        <thead><tr><th>Fonds</th><th>Période</th><th>Gain distribuable</th><th>Réinvesti</th><th>Versé wallet</th><th>Statut</th><th></th></tr></thead>
        <tbody id="distBody">
          ${DISTRIB.map((d,i)=>{const f=FMAP[d.fund];return `
          <tr data-dist="${i}">
            <td><div class="fcell"><div class="fi"><span class="ic" data-ic="${f.ic}"></span></div><div class="nm">${f.nm}</div></div></td>
            <td style="color:var(--muted);">${d.period}</td>
            <td class="num">${d.gain.toFixed(1).replace('.',',')} M</td>
            <td class="num">${d.reinvest}%</td>
            <td class="num">${100-d.reinvest}%</td>
            <td data-distpill="${i}">${d.status==='paid'?'<span class="pill pill-green"><span class="ic" data-ic="check"></span>Versée</span>':'<span class="pill pill-gold">À verser</span>'}</td>
            <td style="text-align:right;">${d.status==='paid'?'<span class="sub" style="color:var(--muted);">terminée</span>':'<button class="mini gold" data-runidx="'+i+'"><span class="ic" data-ic="gift"></span>Distribuer</button>'}</td>
          </tr>`;}).join('')}
        </tbody>
      </table>
    </div>
    <div class="infobox" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Le réinvestissement automatique est piloté par chaque investisseur dans l'app. Le solde est <b>versé au wallet</b>. Montants <b>illustratifs</b>.</div></div>`;
  }

  function vCompliance(){
    return `
    <div class="vhead"><div><h2>Conformité & documents</h2><div class="sub">Information réglementaire des fonds · mentions obligatoires</div></div></div>
    <div class="grid" style="grid-template-columns:1.4fr 1fr;">
      <div class="panel">
        <div class="ph"><div><h3>Documents par fonds</h3><div class="sub">DICI · rapport · règlement — fournis par le partenaire</div></div></div>
        <div class="doclist">
          ${FUNDS.slice(0,6).map(f=>`
          <div class="docrow">
            <div class="di"><span class="ic" data-ic="${f.ic}"></span></div>
            <div><div class="nm">${f.nm}</div><div class="meta">${f.partner} · ${f.spec}</div></div>
            <div class="right">
              <span class="pill pill-green" style="height:24px;"><span class="ic" data-ic="check"></span>À jour</span>
              <button class="mini gh" data-toast="Ouverture DICI · ${f.nm}"><span class="ic" data-ic="download"></span>DICI</button>
            </div>
          </div>`).join('')}
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div class="panel">
          <div class="ph"><div><h3>Mentions affichées</h3></div></div>
          <div style="display:flex; flex-direction:column; gap:11px;">
            <div class="togrow"><div style="flex:1;"><div class="t">Performances illustratives</div><div class="s">Mention sous chaque courbe</div></div><div class="sw on" data-toast="Mention verrouillée (obligatoire)"></div></div>
            <div class="togrow"><div style="flex:1;"><div class="t">Capital non garanti</div><div class="s">Rappel au moment d'investir</div></div><div class="sw on" data-toast="Mention verrouillée (obligatoire)"></div></div>
            <div class="togrow"><div style="flex:1;"><div class="t">Gestionnaires génériques</div><div class="s">Aucune société nommée</div></div><div class="sw on" data-toast="Mention verrouillée (obligatoire)"></div></div>
          </div>
        </div>
        <div class="panel">
          <div class="ph"><div><h3>KYC investisseur</h3></div></div>
          <div class="dwkv"><span class="k">Niveau requis pour investir</span><span class="v">Vérifié</span></div>
          <div class="dwkv"><span class="k">Comptes éligibles</span><span class="v">5 764</span></div>
          <div class="dwkv"><span class="k">Souscriptions bloquées (KYC)</span><span class="v" style="color:var(--gold-deep);">28</span></div>
        </div>
      </div>
    </div>
    <div class="infobox" style="margin-top:18px;"><span class="ic" data-ic="shield"></span><div>GODE est une <b>plateforme de souscription, de suivi et de distribution</b>. L'utilisateur n'investit pas directement en bourse : il place dans des fonds gérés par des partenaires professionnels. Le capital n'est pas garanti.</div></div>`;
  }

  const VIEWS = {
    overview:   {title:'Vue d\'ensemble', url:'vue-d-ensemble', render:vOverview},
    funds:      {title:'Fonds',          url:'fonds',          render:()=>vFunds(fundFilter)},
    partners:   {title:'Partenaires',    url:'partenaires',    render:vPartners},
    subs:       {title:'Souscriptions',  url:'souscriptions',  render:()=>vSubs(subFilter)},
    distrib:    {title:'Distributions',  url:'distributions',  render:vDistrib},
    compliance: {title:'Conformité',     url:'conformite',     render:vCompliance}
  };

  let fundFilter='all', subFilter='all', current='overview';
  const content = $('#content');

  function paint(id){
    current=id;
    content.innerHTML = VIEWS[id].render();
    $('#topTitle').textContent = VIEWS[id].title;
    $('#winurl').textContent = 'admin.gode.app/investir/'+VIEWS[id].url;
    document.querySelectorAll('.nx[data-av]').forEach(n=>n.classList.toggle('on', n.getAttribute('data-av')===id));
    content.scrollTop=0;
    window.injectIcons(content);
    // re-add the avin animation class
    const first=content.firstElementChild;
  }
  function go(id){ paint(id); }

  // ---------- drawer ----------
  const ovl=$('#ovl'), drawer=$('#drawer'), dwBody=$('#dwBody');
  let drawerFund=null, drawerStatus=null;
  function openDrawer(id){
    const f=FMAP[id]; drawerFund=id; drawerStatus=f.status;
    $('#dwTitle').textContent=f.nm;
    const fee = '1,5 %';
    dwBody.innerHTML = `
      <div class="dwhero">
        <div class="nm">${f.nm}</div>
        <div class="mg">${f.partner} · gestionnaire partenaire · ${f.spec}</div>
        <div class="perf">${f.perf}% <small>/ an*</small></div>
      </div>
      <div class="dwlabel">Caractéristiques</div>
      <div class="panel" style="padding:6px 16px;">
        <div class="dwkv"><span class="k">Encours sous gestion</span><span class="v">${f.aum.toFixed(1).replace('.',',')} Md FCFA</span></div>
        <div class="dwkv"><span class="k">Niveau de risque</span><span class="v">${f.riskL} (${f.risk}/5)</span></div>
        <div class="dwkv"><span class="k">Horizon conseillé</span><span class="v">${f.horizon}</span></div>
        <div class="dwkv"><span class="k">Montant minimum</span><span class="v">${fmt(f.min)} FCFA</span></div>
        <div class="dwkv"><span class="k">Frais d'entrée GODE</span><span class="v">${fee}</span></div>
        <div class="dwkv"><span class="k">Souscripteurs</span><span class="v">${fmt(f.subs)}</span></div>
      </div>
      <div class="dwlabel">Composition</div>
      <div class="panel" style="padding:16px;">
        <div class="barlist">
          ${f.alloc.map(a=>`<div class="alloc"><div class="row1"><span class="nm">${a[0]}</span><span class="pc">${a[1]}%</span></div><div class="track"><div class="fill" style="width:${a[1]}%"></div></div></div>`).join('')}
        </div>
      </div>
      <div class="dwlabel">Statut de souscription</div>
      <div class="togrow">
        <div style="flex:1;"><div class="t" id="dwStatusT">${f.status==='open'?'Ouvert à la souscription':'Fermé à la souscription'}</div><div class="s">Les investisseurs ${f.status==='open'?'peuvent':'ne peuvent pas'} placer dans ce fonds</div></div>
        <div class="sw ${f.status==='open'?'on':''}" id="dwSw"></div>
      </div>
    `;
    window.injectIcons(dwBody);
    $('#dwSw').addEventListener('click', function(){
      this.classList.toggle('on');
      drawerStatus = this.classList.contains('on')?'open':'closed';
      $('#dwStatusT').textContent = drawerStatus==='open'?'Ouvert à la souscription':'Fermé à la souscription';
      this.nextElementSibling; // noop
      $('#dwStatusT').nextElementSibling.textContent = 'Les investisseurs '+(drawerStatus==='open'?'peuvent':'ne peuvent pas')+' placer dans ce fonds';
    });
    ovl.classList.add('on'); drawer.classList.add('on');
  }
  function closeDrawer(){ ovl.classList.remove('on'); drawer.classList.remove('on'); }
  ovl.addEventListener('click', closeDrawer);
  $('#dwClose').addEventListener('click', closeDrawer);
  $('#dwCancel').addEventListener('click', closeDrawer);
  $('#dwSave').addEventListener('click', function(){
    if(drawerFund){
      FMAP[drawerFund].status = drawerStatus;
      const f=FMAP[drawerFund];
      // update table cell if visible
      const cell=document.querySelector('[data-statuscell="'+drawerFund+'"]');
      if(cell){ cell.innerHTML=statusPill(f.status); window.injectIcons(cell); }
      showToast(f.nm+' · '+(f.status==='open'?'ouvert':'fermé')+' à la souscription ✓');
    }
    closeDrawer();
  });

  // ---------- global click delegation ----------
  document.addEventListener('click', function(e){
    // nav
    const nav=e.target.closest('.nx[data-av]'); if(nav){ go(nav.getAttribute('data-av')); return; }
    const avlink=e.target.closest('[data-av-link]'); if(avlink){ go(avlink.getAttribute('data-av-link')); return; }

    // toast buttons
    const tt=e.target.closest('[data-toast]'); if(tt){ showToast(tt.getAttribute('data-toast')); return; }

    // funds filter
    const fs=e.target.closest('#fseg div'); if(fs){ fundFilter=fs.getAttribute('data-f'); paint('funds'); return; }
    // subs filter
    const ss=e.target.closest('#sseg div'); if(ss){ subFilter=ss.getAttribute('data-s'); paint('subs'); return; }

    // manage fund (drawer) — stop row handler
    const mng=e.target.closest('[data-manage]'); if(mng){ e.stopPropagation(); openDrawer(mng.getAttribute('data-manage')); return; }
    const row=e.target.closest('tr[data-fund]'); if(row){ openDrawer(row.getAttribute('data-fund')); return; }

    // valuation queue
    const val=e.target.closest('[data-val]'); if(val){
      const card=val.closest('.vq'); if(card.classList.contains('gone')) return;
      const fid=card.getAttribute('data-vq'); const f=FMAP[fid];
      card.classList.add('gone');
      VALQ=VALQ.filter(v=>v.fund!==fid);
      const c=$('#valCount'); if(c) c.textContent=VALQ.length;
      showToast(f.nm+' · valorisé — parts attribuées aux souscriptions en attente ✓');
      return;
    }

    // run distribution
    const run=e.target.closest('[data-runidx]'); if(run){
      const i=+run.getAttribute('data-runidx'); DISTRIB[i].status='paid';
      const pill=document.querySelector('[data-distpill="'+i+'"]');
      if(pill){ pill.innerHTML='<span class="pill pill-green"><span class="ic" data-ic="check"></span>Versée</span>'; window.injectIcons(pill); }
      run.outerHTML='<span class="sub" style="color:var(--muted);">terminée</span>';
      // update badge
      const remaining=DISTRIB.filter(d=>d.status==='pending').length;
      const b=$('#distBadge'); if(b) b.textContent=remaining;
      showToast(FMAP[DISTRIB[i].fund].nm+' · distribution lancée au prorata des parts ✓');
      return;
    }

    // toggles (compliance) handled by data-toast already if present
    const sw=e.target.closest('.sw[data-toast]'); if(sw){ /* locked, toast fired above */ return; }
  });

  // ---------- init ----------
  window.injectIcons(document.body);
  go('overview');
})();
