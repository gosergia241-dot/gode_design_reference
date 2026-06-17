# Handoff — GODE (Fintech premium) · Design V3 complet (prêt pour intégration)

## Vue d'ensemble
GODE est un portefeuille mobile (wallet / mobile money premium) pour l'Afrique centrale (FCFA, marché Congo).
Direction artistique : **thème clair crème + noir profond + or rare**, esprit *Apple Card / Revolut Premium*.
Ce paquet regroupe le **design system** et tous les écrans conçus à ce jour :

- **Lot 1** — Design System + écran **Wallet / Accueil**
- **Lot 2** — **Flux transactionnels** : Envoyer · Recevoir · Mon QR · Scanner
- **Lot 3** — **Écrans métier** : Compte plafonné · Déplafonner (KYC) · Dashboard Agent · Console Admin (desktop)
- **Lot 4** — **Onboarding & Auth** : Welcome · Onboarding · Inscription/Connexion · Code OTP · Choix du @handle
- **Lot 5** — **Profil** : Hub compte · Modifier · Sécurité · Parrainage
- **Lot 6** — **Tontine** : Accueil · Détail (anneau de rotation, séquestre) · Créer · Chat · Vote d'urgence
- **Lot 7** — **Crédit** : Accueil (score GODE) · Simulateur · Demande · Statut · Suivi
- **Lot 8** — **Insights** (coach financier) : Donut catégories · Budgets · Score GODE détaillé
- **Investir** — **Épargne placée** : Accueil · Catalogue · Détail fonds · Investir · Portefeuille · Performances · Distribution · Retrait · Thématiques · Comparateur · Objectifs liés aux Coffres · **Confirmation / reçu**
- **Coffres** — épargne à objectif : créer · verser · retirer · verrouiller · objectif daté
- **Factures & recharges** — paiement factures, abonnements, recharges (11 écrans)
- **Transport** — course, suivi chauffeur, billet QR, historique (côté passager)
- **Agents** (app) — caisse dépôt/retrait, float, commissions, proximité **+ Enrôlement agent (9 étapes)**
- **Marchands** (app) — encaisser/QR, reversement, multi-caissiers, entreprise multi-POS **+ Enrôlement marchand (7 étapes)**
- **Flotte Transport** (B2B opérateur) — recettes, sous-wallets véhicules, chauffeurs, QR société/véhicule/chauffeur
- **Notifications & Support** — centre de notifications multi-contexte (Utilisateur/Agent/Marchand) + centre d'aide (FAQ, ticket, chat, suivi)
- **PIN oublié** — récupération : identité → OTP → nouveau PIN → confirmation
- **Admin Investir** — **Back-office Investir** (desktop) : Vue d'ensemble · Fonds · Partenaires · Souscriptions · Distributions · Conformité
- **Back Office** — **Console d'exploitation** (desktop, **26 sections** vérifiées au runtime) : Dashboard · Utilisateurs · Validation KYC · Agents · Marchands · Transactions · Coffres · Tontines · Crédit · Investissements · Fonds · Transport · Flottes · Finance GODE · Tarification · Fraude & Alertes · Audit & Sécurité · Notifications · Rapports & exports · Équipe GODE · Rôles & Permissions · Journal d'activité · Validation & Approbations · Organigramme · Paramètres · Support
- **Master Specification** — `GODE - Master Specification.html` : spécification produit complète (référence transverse)

> **État de couverture (juin 2026)** : un audit écran-par-écran a été mené — couverture pondérée **~95 %**, design jugé **prêt pour l'intégration**. Les 4 apps sont maquettées de bout en bout. Restent des **finitions post-MVP** : clôture/rapprochement de caisse agent, remboursement/annulation côté marchand, contestation d'opération, édition/suppression de bénéficiaires, réglages app (notifications, langue). Voir le rapport `GODE V3 - Audit Couverture Fonctionnelle.html` à la racine du projet.

---

## À propos des fichiers de design
Les fichiers du dossier `reference/` sont des **références de design réalisées en HTML/CSS/JS** : ce sont des prototypes qui montrent l'apparence et le comportement voulus, **pas du code de production à copier tel quel**.

La mission : **recréer ces écrans dans l'environnement de la codebase cible** (React/Next, Flutter, SwiftUI, etc.), en utilisant ses patterns et sa librairie de composants établis. Si aucun environnement n'existe encore, choisir le framework le plus adapté (une app mobile fintech → React Native / Flutter, ou web → React/Next) puis y implémenter les designs.

> ⚠️ **Police** : le design officiel GODE est **Campton** (géométrique premium). Comme Campton n'est pas libre, les maquettes utilisent **Jost** comme substitut proche. **À l'intégration : remplacer `Jost` par `Campton`** partout (variable `--display`). Police de corps/UI : **Hanken Grotesk**. Mono technique : **JetBrains Mono**.

---

## Fidélité
**Haute-fidélité (hifi).** Couleurs, typographie, espacements, rayons, ombres et interactions sont définitifs. Reproduire l'UI au pixel près en s'appuyant sur les composants de la codebase. Le fichier `reference/gode-core.css` **est** la source de vérité des tokens et composants — le porter dans le système de la codebase (variables CSS, thème Tailwind, ThemeData Flutter, etc.).

---

## Design Tokens

### Couleurs
| Token | Hex | Rôle |
|---|---|---|
| `--bg` | `#F4F1E9` | Fond crème (écran) |
| `--bg2` | `#ECE7DB` | Fond secondaire / puces neutres |
| `--surface` | `#FFFFFF` | Cartes, surfaces |
| `--surface2` | `#FBF9F4` | Surface alternée / champs |
| `--ink` | `#16150F` (carte : `#15140F`) | Encre, texte principal, boutons primaires |
| `--ink2` | `#403D33` | Texte secondaire |
| `--muted` | `#8B8779` | Texte tertiaire / labels |
| `--muted2` | `#B7B2A2` | Texte désactivé / placeholder |
| `--line` | `#E8E3D6` | Bordures fines |
| `--line2` | `#DCD6C6` | Bordures appuyées |
| `--gold` | `#D4AF37` | **Accent or — rare** : soldes + actions clés |
| `--gold-deep` | `#9C7A16` | Or texte (contraste sur clair) |
| `--gold-soft` | `#F3E9C8` | Fond or doux (badges) |
| `--green` / `--green-deep` / `--green-soft` | `#1FA971` / `#178A5B` / `#E2F3EA` | Succès, montants reçus |
| `--red` / `--red-soft` | `#C5402F` / `#F8E5E1` | Erreur / destructif / dépenses |

**Règle d'or de l'or** : l'or ne sert **que** pour les **soldes** et les **actions clés** (bouton Scanner, CTA « Vérifier mon identité », commissions agent). Le noir d'encre est la couleur de travail des boutons. Tout le reste vit dans les neutres crème. Ne jamais saturer l'écran d'or.

**Signes des montants** : reçu = `+` en vert (`--green-deep`) ; envoyé/paiement = `−` en encre (`--ink`). Toujours `font-variant-numeric: tabular-nums` sur les montants.

### Typographie
| Variable | Police maquette | Police finale | Usage |
|---|---|---|---|
| `--display` | `Jost` | **`Campton`** | Titres, soldes, wordmark, chiffres clés. `font-weight` 300/500/600/700, `letter-spacing:-.015em` sur h1-h4 |
| `--body` | `Hanken Grotesk` | `Hanken Grotesk` | Corps, UI, montants |
| `--mono` | `JetBrains Mono` | `JetBrains Mono` | Labels techniques, @handle, références, IDs |

Échelle indicative (px) : solde héros 38 · gros titres 34 (light 300) · titre écran 18-21 (600) · corps 14-15 · label/sub 12-13 · mono technique 10-12 (letter-spacing .16em, uppercase pour les eyebrows).
Wordmark « GODE » : `--display` 600, `letter-spacing:.14em`.

### Espacement / rayons / ombres
- Rayons : champs & boutons **14px** · cartes **16-20px** · grande carte héros **26px** · puce/avatar carré **11-15px** · pills **30px** (rond complet).
- Padding cartes : 16-22px. Gaps : 8-16px (toujours flex/grid `gap`, jamais des marges inline).
- Ombre carte douce : `0 8px 18px -12px rgba(20,16,6,.28)`.
- Ombre héros noire : `0 30px 52px -24px rgba(20,16,6,.66), inset 0 1px 0 rgba(255,255,255,.08), inset 0 0 0 1px rgba(212,175,55,.14)`.
- Téléphone (cadre maquette) : largeur écran **370px**, hauteur **800px**, coins 42px.

### Composants clés (voir `gode-core.css`)
- **Boutons** `.btn` (h 52px, r 14px, `--display` 600) : `.btn-ink` (noir/blanc, primaire), `.btn-gold` (or/encre, action clé), `.btn-out` (outline), `.btn-ghost` (gris doux). `:disabled` opacité .4.
- **Champs** `.field` (h 54px, r 14px). État focus : bordure or + halo `0 0 0 4px rgba(212,175,55,.12)`.
- **PIN** `.pin i` (pastilles 14px, état `.on` = or).
- **Pills/badges** `.pill` + variantes `-green / -gold / -ink / -red`.
- **Segmented** `.seg` (fond `--bg2`, item actif blanc + ombre).
- **Ligne de transaction** `.row` (avatar carré 42px + titre/sous-titre + montant tabulaire à droite).
- **Avatar initiales** `.avatar` (dégradé or `150deg,#E6C658,#C49A28`, texte encre).
- **Jauge** `.meter` (h 7px, remplissage dégradé or).
- **Carte héros noire** `.heroCard` — réutilisable (wallet, flotte agent, carte QR, colonne « Vérifié ») : dégradé `158deg,#2B2618→#1A1710→#0F0D08` + halo or radial + liseré or interne. Texte blanc.
- **Cadre device** `.phone`/`.screen`/`.scl` (scroll masqué).
- **Tap feedback** `.tap:active{ transform:scale(.985) }`.

### Icônes
Jeu **ligne unique** dans `gode-icons.js` (~45 icônes), trait **1.9**, coins arrondis, `viewBox 0 0 24 24`, couleur `currentColor`. **Pas d'emoji, pas de chips pastel.** API : `window.svgFor(name)`, auto-injection sur `[data-ic="name"]`, `window.injectIcons(root)`, et générateur de **faux-QR décoratif** `window.godeQR(el,{seed,n})`.
Noms : home, wallet, send, receive, deposit, withdraw, scan, qr, bell, settings, eye, eye-off, chevron-right/-down, arrow-right/-left/-up-right/-down-left, shield, users, user, user-plus, bus, bolt, phone, check, check-circle, lock, search, copy, gift, chart, card, grid, clock, plus, x, download, share, printer, maximize, store, image, message, info, flash, sliders.
→ À l'intégration, remplacer par les SVG fournis (ou un set équivalent **ligne**), en gardant le trait 1.9.

### Logo
« G portefeuille » (Proposition 01 « Carte ») : un **G ouvert** dont la barre est une **carte dorée**. SVG inline (présent dans chaque fichier) :
```html
<svg viewBox="0 0 100 100">
  <rect x="2" y="2" width="96" height="96" rx="26" fill="#15140F"/>
  <path d="M 75 36 A 30 30 0 1 0 75 64" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <rect x="49" y="44" width="34" height="12" rx="6" fill="#D4AF37"/>
</svg>
```

---

## Règles métier KYC / plafonds (transverses — à câbler côté backend)
| Profil | Solde max | Réception / mois | Notes |
|---|---|---|---|
| **Standard** (non vérifié) | **200 000 FCFA** | 1 000 000 FCFA | Plafond par défaut |
| **Vérifié** (KYC) | **2 000 000 FCFA** | **10 000 000 FCFA** | Accès complet aux services |
| **Agent** | Flotte 5 000 000 FCFA | — | Commission **0,25 %** par opération cash (payée par GODE) ; dépôt/retrait **gratuits** pour le client |

- **Frais d'envoi GODE** : **1,5 %**. Deux modes : *frais à ma charge* (total débité = montant + frais) ou *frais déduits* (le bénéficiaire reçoit montant − frais).
- **Capacité de réception d'un bénéficiaire non vérifié** = `200 000 − solde_actuel`. Si l'envoi dépasse, proposer le **maximum possible** + inviter le bénéficiaire à se vérifier.

---

## Écrans

### LOT 1 — `GODE V2 - Design System & Wallet.html`
Page de documentation (couleurs, typo, icônes, composants) **+ l'écran Wallet/Accueil** (le plus important).

**Wallet / Accueil** (mobile)
- **Header** : « Bonjour, John Kiaz » + cloche (badge non-lu rouge) + avatar initiale.
- **Carte héros noire** (`.heroCard`, r 26px) : logo + wordmark + « •• 4242 » mono ; **solde disponible** (`--display` 600, 38px, « FCFA » en or) + bouton œil (masquer) ; pills statut « ● Compte actif » (vert) / « Non vérifié » (or) ; **bande plafond** sur la carte (jauge + « Il vous reste X FCFA avant votre plafond ») + bouton « Déplafonner mon compte ».
- **3 actions primaires** : Envoyer · Mon QR · **Scanner** (carte or, mise en avant). Puis **4 services** : Déposer · Payer · Transport · Tontine.
- **Encart upsell KYC** (fond or doux) : projection **200 000 → 2 000 000** + « +10M/mois », jauge, CTA encre « Déplafonner mon compte ».
- **Activité récente** : liste `.row` (reçu vert +, paiement encre −).
- **Bottom nav** (5 onglets : Accueil/Wallet/[FAB scanner]/Insights/Profil) + **FAB scanner** or central.
- Interactions : œil masque/affiche le solde ; plafond auto-calculé en JS (`PLAFOND=200000`).

### LOT 2 — `GODE V2 - Flux.html`
Prototype cliquable, **routeur de vues** (une seule `.view.on` visible, transition opacity/transform 260ms). Navigateur de chips en haut.

1. **Envoyer · Destinataire** — segmented (Numéro/@handle/QR), recherche, **Récents** (avatars scroll-x), **Contacts GODE** (liste). Tap sur un contact → écran Montant.
2. **Envoyer · Montant** — en-tête bénéficiaire + badge GODE ; **gros montant** (`.amtBig` 46px) ; montants rapides (5/10/25/50k) ; **clavier** plein écran ; **frais 1,5 % en direct** ; règles intégrées (plafond 200k → pill « Déplafonner » ; solde insuffisant → « Déposer »). Bouton Continuer désactivé tant qu'invalide.
3. **Envoyer · Confirmation** — récap bénéficiaire ; segmented **Frais à ma charge / Frais déduits** (recalcule le breakdown) ; tableau (montant, frais, total) ; motif optionnel ; CTA or « Confirmer · {total} ».
4. **Envoyer · PIN** — cadenas, 6 pastilles, clavier ; à 6 chiffres → succès (260ms).
5. **Envoyer · Succès** — coche verte, montant + bénéficiaire, **référence** mono, actions Partager/Reçu, Nouvelle transaction, Retour accueil.
6. **Recevoir** — carte QR noire (avatar, identité, **QR** `godeQR`, @handle or), coordonnées (numéro + @handle) avec « Copier », Partager / Plein écran.
7. **Mon QR** — grande carte QR premium + actions Télécharger/Partager/Imprimer/Scanner.
8. **Scanner** — viseur sombre, cadre à coins or, **ligne de scan animée** (`scanmove` 2.4s alt), modes (Marchand/Utilisateur/Transport/Agent), boutons galerie/obturateur or/flash. Obturateur → « QR détecté » → confirmation paiement.

Logique : `SEND={nm,hd,in,amount,mode,merchant}`, `fmt()` (espaces fines → espaces), `FEE_RATE=.015`, `PLAFOND=200000`, `BALANCE=142500`.

### LOT 3 — `GODE V3 - Écrans métier.html`
Même routeur de vues. **Cadre device 370×800.**

**1. Compte plafonné** (`#cap`) — envoi à un **bénéficiaire non vérifié** (Brel).
- En-tête bénéficiaire + pill or « Non vérifié ».
- **Carte capacité** (`.capcard`) : « Capacité de réception restante » **45 000 FCFA** (40px) ; jauge solde 155 000 / 200 000 (77,5 %) ; mention plafond Standard.
- **Infobox or** : explication (compte plafonné à 200 000, max 45 000 aujourd'hui, doit se vérifier).
- Récap « Votre envoi » : montant souhaité 80 000 (rouge) vs maximum possible 45 000.
- Footer : CTA encre **« Envoyer le maximum · 45 000 »** (au tap → devient or « ✓ Montant ajusté » + toast), bouton outline **« Inviter Brel à se vérifier »** (toast), hint « une fois vérifié, jusqu'à 2 000 000 ».

**2. Déplafonner — Comparatif** (`#kyc`)
- Icône bouclier (carré encre/or), titre « Multipliez vos plafonds par 10 ».
- **Comparatif 2 colonnes** : *Standard* (surface) vs *Vérifié* (`.heroCard` noire) — Solde max **200 000 → 2 000 000**, Réception/mois **1 000 000 → 10 000 000**, Services **Essentiels → Complet**.
- Liste **bénéfices** (coches vertes) : 2 000 000 ; 10M/mois ; Tontines/Crédit/Transport ; badge Vérifié.
- **3 étapes** : Pièce d'identité · Selfie · Validation (< 2 min).
- Footer : CTA **or « Vérifier mon identité »** → vue Vérification.

**3. Déplafonner — Vérification** (`#kycv`)
- Segmented type de pièce (CNI/Passeport/Permis).
- **3 tuiles d'upload** (`.uptile`, bordure pointillée) : Recto, Verso, Selfie. Au tap → état `.done` (bordure verte pleine, « Capturé ✓», icône check-circle). Sous-titre « N / 3 éléments fournis ».
- Infobox confidentialité (docs chiffrés).
- Footer : **« Soumettre ma demande »** (activé à 3/3) → vue Soumis.

**4. Déplafonner — Soumis** (`#kycdone`)
- Coche/clock or, « Demande envoyée », « réponse sous 2 minutes ».
- Récap plafonds projetés (2 000 000 / 10 000 000), **référence** mono `KYC-2026-####`.
- Retour accueil / Suivre ma demande.

**5. Dashboard Agent** (`#agent`)
- Header : avatar « G » + « Guichet Kinkala » + « AGENT · AG-2048 » (mono) + pill vert « ● En service ».
- **Carte flotte noire** (`.heroCard`) : « SOLDE FLOTTE » **1 250 000 FCFA** + œil ; bande : **Commissions du jour +8 450** (or) | Opérations **37**.
- **3 actions** : Cash-in (vert), Cash-out, **QR Agent** (or).
- Stats du jour (3 cartes) : Cash-in 412 000 / 21 op · Cash-out 287 500 / 16 op · Commissions 8 450 (≈1,2 %).
- **Objectif commissions du mois** : jauge 142 300 / 200 000 (71 %).
- **Historique** : opérations cash-in/out avec client, heure, numéro, **montant + commission** (or).
- Bottom nav agent (Accueil/Opérations/QR/Commissions/Profil).
- **Bottom-sheet cash** : Cash-in/Cash-out ouvre une feuille (champ client + gros montant + clavier) ; **commission 0,25 % calculée en direct** ; « Valider l'opération » → toast « Cash-in validé · commission +X ».

**6. QR Agent** (`#agentqr`) — carte QR noire au nom du guichet (AG-2048, « Point GODE · Kinkala Centre »), pill or « Agent agréé », actions Télécharger/Partager/Imprimer, infobox d'usage.

### LOT 3 — `GODE V3 - Admin.html` (Console back-office **desktop**)
Présentée dans un **cadre fenêtre** (chrome navigateur, URL `admin.gode.app`). Layout **responsive** : sidebar visible ≥ 720px, KPIs 4 col ≥ 1080px sinon 2.

- **Sidebar noire** (236px) : logo + « CONSOLE ADMIN » ; nav (Vue d'ensemble [actif or], **Validation KYC** [badge 12], Gestion plafonds, Gestion agents, Transactions, Statistiques) ; profil admin (Nadia Okemba) en bas. Item actif : fond `rgba(212,175,55,.14)` + texte or.
- **Topbar** : titre « Vue d'ensemble » + pill **« ● Temps réel »** (point vert pulsé) + recherche + cloche + réglages.
- **4 KPI** (`stats temps réel`) : Volume transigé aujourd'hui **48,2 M** (+12,4 %) · Comptes actifs **24 706** (+318) · Agents en service **183/196** (+6) · **KYC en attente 12** (delta « 12 en file »).
- **Graphe** : volume 7 jours, barres encre + **barre du jour en or** (valeurs au-dessus).
- **Validation KYC** (file de cartes) : avatar + nom + pièce/heure + boutons **Valider** (encre, check) / **Refuser** (outline rouge, x). Au clic : la carte sort (`.gone`, slide + fade), le **badge sidebar + KPI + compteur se décrémentent**, toast.
- **Gestion plafonds** : 3 tiers (Standard / **Vérifié** carte noire / Agent) avec solde max, réception/mois ou commission, comptes concernés, bouton « Modifier ».
- **Gestion agents** : table (Agent + ID mono, Localité, Flotte, Comm./mois, Statut pill, « Gérer »). Statuts : En service (vert), Flotte basse (or), Hors service (gris).
- **Transactions récentes** : table (Référence mono, Type, Parties, Montant tabulaire, Statut pill, Heure). Statuts : Complété (vert+check), Plafond bénéf. (or), En revue (rouge).
- La sidebar fait défiler vers chaque section ; les actions secondaires émettent des toasts.

---

### LOT 4 — `GODE V3 - Onboarding & Auth.html`
Prototype cliquable (routeur de vues). Première impression : du splash au @handle.
- **Welcome** (`#welcome`) — splash de marque : carte noire inclinée (`rotate(-4deg)`) à halo or, logo G, accroche « Votre argent, version premium ». CTA encre « Découvrir GODE » → onboarding ; lien « Se connecter ».
- **Onboarding** (`#onb`) — carrousel 3 slides (track `translateX`), dots (point actif = barre or) : (1) instantané, (2) déplafonnement 200K→2M, (3) réseau d'agents (mini-carte à pins). Bouton « Suivant » devient « Créer mon compte » (or) au slide 3. « Passer » → inscription.
- **Inscription** (`#register`) — saisie numéro **+242** (drapeau congolais) au **clavier numérique custom** (format `0X XX XX XX X`, 9 chiffres) ; case CGU ; CTA actif si 9 chiffres + CGU → OTP.
- **Connexion** (`#login`) — même clavier numéro → OTP (mode login).
- **Code OTP** (`#verify`) — 5 cases, **timer de renvoi** (45 s → bouton « Renvoyer »), erreur animée (`shake`) si code ≠ `55555`. Register → choix @handle ; login → wallet.
- **Choix @handle** (`#choose`) — champ `@`, **contrôle de disponibilité** (vert disponible / rouge pris ; `taken=['john','admin','gode','test']`), suggestions cliquables → `#done`.
- **Bienvenue** (`#done`) — coche verte, `@handle`, rappel compte Standard 200 000, CTA or « Entrer dans mon wallet » → `GODE V2.html`.
- State : `AUTH={phone, mode('register'|'login'), otp, handle}`. Code démo OTP = `55555`.

### LOT 5 — `GODE V3 - Profil.html`
Hub transverse du compte (routeur de vues).
- **Profil** (`#profil`) — en-tête centré (avatar or 88px initiales `JK`, nom **une ligne** `white-space:nowrap`, `@handle` mono or, pills statut), **bannière KYC** (or doux) → écrans métier, strip stats (transactions/tontines/parrainés), groupes de réglages (`.group`/`.item` + chevrons) : Mon compte · Sécurité (toggles `.sw`) · Préférences · GODE · Déconnexion (rouge).
- **Modifier le profil** (`#edit`) — avatar éditable, champs Nom/@handle(dispo)/E-mail/Date ; téléphone non modifiable ; Enregistrer → retour + toast.
- **Sécurité** (`#secu`) — code PIN, biométrie (toggle), confirmation paiement par PIN, **appareils connectés** (actuel + bouton Déconnecter), confidentialité (masquer solde), déconnexion de toutes les sessions.
- **Parrainage** (`#ref`) — carte noire à or, code **`JOHN-242`** (copier), gains 3 000 FCFA / 3 filleuls, progression badge Ambassadeur, étapes, CTA or Partager.

### LOT 6 — `GODE V3 - Tontine.html` (feature phare)
Épargne rotative entre proches (routeur de vues + onglets + sheet).
- **Accueil** (`#home`) — carte noire « total épargné », cartes de tontines (avatars empilés, jauge des tours, statut « Votre tour bientôt » / « À verser »), rejoindre par code.
- **Détail** (`#detail`) — onglets **Rotation / Membres**. Rotation : **anneau de rotation** (SVG : 6 avatars positionnés autour, arc or de progression, cagnotte au centre 300 000, tour 3/6 ; reçu = coche verte, courant = liseré or « VOUS », à venir = neutre), **bandeau séquestre noir**, **collecte temps réel** (4/6 reçues + prochain bénéficiaire), calendrier des tours. Membres : légende du **score de confiance** + liste (avatar, rôle, statut, score 96→58, badge Excellent/Bon/Nouveau).
- **Créer** (`#create`) — bannière **KYC créateur requis**, type Rotative/Épargne, montant (chips), fréquence, **stepper membres (max 50)**, ordre, **pénalité de retard**, récap auto (cagnotte = cotisation × membres), note frais 1,5 %.
- **Chat** (`#chat`) — messages membres + **événements système** (versement, changement de tour), barre d'envoi.
- **Vote d'urgence** (`#vote`) — demande de passage anticipé, motif, **tally Pour/Contre** + avatars votants, boutons Pour (vert) / Contre → résultat.
- **Sheet versement** — cotisation 50 000 + **frais GODE 1,5 % (750)** = total 50 750, note **séquestre**.
- **Règles métier (à câbler)** : cagnotte **séquestrée par GODE** (jamais détenue par l'organisateur ; fonds bloqués jusqu'à l'attribution ; versement auto au bénéficiaire à son tour). Max **50 membres**. Tous paiements via wallet GODE. Frais **1,5 %** sur chaque cotisation ET chaque versement de cagnotte. **Avance sur tontine** remboursée par retenue sur la prochaine cagnotte. Non-vérifiés plafonnés à 200 000. Invitation par numéro / QR / @handle. Remplacement d'un défaillant par vote majoritaire. Pénalité de retard configurable + notification auto.

### LOT 7 — `GODE V3 - Crédit.html`
Crédit instantané adossé au **score GODE** (routeur de vues + sheet).
- **Accueil** (`#home`) — carte score noire (capacité dispo 350 000, **plafond max 2 000 000 selon score**, jauge score GODE 89/100), 3 produits, bandeau prêt en cours.
- **Simulateur** (`#sim`) — slider montant (min/max par produit), durée 15/30/90 j, **détail du coût en direct** : `octroi=montant×1,5%` (déduit), `reçu=montant−octroi`, `mensuel=montant×1,5%×(durée/30)`, `total=montant+mensuel`, échéance. Libellés/durée adaptés par produit.
- **Demande** (`#req`) — récap + conditions (KYC ✓, score ≥ 60 ✓, aucun impayé ✓) + acceptation → statut.
- **Statut** (`#status`) — spinner « en étude » → **« Crédit accordé »** (~2 s), montant crédité, réf `CR-2026-####`.
- **Suivi** (`#track`) — reste à rembourser, échéancier (3 lignes), **règles d'impayé** (alerte, baisse Trust Score, blocage nouveau crédit, fonds entrants affectés, pénalité 2 %/semaine), sheet **remboursement par anticipation**.
- **Produits & règles** : **Mini-prêt Express** 10 000–300 000 FCFA, 15/30/90 j, 1,5 % octroi + 1,5 %/mois. **Avance sur tontine** ≤ 70 % cagnotte attendue, remboursement retenu sur cagnotte. **Avance de salaire** ≤ 50 % salaire moyen, 30 j, remboursée à réception du salaire, pénalité 2 %/semaine. Plafond crédit utilisateur **2 000 000** (selon score). KYC obligatoire. Remboursement : prélèvement auto à l'échéance ; si insuffisant → alerte + score ↓ + blocage + affectation des fonds entrants.

### LOT 8 — `GODE V3 - Insights.html` (coach financier)
Comprendre et piloter ses finances (routeur de vues + sheet budget).
- **Insights** (`#home`) — sélecteur **Semaine / Mois / Année** (datasets `PERIODS`), hero solde net (entrées/sorties), **donut** (`conic-gradient`) des 10 catégories + légende, **alertes intelligentes** (dépassement / objectif / score), **suggestions** personnalisées, évolution du solde (6 mois), épargne & objectifs (Coffre, Tontines), teaser score (anneau conic 89).
- **Détail catégorie** (`#cat`) — budget vs dépensé (meter), reste/dépassement, tendance 6 mois, transactions, → Budgets.
- **Budgets** (`#budget`) — total budget vs dépensé, **liste 10 catégories** avec meter coloré par état (ok/proche 85 %/**dépassé** rouge), **sheet éditeur** (stepper ±5 000 + switch « Alerte de dépassement »).
- **Score GODE** (`#score`) — anneau 89/100, badge Excellent, **5 facteurs** : transactions régulières, remboursement des crédits, participation aux tontines, ancienneté du compte, KYC vérifié.
- **Catégories** : Alimentation, Tontines, Crédit, Factures, Transport, Épargne, Loisirs, Santé, Éducation, Autres. **Toutes les données dérivent des transactions réelles du wallet GODE.** Alertes : dépassement de budget, baisse inhabituelle du solde, progression vers objectif, amélioration du score. Catégorisation **automatique** des dépenses.

---

---

### Modules complémentaires V3 (construits après les Lots 1-8)
Même architecture que les autres lots (routeur de vues `.view.on`, cadre device, cartes héros noires, or rare, icônes ligne `gode-icons.js`, frais 1,5 %).

**Coffres** — `GODE V3 - Coffre.html` (épargne à objectif, 7 écrans) : liste des coffres, **créer** un coffre (nom, objectif daté, montant cible), **verser** depuis le wallet, **retirer**, **verrouiller** (fonds bloqués jusqu'à l'objectif), suivi de progression (jauge). Passerelle vers **Investir** (lier un objectif Coffre à un placement).

**Factures & recharges** — `GODE V3 - Factures.html` (11 écrans) : catégories (électricité, eau, TV, internet, recharges téléphone…), sélection du biller, saisie référence/montant, **abonnements** récurrents, confirmation + PIN + reçu. **Frais GODE 1,5 %** (opération facturée).

**Transport** (passager) — `GODE V3 - Transport.html` (6 écrans) : commander une **course**, **suivi du chauffeur** (carte temps réel), **billet QR**, historique des trajets, paiement via wallet.

**Agents** (app opérateur) — `GODE V3 - Agents.html` (7 écrans + lien enrôlement) : tableau de bord (carte flotte noire), **Dépôt agent**, **Retrait agent**, **Commissions**, **Réappro. float**, **Historique**, **Agents à proximité** (carte). **Commission 0,25 % par opération cash, prise en charge par GODE** (jamais facturée au client) ; dépôt/retrait **gratuits** côté client. **Règle de présence (~10 m)** : le dépôt n'est gratuit que si l'app du client est détectée à proximité de l'agent ; hors zone → opération requalifiée en **Envoi (frais 1,5 %)**.
  - **Enrôlement Agent** — `GODE V3 - Enrôlement Agent.html` (9 étapes) : Candidature → Informations → Pièce d'identité → Selfie → Localisation → Zone d'activité → CGU → Statut → **Validation Back Office** (relié au workflow Approbations).

**Marchands** (app opérateur) — `GODE V3 - Marchands.html` (17 écrans + lien enrôlement) : tableau de bord, **Encaisser**, **QR**, Historique, **Reversement** instantané, **Multi-caissiers (CRUD complet)**, Statistiques ; **vue Entreprise multi-POS** (consolidé, points de vente, succursale, caissiers, rapports) ; **vue client** (Scanner → Payer → Reçu). Reste à ajouter : remboursement/annulation de vente (bouton présent).
  - **Enrôlement Marchand** — `GODE V3 - Enrôlement Marchand.html` (7 étapes) : Commerce → **RCCM / NIF** → Responsable → Documents → Conditions → Statut → **Validation Back Office**.

**Flotte Transport** (B2B opérateur) — `GODE V3 - Flotte Transport.html` : recettes consolidées, **sous-wallets par véhicule**, chauffeurs, transactions, **QR société / véhicule / chauffeur**.

**Notifications & Support** — `GODE V3 - Notifications & Support.html` : **centre de notifications** à 3 contextes (Utilisateur / Agent / Marchand) avec catégories ; **centre d'aide** (FAQ), **ouvrir un ticket**, **chat support**, **suivi de ticket** par statut.

**PIN oublié** — `GODE V3 - PIN oublié.html` : récupération sécurisée — Identité → OTP → Nouveau PIN → Confirmation.

---

### Investir — `GODE V3 - Investir.html`
Mémoire d'épargne placée (routeur de vues + claviers + courbes). Même architecture que les autres lots (cartes noires héros, or rare, icônes ligne, frais 1,5 %).

**Cadrage métier (validé côté produit — à respecter)**
- L'utilisateur **n'investit pas en bourse / sur un marché financier** lui-même.
- Il **place dans des fonds / opportunités** gérés par des **partenaires professionnels sélectionnés** par GODE.
- **GODE = plateforme de souscription, de suivi et de distribution des rendements** (pas un gestionnaire d'actifs).
- Le **gestionnaire partenaire reste générique** dans la maquette (« Gestionnaire partenaire agréé · sélectionné par GODE · [spécialité] ») — **ne citer aucune société** réelle.
- **Performances illustratives** : mention explicite affichée sous chaque courbe (« Performances passées illustratives — ne préjugent pas des rendements futurs ; capital non garanti »).
- Frais d'entrée GODE **1,5 %** à la souscription ; part attribuée à la **prochaine valorisation du fonds (J+1)** ; retrait = **cession de parts, délai J+3**.

**Écrans (routeur `.view.on`, cadre device)**
1. **Accueil Investir** (`#home`) — carte héros noire (valeur du portefeuille + plus-value), 3 actions (Investir/Portefeuille/Performances), « Mes investissements » (holdings), « Opportunités du moment », strip **Explorer par thème**, passerelle **Lier un placement à un Coffre**, encart de principe (placement via fonds partenaires, pas de bourse en direct).
2. **Catalogue des fonds** (`#catalogue`) — 6+ fonds filtrables par risque (segmented Tous/Prudent/Modéré/Dynamique) ; carte fonds = icône + nom + **gestionnaire partenaire générique** + perf/an (vert) + risque (dots) + horizon + montant min ; CTA **Comparer les fonds**.
3. **Détail d'un fonds** (`#detail`) — **se peuple dynamiquement** selon le fonds choisi (`FUNDS[curFund]`). Héros sombre (nom, perf annualisée, risque, horizon, montant min), **courbe historique** (segmented 1/3/5 ans, `CURVES[fund][période]`, area verte) + mention illustrative, **gestionnaire partenaire agréé générique**, **composition** (alloc en barres), **documents** (DICI, rapport, règlement). CTA or « Investir dans ce fonds ».
4. **Investir** (`#invest`) — gros montant + **clavier custom**, chips rapides, **contrôle du montant minimum par fonds** (`f.min`), récapitulatif **frais 1,5 %** en direct (montant / frais / total débité du wallet). CTA désactivé tant que `amt < min` ou `> solde`.
5. **Mon portefeuille** (`#portfolio`) — valeur actuelle + gains, quote-part par fonds, courbe d'évolution (6m/1a/max), mention illustrative ; CTA Investir plus / Retirer.
6. **Performances** (`#perf`) — courbe d'évolution globale + perf par fonds.
7. **Distribution des gains** (`#distrib`) — part **au prorata** de la quote-part, **réinvestissement auto** (toggle), historique des distributions.
8. **Retrait** (`#withdraw`) — **cession de parts**, clavier, **délai J+3**, arrivée sur le wallet.

**Aller plus loin (groupe nav « Aller plus loin »)**
9. **Thématiques** (`#thematiques` hub + `#theme` dynamique) — 3 grandes cartes noires à halo coloré : **À impact** (vert), **Pierre & immobilier** (or), **Infrastructures** (bleu). Vue thème : héros sombre, **perf moyenne + encours agrégés** du thème, « Pourquoi ce thème », fonds du thème ; pour **À impact**, grille d'**impact mesuré** (emplois, exploitations, PME, CO₂ — illustratifs).
10. **Comparateur de fonds** (`#compare`) — sélection de **2 à 3 fonds** (10 disponibles), tableau côte à côte (perf, risque, horizon, montant min, dominante, gestionnaire) ; **valeur la plus favorable surlignée en vert** par ligne.
11. **Objectifs liés aux Coffres** (`#goals`) — **passerelle Coffre → placement** : on choisit un objectif Coffre (Rentrée, Maison, Vacances), l'app **suggère un fonds adapté à l'horizon**, calcule le **versement mensuel** + la **probabilité d'atteinte**, avec **investissement automatique**.
12. **Confirmation / reçu** (`#invconfirm`) — écran de succès post-investissement : coche verte, montant investi, **carte reçu** (Fonds, Montant investi, **Frais GODE 1,5 %**, Total débité du wallet, « Part attribuée à la prochaine valorisation », **Référence** mono `INV-######` générée, Date), infobox J+1, CTA « Voir mon portefeuille » / « Terminer ». Alimenté dynamiquement par le clavier Investir (`onConfirm(amt)` → calcule frais, peuple le reçu, `go('invconfirm')`).

**Données & logique** : `FUNDS{}` (fonds : nm, gestionnaire générique, icône, perf, riskN/riskL, horizon, min, aum, alloc), `CURVES{}` (courbes indexées base 100 — 1a/3a/5a), `PORTF{}` (courbe portefeuille), `THEMES{}` (thèmes → fonds + KPIs d'impact), objectifs Coffre. `fmt()` format fr-FR ; frais `round(amt*0.015)` ; min par fonds ; référence aléatoire.

**À venir (noté, non construit)** : investissements thématiques étendus, fonds à impact / immobilier / infrastructures dédiés, comparateur enrichi, objectifs d'investissement plus fins liés aux Coffres.

---

### Admin Investir — `GODE V3 - Admin Investir.html` (+ `admin-investir.js`)
Back-office **desktop** dédié au module Investir. Même langage que la Console Admin (cadre fenêtre, sidebar noire, topbar « temps réel ») mais en **routeur de sections** (une vue à la fois) + **drawer** latéral de gestion de fonds. URL `admin.gode.app/investir/…`.

- **Vue d'ensemble** — 4 KPIs (encours total sous gestion, collecte nette 30 j, investisseurs actifs, distributions à verser), chart collecte 7 mois (barre du mois en or), **file de valorisations à traiter** (bouton « Valoriser » décrémente la file), répartition des encours par fonds (barres top 6).
- **Fonds** — table filtrable par risque (Tous/Prudent/Modéré/Dynamique) : nom, **gestionnaire partenaire générique**, encours, perf/an, risque (dots), souscripteurs, statut (Ouvert/Fermé). Clic ligne ou « Gérer » → **drawer** : héros noir, caractéristiques, composition, **bascule statut de souscription** (Enregistrer met à jour le pill du tableau).
- **Partenaires** — cartes des gestionnaires **génériques** (`GP-01` … `GP-05`, codes seulement, aucune société nommée) : agrément, fonds gérés, encours confié, fonds rattachés.
- **Souscriptions** — table filtrable (Toutes/En attente/Confirmées/Rejetées) : réf `INV-######`, investisseur, fonds, montant, **frais 1,5 %**, statut (Valorisation J+1 / Confirmée / Rejetée), horodatage.
- **Distributions** — héros « gains à distribuer », table par fonds (période, gain distribuable, réinvesti / versé wallet, statut À verser/Versée) + bouton **Distribuer** (lance la distribution au prorata, décrémente le badge).
- **Conformité** — documents par fonds (DICI/rapport/règlement), **mentions verrouillées** (perfs illustratives, capital non garanti, gestionnaires génériques), KYC investisseur (niveau Vérifié requis).
- **Données / logique** (`admin-investir.js`) : `FUNDS` (10 fonds, encours en Md, alloc), `PARTNERS` (5 génériques), `SUBS`, `DISTRIB`, file `VALQ`. Frais `round(montant*0,015)`. Cohérent avec le module mobile Investir.

### Back Office — `GODE V3 - Back Office.html` (+ `bo-data.js`, `bo-views.js`, `bo-views2.js`, `bo-views3.js`, `bo-app.js`)
**Console d'exploitation interne** desktop pour l'équipe opérationnelle — supervision de tout l'écosystème. Même cadre fenêtre + **sidebar noire groupée** (Pilotage / Supervision / Activité / Organisation / Système), **routeur de sections** (`.av.on`, une vue à la fois), **drawer** latéral universel, **topbar temps réel**. Profil connecté : Nadia Okemba · **Super Admin**. URL `backoffice.gode.app/…`. **26 sections vérifiées au runtime** (aucune vue vide, aucune erreur console) :

**Pilotage & Supervision** — 1. **Dashboard** (15 KPIs temps réel + graphes : transactions/jour, donut activités, revenus par module, croissance) · 2. **Utilisateurs** (table + drawer : suspendre/réactiver, limites, reset PIN) · 3. **Validation KYC** (file + drawer 3 pièces, motifs de refus, approuver/complément/refuser) · 4. **Agents** · 5. **Marchands** · 6. **Transactions** (journal global + frais + export) · 7. **Coffres** · 8. **Tontines** (cagnotte séquestrée, résoudre litige) · 9. **Crédit** · 10. **Investissements** · 11. **Fonds** · 12. **Transport** · 13. **Flottes** · 14. **Finance GODE** (trésorerie consolidée).

**Tarification & Risque** — 15. **Tarification** (frais 1,5 %, commissions réseau 0,25 %, plafonds par type de compte + **journal des modifications** horodaté : qui, ancienne/nouvelle valeur, date & heure) · 16. **Fraude & Alertes** · 17. **Audit & Sécurité** (journal d'activité, tags sensibles, 2FA, sessions).

**Activité & Organisation** — 18. **Notifications** (centre d'alertes unifié) · 19. **Rapports & exports** (par module) · 20. **Équipe GODE** (CRUD membres) · 21. **Rôles & Permissions** (matrice CRUD) · 22. **Journal d'activité** · 23. **Validation & Approbations** (workflow 4 yeux) · 24. **Organigramme**.

**Système** — 25. **Paramètres** (règles transverses : frais GODE 1,5 %, commission agent 0,25 %, plafonds KYC 200 K / 2 M / 10 M, params crédit, bascules détection de présence/réinvestissement/maintenance) · 26. **Support** (tickets par statut).

**Architecture** (5 fichiers JS, plain JS — pas de framework) : `bo-data.js` (datasets fictifs sur `window.BO`), `bo-views.js` + `bo-views2.js` + `bo-views3.js` (renderers `window.BOV` + drawers `window.BODraw`, répartis par lot de sections), `bo-app.js` (routeur, drawer, délégation d'événements, badges). Toutes les actions mutent l'état en mémoire et re-rendent la vue. CRUD tracé (créer/modifier un agent, modifier une tontine, supprimer un utilisateur/POS/rôle — confirmation + journalisation auto vers Audit & Sécurité + Journal d'activité). **À l'intégration** : la cible admin est **web vanilla** — porter sections, données réelles via API, rôles/permissions côté backend.

---

## Interactions & comportements (synthèse)
- **Navigation par vues** : une `.view.on` à la fois ; transition `opacity .26s, transform .26s` (translateX 16px). Adapter en navigation native/router.
- **Toast** : pilule encre en bas, auto-dismiss ~1,7s.
- **Masquage solde** (œil) : remplace les chiffres par « ••• ••• ».
- **Clavier numérique** custom (pas de clavier natif pour les montants) : touches 1-9, 00, 0, suppr ; max 9 chiffres ; format `fr-FR` avec espaces normaux.
- **Calculs en direct** : frais 1,5 % (envoi), commission 0,25 % (agent, payée par GODE), capacité restante (plafond − solde).
- **Validation** : CTA désactivés tant que la condition n'est pas remplie (montant > 0, ≤ capacité ; 3/3 documents ; PIN 6 chiffres).
- **Reduced-motion** : la ligne de scan et le pulse « temps réel » sont décoratifs — prévoir `prefers-reduced-motion`.

## State (variables à reproduire)
- Wallet : `balance`, `plafond`, `kycVerified`, `balanceHidden`.
- Envoi : `recipient{nm,hd,in,verified,merchant}`, `amount`, `feeMode('sender'|'receiver')`, `pin`, `reference`.
- Agent : `floatBalance`, `commissionsToday/Month`, `opType('in'|'out')`, `opAmount` → `commission = round(amount*0.0025)`.
- KYC : `docType`, `docs{recto,verso,selfie:boolean}`, `submitted`.
- Admin : `kycQueue[]`, `kycPending(number)`, sélection de section.

## Assets
- **Aucune image bitmap** : tout est vectoriel (logo SVG inline + icônes `gode-icons.js` + faux-QR généré). À l'intégration, remplacer le faux-QR décoratif par un **vrai générateur de QR** (lib du stack) encodant le payload de paiement GODE.
- Police **Campton** à acquérir (licence) ; en attendant Jost (Google Fonts). Hanken Grotesk + JetBrains Mono : Google Fonts.

## Fichiers de référence (dossier `reference/`)
- `gode-tokens.ts` — **tokens en TypeScript** (RN/Expo) : couleurs, dégradés, rayons, espacements, typo, ombres, mapping icônes, règles métier. **Point de départ de l'intégration.**
- `gode-core.css` — **tokens + composants** (source de vérité visuelle).
- `gode-icons.js` — icônes + injecteur + générateur QR.
- `GODE V2 - Design System & Wallet.html` — Lot 1.
- `GODE V2 - Flux.html` — Lot 2.
- `GODE V3 - Écrans métier.html` — Lot 3 mobile.
- `GODE V3 - Admin.html` — Lot 3 console desktop.
- `GODE V3 - Onboarding & Auth.html` — Lot 4 (welcome, onboarding, inscription/connexion, OTP, @handle).
- `GODE V3 - Profil.html` — Lot 5 (hub, modifier, sécurité, parrainage).
- `GODE V3 - Tontine.html` — Lot 6 (accueil, détail+anneau, créer, chat, vote, sheet versement).
- `GODE V3 - Crédit.html` — Lot 7 (accueil, simulateur, demande, statut, suivi).
- `GODE V3 - Insights.html` — Lot 8 (insights, détail catégorie, budgets, score GODE).
- `GODE V3 - Coffre.html` — Coffres (créer, verser, retirer, verrouiller, objectif daté).
- `GODE V3 - Factures.html` — Factures & recharges (billers, abonnements, paiement, reçu).
- `GODE V3 - Transport.html` — Transport passager (course, suivi chauffeur, billet QR, historique).
- `GODE V3 - Agents.html` — App agent (caisse dépôt/retrait, float, commissions, proximité).
- `GODE V3 - Enrôlement Agent.html` — Enrôlement agent (9 étapes → validation BO).
- `GODE V3 - Marchands.html` — App marchand (encaisser, QR, reversement, multi-caissiers, entreprise multi-POS).
- `GODE V3 - Enrôlement Marchand.html` — Enrôlement marchand (7 étapes : commerce, RCCM/NIF, docs → validation BO).
- `GODE V3 - Flotte Transport.html` — Flotte B2B (recettes, sous-wallets véhicules, chauffeurs, QR).
- `GODE V3 - Notifications & Support.html` — Centre de notifications (3 contextes) + centre d'aide (FAQ, ticket, chat, suivi).
- `GODE V3 - PIN oublié.html` — Récupération du PIN (identité → OTP → nouveau PIN → confirmation).
- `GODE V3 - Investir.html` — Investir (accueil, catalogue, détail fonds dynamique, investir, portefeuille, performances, distribution, retrait, thématiques, comparateur, objectifs Coffres, confirmation/reçu).
- `GODE V3 - Admin Investir.html` + `admin-investir.js` — Back-office Investir (vue d'ensemble, fonds + drawer, partenaires génériques, souscriptions, distributions, conformité).
- `GODE V3 - Back Office.html` + `bo-data.js` + `bo-views.js` + `bo-views2.js` + `bo-views3.js` + `bo-app.js` — Console d'exploitation (**26 sections** : dashboard, utilisateurs, validation KYC, agents, marchands, transactions, coffres, tontines, crédit, investissements, fonds, transport, flottes, finance GODE, tarification, fraude & alertes, audit & sécurité, notifications, rapports, équipe, rôles & permissions, journal d'activité, validation & approbations, organigramme, paramètres, support).
- `GODE - Master Specification.html` — spécification produit transverse complète.
- `GODE - Propositions Logo.html` — dossier des 3 propositions de logo (reco : « Carte » / Proposition 01).

> Conseil d'intégration : commencer par **porter `gode-core.css` en thème** (tokens + composants de base), puis recomposer chaque écran avec les composants de la codebase. Remplacer `Jost → Campton`. Câbler ensuite les règles métier KYC/frais/commissions au backend.

---

## Intégration React Native / Expo (stack cible confirmé)
Stack : **React Native 0.81 + Expo SDK 54 + Expo Router + TypeScript + Zustand**. Styles en **`StyleSheet.create()` + Flexbox** (pas de CSS, pas de Tailwind). Design system maison existant : **`design.ts` + `colors.ts`**. Icônes : **`@expo/vector-icons`**. Effets : `expo-linear-gradient`, `expo-blur`, `react-native-reanimated`.

**Ne pas créer de système parallèle.** Les tokens HTML/CSS sont déjà convertis en TS dans **`reference/gode-tokens.ts`** (structure façon `design.ts`/`colors.ts`). À faire **évoluer/fusionner** avec l'existant :

- `reference/gode-tokens.ts` → `colors`, `gradients`, `radius`, `spacing`, `typography`, `shadows`, `business`.
- Les fichiers `.css`/`.html` ne sont que des **références visuelles** — ne rien copier littéralement, recréer en composants RN.

✅ **Décision de thème actée — Option A.** Le **thème clair premium** (crème `#F4F1E9`, noir d'encre, or rare) est la **DA officielle** de GODE V3. Faire évoluer `colors.ts` vers la palette claire de `gode-tokens.ts` (l'ancien dark or-sur-noir est remplacé). Tous les écrans des lots 1-8 suivent cette DA.

**Correspondances CSS → RN :**
| Maquette (CSS) | React Native |
|---|---|
| variables `--token` | `colors.*` / `radius.*` / `spacing.*` (depuis `gode-tokens.ts`) |
| `.heroCard` (dégradé + halo or) | `<LinearGradient colors={gradients.heroCard}>` + `View` liseré or (`heroAccents`) |
| `box-shadow` | `shadows.card` / `shadows.hero` / `shadows.goldBtn` (shadow* + elevation) |
| `<span class="ic" data-ic="send">` | `<Ionicons name="paper-plane-outline">` (table de mapping dans `gode-tokens.ts`) |
| faux-QR `godeQR()` | vrai générateur QR du stack (`react-native-qrcode-svg`), payload de paiement GODE |
| routeur de vues `.view.on` | **Expo Router** (un écran = un fichier) ou state local pour les sous-étapes d'un flux |
| clavier custom (montants) | composant clavier RN custom (ne pas ouvrir le clavier natif) |
| `tabular-nums` | `style={typography.tabularNums}` sur tous les montants |
| `font-family: Jost` | `Campton` (sinon Jost via `expo-font` en attendant la licence) |

**Console Admin** (`GODE V3 - Admin.html`) : la cible est **web vanilla HTML/CSS/JS** (comme le dashboard admin existant ~9000 lignes). Le fichier est donc **quasi directement réutilisable** — porter les variables CSS dans le thème admin existant et brancher les données. (Garder le dark si l'admin reste sombre, mais aligner l'accent or sur `#D4AF37`.)
