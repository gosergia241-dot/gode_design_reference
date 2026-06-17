// ===== GODE Back Office — vues additionnelles (Investir, Fonds, Notifications, Rapports, Tarification, Rôles) =====
(function(){
  const D = window.BO;
  const fmt = window.BOH.fmt;

  // --- helpers locaux (mêmes styles que bo-views.js) ---
  function kpi(ic,bg,fg,val,label,delta,dir,vclass){
    let icoStyle;
    if(bg.indexOf(':')>-1){ const p=bg.split(':'); icoStyle='background:#'+p[0]+'; color:var(--'+p[1]+')'; }
    else icoStyle='background:var(--'+bg+'); color:var(--'+(fg||'ink')+')';
    const d = delta ? '<span class="delta '+dir+'">'+delta+'</span>' : '<span class="delta flat">—</span>';
    return `<div class="kpi"><div class="top"><div class="ico" style="${icoStyle}"><span class="ic" data-ic="${ic}"></span></div>${d}</div><div class="v ${vclass||''}">${val}</div><div class="k">${label}</div></div>`;
  }
  function stPill(s){
    const M={ active:['pill-green','<span class="dot-g"></span>Actif'], pending:['pill-gold','En attente'],
      validated:['pill-green','<span class="dot-g"></span>Validée'], done:['pill-green','<span class="dot-g"></span>Distribué'],
      open:['pill-green','● Ouvert'], closed:['pill-ink','Distribué'], low:['pill-gold','Fermé'], suspended:['pill-red','Suspendu'] };
    const m=M[s]||['pill-ink',s]; return '<span class="pill '+m[0]+'">'+m[1]+'</span>';
  }
  function tabs(seg,cur,items){
    return `<div class="toolbar"><div class="fseg" data-seg="${seg}" style="flex-wrap:wrap;">${items.map(it=>`<div class="${cur===it[0]?'on':''}" data-f="${it[0]}">${it[1]}</div>`).join('')}</div></div>`;
  }

  // ================= INVESTISSEMENTS (onglets) =================
  function invest(filter){
    filter=filter||'portefeuilles';
    let body='';
    if(filter==='portefeuilles'){
      body=`<div class="panel tight"><table><thead><tr><th>Investisseur</th><th>Investi</th><th>Valeur actuelle</th><th>Plus-value</th><th>Fonds</th><th>Statut</th><th></th></tr></thead>
        <tbody>${D.PORTFOLIOS.map(p=>{const g=p.value-p.invested; const pc=((g/p.invested)*100).toFixed(1).replace('.',',');return `
        <tr>
          <td><div class="ucell"><div class="avatar" style="width:34px;height:34px;font-size:13px;">${p.ini}</div><div class="nm">${p.inv}</div></div></td>
          <td class="num">${fmt(p.invested)} F</td>
          <td class="num">${fmt(p.value)} F</td>
          <td class="pos">+${fmt(g)} <span style="font-weight:600;">(+${pc}%)</span></td>
          <td><span class="pill pill-ink">${p.funds} fonds</span></td>
          <td>${stPill(p.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-toast="Portefeuille de ${p.inv}">Voir</button></td>
        </tr>`;}).join('')}</tbody></table></div>`;
    } else if(filter==='souscriptions'){
      body=`<div class="panel tight"><table><thead><tr><th>Référence</th><th>Investisseur</th><th>Fonds</th><th>Montant</th><th>Date</th><th>Statut</th><th></th></tr></thead>
        <tbody>${D.SUBSCRIPTIONS.map(s=>`
        <tr>
          <td class="mono" style="font-size:12px; font-weight:600;">${s.id}</td>
          <td>${s.inv}</td>
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="chart"></span></div><div class="nm">${s.fund}</div></div></td>
          <td class="num">${fmt(s.amt)} F</td>
          <td style="color:var(--muted);">${s.date}</td>
          <td>${stPill(s.status)}</td>
          <td style="text-align:right;">${s.status==='pending'?`<button class="mini ok" data-sub="${s.id}"><span class="ic" data-ic="check"></span>Valider</button>`:'<span class="sub" style="color:var(--muted);">traitée</span>'}</td>
        </tr>`).join('')}</tbody></table></div>`;
    } else {
      body=`<div class="panel tight"><table><thead><tr><th>Fonds</th><th>Période</th><th>Gains à distribuer</th><th>Investisseurs</th><th>Statut</th><th></th></tr></thead>
        <tbody>${D.DISTRIBUTIONS.map(d=>`
        <tr>
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="gift"></span></div><div class="nm">${d.fund}</div></div></td>
          <td><span class="pill pill-ink">${d.period}</span></td>
          <td class="num" style="color:var(--gold-deep);">${fmt(d.gain)} F</td>
          <td class="num">${fmt(d.invs)}</td>
          <td>${stPill(d.status)}</td>
          <td style="text-align:right;">${d.status==='pending'?`<button class="mini gold" data-toast="Distribution ${d.fund} · ${d.period} lancée ✓"><span class="ic" data-ic="gift"></span>Distribuer</button>`:'<span class="sub" style="color:var(--muted);">clôturée</span>'}</td>
        </tr>`).join('')}</tbody></table></div>`;
    }
    return `
    <div class="vhead"><div><h2>Investissements</h2><div class="sub">Portefeuilles investisseurs · souscriptions · distributions · gestionnaires partenaires</div></div>
      <div class="right"><a class="mini gold" href="GODE V3 - Admin Investir.html" style="text-decoration:none;"><span class="ic" data-ic="arrow-up-right"></span>Console Investir dédiée</a></div></div>
    <div class="kpis c4" style="margin-bottom:18px;">
      ${kpi('chart','15140F:gold','','98,4 <small>Md</small>','Encours sous gestion','+4,2%','up','gold')}
      ${kpi('users','bg2','ink','6 420','Investisseurs actifs','+214','up')}
      ${kpi('clock','gold-soft','gold-deep','2','Souscriptions à valider','','flat','gold')}
      ${kpi('gift','green-soft','green-deep','144 <small>M</small>','Gains à distribuer','3 fonds','flat','green')}
    </div>
    ${tabs('invest',filter,[['portefeuilles','Portefeuilles'],['souscriptions','Souscriptions'],['distributions','Distributions']])}
    ${body}
    <div class="infobox neutral" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Les fonds sont gérés par des <b>gestionnaires partenaires professionnels</b> ; GODE assure le suivi et la distribution. Pas d'investissement direct en bourse par l'utilisateur. Performances illustratives.</div></div>`;
  }

  // ================= FONDS (onglets) =================
  function fonds(filter){
    filter=filter||'gestionnaires';
    let body='';
    if(filter==='gestionnaires'){
      body=`<div class="panel tight"><table><thead><tr><th>Gestionnaire</th><th>Spécialité</th><th>Encours géré</th><th>Fonds</th><th>Statut</th><th></th></tr></thead>
        <tbody>${D.MANAGERS.map(m=>`
        <tr>
          <td><div class="ucell"><div class="avatar" style="width:34px;height:34px;font-size:13px;">${m.ini}</div><div class="nm">${m.nm}</div></div></td>
          <td><span class="sub" style="color:var(--muted);">${m.type}</span></td>
          <td class="num">${m.aum.toFixed(1).replace('.',',')} Md</td>
          <td><span class="pill pill-ink">${m.funds} fonds</span></td>
          <td>${stPill(m.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-toast="Convention ${m.nm}">Convention</button></td>
        </tr>`).join('')}</tbody></table></div>
        <div class="infobox neutral" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Gestionnaires <b>génériques</b> à ce stade — les sociétés de gestion réelles seront conventionnées avant lancement.</div></div>`;
    } else if(filter==='disponibles'){
      body=`<div class="panel tight"><table><thead><tr><th>Fonds</th><th>Gestionnaire</th><th>Encours</th><th>Perf / an*</th><th>Investisseurs</th><th>Statut</th><th></th></tr></thead>
        <tbody>${D.FUNDS.map(f=>`
        <tr>
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="chart"></span></div><div class="nm">${f.nm}</div></div></td>
          <td><span class="sub" style="color:var(--muted);">Partenaire · ${f.spec}</span></td>
          <td class="num">${f.aum.toFixed(1).replace('.',',')} Md</td>
          <td class="pos">${f.perf}%</td>
          <td class="num">${fmt(f.invs)}</td>
          <td>${f.status==='open'?'<span class="pill pill-green">● Ouvert</span>':'<span class="pill pill-ink">Fermé</span>'}</td>
          <td style="text-align:right;">${f.status==='open'?'<button class="mini no" data-toast="'+f.nm+' suspendu">Suspendre</button>':'<button class="mini ok" data-toast="'+f.nm+' publié ✓">Publier</button>'}</td>
        </tr>`).join('')}</tbody></table></div>`;
    } else {
      const mx=Math.max(...D.FUNDS.map(f=>parseFloat(f.perf.replace(',','.').replace('+',''))));
      body=`<div class="panel">
        <div class="ph"><div><h3>Performances annualisées*</h3><div class="sub">Par fonds · illustratif</div></div></div>
        <div class="barlist">${D.FUNDS.map(f=>{const v=parseFloat(f.perf.replace(',','.').replace('+',''));return `<div class="alloc"><div class="row1"><span class="nm">${f.nm}</span><span class="amt" style="margin-left:auto; white-space:nowrap; color:var(--muted);">${f.spec}</span><span class="pc" style="margin-left:14px; color:var(--green-deep);">${f.perf}%</span></div><div class="track"><div class="fill ${v>=12?'green':v>=6?'gold':''}" style="width:${Math.round(v/mx*100)}%"></div></div></div>`;}).join('')}</div>
        <div class="infobox" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>* Performances <b>illustratives</b> de démonstration — ne préjugent pas des rendements futurs.</div></div>
      </div>`;
    }
    return `
    <div class="vhead"><div><h2>Fonds</h2><div class="sub">Gestionnaires partenaires · fonds disponibles · performances</div></div></div>
    <div class="kpis c4" style="margin-bottom:18px;">
      ${kpi('bookmark','bg2','ink','6','Fonds au catalogue','+1','up')}
      ${kpi('user-plus','bg2','ink','4','Gestionnaires partenaires','','flat')}
      ${kpi('chart','15140F:gold','','67,9 <small>Md</small>','Encours total fonds','+5,1%','up','gold')}
      ${kpi('bolt','green-soft','green-deep','+9,8 <small>%</small>','Perf. moyenne / an*','','flat','green')}
    </div>
    ${tabs('fonds',filter,[['gestionnaires','Gestionnaires'],['disponibles','Fonds disponibles'],['performances','Performances']])}
    ${body}`;
  }

  // ================= NOTIFICATIONS =================
  function notifications(filter){
    filter=filter||'all';
    const rows=D.NOTIFS.filter(n=> filter==='all'?true:n.type===filter);
    const counts={}; Object.keys(D.NOTIF_TYPES).forEach(t=>counts[t]=D.NOTIFS.filter(n=>n.type===t).length);
    const lvlCol={high:'var(--red)',med:'var(--gold)',low:'var(--muted2)'};
    const typeIc={kyc:'shield',credit:'card',fraude:'zap',systeme:'settings',support:'message'};
    return `
    <div class="vhead"><div><h2>Notifications</h2><div class="sub">Centre d'alertes unifié · KYC, crédit, fraude, système & support</div></div>
      <div class="right"><button class="mini gh" data-toast="Toutes les notifications marquées comme lues"><span class="ic" data-ic="check"></span>Tout marquer lu</button></div></div>
    <div class="toolbar"><div class="fseg" data-seg="notifications" style="flex-wrap:wrap;">
      <div class="${filter==='all'?'on':''}" data-f="all">Toutes · ${D.NOTIFS.length}</div>
      ${Object.keys(D.NOTIF_TYPES).map(t=>`<div class="${filter===t?'on':''}" data-f="${t}">${D.NOTIF_TYPES[t]} · ${counts[t]}</div>`).join('')}
    </div></div>
    <div class="tickets">${rows.map(n=>`
      <div class="ticket">
        <div class="pr" style="background:${lvlCol[n.level]}"></div>
        <div class="fi soft" style="margin-right:2px;"><span class="ic" data-ic="${typeIc[n.type]}"></span></div>
        <div class="txt"><div class="tt">${n.title}</div><div class="mt">${n.detail} · ${n.time}</div></div>
        <span class="pill pill-ink">${D.NOTIF_TYPES[n.type]}</span>
        <button class="mini gh" data-toast="Notification traitée">Traiter</button>
      </div>`).join('')||'<div class="infobox neutral"><span class="ic" data-ic="check-circle"></span><div>Aucune notification de ce type.</div></div>'}</div>`;
  }

  // ================= RAPPORTS & EXPORTS =================
  function reports(){
    const fmtBtn=(r,f,ic)=>`<button class="mini gh" data-toast="${r} · export ${f} généré ✓"><span class="ic" data-ic="${ic}"></span>${f}</button>`;
    const sel=(label,opts)=>`<div class="fld"><label>${label}</label><select>${opts.map((o,i)=>`<option${i===0?' selected':''}>${o}</option>`).join('')}</select></div>`;
    const modOpts=['Tous les modules'].concat(D.REPORTS.map(r=>r.cat));
    return `
    <div class="vhead"><div><h2>Rapports & exports</h2><div class="sub">Rapports consolidés pour la direction, les partenaires, les auditeurs & la finance</div></div>
      <div class="right"><button class="mini gold" data-toast="Pack complet généré · PDF + Excel + CSV ✓"><span class="ic" data-ic="download"></span>Tout exporter</button></div></div>
    <div class="kpis c5" style="margin-bottom:18px;">
      ${kpi('copy','bg2','ink','28','Rapports générés · auj.','+6','up')}
      ${kpi('download','gold-soft','gold-deep','143','Exportations effectuées','+22','up','gold')}
      ${kpi('users','green-soft','green-deep','8 412','Utilisateurs actifs','+4,2%','up','green')}
      ${kpi('clock','bg2','ink','48,2 <small>M</small>','Volume des transactions','+12,4%','up')}
      ${kpi('wallet','gold-soft','gold-deep','724 <small>K</small>','Revenus GODE · jour','+9,1%','up','gold')}
    </div>
    <div class="fbar">
      ${sel('Période',D.REPORT_PERIODS)}
      ${sel('Ville',D.REPORT_CITIES)}
      ${sel('Type d\'utilisateur',D.REPORT_UTYPES)}
      ${sel('Module',modOpts)}
      <button class="mini ok" style="height:40px;" data-toast="Filtres appliqués · rapports actualisés ✓"><span class="ic" data-ic="check"></span>Appliquer</button>
    </div>
    <div class="secdivider"><span class="t">Rapports disponibles · ${D.REPORTS.length} modules</span><div class="ln"></div></div>
    <div class="panel tight">
      <table><thead><tr><th>Rapport</th><th>Module</th><th>Volume</th><th>Mis à jour</th><th style="text-align:right;">Formats d'export</th></tr></thead>
      <tbody>${D.REPORTS.map(r=>`
        <tr>
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="${r.ic}"></span></div><div><div class="nm">${r.nm}</div><div class="sub">${r.desc}</div></div></div></td>
          <td><span class="pill pill-ink">${r.cat}</span></td>
          <td class="num" style="font-weight:600; font-size:12.5px;">${r.vol}</td>
          <td style="color:var(--muted); font-size:12.5px;">${r.updated}</td>
          <td><div style="display:flex; gap:6px; justify-content:flex-end;">${fmtBtn(r.nm,'PDF','printer')}${fmtBtn(r.nm,'Excel','grid')}${fmtBtn(r.nm,'CSV','copy')}</div></td>
        </tr>`).join('')}</tbody></table>
    </div>
    <div class="infobox neutral" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Les rapports sont horodatés et signés. Chaque export (PDF · Excel · CSV) est tracé dans le <b>journal d'audit</b> avec l'auteur, le périmètre et l'horodatage.</div></div>`;
  }

  // ================= TARIFICATION =================
  function pricing(){
    const step=(p,cat,idx)=>`
      <div class="setrow">
        <div class="st"><div class="t">${p.mod}</div><div class="s">${p.note}</div></div>
        ${p.locked
          ? `<div style="display:flex; align-items:center; gap:10px;"><span class="num" style="font-size:15px; color:var(--gold-deep);">${p.fee} ${p.unit}</span><span class="pill pill-ink"><span class="ic" data-ic="lock" style="width:12px;height:12px;"></span>GODE</span></div>`
          : `<div style="display:flex; align-items:center; gap:13px;"><span class="num" style="font-size:16px; color:var(--gold-deep); min-width:62px; text-align:right; white-space:nowrap;">${p.fee} ${p.unit}</span><button class="mini gh" data-price="${cat}:${idx}"><span class="ic" data-ic="sliders"></span>Modifier</button></div>`}
      </div>`;
    const plaf=(p,idx)=>`
      <tr>
        <td><div class="ucell"><div class="fi soft"><span class="ic" data-ic="${p.nm.includes('Agent')?'user-plus':p.nm.includes('Marchand')?'store':p.nm.includes('Vérifié')?'shield':'user'}"></span></div><div><div class="nm">${p.nm}</div><div style="font-size:11.5px; color:var(--muted);">${p.sub}</div></div></div></td>
        <td style="text-align:right; font-weight:700; font-variant-numeric:tabular-nums;">${p.solde} F</td>
        <td style="text-align:right; font-variant-numeric:tabular-nums; color:var(--ink2);">${p.mois==='—'?'<span style="color:var(--muted2)">—</span>':p.mois+' F'}</td>
        <td style="text-align:right; font-variant-numeric:tabular-nums; color:var(--ink2);">${p.op} F</td>
        <td style="text-align:center;"><button class="mini gh" data-price="plaf:${idx}"><span class="ic" data-ic="sliders"></span>Modifier</button></td>
      </tr>`;
    const logRow=(l)=>`
      <tr>
        <td><div class="ucell"><div class="fi soft"><span class="ic" data-ic="user"></span></div><div class="nm">${l.who}</div></div></td>
        <td style="color:var(--ink2);">${l.field}</td>
        <td style="text-align:right; color:var(--red); font-variant-numeric:tabular-nums; text-decoration:line-through; opacity:.75;">${l.old}</td>
        <td style="text-align:right; color:var(--green-deep); font-weight:700; font-variant-numeric:tabular-nums;">${l.neu}</td>
        <td style="white-space:nowrap; color:var(--muted);">${l.date}</td>
        <td style="white-space:nowrap; font-family:var(--mono); font-size:12px; color:var(--muted);">${l.time}</td>
      </tr>`;
    return `
    <div class="vhead"><div><h2>Tarification</h2><div class="sub">Frais, commissions & plafonds · pilotable sans intervention technique · chaque modification est journalisée</div></div>
      <div class="right"><span class="pill pill-gold">Frais GODE standard · 1,5 %</span></div></div>

    <div class="secdivider"><span class="t">1 · Frais GODE par opération</span><div class="ln"></div></div>
    <div class="grid2 even">
      <div class="panel">
        <div class="ph"><div><h3>Transferts & services</h3><div class="sub">Appliqués en temps réel sur chaque transaction</div></div></div>
        ${D.PRICING.slice(0,4).map((p,i)=>step(p,'fee',i)).join('')}
      </div>
      <div class="panel">
        <div class="ph"><div><h3>Marchands & transport</h3><div class="sub">Encaissement, billets, dépôt/retrait</div></div></div>
        ${D.PRICING.slice(4).map((p,i)=>step(p,'fee',i+4)).join('')}
      </div>
    </div>
    <div class="infobox green" style="margin-top:14px;"><span class="ic" data-ic="shield"></span><div>Règle protégée&nbsp;: <b>dépôt & retrait gratuits</b> pour le client. La commission agent 0,25 % est toujours prise en charge par GODE et ne peut être facturée à l'utilisateur.</div></div>

    <div class="secdivider"><span class="t">2 · Commissions réseau</span><div class="ln"></div></div>
    <div class="panel">
      <div class="ph"><div><h3>Reversées par GODE aux acteurs</h3><div class="sub">Agent · Superviseur · Marchand · Transporteur</div></div></div>
      ${D.COMMISSIONS.map((p,i)=>step(p,'comm',i)).join('')}
    </div>

    <div class="secdivider"><span class="t">3 · Plafonds par type de compte</span><div class="ln"></div></div>
    <div class="panel tight" style="overflow-x:auto;">
      <table style="min-width:720px;"><thead><tr><th>Type de compte</th><th style="text-align:right;">Solde max</th><th style="text-align:right;">Cumul / mois</th><th style="text-align:right;">Max / opération</th><th style="text-align:center;">Action</th></tr></thead>
      <tbody>${D.PLAFONDS.map((p,i)=>plaf(p,i)).join('')}</tbody></table>
    </div>

    <div class="secdivider"><span class="t">4 · Journal des modifications</span><div class="ln"></div></div>
    <div class="panel tight" style="overflow-x:auto;">
      <table style="min-width:820px;"><thead><tr><th>Qui</th><th>Élément modifié</th><th style="text-align:right;">Ancienne valeur</th><th style="text-align:right;">Nouvelle valeur</th><th>Date</th><th>Heure</th></tr></thead>
      <tbody>${D.PRICING_LOG.map(logRow).join('')}</tbody></table>
    </div>
    <div class="infobox neutral" style="margin-top:14px;"><span class="ic" data-ic="lock"></span><div>Toute modification de frais, commission ou plafond est <b>tracée</b> (auteur, ancienne & nouvelle valeur, date & heure) et reportée dans <b>Audit & Sécurité</b>. Réservé aux profils <b>Finance</b> et <b>Super Admin</b>.</div></div>

    <div style="display:flex; justify-content:flex-end; margin-top:18px;"><button class="btn btn-ink" style="height:46px; padding:0 26px;" data-toast="Grille tarifaire enregistrée ✓ · modification journalisée"><span class="ic" data-ic="check"></span>Enregistrer la grille</button></div>`;
  }

  // ================= TIROIR — ÉDITION TARIFICATION =================
  function pricingDrawer(ref){
    const parts=ref.split(':'); const cat=parts[0]; const idx=+parts[1];

    if(cat==='plaf'){
      const p=D.PLAFONDS[idx];
      const ic=p.nm.includes('Agent')?'user-plus':p.nm.includes('Marchand')?'store':p.nm.includes('Vérifié')?'shield':'user';
      return {kicker:'Plafond de compte', title:p.nm,
        body:`
        <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="${ic}" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${p.nm}</div><div class="mg">${p.sub}</div></div></div>
        <div class="dwlabel">Limites du compte · FCFA</div>
        <div class="panel tight">
          <div class="dwkv"><span class="k">Solde maximum</span><span class="v"><input class="tinput" id="plafSolde" value="${p.solde}" inputmode="numeric"> <small style="color:var(--muted); font-weight:600;">F</small></span></div>
          <div class="dwkv"><span class="k">Cumul mensuel</span><span class="v"><input class="tinput" id="plafMois" value="${p.mois==='—'?'':p.mois}" placeholder="— illimité" inputmode="numeric"> <small style="color:var(--muted); font-weight:600;">F</small></span></div>
          <div class="dwkv"><span class="k">Max / opération</span><span class="v"><input class="tinput" id="plafOp" value="${p.op}" inputmode="numeric"> <small style="color:var(--muted); font-weight:600;">F</small></span></div>
        </div>
        <div class="infobox" style="margin-top:16px;"><span class="ic" data-ic="lock"></span><div>Modifier un plafond est une <b>action sensible</b> : elle est tracée dans le journal de la grille et reportée dans <b>Audit &amp; Sécurité</b>.</div></div>`,
        foot:`<button class="btn btn-out" data-dw="close">Annuler</button><button class="btn btn-ink" data-priceact="save-plaf" data-id="${idx}"><span class="ic" data-ic="check"></span>Enregistrer</button>`};
    }

    const arr=cat==='fee'?D.PRICING:D.COMMISSIONS;
    const p=arr[idx];
    const kic=cat==='fee'?'Frais GODE par opération':'Commission réseau';
    const tic=cat==='fee'?'receipt':'user-plus';
    return {kicker:kic, title:p.mod,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="${tic}" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${p.mod}</div><div class="mg">${p.note}</div></div></div>
      <div class="dwlabel">Taux appliqué</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Valeur actuelle</span><span class="v" style="color:var(--gold-deep);">${p.fee} ${p.unit}</span></div>
        <div class="dwkv"><span class="k">Nouveau taux</span><span class="v"><input class="tinput" id="rateVal" value="${p.fee}" inputmode="decimal" style="width:92px;"> <small style="color:var(--muted); font-weight:600;">${p.unit}</small></span></div>
      </div>
      ${cat==='fee'
        ? '<div class="infobox green" style="margin-top:16px;"><span class="ic" data-ic="shield"></span><div>Rappel&nbsp;: <b>dépôt &amp; retrait restent gratuits</b> pour le client. Le standard GODE est de <b>1,5&nbsp;%</b>.</div></div>'
        : '<div class="infobox neutral" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Commission <b>reversée par GODE</b> à l\'acteur réseau — sans incidence sur le tarif facturé au client.</div></div>'}
      <div class="infobox" style="margin-top:12px;"><span class="ic" data-ic="lock"></span><div>Cette modification sera <b>journalisée</b> (auteur · ancienne → nouvelle valeur · date &amp; heure).</div></div>`,
      foot:`<button class="btn btn-out" data-dw="close">Annuler</button><button class="btn btn-ink" data-priceact="save-rate" data-cat="${cat}" data-id="${idx}"><span class="ic" data-ic="check"></span>Enregistrer le taux</button>`};
  }

  // ================= FORMULAIRES CRUD =================
  const fGrp=(label,inner)=>`<div class="fgrp"><label>${label}</label>${inner}</div>`;
  const fInput=(id,val,ph,extra)=>`<input class="finput" id="${id}" value="${val==null?'':String(val).replace(/"/g,'&quot;')}" placeholder="${ph||''}" ${extra||''}>`;

  // --- Agent : créer / modifier ---
  function agentFormDrawer(ref){
    const isNew = ref==='new';
    const a = isNew ? null : D.AGENTS.find(x=>x.id===ref.split(':')[1]);
    if(!isNew && !a) return null;
    const v=(k,d)=> a ? a[k] : (d==null?'':d);
    return {kicker: isNew?'Enrôlement agent':'Modifier l\'agent', title: isNew?'Nouvel agent':a.nm,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="${isNew?'user-plus':'pencil'}" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${isNew?'Création d\'un point agent':a.nm}</div><div class="mg">${isNew?'Commission 0,25 % prise en charge par GODE':a.id+' · '+a.city}</div></div></div>
      <div class="dwlabel">Identité du point</div>
      ${fGrp('Nom du point agent', fInput('agNm', v('nm',''), 'Ex. Guichet Kinkala'))}
      <div class="frow2">
        ${fGrp('Ville / zone', fInput('agCity', v('city',''), 'Ex. Brazzaville · Bacongo'))}
        ${fGrp('Initiale', fInput('agIni', v('ini',''), 'G', 'maxlength="1"'))}
      </div>
      <div class="dwlabel">Flotte & statut</div>
      <div class="frow2">
        ${fGrp('Solde flotte initial (FCFA)', fInput('agFloat', a?a.float:'', '0', 'inputmode="numeric"'))}
        ${fGrp('Statut', `<select class="finput" id="agStatus"><option value="active"${(!a||a.status==='active')?' selected':''}>Actif</option><option value="pending"${a&&a.status==='pending'?' selected':''}>En attente</option><option value="off"${a&&a.status==='off'?' selected':''}>Suspendu</option></select>`)}
      </div>
      <div class="infobox ${isNew?'green':'neutral'}" style="margin-top:4px;"><span class="ic" data-ic="${isNew?'shield':'lock'}"></span><div>${isNew?'Le nouvel agent reçoit un <b>identifiant AG-xxxx</b> et démarre avec une commission réseau de <b>0,25 %</b> prise en charge par GODE.':'Toute modification de la fiche agent est <b>journalisée</b> dans Audit &amp; Sécurité.'}</div></div>`,
      foot:`<button class="btn btn-out" data-dw="close">Annuler</button><button class="btn btn-ink" data-agentsave="${ref}"><span class="ic" data-ic="check"></span>${isNew?'Créer l\'agent':'Enregistrer'}</button>`};
  }

  // --- Tontine : modifier ---
  function tontineFormDrawer(ref){
    const t = D.TONTINES.find(x=>x.id===ref.split(':')[1]);
    if(!t) return null;
    return {kicker:'Modifier la tontine', title:t.nm,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="pencil" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${t.nm}</div><div class="mg">${t.id} · tour ${t.turn}</div></div></div>
      <div class="dwlabel">Paramètres de la tontine</div>
      ${fGrp('Nom de la tontine', fInput('tnNm', t.nm, 'Ex. Tontine Mbongui'))}
      <div class="frow2">
        ${fGrp('Membres', fInput('tnMembers', t.members, '6', 'inputmode="numeric"'))}
        ${fGrp('Tour en cours', fInput('tnTurn', t.turn, '3/6'))}
      </div>
      ${fGrp('Bénéficiaire courant', fInput('tnBenef', t.benef, 'Nom du bénéficiaire'))}
      ${fGrp('Statut', `<select class="finput" id="tnStatus"><option value="active"${t.status==='active'?' selected':''}>Active</option><option value="litige"${t.status==='litige'?' selected':''}>Litige</option><option value="closed"${t.status==='closed'?' selected':''}>Clôturée</option></select>`)}
      <div class="infobox neutral" style="margin-top:4px;"><span class="ic" data-ic="lock"></span><div>La <b>cagnotte séquestrée</b> (${fmt(t.pot)} FCFA) ne peut pas être modifiée manuellement — elle suit les cotisations réelles. Toute modification est <b>journalisée</b>.</div></div>`,
      foot:`<button class="btn btn-out" data-dw="close">Annuler</button><button class="btn btn-ink" data-tontinesave="${t.id}"><span class="ic" data-ic="check"></span>Enregistrer</button>`};
  }

  // --- Confirmation de suppression (utilisateur · marchand · rôle) ---
  function confirmDelDrawer(ref){
    const i=ref.indexOf(':'); const kind=ref.slice(0,i); const key=ref.slice(i+1);
    let nm='', sub='', warn='';
    if(kind==='user'){ const u=D.USERS.find(x=>x.id===key); if(!u) return null; nm=u.nm; sub=u.id+' · '+u.city;
      warn='Le compte, le profil et l\'historique wallet seront <b>définitivement supprimés</b>. Cette action est <b>irréversible</b>.'; }
    else if(kind==='merchant'){ const m=D.MERCHANTS.find(x=>x.id===key); if(!m) return null; nm=m.nm; sub=m.id+' · '+m.type;
      warn='Le <b>point de vente</b>, son QR d\'encaissement et son accès marchand seront <b>supprimés</b>. Les transactions passées restent archivées.'; }
    else if(kind==='role'){ if(D.ORG_ROLES.indexOf(key)<0) return null; nm=key; sub='Profil d\'accès interne · matrice CRUD';
      warn='Le rôle et sa <b>matrice de permissions CRUD</b> seront <b>supprimés</b>. Les collaborateurs portant ce rôle devront être réaffectés à un autre profil.'; }
    else return null;
    const ic = kind==='user'?'user':kind==='merchant'?'store':'shield';
    return {kicker:'Confirmer la suppression', title:nm,
      body:`
      <div class="dwhero" style="background:linear-gradient(135deg,#3a1714,#1d0f0d);"><div class="av" style="background:rgba(214,90,72,.22); color:#F0A99E;"><span class="ic" data-ic="${ic}" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${nm}</div><div class="mg">${sub}</div></div></div>
      <div class="delwarn" style="margin-top:18px;"><span class="ic" data-ic="trash"></span><div><div class="t">Supprimer définitivement&nbsp;?</div><div class="s">${warn}</div></div></div>
      <div class="infobox neutral" style="margin-top:14px;"><span class="ic" data-ic="lock"></span><div>L'opération est <b>tracée dans Audit &amp; Sécurité</b> (action sensible) et nécessite un profil Super Admin.</div></div>`,
      foot:`<button class="btn btn-out" data-dw="close">Annuler</button><button class="btn btn-danger" data-delconfirm="${ref}"><span class="ic" data-ic="trash"></span>Supprimer définitivement</button>`};
  }

  Object.assign(window.BOV, {invest, fonds, notifications, reports, pricing});
  Object.assign(window.BODraw, {pricing: pricingDrawer, agentForm: agentFormDrawer, tontineForm: tontineFormDrawer, confirmDel: confirmDelDrawer});
})();
