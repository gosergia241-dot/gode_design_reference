// ===== GODE Back Office — ORGANISATION (équipe, permissions CRUD, journal, approbations, organigramme) =====
(function(){
  const D = window.BO;
  const fmt = window.BOH.fmt;
  const ini = m => (m.first[0]+m.last[0]).toUpperCase();

  function kpi(ic,bg,fg,val,label,delta,dir,vclass){
    let icoStyle;
    if(bg.indexOf(':')>-1){ const p=bg.split(':'); icoStyle='background:#'+p[0]+'; color:var(--'+p[1]+')'; }
    else icoStyle='background:var(--'+bg+'); color:var(--'+(fg||'ink')+')';
    const d = delta ? '<span class="delta '+dir+'">'+delta+'</span>' : '<span class="delta flat">—</span>';
    return `<div class="kpi"><div class="top"><div class="ico" style="${icoStyle}"><span class="ic" data-ic="${ic}"></span></div>${d}</div><div class="v ${vclass||''}">${val}</div><div class="k">${label}</div></div>`;
  }
  function memberStatus(s){ return s==='suspended' ? '<span class="pill pill-red">Suspendu</span>' : '<span class="pill pill-green"><span class="dot-g"></span>Actif</span>'; }

  // ================= ÉQUIPE GODE (+ tableau de bord Organisation) =================
  function team(filter){
    filter=filter||'all';
    const rows=D.TEAM.filter(m=> filter==='all'?true:m.dept===filter);
    const active=D.TEAM.filter(m=>m.status==='active').length;
    const susp=D.TEAM.filter(m=>m.status==='suspended').length;
    const depts=['all',...D.DEPTS];
    return `
    <div class="vhead"><div><h2>Équipe GODE</h2><div class="sub">Collaborateurs internes & droits d'accès · ${D.TEAM.length} membres</div></div>
      <div class="right"><button class="mini gold" data-toast="Création d'un collaborateur"><span class="ic" data-ic="plus"></span>Nouveau collaborateur</button></div></div>
    <div class="kpis c3" style="margin-bottom:14px;">
      ${kpi('users','15140F:gold','',D.TEAM.length,'Collaborateurs','+2','up','gold')}
      ${kpi('check-circle','green-soft','green-deep',active,'Comptes actifs','','flat','green')}
      ${kpi('lock','bg2','ink',susp,'Comptes suspendus','','flat')}
    </div>
    <div class="kpis c3" style="margin-bottom:18px;">
      ${kpi('clock','bg2','ink','8','Connectés < 1 h','','flat')}
      ${kpi('bolt','gold-soft','gold-deep','147','Actions aujourd\'hui','+23','up','gold')}
      ${kpi('shield','green-soft','green-deep','1','Alerte sécurité interne','','flat','green')}
    </div>
    <div class="toolbar">
      <div class="searchbox"><span class="ic" data-ic="search"></span><input placeholder="Rechercher un collaborateur, un email…"></div>
      <div class="fseg" data-seg="team" style="flex-wrap:wrap;">
        ${depts.map(t=>`<div class="${filter===t?'on':''}" data-f="${t}">${t==='all'?'Tous':t}</div>`).join('')}
      </div>
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Collaborateur</th><th>Fonction</th><th>Département</th><th>Contact</th><th>Entrée</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(m=>`
        <tr class="tap" data-member="${m.id}">
          <td><div class="ucell"><div class="avatar" style="width:34px;height:34px;font-size:12px;">${ini(m)}</div><div><div class="nm">${m.first} ${m.last}</div><div class="sub mono">${m.id} · ${m.role}</div></div></div></td>
          <td>${m.fn}</td>
          <td><span class="pill pill-ink">${m.dept}</span></td>
          <td><div style="font-size:12.5px; color:var(--ink2);">${m.email}</div><div class="sub">${m.phone}</div></td>
          <td style="color:var(--muted);">${m.joined}</td>
          <td>${memberStatus(m.status)}</td>
          <td style="text-align:right;"><button class="mini gh" data-member="${m.id}">Gérer</button></td>
        </tr>`).join('')}</tbody></table>
    </div>`;
  }

  // ================= RÔLES & PERMISSIONS (matrice CRUD) =================
  function levelCrud(lvl){ // -> 5 booleans (Lecture,Création,Modification,Validation,Suppression)
    return [lvl>=1, lvl>=2, lvl>=2, lvl>=3, lvl>=4];
  }
  function accessLevel(role, mod){
    const a=D.ROLE_ACCESS[role]; if(!a) return 0;
    if(a.over && (mod in a.over)) return a.over[mod];
    return a.base;
  }
  function roles(filter){ // 'filter' = rôle sélectionné
    filter=filter||'Super Admin';
    const cell=(ok)=> ok
      ? '<span style="display:inline-flex;width:24px;height:24px;border-radius:7px;background:var(--green-soft);color:var(--green-deep);align-items:center;justify-content:center;"><span class="ic" data-ic="check" style="width:15px;height:15px;"></span></span>'
      : '<span style="color:var(--muted2); font-weight:700;">·</span>';
    const rolemeta = D.ACCESS_ROLES.find(r=>r.nm===filter) || {scope:'Profil interne'};
    return `
    <div class="vhead"><div><h2>Rôles & permissions</h2><div class="sub">9 profils d'accès · matrice CRUD par module · principe du moindre privilège</div></div>
      <div class="right">${filter==='Super Admin'?'':`<button class="mini no" data-del="role:${filter}"><span class="ic" data-ic="trash"></span>Supprimer «&nbsp;${filter}&nbsp;»</button>`}<button class="mini gh" data-toast="Création d'un rôle personnalisé"><span class="ic" data-ic="plus"></span>Nouveau rôle</button></div></div>
    <div class="toolbar"><div class="fseg" data-seg="roles" style="flex-wrap:wrap;">
      ${D.ORG_ROLES.map(r=>`<div class="${filter===r?'on':''}" data-f="${r}">${r}</div>`).join('')}
    </div></div>
    <div class="infobox neutral" style="margin-bottom:16px;"><span class="ic" data-ic="shield"></span><div>Profil sélectionné&nbsp;: <b>${filter}</b> — ${rolemeta.scope||'gouvernance interne'}. Cochez les droits accordés à ce rôle pour chaque module.</div></div>
    <div class="panel tight" style="overflow-x:auto;">
      <table style="min-width:760px;"><thead><tr><th>Module</th>${D.CRUD.map(c=>`<th style="text-align:center;">${c}</th>`).join('')}<th style="text-align:center;">Niveau</th></tr></thead>
      <tbody>${D.PERM_MODS.map(mod=>{
        const lvl=accessLevel(filter,mod); const cr=levelCrud(lvl);
        const tag = lvl===0?'<span class="pill pill-ink">Aucun</span>':lvl===1?'<span class="pill pill-gold">Lecture</span>':lvl>=4?'<span class="pill pill-green">Complet</span>':'<span class="pill pill-green">Éditeur</span>';
        return `<tr>
          <td><div class="ucell"><div class="fi soft" style="width:30px;height:30px;"><span class="ic" data-ic="grid" style="width:15px;height:15px;"></span></div><div class="nm" style="font-size:13px;">${mod}</div></div></td>
          ${cr.map(ok=>`<td style="text-align:center;">${cell(ok)}</td>`).join('')}
          <td style="text-align:center;">${tag}</td>
        </tr>`;}).join('')}</tbody></table>
    </div>
    <div style="display:flex; justify-content:flex-end; margin-top:18px;"><button class="btn btn-ink" style="height:46px; padding:0 26px;" data-toast="Permissions du rôle ${filter} enregistrées ✓"><span class="ic" data-ic="check"></span>Enregistrer les droits</button></div>`;
  }

  // ================= JOURNAL D'ACTIVITÉ =================
  function journal(filter){
    filter=filter||'all';
    const rows=D.JOURNAL.filter(j=> filter==='all'?true:j.type===filter);
    const resPill=r=> r==='success'?'<span class="pill pill-green"><span class="ic" data-ic="check"></span>Succès</span>':r==='denied'?'<span class="pill pill-red">Refusé</span>':'<span class="pill pill-gold">En attente</span>';
    return `
    <div class="vhead"><div><h2>Journal d'activité</h2><div class="sub">Traçabilité complète des actions internes · horodatage & adresse IP</div></div>
      <div class="right"><button class="mini gh" data-toast="Journal interne exporté ✓"><span class="ic" data-ic="download"></span>Exporter</button></div></div>
    <div class="toolbar">
      <div class="searchbox"><span class="ic" data-ic="search"></span><input placeholder="Collaborateur, module, action…"></div>
      <div class="fseg" data-seg="journal" style="flex-wrap:wrap;">
        <div class="${filter==='all'?'on':''}" data-f="all">Toutes</div>
        ${D.JOURNAL_TYPES.map(t=>`<div class="${filter===t?'on':''}" data-f="${t}">${t.charAt(0).toUpperCase()+t.slice(1)}</div>`).join('')}
      </div>
    </div>
    <div class="panel tight">
      <table><thead><tr><th>Collaborateur</th><th>Action</th><th>Module</th><th>Adresse IP</th><th>Horodatage</th><th>Résultat</th></tr></thead>
      <tbody>${rows.map(j=>`
        <tr>
          <td><div class="ucell"><div class="avatar" style="width:32px;height:32px;font-size:11px;">${j.user.split(' ').map(w=>w[0]).join('')}</div><div class="nm" style="font-size:13px;">${j.user}</div></div></td>
          <td style="color:var(--ink2);">${j.action} <span class="pill pill-ink" style="margin-left:4px;">${j.type}</span></td>
          <td>${j.module}</td>
          <td class="mono" style="font-size:12px; color:var(--muted);">${j.ip}</td>
          <td style="color:var(--muted); font-size:12.5px;">${j.time}</td>
          <td>${resPill(j.result)}</td>
        </tr>`).join('')}</tbody></table>
    </div>
    <div class="infobox neutral" style="margin-top:16px;"><span class="ic" data-ic="lock"></span><div>Le journal est <b>immuable</b> et conservé 5 ans. Chaque entrée est signée et horodatée pour l'audit & la conformité.</div></div>`;
  }

  // ================= VALIDATION & APPROBATIONS =================
  function approvals(filter){
    filter=filter||'pending';
    const rows=D.APPROVALS.filter(a=> filter==='all'?true:a.status===filter);
    const counts={pending:D.APPROVALS.filter(a=>a.status==='pending').length, approved:D.APPROVALS.filter(a=>a.status==='approved').length, rejected:D.APPROVALS.filter(a=>a.status==='rejected').length};
    const stPill=s=> s==='approved'?'<span class="pill pill-green"><span class="ic" data-ic="check"></span>Approuvé</span>':s==='rejected'?'<span class="pill pill-red">Refusé</span>':'<span class="pill pill-gold">En attente</span>';
    return `
    <div class="vhead"><div><h2>Validation & approbations</h2><div class="sub">Opérations sensibles à plusieurs niveaux de validation</div></div>
      <div class="right"><span class="pill pill-gold">${counts.pending} en attente</span></div></div>
    <div class="toolbar"><div class="fseg" data-seg="approvals">
      <div class="${filter==='pending'?'on':''}" data-f="pending">En attente · ${counts.pending}</div>
      <div class="${filter==='approved'?'on':''}" data-f="approved">Approuvées · ${counts.approved}</div>
      <div class="${filter==='rejected'?'on':''}" data-f="rejected">Refusées · ${counts.rejected}</div>
      <div class="${filter==='all'?'on':''}" data-f="all">Toutes</div>
    </div></div>
    <div class="panel tight">
      <table><thead><tr><th>Demande</th><th>Initiateur</th><th>Type</th><th>Niveau</th><th>Statut</th><th></th></tr></thead>
      <tbody>${rows.map(a=>`
        <tr class="tap" data-approval="${a.id}">
          <td><div class="ucell"><div class="fi"><span class="ic" data-ic="check-circle"></span></div><div><div class="nm">${a.req}</div><div class="sub mono">${a.id}</div></div></div></td>
          <td><div style="font-weight:600; font-size:13px;">${a.init}</div><div class="sub">${a.dept}</div></td>
          <td><span class="pill pill-ink">${a.kind}</span></td>
          <td><span class="pill pill-gold">Niveau ${a.level}</span></td>
          <td>${stPill(a.status)}</td>
          <td style="text-align:right; white-space:nowrap;">${a.status==='pending'
            ? `<span style="display:inline-flex; gap:6px;"><button class="mini no" data-appr="reject" data-id="${a.id}">Refuser</button><button class="mini ok" data-appr="approve" data-id="${a.id}"><span class="ic" data-ic="check"></span>Approuver</button></span>`
            : '<button class="mini gh" data-approval="'+a.id+'">Détail</button>'}</td>
        </tr>`).join('')||'<tr><td colspan="6"><div class="infobox neutral"><span class="ic" data-ic="check-circle"></span><div>Aucune demande dans ce filtre.</div></div></td></tr>'}</tbody></table>
    </div>
    <div class="infobox" style="margin-top:16px;"><span class="ic" data-ic="info"></span><div>Exemples d'opérations à validation multiple&nbsp;: <b>KYC sensible, déblocage de compte, crédit important, retrait important, mouvement financier exceptionnel</b>.</div></div>`;
  }

  // ================= ORGANIGRAMME =================
  function orgchart(){
    const head = dept => { const m=D.TEAM.find(x=>x.dept===dept && x.status==='active'); return m?m.first+' '+m.last:'À pourvoir'; };
    const count = dept => D.TEAM.filter(x=>x.dept===dept).length;
    const dir = D.TEAM.find(x=>x.dept==='Direction');
    const branches = D.DEPTS.filter(d=>d!=='Direction');
    const dico={'Opérations':'sliders','Finance':'wallet','Risque':'zap','KYC':'shield','Support':'message','Technique':'settings','Commercial':'store'};
    return `
    <div class="vhead"><div><h2>Organigramme</h2><div class="sub">Structure des équipes GODE · ${D.TEAM.length} collaborateurs · ${branches.length} départements</div></div></div>
    <div class="orgtree">
      <div class="orgtop">
        <div class="orgnode dir">
          <div class="oav">${(dir.first[0]+dir.last[0])}</div>
          <div><div class="onm">${dir.first} ${dir.last}</div><div class="orl">Direction Générale</div></div>
        </div>
      </div>
      <div class="orgconn"><span></span></div>
      <div class="orgrow">
        ${branches.map(d=>`
          <div class="orgcol">
            <div class="orgnode">
              <div class="oic"><span class="ic" data-ic="${dico[d]||'grid'}"></span></div>
              <div class="ohd">${d}</div>
              <div class="omt">${head(d)}</div>
              <div class="ocount">${count(d)} membre${count(d)>1?'s':''}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
  }

  // ================= DRAWERS =================
  function memberDrawer(id){
    const m=D.TEAM.find(x=>x.id===id); if(!m) return null;
    const susp=m.status==='suspended';
    return {kicker:'Collaborateur', title:m.first+' '+m.last,
      body:`
      <div class="dwhero"><div class="av">${ini(m)}</div><div style="min-width:0;"><div class="nm">${m.first} ${m.last}</div><div class="mg">${m.id} · ${m.role}</div></div></div>
      <div class="dwlabel">Fiche</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Fonction</span><span class="v">${m.fn}</span></div>
        <div class="dwkv"><span class="k">Département</span><span class="v">${m.dept}</span></div>
        <div class="dwkv"><span class="k">Email</span><span class="v" style="font-size:12.5px;">${m.email}</span></div>
        <div class="dwkv"><span class="k">Téléphone</span><span class="v">${m.phone}</span></div>
        <div class="dwkv"><span class="k">Date d'entrée</span><span class="v">${m.joined}</span></div>
        <div class="dwkv"><span class="k">Dernière connexion</span><span class="v">${m.seen}</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${memberStatus(m.status)}</span></div>
      </div>
      <div class="dwlabel">Rôle & accès</div>
      <div class="infobox neutral"><span class="ic" data-ic="shield"></span><div>Profil <b>${m.role}</b>. Les droits détaillés sont gérés dans <b>Rôles & permissions</b>.</div></div>
      <div class="dwlabel">Actions</div>
      <div class="actgrid">
        <button class="actbtn gold" data-act="m-edit"><span class="ic" data-ic="pencil"></span>Modifier la fiche</button>
        <button class="actbtn" data-act="m-role"><span class="ic" data-ic="shield"></span>Changer de rôle</button>
        <button class="actbtn" data-act="pin"><span class="ic" data-ic="lock"></span>Réinitialiser l'accès</button>
        <button class="actbtn ${susp?'':'danger'}" data-act="member-toggle" data-id="${m.id}"><span class="ic" data-ic="${susp?'check':'x'}"></span>${susp?'Réactiver':'Suspendre'}</button>
      </div>`,
      foot:`<button class="btn btn-out" data-dw="close">Fermer</button><button class="btn btn-ink" data-act="member-toggle" data-id="${m.id}"><span class="ic" data-ic="${susp?'check':'x'}"></span>${susp?'Réactiver le compte':'Suspendre le compte'}</button>`};
  }

  function approvalDrawer(id){
    const a=D.APPROVALS.find(x=>x.id===id); if(!a) return null;
    const pending=a.status==='pending';
    const stPill=s=> s==='approved'?'<span class="pill pill-green"><span class="ic" data-ic="check"></span>Approuvé</span>':s==='rejected'?'<span class="pill pill-red">Refusé</span>':'<span class="pill pill-gold">En attente</span>';
    return {kicker:'Approbation', title:a.kind,
      body:`
      <div class="dwhero"><div class="av" style="background:rgba(212,175,55,.16); color:var(--gold);"><span class="ic" data-ic="check-circle" style="width:24px;height:24px;"></span></div><div style="min-width:0;"><div class="nm">${a.req}</div><div class="mg">${a.id} · niveau ${a.level}</div></div></div>
      <div class="dwlabel">Demande</div>
      <div class="panel tight">
        <div class="dwkv"><span class="k">Initiateur</span><span class="v">${a.init}</span></div>
        <div class="dwkv"><span class="k">Département</span><span class="v">${a.dept}</span></div>
        <div class="dwkv"><span class="k">Type</span><span class="v">${a.kind}</span></div>
        <div class="dwkv"><span class="k">Niveau de validation</span><span class="v">${a.level}</span></div>
        <div class="dwkv"><span class="k">Statut</span><span class="v">${stPill(a.status)}</span></div>
      </div>
      <div class="dwlabel">Historique des approbations</div>
      <div class="panel tight">
        ${a.hist.map((h,i)=>`<div class="dwkv"><span class="k"><span class="dot-g" style="margin-right:7px;"></span>Étape ${i+1}</span><span class="v" style="font-weight:600;">${h}</span></div>`).join('')}
      </div>`,
      foot: pending
        ? `<button class="btn btn-out" style="color:var(--red); border-color:#ECC9C2;" data-appr="reject" data-id="${a.id}"><span class="ic" data-ic="x"></span>Refuser</button><button class="btn btn-ink" data-appr="approve" data-id="${a.id}"><span class="ic" data-ic="check"></span>Approuver</button>`
        : `<button class="btn btn-out" data-dw="close">Fermer</button>`};
  }

  Object.assign(window.BOV, {team, roles, journal, approvals, orgchart});
  Object.assign(window.BODraw, {member:memberDrawer, approval:approvalDrawer});
})();
