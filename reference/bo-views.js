// ===== GODE Back Office — views & drawer builders =====
(function(){
  const D = window.BO;
  const fmt = n => Math.round(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' ');
  const cap = s => s.charAt(0).toUpperCase()+s.slice(1);

  // ---- shared pill / helpers ----
  function kycPill(k){
    if(k==='verified') return '<span class="pill pill-green"><span class="ic" data-ic="check"></span>Vérifié</span>';
    if(k==='pending')  return '<span class="pill pill-gold">En attente</span>';
    if(k==='standard') return '<span class="pill pill-ink">Standard</span>';
    return '';
  }
  function statusPill(s){
    const M={
      active:['pill-green','<span class="dot-g"></span>Actif'], suspended:['pill-red','Suspendu'],
      low:['pill-gold','Activité basse'], off:['pill-ink','Hors service'],
      review:['pill-gold','En revue'], done:['pill-green','<span class="dot-g"></span>Complété'],
      pending:['pill-gold','En attente'], litige:['pill-red','Litige'],
      late:['pill-red','En retard'], repaid:['pill-green','<span class="dot-g"></span>Remboursé'],
      open:['pill-green','● Ouvert'], closed:['pill-ink','Fermé'],
      reached:['pill-green','<span class="dot-g"></span>Objectif atteint'], locked:['pill-ink','<span class="dot-k"></span>Verrouillé'],
      watch:['pill-gold','Sous surveillance']
    };
    const m=M[s]||['pill-ink',s];
    return '<span class="pill '+m[0]+'">'+m[1]+'</span>';
  }
  function trustChip(t){
    const col = t>=80?'var(--green)':t>=60?'var(--gold)':'var(--red)';
    return '<span class="trust"><span class="tnum" style="color:'+col+'">'+t+'</span><span class="tbar"><i style="width:'+t+'%;background:'+col+'"></i></span></span>';
  }
  function conic(segs){ // [[pc,color],...]
    let a=0, parts=[];
    segs.forEach(s=>{ parts.push(s[1]+' '+a+'% '+(a+s[0])+'%'); a+=s[0]; });
    return 'conic-gradient('+parts.join(',')+')';
  }

  // ================= 1. DASHBOARD =================
  function dashboard(){
    const acts=[[38,'#15140F'],[24,'#C49A28'],[18,'#3F8B73'],[9,'#9C7A16'],[6,'#9AA0A6'],[5,'#C58F8F']];
    const actNames=[['Transferts',38,'#15140F'],['Paiements',24,'#C49A28'],['Dépôts / Retraits',18,'#3F8B73'],['Tontines',9,'#9C7A16'],['Crédit',6,'#9AA0A6'],['Investissement',5,'#C58F8F']];
    const rev=[['Frais d\'envoi (1,5%)',42,'gold'],['Paiements marchands',23,''],['Crédit',16,''],['Investissement',11,'green'],['Factures & recharges',8,'']];
    const tdays=[['Lun',58],['Mar',64],['Mer',52],['Jeu',71],['Ven',83],['Sam',88],['Dim',74]];
    const maxT=88;
    const growth=[['Jan',62],['Fév',68],['Mar',74],['Avr',81],['Mai',90],['Juin',100]];
    return `
    <div class="kpis c5">
      ${kpi('users','bg2','ink','24 706','Utilisateurs','+318','up')}
      ${kpi('bolt','green-soft','green-deep','8 412','Actifs aujourd\'hui','+4,2%','up')}
      ${kpi('user-plus','gold-soft','gold-deep','318','Nouveaux · 24 h','+12%','up')}
      ${kpi('shield','green-soft','green-deep','5 764','Comptes vérifiés','+86','up')}
      ${kpi('user','bg2','ink','18 942','Non vérifiés','','flat')}
    </div>
    <div class="kpis c5" style="margin-top:14px;">
      ${kpi('chart','15140F:gold','','48,2 <small>M</small>','Volume transigé · jour','+12,4%','up','gold')}
      ${kpi('wallet','gold-soft','gold-deep','724 <small>K</small>','Revenus GODE · jour','+9,1%','up','gold')}
      ${kpi('wallet','gold-soft','gold-deep','18,6 <small>M</small>','Revenus GODE · mois','+15%','up','gold')}
      ${kpi('user-plus','bg2','ink','183 <small>/ 196</small>','Agents actifs','+6','up')}
      ${kpi('store','bg2','ink','1 204','Marchands actifs','+22','up')}
    </div>
    <div class="kpis c5" style="margin-top:14px;">
      ${kpi('bus','bg2','ink','86','Flottes actives','+3','up')}
      ${kpi('card','bg2','ink','312 <small>M</small>','Encours crédits','+4,8%','up')}
      ${kpi('chart','green-soft','green-deep','98,4 <small>Md</small>','Encours investissements','+4,2%','up','green')}
      ${kpi('lock','bg2','ink','1,42 <small>Md</small>','Total des coffres','+6,4%','up')}
      ${kpi('users','bg2','ink','2 318','Tontines actives','+41','up')}
    </div>

    <div class="grid2 even" style="margin-top:20px;">
      <div class="panel">
        <div class="ph"><div><h3>Transactions par jour</h3><div class="sub">7 derniers jours · milliers d'opérations</div></div><div class="act" data-toast="Export du volume généré">Exporter</div></div>
        <div class="chart">
          ${tdays.map((d,i)=>`<div class="bar ${i===tdays.length-1?'acc':''}"><div class="b" style="height:${Math.round(d[1]/maxT*100)}%"><span class="val">${d[1]}</span></div><div class="lab">${d[0]}</div></div>`).join('')}
        </div>
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Répartition des activités</h3><div class="sub">Part du volume par type</div></div></div>
        <div class="donutwrap">
          <div class="donut" style="background:${conic(acts)}"><div class="ctr"><div class="n">48,2M</div><div class="l">volume / j</div></div></div>
          <div class="legend">${actNames.map(a=>`<div class="lg"><span class="sw" style="background:${a[2]}"></span><span class="nm">${a[0]}</span><span class="pc">${a[1]}%</span></div>`).join('')}</div>
        </div>
      </div>
    </div>

    <div class="grid2 even" style="margin-top:16px;">
      <div class="panel">
        <div class="ph"><div><h3>Revenus par module</h3><div class="sub">Contribution aux revenus GODE · ce mois</div></div></div>
        <div class="barlist">
          ${rev.map(r=>`<div class="alloc"><div class="row1"><span class="nm">${r[0]}</span><span class="pc">${r[1]}%</span></div><div class="track"><div class="fill ${r[2]}" style="width:${r[1]}%"></div></div></div>`).join('')}
        </div>
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Croissance utilisateurs</h3><div class="sub">Base totale · indice 6 mois</div></div></div>
        <div class="chart">
          ${growth.map((g,i)=>`<div class="bar ${i===growth.length-1?'acc':''}"><div class="b" style="height:${g[1]}%"><span class="val">${i===growth.length-1?'24,7K':''}</span></div><div class="lab">${g[0]}</div></div>`).join('')}
        </div>
      </div>
    </div>`;
  }
  function kpi(ic,bg,fg,val,label,delta,dir,vclass){
    let icoStyle;
    if(bg.indexOf(':')>-1){ const p=bg.split(':'); icoStyle='background:#'+p[0]+'; color:var(--'+p[1]+')'; }
    else icoStyle='background:var(--'+bg+'); color:var(--'+(fg||'ink')+')';
    const d = delta ? '<span class="delta '+dir+'">'+delta+'</span>' : '<span class="delta flat">—</span>';
    return `<div class="kpi"><div class="top"><div class="ico" style="${icoStyle}"><span class="ic" data-ic="${ic}"></span></div>${d}</div><div class="v ${vclass||''}">${val}</div><div class="k">${label}</div></div>`;
  }

  // ================= 2. UTILISATEURS =================
  function users(filter){
    filter=filter||'all';
    const rows=D.USERS.filter(u=> filter==='all'?true : filter==='suspended'?u.status==='suspended' : u.kyc===filter);
    return `
    <div class="vhead"><div><h2>Gestion des utilisateurs</h2><div class="sub">24 706 comptes · recherche par nom, téléphone, @handle ou ID</div></div></div>
    <div class="toolbar">
      <div class="searchbox"><span class="ic" data-ic="search"></span><input placeholder="Rechercher un utilisateur…"></div>
      <div class="fseg" data-seg="users">
        ${['all:Tous','verified:Vérifiés','pending:En attente','standard:Standard','suspended:Suspendus'].map(o=>{const[v,l]=o.split(':');return `<div class="${filter===v?'on':''}" data-f="${v}">${l}</div>`;}).join('')}
      </div>
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Utilisateur</th><th>ID</th><th>Téléphone</th><th>Solde</th><th>KYC</th><th>Trust Score</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(u=>`
        <tr class="tap" data-user="${u.id}">
          <td><div class="ucell"><div class="avatar" style="width:34px;height:34px;font-size:13px;">${u.ini}</div><div><div class="nm">${u.nm}</div><div class="sub">${u.h} · ${u.city}</div></div></div></td>
          <td class="mono" style="font-size:12px;">${u.id}</td>
          <td style="color:var(--ink2);">${u.phone}</td>
          <td class="num">${fmt(u.bal)} F</td>
          <td>${kycPill(u.kyc)}</td>
          <td>${trustChip(u.trust)}</td>
          <td>${statusPill(u.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-user="${u.id}">Gérer</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= 3. KYC =================
  function kyc(filter){
    filter=filter||'pending';
    const rows=D.KYC.filter(k=>k.status===filter);
    const counts={pending:D.KYC.filter(k=>k.status==='pending').length, approved:D.KYC.filter(k=>k.status==='approved').length, rejected:D.KYC.filter(k=>k.status==='rejected').length};
    return `
    <div class="vhead"><div><h2>Validation KYC</h2><div class="sub">Vérification d'identité · plafond Standard 200 000 → Vérifié 2 000 000 FCFA</div></div>
      <div class="right"><span class="pill pill-gold">${counts.pending} en attente</span></div></div>
    <div class="toolbar"><div class="fseg" data-seg="kyc">
      <div class="${filter==='pending'?'on':''}" data-f="pending">En attente · ${counts.pending}</div>
      <div class="${filter==='approved'?'on':''}" data-f="approved">Approuvées · ${counts.approved}</div>
      <div class="${filter==='rejected'?'on':''}" data-f="rejected">Refusées · ${counts.rejected}</div>
    </div></div>
    <div class="panel tight">
      <table><thead><tr><th>Dossier</th><th>Référence</th><th>Pièce</th><th>Soumis</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(k=>`
        <tr class="tap" data-kyc="${k.id}">
          <td><div class="ucell"><div class="avatar" style="width:34px;height:34px;font-size:13px;">${k.ini}</div><div class="nm">${k.nm}</div></div></td>
          <td class="mono" style="font-size:12px;">${k.id}</td>
          <td>${k.doc}</td>
          <td style="color:var(--muted);">${k.time}</td>
          <td>${k.status==='approved'?'<span class="pill pill-green"><span class="ic" data-ic="check"></span>Approuvé</span>':k.status==='rejected'?'<span class="pill pill-red">Refusé · '+(k.motif||'')+'</span>':'<span class="pill pill-gold">En attente</span>'}</td>
          <td style="text-align:right;"><button class="mini gh" data-kyc="${k.id}">${k.status==='pending'?'Examiner':'Consulter'}</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= 4. AGENTS =================
  function agents(){
    return `
    <div class="vhead"><div><h2>Gestion des agents</h2><div class="sub">183 / 196 agents en service · commission 0,25 % prise en charge par GODE</div></div>
      <div class="right"><button class="mini gold" data-agentform="new"><span class="ic" data-ic="plus"></span>Nouvel agent</button></div></div>
    <div class="kpis c3" style="margin-bottom:18px;">
      ${kpi('user-plus','green-soft','green-deep','183 <small>/ 196</small>','Agents en service','+6','up')}
      ${kpi('wallet','15140F:gold','','7,99 <small>M</small>','Flotte totale','','flat','gold')}
      ${kpi('chart','gold-soft','gold-deep','879 <small>K</small>','Commissions · jour','+8,4%','up','gold')}
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Agent</th><th>Ville</th><th>Solde flotte</th><th>Cash-in / jour</th><th>Commissions</th><th>Statut</th><th></th></tr></thead>
      <tbody>${D.AGENTS.map(a=>`
        <tr class="tap" data-agent="${a.id}">
          <td><div class="ucell"><div class="avatar" style="width:34px;height:34px;font-size:13px;">${a.ini}</div><div><div class="nm">${a.nm}</div><div class="sub mono">${a.id}</div></div></div></td>
          <td>${a.city}</td>
          <td class="num">${fmt(a.float)}</td>
          <td class="num">${fmt(a.cashin)}</td>
          <td class="num" style="color:var(--gold-deep);">${fmt(a.comm)}</td>
          <td>${statusPill(a.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-agent="${a.id}">Gérer</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= 5. MARCHANDS =================
  function merchants(filter){
    filter=filter||'all';
    const rows=D.MERCHANTS.filter(m=> filter==='all'?true:m.type===filter);
    const types=['all','Boutique','Entreprise','Restaurant','Pharmacie'];
    return `
    <div class="vhead"><div><h2>Gestion des marchands</h2><div class="sub">1 204 marchands actifs · encaissements via QR GODE</div></div></div>
    <div class="toolbar"><div class="fseg" data-seg="merchants">
      ${types.map(t=>`<div class="${filter===t?'on':''}" data-f="${t}">${t==='all'?'Tous':t}</div>`).join('')}
    </div></div>
    <div class="panel tight">
      <table><thead><tr><th>Marchand</th><th>Type</th><th>Chiffre d'affaires</th><th>Paiements</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(m=>`
        <tr>
          <td><div class="ucell"><div class="fi soft"><span class="ic" data-ic="store"></span></div><div><div class="nm">${m.nm}</div><div class="sub mono">${m.id}</div></div></div></td>
          <td><span class="pill pill-ink">${m.type}</span></td>
          <td class="num">${fmt(m.ca)} F</td>
          <td class="num">${fmt(m.pmts)}</td>
          <td>${statusPill(m.status)}</td>
          <td style="text-align:right; display:flex; gap:6px; justify-content:flex-end;">
            ${m.status==='review'?'<button class="mini ok" data-toast="'+m.nm+' validé ✓"><span class="ic" data-ic="check"></span>Valider</button>':''}
            ${m.status==='suspended'?'<button class="mini green" data-toast="'+m.nm+' réactivé ✓">Réactiver</button>':'<button class="mini no" data-toast="'+m.nm+' suspendu">Suspendre</button>'}
            <button class="mini gh" data-del="merchant:${m.id}" title="Supprimer le point de vente" style="padding:0 9px;"><span class="ic" data-ic="trash"></span></button>
          </td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= 6. TRANSACTIONS =================
  function tx(filter){
    filter=filter||'all';
    const rows=D.TX.filter(t=> filter==='all'?true:t.type===filter);
    const types=['all','Transfert','Dépôt','Retrait','Paiement marchand','Crédit','Tontine','Investissement'];
    return `
    <div class="vhead"><div><h2>Transactions</h2><div class="sub">Journal global · filtrable par type, utilisateur, agent ou marchand</div></div>
      <div class="right"><button class="mini gh" data-toast="Export CSV des transactions généré"><span class="ic" data-ic="download"></span>Exporter</button></div></div>
    <div class="toolbar">
      <div class="searchbox"><span class="ic" data-ic="search"></span><input placeholder="Référence, utilisateur, agent…"></div>
      <div class="fseg" data-seg="tx" style="flex-wrap:wrap;">
        ${types.map(t=>`<div class="${filter===t?'on':''}" data-f="${t}">${t==='all'?'Tous':t}</div>`).join('')}
      </div>
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Référence</th><th>Type</th><th>Parties</th><th>Montant</th><th>Frais</th><th>Statut</th><th>Heure</th></tr></thead>
      <tbody>${rows.map(t=>`
        <tr>
          <td class="mono" style="font-size:12px; font-weight:600;">${t.ref}</td>
          <td>${t.type}</td>
          <td><span style="color:var(--ink2);">${t.from}</span> <span style="color:var(--muted2);">→</span> <span style="color:var(--ink2);">${t.to}</span></td>
          <td class="num">${fmt(t.amt)}</td>
          <td class="num" style="color:${t.fee?'var(--gold-deep)':'var(--muted)'};">${t.fee?fmt(t.fee):'—'}</td>
          <td>${statusPill(t.status)}</td>
          <td style="color:var(--muted); font-size:12.5px;">${t.time}</td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= 7. TONTINES =================
  function tontines(){
    return `
    <div class="vhead"><div><h2>Tontines</h2><div class="sub">2 318 tontines actives · cagnottes séquestrées par GODE</div></div></div>
    <div class="panel tight">
      <table><thead><tr><th>Tontine</th><th>Membres</th><th>Cagnotte</th><th>Bénéficiaire</th><th>Tour</th><th>Statut</th><th></th></tr></thead>
      <tbody>${D.TONTINES.map(t=>`
        <tr class="tap" data-tontine="${t.id}">
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="users"></span></div><div><div class="nm">${t.nm}</div><div class="sub mono">${t.id}</div></div></div></td>
          <td class="num">${t.members}</td>
          <td class="num">${fmt(t.pot)} F</td>
          <td>${t.benef}</td>
          <td><span class="pill pill-ink">${t.turn}</span></td>
          <td>${statusPill(t.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-tontine="${t.id}">Auditer</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= 8. CRÉDIT =================
  function credit(filter){
    filter=filter||'all';
    const rows=D.CREDITS.filter(c=> filter==='all'?true:c.status===filter);
    return `
    <div class="vhead"><div><h2>Crédit</h2><div class="sub">Encours 312 M FCFA · adossé au Trust Score GODE</div></div></div>
    <div class="toolbar"><div class="fseg" data-seg="credit">
      ${['all:Tous','active:En cours','late:En retard','pending:À valider','repaid:Remboursés'].map(o=>{const[v,l]=o.split(':');return `<div class="${filter===v?'on':''}" data-f="${v}">${l}</div>`;}).join('')}
    </div></div>
    <div class="panel tight">
      <table><thead><tr><th>Emprunteur</th><th>Produit</th><th>Montant</th><th>Échéance</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(c=>`
        <tr>
          <td><div class="ucell"><div class="avatar" style="width:34px;height:34px;font-size:13px;">${c.ini}</div><div><div class="nm">${c.nm}</div><div class="sub mono">${c.id}</div></div></div></td>
          <td>${c.product}</td>
          <td class="num">${fmt(c.amt)} F</td>
          <td style="color:var(--ink2);">${c.due}${c.late?' <span style="color:var(--red); font-weight:700;">· +'+c.late+'j</span>':''}</td>
          <td>${statusPill(c.status)}</td>
          <td style="text-align:right; display:flex; gap:6px; justify-content:flex-end;">
            ${c.status==='pending'?'<button class="mini ok" data-toast="Crédit '+c.id+' validé ✓"><span class="ic" data-ic="check"></span>Valider</button>':''}
            ${c.status==='late'?'<button class="mini gold" data-toast="Crédit '+c.id+' rééchelonné ✓">Rééchelonner</button>':''}
            ${(c.status==='active')?'<button class="mini gh" data-toast="Suivi du crédit '+c.id+'">Suivre</button>':''}
            ${c.status==='repaid'?'<span class="sub" style="color:var(--muted);">clôturé</span>':''}
          </td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= 9. INVESTISSEMENTS =================
  function invest(){
    return `
    <div class="vhead"><div><h2>Investissements</h2><div class="sub">Plateforme de souscription · gestionnaires partenaires génériques · perfs illustratives</div></div>
      <div class="right"><a class="mini gold" href="GODE V3 - Admin Investir.html" style="text-decoration:none;"><span class="ic" data-ic="arrow-up-right"></span>Console Investir dédiée</a></div></div>
    <div class="kpis c3" style="margin-bottom:18px;">
      ${kpi('chart','15140F:gold','','98,4 <small>Md</small>','Encours sous gestion','+4,2%','up','gold')}
      ${kpi('users','bg2','ink','6 420','Investisseurs actifs','+214','up')}
      ${kpi('gift','gold-soft','gold-deep','144 <small>M</small>','Gains à distribuer','3 fonds','flat','gold')}
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Fonds</th><th>Gestionnaire</th><th>Encours</th><th>Perf / an*</th><th>Investisseurs</th><th>Statut</th><th></th></tr></thead>
      <tbody>${D.FUNDS.map(f=>`
        <tr>
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="chart"></span></div><div class="nm">${f.nm}</div></div></td>
          <td><span class="sub" style="color:var(--muted);">Partenaire · ${f.spec}</span></td>
          <td class="num">${f.aum.toFixed(1).replace('.',',')} Md</td>
          <td class="pos">${f.perf}%</td>
          <td class="num">${fmt(f.invs)}</td>
          <td>${statusPill(f.status)}</td>
          <td style="text-align:right;">${f.status==='open'?'<button class="mini gold" data-toast="Distribution lancée · '+f.nm+'"><span class="ic" data-ic="gift"></span>Distribuer</button>':'<button class="mini gh" data-toast="'+f.nm+' republié ✓">Publier</button>'}</td>
        </tr>`).join('')}</tbody></table>
    </div>
    <div class="infobox neutral" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>L'administration fine des fonds (catalogue, partenaires, souscriptions, distributions, conformité) se trouve dans la <b>console Investir dédiée</b>. * Performances illustratives.</div></div>`;
  }

  // ================= 10. PARAMÈTRES =================
  function settings(){
    return `
    <div class="vhead"><div><h2>Paramètres système</h2><div class="sub">Configuration métier · modifiable sans intervention technique · chaque changement est journalisé</div></div>
      <div class="right"><span class="pill pill-gold"><span class="ic" data-ic="lock" style="width:12px;height:12px;"></span>Super Admin requis</span></div></div>

    <div class="secdivider"><span class="t">Configuration métier</span><div class="ln"></div></div>
    <div class="grid2 even">
      <div class="panel">
        <div class="ph"><div><h3>Tarification</h3><div class="sub">Frais GODE par module · appliqués en temps réel</div></div><div class="fi soft"><span class="ic" data-ic="receipt"></span></div></div>
        ${setStep('Frais GODE standard','Envoi P2P, factures, recharges','1,5','%')}
        ${setStep('Frais marchands','Encaissement QR commerçant','1,5','%')}
        ${setStep('Frais transport','Billet & course (wallet / QR)','1,5','%')}
        ${setStep('Frais investissement','À la souscription d\'un fonds','1,5','%')}
        ${setStep('Frais crédit','Pénalité de retard / semaine','2','%')}
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Limites & plafonds</h3><div class="sub">Encadrement KYC des comptes</div></div><div class="fi soft"><span class="ic" data-ic="shield"></span></div></div>
        ${setStep('Compte non vérifié','Plafond de solde · Standard','200','K')}
        ${setStep('Compte vérifié','Plafond de solde · après KYC','2 000','K')}
        ${setStep('Réception mensuelle','Cumul entrant / mois · Vérifié','10','M')}
        <div class="infobox neutral" style="margin-top:14px;"><span class="ic" data-ic="info"></span><div>Au-delà du plafond, les opérations entrantes sont mises en attente de validation KYC.</div></div>
      </div>
    </div>

    <div class="grid2 even" style="margin-top:16px;">
      <div class="panel">
        <div class="ph"><div><h3>Agents</h3><div class="sub">Commissions réseau · prises en charge par GODE</div></div><div class="fi soft"><span class="ic" data-ic="user-plus"></span></div></div>
        ${setStep('Commission dépôt','Cash-in · client 0 F','0,25','%')}
        ${setStep('Commission retrait','Cash-out · client 0 F','0,25','%')}
        ${setStep('Bonus volume','Au-delà de 5 M FCFA / jour','0,1','%')}
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Crédit</h3><div class="sub">Éligibilité & encadrement du risque</div></div><div class="fi soft"><span class="ic" data-ic="card"></span></div></div>
        ${setStep('Trust Score minimum','Seuil d\'éligibilité','60','/100')}
        ${setStep('Montant maximum','Plafond crédit utilisateur','2 000','K')}
        ${setStep('Durée maximale','Remboursement étalé','12','mois')}
      </div>
    </div>

    <div class="grid2 even" style="margin-top:16px;">
      <div class="panel">
        <div class="ph"><div><h3>Investissement</h3><div class="sub">Paramètres des fonds & souscriptions</div></div><div class="fi soft"><span class="ic" data-ic="chart"></span></div></div>
        ${setStep('Montant minimum','Ticket d\'entrée souscription','10','K')}
        ${setStep('Délai de retrait','Disponibilité après demande','48','h')}
        ${setStep('Fonds disponibles','Produits ouverts à la souscription','5','fonds')}
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Transport</h3><div class="sub">Flotte, chauffeurs & billetterie</div></div><div class="fi soft"><span class="ic" data-ic="bus"></span></div></div>
        ${setStep('Commission flotte','Part GODE par recette','1,5','%')}
        ${setStep('Reversement chauffeur','Part nette reversée','80','%')}
        ${setStep('Frais billet & course','Paiement wallet / QR','1,5','%')}
      </div>
    </div>

    <div class="secdivider" style="margin-top:22px;"><span class="t">Règles protégées & bascules</span><div class="ln"></div></div>
    <div class="grid2 even">
      <div class="panel">
        <div class="ph"><div><h3>Bascules opérationnelles</h3></div></div>
        <div style="display:flex; flex-direction:column; gap:11px;">
          ${tog('Détection de présence (dépôt)','Dépôt gratuit si client à ≤ 10 m de l\'agent · sinon requalifié en envoi 1,5 %',true)}
          ${tog('Réinvestissement automatique','Proposé par défaut sur les fonds',true)}
          ${tog('Mode maintenance','Suspend les opérations entrantes',false)}
        </div>
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Garde-fous</h3><div class="sub">Règles non désactivables</div></div></div>
        <div class="setrow"><div class="st"><div class="t">Dépôt & retrait gratuits</div><div class="s">Le client ne paie jamais le cash-in / cash-out</div></div><span class="pill pill-green"><span class="ic" data-ic="lock" style="width:12px;height:12px;"></span>Protégé</span></div>
        <div class="setrow"><div class="st"><div class="t">Commission agent absorbée</div><div class="s">Les 0,25 % sont toujours pris en charge par GODE</div></div><span class="pill pill-green"><span class="ic" data-ic="lock" style="width:12px;height:12px;"></span>Protégé</span></div>
        <div class="setrow" style="border-bottom:none;"><div class="st"><div class="t">Double validation</div><div class="s">Opérations sensibles &gt; seuils ci-dessus</div></div><span class="pill pill-green"><span class="ic" data-ic="lock" style="width:12px;height:12px;"></span>Protégé</span></div>
      </div>
    </div>

    <div class="infobox green" style="margin-top:16px;"><span class="ic" data-ic="shield"></span><div>Toute modification de la configuration métier est <b>tracée dans Audit & Sécurité</b> (auteur, valeur avant / après, horodatage) et requiert un profil <b>Super Admin</b>.</div></div>
    <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:18px;">
      <button class="btn btn-ghost" style="height:46px; padding:0 22px;" data-toast="Modifications annulées">Annuler</button>
      <button class="btn btn-ink" style="height:46px; padding:0 26px;" data-act="config-save"><span class="ic" data-ic="check"></span>Enregistrer & journaliser</button>
    </div>`;
  }
  function setStep(t,s,val,unit){
    return `<div class="setrow"><div class="st"><div class="t">${t}</div><div class="s">${s}</div></div>
      <div class="stepper" data-stepper><button data-step="-1">−</button><div class="val">${val}<small>${unit}</small></div><button data-step="1">+</button></div></div>`;
  }
  function tog(t,s,on){ return `<div class="togrow"><div style="flex:1;"><div class="t">${t}</div><div class="s">${s}</div></div><div class="sw ${on?'on':''}" data-toggle></div></div>`; }

  // ================= 11. SUPPORT =================
  function support(filter){
    filter=filter||'open';
    const rows=D.TICKETS.filter(t=>t.status===filter);
    const counts={open:D.TICKETS.filter(t=>t.status==='open').length, progress:D.TICKETS.filter(t=>t.status==='progress').length, resolved:D.TICKETS.filter(t=>t.status==='resolved').length};
    const catData=[['KYC',26,'gold'],['Paiement',31,''],['Crédit',18,''],['Tontine',14,'green'],['Investissement',11,'']];
    const prCol={high:'var(--red)',med:'var(--gold)',low:'var(--muted2)'};
    return `
    <div class="vhead"><div><h2>Centre de support</h2><div class="sub">Tickets & litiges · ${counts.open} ouverts, ${counts.progress} en cours</div></div></div>
    <div class="grid2">
      <div>
        <div class="toolbar"><div class="fseg" data-seg="support">
          <div class="${filter==='open'?'on':''}" data-f="open">Ouverts · ${counts.open}</div>
          <div class="${filter==='progress'?'on':''}" data-f="progress">En cours · ${counts.progress}</div>
          <div class="${filter==='resolved'?'on':''}" data-f="resolved">Résolus · ${counts.resolved}</div>
        </div></div>
        <div class="tickets">${rows.map(t=>`
          <div class="ticket">
            <div class="pr" style="background:${prCol[t.pr]}"></div>
            <div class="txt"><div class="tt">${t.subj}</div><div class="mt">${t.id} · ${t.user} · ${t.time}</div></div>
            <span class="pill pill-ink">${t.cat}</span>
            ${t.status!=='resolved'?'<button class="mini gh" data-toast="Ticket '+t.id+' ouvert">Traiter</button>':'<span class="pill pill-green"><span class="ic" data-ic="check"></span>Résolu</span>'}
          </div>`).join('')||'<div class="infobox neutral"><span class="ic" data-ic="check-circle"></span><div>Aucun ticket dans cette file.</div></div>'}</div>
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Par catégorie</h3><div class="sub">Répartition des tickets ouverts</div></div></div>
        <div class="barlist">${catData.map(c=>`<div class="alloc"><div class="row1"><span class="nm">${c[0]}</span><span class="pc">${c[1]}%</span></div><div class="track"><div class="fill ${c[2]}" style="width:${c[1]}%"></div></div></div>`).join('')}</div>
        <div class="infobox neutral" style="margin-top:16px;"><span class="ic" data-ic="message"></span><div>Délai de première réponse moyen&nbsp;: <b>14 min</b>. Taux de résolution&nbsp;: <b>92 %</b>.</div></div>
      </div>
    </div>`;
  }

  // ================= 12. AUDIT & SÉCURITÉ =================
  function audit(){
    return `
    <div class="vhead"><div><h2>Audit & Sécurité</h2><div class="sub">Journal des actions · connexions, modifications sensibles, rôles</div></div>
      <div class="right"><button class="mini gh" data-toast="Journal exporté"><span class="ic" data-ic="download"></span>Exporter le journal</button></div></div>
    <div class="grid2">
      <div class="panel">
        <div class="ph"><div><h3>Journal d'activité</h3><div class="sub">Actions administrateurs · aujourd'hui</div></div></div>
        <div class="doclist">${D.AUDIT.map(a=>`
          <div class="logrow">
            <div class="li"><span class="ic" data-ic="${a.sensitive?'lock':'check'}"></span></div>
            <div><span class="who">${a.who}</span> <span class="what">${a.what}</span></div>
            <span class="tag ${a.sensitive?'sensitive':''}">${a.tag}</span>
            <span class="tm">${a.time}</span>
          </div>`).join('')}</div>
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Sécurité</h3></div></div>
        <div class="dwkv"><span class="k">2FA administrateurs</span><span class="v" style="color:var(--green-deep);">Actif · 100 %</span></div>
        <div class="dwkv"><span class="k">Sessions actives</span><span class="v">12</span></div>
        <div class="dwkv"><span class="k">Tentatives bloquées · 24 h</span><span class="v" style="color:var(--gold-deep);">7</span></div>
        <div class="dwkv"><span class="k">Dernière revue des accès</span><span class="v">3 juin 2026</span></div>
        <div class="infobox green" style="margin-top:14px;"><span class="ic" data-ic="shield"></span><div>Toutes les actions sensibles sont journalisées et horodatées. <b>Aucune anomalie</b> détectée aujourd'hui.</div></div>
      </div>
    </div>
    <div class="secdivider"><span class="t">Rôles & permissions</span><div class="ln"></div></div>
    <div class="roles">${D.ROLES.map(r=>`
      <div class="rolecard"><div class="rn"><span class="ic" data-ic="${r.ic}"></span>${r.nm}</div><div class="rc">${r.desc}</div><div class="ru">${r.users} administrateur${r.users>1?'s':''}</div></div>`).join('')}</div>`;
  }

  function sevPill(s){
    const M={high:['pill-red','● Critique'],med:['pill-gold','● Moyen'],low:['pill-ink','● Faible']};
    const m=M[s]||['pill-ink',s]; return '<span class="pill '+m[0]+'">'+m[1]+'</span>';
  }
  function progressBar(bal,goal){
    if(!goal) return '<span class="sub" style="color:var(--muted);">libre</span>';
    const p=Math.min(100,Math.round(bal/goal*100));
    const col=p>=100?'green':p>=60?'gold':'';
    return `<div style="display:flex; align-items:center; gap:9px;"><div class="track" style="width:90px;"><div class="fill ${col}" style="width:${p}%"></div></div><span class="num" style="font-size:12px;">${p}%</span></div>`;
  }

  // ================= COFFRES =================
  function coffres(filter){
    filter=filter||'all';
    const rows=D.COFFRES.filter(c=> filter==='all'?true:c.type===filter);
    const types=['all','libre','objectif','verrouille','commun','arrondi'];
    return `
    <div class="vhead"><div><h2>Coffres d'épargne</h2><div class="sub">Tirelires numériques · libre, à objectif, verrouillé, commun & arrondi automatique</div></div></div>
    <div class="kpis c3" style="margin-bottom:14px;">
      ${kpi('lock','15140F:gold','','1,42 <small>Md</small>','Montant total épargné','+6,4%','up','gold')}
      ${kpi('wallet','bg2','ink','9 840','Coffres au total','+128','up')}
      ${kpi('bolt','green-soft','green-deep','7 612','Coffres actifs','+92','up')}
    </div>
    <div class="kpis c3" style="margin-bottom:18px;">
      ${kpi('check-circle','green-soft','green-deep','1 204','Objectifs atteints','+41','up')}
      ${kpi('shield','bg2','ink','1 988','Coffres verrouillés','','flat')}
      ${kpi('users','gold-soft','gold-deep','636','Coffres communs','+18','up')}
    </div>
    <div class="toolbar">
      <div class="searchbox"><span class="ic" data-ic="search"></span><input placeholder="Rechercher un coffre, un propriétaire…"></div>
      <div class="fseg" data-seg="coffres" style="flex-wrap:wrap;">
        ${types.map(t=>`<div class="${filter===t?'on':''}" data-f="${t}">${t==='all'?'Tous':D.COFFRE_TYPES[t]}</div>`).join('')}
      </div>
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Coffre</th><th>Propriétaire</th><th>Type</th><th>Solde</th><th>Objectif</th><th>Progression</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(c=>`
        <tr class="tap" data-coffre="${c.id}">
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="lock"></span></div><div><div class="nm">${c.nm}</div><div class="sub mono">${c.id}</div></div></div></td>
          <td>${c.owner}</td>
          <td><span class="pill pill-ink">${D.COFFRE_TYPES[c.type]}</span></td>
          <td class="num">${fmt(c.bal)} F</td>
          <td style="color:var(--ink2);">${c.goal?fmt(c.goal)+' F':'—'}</td>
          <td>${progressBar(c.bal,c.goal)}</td>
          <td>${statusPill(c.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-coffre="${c.id}">Détail</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= TRANSPORT =================
  function transport(filter){
    filter=filter||'all';
    const rows=D.TRANSPORT.filter(t=> filter==='all'?true:t.type===filter);
    const types=['all',...D.TRANSPORT_TYPES];
    return `
    <div class="vhead"><div><h2>Transport</h2><div class="sub">Supervision de l'activité transport GODE · bus, taxi, moto-taxi & interurbain</div></div>
      <div class="right"><button class="mini gh" data-toast="Export du rapport transport généré"><span class="ic" data-ic="download"></span>Exporter</button></div></div>
    <div class="kpis c5" style="margin-bottom:18px;">
      ${kpi('bus','bg2','ink','5 616','Courses du jour','+7,1%','up')}
      ${kpi('receipt','gold-soft','gold-deep','3 526','Billets vendus','+4,8%','up','gold')}
      ${kpi('wallet','15140F:gold','','8,11 <small>M</small>','Revenus transport · jour','+9,4%','up','gold')}
      ${kpi('qr','green-soft','green-deep','64 <small>%</small>','Paiements QR','+6 pts','up','green')}
      ${kpi('user-plus','bg2','ink','1 248','Chauffeurs actifs','+33','up')}
    </div>
    <div class="toolbar">
      <div class="searchbox"><span class="ic" data-ic="search"></span><input placeholder="Ligne, opérateur, type…"></div>
      <div class="fseg" data-seg="transport" style="flex-wrap:wrap;">
        ${types.map(t=>`<div class="${filter===t?'on':''}" data-f="${t}">${t==='all'?'Tous':t}</div>`).join('')}
      </div>
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Ligne / opérateur</th><th>Type</th><th>Courses</th><th>Usagers</th><th>Paiements QR</th><th>Revenus · jour</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(t=>`
        <tr class="tap" data-transport="${t.id}">
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="bus"></span></div><div><div class="nm">${t.nm}</div><div class="sub mono">${t.id}</div></div></div></td>
          <td><span class="pill pill-ink">${t.type}</span></td>
          <td class="num">${fmt(t.courses)}</td>
          <td class="num">${fmt(t.pax)}</td>
          <td class="num" style="color:var(--green-deep);">${t.qr}%</td>
          <td class="num">${fmt(t.rev)} F</td>
          <td>${statusPill(t.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-transport="${t.id}">Détail</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= FLOTTES =================
  function flottes(filter){
    filter=filter||'all';
    const rows=D.FLOTTES.filter(f=> filter==='all'?true:f.cat===filter);
    const cats=['all',...D.FLOTTE_CATS];
    return `
    <div class="vhead"><div><h2>Flottes</h2><div class="sub">Sociétés de bus, taxis, motos, logistique & transport privé · une flotte n'est pas qu'un bus</div></div>
      <div class="right"><button class="mini gold" data-toast="Création d'une nouvelle flotte"><span class="ic" data-ic="plus"></span>Créer une flotte</button></div></div>
    <div class="kpis c4" style="margin-bottom:18px;">
      ${kpi('building','bg2','ink','86','Flottes partenaires','+3','up')}
      ${kpi('bus','green-soft','green-deep','1 942','Véhicules actifs','+58','up')}
      ${kpi('user-plus','bg2','ink','2 410','Chauffeurs actifs','+74','up')}
      ${kpi('wallet','15140F:gold','','34,8 <small>M</small>','Revenus générés · mois','+11%','up','gold')}
    </div>
    <div class="toolbar"><div class="fseg" data-seg="flottes" style="flex-wrap:wrap;">
      ${cats.map(c=>`<div class="${filter===c?'on':''}" data-f="${c}">${c==='all'?'Toutes':c}</div>`).join('')}
    </div></div>
    <div class="panel tight">
      <table><thead><tr><th>Flotte</th><th>Catégorie</th><th>Responsable</th><th>Véhicules</th><th>Chauffeurs</th><th>Revenus · mois</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(f=>`
        <tr class="tap" data-flotte="${f.id}">
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="building"></span></div><div><div class="nm">${f.nm}</div><div class="sub mono">${f.id}</div></div></div></td>
          <td><span class="pill pill-ink">${f.cat}</span></td>
          <td>${f.mgr}</td>
          <td class="num">${f.veh}</td>
          <td class="num">${f.drv}</td>
          <td class="num">${fmt(f.rev)} F</td>
          <td>${statusPill(f.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-flotte="${f.id}">Gérer</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= FINANCE GODE =================
  function finance(){
    const maxR=Math.max(...D.REV_MONTHS.map(m=>m[1]));
    return `
    <div class="vhead"><div><h2>Finance GODE</h2><div class="sub">Revenus réels de la plateforme · frais 1,5 % + marges · données consolidées</div></div>
      <div class="right">
        <button class="mini gh" data-toast="Export Excel généré ✓"><span class="ic" data-ic="download"></span>Excel</button>
        <button class="mini gh" data-toast="Export PDF généré ✓"><span class="ic" data-ic="printer"></span>PDF</button>
        <button class="mini gh" data-toast="Export CSV généré ✓"><span class="ic" data-ic="download"></span>CSV</button>
      </div></div>
    <div class="kpis c4" style="margin-bottom:18px;">
      ${kpi('wallet','gold-soft','gold-deep','724 <small>K</small>','Revenus du jour','+9,1%','up','gold')}
      ${kpi('wallet','15140F:gold','','18,6 <small>M</small>','Revenus du mois','+15%','up','gold')}
      ${kpi('chart','green-soft','green-deep','198 <small>M</small>','Revenus annuels','+22%','up','green')}
      ${kpi('repeat','bg2','ink','11,4 <small>M</small>','Commissions collectées','frais 1,5%','flat')}
    </div>
    <div class="grid2 even">
      <div class="panel">
        <div class="ph"><div><h3>Revenus mensuels</h3><div class="sub">6 derniers mois · mois courant 18,6 M FCFA</div></div><div class="act" data-toast="Détail des revenus exporté">Détail</div></div>
        <div class="chart">
          ${D.REV_MONTHS.map((m,i)=>`<div class="bar ${i===D.REV_MONTHS.length-1?'acc':''}"><div class="b" style="height:${Math.round(m[1]/maxR*100)}%"><span class="val">${i===D.REV_MONTHS.length-1?'18,6M':''}</span></div><div class="lab">${m[0]}</div></div>`).join('')}
        </div>
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Répartition par module</h3><div class="sub">Part des revenus · ce mois</div></div></div>
        <div class="barlist">
          ${D.REVENUE.map(r=>`<div class="alloc"><div class="row1"><span class="nm">${r.mod}</span><span class="amt" style="margin-left:auto; white-space:nowrap;">${(r.amtK/1000).toFixed(2).replace('.',',')} M</span><span class="pc" style="margin-left:14px;">${r.pct}%</span></div><div class="track"><div class="fill ${r.col}" style="width:${r.pct}%"></div></div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="infobox green" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Les dépôts & retraits d'espèces restent <b>gratuits pour le client</b> ; la commission agent 0,25 % est prise en charge par GODE. Tous les autres services GODE sont facturés <b>1,5 %</b>.</div></div>`;
  }

  // ================= FRAUDE & ALERTES =================
  function fraud(filter){
    filter=filter||'all';
    const rows=D.ALERTS.filter(a=> filter==='all'?true:filter==='active'?(a.status!=='closed'):a.sev===filter);
    return `
    <div class="vhead"><div><h2>Fraude & Alertes</h2><div class="sub">Détection en temps réel · scoring comportemental & règles anti-fraude</div></div>
      <div class="right"><span class="pill pill-red">${D.ALERTS.filter(a=>a.status==='open').length} alertes ouvertes</span></div></div>
    <div class="kpis c4" style="margin-bottom:18px;">
      ${kpi('zap','gold-soft','gold-deep','18','Alertes du jour','+5','up','gold')}
      ${kpi('bolt','bg2','ink','42','Transactions suspectes','+9','up')}
      ${kpi('lock','bg2','ink','7','Comptes bloqués','+2','up')}
      ${kpi('eye','green-soft','green-deep','23','Comptes surveillés','+4','up','green')}
    </div>
    <div class="grid2">
      <div>
        <div class="toolbar"><div class="fseg" data-seg="fraud" style="flex-wrap:wrap;">
          ${['all:Toutes','active:À traiter','high:Critiques','med:Moyennes','low:Faibles'].map(o=>{const[v,l]=o.split(':');return `<div class="${filter===v?'on':''}" data-f="${v}">${l}</div>`;}).join('')}
        </div></div>
        <div class="panel tight">
          <table><thead><tr><th>Alerte</th><th>Cible</th><th>Gravité</th><th>Statut</th><th></th></tr></thead>
          <tbody>${rows.map(a=>`
            <tr class="tap" data-alert="${a.id}">
              <td><div class="ucell"><div class="fi soft"><span class="ic" data-ic="zap"></span></div><div><div class="nm">${a.kind}</div><div class="sub">${a.detail}</div></div></div></td>
              <td><div style="font-weight:700; font-size:13px;">${a.target}</div><div class="sub mono">${a.ref}</div></td>
              <td>${sevPill(a.sev)}</td>
              <td>${statusPill(a.status)}</td>
              <td style="text-align:right;"><button class="mini gh" data-alert="${a.id}">Examiner</button></td>
            </tr>`).join('')||'<tr><td colspan="5"><div class="infobox neutral"><span class="ic" data-ic="check-circle"></span><div>Aucune alerte dans ce filtre.</div></div></td></tr>'}</tbody></table>
        </div>
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Détection · aujourd'hui</h3><div class="sub">Par type de signal</div></div></div>
        <div class="barlist">${D.DETECTIONS.map(d=>{const mx=Math.max(...D.DETECTIONS.map(x=>x.n));return `<div class="alloc"><div class="row1"><span class="nm">${d.nm}</span><span class="pc">${d.n}</span></div><div class="track"><div class="fill ${d.col}" style="width:${Math.round(d.n/mx*100)}%"></div></div></div>`;}).join('')}</div>
        <div class="infobox" style="margin-top:16px;"><span class="ic" data-ic="shield"></span><div>Règle GODE active&nbsp;: un dépôt n'est gratuit que si le client est détecté à <b>≤ 10 m de l'agent</b>. Hors zone, l'opération est requalifiée en envoi (frais 1,5 %).</div></div>
      </div>
    </div>`;
  }

  // ================= DRAWERS =================
  function userDrawer(id){
    const u=D.USERS.find(x=>x.id===id); if(!u) return null;
    const suspended=u.status==='suspended';
    return {kicker:'Utilisateur', title:u.nm,
      body:`
      <div class="dwhero"><div class="av">${u.ini}</div><div style="min-width:0;"><div class="nm">${u.nm}</div><div class="mg">${u.h} · ${u.id}</div></div></div>
      <div class="dwlabel">Compte</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Solde wallet</span><span class="v">${fmt(u.bal)} FCFA</span></div>
        <div class="dwkv"><span class="k">Statut KYC</span><span class="v">${kycPill(u.kyc)}</span></div>
        <div class="dwkv"><span class="k">Trust Score</span><span class="v">${trustChip(u.trust)}</span></div>
        <div class="dwkv"><span class="k">Téléphone</span><span class="v">${u.phone}</span></div>
        <div class="dwkv"><span class="k">Ville · inscription</span><span class="v">${u.city} · ${u.joined}</span></div>
        <div class="dwkv"><span class="k">Statut compte</span><span class="v">${statusPill(u.status)}</span></div>
      </div>
      <div class="dwlabel">Historique récent</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Transfert → Awa D.</span><span class="v neg">−15 000</span></div>
        <div class="dwkv"><span class="k">Dépôt agent</span><span class="v pos">+50 000</span></div>
        <div class="dwkv"><span class="k">Investissement · Croissance</span><span class="v neg">−250 000</span></div>
      </div>
      <div class="dwlabel">Actions</div>
      <div class="actgrid">
        <button class="actbtn gold" data-act="limits"><span class="ic" data-ic="sliders"></span>Modifier limites</button>
        <button class="actbtn" data-act="pin"><span class="ic" data-ic="lock"></span>Réinitialiser PIN</button>
        <button class="actbtn" data-act="activity"><span class="ic" data-ic="clock"></span>Consulter activité</button>
        <button class="actbtn ${suspended?'':'danger'}" data-act="toggle-status" data-id="${u.id}"><span class="ic" data-ic="${suspended?'check':'x'}"></span>${suspended?'Réactiver':'Suspendre'}</button>
        <button class="actbtn danger" data-del="user:${u.id}" style="grid-column:span 2;"><span class="ic" data-ic="trash"></span>Supprimer le compte / profil</button>
      </div>`,
      foot:`<button class="btn btn-out" data-dw="close">Fermer</button><button class="btn ${suspended?'btn-ink':'btn-ink'}" data-act="toggle-status" data-id="${u.id}"><span class="ic" data-ic="${suspended?'check':'x'}"></span>${suspended?'Réactiver le compte':'Suspendre le compte'}</button>`};
  }

  function kycDrawer(id){
    const k=D.KYC.find(x=>x.id===id); if(!k) return null;
    const done=k.status!=='pending';
    return {kicker:'Dossier KYC', title:k.nm,
      body:`
      <div class="dwhero"><div class="av">${k.ini}</div><div style="min-width:0;"><div class="nm">${k.nm}</div><div class="mg">${k.id} · ${k.doc}</div></div></div>
      <div class="dwlabel">Pièces fournies</div>
      <div class="doctiles">
        <div class="doctile"><div class="ph"><span class="ic" data-ic="image"></span></div><div class="cap"><span class="ic" data-ic="check"></span>Recto pièce</div></div>
        <div class="doctile"><div class="ph"><span class="ic" data-ic="image"></span></div><div class="cap"><span class="ic" data-ic="check"></span>Verso pièce</div></div>
        <div class="doctile"><div class="ph"><span class="ic" data-ic="user"></span></div><div class="cap"><span class="ic" data-ic="check"></span>Selfie</div></div>
      </div>
      ${done?'<div class="infobox '+(k.status==='approved'?'green':'')+'" style="margin-top:18px;"><span class="ic" data-ic="'+(k.status==='approved'?'check-circle':'info')+'"></span><div>Dossier <b>'+(k.status==='approved'?'approuvé':'refusé'+(k.motif?' — '+k.motif:''))+'</b>.</div></div>':`
      <div class="dwlabel">Motif (si refus)</div>
      <div class="motifs" id="motifs">
        ${D.MOTIFS.map(m=>`<div class="motif" data-motif="${m}"><span class="rb"></span>${m}</div>`).join('')}
      </div>
      <div class="infobox" style="margin-top:14px;"><span class="ic" data-ic="info"></span><div>L'approbation fait passer le compte en <b>Vérifié</b> (plafond 2 000 000 FCFA). Vous pouvez aussi demander un complément.</div></div>`}`,
      foot: done ? `<button class="btn btn-out" data-dw="close">Fermer</button>` :
        `<button class="btn btn-out" style="flex:0 0 auto; min-width:auto; padding:0 16px;" data-kycact="complement" data-id="${k.id}">Complément</button>
         <button class="btn btn-out" style="color:var(--red); border-color:#ECC9C2;" data-kycact="reject" data-id="${k.id}"><span class="ic" data-ic="x"></span>Refuser</button>
         <button class="btn btn-ink" data-kycact="approve" data-id="${k.id}"><span class="ic" data-ic="check"></span>Approuver</button>`};
  }

  function agentDrawer(id){
    const a=D.AGENTS.find(x=>x.id===id); if(!a) return null;
    const off=a.status==='off';
    return {kicker:'Agent', title:a.nm,
      body:`
      <div class="dwhero"><div class="av">${a.ini}</div><div style="min-width:0;"><div class="nm">${a.nm}</div><div class="mg">${a.id} · ${a.city}</div></div></div>
      <div class="dwlabel">Activité du jour</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Solde flotte</span><span class="v">${fmt(a.float)} FCFA</span></div>
        <div class="dwkv"><span class="k">Cash-in</span><span class="v pos">${fmt(a.cashin)}</span></div>
        <div class="dwkv"><span class="k">Cash-out</span><span class="v">${fmt(a.cashout)}</span></div>
        <div class="dwkv"><span class="k">Commissions</span><span class="v" style="color:var(--gold-deep);">${fmt(a.comm)}</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${statusPill(a.status)}</span></div>
      </div>
      <div class="dwlabel">Performance · 30 j</div>
      <div class="panel"><div class="barlist">
        <div class="alloc"><div class="row1"><span class="nm">Objectif commissions</span><span class="pc">71%</span></div><div class="track"><div class="fill gold" style="width:71%"></div></div></div>
        <div class="alloc"><div class="row1"><span class="nm">Disponibilité flotte</span><span class="pc">88%</span></div><div class="track"><div class="fill green" style="width:88%"></div></div></div>
      </div></div>
      <div class="dwlabel">Actions</div>
      <div class="actgrid">
        <button class="actbtn gold" data-agentform="edit:${a.id}"><span class="ic" data-ic="pencil"></span>Modifier la fiche</button>
        <button class="actbtn" data-act="commission"><span class="ic" data-ic="chart"></span>Ajuster commissions</button>
        <button class="actbtn" data-act="history"><span class="ic" data-ic="clock"></span>Historique</button>
        <button class="actbtn ${off?'':'danger'}" data-act="agent-toggle" data-id="${a.id}"><span class="ic" data-ic="${off?'check':'x'}"></span>${off?'Réactiver':'Suspendre'}</button>
      </div>`,
      foot:`<button class="btn btn-out" data-agentform="edit:${a.id}"><span class="ic" data-ic="pencil"></span>Modifier</button><button class="btn btn-ink" data-act="agent-toggle" data-id="${a.id}"><span class="ic" data-ic="${off?'check':'x'}"></span>${off?'Réactiver':'Suspendre'}</button>`};
  }

  function tontineDrawer(id){
    const t=D.TONTINES.find(x=>x.id===id); if(!t) return null;
    const litige=t.status==='litige';
    return {kicker:'Tontine', title:t.nm,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="users" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${t.nm}</div><div class="mg">${t.id} · tour ${t.turn}</div></div></div>
      <div class="dwlabel">Informations</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Membres</span><span class="v">${t.members}</span></div>
        <div class="dwkv"><span class="k">Cagnotte (séquestre)</span><span class="v">${fmt(t.pot)} FCFA</span></div>
        <div class="dwkv"><span class="k">Bénéficiaire en cours</span><span class="v">${t.benef}</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${statusPill(t.status)}</span></div>
      </div>
      ${litige?'<div class="infobox" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Un <b>litige</b> est ouvert sur cette tontine. La cagnotte reste séquestrée jusqu\'à résolution.</div></div>':'<div class="infobox green" style="margin-top:16px;"><span class="ic" data-ic="check-circle"></span><div>Rotation conforme. Fonds séquestrés par GODE jusqu\'à attribution.</div></div>'}
      <div class="dwlabel">Actions</div>
      <div class="actgrid">
        <button class="actbtn gold" data-tontineform="edit:${t.id}"><span class="ic" data-ic="pencil"></span>Modifier la tontine</button>
        <button class="actbtn" data-act="audit-t"><span class="ic" data-ic="search"></span>Auditer la rotation</button>
        ${litige?'<button class="actbtn gold" data-act="resolve"><span class="ic" data-ic="check"></span>Résoudre le litige</button>':'<button class="actbtn danger" data-act="suspend-t"><span class="ic" data-ic="x"></span>Suspendre</button>'}
      </div>`,
      foot:`<button class="btn btn-out" data-dw="close">Fermer</button>${litige?'<button class="btn btn-ink" data-dwtoast="Litige résolu · cagnotte attribuée ✓"><span class="ic" data-ic="check"></span>Résoudre le litige</button>':'<button class="btn btn-ink" data-dwtoast="Audit de '+t.nm+' lancé"><span class="ic" data-ic="search"></span>Lancer un audit</button>'}`};
  }

  function coffreDrawer(id){
    const c=D.COFFRES.find(x=>x.id===id); if(!c) return null;
    const p=c.goal?Math.min(100,Math.round(c.bal/c.goal*100)):0;
    return {kicker:'Coffre', title:c.nm,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="lock" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${c.nm}</div><div class="mg">${c.id} · ${D.COFFRE_TYPES[c.type]}</div></div></div>
      <div class="dwlabel">Épargne</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Propriétaire</span><span class="v">${c.owner}${c.members?' · '+c.members+' membres':''}</span></div>
        <div class="dwkv"><span class="k">Solde</span><span class="v">${fmt(c.bal)} FCFA</span></div>
        <div class="dwkv"><span class="k">Objectif</span><span class="v">${c.goal?fmt(c.goal)+' FCFA':'Sans objectif'}</span></div>
        <div class="dwkv"><span class="k">Date cible</span><span class="v">${c.date}</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${statusPill(c.status)}</span></div>
      </div>
      ${c.goal?`<div class="dwlabel">Progression</div><div class="panel"><div class="alloc"><div class="row1"><span class="nm">${fmt(c.bal)} / ${fmt(c.goal)} F</span><span class="pc">${p}%</span></div><div class="track"><div class="fill ${p>=100?'green':'gold'}" style="width:${p}%"></div></div></div></div>`:''}
      <div class="dwlabel">Derniers dépôts</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Dépôt programmé</span><span class="v pos">+25 000</span></div>
        <div class="dwkv"><span class="k">Arrondi automatique</span><span class="v pos">+1 250</span></div>
        <div class="dwkv"><span class="k">Dépôt manuel</span><span class="v pos">+50 000</span></div>
      </div>
      <div class="dwlabel">Derniers retraits</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">${c.status==='locked'?'Retraits bloqués jusqu\'à échéance':'Retrait vers wallet'}</span><span class="v ${c.status==='locked'?'':'neg'}">${c.status==='locked'?'—':'−30 000'}</span></div>
      </div>`,
      foot:`<button class="btn btn-out" data-dw="close">Fermer</button><button class="btn btn-ink" data-dwtoast="Relevé du coffre ${c.nm} exporté ✓"><span class="ic" data-ic="download"></span>Exporter le relevé</button>`};
  }

  function transportDrawer(id){
    const t=D.TRANSPORT.find(x=>x.id===id); if(!t) return null;
    return {kicker:'Transport', title:t.nm,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="bus" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${t.nm}</div><div class="mg">${t.id} · ${t.type}</div></div></div>
      <div class="dwlabel">Activité du jour</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Courses / trajets</span><span class="v">${fmt(t.courses)}</span></div>
        <div class="dwkv"><span class="k">Usagers servis</span><span class="v">${fmt(t.pax)}</span></div>
        <div class="dwkv"><span class="k">Revenus générés</span><span class="v" style="color:var(--gold-deep);">${fmt(t.rev)} FCFA</span></div>
        <div class="dwkv"><span class="k">Paiements via QR</span><span class="v">${t.qr}%</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${statusPill(t.status)}</span></div>
      </div>
      <div class="dwlabel">Historique des paiements</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">QR · titre de transport</span><span class="v pos">+200</span></div>
        <div class="dwkv"><span class="k">QR · billet interurbain</span><span class="v pos">+5 000</span></div>
        <div class="dwkv"><span class="k">Wallet · course</span><span class="v pos">+350</span></div>
      </div>
      <div class="dwlabel">Actions</div>
      <div class="actgrid">
        <button class="actbtn" data-act="history"><span class="ic" data-ic="clock"></span>Historique trajets</button>
        <button class="actbtn gold" data-act="t-export"><span class="ic" data-ic="download"></span>Exporter revenus</button>
      </div>`,
      foot:`<button class="btn btn-out" data-dw="close">Fermer</button><button class="btn btn-ink" data-dwtoast="Rapport ${t.nm} exporté ✓"><span class="ic" data-ic="download"></span>Exporter le rapport</button>`};
  }

  function flotteDrawer(id){
    const f=D.FLOTTES.find(x=>x.id===id); if(!f) return null;
    const susp=f.status==='suspended';
    return {kicker:'Flotte', title:f.nm,
      body:`
      <div class="dwhero"><div class="av">${f.ini}</div><div style="min-width:0;"><div class="nm">${f.nm}</div><div class="mg">${f.id} · ${f.cat}</div></div></div>
      <div class="dwlabel">Informations</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Responsable</span><span class="v">${f.mgr}</span></div>
        <div class="dwkv"><span class="k">Catégorie</span><span class="v">${f.cat}</span></div>
        <div class="dwkv"><span class="k">Véhicules</span><span class="v">${f.veh}</span></div>
        <div class="dwkv"><span class="k">Chauffeurs</span><span class="v">${f.drv}</span></div>
        <div class="dwkv"><span class="k">Revenus · mois</span><span class="v" style="color:var(--gold-deep);">${fmt(f.rev)} FCFA</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${statusPill(f.status)}</span></div>
      </div>
      <div class="dwlabel">Performance · 30 j</div>
      <div class="panel"><div class="barlist">
        <div class="alloc"><div class="row1"><span class="nm">Taux d'occupation</span><span class="pc">76%</span></div><div class="track"><div class="fill gold" style="width:76%"></div></div></div>
        <div class="alloc"><div class="row1"><span class="nm">Disponibilité véhicules</span><span class="pc">${susp?'0':'91'}%</span></div><div class="track"><div class="fill green" style="width:${susp?0:91}%"></div></div></div>
      </div></div>
      <div class="dwlabel">Actions</div>
      <div class="actgrid">
        <button class="actbtn gold" data-act="f-edit"><span class="ic" data-ic="pencil"></span>Modifier la flotte</button>
        <button class="actbtn" data-act="history"><span class="ic" data-ic="clock"></span>Historique d'activité</button>
        <button class="actbtn ${susp?'':'danger'}" data-act="flotte-toggle" data-id="${f.id}"><span class="ic" data-ic="${susp?'check':'x'}"></span>${susp?'Réactiver':'Suspendre'}</button>
      </div>`,
      foot:`<button class="btn btn-out" data-dw="close">Fermer</button><button class="btn btn-ink" data-act="flotte-toggle" data-id="${f.id}"><span class="ic" data-ic="${susp?'check':'x'}"></span>${susp?'Réactiver la flotte':'Suspendre la flotte'}</button>`};
  }

  function alertDrawer(id){
    const a=D.ALERTS.find(x=>x.id===id); if(!a) return null;
    const closed=a.status==='closed';
    return {kicker:'Alerte fraude', title:a.kind,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(224,106,91,.18); color:#E89A8E;"><span class="ic" data-ic="zap" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${a.kind}</div><div class="mg">${a.id} · ${a.time}</div></div></div>
      <div class="dwlabel">Signalement</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Cible</span><span class="v">${a.target}</span></div>
        <div class="dwkv"><span class="k">Référence</span><span class="v mono" style="font-size:12px;">${a.ref}</span></div>
        <div class="dwkv"><span class="k">Gravité</span><span class="v">${sevPill(a.sev)}</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${statusPill(a.status)}</span></div>
      </div>
      <div class="infobox ${a.sev==='high'?'':'neutral'}" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>${a.detail}.</div></div>
      ${closed?'<div class="infobox green" style="margin-top:12px;"><span class="ic" data-ic="check-circle"></span><div>Alerte <b>clôturée</b> après enquête.</div></div>':`
      <div class="dwlabel">Actions</div>
      <div class="actgrid">
        <button class="actbtn danger" data-act="al-suspend"><span class="ic" data-ic="x"></span>Suspendre le compte</button>
        <button class="actbtn danger" data-act="al-block"><span class="ic" data-ic="lock"></span>Bloquer la transaction</button>
        <button class="actbtn gold" data-act="al-clear" data-id="${a.id}"><span class="ic" data-ic="check"></span>Lever l'alerte</button>
        <button class="actbtn" data-act="al-comment"><span class="ic" data-ic="message"></span>Ajouter un commentaire</button>
      </div>`}`,
      foot: closed ? `<button class="btn btn-out" data-dw="close">Fermer</button>` :
        `<button class="btn btn-out" data-dw="close">Fermer</button><button class="btn btn-ink" data-act="al-clear" data-id="${a.id}"><span class="ic" data-ic="check"></span>Lever l'alerte</button>`};
  }

  window.BOV = {dashboard,users,kyc,agents,merchants,tx,tontines,credit,invest,settings,support,audit,coffres,transport,flottes,finance,fraud};
  window.BODraw = {user:userDrawer, kyc:kycDrawer, agent:agentDrawer, tontine:tontineDrawer, coffre:coffreDrawer, transport:transportDrawer, flotte:flotteDrawer, alert:alertDrawer};
  window.BOH = {fmt};
})();
