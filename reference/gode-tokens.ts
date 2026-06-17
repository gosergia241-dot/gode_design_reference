/**
 * GODE — Design tokens (React Native / Expo)
 * --------------------------------------------------------------
 * Portage des tokens de `gode-core.css` vers une structure TS façon
 * `design.ts` / `colors.ts`. À FUSIONNER avec le système existant
 * (ne PAS créer un système parallèle).
 *
 * ⚠️ DIRECTION ARTISTIQUE : thème CLAIR premium (crème + noir + or rare),
 *    esprit Apple Card / Revolut Premium. Ceci REMPLACE le dark gold-on-black
 *    actuel si l'option A est retenue. (À confirmer avant intégration.)
 *
 * ⚠️ POLICE : officielle = Campton (à licencier). Substitut maquette = Jost.
 *    Remplacer `Jost` -> `Campton` une fois la licence en place.
 */

export const colors = {
  // — Fonds & surfaces (thème clair premium) —
  bg:        '#F4F1E9', // fond crème (écran)
  bg2:       '#ECE7DB', // fond secondaire / puces neutres
  surface:   '#FFFFFF', // cartes
  surface2:  '#FBF9F4', // surface alternée / champs

  // — Encre / texte —
  ink:       '#16150F', // texte principal, boutons primaires
  ink2:      '#403D33', // texte secondaire
  muted:     '#8B8779', // texte tertiaire / labels
  muted2:    '#B7B2A2', // désactivé / placeholder

  // — Bordures —
  line:      '#E8E3D6',
  line2:     '#DCD6C6',

  // — Carte héros noire (.heroCard) —
  cardInk:   '#15140F',
  cardInk2:  '#23211A',

  // — Accent OR (RARE : soldes + actions clés UNIQUEMENT) —
  gold:      '#D4AF37',
  goldDeep:  '#9C7A16', // or texte (contraste sur fond clair)
  goldSoft:  '#F3E9C8', // fond or doux (badges, encarts upsell)

  // — Succès (montants reçus, statut actif) —
  green:     '#1FA971',
  greenDeep: '#178A5B',
  greenSoft: '#E2F3EA',

  // — Erreur / destructif / dépenses —
  red:       '#C5402F',
  redSoft:   '#F8E5E1',

  white:     '#FFFFFF',
} as const;

/** Dégradés (expo-linear-gradient : passer le tableau `colors` + angle via start/end). */
export const gradients = {
  // Carte héros noire — angle ~158deg
  heroCard:   ['#2B2618', '#1A1710', '#0F0D08'],
  // Avatar initiales (or) — angle ~150deg
  avatarGold: ['#E6C658', '#C49A28'],
  // Bouton / action or — angle ~150deg
  goldBtn:    ['#E6C658', '#CDA02E'],
} as const;

/** Halo / liseré or de la carte héros (à recréer via View superposées ou shadow). */
export const heroAccents = {
  goldGlowRadial: 'rgba(212,175,55,0.30)', // halo radial coin haut-droit
  goldInnerLine:  'rgba(212,175,55,0.14)', // liseré or interne (border 1px)
  topInnerLight:  'rgba(255,255,255,0.08)',
} as const;

/** Rayons (radius). */
export const radius = {
  field:  14, // champs & boutons
  card:   16, // cartes standard
  cardLg: 20, // cartes mises en avant
  hero:   26, // grande carte héros
  chip:   11, // puce / avatar carré / icône carrée
  chipLg: 15,
  pill:   999, // pills (rond complet)
} as const;

/** Espacements (4-pt scale). */
export const spacing = {
  xs: 4, sm: 8, md: 12, base: 16, lg: 20, xl: 22, xxl: 26,
} as const;

/** Typographie. display = Campton (maquette : Jost). */
export const typography = {
  fonts: {
    display: 'Campton', // titres, soldes, wordmark, chiffres clés
    body:    'HankenGrotesk', // corps, UI, montants
    mono:    'JetBrainsMono', // labels techniques, @handle, refs, IDs
  },
  // tailles (px = dp en RN)
  size: {
    heroBalance: 38, // solde héros
    displayXL:   34, // gros titres (weight 300)
    screenTitle: 21,
    title:       18,
    body:        15,
    bodySm:      14,
    label:       13,
    sub:         12,
    mono:        11,
  },
  weight: { light: '300', regular: '400', medium: '500', semibold: '600', bold: '700' },
  // h1–h4 : weight 500, letterSpacing -0.015em ; wordmark : weight 600, letterSpacing .14em
  tracking: { tight: -0.4, wordmark: 1.8, eyebrow: 1.6 },
  // ⚠️ montants : toujours fontVariant: ['tabular-nums']
  tabularNums: { fontVariant: ['tabular-nums'] as const },
} as const;

/** Ombres (RN : shadowColor/Offset/Opacity/Radius + elevation). */
export const shadows = {
  card: {
    shadowColor: '#14100A', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16, shadowRadius: 14, elevation: 4,
  },
  hero: {
    shadowColor: '#14100A', shadowOffset: { width: 0, height: 26 },
    shadowOpacity: 0.5, shadowRadius: 40, elevation: 12,
  },
  goldBtn: {
    shadowColor: '#CDA02E', shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45, shadowRadius: 22, elevation: 8,
  },
} as const;

/**
 * Boutons — recettes (height 52, radius 14, font display 600, size 15).
 *  ink   : primaire     → bg ink,    text white
 *  gold  : action clé   → bg gold,   text #161310  (RARE : scanner, "Vérifier mon identité"…)
 *  out   : secondaire   → transparent, border 1.5 line2, text ink
 *  ghost : tertiaire    → bg bg2,    text ink
 *  disabled : opacity 0.4
 *
 * Champs (.field) : height 54, radius 14, bg surface2, border 1.5 line.
 *   focus → border gold + halo rgba(212,175,55,.12) (RN : View overlay ou borderColor).
 *
 * Pills (.pill) : height 28, radius pill. Variantes : green / gold / ink / red (soft bg + deep text).
 */

/** Icônes : @expo/vector-icons, set LIGNE, trait ~1.9, pas d'emoji.
 *  Mapping des noms maquette → Ionicons (à ajuster) :
 *   send→paper-plane-outline, receive→download-outline, scan→scan-outline, qr→qr-code-outline,
 *   shield→shield-checkmark-outline, lock→lock-closed-outline, wallet→wallet-outline,
 *   user→person-outline, user-plus→person-add-outline, bell→notifications-outline,
 *   eye→eye-outline, eye-off→eye-off-outline, check→checkmark, check-circle→checkmark-circle-outline,
 *   gift→gift-outline, chart→bar-chart-outline, settings→settings-outline, grid→grid-outline,
 *   sliders→options-outline, clock→time-outline, copy→copy-outline, share→share-social-outline. */

/** Règles métier (à câbler backend) :
 *  PLAFOND_STANDARD = 200_000 ; SOLDE_MAX_VERIFIE = 2_000_000 ; RECEPTION_MOIS_VERIFIE = 10_000_000
 *  FEE_RATE = 0.015 (envoi) ; AGENT_COMMISSION = 0.007
 *  capacitéRestante(beneficiaire) = PLAFOND_STANDARD - soldeActuel  (si non vérifié)
 *  Format montants : fr-FR, espaces normaux, devise "FCFA". */
export const business = {
  PLAFOND_STANDARD: 200_000,
  SOLDE_MAX_VERIFIE: 2_000_000,
  RECEPTION_MOIS_VERIFIE: 10_000_000,
  FEE_RATE: 0.015,
  AGENT_COMMISSION: 0.007,
} as const;
