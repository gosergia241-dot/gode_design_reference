// ===== GODE Back Office — app (router, drawers, interactions) =====
(function(){
  const D=window.BO, V=window.BOV, DR=window.BODraw;
  const $=s=>document.querySelector(s);
  const content=$('#content');

  // toast
  let toastT; const toast=$('#toast');
  function showToast(m){ toast.textContent=m; toast.style.opacity='1'; toast.style.transform='translateX(-50%) translateY(0)'; clearTimeout(toastT); toastT=setTimeout(()=>{ toast.style.opacity='0'; toast.style.transform='translateX(-50%) translateY(20px)'; },1900); }

  // ---------- journalisation partagée (Audit & Sécurité + Journal d'activité) ----------
  function logAction(what, module, tag){
    const now=new Date(); const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
    if(D.AUDIT) D.AUDIT.unshift({who:'Vous (Super Admin)', what:what, tag:tag||'Admin', sensitive:true, time:hm});
    if(D.JOURNAL) D.JOURNAL.unshift({user:'Vous (Super Admin)', action:what, module:module, time:'auj. · '+hm, ip:'196.20.14.1', result:'success', type:'modification'});
  }
  function nextAgentId(){
    let max=0; D.AGENTS.forEach(a=>{ const n=parseInt((String(a.id).match(/\d+/)||[0])[0],10); if(n>max) max=n; });
    return 'AG-'+String(max+1).padStart(4,'0');
  }

  const META={
    dashboard:['Dashboard','dashboard'], users:['Utilisateurs','utilisateurs'], kyc:['Validation KYC','kyc'],
    agents:['Agents','agents'], merchants:['Marchands','marchands'], tx:['Transactions','transactions'],
    tontines:['Tontines','tontines'], credit:['Crédit','credit'], invest:['Investissements','investissements'],
    settings:['Paramètres','parametres'], support:['Support','support'], audit:['Audit & Sécurité','audit'],
    coffres:['Coffres','coffres'], transport:['Transport','transport'], flottes:['Flottes','flottes'],
    finance:['Finance GODE','finance'], fraud:['Fraude & Alertes','fraude'],
    fonds:['Fonds','fonds'], notifications:['Notifications','notifications'], reports:['Rapports & exports','rapports'],
    pricing:['Tarification','tarification'], roles:['Rôles & permissions','roles'],
    team:['Équipe GODE','equipe'], journal:['Journal d\'activité','journal'], approvals:['Validation & approbations','approbations'], orgchart:['Organigramme','organigramme']
  };
  const FILTER={users:'all', kyc:'pending', merchants:'all', tx:'all', credit:'all', support:'open',
                coffres:'all', transport:'all', flottes:'all', fraud:'all',
                invest:'portefeuilles', fonds:'gestionnaires', notifications:'all',
                team:'all', roles:'Super Admin', journal:'all', approvals:'pending'};
  let current='dashboard';

  function render(id){
    current=id;
    const fn=V[id];
    content.innerHTML = (id in FILTER) ? fn(FILTER[id]) : fn();
    $('#topTitle').textContent=META[id][0];
    $('#winurl').textContent='backoffice.gode.app/'+META[id][1];
    document.querySelectorAll('.nx[data-av]').forEach(n=>n.classList.toggle('on', n.getAttribute('data-av')===id));
    content.scrollTop=0;
    window.injectIcons(content);
  }

  function updateBadges(){
    const k=D.KYC.filter(x=>x.status==='pending').length;
    const s=D.TICKETS.filter(x=>x.status==='open').length;
    const f=D.ALERTS.filter(x=>x.status==='open').length;
    const nk=$('#navKyc'), ns=$('#navSupport'), nf=$('#navFraud');
    if(nk) nk.textContent=k; if(ns) ns.textContent=s; if(nf) nf.textContent=f;
  }

  // ---------- drawer ----------
  const ovl=$('#ovl'), drawer=$('#drawer'), dwBody=$('#dwBody'), dwFoot=$('#dwFoot');
  function openDrawer(spec){
    if(!spec) return;
    $('#dwKicker').textContent=spec.kicker;
    $('#dwTitle').textContent=spec.title;
    dwBody.innerHTML=spec.body;
    dwFoot.innerHTML=spec.foot;
    window.injectIcons(drawer);
    ovl.classList.add('on'); drawer.classList.add('on');
    dwBody.scrollTop=0;
  }
  function closeDrawer(){ ovl.classList.remove('on'); drawer.classList.remove('on'); }
  ovl.addEventListener('click', closeDrawer);
  $('#dwClose').addEventListener('click', closeDrawer);

  // ---------- delegation ----------
  document.addEventListener('click', function(e){
    // nav
    const nav=e.target.closest('.nx[data-av]'); if(nav){ render(nav.getAttribute('data-av')); return; }

    // drawer close / toast-from-drawer
    if(e.target.closest('[data-dw="close"]')){ closeDrawer(); return; }
    const dwt=e.target.closest('[data-dwtoast]'); if(dwt){ showToast(dwt.getAttribute('data-dwtoast')); closeDrawer(); return; }

    // segmented filters
    const seg=e.target.closest('[data-seg] [data-f]');
    if(seg){ const wrap=seg.closest('[data-seg]'); const key=wrap.getAttribute('data-seg'); FILTER[key]=seg.getAttribute('data-f'); render(current); return; }

    // open drawers (buttons + rows)
    const uu=e.target.closest('[data-user]'); if(uu){ openDrawer(DR.user(uu.getAttribute('data-user'))); return; }
    const kk=e.target.closest('[data-kyc]'); if(kk){ openDrawer(DR.kyc(kk.getAttribute('data-kyc'))); return; }
    const ag=e.target.closest('[data-agent]'); if(ag){ openDrawer(DR.agent(ag.getAttribute('data-agent'))); return; }
    const tn=e.target.closest('[data-tontine]'); if(tn){ openDrawer(DR.tontine(tn.getAttribute('data-tontine'))); return; }
    const cf=e.target.closest('[data-coffre]'); if(cf){ openDrawer(DR.coffre(cf.getAttribute('data-coffre'))); return; }
    const tr=e.target.closest('[data-transport]'); if(tr){ openDrawer(DR.transport(tr.getAttribute('data-transport'))); return; }
    const fl=e.target.closest('[data-flotte]'); if(fl){ openDrawer(DR.flotte(fl.getAttribute('data-flotte'))); return; }
    const al=e.target.closest('[data-alert]'); if(al){ openDrawer(DR.alert(al.getAttribute('data-alert'))); return; }
    const mb=e.target.closest('[data-member]'); if(mb){ openDrawer(DR.member(mb.getAttribute('data-member'))); return; }
    const ap=e.target.closest('[data-approval]'); if(ap){ openDrawer(DR.approval(ap.getAttribute('data-approval'))); return; }
    const pr=e.target.closest('[data-price]'); if(pr){ openDrawer(DR.pricing(pr.getAttribute('data-price'))); return; }
    const af=e.target.closest('[data-agentform]'); if(af){ openDrawer(DR.agentForm(af.getAttribute('data-agentform'))); return; }
    const tf=e.target.closest('[data-tontineform]'); if(tf){ openDrawer(DR.tontineForm(tf.getAttribute('data-tontineform'))); return; }
    const dl=e.target.closest('[data-del]'); if(dl){ openDrawer(DR.confirmDel(dl.getAttribute('data-del'))); return; }

    // motif selection (KYC drawer)
    const mo=e.target.closest('[data-motif]');
    if(mo){ const box=mo.closest('#motifs'); box.querySelectorAll('.motif').forEach(x=>x.classList.toggle('on',x===mo)); return; }

    // KYC actions
    const ka=e.target.closest('[data-kycact]');
    if(ka){
      const id=ka.getAttribute('data-id'); const k=D.KYC.find(x=>x.id===id); const act=ka.getAttribute('data-kycact');
      if(act==='approve'){ k.status='approved'; showToast(k.nm+' · KYC approuvé — compte Vérifié ✓'); }
      else if(act==='reject'){
        const sel=drawer.querySelector('.motif.on');
        if(!sel){ showToast('Sélectionnez un motif de refus'); return; }
        k.status='rejected'; k.motif=sel.getAttribute('data-motif'); showToast(k.nm+' · dossier refusé — '+k.motif);
      } else { showToast(k.nm+' · complément demandé'); }
      closeDrawer(); updateBadges();
      if(current==='kyc') render('kyc');
      return;
    }

    // user suspend/reactivate
    const ut=e.target.closest('[data-act="toggle-status"]');
    if(ut){ const u=D.USERS.find(x=>x.id===ut.getAttribute('data-id')); u.status = u.status==='suspended'?'active':'suspended';
      showToast(u.nm+' · '+(u.status==='suspended'?'compte suspendu':'compte réactivé')); closeDrawer(); if(current==='users') render('users'); return; }

    // agent toggle
    const at=e.target.closest('[data-act="agent-toggle"]');
    if(at){ const a=D.AGENTS.find(x=>x.id===at.getAttribute('data-id')); a.status = a.status==='off'?'active':'off';
      showToast(a.nm+' · '+(a.status==='off'?'agent suspendu':'agent réactivé')); closeDrawer(); if(current==='agents') render('agents'); return; }

    // flotte toggle
    const ft=e.target.closest('[data-act="flotte-toggle"]');
    if(ft){ const f=D.FLOTTES.find(x=>x.id===ft.getAttribute('data-id')); f.status = f.status==='suspended'?'active':'suspended';
      showToast(f.nm+' · '+(f.status==='suspended'?'flotte suspendue':'flotte réactivée')); closeDrawer(); if(current==='flottes') render('flottes'); return; }

    // alert — lever l'alerte
    const ac2=e.target.closest('[data-act="al-clear"]');
    if(ac2){ const a=D.ALERTS.find(x=>x.id===ac2.getAttribute('data-id')); a.status='closed';
      showToast(a.kind+' · alerte levée ✓'); closeDrawer(); updateBadges(); if(current==='fraud') render('fraud'); return; }

    // souscription — valider
    const sb=e.target.closest('[data-sub]');
    if(sb){ const s=D.SUBSCRIPTIONS.find(x=>x.id===sb.getAttribute('data-sub')); s.status='validated';
      showToast('Souscription '+s.id+' validée ✓'); if(current==='invest') render('invest'); return; }

    // collaborateur suspend/reactivate
    const mt=e.target.closest('[data-act="member-toggle"]');
    if(mt){ const m=D.TEAM.find(x=>x.id===mt.getAttribute('data-id')); m.status = m.status==='suspended'?'active':'suspended';
      showToast(m.first+' '+m.last+' · '+(m.status==='suspended'?'compte suspendu':'compte réactivé')); closeDrawer(); if(current==='team') render('team'); return; }

    // approbations — approuver / refuser
    const apa=e.target.closest('[data-appr]');
    if(apa){ const a=D.APPROVALS.find(x=>x.id===apa.getAttribute('data-id')); const act=apa.getAttribute('data-appr');
      a.status = act==='approve'?'approved':'rejected';
      showToast(a.id+' · '+(act==='approve'?'demande approuvée ✓':'demande refusée'));
      closeDrawer(); if(current==='approvals') render('approvals'); return; }

    // configuration métier — enregistrer & journaliser
    const cs=e.target.closest('[data-act="config-save"]');
    if(cs){
      const now=new Date(); const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
      if(D.AUDIT) D.AUDIT.unshift({who:'Vous (Super Admin)', what:'a modifié la configuration métier', tag:'Config', sensitive:true, time:hm});
      if(D.JOURNAL) D.JOURNAL.unshift({user:'Vous (Super Admin)', action:'a enregistré la configuration métier', module:'Paramètres', time:'auj. · '+hm, ip:'196.20.14.1', result:'success', type:'modification'});
      showToast('Configuration enregistrée · journalisée dans Audit & Sécurité ✓'); return;
    }

    // tarification — enregistrer une modification (frais · commission · plafond) + journalisation
    const psr=e.target.closest('[data-priceact]');
    if(psr){
      const act=psr.getAttribute('data-priceact');
      const now=new Date(); const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
      let today; try{ today=new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'long',year:'numeric'}).format(now); }catch(_){ today='auj.'; }
      const logChange=(field,old,neu)=>{
        if(D.PRICING_LOG) D.PRICING_LOG.unshift({who:'Vous (Super Admin)', field:field, old:old, neu:neu, date:today, time:hm});
        if(D.AUDIT) D.AUDIT.unshift({who:'Vous (Super Admin)', what:'a modifié '+field+' ('+old+' → '+neu+')', tag:'Tarif', sensitive:true, time:hm});
        if(D.JOURNAL) D.JOURNAL.unshift({user:'Vous (Super Admin)', action:'a modifié '+field, module:'Tarification', time:'auj. · '+hm, ip:'196.20.14.1', result:'success', type:'modification'});
      };
      if(act==='save-rate'){
        const cat=psr.getAttribute('data-cat'); const idx=+psr.getAttribute('data-id');
        const arr=cat==='fee'?D.PRICING:D.COMMISSIONS; const p=arr[idx];
        const inp=drawer.querySelector('#rateVal'); const nv=(inp&&inp.value||'').trim();
        if(!nv){ showToast('Saisissez un taux'); return; }
        if(nv===p.fee){ showToast('Aucune modification'); closeDrawer(); return; }
        const field=cat==='fee'?'Frais '+p.mod:p.mod;
        const old=p.fee+' '+p.unit; p.fee=nv; const neu=p.fee+' '+p.unit;
        logChange(field, old, neu);
        showToast(field+' · '+old+' → '+neu+' ✓ · journalisé');
        closeDrawer(); if(current==='pricing') render('pricing'); return;
      }
      if(act==='save-plaf'){
        const idx=+psr.getAttribute('data-id'); const p=D.PLAFONDS[idx];
        const gv=sel=>{ const el=drawer.querySelector(sel); return el?el.value.trim():''; };
        const ns=gv('#plafSolde'), nmo=gv('#plafMois')||'—', no=gv('#plafOp');
        let changed=false;
        if(ns && ns!==p.solde){ logChange('Plafond '+p.nm+' · solde max', p.solde+' F', ns+' F'); p.solde=ns; changed=true; }
        if(nmo!==p.mois){ logChange('Plafond '+p.nm+' · cumul mensuel', (p.mois==='—'?'—':p.mois+' F'), (nmo==='—'?'—':nmo+' F')); p.mois=nmo; changed=true; }
        if(no && no!==p.op){ logChange('Plafond '+p.nm+' · max/opération', p.op+' F', no+' F'); p.op=no; changed=true; }
        if(!changed){ showToast('Aucune modification'); closeDrawer(); return; }
        showToast('Plafonds · '+p.nm+' mis à jour ✓ · journalisé');
        closeDrawer(); if(current==='pricing') render('pricing'); return;
      }
      return;
    }

    // ----- agent : créer / modifier -----
    const asv=e.target.closest('[data-agentsave]');
    if(asv){
      const ref=asv.getAttribute('data-agentsave'); const isNew=ref==='new';
      const g=sel=>{ const el=drawer.querySelector(sel); return el?el.value.trim():''; };
      const nm=g('#agNm'); if(!nm){ showToast('Saisissez le nom de l\'agent'); return; }
      const city=g('#agCity'); const ini=((g('#agIni')||nm[0]||'A').toUpperCase()).slice(0,1);
      const float=parseInt((g('#agFloat')||'0').replace(/\D/g,''),10)||0;
      const status=g('#agStatus')||'active';
      if(isNew){
        const id=nextAgentId();
        D.AGENTS.push({id:id, nm:nm, ini:ini, city:city, float:float, comm:0, status:status, cashin:0, cashout:0});
        logAction('a créé l\'agent '+nm+' ('+id+')','Agents','Agent');
        showToast('Agent '+nm+' créé ✓ · '+id);
      } else {
        const a=D.AGENTS.find(x=>x.id===ref.split(':')[1]); if(!a){ closeDrawer(); return; }
        a.nm=nm; a.city=city; a.ini=ini; a.float=float; a.status=status;
        logAction('a modifié la fiche de l\'agent '+nm+' ('+a.id+')','Agents','Agent');
        showToast('Agent '+nm+' mis à jour ✓ · journalisé');
      }
      closeDrawer(); if(current==='agents') render('agents'); return;
    }

    // ----- tontine : modifier -----
    const tsv=e.target.closest('[data-tontinesave]');
    if(tsv){
      const t=D.TONTINES.find(x=>x.id===tsv.getAttribute('data-tontinesave')); if(!t){ closeDrawer(); return; }
      const g=sel=>{ const el=drawer.querySelector(sel); return el?el.value.trim():''; };
      const nm=g('#tnNm'); if(!nm){ showToast('Saisissez le nom de la tontine'); return; }
      t.nm=nm;
      const mem=parseInt((g('#tnMembers')||'').replace(/\D/g,''),10); if(mem) t.members=mem;
      const turn=g('#tnTurn'); if(turn) t.turn=turn;
      const benef=g('#tnBenef'); if(benef) t.benef=benef;
      t.status=g('#tnStatus')||t.status;
      logAction('a modifié la tontine '+nm+' ('+t.id+')','Tontines','Tontine');
      showToast('Tontine '+nm+' mise à jour ✓ · journalisé');
      closeDrawer(); if(current==='tontines') render('tontines'); return;
    }

    // ----- suppression confirmée (utilisateur · marchand · rôle) -----
    const dc=e.target.closest('[data-delconfirm]');
    if(dc){
      const ref=dc.getAttribute('data-delconfirm'); const i=ref.indexOf(':'); const kind=ref.slice(0,i); const key=ref.slice(i+1);
      if(kind==='user'){ const idx=D.USERS.findIndex(x=>x.id===key); if(idx>-1){ const u=D.USERS[idx]; D.USERS.splice(idx,1); logAction('a supprimé le compte utilisateur '+u.nm+' ('+u.id+')','Utilisateurs','Suppr'); showToast('Compte '+u.nm+' supprimé ✓'); } closeDrawer(); if(current==='users') render('users'); return; }
      if(kind==='merchant'){ const idx=D.MERCHANTS.findIndex(x=>x.id===key); if(idx>-1){ const m=D.MERCHANTS[idx]; D.MERCHANTS.splice(idx,1); logAction('a supprimé le point de vente '+m.nm+' ('+m.id+')','Marchands','Suppr'); showToast('Point de vente '+m.nm+' supprimé ✓'); } closeDrawer(); if(current==='merchants') render('merchants'); return; }
      if(kind==='role'){ const idx=D.ORG_ROLES.indexOf(key); if(idx>-1){ D.ORG_ROLES.splice(idx,1); if(D.ROLE_ACCESS) delete D.ROLE_ACCESS[key]; if(FILTER.roles===key) FILTER.roles='Super Admin'; logAction('a supprimé le rôle '+key,'Rôles & permissions','Rôle'); showToast('Rôle '+key+' supprimé ✓'); } closeDrawer(); if(current==='roles') render('roles'); return; }
      closeDrawer(); return;
    }

    // generic drawer actions → toast
    const ac=e.target.closest('[data-act]');
    if(ac){ const map={limits:'Édition des limites',pin:'PIN réinitialisé · SMS envoyé ✓',activity:'Ouverture du journal d\'activité',commission:'Ajustement des commissions',history:'Historique des opérations','audit-t':'Audit de la rotation lancé',resolve:'Litige résolu · cagnotte attribuée ✓','suspend-t':'Tontine suspendue','t-export':'Revenus exportés ✓','f-edit':'Édition de la flotte','al-suspend':'Compte suspendu — fraude ✓','al-block':'Transaction bloquée ✓','al-comment':'Commentaire ajouté au dossier','m-edit':'Édition de la fiche collaborateur','m-role':'Changement de rôle'};
      showToast(map[ac.getAttribute('data-act')]||'Action'); return; }

    // settings stepper
    const st=e.target.closest('[data-stepper] [data-step]');
    if(st){ const v=st.parentElement.querySelector('.val'); showToast('Valeur ajustée — pensez à enregistrer'); return; }

    // toggles
    const tg=e.target.closest('.sw[data-toggle]'); if(tg){ tg.classList.toggle('on'); return; }

    // toast buttons
    const tt=e.target.closest('[data-toast]'); if(tt){ showToast(tt.getAttribute('data-toast')); return; }
  });

  // ---------- init ----------
  window.injectIcons(document.body);
  updateBadges();
  render('dashboard');
})();
