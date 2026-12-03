// 48 researched niche, rare, exotic, and avant-garde botanical species
// Each entry pairs real taxonomy with morphological parameters driving 14 3D geometric archetypes.

export const FLORA_DB = [
  // --- South Africa & Fynbos ---
  { id: 'protea_cynaroides', latin: 'Protea cynaroides', family: 'Proteaceae', type: 'crown', bracts: 13, coreR: 0.44, cup: 0.48, w: 0.16, tiers: 1 },
  { id: 'leucospermum_cordifolium', latin: 'Leucospermum cordifolium', family: 'Proteaceae', type: 'pincushion', pins: 72, dome: 0.46, pinLen: 0.56, spread: 1.0 },
  { id: 'serruria_florida', latin: 'Serruria florida', family: 'Proteaceae', type: 'thistle', spikes: 10, coneH: 0.42, spikeW: 0.14, open: 0.9 },
  { id: 'strelitzia_reginae', latin: 'Strelitzia reginae', family: 'Strelitziaceae', type: 'crest', crestCount: 4, scale: 1.05, mono: false },
  { id: 'strelitzia_nicolai', latin: 'Strelitzia nicolai', family: 'Strelitziaceae', type: 'crest', crestCount: 5, scale: 1.22, mono: true },
  { id: 'haemanthus_coccineus', latin: 'Haemanthus coccineus', family: 'Amaryllidaceae', type: 'pincushion', pins: 64, dome: 0.36, pinLen: 0.62, spread: 0.65 },
  { id: 'scadoxus_multiflorus', latin: 'Scadoxus multiflorus', family: 'Amaryllidaceae', type: 'pincushion', pins: 88, dome: 0.24, pinLen: 0.78, spread: 1.25 },
  { id: 'nerine_sarniensis', latin: 'Nerine sarniensis', family: 'Amaryllidaceae', type: 'star', petals: 6, tiers: 1, w: 0.11, reflex: 1.4, ruf: 0.32, stamens: 6, spot: false },
  { id: 'erica_ventricosa', latin: 'Erica ventricosa', family: 'Ericaceae', type: 'bellspire', bells: 9, bellW: 0.14, bellL: 0.34, cascade: 0.45 },

  // --- Australia & Alien Mimetic Flora ---
  { id: 'banksia_serrata', latin: 'Banksia serrata', family: 'Proteaceae', type: 'brush', len: 1.48, rad: 0.28, hairLen: 0.13, taper: 0.38 },
  { id: 'telopea_speciosissima', latin: 'Telopea speciosissima', family: 'Proteaceae', type: 'crown', bracts: 14, coreR: 0.52, cup: 0.72, w: 0.15, tiers: 1 },
  { id: 'stenocarpus_sinuatus', latin: 'Stenocarpus sinuatus', family: 'Proteaceae', type: 'firewheel', spokes: 16, innerR: 0.16, outerR: 0.92 },
  { id: 'grevillea_banksii', latin: 'Grevillea banksii', family: 'Proteaceae', type: 'pincushion', pins: 54, dome: 0.22, pinLen: 0.68, spread: 0.85 },
  { id: 'anigozanthos_manglesii', latin: 'Anigozanthos manglesii', family: 'Haemodoraceae', type: 'crest', crestCount: 6, scale: 0.95, mono: false },
  { id: 'caleana_major', latin: 'Caleana major', family: 'Orchidaceae', type: 'orchid', style: 'duck', wingLen: 0.85, tail: 0.35 },
  { id: 'blandfordia_nobilis', latin: 'Blandfordia nobilis', family: 'Blandfordiaceae', type: 'bellspire', bells: 6, bellW: 0.22, bellL: 0.52, cascade: 0.65 },

  // --- Nocturnal, Gothic & Dark Avant-Garde ---
  { id: 'tacca_chantrieri', latin: 'Tacca chantrieri', family: 'Dioscoreaceae', type: 'batwing', dark: true, whiskers: 16, wingW: 0.45 },
  { id: 'tacca_integrifolia', latin: 'Tacca integrifolia', family: 'Dioscoreaceae', type: 'batwing', dark: false, whiskers: 14, wingW: 0.42 },
  { id: 'dracula_simia', latin: 'Dracula simia', family: 'Orchidaceae', type: 'orchid', style: 'dracula', wingLen: 1.18, tail: 0.85 },
  { id: 'fredclarkeara_after_dark', latin: 'Fredclarkeara After Dark', family: 'Orchidaceae', type: 'orchid', style: 'star', wingLen: 0.92, tail: 0.15 },
  { id: 'aristolochia_gigantea', latin: 'Aristolochia gigantea', family: 'Aristolochiaceae', type: 'spathe', shape: 'pipe', spadix: 0.32, w: 0.58 },
  { id: 'fritillaria_persica', latin: 'Fritillaria persica', family: 'Liliaceae', type: 'bellspire', bells: 10, bellW: 0.18, bellL: 0.38, cascade: 0.85 },
  { id: 'fritillaria_meleagris', latin: 'Fritillaria meleagris', family: 'Liliaceae', type: 'bellspire', bells: 3, bellW: 0.32, bellL: 0.58, cascade: 0.35 },
  { id: 'helleborus_niger', latin: 'Helleborus niger', family: 'Ranunculaceae', type: 'crown', bracts: 5, coreR: 0.28, cup: 0.78, w: 0.38, tiers: 1 },
  { id: 'epiphyllum_oxypetalum', latin: 'Epiphyllum oxypetalum', family: 'Cactaceae', type: 'star', petals: 18, tiers: 2, w: 0.08, reflex: 0.85, ruf: 0.12, stamens: 10, spot: false },
  { id: 'datura_metel', latin: 'Datura metel', family: 'Solanaceae', type: 'chalice', style: 'trumpet', petals: 5, w: 0.48, ruf: 0.16 },

  // --- Tropical Rainforest, Bromeliads & Passionflowers ---
  { id: 'passiflora_caerulea', latin: 'Passiflora caerulea', family: 'Passifloraceae', type: 'corona', rays: 56, coronaR: 0.74, tepals: 10 },
  { id: 'passiflora_vitifolia', latin: 'Passiflora vitifolia', family: 'Passifloraceae', type: 'corona', rays: 48, coronaR: 0.58, tepals: 10 },
  { id: 'passiflora_quadrangularis', latin: 'Passiflora quadrangularis', family: 'Passifloraceae', type: 'corona', rays: 64, coronaR: 0.84, tepals: 10 },
  { id: 'strongylodon_macrobotrys', latin: 'Strongylodon macrobotrys', family: 'Fabaceae', type: 'zigzag', bracts: 9, upright: false, claw: true },
  { id: 'heliconia_rostrata', latin: 'Heliconia rostrata', family: 'Heliconiaceae', type: 'zigzag', bracts: 6, upright: false, claw: false },
  { id: 'heliconia_caribaea', latin: 'Heliconia caribaea', family: 'Heliconiaceae', type: 'zigzag', bracts: 6, upright: true, claw: false },
  { id: 'puya_alpestris', latin: 'Puya alpestris', family: 'Bromeliaceae', type: 'brush', len: 1.62, rad: 0.22, hairLen: 0.18, taper: 0.65 },
  { id: 'billbergia_nutans', latin: 'Billbergia nutans', family: 'Bromeliaceae', type: 'bellspire', bells: 7, bellW: 0.15, bellL: 0.48, cascade: 0.9 },
  { id: 'aechmea_fasciata', latin: 'Aechmea fasciata', family: 'Bromeliaceae', type: 'brush', len: 1.15, rad: 0.36, hairLen: 0.22, taper: 0.55 },
  { id: 'anthurium_andraeanum', latin: 'Anthurium andraeanum', family: 'Araceae', type: 'spathe', shape: 'heart', spadix: 0.86, w: 0.44 },
  { id: 'anthurium_veitchii', latin: 'Anthurium veitchii', family: 'Araceae', type: 'spathe', shape: 'ribbed', spadix: 0.95, w: 0.34 },
  { id: 'gloriosa_superba', latin: 'Gloriosa superba', family: 'Colchicaceae', type: 'star', petals: 6, tiers: 1, w: 0.15, reflex: 1.55, ruf: 0.38, stamens: 6, spot: false },
  { id: 'medinilla_magnifica', latin: 'Medinilla magnifica', family: 'Melastomataceae', type: 'bellspire', bells: 8, bellW: 0.26, bellL: 0.42, cascade: 0.95 },
  { id: 'etlingera_elatior', latin: 'Etlingera elatior', family: 'Zingiberaceae', type: 'crown', bracts: 16, coreR: 0.38, cup: 0.56, w: 0.18, tiers: 2 },

  // --- Rare Orchids, Alpine, Aquatic & Sculptural ---
  { id: 'paphiopedilum_rothschildianum', latin: 'Paphiopedilum rothschildianum', family: 'Orchidaceae', type: 'orchid', style: 'slipper', wingLen: 1.38, tail: 0.2 },
  { id: 'pecteilis_radiata', latin: 'Pecteilis radiata', family: 'Orchidaceae', type: 'orchid', style: 'egret', wingLen: 1.12, tail: 0.45 },
  { id: 'bulbophyllum_medusae', latin: 'Bulbophyllum medusae', family: 'Orchidaceae', type: 'orchid', style: 'medusa', wingLen: 1.45, tail: 0.95 },
  { id: 'eryngium_alpinum', latin: 'Eryngium alpinum', family: 'Apiaceae', type: 'thistle', spikes: 15, coneH: 0.58, spikeW: 0.08, open: 1.25 },
  { id: 'nelumbo_nucifera', latin: 'Nelumbo nucifera', family: 'Nelumbonaceae', type: 'crown', bracts: 8, coreR: 0.24, cup: 0.45, w: 0.25, tiers: 3 },
  { id: 'crinum_asiaticum', latin: 'Crinum asiaticum', family: 'Amaryllidaceae', type: 'star', petals: 12, tiers: 2, w: 0.09, reflex: 1.25, ruf: 0.14, stamens: 6, spot: false },
  { id: 'amorphophallus_titanum', latin: 'Amorphophallus titanum', family: 'Araceae', type: 'spathe', shape: 'titan', spadix: 1.38, w: 0.56 },
  { id: 'lilium_speciosum', latin: 'Lilium speciosum', family: 'Liliaceae', type: 'star', petals: 3, tiers: 2, w: 0.22, reflex: 0.85, ruf: 0.24, stamens: 6, spot: true },
];

export const FLORA_BY_ID = Object.fromEntries(FLORA_DB.map((s) => [s.id, s]));
