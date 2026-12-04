/* ==========================================================================
   ETHNOREAPER STUDIO - MOTOR DAW ULTRALIVIANO & ESTUDIO TINY DESK
   Arquitectura: Web Audio API + Konva Piano Roll + Video Sync + Microtonalidad
   ========================================================================== */

const BACKEND_URL = "https://backend-musica-app.onrender.com";

// 1. DICCIONARIO MULTILINGÜE (ES / EN / FR)
const I18N = {
  es: {
    nav_home: "Tiny Desk",
    nav_studio: "Estudio DAW",
    hero_tag: "SALA DE ENSAYO ÍNTIMA • LATENCIA CERO",
    hero_title: 'Rec Live. <span class="accent-warm">Fusión Orgánica.</span>',
    hero_subtitle: 'Estación de trabajo ultraliviana inspirada en la eficiencia de REAPER y la calidez de un concierto acústico Tiny Desk. Explora <span id="hero-inst-count">30</span> instrumentos étnicos, microtonalidad y producción multipista de audio en tu navegador.',
    hero_cta_studio: "Abrir Estudio DAW",
    hero_cta_shortcuts: "Atajos REAPER (?)",
    quick_jam_title: "Plantillas de Sesión Instantánea",
    quick_jam_desc: "Elige un estilo para cargar pistas, BPM, escala y efectos automáticamente:",
    catalog_title: "Catálogo de Instrumentos Étnicos y Aborígenes",
    catalog_subtitle: 'Haz clic en "Audicionar" para escuchar la nota raíz o "+ Al Estudio" para crear una pista.',
    guide_title: "Guía Rápida: Jam Room en 3 Pasos",
    guide_step1_title: "Configura la Sala y Escala",
    guide_step1_desc: "Define el BPM, activa el metrónomo (Tecla C) y selecciona tu escala étnica o microtonal en la barra superior.",
    guide_step2_title: "Graba Multipista",
    guide_step2_desc: "Dibuja en el Piano Roll, toca con el teclado del PC o graba tu micrófono estilo Tiny Desk en tiempo real.",
    guide_step3_title: "Mezcla, Masteriza y Exporta",
    guide_step3_desc: "Ajusta Pan, Solo/Mute, aplica Eco, Auto-Wah, Flanger o Reverb con limitador master -0.3 dBFS y descarga tu mezcla."
  },
  en: {
    nav_home: "Tiny Desk",
    nav_studio: "DAW Studio",
    hero_tag: "INTIMATE JAM ROOM • ZERO LATENCY",
    hero_title: 'Record Live. <span class="accent-warm">Organic Fusion.</span>',
    hero_subtitle: 'Ultralight workstation inspired by REAPER efficiency and Tiny Desk warmth. Explore <span id="hero-inst-count">30</span> ethnic instruments, microtonality, and multitrack audio production right in your browser.',
    hero_cta_studio: "Open DAW Studio",
    hero_cta_shortcuts: "REAPER Shortcuts (?)",
    quick_jam_title: "Instant Session Templates",
    quick_jam_desc: "Pick a style to auto-load tracks, BPM, scale, and studio FX:",
    catalog_title: "Ethnic & Aboriginal Instruments Catalog",
    catalog_subtitle: 'Click "Audition" to preview root note or "+ To Studio" to create a track.',
    guide_title: "Quick Guide: Jam Room in 3 Steps",
    guide_step1_title: "Set Room & Scale",
    guide_step1_desc: "Set BPM, toggle metronome (Key C), and select your ethnic or microtonal scale in the top strip.",
    guide_step2_title: "Multitrack Recording",
    guide_step2_desc: "Draw in Piano Roll, play with PC keyboard, or record your microphone Tiny Desk style in real time.",
    guide_step3_title: "Mix, Master & Export",
    guide_step3_desc: "Adjust Pan, Solo/Mute, apply Echo, Auto-Wah, Flanger, or Reverb with -0.3 dBFS limiter and export."
  },
  fr: {
    nav_home: "Tiny Desk",
    nav_studio: "Studio DAW",
    hero_tag: "SALLE DE RÉPÉTITION INTIME • ZÉRO LATENCE",
    hero_title: 'Enregistrez en Direct. <span class="accent-warm">Fusion Organique.</span>',
    hero_subtitle: 'Station de travail ultralégère inspirée de REAPER et de la chaleur Tiny Desk. Explorez <span id="hero-inst-count">30</span> instruments ethniques, la microtonalité et la production multipiste audio.',
    hero_cta_studio: "Ouvrir le Studio DAW",
    hero_cta_shortcuts: "Raccourcis REAPER (?)",
    quick_jam_title: "Modèles de Session Instantanée",
    quick_jam_desc: "Choisissez un style pour charger pistes, BPM, gamme et effets automatiquement :",
    catalog_title: "Catalogue d'Instruments Ethniques et Aborigènes",
    catalog_subtitle: 'Cliquez sur "Écouter" pour la note fondamentale ou "+ Au Studio".',
    guide_title: "Guide Rapide : Jam Room en 3 Étapes",
    guide_step1_title: "Configurez la Salle et la Gamme",
    guide_step1_desc: "Définissez le BPM, activez le métronome (Touche C) et choisissez votre gamme microtonale.",
    guide_step2_title: "Enregistrement Multipiste",
    guide_step2_desc: "Dessinez dans le Piano Roll, jouez au clavier PC ou enregistrez votre micro style Tiny Desk.",
    guide_step3_title: "Mixez, Masterisez et Exportez",
    guide_step3_desc: "Réglez Pan, Solo/Mute, Écho, Auto-Wah, Flanger, Réverb (-0.3 dBFS) et exportez."
  }
};


// 2. SEED DATA INTEGRADO (30 INSTRUMENTOS + 11 ESTILOS MUSICALES)
const DEFAULT_SEED_DATA = {
  instrumentos: [
    { id: 1, nombre: "Trompe (Arpa de Boca)", categoria: "Aborígenes", origen_cultural: "Mapuche / Sur de Chile", nota_raiz: "D3", timbre: "jawharp", envolvente_adsr: { attack: 0.01, decay: 0.25, sustain: 0.6, release: 0.3 }, descripcion_corta: "Idiófono metálico de armónicos vibrantes, ideal para ritmos hipnóticos y funk psicodélico." },
    { id: 2, nombre: "Kultrún", categoria: "Aborígenes", origen_cultural: "Mapuche / Chile-Argentina", nota_raiz: "G2", timbre: "drum_deep", envolvente_adsr: { attack: 0.005, decay: 0.35, sustain: 0.1, release: 0.4 }, descripcion_corta: "Tambor ceremonial de madera y cuero con resonancia profunda y terrosa." },
    { id: 3, nombre: "Trutruka", categoria: "Aborígenes", origen_cultural: "Mapuche / Sur de Chile", nota_raiz: "C3", timbre: "horn_drone", envolvente_adsr: { attack: 0.08, decay: 0.2, sustain: 0.85, release: 0.5 }, descripcion_corta: "Aerófono largo de caña con sonido potente, grave y expresivo." },
    { id: 4, nombre: "Metawe (Cántaro Ceremonial)", categoria: "Aborígenes", origen_cultural: "Mapuche / Sur de Chile", nota_raiz: "G2", timbre: "udu_pot", envolvente_adsr: { attack: 0.008, decay: 0.38, sustain: 0.12, release: 0.3 }, descripcion_corta: "Cántaro de greda ancestral usado como percusión acuática y resonancia terrosa." },
    { id: 5, nombre: "Pifilka", categoria: "Aborígenes", origen_cultural: "Mapuche / Chile-Argentina", nota_raiz: "E5", timbre: "flute_breath", envolvente_adsr: { attack: 0.02, decay: 0.1, sustain: 0.85, release: 0.15 }, descripcion_corta: "Silbato ceremonial de madera tallada con sonido agudo, penetrante y ritual." },
    { id: 6, nombre: "Quena", categoria: "Étnicos", origen_cultural: "Andino (Perú, Bolivia, Chile)", nota_raiz: "G4", timbre: "flute_breath", envolvente_adsr: { attack: 0.04, decay: 0.15, sustain: 0.85, release: 0.25 }, descripcion_corta: "Flauta vertical de caña o hueso con timbre cálido, aireado y melancólico." },
    { id: 7, nombre: "Zampoña (Siku)", categoria: "Étnicos", origen_cultural: "Altiplano Andino", nota_raiz: "E4", timbre: "flute_breath", envolvente_adsr: { attack: 0.03, decay: 0.2, sustain: 0.8, release: 0.3 }, descripcion_corta: "Flauta de pan de doble hilera con ataque soplado característico." },
    { id: 8, nombre: "Charango", categoria: "Tradicionales", origen_cultural: "Andino", nota_raiz: "E4", timbre: "pluck_bright", envolvente_adsr: { attack: 0.005, decay: 0.4, sustain: 0.2, release: 0.35 }, descripcion_corta: "Instrumento de 10 cuerdas con timbre brillante y percusivo." },
    { id: 9, nombre: "Bombo Legüero", categoria: "Tradicionales", origen_cultural: "Folclore Argentino / Norte de Chile", nota_raiz: "E2", timbre: "drum_deep", envolvente_adsr: { attack: 0.004, decay: 0.42, sustain: 0.08, release: 0.35 }, descripcion_corta: "Tambor tradicional de tronco hueco y parche de cuero con grave profundo." },
    { id: 10, nombre: "Ocarina de Barro", categoria: "Étnicos", origen_cultural: "Mesoamérica / Andino", nota_raiz: "C5", timbre: "flute_warm", envolvente_adsr: { attack: 0.03, decay: 0.15, sustain: 0.85, release: 0.25 }, descripcion_corta: "Flauta globular ancestral de arcilla con timbre dulce y evocador." },
    { id: 11, nombre: "Cuatro Venezolano", categoria: "Tradicionales", origen_cultural: "Venezuela / Colombia", nota_raiz: "A3", timbre: "pluck_bright", envolvente_adsr: { attack: 0.004, decay: 0.35, sustain: 0.2, release: 0.3 }, descripcion_corta: "Guitarra pequeña de cuatro cuerdas con ataque rítmico brillante." },
    { id: 12, nombre: "Didgeridoo", categoria: "Aborígenes", origen_cultural: "Aborigen Australiano", nota_raiz: "C2", timbre: "horn_drone", envolvente_adsr: { attack: 0.06, decay: 0.3, sustain: 0.9, release: 0.6 }, descripcion_corta: "Trompeta natural de eucalipto con bordón grave continuo y ricos armónicos." },
    { id: 13, nombre: "Kalimba (Mbira)", categoria: "Étnicos", origen_cultural: "África Subsahariana", nota_raiz: "C4", timbre: "kalimba_bell", envolvente_adsr: { attack: 0.002, decay: 0.5, sustain: 0.15, release: 0.45 }, descripcion_corta: "Piano de pulgar con lengüetas metálicas de sonido dulce y cristalino." },
    { id: 14, nombre: "Djembe", categoria: "Étnicos", origen_cultural: "África Occidental", nota_raiz: "A2", timbre: "drum_slap", envolvente_adsr: { attack: 0.003, decay: 0.28, sustain: 0.05, release: 0.25 }, descripcion_corta: "Tambor de copa tallado en madera con graves profundos y galletas agudas." },
    { id: 15, nombre: "Balafón", categoria: "Étnicos", origen_cultural: "África Occidental (Malí)", nota_raiz: "C4", timbre: "kalimba_bell", envolvente_adsr: { attack: 0.004, decay: 0.45, sustain: 0.15, release: 0.35 }, descripcion_corta: "Xilófono tradicional africano con resonadores de calabaza." },
    { id: 16, nombre: "Udú (Udu Drum)", categoria: "Étnicos", origen_cultural: "Nigeria (Pueblo Igbo)", nota_raiz: "F2", timbre: "udu_pot", envolvente_adsr: { attack: 0.005, decay: 0.4, sustain: 0.1, release: 0.35 }, descripcion_corta: "Vasija de barro percutida con sonido líquido, grave y resonante." },
    { id: 17, nombre: "Kora", categoria: "Étnicos", origen_cultural: "África Occidental (Mandinga)", nota_raiz: "F3", timbre: "pluck_warm", envolvente_adsr: { attack: 0.006, decay: 0.5, sustain: 0.25, release: 0.45 }, descripcion_corta: "Arpa-laúd africana de 21 cuerdas con resonancia cristalina." },
    { id: 18, nombre: "Berimbau", categoria: "Étnicos", origen_cultural: "Afrobrasileño (Bahía)", nota_raiz: "G2", timbre: "jawharp", envolvente_adsr: { attack: 0.01, decay: 0.45, sustain: 0.35, release: 0.4 }, descripcion_corta: "Arco musical de una cuerda con timbre metálico hipnótico." },
    { id: 19, nombre: "Sitar", categoria: "Étnicos", origen_cultural: "India", nota_raiz: "D3", timbre: "sitar_buzz", envolvente_adsr: { attack: 0.015, decay: 0.6, sustain: 0.45, release: 0.7 }, descripcion_corta: "Laúd clásico indio con cuerdas simpáticas de cola armónica envolvente." },
    { id: 20, nombre: "Tabla (Baya y Dayan)", categoria: "Étnicos", origen_cultural: "India", nota_raiz: "C3", timbre: "drum_slap", envolvente_adsr: { attack: 0.004, decay: 0.3, sustain: 0.1, release: 0.25 }, descripcion_corta: "Par de tambores de mano capaces de producir tonos melódicos modulables." },
    { id: 21, nombre: "Koto", categoria: "Étnicos", origen_cultural: "Japón", nota_raiz: "D4", timbre: "pluck_warm", envolvente_adsr: { attack: 0.008, decay: 0.55, sustain: 0.25, release: 0.5 }, descripcion_corta: "Cítara tradicional japonesa de 13 cuerdas con timbre sedoso." },
    { id: 22, nombre: "Shakuhachi", categoria: "Étnicos", origen_cultural: "Japón", nota_raiz: "D4", timbre: "flute_breath", envolvente_adsr: { attack: 0.06, decay: 0.2, sustain: 0.85, release: 0.35 }, descripcion_corta: "Flauta vertical de bambú con gran expresividad de soplo." },
    { id: 23, nombre: "Erhu", categoria: "Étnicos", origen_cultural: "China", nota_raiz: "D4", timbre: "bowed_warm", envolvente_adsr: { attack: 0.08, decay: 0.2, sustain: 0.9, release: 0.4 }, descripcion_corta: "Violín tradicional chino de dos cuerdas con timbre cercano a la voz." },
    { id: 24, nombre: "Duduk", categoria: "Étnicos", origen_cultural: "Armenia / Cáucaso", nota_raiz: "A3", timbre: "flute_warm", envolvente_adsr: { attack: 0.09, decay: 0.2, sustain: 0.9, release: 0.45 }, descripcion_corta: "Instrumento de madera de albaricoque, cálido y vocal." },
    { id: 25, nombre: "Oud (Laúd Árabe)", categoria: "Tradicionales", origen_cultural: "Medio Oriente / Norte de África", nota_raiz: "D3", timbre: "pluck_warm", envolvente_adsr: { attack: 0.008, decay: 0.5, sustain: 0.3, release: 0.4 }, descripcion_corta: "Laúd sin trastes que permite microtonos y ornamentos expresivos." },
    { id: 26, nombre: "Hang Drum (Handpan)", categoria: "Étnicos", origen_cultural: "Suiza / Fusión Global", nota_raiz: "D3", timbre: "kalimba_bell", envolvente_adsr: { attack: 0.015, decay: 0.7, sustain: 0.4, release: 0.65 }, descripcion_corta: "Idiófono metálico melódico de armónicos etéreos." },
    { id: 27, nombre: "Gaita Gallega / Celta", categoria: "Tradicionales", origen_cultural: "Europa Atlántica", nota_raiz: "C4", timbre: "horn_drone", envolvente_adsr: { attack: 0.04, decay: 0.15, sustain: 0.95, release: 0.25 }, descripcion_corta: "Aerófono tradicional de fuelle con timbre potente." },
    { id: 28, nombre: "Bongó", categoria: "Tradicionales", origen_cultural: "Afrocubano / Caribe", nota_raiz: "C4", timbre: "drum_slap", envolvente_adsr: { attack: 0.002, decay: 0.2, sustain: 0.05, release: 0.18 }, descripcion_corta: "Par de tambores pequeños esenciales para síncopas y funk." },
    { id: 29, nombre: "Cajón Peruano", categoria: "Tradicionales", origen_cultural: "Afroperuano", nota_raiz: "F2", timbre: "drum_slap", envolvente_adsr: { attack: 0.002, decay: 0.22, sustain: 0.05, release: 0.2 }, descripcion_corta: "Instrumento de percusión de madera con graves secos." },
    { id: 30, nombre: "Contrabajo Pizzicato", categoria: "Tradicionales", origen_cultural: "Acústico / Jazz", nota_raiz: "E1", timbre: "bass_upright", envolvente_adsr: { attack: 0.01, decay: 0.45, sustain: 0.3, release: 0.35 }, descripcion_corta: "Base grave acústica con cuerpo orgánico." }
  ],
  estilos_musicales: [

    { id: 1, nombre: "Afro-Cuban Electro-Mambo & Bongó", bpm_base: 115, escala_cuantizacion: "Mixolidia", compas: "4/4", swing_porcentaje: 20, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Bongó", "Cuatro Venezolano", "Contrabajo Pizzicato", "Kalimba (Mbira)"] },
    { id: 2, nombre: "Afro-Dubstep & Kalimba Sub", bpm_base: 140, escala_cuantizacion: "Pentatónica Menor", compas: "4/4", swing_porcentaje: 10, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Kalimba (Mbira)", "Udú (Udu Drum)", "Djembe", "Contrabajo Pizzicato"] },
    { id: 3, nombre: "Afro-House & Djembe Club", bpm_base: 123, escala_cuantizacion: "Dórica", compas: "4/4", swing_porcentaje: 16, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Djembe", "Balafón", "Bongó", "Contrabajo Pizzicato"] },
    { id: 4, nombre: "Afro-Peruvian Electro-Landó (6/8)", bpm_base: 98, escala_cuantizacion: "Dórica", compas: "6/8", swing_porcentaje: 22, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Sala" }, plantilla_pistas: ["Cajón Peruano", "Charango", "Quena", "Contrabajo Pizzicato"] },
    { id: 5, nombre: "Afro-Psychedelic Groove", bpm_base: 112, escala_cuantizacion: "Pentatónica Mayor", compas: "4/4", swing_porcentaje: 20, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Sala" }, plantilla_pistas: ["Balafón", "Udú (Udu Drum)", "Kora"] },
    { id: 6, nombre: "Afro-Tech & Balafón Eléctrico", bpm_base: 125, escala_cuantizacion: "Pentatónica Mayor", compas: "4/4", swing_porcentaje: 14, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Balafón", "Djembe", "Kora", "Contrabajo Pizzicato"] },
    { id: 7, nombre: "Amazonian Rainforest Downtempo", bpm_base: 88, escala_cuantizacion: "Pentatónica Mayor", compas: "4/4", swing_porcentaje: 14, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Cañón" }, plantilla_pistas: ["Ocarina de Barro", "Udú (Udu Drum)", "Kalimba (Mbira)", "Quena"] },
    { id: 8, nombre: "Ambient Orgánico Tiny Desk", bpm_base: 80, escala_cuantizacion: "Dórica", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: false, delay: "1/4", reverb: "Sala" }, plantilla_pistas: ["Kalimba (Mbira)", "Koto", "Cajón Peruano"] },
    { id: 9, nombre: "Anatolian Psy-Rock & Oud Eléctrico", bpm_base: 114, escala_cuantizacion: "Maqam Hijaz", compas: "4/4", swing_porcentaje: 10, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Cueva" }, plantilla_pistas: ["Oud (Laúd Árabe)", "Duduk", "Tabla (Baya y Dayan)", "Contrabajo Pizzicato"] },
    { id: 10, nombre: "Andean Downtempo / Folktrónica", bpm_base: 96, escala_cuantizacion: "Pentatónica Menor", compas: "4/4", swing_porcentaje: 12, fx_sugeridos: { autowah: false, flanger: true, delay: "1/8d", reverb: "Cañón" }, plantilla_pistas: ["Quena", "Charango", "Bombo Legüero", "Contrabajo Pizzicato"] },
    { id: 11, nombre: "Asian Chillhop & Shakuhachi", bpm_base: 88, escala_cuantizacion: "Pelog", compas: "4/4", swing_porcentaje: 22, fx_sugeridos: { autowah: false, flanger: false, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Shakuhachi", "Koto", "Erhu", "Cajón Peruano"] },
    { id: 12, nombre: "Atacama Desert Dub & Zampoña", bpm_base: 86, escala_cuantizacion: "Pentatónica Menor", compas: "4/4", swing_porcentaje: 20, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Cañón" }, plantilla_pistas: ["Zampoña (Siku)", "Bombo Legüero", "Ocarina de Barro", "Contrabajo Pizzicato"] },
    { id: 13, nombre: "Aymara Synth-Folk (Altiplano 432Hz)", bpm_base: 108, escala_cuantizacion: "Pentatónica Menor", compas: "4/4", swing_porcentaje: 6, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Quena", "Zampoña (Siku)", "Charango", "Bombo Legüero"] },
    { id: 14, nombre: "Balkan Electro-Swing & Gaita", bpm_base: 128, escala_cuantizacion: "Maqam Hijaz", compas: "4/4", swing_porcentaje: 24, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Gaita Gallega / Celta", "Duduk", "Bombo Legüero", "Contrabajo Pizzicato"] },
    { id: 15, nombre: "Capoeira Electro-Breakbeat", bpm_base: 116, escala_cuantizacion: "Mixolidia", compas: "4/4", swing_porcentaje: 16, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8", reverb: "Cueva" }, plantilla_pistas: ["Berimbau", "Djembe", "Bongó", "Contrabajo Pizzicato"] },
    { id: 16, nombre: "Celta / Folk Psicodélico", bpm_base: 120, escala_cuantizacion: "Mixolidia", compas: "6/8", swing_porcentaje: 15, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8", reverb: "Cueva" }, plantilla_pistas: ["Gaita Gallega / Celta", "Hang Drum (Handpan)", "Bongó"] },
    { id: 17, nombre: "Celtic Psy-Trance & Gaita", bpm_base: 136, escala_cuantizacion: "Mixolidia", compas: "6/8", swing_porcentaje: 4, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Gaita Gallega / Celta", "Trompe (Arpa de Boca)", "Bombo Legüero", "Contrabajo Pizzicato"] },
    { id: 18, nombre: "Chakana Ceremonial Fusion (All-Star)", bpm_base: 100, escala_cuantizacion: "Pentatónica Menor", compas: "4/4", swing_porcentaje: 10, fx_sugeridos: { autowah: false, flanger: true, delay: "1/8d", reverb: "Cañón" }, plantilla_pistas: ["Quena", "Kultrún", "Hang Drum (Handpan)", "Contrabajo Pizzicato"] },
    { id: 19, nombre: "Cumbia Digital Psicodélica", bpm_base: 94, escala_cuantizacion: "Dórica", compas: "4/4", swing_porcentaje: 16, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Sala" }, plantilla_pistas: ["Zampoña (Siku)", "Bongó", "Cuatro Venezolano", "Contrabajo Pizzicato"] },
    { id: 20, nombre: "Desert Techno / Maqam Electrónico", bpm_base: 124, escala_cuantizacion: "Maqam Hijaz", compas: "4/4", swing_porcentaje: 6, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Oud (Laúd Árabe)", "Duduk", "Tabla (Baya y Dayan)", "Contrabajo Pizzicato"] },
    { id: 21, nombre: "Diaguita Clay & Synth Ritual", bpm_base: 90, escala_cuantizacion: "Pentatónica Menor", compas: "6/8", swing_porcentaje: 10, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Cueva" }, plantilla_pistas: ["Metawe (Cántaro Ceremonial)", "Ocarina de Barro", "Pifilka", "Kultrún"] },
    { id: 22, nombre: "Dub / Reggae Étnico", bpm_base: 84, escala_cuantizacion: "Dórica", compas: "4/4", swing_porcentaje: 18, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Udú (Udu Drum)", "Kalimba (Mbira)", "Contrabajo Pizzicato"] },
    { id: 23, nombre: "Electro-Chicha Amazónica", bpm_base: 102, escala_cuantizacion: "Pentatónica Mayor", compas: "4/4", swing_porcentaje: 18, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Sala" }, plantilla_pistas: ["Charango", "Bongó", "Cuatro Venezolano", "Contrabajo Pizzicato"] },
    { id: 24, nombre: "Electro-Cueca & Folk Urbano (6/8)", bpm_base: 118, escala_cuantizacion: "Mixolidia", compas: "6/8", swing_porcentaje: 14, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Cuatro Venezolano", "Charango", "Cajón Peruano", "Contrabajo Pizzicato"] },
    { id: 25, nombre: "Electro-Wallmapu (Trutruka Bass)", bpm_base: 110, escala_cuantizacion: "Pentatónica Menor", compas: "6/8", swing_porcentaje: 8, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Cañón" }, plantilla_pistas: ["Trutruka", "Trompe (Arpa de Boca)", "Kultrún", "Metawe (Cántaro Ceremonial)"] },
    { id: 26, nombre: "Elqui Cosmic Ambient (432 Hz)", bpm_base: 72, escala_cuantizacion: "Dórica", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Ocarina de Barro", "Hang Drum (Handpan)", "Quena", "Contrabajo Pizzicato"] },
    { id: 27, nombre: "Folclore Progresivo Suramericano", bpm_base: 98, escala_cuantizacion: "Pentatónica Menor", compas: "3/4", swing_porcentaje: 8, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Bombo Legüero", "Charango", "Quena", "Ocarina de Barro"] },
    { id: 28, nombre: "Free Jazz Tribal", bpm_base: 148, escala_cuantizacion: "Cromática", compas: "4/4", swing_porcentaje: 15, fx_sugeridos: { autowah: false, flanger: false, delay: "off", reverb: "Cueva" }, plantilla_pistas: ["Bongó", "Contrabajo Pizzicato", "Didgeridoo"] },
    { id: 29, nombre: "Funk Psicodélico Étnico", bpm_base: 105, escala_cuantizacion: "Mixolidia", compas: "4/4", swing_porcentaje: 25, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Sala" }, plantilla_pistas: ["Trompe (Arpa de Boca)", "Bongó", "Contrabajo Pizzicato"] },
    { id: 30, nombre: "Fusión Andina Electrónica", bpm_base: 118, escala_cuantizacion: "Pentatónica Menor", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Quena", "Charango", "Kultrún"] },
    { id: 31, nombre: "Fusión Mapuche-Ambient (Wallmapu)", bpm_base: 76, escala_cuantizacion: "Pentatónica Menor", compas: "6/8", swing_porcentaje: 5, fx_sugeridos: { autowah: false, flanger: false, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Metawe (Cántaro Ceremonial)", "Pifilka", "Trompe (Arpa de Boca)", "Kultrún"] },
    { id: 32, nombre: "Gamelán Glitch & Balafón", bpm_base: 130, escala_cuantizacion: "Pelog", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: true, delay: "1/8", reverb: "Templo" }, plantilla_pistas: ["Balafón", "Kalimba (Mbira)", "Koto", "Udú (Udu Drum)"] },
    { id: 33, nombre: "Jazz Oriental / Maqam Fusión", bpm_base: 126, escala_cuantizacion: "Maqam Hijaz", compas: "7/8", swing_porcentaje: 12, fx_sugeridos: { autowah: false, flanger: false, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Oud (Laúd Árabe)", "Duduk", "Tabla (Baya y Dayan)"] },
    { id: 34, nombre: "Kora & Deep Lo-Fi Beats", bpm_base: 82, escala_cuantizacion: "Pentatónica Mayor", compas: "4/4", swing_porcentaje: 28, fx_sugeridos: { autowah: false, flanger: false, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Kora", "Balafón", "Cajón Peruano", "Contrabajo Pizzicato"] },
    { id: 35, nombre: "Nordic Shamanic Drone & Gaita", bpm_base: 78, escala_cuantizacion: "Frigia", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cueva" }, plantilla_pistas: ["Gaita Gallega / Celta", "Didgeridoo", "Bombo Legüero", "Trompe (Arpa de Boca)"] },
    { id: 36, nombre: "Organic House & Handpan", bpm_base: 120, escala_cuantizacion: "Dórica", compas: "4/4", swing_porcentaje: 10, fx_sugeridos: { autowah: false, flanger: false, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Hang Drum (Handpan)", "Udú (Udu Drum)", "Kalimba (Mbira)", "Contrabajo Pizzicato"] },
    { id: 37, nombre: "Paiguano Starlight Ambient (432 Hz)", bpm_base: 68, escala_cuantizacion: "Dórica", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Hang Drum (Handpan)", "Ocarina de Barro", "Quena", "Kora"] },
    { id: 38, nombre: "Patagonia Glacial IDM", bpm_base: 90, escala_cuantizacion: "Pentatónica Menor", compas: "6/8", swing_porcentaje: 8, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Pifilka", "Kultrún", "Trutruka", "Hang Drum (Handpan)"] },
    { id: 39, nombre: "Psy-Trance Tribal & Didgeridoo", bpm_base: 138, escala_cuantizacion: "Frigia", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8", reverb: "Cueva" }, plantilla_pistas: ["Didgeridoo", "Trompe (Arpa de Boca)", "Tabla (Baya y Dayan)", "Contrabajo Pizzicato"] },
    { id: 40, nombre: "Psybient & Sitar Cósmico", bpm_base: 86, escala_cuantizacion: "Raga Bhairav", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Templo" }, plantilla_pistas: ["Sitar", "Tabla (Baya y Dayan)", "Hang Drum (Handpan)"] },
    { id: 41, nombre: "Raga Deep House & Tabla", bpm_base: 122, escala_cuantizacion: "Raga Bhairav", compas: "4/4", swing_porcentaje: 12, fx_sugeridos: { autowah: false, flanger: true, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Sitar", "Tabla (Baya y Dayan)", "Hang Drum (Handpan)", "Contrabajo Pizzicato"] },
    { id: 42, nombre: "Rapa Nui / Polinesia Ocean Ambient", bpm_base: 74, escala_cuantizacion: "Pentatónica Mayor", compas: "4/4", swing_porcentaje: 0, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Cañón" }, plantilla_pistas: ["Hang Drum (Handpan)", "Ocarina de Barro", "Udú (Udu Drum)", "Kora"] },
    { id: 43, nombre: "Shamanic Bass & Metawe Acuático", bpm_base: 95, escala_cuantizacion: "Frigia", compas: "4/4", swing_porcentaje: 15, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Cueva" }, plantilla_pistas: ["Metawe (Cántaro Ceremonial)", "Kultrún", "Didgeridoo", "Pifilka"] },
    { id: 44, nombre: "Silk Road Psy-Chill (Erhu & Oud)", bpm_base: 85, escala_cuantizacion: "Pelog", compas: "4/4", swing_porcentaje: 6, fx_sugeridos: { autowah: false, flanger: true, delay: "1/4", reverb: "Templo" }, plantilla_pistas: ["Erhu", "Oud (Laúd Árabe)", "Koto", "Udú (Udu Drum)"] },
    { id: 45, nombre: "Sitar Trap / Global Bass", bpm_base: 132, escala_cuantizacion: "Raga Bhairav", compas: "4/4", swing_porcentaje: 12, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Sitar", "Tabla (Baya y Dayan)", "Bongó", "Contrabajo Pizzicato"] },
    { id: 46, nombre: "Sufi Trance Techno & Duduk", bpm_base: 127, escala_cuantizacion: "Maqam Hijaz", compas: "4/4", swing_porcentaje: 5, fx_sugeridos: { autowah: false, flanger: true, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Duduk", "Oud (Laúd Árabe)", "Tabla (Baya y Dayan)", "Contrabajo Pizzicato"] },
    { id: 47, nombre: "Tokyo Shamisen & Koto Breaks", bpm_base: 134, escala_cuantizacion: "Pelog", compas: "4/4", swing_porcentaje: 12, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8", reverb: "Sala" }, plantilla_pistas: ["Koto", "Shakuhachi", "Erhu", "Bongó"] },
    { id: 48, nombre: "Trance Aborigen / Ritual", bpm_base: 92, escala_cuantizacion: "Frigia", compas: "6/8", swing_porcentaje: 10, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8", reverb: "Templo" }, plantilla_pistas: ["Didgeridoo", "Kultrún", "Trutruka"] },
    { id: 49, nombre: "Tribal Drum & Bass (Tabla & Didgeridoo)", bpm_base: 172, escala_cuantizacion: "Frigia", compas: "4/4", swing_porcentaje: 5, fx_sugeridos: { autowah: true, flanger: false, delay: "1/8", reverb: "Cueva" }, plantilla_pistas: ["Didgeridoo", "Tabla (Baya y Dayan)", "Trompe (Arpa de Boca)", "Contrabajo Pizzicato"] },
    { id: 50, nombre: "Varanasi Psy-Dub & Sitar", bpm_base: 84, escala_cuantizacion: "Raga Bhairav", compas: "4/4", swing_porcentaje: 16, fx_sugeridos: { autowah: true, flanger: true, delay: "1/8d", reverb: "Templo" }, plantilla_pistas: ["Sitar", "Tabla (Baya y Dayan)", "Udú (Udu Drum)", "Contrabajo Pizzicato"] }

]
};
// 3. ESCALAS ÉTNICAS Y MICROTONALES (Desviaciones en Cents respecto a 12-TET)
const toScaleSet = str => new Set(str.split(",").map(Number));

const SCALES_MAP = {
  "Cromática": { intervals: toScaleSet("0,1,2,3,4,5,6,7,8,9,10,11"), cents: {} },
  "Pentatónica Menor": { intervals: toScaleSet("0,3,5,7,10"), cents: {} },
  "Pentatónica Mayor": { intervals: toScaleSet("0,2,4,7,9"), cents: {} },
  "Mixolidia": { intervals: toScaleSet("0,2,4,5,7,9,10"), cents: {} },
  "Dórica": { intervals: toScaleSet("0,2,3,5,7,9,10"), cents: {} },
  "Frigia": { intervals: toScaleSet("0,1,3,5,7,8,10"), cents: {} },
  "Maqam Hijaz": { intervals: toScaleSet("0,1,4,5,7,8,10"), cents: { 1: -15, 4: 10, 8: -10 } },
  "Raga Bhairav": { intervals: toScaleSet("0,1,4,5,7,8,11"), cents: { 1: -20, 8: -15 } },
  "Pelog": { intervals: toScaleSet("0,1,3,7,8"), cents: { 1: 25, 3: -18, 8: 15 } }
};


// 4. ESTADO GLOBAL DEL ESTUDIO DAW
let state = {
  lang: "es",
  catalog: JSON.parse(JSON.stringify(DEFAULT_SEED_DATA)),
  bpm: 105,
  gridSnap: 0.25,
  swing: 0,
  scale: "Cromática",
  baseTuning: 440,
  baseOctave: 3,
  isPlaying: false,
  isRecordingMidi: false,
  isLooping: false,
  isMetronomeOn: false,
  currentStep: 0,
  totalSteps: 64, // 4 compases de 16 semicorcheas
  timeSignature: "4/4",
  tracks: [],
  activeTrackId: null,
   showGhostNotes: true,
  micClips: [],
  importedAudioTracks: []
};

// 5. MOTOR DE AUDIO WEB AUDIO API + BUS MASTER + FX RACK (TODOS INICIAN EN 0)
let audioCtx = null;
let masterGain = null;
let masterLimiter = null;
let masterAnalyser = null;
let convolverNode = null;
let reverbGain = null;
let delayNode = null;
let delayFeedback = null;
let delayGain = null;
let autoWahFilter = null;
let flangerDelay = null;
let flangerLfo = null;
let flangerGain = null;
let masterEchoDelay = null;
let masterEchoFeedback = null;
let masterEchoTone = null;
let masterEchoGain = null;
let masterTapeShaper = null;
let masterShimmerConv = null;
let masterShimmerFilter = null;
let masterShimmerGain = null;
let schedulerTimer = null;

function makeTapeSaturationCurve(amount = 0) {
  const nSamples = 44100;
  const curve = new Float32Array(nSamples);
  if (amount <= 0) {
    for (let i = 0; i < nSamples; i++) curve[i] = (i * 2) / nSamples - 1;
    return curve;
  }
  const k = amount * 2.5;
  const deg = Math.PI / 180;
  for (let i = 0; i < nSamples; i++) {
    const x = (i * 2) / nSamples - 1;
    curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
  }
  return curve;
}

function buildShimmerImpulse(ctx, durationSec = 3.8) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * durationSec);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const t = i / rate;
      const env = Math.pow(1 - i / length, 1.5) * Math.min(1, t * 4);
      // Modulación armónica brillante que genera brillo de octava superior
      const shimmerHarm = 0.65 + 0.35 * Math.sin(2 * Math.PI * (ch === 0 ? 523.25 : 659.25) * t);
      data[i] = (Math.random() * 2 - 1) * env * shimmerHarm;
    }
  }
  return impulse;
}

function isMobileLiteMode() {
  return window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function initAudioEngine() {
  if (audioCtx) {
    if (audioCtx.state === "suspended") audioCtx.resume();
    return;
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  audioCtx = new AudioContextClass();

  // MODO ULTRALIGERO PARA TELÉFONOS: Sin nodos de efectos ni analizador para máxima fluidez
  if (isMobileLiteMode()) {
    autoWahFilter = audioCtx.createGain();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.92;
    autoWahFilter.connect(masterGain);
    masterGain.connect(audioCtx.destination);
    return;
  }

  // MODO ESTUDIO COMPLETO PARA COMPUTADOR (CON TODOS LOS EFECTOS Y LIMITADOR)
  autoWahFilter = audioCtx.createBiquadFilter();
  autoWahFilter.type = "allpass";
  autoWahFilter.frequency.value = 1000;

  masterTapeShaper = audioCtx.createWaveShaper();
  masterTapeShaper.curve = makeTapeSaturationCurve(0);
  masterTapeShaper.oversample = "2x";

  flangerDelay = audioCtx.createDelay(0.05);
  flangerDelay.delayTime.value = 0.005;
  flangerGain = audioCtx.createGain();
  flangerGain.gain.value = 0;

  flangerLfo = audioCtx.createOscillator();
  flangerLfo.type = "sine";
  flangerLfo.frequency.value = 0.35;
  const lfoDepth = audioCtx.createGain();
  lfoDepth.gain.value = 0.003;
  flangerLfo.connect(lfoDepth);
  lfoDepth.connect(flangerDelay.delayTime);
  flangerLfo.start();

  convolverNode = audioCtx.createConvolver();
  convolverNode.buffer = createImpulseResponse(1.6, 2.5);
  reverbGain = audioCtx.createGain();
  reverbGain.gain.value = 0;

  masterShimmerConv = audioCtx.createConvolver();
  masterShimmerConv.buffer = buildShimmerImpulse(audioCtx, 3.8);
  masterShimmerFilter = audioCtx.createBiquadFilter();
  masterShimmerFilter.type = "highpass";
  masterShimmerFilter.frequency.value = 650;
  masterShimmerGain = audioCtx.createGain();
  masterShimmerGain.gain.value = 0;

  delayNode = audioCtx.createDelay(2.0);
  delayNode.delayTime.value = (60 / state.bpm) * 0.75;
  delayFeedback = audioCtx.createGain();
  delayFeedback.gain.value = 0.35;
  delayGain = audioCtx.createGain();
  delayGain.gain.value = 0;

  delayNode.connect(delayFeedback);
  delayFeedback.connect(delayNode);

  masterEchoDelay = audioCtx.createDelay(2.5);
  masterEchoDelay.delayTime.value = (60 / state.bpm) * 1.0;
  masterEchoFeedback = audioCtx.createGain();
  masterEchoFeedback.gain.value = 0.45;
  masterEchoTone = audioCtx.createBiquadFilter();
  masterEchoTone.type = "lowpass";
  masterEchoTone.frequency.value = 2400;
  masterEchoGain = audioCtx.createGain();
  masterEchoGain.gain.value = 0;

  masterEchoDelay.connect(masterEchoTone);
  masterEchoTone.connect(masterEchoFeedback);
  masterEchoFeedback.connect(masterEchoDelay);

  masterLimiter = audioCtx.createDynamicsCompressor();
  masterLimiter.threshold.value = -0.3;
  masterLimiter.knee.value = 0.0;
  masterLimiter.ratio.value = 20.0;
  masterLimiter.attack.value = 0.001;
  masterLimiter.release.value = 0.08;

  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.9;

  masterAnalyser = audioCtx.createAnalyser();
  masterAnalyser.fftSize = 256;

  autoWahFilter.connect(masterTapeShaper);
  masterTapeShaper.connect(flangerDelay);
  flangerDelay.connect(flangerGain);
  masterTapeShaper.connect(masterLimiter);
  flangerGain.connect(masterLimiter);
  masterTapeShaper.connect(convolverNode);
  convolverNode.connect(reverbGain);
  reverbGain.connect(masterLimiter);
  masterTapeShaper.connect(masterShimmerFilter);
  masterShimmerFilter.connect(masterShimmerConv);
  masterShimmerConv.connect(masterShimmerGain);
  masterShimmerGain.connect(masterLimiter);
  masterTapeShaper.connect(delayNode);
  delayNode.connect(delayGain);
  delayGain.connect(masterLimiter);
  masterTapeShaper.connect(masterEchoDelay);
  masterEchoTone.connect(masterEchoGain);
  masterEchoGain.connect(masterLimiter);

  masterLimiter.connect(masterGain);
  masterGain.connect(masterAnalyser);
  masterAnalyser.connect(audioCtx.destination);

  updateMasterFX();
  startVuMeterLoop();
}

const impulseCacheMap = new Map();

function createImpulseResponse(durationSec, decayRate) {
  const key = `${audioCtx.sampleRate}_${durationSec}_${decayRate}`;
  if (impulseCacheMap.has(key)) return impulseCacheMap.get(key);

  const rate = audioCtx.sampleRate;
  const length = Math.floor(rate * durationSec);
  const impulse = audioCtx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decayRate);
    }
  }
  if (impulseCacheMap.size >= 8) {
    const firstKey = impulseCacheMap.keys().next().value;
    impulseCacheMap.delete(firstKey);
  }
  impulseCacheMap.set(key, impulse);
  return impulse;
}

function updateMasterFX() {
  if (!audioCtx || isMobileLiteMode()) return;

  // 1. Reverb
  const revMix = Number(document.getElementById("fx-reverb-mix")?.value || 0);
  const revSpace = document.getElementById("fx-reverb-space")?.value || "Sala";
  const revLabel = document.getElementById("fx-reverb-val");
  if (revLabel) revLabel.textContent = `${revMix}%`;
  reverbGain.gain.setTargetAtTime(revMix / 100, audioCtx.currentTime, 0.02);

  const spaceParams = {
    "Sala": [1.2, 3.0],
    "EstudioMadera": [0.9, 3.6],
    "Ruka": [1.1, 3.4],
    "Templo": [3.2, 1.8],
    "TemploAndino": [3.6, 1.7],
    "Cueva": [2.6, 2.0],
    "CamaraMegalitica": [2.9, 1.9],
    "BosqueNativo": [1.8, 2.8],
    "ValleElqui": [3.4, 2.1],
    "Canon": [4.2, 1.4],
    "Cañón": [4.2, 1.4],
    "DesiertoAtacama": [2.2, 2.6],
    "Catedral": [4.8, 1.3]
  };
  const [dur, dec] = spaceParams[revSpace] || [1.5, 2.5];
    convolverNode.buffer = createImpulseResponse(dur, dec);

  // 2. Delay
  const delDiv = document.getElementById("fx-delay-div")?.value || "off";
  const delMix = Number(document.getElementById("fx-delay-mix")?.value || 0);
  const delLabel = document.getElementById("fx-delay-val");
  if (delLabel) delLabel.textContent = `${delMix}%`;
  const beatSec = 60 / state.bpm;
  if (delDiv === "off" || delMix === 0) {
    delayGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.02);
  } else {
    const mult = delDiv === "1/4" ? 1 : delDiv === "1/8" ? 0.5 : 0.75;
    delayNode.delayTime.setTargetAtTime(beatSec * mult, audioCtx.currentTime, 0.02);
    delayGain.gain.setTargetAtTime(delMix / 100, audioCtx.currentTime, 0.02);
  }

  // 3. Auto-Wah
  const wahQ = Number(document.getElementById("fx-autowah-q")?.value || 0);
  const wahLabel = document.getElementById("fx-autowah-val");
  if (wahLabel) wahLabel.textContent = `${Math.round((wahQ / 15) * 100)}%`;
  autoWahFilter.type = wahQ > 0 ? "bandpass" : "allpass";
  autoWahFilter.Q.value = Math.max(1, wahQ);

  // 4. Flanger
  const flangerDepth = Number(document.getElementById("fx-flanger-depth")?.value || 0);
  const flangerLabel = document.getElementById("fx-flanger-val");
  if (flangerLabel) flangerLabel.textContent = `${flangerDepth}%`;
  flangerGain.gain.setTargetAtTime(flangerDepth > 0 ? (flangerDepth / 100) * 0.7 : 0, audioCtx.currentTime, 0.02);

  // 5. Eco Espacial Master
  const echoMix = Number(document.getElementById("fx-echo-mix")?.value || 0);
  const echoLabel = document.getElementById("fx-echo-val");
  if (echoLabel) echoLabel.textContent = `${echoMix}%`;
  if (masterEchoDelay && masterEchoGain) {
    masterEchoDelay.delayTime.setTargetAtTime(beatSec * 1.0, audioCtx.currentTime, 0.02);
    masterEchoGain.gain.setTargetAtTime(echoMix / 100, audioCtx.currentTime, 0.02);
  }

  // 6. Tape Warmth Master
  const tapeDrive = Number(document.getElementById("fx-tape-drive")?.value || 0);
  const tapeLabel = document.getElementById("fx-tape-val");
  if (tapeLabel) tapeLabel.textContent = `${tapeDrive}%`;
  if (masterTapeShaper) {
    masterTapeShaper.curve = makeTapeSaturationCurve(tapeDrive / 10);
  }

  // 7. Shimmer Reverb Master
  const shimmerMix = Number(document.getElementById("fx-shimmer-mix")?.value || 0);
  const shimmerLabel = document.getElementById("fx-shimmer-val");
  if (shimmerLabel) shimmerLabel.textContent = `${shimmerMix}%`;
  if (masterShimmerGain) {
    masterShimmerGain.gain.setTargetAtTime((shimmerMix / 100) * 0.85, audioCtx.currentTime, 0.02);
  }

  // 8. Master Volume
  const masterVol = Number(document.getElementById("master-volume")?.value || 90);
  const masterLabel = document.getElementById("master-vol-val");
  if (masterLabel) masterLabel.textContent = `${masterVol}%`;
  masterGain.gain.setTargetAtTime(masterVol / 100, audioCtx.currentTime, 0.02);
}

function startVuMeterLoop() {
  const dataArray = new Uint8Array(masterAnalyser.frequencyBinCount);
  const canvas = document.getElementById("master-spectrum-canvas");
  const ctx2d = canvas ? canvas.getContext("2d") : null;
  let lastDraw = 0;

  function tick(now) {
    const studioVisible = document.getElementById("view-studio")?.classList.contains("active");
    if (masterAnalyser && ctx2d && canvas && studioVisible && (now - lastDraw >= 33)) {
      lastDraw = now;
      masterAnalyser.getByteFrequencyData(dataArray);
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.fillStyle = "#0d0b0a";
      ctx2d.fillRect(0, 0, w, h);

      const bars = 32;
      const step = Math.floor((dataArray.length * 0.75) / bars);
      const barW = (w / bars) - 2;

      for (let i = 0; i < bars; i++) {
        let sum = 0;
        for (let j = 0; j < step; j++) sum += dataArray[i * step + j];
        const avg = sum / step;
        const barH = Math.max(2, (avg / 255) * (h - 6));

        if (avg > 210) ctx2d.fillStyle = "#d94e4e";
        else if (i < 8) ctx2d.fillStyle = "#589a70";
        else ctx2d.fillStyle = "#e88d38";

        ctx2d.fillRect(i * (barW + 2) + 1, h - barH - 2, barW, barH);
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}



// 6. CONVERSIÓN MIDI A FRECUENCIA CON MICROTONALIDAD Y AFINACIÓN LA4
function midiToFreq(midiNote) {
  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Cromática"];
  const semitoneInOctave = midiNote % 12;
  const microCents = scaleObj.cents[semitoneInOctave] || 0;
  const totalSemitones = (midiNote - 69) + (microCents / 100);
  return state.baseTuning * Math.pow(2, totalSemitones / 12);
}

function noteNameToMidi(noteStr) {
  const map = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
  const match = String(noteStr).match(/^([A-G]#?b?)(\d)$/);
  if (!match) return 60;
  return (parseInt(match[2], 10) + 1) * 12 + (map[match[1]] ?? 0);
}

function quantizeMidiToActiveScale(midiNote, customScaleName = "GLOBAL") {
  const targetScale = (customScaleName && customScaleName !== "GLOBAL") ? customScaleName : state.scale;
  const scaleObj = SCALES_MAP[targetScale] || SCALES_MAP["Cromática"];
  const intervals = Array.from(scaleObj.intervals);
  if (intervals.length === 0 || intervals.length === 12) return midiNote;
  let best = midiNote, minDiff = 99;
  for (let c = midiNote - 4; c <= midiNote + 4; c++) {
    if (intervals.includes(((c % 12) + 12) % 12) && Math.abs(c - midiNote) < minDiff) {
      minDiff = Math.abs(c - midiNote);
      best = c;
    }
  }
  return best;
}

// 7. SÍNTESIS FÍSICA ORGÁNICA POR TIMBRE ÉTNICO + ADSR

  function createTrackFxChain(ctx, destNode, trackFx) {
      if (!trackFx || isMobileLiteMode()) return destNode;
      if (!trackFx) return destNode;

  const isDry =
    (trackFx.eqLow || 0) === 0 &&
    (trackFx.eqMid || 0) === 0 &&
    (trackFx.eqHigh || 0) === 0 &&
    (trackFx.tape || 0) === 0 &&
    !trackFx.autowah &&
    !trackFx.flanger &&
    (trackFx.echo || 0) === 0 &&
    (trackFx.delay || 0) === 0 &&
    (trackFx.reverb || 0) === 0;

  if (isDry) return destNode;

  const inputNode = ctx.createGain();
  let currentNode = inputNode;

  // 1. EQ Paramétrico de 3 Bandas (Graves 120Hz / Medios 1kHz / Agudos 5.5kHz)
  if ((trackFx.eqLow || 0) !== 0) {
    const low = ctx.createBiquadFilter();
    low.type = "lowshelf";
    low.frequency.value = 120;
    low.gain.value = trackFx.eqLow;
    currentNode.connect(low);
    currentNode = low;
  }
  if ((trackFx.eqMid || 0) !== 0) {
    const mid = ctx.createBiquadFilter();
    mid.type = "peaking";
    mid.frequency.value = 1000;
    mid.Q.value = 1.2;
    mid.gain.value = trackFx.eqMid;
    currentNode.connect(mid);
    currentNode = mid;
  }
  if ((trackFx.eqHigh || 0) !== 0) {
    const high = ctx.createBiquadFilter();
    high.type = "highshelf";
    high.frequency.value = 5500;
    high.gain.value = trackFx.eqHigh;
    currentNode.connect(high);
    currentNode = high;
  }

  // 2. Tape Warmth (Saturación de Cinta por Canal)
  if ((trackFx.tape || 0) > 0) {
    const shaper = ctx.createWaveShaper();
    shaper.curve = makeTapeSaturationCurve(trackFx.tape / 10);
    currentNode.connect(shaper);
    currentNode = shaper;
  }

  // 3. Auto-Wah y Flanger por Canal
  if (trackFx.autowah) {
    const wah = ctx.createBiquadFilter();
    wah.type = "bandpass";
    wah.Q.value = 5.5;
    wah.frequency.value = 950;
    currentNode.connect(wah);
    currentNode = wah;
  }
  if (trackFx.flanger) {
    const flDelay = ctx.createDelay(0.05);
    flDelay.delayTime.value = 0.006;
    const flGain = ctx.createGain();
    flGain.gain.value = 0.55;
    currentNode.connect(flDelay);
    flDelay.connect(flGain);
    flGain.connect(destNode);
  }

  currentNode.connect(destNode);

  // 4. Eco, Delay y Reverb individuales
  if (trackFx.echo > 0) {
    const echoDelay = ctx.createDelay(2.0);
    echoDelay.delayTime.value = (60 / state.bpm) * 0.75;
    const echoFb = ctx.createGain();
    echoFb.gain.value = 0.48;
    const echoTone = ctx.createBiquadFilter();
    echoTone.type = "lowpass";
    echoTone.frequency.value = 2600;
    const echoWet = ctx.createGain();
    echoWet.gain.value = trackFx.echo;
    currentNode.connect(echoDelay);
    echoDelay.connect(echoTone);
    echoTone.connect(echoFb);
    echoFb.connect(echoDelay);
    echoTone.connect(echoWet);
    echoWet.connect(destNode);
  }
  if (trackFx.delay > 0) {
    const del = ctx.createDelay(1.0);
    del.delayTime.value = (60 / state.bpm) * 0.5;
    const delFb = ctx.createGain();
    delFb.gain.value = 0.25;
    const delWet = ctx.createGain();
    delWet.gain.value = trackFx.delay;
    currentNode.connect(del);
    del.connect(delFb);
    delFb.connect(del);
    del.connect(delWet);
    delWet.connect(destNode);
  }
  if (trackFx.reverb > 0) {
    const conv = ctx.createConvolver();
    conv.buffer = buildOfflineImpulse(ctx, 1.8, 2.4);
    const revWet = ctx.createGain();
    revWet.gain.value = trackFx.reverb;
    currentNode.connect(conv);
    conv.connect(revWet);
    revWet.connect(destNode);
  }

  return inputNode;
}

const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const MAX_ACTIVE_VOICES = isMobileDevice ? 14 : 28;
let currentActiveVoices = 0;
const ksPluckBufferCache = new Map();

function triggerInstrumentVoice(ctx, destNode, instrument, midiNote, startTime, durationSec, volume = 0.8, pan = 0, autotuneOpts = 0) {
  const atAmount = typeof autotuneOpts === "object" ? (autotuneOpts?.autotune || 0) : Number(autotuneOpts || 0);
  const atSpeedSec = typeof autotuneOpts === "object" ? ((autotuneOpts?.autotuneSpeedMs || 45) / 1000) : (atAmount >= 80 ? 0.025 : 0.075);
  const atScale = typeof autotuneOpts === "object" ? (autotuneOpts?.autotuneScale || "GLOBAL") : "GLOBAL";
  const effectiveMidi = atAmount > 0 ? quantizeMidiToActiveScale(midiNote, atScale) : midiNote;
    if (ctx === audioCtx && currentActiveVoices >= MAX_ACTIVE_VOICES) return;
  if (ctx === audioCtx) {
    currentActiveVoices++;
    setTimeout(() => { currentActiveVoices = Math.max(0, currentActiveVoices - 1); }, Math.min(2500, (durationSec + 0.4) * 1000));
  }

  // SI EL INSTRUMENTO TIENE SAMPLES REALES CARGADOS, USAR MULTISAMPLER AFINADO
  if (Array.isArray(instrument.customSamples) && instrument.customSamples.length > 0 && instrument._decodedBuffers) {
    const validSamples = instrument.customSamples
      .map((s, idx) => ({ ...s, buffer: instrument._decodedBuffers[idx] }))
      .filter(s => s.buffer);

    if (validSamples.length > 0) {
      let closest = validSamples[0];
      let minDiff = Math.abs(effectiveMidi - closest.midi);
      for (const s of validSamples) {
        const diff = Math.abs(effectiveMidi - s.midi);
        if (diff < minDiff) {
          minDiff = diff;
          closest = s;
        }
      }

      const source = ctx.createBufferSource();
      source.buffer = closest.buffer;

      const targetFreq = midiToFreq(effectiveMidi);
      const ratio = targetFreq / closest.freq;
      if (atAmount > 0) {
const detuneOffset = atAmount >= 80 ? 0.965 : 0.985;
const retuneTime = atSpeedSec;
        source.playbackRate.setValueAtTime(ratio * detuneOffset, startTime);
        source.playbackRate.exponentialRampToValueAtTime(ratio, startTime + retuneTime);
      } else {
        source.playbackRate.setValueAtTime(ratio, startTime);
      }

      const adsr = instrument.envolvente_adsr || { attack: 0.01, decay: 0.3, sustain: 0.8, release: 0.35 };
      const envGain = ctx.createGain();
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) panner.pan.setValueAtTime(pan, startTime);

      const peakGain = Math.max(0.001, volume * 0.55);
      const releaseStart = startTime + Math.max(durationSec, 0.15);
      const endRelease = releaseStart + adsr.release;

      envGain.gain.setValueAtTime(0.0001, startTime);
      envGain.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(adsr.attack, 0.05));
      envGain.gain.setValueAtTime(peakGain, releaseStart);
      envGain.gain.exponentialRampToValueAtTime(0.0001, endRelease);

      source.connect(envGain);
      if (panner) {
        envGain.connect(panner);
        panner.connect(destNode);
      } else {
        envGain.connect(destNode);
      }

      source.start(startTime);
      source.stop(endRelease + 0.05);
      return;
    }
  }

  const freq = midiToFreq(effectiveMidi);
  const adsr = instrument.envolvente_adsr || { attack: 0.01, decay: 0.3, sustain: 0.5, release: 0.3 };
  const timbre = instrument.timbre || "pluck_warm";

  const envGain = ctx.createGain();
  const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  if (panner) panner.pan.setValueAtTime(pan, startTime);

  const timbreGainTrim = {
    jawharp: 0.30, sitar_buzz: 0.32, horn_drone: 0.34,
    drum_deep: 0.52, drum_slap: 0.50, udu_pot: 0.52,
    flute_breath: 0.46, flute_warm: 0.46, kalimba_bell: 0.48,
    pluck_bright: 0.44, pluck_warm: 0.45, bowed_warm: 0.44, bass_upright: 0.52
  };
  const peakGain = Math.max(0.001, volume * (timbreGainTrim[timbre] || 0.45));
  const sustainLevel = Math.max(0.001, peakGain * adsr.sustain);
  const endAttack = startTime + adsr.attack;
  const endDecay = endAttack + adsr.decay;
  const releaseStart = Math.max(endDecay, startTime + durationSec);
  const endRelease = releaseStart + adsr.release;

  envGain.gain.setValueAtTime(0.0001, startTime);
  envGain.gain.linearRampToValueAtTime(peakGain, endAttack);
  envGain.gain.exponentialRampToValueAtTime(sustainLevel, endDecay);
  envGain.gain.setValueAtTime(sustainLevel, releaseStart);
  envGain.gain.exponentialRampToValueAtTime(0.0001, endRelease);

  if (panner) {
    envGain.connect(panner);
    panner.connect(destNode);
  } else {
    envGain.connect(destNode);
  }

  const wahLevel = Number(document.getElementById("fx-autowah-q")?.value || 0);
  if (ctx === audioCtx && wahLevel > 0) {
    autoWahFilter.frequency.setValueAtTime(350, startTime);
    autoWahFilter.frequency.exponentialRampToValueAtTime(2400, startTime + 0.14);
    autoWahFilter.frequency.exponentialRampToValueAtTime(500, endRelease);
  }

  if (timbre === "drum_deep" || timbre === "drum_slap" || timbre === "udu_pot") {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const startPitch = timbre === "drum_deep" ? freq * 1.8 : timbre === "udu_pot" ? freq * 1.4 : freq * 2.4;
    osc.frequency.setValueAtTime(startPitch, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(38, freq * 0.65), startTime + 0.12);
    osc.connect(envGain);
    osc.start(startTime);
    osc.stop(endRelease + 0.05);
  } else if (timbre === "jawharp" || timbre === "sitar_buzz") {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    osc1.type = "sawtooth";
    osc2.type = "square";
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.006, startTime);
    filter.type = "bandpass";
    filter.Q.value = 7;
    filter.frequency.setValueAtTime(freq * 3, startTime);
    filter.frequency.exponentialRampToValueAtTime(freq * 8, startTime + 0.15);
    filter.frequency.exponentialRampToValueAtTime(freq * 2, endRelease);
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(envGain);
    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(endRelease + 0.05);
    osc2.stop(endRelease + 0.05);
  } else if (timbre === "flute_breath" || timbre === "flute_warm" || timbre === "horn_drone") {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    osc.type = timbre === "horn_drone" ? "sawtooth" : "triangle";
if (atAmount > 0) {
  const detuneOffset = atAmount >= 80 ? 0.96 : 0.982;
  const retuneTime = atSpeedSec;
  osc.frequency.setValueAtTime(freq * detuneOffset, startTime);
  osc.frequency.exponentialRampToValueAtTime(freq, startTime + retuneTime);
}

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(timbre === "horn_drone" ? freq * 4.5 : freq * 3.2, startTime);
    osc.connect(filter);
    filter.connect(envGain);
    osc.start(startTime);
    osc.stop(endRelease + 0.05);
  } else if (timbre === "pluck_warm" || timbre === "pluck_bright" || timbre === "bass_upright") {
    
        // SÍNTESIS FÍSICA KARPLUS-STRONG CON CACHÉ ULTRALIVIANA
    const sr = ctx.sampleRate;
    const cacheKey = `${sr}_${Math.round(freq * 10)}_${timbre}`;
    let ksBuffer = ksPluckBufferCache.get(cacheKey);

    if (!ksBuffer) {
      const totalLen = Math.floor(sr * 1.8);
      ksBuffer = ctx.createBuffer(1, totalLen, sr);
      const out = ksBuffer.getChannelData(0);
      const period = Math.max(2, Math.round(sr / freq));
      const ring = new Float32Array(period);

      for (let i = 0; i < period; i++) {
        ring[i] = (Math.random() * 2 - 1) * (timbre === "pluck_bright" ? 1.0 : 0.85);
      }

      const damping = timbre === "bass_upright" ? 0.996 : timbre === "pluck_bright" ? 0.993 : 0.994;
      const brightness = timbre === "pluck_bright" ? 0.55 : 0.42;
      let ptr = 0;

      for (let i = 0; i < totalLen; i++) {
        const nextPtr = (ptr + 1) % period;
        const filtered = damping * (brightness * ring[ptr] + (1 - brightness) * ring[nextPtr]);
        out[i] = ring[ptr];
        ring[ptr] = filtered;
        ptr = nextPtr;
      }

      if (ksPluckBufferCache.size > 60) {
        const firstKey = ksPluckBufferCache.keys().next().value;
        ksPluckBufferCache.delete(firstKey);
      }
      ksPluckBufferCache.set(cacheKey, ksBuffer);
    }

    const src = ctx.createBufferSource();
    src.buffer = ksBuffer;
    src.connect(envGain);
    src.start(startTime);
    src.stop(endRelease + 0.05);

  } else {
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overGain = ctx.createGain();
    osc.type = timbre === "kalimba_bell" ? "sine" : "triangle";
    overtone.type = "sine";
if (atAmount > 0) {
  const detuneOffset = atAmount >= 80 ? 0.96 : 0.982;
  const retuneTime = atSpeedSec;
  osc.frequency.setValueAtTime(freq * detuneOffset, startTime);
  osc.frequency.exponentialRampToValueAtTime(freq, startTime + retuneTime);
}

    overtone.frequency.setValueAtTime(freq * 2, startTime);
    overGain.gain.value = 0.25;
    osc.connect(envGain);
    overtone.connect(overGain);
    overGain.connect(envGain);
    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(endRelease + 0.05);
    overtone.stop(endRelease + 0.05);
  }

}

async function auditionInstrument(instId) {
  initAudioEngine();
  const inst = state.catalog.instrumentos.find(i => i.id === instId);
  if (!inst) return;
  await ensureInstrumentSamplesDecoded(inst);
  const midi = noteNameToMidi(inst.nota_raiz || "C4");
  triggerInstrumentVoice(audioCtx, autoWahFilter, inst, midi, audioCtx.currentTime, 0.55, 0.85, 0);
  showToast(`🔊 Audicionando: ${inst.nombre} (${inst.nota_raiz})`);
}

// 8. TRANSPORTE, METRÓNOMO Y SECUENCIADOR MULTIPISTA
function togglePlayPause() {
  initAudioEngine();
  if (state.isPlaying) {
    state.isPlaying = false;
    clearInterval(schedulerTimer);
    pauseImportedAudios();
    document.getElementById("btn-play-pause").textContent = "▶ Play";
    document.getElementById("btn-play-pause").classList.remove("active-play");
  } else {
    state.isPlaying = true;
    document.getElementById("btn-play-pause").textContent = "⏸ Pausa";
    document.getElementById("btn-play-pause").classList.add("active-play");
    syncAndPlayImportedAudios();
    startSequencerLoop();
  }
}

function stopTransport() {
  state.isPlaying = false;
  state.isRecordingMidi = false;
  state.currentStep = 0;
  clearInterval(schedulerTimer);
  stopAndResetImportedAudios();
  document.getElementById("btn-play-pause").textContent = "▶ Play";
  document.getElementById("btn-play-pause").classList.remove("active-play");
  document.getElementById("btn-record-midi").classList.remove("active-rec");
  updateTimecodeUI();
  updatePianoRollCursor();
}

function toggleLoop() {
  state.isLooping = !state.isLooping;
  const btn = document.getElementById("btn-loop");
  btn.textContent = `🔁 Loop: ${state.isLooping ? "ON" : "OFF"}`;
  btn.classList.toggle("active-loop", state.isLooping);
}

function toggleMetronome() {
  state.isMetronomeOn = !state.isMetronomeOn;
  const btn = document.getElementById("btn-metronome");
  btn.textContent = `⏱ Click: ${state.isMetronomeOn ? "ON" : "OFF"}`;
  btn.classList.toggle("active-loop", state.isMetronomeOn);
}

function toggleMidiRecord() {
  initAudioEngine();
  state.isRecordingMidi = !state.isRecordingMidi;
  document.getElementById("btn-record-midi").classList.toggle("active-rec", state.isRecordingMidi);
  if (state.isRecordingMidi && !state.isPlaying) {
    togglePlayPause();
  }
}

function triggerVisualBeatPulse(isAccent) {
  const bar = document.querySelector(".transport-bar");
  if (!bar) return;
  const cls = isAccent ? "beat-pulse-accent" : "beat-pulse-soft";
  bar.classList.add(cls);
  setTimeout(() => bar.classList.remove(cls), 110);
}

function playMetronomeClick(isAccent) {
  triggerVisualBeatPulse(isAccent);
  if (!audioCtx || !state.isMetronomeOn) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.frequency.value = isAccent ? 1200 : 800;
  gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.06);
}


function updateTotalStepsFromLongestTrack() {
  const stepSec = 60 / state.bpm / 4;
  let maxSec = 64 * stepSec; // Mínimo base de 4 compases

  state.importedAudioTracks.forEach(item => {
    if (item.audioEl && isFinite(item.audioEl.duration) && item.audioEl.duration > maxSec) {
      maxSec = item.audioEl.duration;
    }
  });

  state.micClips.forEach(clip => {
    if (clip.audioEl && isFinite(clip.audioEl.duration) && clip.audioEl.duration > maxSec) {
      maxSec = clip.audioEl.duration;
    }
  });

  state.tracks.forEach(tr => {
    if (Array.isArray(tr.notes) && tr.notes.length > 0) {
      const lastStep = Math.max(...tr.notes.map(n => (n.step || 0) + (n.len || 1)));
      if (lastStep * stepSec > maxSec) maxSec = lastStep * stepSec;
    }
  });

  state.totalSteps = Math.max(64, Math.ceil(maxSec / stepSec));
}

function startSequencerLoop() {
  updateTotalStepsFromLongestTrack();
  clearInterval(schedulerTimer);
  const stepDurationMs = (60 / state.bpm / 4) * 1000;

  schedulerTimer = setInterval(() => {
    if (!state.isPlaying) return;

    // Metrónomo en negras (pasos 0, 4, 8, 12...)
    if (state.currentStep % 4 === 0) {
      playMetronomeClick(state.currentStep % 16 === 0);
    }

    // Reproducir notas de pistas activas
    const anySolo = isAnyTrackSoloed();
    const stepSec = 60 / state.bpm / 4;

    state.tracks.forEach(track => {
      if (track.muted) return;
      if (anySolo && !track.solo) return;

      const tempoMult = track.tempoMult || 1;
      const effectiveStep = Math.floor(state.currentStep * tempoMult);
      if (Math.floor((state.currentStep - 1) * tempoMult) === effectiveStep && state.currentStep > 0) return;

      const trackCycle = track.loopSteps || state.totalSteps;
      const localStep = effectiveStep % trackCycle;
      const notesAtStep = track.notes.filter(n => n.step === localStep);
      const trackDest = createTrackFxChain(audioCtx, autoWahFilter, track.fx);
      const transpose = track.transpose || 0;
      const detuneRatio = Math.pow(2, (track.detuneCents || 0) / 1200);

      notesAtStep.forEach(n => {
        const inst = state.catalog.instrumentos.find(i => i.id === track.instrumentId) || state.catalog.instrumentos[0];
        const shiftedMidi = Math.max(24, Math.min(108, n.midi + transpose));
        const origTuning = state.baseTuning;
        state.baseTuning = origTuning * detuneRatio;
        triggerInstrumentVoice(audioCtx, trackDest, inst, shiftedMidi, audioCtx.currentTime, (stepSec / tempoMult) * (n.len || 1), track.volume * (n.vel || 1), track.pan, track.fx);
        state.baseTuning = origTuning;
      });

    });

    applyFxAutomationAtStep(state.currentStep);

    updateTimecodeUI();
    updatePianoRollCursor()

    state.currentStep++;
    if (state.currentStep >= state.totalSteps) {
      if (state.isLooping) {
        state.currentStep = 0;
      } else {
        stopTransport();
      }
    }
  }, stepDurationMs);
}

function updateTimecodeUI() {
  const stepSec = 60 / state.bpm / 4;
  const totalSec = state.currentStep * stepSec;
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = (totalSec % 60).toFixed(1).padStart(4, "0");
  const bar = Math.floor(state.currentStep / 16) + 1;
  const beat = Math.floor((state.currentStep % 16) / 4) + 1;
  const sixteenth = (state.currentStep % 4) + 1;
  document.getElementById("transport-timecode").textContent = `${mins}:${secs} | ${bar}.${beat}.${sixteenth}`;
}

// 9. PISTAS (TCP) Y PIANO ROLL CON KONVA.JS
function addNewTrack(instrumentId = null) {
  const inst = instrumentId
    
    ? state.catalog.instrumentos.find(i => i.id === instrumentId)
    : state.catalog.instrumentos[state.tracks.length % state.catalog.instrumentos.length];

  if (inst) ensureInstrumentSamplesDecoded(inst);

  const newTrack = {
    id: Date.now() + Math.floor(Math.random() * 999),
    name: inst ? inst.nombre : `Pista ${state.tracks.length + 1}`,
    instrumentId: inst ? inst.id : 1,
    volume: 0.80,
    pan: 0,
    muted: false,
    solo: false,
    notes: [],
    fxOpen: false,

        fx: {
      reverb: 0,
      delay: 0,
      echo: 0,
      autotune: 0,
      tape: 0,
      eqLow: 0,
      eqMid: 0,
      eqHigh: 0,
      autowah: false,
      flanger: false
    }

  };
  state.tracks.push(newTrack);
  state.activeTrackId = newTrack.id;
  renderTracksTCP();
  renderPianoRoll();
  return newTrack;
}

function sendInstrumentToStudio(instId) {
  switchView("studio");
  const track = addNewTrack(instId);
  showToast(`🎹 Pista creada: ${track.name}`);
}

function renderTracksTCP() {
  const container = document.getElementById("tracks-list");
  if (!container) return;
  container.innerHTML = "";
    renderBusFoldersBar(container);

  state.tracks.forEach(track => {
    if (!track.fx) track.fx = { reverb: 0, delay: 0, echo: 0, autotune: 0, autowah: false, flanger: false };
    const anySolo = isAnyTrackSoloed();
    const div = document.createElement("div");
    const isEffectivelyMuted = track.muted || (anySolo && !track.solo);
    const hasActiveFx = track.fx.reverb > 0 || track.fx.delay > 0 || track.fx.echo > 0 || track.fx.autotune > 0 || (track.fx.tape || 0) > 0 || (track.fx.eqLow || 0) !== 0 || (track.fx.eqMid || 0) !== 0 || (track.fx.eqHigh || 0) !== 0 || track.fx.autowah || track.fx.flanger;

    div.className = `track-tcp ${track.id === state.activeTrackId ? "selected" : ""}`;
    div.style.opacity = isEffectivelyMuted ? "0.52" : "1";

    div.onclick = (e) => {
      if (["INPUT", "SELECT", "BUTTON", "LABEL"].includes(e.target.tagName)) return;
      state.activeTrackId = track.id;
      syncTrackADSRSliders();
      renderTracksTCP();
      renderPianoRoll();
    };

    const sortedInsts = [...state.catalog.instrumentos].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    const optionsHtml = sortedInsts.map(i =>
      `<option value="${i.id}" ${i.id === track.instrumentId ? "selected" : ""}>${i.nombre}</option>`
    ).join("");

    const dbDisplay = track.volume <= 0.01
      ? "-∞ dB"
      : `${(20 * Math.log10(track.volume / 0.8)).toFixed(1)} dB`;

    div.innerHTML = `
      <div class="track-tcp-top">
        <span class="track-name">${track.name}</span>
        <div class="track-ms-btns">
          <button class="ms-btn ${hasActiveFx ? "fx-active" : ""}" onclick="toggleTrackFxPanel(${track.id})" title="Efectos individuales de esta pista">FX</button>
          <button class="ms-btn ${track.muted ? "mute-on" : ""}" onclick="toggleTrackMute(${track.id})" title="Mute (M)">M</button>
          <button class="ms-btn ${track.solo ? "solo-on" : ""}" onclick="toggleTrackSolo(${track.id})" title="Solo (S)">S</button>
          <button class="ms-btn" onclick="deleteTrack(${track.id})" title="Eliminar pista">✕</button>
        </div>
      </div>
      <select class="warm-select full-width" onchange="changeTrackInstrument(${track.id}, this.value)">${optionsHtml}</select>
      <div class="channel-fader-box">
        <div class="fader-header">
          <span>🎚 Fader Nivel</span>
          <span id="fader-db-${track.id}" class="mono-badge">${dbDisplay}</span>
        </div>
        <input type="range" class="channel-fader-slider" min="0" max="1.25" step="0.01" value="${track.volume}"
          oninput="updateTrackMix(${track.id}, 'volume', this.value)"
          ondblclick="resetTrackFader(${track.id}, this)"
          title="Desliza para ajustar nivel • Doble clic: 0.0 dB" />
        <div class="fader-pan-row">
          <span>Pan: <strong id="pan-val-${track.id}">${track.pan === 0 ? "Centro" : track.pan}</strong></span>
          <input type="range" min="-1" max="1" step="0.1" value="${track.pan}"
            oninput="updateTrackMix(${track.id}, 'pan', this.value)" style="width: 62%;" />
        </div>

        <div class="fader-pan-row" style="margin-top:0.25rem;">
          <span>📁 Grupo / Bus:</span>
          <select class="warm-select" style="padding:0.1rem 0.3rem; font-size:0.72rem;" onchange="setTrackBusGroup(${track.id}, this.value)">
            <option value="" ${!track.busGroup ? "selected" : ""}>Sin agrupar</option>
            <option value="🥁 Percusión" ${track.busGroup === "🥁 Percusión" ? "selected" : ""}>🥁 Percusión</option>
            <option value="🌬 Vientos" ${track.busGroup === "🌬 Vientos" ? "selected" : ""}>🌬 Vientos</option>
            <option value="🎸 Cuerdas" ${track.busGroup === "🎸 Cuerdas" ? "selected" : ""}>🎸 Cuerdas</option>
            <option value="🌬 Bordones" ${track.busGroup === "🌬 Bordones" ? "selected" : ""}>🌬 Bordones</option>
          </select>
        </div>


             <div class="fader-pan-row" style="margin-top:0.25rem;">
       <span>Ciclo Polirritmia:</span>
       <select class="warm-select" style="padding:0.1rem 0.3rem; font-size:0.72rem;" onchange="setTrackLoopSteps(${track.id}, this.value)">
         <option value="64" ${(track.loopSteps || 64) === 64 ? "selected" : ""}>64 pasos (4 comp.)</option>
         <option value="48" ${track.loopSteps === 48 ? "selected" : ""}>48 pasos (6/8)</option>
         <option value="32" ${track.loopSteps === 32 ? "selected" : ""}>32 pasos (2 comp.)</option>
         <option value="24" ${track.loopSteps === 24 ? "selected" : ""}>24 pasos (Polirritmia)</option>
         <option value="16" ${track.loopSteps === 16 ? "selected" : ""}>16 pasos (1 comp.)</option>
         <option value="12" ${track.loopSteps === 12 ? "selected" : ""}>12 pasos (Ternario)</option>
       </select>
     </div>

      </div>

      ${track.fxOpen ? `
      <div class="track-fx-drawer">
        <div class="fx-drawer-title">🎛 FX &amp; EQ Canal: ${track.name}</div>
        <label class="fx-row-item">
          <span>🎚 EQ Graves</span>
          <input type="range" min="-12" max="12" step="1" value="${track.fx.eqLow || 0}" oninput="updateTrackFx(${track.id}, 'eqLow', this.value)" ondblclick="this.value=0; updateTrackFx(${track.id}, 'eqLow', 0)" title="120 Hz (-12 a +12 dB)" />
        </label>
        <label class="fx-row-item">
          <span>🎚 EQ Medios</span>
          <input type="range" min="-12" max="12" step="1" value="${track.fx.eqMid || 0}" oninput="updateTrackFx(${track.id}, 'eqMid', this.value)" ondblclick="this.value=0; updateTrackFx(${track.id}, 'eqMid', 0)" title="1 kHz (-12 a +12 dB)" />
        </label>
        <label class="fx-row-item">
          <span>🎚 EQ Agudos</span>
          <input type="range" min="-12" max="12" step="1" value="${track.fx.eqHigh || 0}" oninput="updateTrackFx(${track.id}, 'eqHigh', this.value)" ondblclick="this.value=0; updateTrackFx(${track.id}, 'eqHigh', 0)" title="5.5 kHz (-12 a +12 dB)" />
        </label>
          <span>📼 Tape Warmth</span>
          <input type="range" min="0" max="100" step="5" value="${track.fx.tape || 0}" oninput="updateTrackFx(${track.id}, 'tape', this.value)" />
        </label>
        <div style="border-top:1px dashed var(--border-warm); padding-top:0.35rem; margin-top:0.15rem;">
          <div class="small-label" style="color:var(--amber-primary); font-weight:700; margin-bottom:0.25rem;">🎯 Auto-Tune Pro (Canal)</div>
        <label class="fx-row-item">
          <span>📼 Tape Warmth</span>
          <input type="range" min="0" max="100" step="5" value="${track.fx.tape || 0}" oninput="updateTrackFx(${track.id}, 'tape', this.value)" />
        </label>

          <label class="fx-row-item">
            <span>Velocidad (${track.fx.autotuneSpeedMs || 45} ms)</span>
            <input type="range" min="10" max="160" step="5" value="${track.fx.autotuneSpeedMs || 45}" oninput="updateTrackFx(${track.id}, 'autotuneSpeedMs', this.value); this.previousElementSibling.textContent='Velocidad ('+this.value+' ms)';" title="10ms = Efecto moderno rápido | 160ms = Natural humano" />
          </label>
          <label class="fx-row-item">
            <span>Escala</span>
            <select class="warm-select" style="padding:0.15rem 0.3rem; font-size:0.7rem; width:55%;" onchange="updateTrackFx(${track.id}, 'autotuneScale', this.value)">
              <option value="GLOBAL" ${(track.fx.autotuneScale || "GLOBAL") === "GLOBAL" ? "selected" : ""}>🌐 Escala Global (${state.scale})</option>
              ${Object.keys(SCALES_MAP).map(sc => `<option value="${sc}" ${track.fx.autotuneScale === sc ? "selected" : ""}>${sc}</option>`).join("")}
            </select>
          </label>
        </div>

        <label class="fx-row-item">
          <span>🌊 Reverb</span>
          <input type="range" min="0" max="0.8" step="0.05" value="${track.fx.reverb}" oninput="updateTrackFx(${track.id}, 'reverb', this.value)" />
        </label>
        <label class="fx-row-item">
          <span>🏔 Eco</span>
          <input type="range" min="0" max="0.8" step="0.05" value="${track.fx.echo}" oninput="updateTrackFx(${track.id}, 'echo', this.value)" />
        </label>
        <label class="fx-row-item">
          <span>⏱ Delay Corto</span>
          <input type="range" min="0" max="0.8" step="0.05" value="${track.fx.delay}" oninput="updateTrackFx(${track.id}, 'delay', this.value)" />
        </label>
        <label class="fx-row-item">
          <span>🎛 Auto-Wah</span>
          <input type="range" min="0" max="1" step="0.1" value="${track.fx.autowah ? 1 : 0}" oninput="updateTrackFx(${track.id}, 'autowah', Number(this.value) > 0)" />
        </label>
        <label class="fx-row-item">
          <span>🌀 Flanger</span>
          <input type="range" min="0" max="1" step="0.1" value="${track.fx.flanger ? 1 : 0}" oninput="updateTrackFx(${track.id}, 'flanger', Number(this.value) > 0)" />
        </label>
      </div>` : ""}
    `;
    container.appendChild(div);
  });
}

function toggleTrackFxPanel(trackId) {
  const t = state.tracks.find(tr => tr.id === trackId);
  if (!t) return;
  t.fxOpen = !t.fxOpen;
  renderTracksTCP();
}

function updateTrackFx(trackId, key, val) {
  const t = state.tracks.find(tr => tr.id === trackId);
  if (!t) return;
  if (!t.fx) t.fx = { reverb: 0, delay: 0, echo: 0, autotune: 0, autotuneSpeedMs: 45, autotuneScale: "GLOBAL", autowah: false, flanger: false };
  t.fx[key] = (typeof val === "boolean" || key === "autotuneScale") ? val : Number(val);
}


function toggleTrackMute(id) {
  const t = state.tracks.find(tr => tr.id === id);
  if (!t) return;
  t.muted = !t.muted;
  // Si activas Mute en una pista que estaba en Solo, quita su Solo
  if (t.muted && t.solo) t.solo = false;
  renderTracksTCP(); refreshLiveAudioMuting(); renderImportedAudioList();
  showToast(`${t.muted ? "🔇 Mute ON" : "🔊 Mute OFF"}: ${t.name}`);
}

function toggleTrackSolo(id) {
  const t = state.tracks.find(tr => tr.id === id);
  if (!t) return;
  t.solo = !t.solo;
  // Al activar Solo en una o varias pistas, asegúrate de quitarles Mute
  if (t.solo && t.muted) t.muted = false;
  renderTracksTCP(); refreshLiveAudioMuting(); renderImportedAudioList();
  const soloCount = state.tracks.filter(tr => tr.solo).length;
  showToast(
    t.solo
      ? `🎧 Solo ON: ${t.name} (${soloCount} pista${soloCount > 1 ? "s" : ""} en Solo)`
      : `🎧 Solo OFF: ${t.name}`
  );
}

function unmuteAllTracks() {
  state.tracks.forEach(t => t.muted = false);
  renderTracksTCP();
  showToast("🔊 Todas las pistas activadas (Unmute)");
  state.importedAudioTracks.forEach(a => a.muted = false); 
  refreshLiveAudioMuting(); 
  renderImportedAudioList();
}
function unsoloAllTracks() {
  state.tracks.forEach(t => t.solo = false);
  renderTracksTCP();
  showToast("🎧 Solo desactivado en todas las pistas");
  state.importedAudioTracks.forEach(a => a.solo = false); 
  refreshLiveAudioMuting(); 
  renderImportedAudioList();
}

function deleteTrack(id) {
  if (state.tracks.length <= 1) return showToast("Debe haber al menos 1 pista en el estudio.");
  state.tracks = state.tracks.filter(t => t.id !== id);
  if (state.activeTrackId === id) state.activeTrackId = state.tracks[0].id;
  renderTracksTCP();
  renderPianoRoll();
}

function changeTrackInstrument(trackId, instId) {
  const t = state.tracks.find(tr => tr.id === trackId);
  const inst = state.catalog.instrumentos.find(i => i.id === Number(instId));
  if (t && inst) {
    t.instrumentId = inst.id;
    t.name = inst.nombre;
    syncTrackADSRSliders();
    renderTracksTCP();
  }
}

function updateTrackMix(trackId, prop, val) {
  const t = state.tracks.find(tr => tr.id === trackId);
  if (!t) return;
  t[prop] = Number(val);

  if (prop === "volume") {
    const label = document.getElementById(`fader-db-${trackId}`);
    if (label) {
      label.textContent = t.volume <= 0.01
        ? "-∞ dB"
        : `${(20 * Math.log10(t.volume / 0.8)).toFixed(1)} dB`;
    }
  } else if (prop === "pan") {
    const panLabel = document.getElementById(`pan-val-${trackId}`);
    if (panLabel) {
      panLabel.textContent = t.pan === 0 ? "Centro" : (t.pan < 0 ? `L ${Math.abs(t.pan)}` : `R ${t.pan}`);
    }
  }
}

function setTrackLoopSteps(trackId, steps) {
  const t = state.tracks.find(tr => tr.id === trackId);
  if (!t) return;
  t.loopSteps = Number(steps) || 64;
  showToast(`🥁 Ciclo de "${t.name}": ${t.loopSteps} pasos`);
}

function renderLivePadsView() {
  renderVirtualDrummerUI();
  renderAcousticLooperUI();
  const notesGrid = document.getElementById("live-pads-notes-grid");
  const tracksGrid = document.getElementById("live-pads-tracks-grid");
  if (!notesGrid || !tracksGrid) return;

  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals).sort((a, b) => a - b);
  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const baseMidi = (state.baseOctave + 1) * 12;

  // 12 Pads melódicos afinados automáticamente a la escala activa
  const padNotes = [];
  for (let oct = 0; oct < 2; oct++) {
    intervals.forEach(iv => {
      if (padNotes.length < 12) padNotes.push(baseMidi + oct * 12 + iv);
    });
  }

  notesGrid.innerHTML = padNotes.map(midi => {
    const label = `${noteNames[midi % 12]}${Math.floor(midi / 12) - 1}`;
    return `<button class="style-preset-btn" style="text-align:center; padding:0.9rem 0.4rem; border-color:var(--amber-primary);"
      onpointerdown="playLiveMidiPad(${midi})">
      <strong style="font-size:1.05rem;">${label}</strong>
      <span style="font-size:0.7rem;">${state.scale}</span>
    </button>`;
  }).join("");

  // Pads de activación / Mute de cada pista en vivo
  tracksGrid.innerHTML = state.tracks.map(tr => `
    <button class="style-preset-btn" onclick="toggleTrackMute(${tr.id}); renderLivePadsView();"
      style="border-color:${tr.muted ? "var(--border-warm)" : "var(--sage-green)"}; opacity:${tr.muted ? "0.5" : "1"};">
      <strong>${tr.muted ? "🔇" : "🔊"} ${tr.name}</strong>
      <span>${tr.muted ? "Silenciada (Tocar para activar)" : "Activa en mezcla"}</span>
    </button>
  `).join("");
}

function playLiveMidiPad(midi) {
  initAudioEngine();
  const activeTrack = state.tracks.find(t => t.id === state.activeTrackId);
  if (!activeTrack) return;
  const inst = state.catalog.instrumentos.find(i => i.id === activeTrack.instrumentId) || state.catalog.instrumentos;
  const trackDest = createTrackFxChain(audioCtx, autoWahFilter, activeTrack.fx);
  triggerInstrumentVoice(audioCtx, trackDest, inst, midi, audioCtx.currentTime, 0.4, activeTrack.volume, activeTrack.pan, activeTrack.fx?.autotune || 0);
  if (state.isRecordingMidi && state.isPlaying) {
    activeTrack.notes.push({ midi, step: state.currentStep, len: 2 });
    renderPianoRoll();
  }
}

function resetTrackFader(trackId, sliderEl) {
  sliderEl.value = 0.8;
  updateTrackMix(trackId, "volume", 0.8);
  showToast("🎚 Fader restablecido a 0.0 dB");
}

function syncTrackADSRSliders() {
  const t = state.tracks.find(tr => tr.id === state.activeTrackId);
  const inst = t ? state.catalog.instrumentos.find(i => i.id === t.instrumentId) : null;
  if (!inst || !inst.envolvente_adsr) return;
  document.getElementById("adsr-a").value = inst.envolvente_adsr.attack;
  document.getElementById("adsr-d").value = inst.envolvente_adsr.decay;
  document.getElementById("adsr-s").value = inst.envolvente_adsr.sustain;
  document.getElementById("adsr-r").value = inst.envolvente_adsr.release;
}

function updateTrackADSR() {
  const t = state.tracks.find(tr => tr.id === state.activeTrackId);
  const inst = t ? state.catalog.instrumentos.find(i => i.id === t.instrumentId) : null;
  if (!inst) return;
  inst.envolvente_adsr = {
    attack: Number(document.getElementById("adsr-a").value),
    decay: Number(document.getElementById("adsr-d").value),
    sustain: Number(document.getElementById("adsr-s").value),
    release: Number(document.getElementById("adsr-r").value)
  };
}

function clearActiveTrackNotes() {
  pushUndoState();
  const t = state.tracks.find(tr => tr.id === state.activeTrackId);
  if (t) { t.notes = []; renderPianoRoll(); showToast("🗑 Notas limpiadas"); }
}

function toggleGhostNotes() {
  state.showGhostNotes = !state.showGhostNotes;
  const btn = document.getElementById("btn-ghost-notes");
  if (btn) {
    btn.textContent = `👻 Fantasma: ${state.showGhostNotes ? "ON" : "OFF"}`;
    btn.classList.toggle("active-loop", state.showGhostNotes);
  }
  renderPianoRoll();
}

function humanizeActiveTrack() {
  pushUndoState();
  const t = state.tracks.find(tr => tr.id === state.activeTrackId);
  if (!t || t.notes.length === 0) {
    return showToast("⚠ No hay notas en la pista activa para humanizar");
  }

  t.notes.forEach(n => {
    // Variación orgánica de dinámica/velocidad (0.65 a 1.15) y leve ajuste de duración
    n.vel = Number((0.68 + Math.random() * 0.44).toFixed(2));
    if (n.len && n.len >= 2 && Math.random() > 0.6) {
      n.len = Math.max(1, n.len + (Math.random() > 0.5 ? 1 : -1));
    }
  });

  renderPianoRoll();
  showToast(`🌿 Humanización orgánica aplicada a "${t.name}" (${t.notes.length} notas)`);
}

function changeOctave(delta) {
  state.baseOctave = Math.max(1, Math.min(6, state.baseOctave + delta));
  document.getElementById("octave-label").textContent = `Octava Base: C${state.baseOctave}`;
  renderPianoRoll();
  renderPcKeyboardVisual();
}

// ==========================================================================
// CINTA MULTIPISTA DE ESTUDIO (SIN PIANO ROLL - ENFOQUE ORGÁNICO)
// ==========================================================================
function updatePianoRollCursor() {
  const fillEls = document.querySelectorAll(".tape-playhead-fill");
  const pct = Math.min(100, (state.currentStep / Math.max(1, state.totalSteps)) * 100);
  fillEls.forEach(el => {
    el.style.width = `${pct}%`;
  });
}

function updateTrackTransform(trackId, prop, value) {
  const t = state.tracks.find(tr => tr.id === trackId);
  if (!t) return;
  pushUndoState();
  t[prop] = Number(value);
  renderPianoRoll();
  showToast(`🎚 "${t.name}" actualizado (${prop})`);
}

function renderPianoRoll() {
    const container = document.getElementById("multitrack-lane-container");

    if (!Array.isArray(state.tracks) || state.tracks.length === 0) {
    if (container) {
      container.innerHTML = `<div style="padding:2rem; text-align:center; color:var(--text-muted);">
        <p style="font-size:0.95rem; margin-bottom:0.5rem;">🎹 Estudio vacío y listo para crear</p>
        <p style="font-size:0.8rem;">Pulsa <strong>+ Pista</strong> a la izquierda, elige un <strong>Estilo / Ritmo</strong> arriba o graba tu <strong>Voz / Instrumento</strong>.</p>
      </div>`;
    }
    return;
  }

  if (!container) return;

  if (state.tracks.length === 0) {
    container.innerHTML = `<p class="muted-text">No hay pistas aún. Añade un instrumento, importa un archivo o tararea una melodía.</p>`;
    return;
  }

  const sortedInsts = [...state.catalog.instrumentos].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  container.innerHTML = state.tracks.map((track, idx) => {
    const isActive = track.id === state.activeTrackId;
    const tempoMult = track.tempoMult || 1;
    const transpose = track.transpose || 0;
    const detuneCents = track.detuneCents || 0;
    const noteCount = Array.isArray(track.notes) ? track.notes.length : 0;

    const instOptions = sortedInsts.map(i =>
      `<option value="${i.id}" ${i.id === track.instrumentId ? "selected" : ""}>${i.sealed ? "🔒 " : ""}${i.nombre}</option>`
    ).join("");

    return `
      <div class="tape-lane-card ${isActive ? "active-lane" : ""}" onclick="if(!['SELECT','INPUT','BUTTON'].includes(event.target.tagName)){ state.activeTrackId=${track.id}; syncTrackADSRSliders(); renderTracksTCP(); renderPianoRoll(); }">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <strong style="color:var(--amber-primary);">${idx + 1}. ${track.name}</strong>
            <span class="inst-badge">${noteCount > 0 ? `${noteCount} eventos` : "Pista Live"}</span>
          </div>
          <div style="display:flex; gap:0.35rem;">
            <button class="btn-xs btn-secondary-warm" onclick="auditionInstrument(${track.instrumentId})" title="Escuchar instrumento">🔊</button>
            <button class="btn-xs btn-secondary-warm" onclick="humanizeActiveTrack()" title="Humanizar dinámica">🌿</button>
            <button class="btn-xs btn-secondary-warm" onclick="insertAncestralOrnamentToTrack(${track.id})" title="Insertar frase u ornamento tradicional según el instrumento">🎶 Ornamento</button>
                        <button class="btn-xs ${track.isFrozen ? "btn-primary-warm" : "btn-secondary-warm"}" onclick="toggleTrackFreeze(${track.id})" title="${track.isFrozen ? "Descongelar pista para volver a editar notas/FX" : "Congelar pista a audio ligero (Ahorro extremo de CPU estilo REAPER)"}">
              ${track.isFrozen ? "🔥 Descongelar" : "❄️ Congelar"}
            </button>
            <button class="btn-xs btn-danger" onclick="clearActiveTrackNotes()" title="Limpiar notas">🗑</button>
          </div>
        </div>

        <div class="tape-lane-controls">
          <label>Instrumento:
            <select class="warm-select" style="padding:0.2rem 0.45rem; font-size:0.76rem;" onchange="changeTrackInstrument(${track.id}, this.value); renderPianoRoll();">
              ${instOptions}
            </select>
          </label>

          <label>Tempo Pista:
            <select class="warm-select" style="padding:0.2rem 0.4rem; font-size:0.76rem;" onchange="updateTrackTransform(${track.id}, 'tempoMult', this.value)">
              <option value="0.5" ${tempoMult === 0.5 ? "selected" : ""}>0.5x (Mitad)</option>
              <option value="0.75" ${tempoMult === 0.75 ? "selected" : ""}>0.75x (Lento)</option>
              <option value="1" ${tempoMult === 1 ? "selected" : ""}>1.0x (Normal)</option>
              <option value="1.5" ${tempoMult === 1.5 ? "selected" : ""}>1.5x (Rápido)</option>
              <option value="2" ${tempoMult === 2 ? "selected" : ""}>2.0x (Doble)</option>
            </select>
          </label>

          <label>Tono (st):
            <input type="number" min="-24" max="24" value="${transpose}" style="width:52px; padding:0.2rem;" onchange="updateTrackTransform(${track.id}, 'transpose', this.value)" title="Transponer semitonos (-24 a +24)" />
          </label>

          <label>Frec. Fina (cents):
            <input type="number" min="-100" max="100" step="5" value="${detuneCents}" style="width:58px; padding:0.2rem;" onchange="updateTrackTransform(${track.id}, 'detuneCents', this.value)" title="Afinación fina en cents (-100 a +100)" />
          </label>          
            ${track.droneSourceConfig ? `
          <label style="color:var(--amber-primary); font-weight:700;">⏱ Duración Bordón (${track.droneDurationSec || 30}s):
         <select class="warm-select" style="padding:0.2rem 0.4rem; font-size:0.75rem;" onchange="handleTrackDroneDurationSelect(${track.id}, this)">
           <option value="15" ${track.droneDurationSec === 15 ? "selected" : ""}>15 seg</option>
           <option value="30" ${track.droneDurationSec === 30 ? "selected" : ""}>30 seg</option>
           <option value="60" ${track.droneDurationSec === 60 ? "selected" : ""}>1 min (60s)</option>
           <option value="120" ${track.droneDurationSec === 120 ? "selected" : ""}>2 min (120s)</option>
           <option value="180" ${track.droneDurationSec === 180 ? "selected" : ""}>3 min (180s)</option>
           <option value="300" ${track.droneDurationSec === 300 ? "selected" : ""}>5 min (300s)</option>
           <option value="600" ${track.droneDurationSec === 600 ? "selected" : ""}>10 min (600s)</option>
           <option value="900" ${track.droneDurationSec === 900 ? "selected" : ""}>15 min (900s)</option>
           ${![15, 30, 60, 120, 180, 300, 600, 900].includes(track.droneDurationSec) ? `<option value="${track.droneDurationSec}" selected>✏️ ${Math.round(track.droneDurationSec / 60)} min (${track.droneDurationSec}s)</option>` : ""}
           <option value="custom">✏️ Ingresar minutos...</option>
           <option value="-1">Igualar a pista más larga</option>
         </select>
          </label>` : ""}

        </div>

        <div class="tape-activity-bar">
          <div class="tape-playhead-fill" style="position:absolute; left:0; top:0; bottom:0; width:0%; background:rgba(232,141,56,0.28); pointer-events:none;"></div>
          <span class="small-label" style="position:relative; z-index:1;">
            ${noteCount > 0 ? "● Cinta grabada / importada lista para reproducir y mezclar" : "○ Lista para tocar con teclado, pads, bordón o tarareo"}
          </span>
        </div>
      </div>
    `;
  }).join("");
}

// 10. TECLADO PC EN VIVO (A-L) & ATAJOS REAPER
const PC_KEY_MAP = [
  { key: "a", offset: 0, label: "C" },
  { key: "w", offset: 1, label: "C#", black: true },
  { key: "s", offset: 2, label: "D" },
  { key: "e", offset: 3, label: "D#", black: true },
  { key: "d", offset: 4, label: "E" },
  { key: "f", offset: 5, label: "F" },
  { key: "t", offset: 6, label: "F#", black: true },
  { key: "g", offset: 7, label: "G" },
  { key: "y", offset: 8, label: "G#", black: true },
  { key: "h", offset: 9, label: "A" },
  { key: "u", offset: 10, label: "A#", black: true },
  { key: "j", offset: 11, label: "B" },
  { key: "k", offset: 12, label: "C+" }
];

function renderPcKeyboardVisual() {
  const row = document.getElementById("pc-keys-visual");
  if (!row) return;
  row.innerHTML = PC_KEY_MAP.map(k =>
    `<button class="pc-key-btn ${k.black ? "black-key" : ""}" onclick="playLiveNoteOffset(${k.offset})">${k.label}<br><small>[${k.key.toUpperCase()}]</small></button>`
  ).join("");
}

function playLiveNoteOffset(offset) {
  initAudioEngine();
  const activeTrack = state.tracks.find(t => t.id === state.activeTrackId);
  if (!activeTrack) return;
  const midi = (state.baseOctave + 1) * 12 + offset;
  const inst = state.catalog.instrumentos.find(i => i.id === activeTrack.instrumentId) || state.catalog.instrumentos[0];
  const trackDest = createTrackFxChain(audioCtx, autoWahFilter, activeTrack.fx);
  triggerInstrumentVoice(audioCtx, trackDest, inst, midi, audioCtx.currentTime, 0.35, activeTrack.volume, activeTrack.pan, activeTrack.fx?.autotune || 0);

  if (state.isRecordingMidi && state.isPlaying) {
    activeTrack.notes.push({ midi, step: state.currentStep, len: 2 });
    renderPianoRoll();
  }
}

function splitItemAtCursor() {
  const activeTrack = state.tracks.find(t => t.id === state.activeTrackId);
  if (activeTrack) {
    activeTrack.notes.forEach(n => {
      if (n.step < state.currentStep && (n.step + (n.len || 1)) > state.currentStep) {
        const firstLen = state.currentStep - n.step;
        const secondLen = (n.len || 1) - firstLen;
        n.len = firstLen;
        activeTrack.notes.push({ midi: n.midi, step: state.currentStep, len: secondLen });
      }
    });
    renderPianoRoll();
  }
    showToast(`✂ Corte en cursor (Paso ${state.currentStep + 1})`);

}

document.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
  if (e.code === "Space") { e.preventDefault(); togglePlayPause(); }
  else if (e.code === "Enter") { e.preventDefault(); stopTransport(); }
  else if (e.altKey && e.key.toLowerCase() === "m") { e.preventDefault(); unmuteAllTracks(); }
  else if (e.altKey && e.key.toLowerCase() === "s") { e.preventDefault(); unsoloAllTracks(); }
  else if (e.key.toLowerCase() === "l") { toggleLoop(); }
  else if (e.key.toLowerCase() === "c") { toggleMetronome(); }
  else if (e.key.toLowerCase() === "m") { if (state.activeTrackId) toggleTrackMute(state.activeTrackId); }
  else {
    const keyObj = PC_KEY_MAP.find(k => k.key === e.key.toLowerCase());
    if (keyObj && !e.repeat) playLiveNoteOffset(keyObj.offset);
  }
});

// ==========================================================================
// MOTOR PROFESIONAL "TARAREO / SILBIDO A MELODÍA ÉTNICA" (PARTE 1: DSP)
// ==========================================================================
let humStream = null;
let humAnalyser = null;
let humFilterLow = null;
let humFilterHigh = null;
let humTimer = null;
let isHummingToMidi = false;
let humDetectedNotes = [];
let humBaseNotesSnapshot = [];
let humStartTimeMs = 0;

function detectVocalPitchPro(floatBuf, sampleRate) {
  const size = floatBuf.length;
  let rms = 0;
  for (let i = 0; i < size; i++) rms += floatBuf[i] * floatBuf[i];
  rms = Math.sqrt(rms / size);
  if (rms < 0.008) return { hz: 0, confidence: 0, rms };

  const half = Math.floor(size / 2);
  const minPeriod = Math.floor(sampleRate / 1200);
  const maxPeriod = Math.floor(sampleRate / 70);

  const corr = new Float32Array(maxPeriod + 2);
  let bestPeriod = -1;
  let bestVal = 0;

  for (let p = minPeriod; p <= maxPeriod; p++) {
    let sum = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < half; i++) {
      const a = floatBuf[i];
      const b = floatBuf[i + p];
      sum += a * b;
      normA += a * a;
      normB += b * b;
    }
    const denom = Math.sqrt(normA * normB);
    const val = denom > 0 ? sum / denom : 0;
    corr[p] = val;

    if (val > bestVal) {
      bestVal = val;
      bestPeriod = p;
    }
  }

  if (bestPeriod <= minPeriod || bestPeriod >= maxPeriod || bestVal < 0.82) {
    return { hz: 0, confidence: bestVal, rms };
  }

  const y1 = corr[bestPeriod - 1];
  const y2 = corr[bestPeriod];
  const y3 = corr[bestPeriod + 1];
  const shift = (y3 - y1) / (2 * (2 * y2 - y1 - y3));
  const exactPeriod = bestPeriod + (isFinite(shift) ? shift : 0);

  return {
    hz: sampleRate / exactPeriod,
    confidence: bestVal,
    rms
  };
}

function quantizeVocalFreqToScale(rawHz, octaveShift = 0) {
  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Cromática"];
  const intervals = Array.from(scaleObj.intervals);
  const rawMidiFloat = 69 + 12 * Math.log2(rawHz / state.baseTuning) + octaveShift;
  const approxMidi = Math.round(rawMidiFloat);

  if (intervals.length === 0 || intervals.length === 12) {
    return Math.max(24, Math.min(108, approxMidi));
  }

  let bestMidi = approxMidi;
  let minCentDiff = 9999;

  for (let candidate = approxMidi - 5; candidate <= approxMidi + 5; candidate++) {
    const semitone = ((candidate % 12) + 12) % 12;
    if (intervals.includes(semitone)) {
      const targetFreq = midiToFreq(candidate);
      const centDiff = Math.abs(1200 * Math.log2(rawHz * Math.pow(2, octaveShift / 12) / targetFreq));
      if (centDiff < minCentDiff) {
        minCentDiff = centDiff;
        bestMidi = candidate;
      }
    }
  }
  return Math.max(24, Math.min(108, bestMidi));
}

function getScaleHarmonyNote(midiNote, harmonyType) {
  if (harmonyType === "none") return null;
  if (harmonyType === "fifth") return Math.min(108, midiNote + 7);

  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals).sort((a, b) => a - b);
  if (intervals.length < 3) return Math.min(108, midiNote + 4);

  const octBase = Math.floor(midiNote / 12) * 12;
  const semitone = midiNote % 12;
  const idx = intervals.indexOf(semitone);
  if (idx === -1) return Math.min(108, midiNote + 3);

  const targetIdx = (idx + 2) % intervals.length;
  const octWrap = (idx + 2 >= intervals.length) ? 12 : 0;
  return Math.min(108, octBase + intervals[targetIdx] + octWrap);
}

function runFourBeatPrecount() {
  return new Promise((resolve) => {
    const beatMs = (60 / state.bpm) * 1000;
    let count = 0;
    const btn = document.getElementById("btn-hum-to-midi");

    const tick = () => {
      if (!isHummingToMidi) return resolve(false);
      count++;
      if (count <= 4) {
        if (btn) btn.textContent = `⏱ Pre-cuenta: ${count}/4...`;
        if (audioCtx) {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.frequency.value = count === 1 ? 1250 : 880;
          g.gain.setValueAtTime(0.28, audioCtx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
          osc.connect(g);
          g.connect(masterGain);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.07);
        }
        setTimeout(tick, beatMs);
      } else {
        resolve(true);
      }
    };
    tick();
  });
}

// ==========================================================================
// MOTOR PROFESIONAL "TARAREO / SILBIDO A MELODÍA ÉTNICA" (PARTE 2: CONTROL)
// ==========================================================================
let humCapturedResultNotes = [];
let humPreviewTimer = null;

function stopHumToMidi() {
  if (!isHummingToMidi) return;
  isHummingToMidi = false;
  clearInterval(humTimer);

  if (humStream) {
    humStream.getTracks().forEach(t => t.stop());
    humStream = null;
  }
  if (state.isPlaying) {
    stopTransport();
  }

  const startBtn = document.getElementById("btn-hum-to-midi");
  const stopBtn = document.getElementById("btn-hum-stop");
  if (startBtn) {
    startBtn.textContent = "🎤 Tararear → Pista";
    startBtn.disabled = false;
  }
  if (stopBtn) stopBtn.disabled = true;

  // Restaurar inmediatamente la pista original para no ensuciarla antes de aceptar
  const activeTrack = state.tracks.find(t => t.id === state.activeTrackId);
  if (activeTrack) {
    activeTrack.notes = [...humBaseNotesSnapshot];
    renderPianoRoll();
  }

  if (humDetectedNotes.length > 0) {
    const cleanVibrato = document.getElementById("hum-clean-vibrato")?.checked;
    const harmonyMode = document.getElementById("hum-harmonizer")?.value || "none";

    // 1. Limpieza profesional: fusionar micro-desviaciones de vibrato y descartar ruidos de respiración
    let cleaned = [];
    for (let i = 0; i < humDetectedNotes.length; i++) {
      const curr = { ...humDetectedNotes[i] };
      const prev = cleaned[cleaned.length - 1];

      if (cleanVibrato && prev && curr.len === 1 && Math.abs(curr.midi - prev.midi) <= 1 && (curr.step - (prev.step + prev.len)) <= 1) {
        prev.len += 1;
        prev.vel = Math.max(prev.vel, curr.vel);
      } else {
        // Ignorar micro-ruidos aislados muy débiles (< 0.58 vel y 1 paso sin vecinos)
        const next = humDetectedNotes[i + 1];
        const isIsolatedBreath = curr.len === 1 && curr.vel < 0.58 && (!prev || curr.step - (prev.step + prev.len) > 1) && (!next || next.step - (curr.step + 1) > 1);
        if (!isIsolatedBreath) {
          cleaned.push(curr);
        }
      }
    }

    // 2. Armonización melódica diatónica/microtonal opcional
    if (harmonyMode !== "none") {
      const harmonyNotes = [];
      cleaned.forEach(n => {
        const harmMidi = getScaleHarmonyNote(n.midi, harmonyMode);
        if (harmMidi !== null) {
          harmonyNotes.push({ midi: harmMidi, step: n.step, len: n.len, vel: Number((n.vel * 0.82).toFixed(2)) });
        }
      });
      cleaned = [...cleaned, ...harmonyNotes];
    }

    humCapturedResultNotes = JSON.parse(JSON.stringify(cleaned));

    const reviewBar = document.getElementById("hum-review-bar");
    const reviewLabel = document.getElementById("hum-review-label");
    if (reviewBar) reviewBar.classList.remove("hidden");
    if (reviewLabel) reviewLabel.textContent = `🎶 Tarareo Pro (${cleaned.length} notas)`;

    showToast(`🎶 Toma lista (${cleaned.length} notas). Escúchala y pulsa "✅ Aceptar como Pista" o "🗑 Descartar".`);
  } else {
    showToast("⏹ Grabación detenida. No se detectó melodía clara.");
  }
}

function promoteHumTakeToNewTrack() {
  stopPreviewHumTake();
  if (!humCapturedResultNotes || humCapturedResultNotes.length === 0) return;
  pushUndoState();

  const refTrack = state.tracks.find(t => t.id === state.activeTrackId);
  const newTrack = addNewTrack(refTrack?.instrumentId || 6);
  newTrack.name = `🎤 Tarareo (${newTrack.name})`;
  newTrack.notes = JSON.parse(JSON.stringify(humCapturedResultNotes));
  newTrack.tempoMult = 1;
  newTrack.transpose = 0;
  newTrack.detuneCents = 0;

  humCapturedResultNotes = [];
  document.getElementById("hum-review-bar")?.classList.add("hidden");
  renderTracksTCP();
  renderPianoRoll();
  showToast(`✅ Tarareo integrado a la Cinta Multipista: "${newTrack.name}"`);
}

function discardHumTake() {
  stopPreviewHumTake();
  humCapturedResultNotes = [];
  document.getElementById("hum-review-bar")?.classList.add("hidden");
  showToast("🗑 Toma descartada");
}

async function toggleHumToMidi() {
  if (isHummingToMidi) {
    stopHumToMidi();
    return;
  }

  const startBtn = document.getElementById("btn-hum-to-midi");
  const stopBtn = document.getElementById("btn-hum-stop");

  try {
    initAudioEngine();
    const activeTrack = state.tracks.find(t => t.id === state.activeTrackId);
    if (!activeTrack) return showToast("Selecciona primero una pista en el estudio.");

    humStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false }
    });

    const micSrc = audioCtx.createMediaStreamSource(humStream);

    humFilterLow = audioCtx.createBiquadFilter();
    humFilterLow.type = "highpass";
    humFilterLow.frequency.value = 75;

    humFilterHigh = audioCtx.createBiquadFilter();
    humFilterHigh.type = "lowpass";
    humFilterHigh.frequency.value = 1350;

    humAnalyser = audioCtx.createAnalyser();
    humAnalyser.fftSize = 2048;

    micSrc.connect(humFilterLow);
    humFilterLow.connect(humFilterHigh);
    humFilterHigh.connect(humAnalyser);

    const recMode = document.getElementById("hum-rec-mode")?.value || "replace";
    const usePrecount = document.getElementById("hum-precount")?.checked;
    const playBacking = document.getElementById("hum-play-backing")?.checked;
    const octaveShift = Number(document.getElementById("hum-octave-shift")?.value || 0);
    const rmsThreshold = Number(document.getElementById("hum-sensitivity")?.value || 0.016);

    humBaseNotesSnapshot = recMode === "overdub" ? [...activeTrack.notes] : [];
    if (recMode === "replace") {
      activeTrack.notes = [];
      renderPianoRoll();
    }

    isHummingToMidi = true;
    humDetectedNotes = [];
    if (startBtn) {
      startBtn.textContent = "🔴 Rec Melodía...";
      startBtn.disabled = true;
    }
    if (stopBtn) stopBtn.disabled = false;

    if (usePrecount) {
      const ok = await runFourBeatPrecount();
      if (!ok) return;
    }

    if (playBacking && !state.isPlaying) {
      state.currentStep = 0;
      togglePlayPause();
    }

    humStartTimeMs = performance.now();
    showToast(`🎙 ¡Canta, tararea o silba tu melodía! Pulsa ⏹ Stop al terminar.`);

    const stepMs = (60 / state.bpm / 4) * 1000;
    const timeBuf = new Float32Array(humAnalyser.fftSize);
    let activeNote = null;
    let prevRms = 0;
    let pitchHistory = [];

    humTimer = setInterval(() => {
      if (!isHummingToMidi) return;

      const elapsedMs = performance.now() - humStartTimeMs;
      const currentGridStep = Math.floor(elapsedMs / stepMs);

      if (currentGridStep >= state.totalSteps) {
        stopHumToMidi();
        return;
      }

      humAnalyser.getFloatTimeDomainData(timeBuf);
      const { hz, confidence, rms } = detectVocalPitchPro(timeBuf, audioCtx.sampleRate);

      const isNewSyllableAttack = rms > prevRms * 1.65 && rms > rmsThreshold * 1.3;
      prevRms = rms * 0.7 + prevRms * 0.3;

      if (rms > rmsThreshold && hz > 0 && confidence >= 0.82) {
        const quantizedMidi = quantizeVocalFreqToScale(hz, octaveShift);

        pitchHistory.push(quantizedMidi);
        if (pitchHistory.length > 3) pitchHistory.shift();
        const sorted = [...pitchHistory].sort((a, b) => a - b);
        const stableMidi = sorted[Math.floor(sorted.length / 2)];

        const noteVel = Number(Math.min(1.15, Math.max(0.55, 0.55 + (rms * 4.5))).toFixed(2));

        const canExtendLegato =
          activeNote &&
          activeNote.midi === stableMidi &&
          !isNewSyllableAttack &&
          (currentGridStep - (activeNote.step + activeNote.len)) <= 1;

        if (canExtendLegato) {
          activeNote.len = Math.max(1, (currentGridStep - activeNote.step) + 1);
          activeNote.vel = Math.max(activeNote.vel, noteVel);
        } else {
          const newNote = { midi: stableMidi, step: currentGridStep, len: 1, vel: noteVel };
          humDetectedNotes.push(newNote);
          activeNote = newNote;

          const inst = state.catalog.instrumentos.find(i => i.id === activeTrack.instrumentId) || state.catalog.instrumentos;
          const trackDest = createTrackFxChain(audioCtx, autoWahFilter, activeTrack.fx);
          const atVal = activeTrack.fx?.autotune || 0;
          triggerInstrumentVoice(audioCtx, trackDest, inst, stableMidi, audioCtx.currentTime, 0.16, activeTrack.volume * noteVel * 0.7, activeTrack.pan, atVal);
        }

        activeTrack.notes = [...humBaseNotesSnapshot, ...humDetectedNotes];
        state.currentStep = currentGridStep;
        renderPianoRoll();
      } else {
        activeNote = null;
        pitchHistory = [];
      }
    }, Math.max(30, stepMs / 3));
  } catch (err) {
    isHummingToMidi = false;
    if (startBtn) {
      startBtn.textContent = "🎤 Tararear → MIDI";
      startBtn.disabled = false;
    }
    if (stopBtn) stopBtn.disabled = true;
    showToast("⚠ No se pudo activar el micrófono. Verifica permisos en el navegador.");
  }
}

// 11. GRABACIÓN DE MICRÓFONO ACÚSTICO PRO (CONFIGURACIÓN, MEMORIA, CONTEO 5s, ALERTAS Y NORMALIZACIÓN)
let micRecorder = null;
let micChunks = [];
let micCountdownTimer = null;
let micDurationTimer = null;
let micMaxSeconds = 180;
let micElapsedSeconds = 0;
let micAlertsTriggered = { p20: false, p10: false, p5: false, p1: false };
let currentMicTakePrefix = "🎤 Voz";
let currentMicMarkers = [];

async function checkDeviceMemoryForRecording() {
  const mins = Number(document.getElementById("mic-modal-max-minutes")?.value ?? document.getElementById("mic-max-minutes")?.value ?? 3);
  const infoEl = document.getElementById("mic-modal-memory-info") || document.getElementById("mic-memory-info");
  if (!infoEl) return true;

  const neededMb = mins === 0 ? 50 : mins * 10; // ~10 MB por minuto en WAV/WebM
  const deviceRamGb = navigator.deviceMemory || 4; // GB aproximados de RAM
  let freeStorageMb = 2000;

  try {
    if (navigator.storage && navigator.storage.estimate) {
      const est = await navigator.storage.estimate();
      if (est.quota && est.usage !== undefined) {
        freeStorageMb = Math.round((est.quota - est.usage) / (1024 * 1024));
      }
    }
  } catch (e) {}

  if (freeStorageMb < neededMb + 30 || (deviceRamGb <= 2 && mins > 10)) {
    infoEl.style.color = "var(--danger-red)";
    infoEl.textContent = `⚠ Memoria justa (${freeStorageMb} MB libres). Recomendado máx. ${Math.max(1, Math.floor((freeStorageMb - 30) / 10))} min.`;
    return false;
  }

  infoEl.style.color = "var(--sage-green)";
  infoEl.textContent = mins === 0
    ? `💾 Memoria OK (${freeStorageMb} MB libres • Vigilancia continua activa)`
    : `💾 Memoria suficiente (~${neededMb} MB req. / ${freeStorageMb} MB libres)`;
  return true;
}

let micPreviewStream = null;
let micPreviewRaf = null;

async function startMicPreviewMeter() {
  stopMicPreviewMeter();
  try {
    initAudioEngine();
    micPreviewStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const src = audioCtx.createMediaStreamSource(micPreviewStream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 512;
    src.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      if (!micPreviewStream) return;
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / data.length);
      const pct = Math.min(100, Math.round(rms * 360));

      const fillSetup = document.getElementById("mic-setup-meter-fill");
      const labelSetup = document.getElementById("mic-setup-db-label");
      const fillLive = document.getElementById("mic-live-meter-fill");

      if (fillSetup) fillSetup.style.width = `${pct}%`;
      if (fillLive) fillLive.style.width = `${pct}%`;
      if (labelSetup) {
        if (pct > 85) {
          labelSetup.textContent = "🟠 ¡Muy alto! Aléjate un poco";
          labelSetup.style.color = "#ff9d3b";
          labelSetup.style.fontWeight = "700";
          labelSetup.style.opacity = "1";
        } else {
          labelSetup.textContent = "🟠 ¡Muy alto! Aléjate un poco";
          labelSetup.style.opacity = "0";
        }
      }

      micPreviewRaf = requestAnimationFrame(tick);
    };
    tick();
  } catch (e) {}
}

function stopMicPreviewMeter() {
  if (micPreviewRaf) {
    cancelAnimationFrame(micPreviewRaf);
    micPreviewRaf = null;
  }
  if (micPreviewStream) {
    micPreviewStream.getTracks().forEach(t => t.stop());
    micPreviewStream = null;
  }
}

function startMicRecording() {
  const modal = document.getElementById("mic-setup-modal");
  if (modal) {
    renderMicSetupTracksChecklist();
    modal.classList.remove("hidden");
    checkDeviceMemoryForRecording();
    startMicPreviewMeter();
  } else {
    confirmAndLaunchMicCountdown();
  }
}

function closeMicSetupModal() {
  stopMicPreviewMeter();
  document.getElementById("mic-setup-modal")?.classList.add("hidden");
}

function cancelMicCountdown() {
  if (micCountdownTimer) {
    clearInterval(micCountdownTimer);
    micCountdownTimer = null;
  }
  stopMicPreviewMeter();
  document.getElementById("mic-countdown-overlay")?.classList.add("hidden");
  showToast("⏹ Conteo cancelado");
}

async function confirmAndLaunchMicCountdown() {
  const cat = document.getElementById("mic-take-category")?.value || "🎤 Voz";
  const detail = (document.getElementById("mic-take-custom-label")?.value || "").trim();
  currentMicTakePrefix = detail ? `${cat} (${detail})` : cat;

  const mins = Number(document.getElementById("mic-modal-max-minutes")?.value ?? 3);
  micMaxSeconds = mins > 0 ? mins * 60 : 0;

  const hasMem = await checkDeviceMemoryForRecording();
  if (!hasMem && !confirm("⚠ El dispositivo tiene poca memoria disponible para ese tiempo. ¿Deseas continuar de todas formas?")) {
    return;
  }

  document.getElementById("mic-setup-modal")?.classList.add("hidden");

  const overlay = document.getElementById("mic-countdown-overlay");
  const numEl = document.getElementById("mic-countdown-number");
  const ringEl = document.getElementById("mic-countdown-ring");
  const cardEl = document.getElementById("mic-countdown-card");
  const subEl = document.getElementById("mic-countdown-sub");

  let count = 5;
  if (overlay && numEl) {
    overlay.classList.remove("hidden");
    numEl.textContent = count;
    numEl.style.color = "#e88d38";
    if (ringEl) ringEl.style.borderColor = "#e88d38";
    if (cardEl) cardEl.style.borderColor = "#e88d38";
    if (subEl) subEl.textContent = `Pista: "${currentMicTakePrefix}" • ¡Prepárate!`;
  }

  initAudioEngine();
  const playBeep = (high) => {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.frequency.value = high ? 1150 : 760;
    g.gain.setValueAtTime(0.24, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    osc.connect(g);
    g.connect(masterGain);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.09);
  };
  playBeep(false);

  micCountdownTimer = setInterval(() => {
    count--;
    if (count > 0) {
      const stepColor = count <= 2 ? "#d94e4e" : count === 3 ? "#f59e4b" : "#e88d38";
      if (numEl) {
        numEl.textContent = count;
        numEl.style.color = stepColor;
      }
      if (ringEl) ringEl.style.borderColor = stepColor;
      if (cardEl) cardEl.style.borderColor = stepColor;
      if (subEl) subEl.textContent = count === 1 ? "¡YA CASI! Respira..." : `Iniciando en ${count} segundos...`;
      playBeep(false);
    } else {
      clearInterval(micCountdownTimer);
      micCountdownTimer = null;
      if (numEl) {
        numEl.textContent = "REC";
        numEl.style.color = "#589a70";
      }
      if (ringEl) ringEl.style.borderColor = "#589a70";
      if (cardEl) cardEl.style.borderColor = "#589a70";
      if (subEl) subEl.textContent = "🔴 ¡GRABANDO AHORA!";
      playBeep(true);
      setTimeout(() => {
        if (overlay) overlay.classList.add("hidden");
        document.getElementById("mic-live-meter-wrap")?.classList.remove("hidden");
        beginActualMicCapture();
      }, 350);
    }
  }, 1000);
}

function closeMicSetupModal() {
  stopMicPreviewMeter();
  document.getElementById("mic-setup-modal")?.classList.add("hidden");
}

function cancelMicCountdown() {
  if (micCountdownTimer) {
    clearInterval(micCountdownTimer);
    micCountdownTimer = null;
  }
  stopMicPreviewMeter();
  document.getElementById("mic-countdown-overlay")?.classList.add("hidden");
  showToast("⏹ Conteo cancelado");
}

async function confirmAndLaunchMicCountdown() {
  const cat = document.getElementById("mic-take-category")?.value || "🎤 Voz";
  const detail = (document.getElementById("mic-take-custom-label")?.value || "").trim();
  currentMicTakePrefix = detail ? `${cat} (${detail})` : cat;

  const mins = Number(document.getElementById("mic-modal-max-minutes")?.value ?? 3);
  micMaxSeconds = mins > 0 ? mins * 60 : 0;

  const hasMem = await checkDeviceMemoryForRecording();
  if (!hasMem && !confirm("⚠ El dispositivo tiene poca memoria disponible para ese tiempo. ¿Deseas continuar de todas formas?")) {
    return;
  }

  document.getElementById("mic-setup-modal")?.classList.add("hidden");

  const overlay = document.getElementById("mic-countdown-overlay");
  const numEl = document.getElementById("mic-countdown-number");
  const ringEl = document.getElementById("mic-countdown-ring");
  const cardEl = document.getElementById("mic-countdown-card");
  const subEl = document.getElementById("mic-countdown-sub");

  let count = 5;
  if (overlay && numEl) {
    overlay.classList.remove("hidden");
    numEl.textContent = count;
    numEl.style.color = "#e88d38";
    if (ringEl) ringEl.style.borderColor = "#e88d38";
    if (cardEl) cardEl.style.borderColor = "#e88d38";
    if (subEl) subEl.textContent = `Pista: "${currentMicTakePrefix}" • ¡Prepárate!`;
  }

  initAudioEngine();
  const playBeep = (high) => {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.frequency.value = high ? 1150 : 760;
    g.gain.setValueAtTime(0.24, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    osc.connect(g);
    g.connect(masterGain);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.09);
  };
  playBeep(false);

  micCountdownTimer = setInterval(() => {
    count--;
    if (count > 0) {
      const stepColor = count <= 2 ? "#d94e4e" : count === 3 ? "#f59e4b" : "#e88d38";
      if (numEl) {
        numEl.textContent = count;
        numEl.style.color = stepColor;
      }
      if (ringEl) ringEl.style.borderColor = stepColor;
      if (cardEl) cardEl.style.borderColor = stepColor;
      if (subEl) subEl.textContent = count === 1 ? "¡YA CASI! Respira..." : `Iniciando en ${count} segundos...`;
      playBeep(false);
    } else {
      clearInterval(micCountdownTimer);
      micCountdownTimer = null;
      if (numEl) {
        numEl.textContent = "REC";
        numEl.style.color = "#589a70";
      }
      if (ringEl) ringEl.style.borderColor = "#589a70";
      if (cardEl) cardEl.style.borderColor = "#589a70";
      if (subEl) subEl.textContent = "🔴 ¡GRABANDO AHORA!";
      playBeep(true);
      setTimeout(() => {
        if (overlay) overlay.classList.add("hidden");
        document.getElementById("mic-live-meter-wrap")?.classList.remove("hidden");
        beginActualMicCapture();
      }, 350);
    }
  }, 1000);
}

async function beginActualMicCapture() {
  const quickBtn = document.getElementById("btn-mic-quick");
  if (quickBtn) quickBtn.disabled = true;

  try {
    applyAutoMuteBeforeMicRecord();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    startLiveVocalReverbMonitor(stream);
    micRecorder = new MediaRecorder(stream);
    micChunks = [];
    currentMicMarkers = [];
    const markBtn = document.getElementById("btn-mic-mark");
    if (markBtn) markBtn.disabled = false;

    micElapsedSeconds = 0;
    micAlertsTriggered = { p20: false, p10: false, p5: false, p1: false };

    const warnBanner = document.getElementById("mic-warning-banner");
    if (warnBanner) warnBanner.classList.add("hidden");

    micRecorder.ondataavailable = e => { if (e.data.size > 0) micChunks.push(e.data); };

    micRecorder.onstop = async () => {
      clearInterval(micDurationTimer);
      if (warnBanner) warnBanner.classList.add("hidden");

      const statusEl = document.getElementById("mic-status-bar");
      if (statusEl) statusEl.textContent = "⏳ Procesando y normalizando volumen de la toma...";

      const rawBlob = new Blob(micChunks, { type: "audio/webm" });
      let finalBlob = rawBlob;
      let finalArrBuf = await rawBlob.arrayBuffer();

      const shouldNormalize = document.getElementById("mic-modal-normalize")?.checked ?? true;
      if (shouldNormalize && audioCtx) {
        try {
          const decoded = await audioCtx.decodeAudioData(finalArrBuf.slice(0));
          normalizeBufferToTargetRms(decoded, 0.22);
          finalBlob = audioBufferToWav(decoded, 16);
          finalArrBuf = await finalBlob.arrayBuffer();
        } catch (normErr) {}
      }

      let clipBadge = "🟢 Limpio";
try {
  const checkBuf = await audioCtx.decodeAudioData(finalArrBuf.slice(0));
  const chData = checkBuf.getChannelData(0);
  let maxPeak = 0;
  for (let i = 0; i < chData.length; i += 4) {
    const abs = Math.abs(chData[i]);
    if (abs > maxPeak) maxPeak = abs;
  }
  clipBadge = maxPeak >= 0.985 ? "🔴 Saturó (0 dB)" : "🟢 Limpio";
} catch (e) {}

      const url = URL.createObjectURL(finalBlob);
      const audioEl = new Audio(url);
      audioEl.preload = "auto";
      audioEl.onended = () => renderMicClips();

      const takeNum = state.micClips.length + state.importedAudioTracks.length + 1;
      const takeName = `${currentMicTakePrefix} - Toma #${takeNum}`;

      state.micClips.push({
       id: Date.now(),
        name: takeName,
        qualityBadge: clipBadge,
        url,
        arrayBuffer: finalArrBuf,
        audioEl,
        volume: 0.9,
        muted: false,
        solo: false,
        markers: [...currentMicMarkers]
      });

      renderMicClips();
      if (statusEl) statusEl.textContent = `✅ Lista: "${takeName}" ${shouldNormalize ? "(Normalizada)" : ""}`;
      showToast(`🎙 Toma guardada: ${takeName}`);
    };

    micRecorder.start(1000);
    document.getElementById("btn-mic-rec").disabled = true;
    document.getElementById("btn-mic-stop").disabled = false;

    const retakeBtn = document.getElementById("btn-mic-retake");
    if (retakeBtn) retakeBtn.disabled = false;

    const monitorBg = document.getElementById("mic-modal-monitor")?.checked ?? true;
    if (monitorBg) {
      state.currentStep = 0;
      syncAndPlayImportedAudios();
    }

    micDurationTimer = setInterval(() => {
      micElapsedSeconds++;
      const statusEl = document.getElementById("mic-status-bar");
      const m = String(Math.floor(micElapsedSeconds / 60)).padStart(2, "0");
      const s = String(micElapsedSeconds % 60).padStart(2, "0");

      if (micMaxSeconds > 0) {
        const remaining = Math.max(0, micMaxSeconds - micElapsedSeconds);
        const remPct = (remaining / micMaxSeconds) * 100;
        const rm = String(Math.floor(remaining / 60)).padStart(2, "0");
        const rs = String(remaining % 60).padStart(2, "0");

        if (statusEl) statusEl.textContent = `🔴 REC ${m}:${s} • Resta ${rm}:${rs} (${Math.ceil(remPct)}%)`;

        if (remPct <= 1 && !micAlertsTriggered.p1) {
          micAlertsTriggered.p1 = true;
          triggerMicTimeWarning("⚠️ ¡QUEDA SOLO 1% DEL TIEMPO! Finalizando en segundos...", "#d94e4e");
        } else if (remPct <= 5 && !micAlertsTriggered.p5) {
          micAlertsTriggered.p5 = true;
          triggerMicTimeWarning("🚨 ¡ATENCIÓN! Resta solo un 5% del tiempo máximo", "#d94e4e");
        } else if (remPct <= 10 && !micAlertsTriggered.p10) {
          micAlertsTriggered.p10 = true;
          triggerMicTimeWarning("🟠 Aviso: Resta un 10% del tiempo estimado", "#c85a32");
        } else if (remPct <= 20 && !micAlertsTriggered.p20) {
          micAlertsTriggered.p20 = true;
          triggerMicTimeWarning("🟡 Aviso: Resta un 20% del tiempo de grabación", "#e88d38");
        }

        if (remaining <= 0) {
          stopMicRecording();
        }
      } else {
        if (statusEl) statusEl.textContent = `🔴 REC ${m}:${s} (Modo libre • Memoria OK)`;
      }
    }, 1000);
  } catch (err) {
    if (quickBtn) quickBtn.disabled = false;
    showToast("⚠ No se pudo acceder al micrófono. Revisa los permisos.");
  }
}

function triggerMicTimeWarning(msg, bgColor) {
  const warnBanner = document.getElementById("mic-warning-banner");
  if (warnBanner) {
    warnBanner.textContent = msg;
    warnBanner.style.background = bgColor;
    warnBanner.style.color = "#fff";
    warnBanner.classList.remove("hidden");
  }
  showToast(msg);
}

function stopMicRecording() {
  const markBtn = document.getElementById("btn-mic-mark");
  if (markBtn) markBtn.disabled = true;
  const quickBtn = document.getElementById("btn-mic-quick");
  if (quickBtn) quickBtn.disabled = false;

  clearInterval(micDurationTimer);
  if (micRecorder && micRecorder.state !== "inactive") {
    micRecorder.stop();
    micRecorder.stream.getTracks().forEach(t => t.stop());
  }
  stopLiveVocalReverbMonitor();
  stopMicPreviewMeter();
  document.getElementById("mic-live-meter-wrap")?.classList.add("hidden");
  pauseImportedAudios();
  document.getElementById("btn-mic-rec").disabled = false;
  document.getElementById("btn-mic-stop").disabled = true;
  restoreTracksMuteAfterMicRecord();
}

function toggleMicClipPlayPause(id) {
  const clip = state.micClips.find(c => c.id === id);
  if (!clip || !clip.audioEl) return;
  if (clip.audioEl.paused) {
    clip.audioEl.volume = clip.volume;
    clip.audioEl.play().catch(() => {});
  } else {
    clip.audioEl.pause();
  }
  renderMicClips();
}

function stopMicClipPlayback(id) {
  const clip = state.micClips.find(c => c.id === id);
  if (!clip || !clip.audioEl) return;
  clip.audioEl.pause();
  clip.audioEl.currentTime = 0;
  renderMicClips();
}

async function startInstantQuickIdeaRec() {
  if (micRecorder && micRecorder.state === "recording") return;
  currentMicTakePrefix = "⚡ Idea Rápida";
  micMaxSeconds = 300;
  initAudioEngine();
  startMicPreviewMeter();
  document.getElementById("mic-live-meter-wrap")?.classList.remove("hidden");
  showToast("⚡ Rec idea al instante... Pulsa ⏹ Stop al terminar.");
  await beginActualMicCapture();
}

async function trimSilenceFromMicClip(id) {
  const clip = state.micClips.find(c => c.id === id);
  if (!clip || !clip.arrayBuffer) return;

  try {
    initAudioEngine();
    showToast("✂ Recortando silencios de inicio y fin...");
    const decoded = await audioCtx.decodeAudioData(clip.arrayBuffer.slice(0));
    const sr = decoded.sampleRate;
    const ch0 = decoded.getChannelData(0);

    let peak = 0;
    for (let i = 0; i < ch0.length; i++) {
      const abs = Math.abs(ch0[i]);
      if (abs > peak) peak = abs;
    }
    const thresh = Math.max(0.008, peak * 0.03);

    let startSample = 0;
    for (let i = 0; i < ch0.length; i++) {
      if (Math.abs(ch0[i]) >= thresh) {
        startSample = Math.max(0, i - Math.floor(sr * 0.02));
        break;
      }
    }

    let endSample = ch0.length - 1;
    for (let i = ch0.length - 1; i >= startSample; i--) {
      if (Math.abs(ch0[i]) >= thresh) {
        endSample = Math.min(ch0.length - 1, i + Math.floor(sr * 0.05));
        break;
      }
    }

    const newLen = Math.max(Math.floor(sr * 0.1), endSample - startSample);
    const trimmedBuf = audioCtx.createBuffer(decoded.numberOfChannels, newLen, sr);

    for (let ch = 0; ch < decoded.numberOfChannels; ch++) {
      const src = decoded.getChannelData(ch);
      const dst = trimmedBuf.getChannelData(ch);
      for (let i = 0; i < newLen; i++) {
        dst[i] = src[startSample + i] || 0;
      }
    }

    const wavBlob = audioBufferToWav(trimmedBuf, 16);
    if (clip.audioEl) clip.audioEl.pause();
    if (clip.url) URL.revokeObjectURL(clip.url);

    clip.url = URL.createObjectURL(wavBlob);
    clip.arrayBuffer = await wavBlob.arrayBuffer();
    clip.audioEl = new Audio(clip.url);
    clip.audioEl.preload = "auto";
    clip.audioEl.onended = () => renderMicClips();

    if (!clip.name.includes("✂")) clip.name = `${clip.name} ✂`;
    renderMicClips();
    showToast(`✅ Silencios recortados (${(newLen / sr).toFixed(1)}s limpios)`);
  } catch (err) {
    showToast("⚠ No se pudo recortar este audio.");
  }
}

function renderMicClips() {
  const box = document.getElementById("mic-clips-container");
  if (!box) return;
  const anySolo = isAnyTrackSoloed();

  box.innerHTML = state.micClips.map(c => {
    const isPlayingClip = c.audioEl && !c.audioEl.paused && !c.audioEl.ended;
    const isEffectivelyMuted = c.muted || (anySolo && !c.solo);

    return `
    <div class="mic-clip-item" style="opacity:${isEffectivelyMuted ? "0.52" : "1"}; flex-wrap:wrap; gap:0.35rem;">
      <div><strong>${c.name}</strong> ${c.qualityBadge ? `<span class="inst-badge" style="font-size:0.68rem;">${c.qualityBadge}</span>` : ""}</div>
            ${Array.isArray(c.takes) && c.takes.length > 1 ? `
        <div style="width:100%; display:flex; gap:0.25rem; flex-wrap:wrap; margin-top:0.2rem;">
          ${c.takes.map((tk, tIdx) => `
            <button class="btn-xs ${tIdx === (c.activeTakeIdx || 0) ? "btn-primary-warm" : "btn-secondary-warm"}"
              onclick="switchMicClipTake(${c.id}, ${tIdx})" title="Seleccionar esta toma">
              ${tIdx === (c.activeTakeIdx || 0) ? "★ " : ""}Toma ${tIdx + 1}
            </button>
          `).join("")}
        </div>` : ""}

      ${Array.isArray(c.markers) && c.markers.length > 0 ? `<div style="width:100%; display:flex; gap:0.25rem; flex-wrap:wrap; margin-top:0.2rem;">${c.markers.map(mk => `<button class="btn-xs btn-secondary-warm" onclick="jumpMicClipToMarker(${c.id}, ${mk.sec})">🚩 ${mk.label}</button>`).join("")}</div>` : ""}
      <div style="display:flex; gap:0.25rem; flex-wrap:wrap; align-items:center;">
        <button class="btn-xs btn-secondary-warm" onclick="toggleMicClipPlayPause(${c.id})" title="${isPlayingClip ? "Pause" : "Reproducir"}">
          ${isPlayingClip ? "⏸" : "▶"}
        </button>
        <button class="btn-xs btn-secondary-warm" onclick="stopMicClipPlayback(${c.id})" title="Detener e ir al inicio">⏹</button>
        <button class="btn-xs btn-secondary-warm" onclick="recordAdditionalTakeForClip(${c.id})" title="Rec otra toma alternativa dentro de este mismo clip">+ Toma</button>
        <button class="btn-xs btn-secondary-warm desktop-only-btn" onclick="openWaveEditorForTrack('mic', ${c.id})" title="Abrir Editor de Onda Pro (Sound Forge / Cool Edit)">🎛 Editor</button>
        <button class="btn-xs btn-secondary-warm" onclick="trimSilenceFromMicClip(${c.id})" title="Recortar silencios de inicio y fin">✂</button>
        <button class="btn-xs btn-secondary-warm" onclick="applyVocalAutoTuneToMicClip(${c.id})" title="Aplicar Auto-Tune modificable a esta grabación de voz">🎯</button>
        <button class="btn-xs btn-primary-warm" onclick="promoteMicClipToTrack(${c.id})" title="Subir a la lista de pistas con volumen">+ Pista</button>
        <button class="btn-xs btn-secondary-warm" onclick="sendMicClipToCloudForPc(${c.id})" title="Enviar toma a tu computador vía Render">☁️</button>
        <button class="ms-btn ${c.muted ? "mute-on" : ""}" onclick="toggleMicClipMute(${c.id})" title="Mute (M)">M</button>
        <button class="ms-btn ${c.solo ? "solo-on" : ""}" onclick="toggleMicClipSolo(${c.id})" title="Solo (S)">S</button>
        <a class="btn-xs btn-secondary-warm" href="${c.url}" download="${c.name}.wav" title="Descargar toma">⬇</a>
        <button class="ms-btn" onclick="deleteMicClip(${c.id})" title="Eliminar grabación">✕</button>
      </div>
    </div>`;
  }).join("");
}

function promoteMicClipToTrack(id) {
  const clip = state.micClips.find(c => c.id === id);
  if (!clip) return;
  if (clip.audioEl) clip.audioEl.pause();

  const audioEl = new Audio(clip.url);
  audioEl.preload = "auto";

  state.importedAudioTracks.push({
    id: Date.now() + Math.floor(Math.random() * 9999),
    name: clip.name,
    url: clip.url,
    arrayBuffer: clip.arrayBuffer.slice(0),
    audioEl,
    volume: 0.85,
    muted: clip.muted,
    solo: clip.solo
  });

  state.micClips = state.micClips.filter(c => c.id !== id);
  renderMicClips();
  renderImportedAudioList();
  refreshLiveAudioMuting();
  showToast(`🎚 "${clip.name}" subida como pista con Volumen, Mute y Solo`);
}

function toggleMicClipMute(id) {
  const clip = state.micClips.find(c => c.id === id);
  if (!clip) return;
  clip.muted = !clip.muted;
  if (clip.muted && clip.solo) clip.solo = false;
  refreshLiveAudioMuting();
  renderMicClips();
  renderTracksTCP();
  renderImportedAudioList();
}

function toggleMicClipSolo(id) {
  const clip = state.micClips.find(c => c.id === id);
  if (!clip) return;
  clip.solo = !clip.solo;
  if (clip.solo && clip.muted) clip.muted = false;
  refreshLiveAudioMuting();
  renderMicClips();
  renderTracksTCP();
  renderImportedAudioList();
}

function deleteMicClip(id) {
  const clip = state.micClips.find(c => c.id === id);
  if (clip) {
    if (clip.audioEl) clip.audioEl.pause();
    if (clip.url) URL.revokeObjectURL(clip.url);
  }
  state.micClips = state.micClips.filter(c => c.id !== id);
  renderMicClips();
  const statusBar = document.getElementById("mic-status-bar");
  if (statusBar && state.micClips.length === 0) {
    statusBar.textContent = "Micrófono listo";
  }
  showToast("🗑 Grabación de micrófono eliminada");
}

function addLiveMicMarker() {
  if (!micRecorder || micRecorder.state !== "recording") return;
  const sec = micElapsedSeconds;
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  const label = `${m}:${s}`;
  currentMicMarkers.push({ sec, label });
  showToast(`🚩 Momento marcado en ${label}`);
}

function jumpMicClipToMarker(clipId, targetSec) {
  const clip = state.micClips.find(c => c.id === clipId);
  if (!clip || !clip.audioEl) return;
  clip.audioEl.currentTime = Math.max(0, targetSec);
  clip.audioEl.volume = clip.volume;
  clip.audioEl.play().catch(() => {});
  renderMicClips();
}

async function sendMicClipToCloudForPc(clipId) {
  const clip = state.micClips.find(c => c.id === clipId);
  if (!clip || !clip.arrayBuffer) return;

  try {
    showToast("☁️ Enviando toma a tu nube Render para abrir en PC...");
    const blob = new Blob([clip.arrayBuffer], { type: "audio/wav" });
    const reader = new FileReader();
    reader.onload = async () => {
      const payload = {
        titulo: `[Móvil] ${clip.name}`,
        autor: "Grabadora Portátil",
        bpm: state.bpm,
        scale: state.scale,
        tracks: [],
        mobileAudioDataUrl: reader.result,
        markers: clip.markers || []
      };
      const res = await fetch(`${BACKEND_URL}/api/comunidad/sesiones`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Error al subir");
      showToast(`✅ "${clip.name}" enviada. ¡Pulsa '📥 Toma Móvil' en tu PC!`);
    };
    reader.readAsDataURL(blob);
  } catch (e) {
    showToast("⚠ No se pudo enviar a Render. Revisa tu conexión.");
  }
}

async function fetchLatestMobileTakeFromCloud() {
  try {
    showToast("⏳ Buscando tomas enviadas desde tu teléfono...");
    const res = await fetch(`${BACKEND_URL}/api/comunidad/sesiones`);
    const data = await res.json();
    const mobileSessions = (data.sesiones || []).filter(s => s.mobileAudioDataUrl);

    if (mobileSessions.length === 0) {
      return showToast("📭 No hay tomas móviles pendientes en la nube.");
    }

    const latest = mobileSessions[0];
    const audioRes = await fetch(latest.mobileAudioDataUrl);
    const arrBuf = await audioRes.arrayBuffer();
    const blob = new Blob([arrBuf], { type: "audio/wav" });
    const url = URL.createObjectURL(blob);
    const audioEl = new Audio(url);
    audioEl.preload = "auto";
    audioEl.onended = () => renderMicClips();

    state.micClips.push({
      id: Date.now(),
      name: latest.titulo || "Toma desde Teléfono",
      url,
      arrayBuffer: arrBuf,
      audioEl,
      volume: 0.9,
      muted: false,
      solo: false,
      markers: latest.markers || []
    });

    renderMicClips();
    showToast(`📥 Recibida: "${latest.titulo}"`);
  } catch (e) {
    showToast("⚠ Error al conectar con Render.");
  }
}

async function importLocalAudioFiles(fileList) {
  if (!fileList || fileList.length === 0) return;
  for (const file of Array.from(fileList)) {
    const url = URL.createObjectURL(file);
    const arrayBuffer = await file.arrayBuffer();
    const audioEl = new Audio(url);
    audioEl.preload = "auto";
    state.importedAudioTracks.push({
      id: Date.now() + Math.floor(Math.random() * 9999),
      name: file.name,
      url,
      arrayBuffer,
      audioEl,
      volume: 0.80,
      muted: false,
      solo: false
    });
  }
  renderImportedAudioList();
  showToast(`📂 ${fileList.length} pista(s) de audio importada(s)`);
}

function isAnyTrackSoloed() {
  return state.tracks.some(t => t.solo) ||
         state.importedAudioTracks.some(a => a.solo) ||
         state.micClips.some(c => c.solo);
}

function refreshLiveAudioMuting() {
  const anySolo = isAnyTrackSoloed();
  state.importedAudioTracks.forEach(item => {
    const effectivelyMuted = item.muted || (anySolo && !item.solo);
    item.audioEl.muted = effectivelyMuted;
    item.audioEl.volume = item.volume;
  });
  state.micClips.forEach(clip => {
    if (clip.audioEl) {
      const effectivelyMuted = clip.muted || (anySolo && !clip.solo);
      clip.audioEl.muted = effectivelyMuted;
      clip.audioEl.volume = clip.volume;
    }
  });
}

async function generateWaveformPeaks(arrayBuffer, numBars = 64) {
  try {
    initAudioEngine();
    const decoded = await audioCtx.decodeAudioData(arrayBuffer.slice(0));
    const ch = decoded.getChannelData(0);
    const blockSize = Math.max(1, Math.floor(ch.length / numBars));
    const peaks = [];
    for (let i = 0; i < numBars; i++) {
      let max = 0;
      const start = i * blockSize;
      const end = Math.min(ch.length, start + blockSize);
      for (let j = start; j < end; j += 8) {
        const abs = Math.abs(ch[j]);
        if (abs > max) max = abs;
      }
      peaks.push(Math.max(0.08, Math.min(1, max)));
    }
    return peaks;
  } catch (e) {
    return Array.from({ length: numBars }, () => 0.25);
  }
}

function drawTrackWaveformCanvas(canvasId, peaks, progressRatio = 0) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !Array.isArray(peaks)) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const barW = w / peaks.length;
  peaks.forEach((p, idx) => {
    const barH = Math.max(2, p * (h - 4));
    const x = idx * barW;
    const y = (h - barH) / 2;
    ctx.fillStyle = (idx / peaks.length) <= progressRatio ? "#8ee0aa" : "#e88d38";
    ctx.fillRect(x + 0.5, y, Math.max(1, barW - 1), barH);
  });
}

function seekImportedAudioByClick(event, id) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item || !item.audioEl || !isFinite(item.audioEl.duration)) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const targetSec = ratio * item.audioEl.duration;
  item.audioEl.currentTime = targetSec;
  if (item.audioEl.paused) {
    item.audioEl.play().catch(() => {});
  }
  drawTrackWaveformCanvas(`wave-imp-${id}`, item.peaks, ratio);
  showToast(`⏩ Saltando a ${targetSec.toFixed(1)}s en "${item.name}"`);
}

function updateImportedAudioOffsetMs(id, msVal) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item) return;
  item.offsetMs = Number(msVal) || 0;
  showToast(`↔ Ajuste de tiempo en "${item.name}": ${item.offsetMs >= 0 ? "+" : ""}${item.offsetMs} ms`);
}

function renderImportedAudioList() {
  const container = document.getElementById("imported-audio-list");
  if (!container) return;
  const anySolo = isAnyTrackSoloed();

  container.innerHTML = state.importedAudioTracks.map(item => {
    const isEffectivelyMuted = item.muted || (anySolo && !item.solo);
    const offsetMs = item.offsetMs || 0;
    return `
    <div class="mic-clip-item" style="flex-direction:column; align-items:stretch; gap:0.35rem; margin-top:0.45rem; opacity:${isEffectivelyMuted ? "0.52" : "1"}; padding:0.45rem;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:135px; font-weight:600;" title="${item.name}">🎵 ${item.name}</span>
        <div style="display:flex; gap:0.25rem;">
                  <button class="ms-btn desktop-only-btn" onclick="openWaveEditorForTrack('imported', ${item.id})" title="Abrir Editor de Onda Pro (Sound Forge / Cool Edit)">🎛</button>
                  <button class="ms-btn" onclick="applySmoothFadeInOut(${item.id})" title="Aplicar Fade In y Fade Out suave (50 ms)">📐</button>
                  <button class="ms-btn" onclick="duplicateTrackWideStereo(${item.id})" title="Efecto Estéreo Ancho: Pone original en L 0.6 y crea copia en R 0.6 + 15 ms">👯</button>
                  <button class="ms-btn" onclick="normalizeSingleImportedTrack(${item.id})" title="Normalizar volumen óptimo de esta pista (REAPER Normalize)">📏</button>
          <button class="ms-btn ${item.phaseInverted ? "mute-on" : ""}" onclick="toggleImportedAudioPhase(${item.id})" title="Invertir Fase / Polaridad (Ø)">Ø</button>  
        <button class="ms-btn ${item.muted ? "mute-on" : ""}" onclick="toggleImportedAudioMute(${item.id})" title="Mute (M)">M</button>
          <button class="ms-btn ${item.solo ? "solo-on" : ""}" onclick="toggleImportedAudioSolo(${item.id})" title="Solo (S)">S</button>
          <button class="ms-btn" onclick="removeImportedAudio(${item.id})" title="Quitar">✕</button>
        </div>
      </div>

      <!-- FORMA DE ONDA REAL CLICABLE -->
      <canvas id="wave-imp-${item.id}" width="220" height="26" onclick="seekImportedAudioByClick(event, ${item.id})"
        style="width:100%; height:26px; background:#0d0b0a; border:1px solid var(--border-warm); border-radius:4px; cursor:pointer;"
        title="Haz clic en cualquier punto de la onda para saltar allí"></canvas>

      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.4rem; font-size:0.7rem; color:var(--text-muted);">
        <span>Vol:</span>
        <input type="range" min="0" max="1" step="0.05" value="${item.volume}" oninput="setImportedAudioVolume(${item.id}, this.value)" style="flex:1; accent-color:var(--amber-primary);" />
        <label title="Compensar retraso de grabación (-200 a +200 ms)">↔ ms:
          <input type="number" min="-200" max="200" step="10" value="${offsetMs}" onchange="updateImportedAudioOffsetMs(${item.id}, this.value)"
            style="width:46px; padding:0.1rem 0.2rem; font-size:0.68rem; background:var(--bg-deep); color:var(--text-main); border:1px solid var(--border-warm); border-radius:3px;" />
        </label>
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.4rem; font-size:0.7rem; color:var(--text-muted);">
        <span>Pan:</span>
        <input type="range" min="-1" max="1" step="0.1" value="${item.pan || 0}"
          oninput="setImportedAudioPan(${item.id}, this.value)"
          ondblclick="this.value=0; setImportedAudioPan(${item.id}, 0);"
          style="flex:1; accent-color:var(--sage-green);" title="Paneo Estéreo (Doble clic: Centro)" />
        <span id="imp-pan-label-${item.id}" class="mono-badge" style="min-width:44px; text-align:right; font-size:0.68rem;">
          ${(item.pan || 0) === 0 ? "Centro" : ((item.pan || 0) < 0 ? `L ${Math.abs(item.pan)}` : `R ${item.pan}`)}
        </span>
      </div>

    </div>`;
  }).join("");

  // Dibujar formas de onda en cada canvas recién creado
  state.importedAudioTracks.forEach(async (item) => {
    if (!item.peaks && item.arrayBuffer) {
      item.peaks = await generateWaveformPeaks(item.arrayBuffer, 64);
    }
    const ratio = (item.audioEl && isFinite(item.audioEl.duration) && item.audioEl.duration > 0)
      ? item.audioEl.currentTime / item.audioEl.duration
      : 0;
    drawTrackWaveformCanvas(`wave-imp-${item.id}`, item.peaks, ratio);
  });
}

function toggleImportedAudioMute(id) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item) return;
  item.muted = !item.muted;
  if (item.muted && item.solo) item.solo = false;
  refreshLiveAudioMuting();
  renderTracksTCP();
  renderImportedAudioList();
}

function toggleImportedAudioSolo(id) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item) return;
  item.solo = !item.solo;
  if (item.solo && item.muted) item.muted = false;
  refreshLiveAudioMuting();
  renderTracksTCP();
  renderImportedAudioList();
}

function setImportedAudioVolume(id, val) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item) return;
  item.volume = Number(val);
  item.audioEl.volume = item.volume;
}

function removeImportedAudio(id) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (item) {
    item.audioEl.pause();
    URL.revokeObjectURL(item.url);
  }
  state.importedAudioTracks = state.importedAudioTracks.filter(a => a.id !== id);
  refreshLiveAudioMuting();
  renderTracksTCP();
  renderImportedAudioList();
}

function syncAndPlayImportedAudios() {
  const stepSec = 60 / state.bpm / 4;
  const targetTime = state.currentStep * stepSec;
  refreshLiveAudioMuting();

  const playMedia = (el, offsetMs = 0) => {
    if (!el) return;
    const adjustedStart = Math.max(0, targetTime - (offsetMs / 1000));
    const delayStartMs = offsetMs > 0 && targetTime === 0 ? offsetMs : 0;

    setTimeout(() => {
      if (isFinite(el.duration) && adjustedStart < el.duration) {
        el.currentTime = adjustedStart;
        el.play().catch(() => {});
      } else if (!isFinite(el.duration)) {
        el.play().catch(() => {});
      }
    }, delayStartMs);
  };

  state.importedAudioTracks.forEach(item => playMedia(item.audioEl, item.offsetMs || 0));
  state.micClips.forEach(clip => playMedia(clip.audioEl, clip.offsetMs || 0));
}

function pauseImportedAudios() {
  state.importedAudioTracks.forEach(item => item.audioEl.pause());
  state.micClips.forEach(clip => { if (clip.audioEl) clip.audioEl.pause(); });
  renderMicClips();
  renderImportedAudioList();
}

function stopAndResetImportedAudios() {
  state.importedAudioTracks.forEach(item => {
    item.audioEl.pause();
    item.audioEl.currentTime = 0;
  });
  state.micClips.forEach(clip => {
    if (clip.audioEl) {
      clip.audioEl.pause();
      clip.audioEl.currentTime = 0;
    }
  });
  renderMicClips();
  renderImportedAudioList();
}

// 13. EXPORTACIÓN MAESTRA WAV OFFLINE (16-BIT PCM + COLA DE 2s)
function generateGrooveForCurrentTracks(isVariation = false) {
  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Pentatónica Menor"];
  const scaleIntervals = Array.from(scaleObj.intervals);
  if (scaleIntervals.length === 0) scaleIntervals.push(0, 3, 5, 7, 10);

  const isCompound68 = state.timeSignature === "6/8" || state.timeSignature === "3/4";
  const isOdd78 = state.timeSignature === "7/8";
  const stepUnit = isCompound68 ? 3 : 4; // Acento ternario en 6/8 vs binario en 4/4

  state.tracks.forEach((track, idx) => {
    const inst = state.catalog.instrumentos.find(i => i.id === track.instrumentId) || state.catalog.instrumentos;
    const rootMidi = noteNameToMidi(inst?.nota_raiz || "C3");
    const isPerc = ["drum_deep", "drum_slap", "udu_pot"].includes(inst?.timbre);
    track.notes = [];

    for (let step = 0; step < state.totalSteps; step += (isCompound68 ? 3 : 2)) {
      if (isPerc || idx === 1) {
        // Patrón rítmico adaptado al compás (6/8 ternario, 7/8 asimétrico, 4/4 binario)
        const isAccent = isCompound68 ? (step % 6 === 0 || step % 6 === 3) : isOdd78 ? (step % 14 === 0 || step % 14 === 6 || step % 14 === 10) : (step % 4 === 0);
        if (isAccent || (isVariation && Math.random() > 0.65)) {
          const offset = (step % (stepUnit * 2) === stepUnit) ? 5 : 0;
          track.notes.push({ midi: rootMidi + offset, step, len: 1 });
        }
      } else if (idx === 0) {
        // Melodía principal en la escala activa
        if (step % stepUnit === 0 || (isVariation && Math.random() > 0.55)) {
          const degIdx = isVariation
            ? Math.floor(Math.random() * scaleIntervals.length)
            : Math.floor(step / stepUnit) % scaleIntervals.length;
          const octBoost = (isVariation && Math.random() > 0.8) ? 12 : 0;
          track.notes.push({ midi: rootMidi + scaleIntervals[degIdx] + octBoost, step, len: isCompound68 ? 3 : 2 });
        }
      } else {
        // Bajo / Bordón grave
        const bassCycle = stepUnit * 2;
        if (step % bassCycle === 0 || (isVariation && step % bassCycle === stepUnit && Math.random() > 0.5)) {
          const deg = (step % (bassCycle * 2) === bassCycle && scaleIntervals.length > 2) ? scaleIntervals[2] : 0;
          track.notes.push({ midi: rootMidi + deg, step, len: stepUnit });
        }
      }
    }
  });

  renderPianoRoll();
  if (isVariation) showToast(`🎲 Nuevo Groove (${state.timeSignature}) generado`);
}

function buildOfflineImpulse(ctx, durationSec, decayRate) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * durationSec);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decayRate);
    }
  }
  return impulse;
}

function openExportModal() {
  if (!isUserAuthenticated()) {
    openAuthModal("🔒 Ingresa tu correo autorizado para Exportar Master.");
    return;
  }
  ensureExportCodecsLoaded();
  const statusEl = document.getElementById("export-progress-status");
  if (statusEl) statusEl.textContent = "";
  const modal = document.getElementById("export-master-modal");
  if (modal) modal.classList.remove("hidden");
}

function closeExportModal() {
  document.getElementById("export-master-modal")?.classList.add("hidden");
}

async function renderProjectOfflineBuffer(targetSampleRate = 44100) {
  const totalNotes = state.tracks.reduce((sum, t) => sum + t.notes.length, 0);
  const activeMicClips = state.micClips.filter(c => !c.muted && c.arrayBuffer);
  if (totalNotes === 0 && state.importedAudioTracks.length === 0 && activeMicClips.length === 0) {
    generateGrooveForCurrentTracks(false);
  }

  const stepSec = 60 / state.bpm / 4;
  const seqDuration = (state.totalSteps * stepSec) + 2.5;
  const anySolo = isAnyTrackSoloed();
  const activeImported = state.importedAudioTracks.filter(a => !a.muted && (!anySolo || a.solo));

  let maxAudioDuration = seqDuration;
  activeImported.forEach(a => {
    if (isFinite(a.audioEl.duration) && a.audioEl.duration > maxAudioDuration) {
      maxAudioDuration = Math.min(a.audioEl.duration + 1.5, 300);
    }
  });

  const offlineCtx = new OfflineAudioContext(2, Math.ceil(maxAudioDuration * targetSampleRate), targetSampleRate);
  const fxBus = offlineCtx.createGain();
  fxBus.gain.value = 1.0;

  const limiter = offlineCtx.createDynamicsCompressor();
  limiter.threshold.value = -0.3;
  limiter.knee.value = 0.0;
  limiter.ratio.value = 20.0;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.08;

  const masterOutGain = offlineCtx.createGain();
  masterOutGain.gain.value = (Number(document.getElementById("master-volume")?.value || 90)) / 100;

  fxBus.connect(limiter);

    const revMix = Number(document.getElementById("fx-reverb-mix")?.value || 0) / 100;
  if (revMix > 0) {
    const revSpace = document.getElementById("fx-reverb-space")?.value || "Sala";
    const spaceMap = {
      "Sala": [1.2, 3.0],
      "EstudioMadera": [0.9, 3.6],
      "Ruka": [1.1, 3.4],
      "Templo": [3.2, 1.8],
      "TemploAndino": [3.6, 1.7],
      "Cueva": [2.6, 2.0],
      "CamaraMegalitica": [2.9, 1.9],
      "BosqueNativo": [1.8, 2.8],
      "ValleElqui": [3.4, 2.1],
      "Canon": [4.2, 1.4],
      "Cañón": [4.2, 1.4],
      "DesiertoAtacama": [2.2, 2.6],
      "Catedral": [4.8, 1.3]
    };
    const [dur, dec] = spaceMap[revSpace] || [1.5, 2.5];
    const offlineConv = offlineCtx.createConvolver();
    offlineConv.buffer = buildOfflineImpulse(offlineCtx, dur, dec);
    const offlineRevGain = offlineCtx.createGain();
    offlineRevGain.gain.value = revMix;
    fxBus.connect(offlineConv);
    offlineConv.connect(offlineRevGain);
    offlineRevGain.connect(limiter);
  }

  const delDiv = document.getElementById("fx-delay-div")?.value || "off";
  const delMix = Number(document.getElementById("fx-delay-mix")?.value || 0) / 100;
  if (delDiv !== "off" && delMix > 0) {
    const mult = delDiv === "1/4" ? 1 : delDiv === "1/8" ? 0.5 : 0.75;
    const offlineDelay = offlineCtx.createDelay(2.0);
    offlineDelay.delayTime.value = (60 / state.bpm) * mult;
    const offlineFb = offlineCtx.createGain();
    offlineFb.gain.value = 0.35;
    const offlineDelGain = offlineCtx.createGain();
    offlineDelGain.gain.value = delMix;

    fxBus.connect(offlineDelay);
    offlineDelay.connect(offlineFb);
    offlineFb.connect(offlineDelay);
    offlineDelay.connect(offlineDelGain);
    offlineDelGain.connect(limiter);
  }

  const echoMix = Number(document.getElementById("fx-echo-mix")?.value || 0) / 100;
  if (echoMix > 0) {
    const offEcho = offlineCtx.createDelay(2.5);
    offEcho.delayTime.value = (60 / state.bpm) * 1.0;
    const offEchoFb = offlineCtx.createGain();
    offEchoFb.gain.value = 0.45;
    const offEchoTone = offlineCtx.createBiquadFilter();
    offEchoTone.type = "lowpass";
    offEchoTone.frequency.value = 2400;
    const offEchoGain = offlineCtx.createGain();
    offEchoGain.gain.value = echoMix;

    fxBus.connect(offEcho);
    offEcho.connect(offEchoTone);
    offEchoTone.connect(offEchoFb);
    offEchoFb.connect(offEcho);
    offEchoTone.connect(offEchoGain);
    offEchoGain.connect(limiter);
  }

    const tapeDrive = Number(document.getElementById("fx-tape-drive")?.value || 0);
  if (tapeDrive > 0) {
    const offTape = offlineCtx.createWaveShaper();
    offTape.curve = makeTapeSaturationCurve(tapeDrive / 10);
    fxBus.disconnect(limiter);
    fxBus.connect(offTape);
    offTape.connect(limiter);
  }

  const shimmerMix = Number(document.getElementById("fx-shimmer-mix")?.value || 0) / 100;
  if (shimmerMix > 0) {
    const offShimConv = offlineCtx.createConvolver();
    offShimConv.buffer = buildShimmerImpulse(offlineCtx, 3.8);
    const offShimFilter = offlineCtx.createBiquadFilter();
    offShimFilter.type = "highpass";
    offShimFilter.frequency.value = 650;
    const offShimGain = offlineCtx.createGain();
    offShimGain.gain.value = shimmerMix * 0.85;

    fxBus.connect(offShimFilter);
    offShimFilter.connect(offShimConv);
    offShimConv.connect(offShimGain);
    offShimGain.connect(limiter);
  }

  limiter.connect(masterOutGain);

  masterOutGain.connect(offlineCtx.destination);

  state.tracks.forEach(track => {
    if (track.muted || (anySolo && !track.solo)) return;
    const inst = state.catalog.instrumentos.find(i => i.id === track.instrumentId) || state.catalog.instrumentos[0];
    const trackDest = createTrackFxChain(offlineCtx, fxBus, track.fx);
    const atVal = track.fx?.autotune || 0;
    track.notes.forEach(n => {
      triggerInstrumentVoice(offlineCtx, trackDest, inst, n.midi, n.step * stepSec, stepSec * (n.len || 1), track.volume, track.pan, atVal);
    });
  });

  for (const clip of activeMicClips) {
    try {
      const decodedMic = await offlineCtx.decodeAudioData(clip.arrayBuffer.slice(0));
      const src = offlineCtx.createBufferSource();
      const g = offlineCtx.createGain();
      src.buffer = decodedMic;
      g.gain.value = clip.volume || 0.9;
      src.connect(g);
      g.connect(fxBus);
      src.start(0);
    } catch (e) {}
  }

  for (const item of activeImported) {
    try {
      const decodedImp = await offlineCtx.decodeAudioData(item.arrayBuffer.slice(0));
      const src = offlineCtx.createBufferSource();
      const g = offlineCtx.createGain();
      src.buffer = decodedImp;
      g.gain.value = item.volume;
   const panNode = offlineCtx.createStereoPanner();
   panNode.pan.value = item.pan || 0;
   src.connect(g);
   g.connect(panNode);
   panNode.connect(limiter);
      const offsetSec = (item.offsetMs || 0) / 1000;
      if (offsetSec >= 0) {
        src.start(offsetSec);
      } else {
        src.start(0, Math.abs(offsetSec));
      }
    } catch (e) {}
  }


  const rawRendered = await offlineCtx.startRendering();
  const applyMastering = document.getElementById("export-auto-mastering-check")?.checked;
  if (!applyMastering) return rawRendered;

  return await applyAcousticAutoMastering(rawRendered);
}

async function applyAcousticAutoMastering(inputBuffer) {
  const sr = inputBuffer.sampleRate;
  const len = inputBuffer.length;
  const mCtx = new OfflineAudioContext(2, len, sr);

  const src = mCtx.createBufferSource();
  src.buffer = inputBuffer;

  // 1. Filtro subsónico 35 Hz (limpia retumbos de bordón/micrófono)
  const subCut = mCtx.createBiquadFilter();
  subCut.type = "highpass";
  subCut.frequency.value = 35;

  // 2. Calidez orgánica en graves-medios (180 Hz, +1.2 dB)
  const bodyWarmth = mCtx.createBiquadFilter();
  bodyWarmth.type = "peaking";
  bodyWarmth.frequency.value = 180;
  bodyWarmth.Q.value = 0.9;
  bodyWarmth.gain.value = 1.2;

  // 3. Aire y claridad acústica (6.5 kHz, +2.2 dB)
  const airShelf = mCtx.createBiquadFilter();
  airShelf.type = "highshelf";
  airShelf.frequency.value = 6500;
  airShelf.gain.value = 2.2;

  // 4. Compresor suave de bus + Limitador final -0.3 dBFS
  const glueComp = mCtx.createDynamicsCompressor();
  glueComp.threshold.value = -14;
  glueComp.knee.value = 8;
  glueComp.ratio.value = 2.5;
  glueComp.attack.value = 0.015;
  glueComp.release.value = 0.18;

  const finalBrickwall = mCtx.createDynamicsCompressor();
  finalBrickwall.threshold.value = -0.3;
  finalBrickwall.knee.value = 0.0;
  finalBrickwall.ratio.value = 20.0;
  finalBrickwall.attack.value = 0.001;
  finalBrickwall.release.value = 0.06;

  src.connect(subCut);
  subCut.connect(bodyWarmth);
  bodyWarmth.connect(airShelf);
  airShelf.connect(glueComp);
  glueComp.connect(finalBrickwall);
  finalBrickwall.connect(mCtx.destination);

  src.start(0);
  const mastered = await mCtx.startRendering();

  // 5. Normalización de sonoridad integrada objetivo ~ -14 LUFS (RMS 0.19)
  return normalizeBufferToTargetRms(mastered, 0.19);
}

function triggerBlobDownload(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

async function executeProfessionalExport(formatKey) {
  const statusEl = document.getElementById("export-progress-status");
  const baseName = `EthnoReaper_${state.bpm}BPM`;

  try {
    if (formatKey === "midi") {
      statusEl.textContent = "⏳ Generando archivo MIDI multipista (.mid)...";
      const midiBlob = buildStandardMidiFile();
      triggerBlobDownload(midiBlob, `${baseName}.mid`);
      statusEl.textContent = "✅ Archivo MIDI (.mid) exportado.";
      showToast("✅ Archivo MIDI (.mid) descargado");
      return;
    }

    const sampleRate = formatKey === "wav24_48" ? 48000 : 44100;
    statusEl.textContent = `⏳ Renderizando audio offline (${sampleRate / 1000} kHz)...`;
    const renderedBuffer = await renderProjectOfflineBuffer(sampleRate);

    if (formatKey === "wav24_48") {
      const blob = audioBufferToWav(renderedBuffer, 24);
      triggerBlobDownload(blob, `${baseName}_24bit_48kHz.wav`);
      statusEl.textContent = "✅ WAV Master 24-bit / 48 kHz descargado.";
    } else if (formatKey === "wav16_44") {
      const blob = audioBufferToWav(renderedBuffer, 16);
      triggerBlobDownload(blob, `${baseName}_16bit_44.1kHz.wav`);
      statusEl.textContent = "✅ WAV Estándar CD 16-bit / 44.1 kHz descargado.";
    } else if (formatKey === "flac24_44") {
      statusEl.textContent = "⏳ Codificando FLAC 24-bit / 44.1 kHz...";
      const blob = await encodeBufferToFlac24(renderedBuffer);
      const ext = blob.type.includes("flac") ? "flac" : "wav";
      triggerBlobDownload(blob, `${baseName}_24bit_44.1kHz.${ext}`);
      statusEl.textContent = "✅ Audio Lossless 24-bit descargado.";
    } else if (formatKey === "ogg_320") {
      statusEl.textContent = "⏳ Codificando OGG Vorbis 320 kbps...";
      const blob = await encodeBufferToOgg320(renderedBuffer);
      triggerBlobDownload(blob, `${baseName}_320kbps.ogg`);
      statusEl.textContent = "✅ OGG Vorbis 320 kbps descargado.";
    } else if (formatKey.startsWith("mp3_")) {
        const kbps = Number(formatKey.split("_")[1]) || 320;
      statusEl.textContent = `⏳ Codificando MP3 ${kbps} kbps...`;
      const blob = encodeBufferToMp3(renderedBuffer, kbps);
      triggerBlobDownload(blob, `${baseName}_${kbps}kbps.mp3`);
      statusEl.textContent = `✅ MP3 ${kbps} kbps descargado.`;
    }
    showToast("✅ Exportación completada (-0.3 dBFS)");
  } catch (err) {
    statusEl.textContent = `⚠ Error al exportar: ${err.message}`;
  }
}

function audioBufferToWav(buffer, bitDepth = 16) {
  const numOfChan = buffer.numberOfChannels;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = numOfChan * bytesPerSample;
  const byteRate = buffer.sampleRate * blockAlign;
  const dataSize = buffer.length * blockAlign;
  const out = new ArrayBuffer(44 + dataSize);
  const view = new DataView(out);
  const channels = [];
  let offset = 0, pos = 0;

  const setUint16 = d => { view.setUint16(pos, d, true); pos += 2; };
  const setUint32 = d => { view.setUint32(pos, d, true); pos += 4; };

  setUint32(0x46464952);
  setUint32(36 + dataSize);
  setUint32(0x45564157);
  setUint32(0x20746d66);
  setUint32(16);
  setUint16(1);
  setUint16(numOfChan);
  setUint32(buffer.sampleRate);
  setUint32(byteRate);
  setUint16(blockAlign);
  setUint16(bitDepth);
  setUint32(0x61746164);
  setUint32(dataSize);

  for (let i = 0; i < numOfChan; i++) channels.push(buffer.getChannelData(i));

  while (offset < buffer.length) {
    for (let i = 0; i < numOfChan; i++) {
      const sample = Math.max(-1, Math.min(1, channels[i][offset]));
      if (bitDepth === 24) {
        const val24 = Math.round(sample < 0 ? sample * 0x800000 : sample * 0x7FFFFF);
        view.setUint8(pos, val24 & 0xFF);
        view.setUint8(pos + 1, (val24 >> 8) & 0xFF);
        view.setUint8(pos + 2, (val24 >> 16) & 0xFF);
        pos += 3;
      } else {
        const val16 = (sample < 0 ? sample * 0x8000 : sample * 0x7FFF) | 0;
        view.setInt16(pos, val16, true);
        pos += 2;
      }
    }
    offset++;
  }
  return new Blob([out], { type: "audio/wav" });
}
function encodeBufferToMp3(buffer, kbps = 320) {
  if (typeof lamejs === "undefined") {
    throw new Error("Librería MP3 no cargada. Verifica tu conexión o usa WAV.");
  }
  const channels = buffer.numberOfChannels;
  const mp3encoder = new lamejs.Mp3Encoder(channels, buffer.sampleRate, kbps);
  const left = buffer.getChannelData(0);
  const right = channels > 1 ? buffer.getChannelData(1) : left;
  const sampleBlockSize = 1152;
  const mp3Data = [];

  const floatTo16 = (arr, start, len) => {
    const out = new Int16Array(len);
    for (let i = 0; i < len; i++) {
      const s = Math.max(-1, Math.min(1, arr[start + i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return out;
  };

  for (let i = 0; i < buffer.length; i += sampleBlockSize) {
    const chunkLen = Math.min(sampleBlockSize, buffer.length - i);
    const leftChunk = floatTo16(left, i, chunkLen);
    const rightChunk = floatTo16(right, i, chunkLen);
    const mp3buf = channels > 1
      ? mp3encoder.encodeBuffer(leftChunk, rightChunk)
      : mp3encoder.encodeBuffer(leftChunk);
    if (mp3buf.length > 0) mp3Data.push(mp3buf);
  }
  const endBuf = mp3encoder.flush();
  if (endBuf.length > 0) mp3Data.push(endBuf);
  return new Blob(mp3Data, { type: "audio/mp3" });
}

async function encodeBufferToFlac24(buffer) {
  if (typeof Flac === "undefined" || !Flac.isReady()) {
    return audioBufferToWav(buffer, 24);
  }
  const channels = buffer.numberOfChannels;
  const encoder = Flac.create_libflac_encoder(buffer.sampleRate, channels, 24, 5, 0, true);
  if (encoder === 0) return audioBufferToWav(buffer, 24);

  const flacChunks = [];
  Flac.init_encoder_stream(encoder, (data) => flacChunks.push(new Uint8Array(data)));

  const interleaved = new Int32Array(buffer.length * channels);
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < channels; ch++) {
      const s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
      interleaved[i * channels + ch] = Math.round(s < 0 ? s * 0x800000 : s * 0x7FFFFF);
    }
  }
  Flac.FLAC__stream_encoder_process_interleaved(encoder, interleaved, buffer.length);
  Flac.FLAC__stream_encoder_finish(encoder);
  Flac.FLAC__stream_encoder_delete(encoder);
  return new Blob(flacChunks, { type: "audio/flac" });
}

function encodeBufferToOgg320(buffer) {
  return new Promise((resolve) => {
    const tempCtx = new AudioContext({ sampleRate: buffer.sampleRate });
    const src = tempCtx.createBufferSource();
    src.buffer = buffer;
    const dest = tempCtx.createMediaStreamDestination();
    src.connect(dest);

    const mime = MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")
      ? "audio/ogg;codecs=opus"
      : "audio/webm;codecs=opus";
    const recorder = new MediaRecorder(dest.stream, { mimeType: mime, audioBitsPerSecond: 320000 });
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
    recorder.onstop = () => {
      tempCtx.close();
      resolve(new Blob(chunks, { type: "audio/ogg" }));
    };

    recorder.start();
    src.start(0);
    src.onended = () => setTimeout(() => recorder.stop(), 100);
  });
}

async function executeStemsExport() {
  const statusEl = document.getElementById("export-progress-status");
  const baseName = `EthnoReaper_${state.bpm}BPM_Stem`;
  const totalNotes = state.tracks.reduce((sum, t) => sum + t.notes.length, 0);
  if (totalNotes === 0) generateGrooveForCurrentTracks(false);

  // Guardar estado actual de Mute/Solo para restaurarlo al terminar
  const backupStates = state.tracks.map(t => ({ id: t.id, muted: t.muted, solo: t.solo }));
  const backupImported = state.importedAudioTracks.map(a => ({ id: a.id, muted: a.muted, solo: a.solo }));

  try {
    // 1. Exportar cada pista de instrumento por separado
    for (let i = 0; i < state.tracks.length; i++) {
      const targetTrack = state.tracks[i];
      if (targetTrack.notes.length === 0) continue;

      statusEl.textContent = `⏳ Renderizando Stem ${i + 1}/${state.tracks.length}: ${targetTrack.name}...`;
      state.tracks.forEach(t => { t.muted = t.id !== targetTrack.id; t.solo = false; });
      state.importedAudioTracks.forEach(a => { a.muted = true; a.solo = false; });

      const stemBuf = await renderProjectOfflineBuffer(48000);
      const wavBlob = audioBufferToWav(stemBuf, 24);
      const safeTrackName = targetTrack.name.replace(/[^a-zA-Z0-9_-]/g, "_");
      triggerBlobDownload(wavBlob, `${baseName}_${i + 1}_${safeTrackName}_24bit.wav`);
      await new Promise(r => setTimeout(r, 250));
    }

    // 2. Exportar también pistas de voz/audio importadas si existen
    state.tracks.forEach(t => { t.muted = true; t.solo = false; });
    for (let j = 0; j < state.importedAudioTracks.length; j++) {
      const targetAudio = state.importedAudioTracks[j];
      statusEl.textContent = `⏳ Renderizando Stem Audio: ${targetAudio.name}...`;
      state.importedAudioTracks.forEach(a => { a.muted = a.id !== targetAudio.id; a.solo = false; });

      const stemBuf = await renderProjectOfflineBuffer(48000);
      const wavBlob = audioBufferToWav(stemBuf, 24);
      const safeAudioName = targetAudio.name.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "_");
      triggerBlobDownload(wavBlob, `${baseName}_Audio_${j + 1}_${safeAudioName}_24bit.wav`);
      await new Promise(r => setTimeout(r, 250));
    }

    statusEl.textContent = "✅ Todos los Stems (24-bit / 48 kHz) exportados.";
    showToast("✅ Stems WAV 24-bit descargados");
  } catch (err) {
    statusEl.textContent = `⚠ Error en Stems: ${err.message}`;
  } finally {
    // Restaurar Mute/Solo originales
    backupStates.forEach(b => {
      const t = state.tracks.find(tr => tr.id === b.id);
      if (t) { t.muted = b.muted; t.solo = b.solo; }
    });
    backupImported.forEach(b => {
      const a = state.importedAudioTracks.find(au => au.id === b.id);
      if (a) { a.muted = b.muted; a.solo = b.solo; }
    });
    refreshLiveAudioMuting();
    renderTracksTCP();
  }
}

function buildStandardMidiFile() {
  const totalNotes = state.tracks.reduce((sum, t) => sum + t.notes.length, 0);
  if (totalNotes === 0) generateGrooveForCurrentTracks(false);

  const tpq = 480;
  const ticksPer16th = tpq / 4;
  const tempoMicros = Math.round(60000000 / state.bpm);

  const writeVarLen = (val) => {
    const bytes = [val & 0x7F];
    let v = val >> 7;
    while (v > 0) {
      bytes.unshift((v & 0x7F) | 0x80);
      v >>= 7;
    }
    return bytes;
  };

  const trackChunks = [];
  const tempoTrack = [
    0x00, 0xFF, 0x51, 0x03,
    (tempoMicros >> 16) & 0xFF, (tempoMicros >> 8) & 0xFF, tempoMicros & 0xFF,
    0x00, 0xFF, 0x2F, 0x00
  ];
  trackChunks.push(tempoTrack);

  state.tracks.forEach((tr, idx) => {
    const ch = idx % 16;
    const events = [];
    tr.notes.forEach(n => {
      const startTick = n.step * ticksPer16th;
      const endTick = startTick + Math.max(1, n.len || 1) * ticksPer16th;
      events.push({ tick: startTick, type: 0x90 | ch, note: n.midi, vel: 100 });
      events.push({ tick: endTick, type: 0x80 | ch, note: n.midi, vel: 0 });
    });
    events.sort((a, b) => a.tick - b.tick);

    const bytes = [];
    let lastTick = 0;
    events.forEach(ev => {
      const delta = Math.max(0, ev.tick - lastTick);
      bytes.push(...writeVarLen(delta), ev.type, ev.note & 0x7F, ev.vel & 0x7F);
      lastTick = ev.tick;
    });
    bytes.push(0x00, 0xFF, 0x2F, 0x00);
    trackChunks.push(bytes);
  });

  const header = [
    0x4D, 0x54, 0x68, 0x64, 0x00, 0x00, 0x00, 0x06,
    0x00, 0x01,
    (trackChunks.length >> 8) & 0xFF, trackChunks.length & 0xFF,
    (tpq >> 8) & 0xFF, tpq & 0xFF
  ];

  const allBytes = [...header];
  trackChunks.forEach(chunk => {
    const len = chunk.length;
    allBytes.push(
      0x4D, 0x54, 0x72, 0x6B,
      (len >> 24) & 0xFF, (len >> 16) & 0xFF, (len >> 8) & 0xFF, len & 0xFF,
      ...chunk
    );
  });

  return new Blob([new Uint8Array(allBytes)], { type: "audio/midi" });
}

// 14. NAVEGACIÓN, ESTILOS MUSICALES, CONEXIÓN RENDER Y MI PANEL
function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.view === viewName));
  document.getElementById(`view-${viewName}`).classList.add("active");
  if (viewName === "studio") setTimeout(renderPianoRoll, 50);
}

function switchEditorTab(tabName) {
  document.querySelectorAll(".editor-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".editor-tab-content").forEach(c => c.classList.remove("active"));
  document.getElementById(`tab-${tabName}`)?.classList.add("active");
  if (tabName === "multitrack" || tabName === "pianoroll") renderPianoRoll();
  if (tabName === "drones") renderDroneVoicesConsole();
  if (tabName === "tuner" && typeof renderProTunerUI === "function") renderProTunerUI();
  if (tabName === "livepads") renderLivePadsView();
}

function toggleShortcutsModal(show) {
  document.getElementById("shortcuts-modal").classList.toggle("hidden", !show);
}

function setLanguage(lang) {
  state.lang = lang;
  const dict = I18N[lang] || I18N.es;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
}

function updateBpm(val) {
  state.bpm = Math.max(40, Math.min(240, Number(val) || 105));
  document.getElementById("bpm-input").value = state.bpm;
  updateMasterFX();
  if (state.isPlaying) startSequencerLoop();
}

function updateGridSnap(val) { state.gridSnap = Number(val); }
function updateSwing(val) { state.swing = Number(val); }
function updateScale(val) { state.scale = val; renderPianoRoll(); showToast(`🎼 Escala activa: ${val}`); }
function updateBaseTuning(val) {
  state.baseTuning = Number(val);
  if (typeof refreshEthnicDronePitch === "function") refreshEthnicDronePitch();
  showToast(`🎛 Afinación La4 = ${val} Hz`);
}
function updateTimeSignature(val) {
  state.timeSignature = val || "4/4";
  renderPianoRoll();
  showToast(`🥁 Compás activo: ${state.timeSignature}`);
}
function renderCatalog() {
  const searchEl = document.getElementById("catalog-search");
if (searchEl && searchEl.value.includes("@")) searchEl.value = "";

const countEl = document.getElementById("hero-inst-count");
if (countEl) countEl.textContent = state.catalog.instrumentos.length;

  const query = (document.getElementById("catalog-search")?.value || "").toLowerCase();
  const cat = document.getElementById("catalog-category-filter")?.value || "ALL";
  const grid = document.getElementById("instruments-grid");
  if (!grid) return;

  const filtered = state.catalog.instrumentos.filter(inst => {
    const matchCat = cat === "ALL" || inst.categoria === cat;
    const matchText = inst.nombre.toLowerCase().includes(query) || (inst.origen_cultural || "").toLowerCase().includes(query);
    return matchCat && matchText;
  });

  filtered.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    grid.innerHTML = filtered.map(inst => {
    const sampleCount = Array.isArray(inst.customSamples) ? inst.customSamples.length : 0;
    const sampleBadge = sampleCount > 0
      ? `<span class="inst-badge" style="background:var(--sage-green); color:#fff;">🎙 ${sampleCount} Sample${sampleCount > 1 ? "s" : ""}</span>`
      : `<span class="inst-badge">${inst.categoria}</span>`;

    return `
    <article class="inst-card">
      <div>
        <div class="inst-card-top"><h4>${inst.nombre}</h4>${sampleBadge}</div>
        <div class="inst-origin">${inst.origen_cultural} • Raíz: ${inst.nota_raiz}</div>
        <p class="inst-desc mt-sm">${inst.descripcion_corta || ""}</p>
      </div>
      <div class="inst-actions" style="gap:0.35rem;">
        <button class="btn-secondary-warm btn-xs" onclick="auditionInstrument(${inst.id})" title="Escuchar nota raíz">🔊 Audicionar</button>
        <button class="btn-secondary-warm btn-xs" onclick="openSamplerModal(${inst.id})" title="Editar contenido, Rec Live o subir notas reales">✏️ Editar / 🎙 Notas</button>
        <button class="btn-primary-warm btn-xs" onclick="sendInstrumentToStudio(${inst.id})" title="Crear pista en el estudio">+ Al Estudio</button>
      </div>
    </article>`;
  }).join("");

}

function renderStylesSelectors() {
  const landingGrid = document.getElementById("landing-styles-grid");
  const studioSelect = document.getElementById("studio-style-select");

  // Asegurar que siempre sea un Array válido
  const rawCatalogStyles = state.catalog?.estilos_musicales;
  const rawDefaultStyles = DEFAULT_SEED_DATA?.estilos_musicales;
  const sourceStyles = Array.isArray(rawCatalogStyles) && rawCatalogStyles.length > 0
    ? rawCatalogStyles
    : (Array.isArray(rawDefaultStyles) ? rawDefaultStyles : Object.values(rawDefaultStyles || {}));

  const sortedStyles = [...sourceStyles]
    .filter(st => st && st.nombre)
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  if (landingGrid) {
    landingGrid.innerHTML = sortedStyles.map(st =>
      `<button class="style-preset-btn" onclick="loadStyleAndOpenStudio(${st.id})"><strong>${st.nombre}</strong><span>${st.bpm_base} BPM • ${st.escala_cuantizacion}</span></button>`
    ).join("");
  }
  if (studioSelect) {
    const currentVal = studioSelect.value;
    studioSelect.innerHTML = `<option value="">-- Elegir Estilo (${sortedStyles.length}) --</option>` +
      sortedStyles.map(st => `<option value="${st.id}">${st.nombre} (${st.bpm_base} BPM)</option>`).join("");
    if (currentVal) studioSelect.value = currentVal;
  }
}

let studioStyleAuditionTimer = null;
let studioStyleAuditionStep = 0;

function previewSelectedStyleInfo(styleId) {
  const st = state.catalog.estilos_musicales.find(s => s.id === Number(styleId));
  if (st) {
    showToast(`🎼 Seleccionado: ${st.nombre} (${st.bpm_base} BPM • ${st.compas || "4/4"} • ${st.escala_cuantizacion})`);
  }
}

function cycleMusicalStyle(direction) {
  const select = document.getElementById("studio-style-select");
  if (!select || select.options.length <= 1) return;
  let nextIdx = select.selectedIndex + direction;
  if (nextIdx < 1) nextIdx = select.options.length - 1;
  if (nextIdx >= select.options.length) nextIdx = 1;
  select.selectedIndex = nextIdx;
  previewSelectedStyleInfo(select.value);
}

function stopAuditionStudioStyle() {
  if (studioStyleAuditionTimer) {
    clearInterval(studioStyleAuditionTimer);
    studioStyleAuditionTimer = null;
  }
  const btn = document.getElementById("btn-audition-studio-style");
  if (btn) {
    btn.textContent = "🔊 Escuchar";
    btn.classList.remove("active-play");
  }
}

function toggleAuditionStudioStyle() {
  if (studioStyleAuditionTimer) {
    stopAuditionStudioStyle();
    return;
  }
  const styleId = Number(document.getElementById("studio-style-select")?.value);
  const st = state.catalog.estilos_musicales.find(s => s.id === styleId);
  if (!st) return showToast("⚠ Elige primero un estilo musical de la lista.");

  initAudioEngine();
  const btn = document.getElementById("btn-audition-studio-style");
  if (btn) {
    btn.textContent = "⏹ Stop Estilo";
    btn.classList.add("active-play");
  }

  const scaleObj = SCALES_MAP[st.escala_cuantizacion] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals);
  const stepSec = 60 / (st.bpm_base || 105) / 4;
  const isTernary = st.compas === "6/8" || st.compas === "3/4";
  studioStyleAuditionStep = 0;

  const instList = (st.plantilla_pistas || ["Quena", "Charango", "Kultrún"]).map(name =>
    state.catalog.instrumentos.find(i => i.nombre.toLowerCase().includes(name.toLowerCase())) || state.catalog.instrumentos
  );

  studioStyleAuditionTimer = setInterval(() => {
    instList.forEach((inst, idx) => {
      const rootMidi = noteNameToMidi(inst?.nota_raiz || "C3");
      let play = false, midi = rootMidi, dur = stepSec * 1.5;
      if (idx === 0) {
        play = studioStyleAuditionStep % (isTernary ? 3 : 4) === 0;
        midi += (intervals[Math.floor(studioStyleAuditionStep / 4) % intervals.length] || 0) + 12;
      } else if (idx === 1) {
        play = studioStyleAuditionStep % 2 === 0;
        midi += intervals[(studioStyleAuditionStep / 2) % intervals.length] || 0;
      } else {
        play = isTernary ? (studioStyleAuditionStep % 3 === 0) : (studioStyleAuditionStep % 4 === 0);
      }
      if (play) triggerInstrumentVoice(audioCtx, autoWahFilter, inst, midi, audioCtx.currentTime, dur, 0.65, idx % 2 === 0 ? -0.2 : 0.2, 0);
    });
    studioStyleAuditionStep = (studioStyleAuditionStep + 1) % 32;
  }, stepSec * 1000);
}

function insertSelectedStyleToProject(replaceAll = false) {
  stopAuditionStudioStyle();
  const styleId = Number(document.getElementById("studio-style-select")?.value);
  if (!styleId) return showToast("⚠ Selecciona primero un estilo musical.");
  applyMusicalStyle(styleId, replaceAll);
}

function applyMusicalStyle(styleId, replaceAll = true) {
  const st = state.catalog.estilos_musicales.find(s => s.id === Number(styleId));
  if (!st) return;
  pushUndoState();
  document.getElementById("studio-style-select").value = st.id;

  if (replaceAll || state.tracks.length === 0) {
    updateBpm(st.bpm_base);
    state.timeSignature = st.compas || "4/4";
    document.getElementById("swing-input").value = st.swing_porcentaje || 0;
    if (SCALES_MAP[st.escala_cuantizacion]) {
      document.getElementById("scale-select").value = st.escala_cuantizacion;
      updateScale(st.escala_cuantizacion);
    }
    state.tracks = [];
  }

  // Calcular duración deseada de la base del estilo
  const stepSec = 60 / state.bpm / 4;
  let desiredSec = Number(document.getElementById("studio-style-duration")?.value || 30);
  if (desiredSec <= 0) {
    desiredSec = 30;
    state.importedAudioTracks.forEach(a => {
      if (a.audioEl && isFinite(a.audioEl.duration) && a.audioEl.duration > desiredSec) desiredSec = a.audioEl.duration;
    });
    state.micClips.forEach(c => {
      if (c.audioEl && isFinite(c.audioEl.duration) && c.audioEl.duration > desiredSec) desiredSec = c.audioEl.duration;
    });
  }
  const targetStepsCount = Math.max(64, Math.ceil(desiredSec / stepSec));

  const createdTracks = [];
  if (Array.isArray(st.plantilla_pistas) && st.plantilla_pistas.length > 0) {
    st.plantilla_pistas.forEach((instName) => {
      const found = state.catalog.instrumentos.find(i => i.nombre.toLowerCase().includes(instName.toLowerCase()));
      const tr = addNewTrack(found ? found.id : null);
      tr.name = `${tr.name} (${st.nombre.split(" ")[0]})`;
      tr.tempoMult = replaceAll ? 1 : Number((st.bpm_base / state.bpm).toFixed(2));
      if (st.roles_pistas && st.roles_pistas[instName]) tr.customRole = st.roles_pistas[instName];
      createdTracks.push(tr);
    });
  }

  const scaleObj = SCALES_MAP[st.escala_cuantizacion] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals);
  const isTernary = (st.compas || "4/4") === "6/8" || (st.compas || "4/4") === "3/4";
  const stepUnit = isTernary ? 3 : 4;

  createdTracks.forEach((track, idx) => {
    const inst = state.catalog.instrumentos.find(i => i.id === track.instrumentId) || state.catalog.instrumentos[0];
    const rootMidi = noteNameToMidi(inst?.nota_raiz || "C3");
    for (let step = 0; step < targetStepsCount; step += (isTernary ? 3 : 2)) {
      if (idx === 0 && step % stepUnit === 0) {
        const deg = intervals[Math.floor(step / stepUnit) % intervals.length] || 0;
        track.notes.push({ midi: rootMidi + deg + 12, step, len: 2, vel: 0.9 });
      } else if (idx === 1 && step % 2 === 0) {
        const deg = intervals[(step / 2) % intervals.length] || 0;
        track.notes.push({ midi: rootMidi + deg, step, len: 1, vel: 0.85 });
      } else if (idx >= 2 && step % stepUnit === 0) {
        track.notes.push({ midi: rootMidi, step, len: 2, vel: 0.95 });
      }
    }
  });

  updateTotalStepsFromLongestTrack();
  renderTracksTCP();
  renderPianoRoll();
  showToast(replaceAll
    ? `✨ Base "${st.nombre}" cargada (${Math.round(desiredSec)}s)`
    : `➕ ${createdTracks.length} pistas de "${st.nombre}" sumadas (${Math.round(desiredSec)}s)`);
}

function generateArrangedGrooveFromBlocks(blocks) {
  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals);
  if (intervals.length === 0) intervals.push(0, 3, 5, 7, 10);
  const isTernary = state.timeSignature === "6/8" || state.timeSignature === "3/4";

  state.tracks.forEach((track, idx) => {
    const inst = state.catalog.instrumentos.find(i => i.id === track.instrumentId) || state.catalog.instrumentos;
    const rootMidi = noteNameToMidi(inst?.nota_raiz || "C3");
    const role = track.customRole || (idx === 0 ? "melody" : idx === 1 ? "arpeggio" : "pulse");
    track.notes = [];

    let stepCursor = 0;
    blocks.forEach(blk => {
      const blkSteps = (Number(blk.bars) || 1) * 16;

      for (let local = 0; local < blkSteps; local++) {
        const globalStep = stepCursor + local;

        // Reglas de arreglo según el desarrollo elegido para este bloque
        if (blk.dev === "soft_intro" && (role === "syncopated" || role === "arpeggio")) continue;
        if (blk.dev === "build_up" && local < blkSteps / 2 && idx > 1) continue;
        if (blk.dev === "perc_break" && (role === "melody" || role === "drone")) continue;
        if (blk.dev === "melodic_solo" && role === "arpeggio") continue;
        if (blk.dev === "fade_cadence" && local >= blkSteps - 6 && role !== "drone" && role !== "melody") continue;

        const vel = blk.dev === "soft_intro" ? 0.65 : blk.dev === "fade_cadence" ? 0.72 : 0.95;

        if (role === "pulse") {
          const hit = isTernary ? (globalStep % 3 === 0) : (globalStep % 4 === 0);
          if (hit) track.notes.push({ midi: rootMidi, step: globalStep, len: 2, vel });
        } else if (role === "syncopated") {
          const hit = isTernary ? (globalStep % 6 === 2 || globalStep % 6 === 5) : (globalStep % 4 === 2);
          if (hit) track.notes.push({ midi: rootMidi + (intervals[2 % intervals.length] || 5), step: globalStep, len: 1, vel });
        } else if (role === "arpeggio") {
          if (globalStep % 2 === 0) {
            const deg = intervals[(globalStep / 2 + idx) % intervals.length] || 0;
            track.notes.push({ midi: rootMidi + deg, step: globalStep, len: 1, vel });
          }
        } else if (role === "melody") {
          if (globalStep % 4 === 0 && Math.random() > 0.2) {
            const deg = intervals[Math.floor(Math.random() * intervals.length)] || 0;
            track.notes.push({ midi: rootMidi + deg + 12, step: globalStep, len: 3, vel });
          }
        } else if (role === "drone") {
          if (local === 0) {
            track.notes.push({ midi: rootMidi, step: globalStep, len: blkSteps, vel });
          }
        }
      }
      stepCursor += blkSteps;
    });
  });

  renderPianoRoll();
}

function saveCatalogToLocalBackup() {
  try {
    localStorage.setItem("ethnoreaper_custom_catalog", JSON.stringify(state.catalog));
  } catch (e) {}
}

function loadCatalogFromLocalBackup() {
  try {
    const saved = localStorage.getItem("ethnoreaper_custom_catalog");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.instrumentos) && parsed.instrumentos.length > 0) {
        state.catalog.instrumentos = parsed.instrumentos;
      }
      if (Array.isArray(parsed.estilos_musicales) && parsed.estilos_musicales.length > 0) {
        state.catalog.estilos_musicales = parsed.estilos_musicales;
      }
    }
  } catch (e) {}
}

let backendRetryTimer = null;

async function syncWithBackend() {
  loadCatalogFromLocalBackup();
  const pill = document.getElementById("backend-status");
  const text = document.getElementById("backend-status-text");
  try {
    const res = await fetch(`${BACKEND_URL}/api/catalogo`);
    if (!res.ok) throw new Error("Offline");
    const data = await res.json();

    // Fusionar instrumentos de Render que no estén aún en el dispositivo
    if (Array.isArray(data.instrumentos)) {
      data.instrumentos.forEach(remoteInst => {
        const idx = state.catalog.instrumentos.findIndex(
          localInst => localInst.nombre.toLowerCase() === remoteInst.nombre.toLowerCase()
        );
        if (idx === -1) {
          state.catalog.instrumentos.push(remoteInst);
        } else if (remoteInst.sealed) {
          state.catalog.instrumentos[idx].sealed = true;
        }
      });
    }

    if (Array.isArray(data.estilos_musicales) && data.estilos_musicales.length > state.catalog.estilos_musicales.length) {
      state.catalog.estilos_musicales = data.estilos_musicales;
    }

    saveCatalogToLocalBackup();
    if (pill) pill.className = "status-pill status-online";
    if (text) text.textContent = "Render Online";

    if (backendRetryTimer) {
      clearInterval(backendRetryTimer);
      backendRetryTimer = null;
    }
  } catch (e) {
    if (pill) pill.className = "status-pill status-offline";
    if (text) text.textContent = "Despertando Render...";

    // Reintentar automáticamente cada 12 segundos hasta conectar
    if (!backendRetryTimer) {
      backendRetryTimer = setInterval(() => {
        syncWithBackend();
      }, 12000);
    }
  }
  renderCatalog();
  renderStylesSelectors();
if (!Array.isArray(state.tracks)) state.tracks = [];
renderTracksTCP();
renderPianoRoll();
}


async function pushInstrumentToCloud(instObj) {
  try {
    const cleanInst = { ...instObj };
    delete cleanInst._decodedBuffers; // No enviar buffers binarios pesados al JSON
    await fetch(`${BACKEND_URL}/api/catalogo/importar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ instrumentos: [cleanInst] })
    });
  } catch (e) {
    console.warn("Sincronización pendiente con Render:", e);
  }
}

async function importMassJson() {
  const raw = document.getElementById("json-import-textarea").value;
  const feedback = document.getElementById("json-import-feedback");
  try {
    const parsed = JSON.parse(raw);
    const res = await fetch(`${BACKEND_URL}/api/catalogo/importar`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed)
    });
    const data = await res.json();
    if (data.catalogo) state.catalog = data.catalogo;
    renderCatalog(); renderStylesSelectors(); renderTracksTCP();
    feedback.textContent = `✅ Importados: ${data.agregadosInstrumentos || 0} instrumentos y ${data.agregadosEstilos || 0} estilos.`;
  } catch (err) {
    feedback.textContent = "⚠ Error: Verifica que el JSON sea válido y que Render esté activo.";
  }
}

function exportFullCatalogJson() {
  if (!requireProAuth(() => exportFullCatalogJson())) return;
  const blob = new Blob([JSON.stringify(state.catalog, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "EthnoReaper_Catalogo_Respaldo.json";
  a.click();
}

async function searchFreesoundSamples() {
  const q = document.getElementById("freesound-query-input").value;
  const localKey = document.getElementById("freesound-local-key").value.trim();
  const list = document.getElementById("freesound-results-list");
  list.innerHTML = "<p class='muted-text'>Buscando en Freesound...</p>";
  try {
    const url = `${BACKEND_URL}/api/freesound?q=${encodeURIComponent(q)}${localKey ? `&token=${encodeURIComponent(localKey)}` : ""}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    list.innerHTML = (data.instruments || []).map(item => `
      <div class="fs-item">
        <div><strong>${item.nombre}</strong><div class="muted-text">${item.duracion}s • Autor: ${item.autor}</div></div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn-xs btn-secondary-warm" onclick="new Audio('${item.audioUrlMp3}').play()">▶</button>
          <button class="btn-xs btn-primary-warm" onclick='addFreesoundToCatalog(${JSON.stringify(item).replace(/'/g, "&apos;")})'>+ Añadir</button>
        </div>
      </div>`).join("");
  } catch (err) {
    list.innerHTML = `<p class="feedback-msg">⚠ ${err.message}</p>`;
  }
}

async function addFreesoundToCatalog(item) {
  await fetch(`${BACKEND_URL}/api/catalogo/importar`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ instrumentos: [{ nombre: item.nombre, categoria: "Étnicos", origen_cultural: `Freesound (${item.autor})`, nota_raiz: "C4", archivo_audio_url: item.audioUrlMp3, descripcion_corta: `Muestra de Freesound (${item.duracion}s).` }] })
  });
  await syncWithBackend();
  showToast(`✅ "${item.nombre}" añadido al catálogo`);
}

async function uploadSf2ToServer() {
  const input = document.getElementById("sf2-file-input");
  const fb = document.getElementById("upload-feedback");
  if (!input.files[0]) return;
  const formData = new FormData();
  formData.append("archivo", input.files[0]);
  fb.textContent = "⏳ Subiendo .sf2 a Render...";
  const res = await fetch(`${BACKEND_URL}/subir-instrumento`, { method: "POST", body: formData });
  const data = await res.json();
  fb.textContent = data.mensaje || data.error;
}

async function uploadSampleToServer() {
  const input = document.getElementById("sample-file-input");
  const fb = document.getElementById("upload-feedback");
  if (!input.files[0]) return;
  const formData = new FormData();
  formData.append("sample", input.files[0]);
  fb.textContent = "⏳ Subiendo sample a Render...";
  const res = await fetch(`${BACKEND_URL}/api/subir-sample`, { method: "POST", body: formData });
  const data = await res.json();
  fb.textContent = data.mensaje ? `✅ ${data.mensaje}` : data.error;
}

let stylePreviewTimer = null;
let stylePreviewStep = 0;

let styleBlocksState = [
  { id: 1, name: "Intro", bars: 1, dev: "soft_intro" },
  { id: 2, name: "Cuerpo", bars: 2, dev: "full_groove" },
  { id: 3, name: "Fin", bars: 1, dev: "fade_cadence" }
];

function renderStyleBlocksUI() {
  const listEl = document.getElementById("style-blocks-list");
  if (!listEl) return;

  listEl.innerHTML = styleBlocksState.map(blk => `
    <div style="display:grid; grid-template-columns: 1.1fr 0.75fr 1.5fr auto; gap:0.4rem; align-items:center; background:var(--bg-card); padding:0.45rem; border-radius:6px; border:1px solid var(--border-warm);">
      <input type="text" class="warm-input" style="padding:0.25rem 0.45rem; font-size:0.78rem;" value="${blk.name}"
        onchange="updateStyleBlock(${blk.id}, 'name', this.value)" placeholder="Nombre (ej: Intro, Trance)" />
      <select class="warm-select" style="padding:0.25rem 0.35rem; font-size:0.75rem;" onchange="updateStyleBlock(${blk.id}, 'bars', Number(this.value))">
        <option value="1" ${blk.bars === 1 ? "selected" : ""}>1 compás</option>
        <option value="2" ${blk.bars === 2 ? "selected" : ""}>2 compases</option>
        <option value="3" ${blk.bars === 3 ? "selected" : ""}>3 compases</option>
        <option value="4" ${blk.bars === 4 ? "selected" : ""}>4 compases</option>
      </select>
      <select class="warm-select" style="padding:0.25rem 0.35rem; font-size:0.75rem;" onchange="updateStyleBlock(${blk.id}, 'dev', this.value)">
        <option value="soft_intro" ${blk.dev === "soft_intro" ? "selected" : ""}>🌬 Entrada Suave (Drone + Melodía)</option>
        <option value="build_up" ${blk.dev === "build_up" ? "selected" : ""}>📈 Crescendo / Suma Progresiva</option>
        <option value="full_groove" ${blk.dev === "full_groove" ? "selected" : ""}>🔥 Desarrollo Pleno (Todos activos)</option>
        <option value="perc_break" ${blk.dev === "perc_break" ? "selected" : ""}>🥁 Corte Rítmico / Solo Percusión</option>
        <option value="melodic_solo" ${blk.dev === "melodic_solo" ? "selected" : ""}>🎶 Solo Melódico / Improvisación</option>
        <option value="fade_cadence" ${blk.dev === "fade_cadence" ? "selected" : ""}>🌅 Cierre / Cadencia Final</option>
      </select>
      <button type="button" class="ms-btn" onclick="removeStyleSectionBlock(${blk.id})" title="Quitar bloque">✕</button>
    </div>
  `).join("");
}

function addStyleSectionBlock() {
  const defaultNames = ["Puente", "Desarrollo", "Clímax", "Solo", "Variación"];
  const nextName = defaultNames[styleBlocksState.length % defaultNames.length];
  styleBlocksState.push({
    id: Date.now() + Math.floor(Math.random() * 999),
    name: `${nextName} ${styleBlocksState.length + 1}`,
    bars: 1,
    dev: "build_up"
  });
  renderStyleBlocksUI();
}

function removeStyleSectionBlock(id) {
  if (styleBlocksState.length <= 1) return showToast("⚠ Debe haber al menos 1 bloque en la estructura");
  styleBlocksState = styleBlocksState.filter(b => b.id !== id);
  renderStyleBlocksUI();
}

function updateStyleBlock(id, prop, val) {
  const blk = styleBlocksState.find(b => b.id === id);
  if (blk) blk[prop] = val;
}

function openNewStyleModal() {
  stopStylePreview();
  document.getElementById("new-style-modal").classList.remove("hidden");
  renderStyleBlocksUI();
  syncStyleTrackRolesUI();
}

function closeNewStyleModal() {
  stopStylePreview();
  document.getElementById("new-style-modal").classList.add("hidden");
}

function applyWorldRhythmPreset(key) {
  const r = WORLD_RHYTHMS_DB[key];
  const descEl = document.getElementById("world-rhythm-desc");
  if (!r) return;
  document.getElementById("new-style-name").value = r.nombre;
  document.getElementById("new-style-bpm").value = r.bpm;
  document.getElementById("new-style-compas").value = r.compas;
  document.getElementById("new-style-scale").value = r.scale;
  document.getElementById("new-style-tracks").value = r.tracks.join(", ");
  if (descEl) descEl.textContent = `📖 ${r.desc}`;
  syncStyleTrackRolesUI(r.roles);
}

function interpretStyleDescription() {
  const rawText = (document.getElementById("style-assistant-prompt")?.value || "").trim();
  if (!rawText) return showToast("⚠ Escribe primero tu idea musical");
  const text = rawText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Si menciona un ritmo conocido del mundo, cargar su base primero
  for (const [key, r] of Object.entries(WORLD_RHYTHMS_DB)) {
    if (text.includes(key) || text.includes(r.nombre.split(" ")[0].toLowerCase())) {
      document.getElementById("world-rhythm-preset").value = key;
      applyWorldRhythmPreset(key);
      break;
    }
  }

  const bpmMatch = text.match(/(\d{2,3})\s*bpm/);
  if (bpmMatch) document.getElementById("new-style-bpm").value = Math.max(40, Math.min(240, Number(bpmMatch[1])));
  if (text.includes("6/8")) document.getElementById("new-style-compas").value = "6/8";
  else if (text.includes("3/4")) document.getElementById("new-style-compas").value = "3/4";
  else if (text.includes("7/8")) document.getElementById("new-style-compas").value = "7/8";

  const foundInsts = [];
  const detectedRoles = {};
  state.catalog.instrumentos.forEach(inst => {
    const baseName = inst.nombre.split("(").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (baseName.length >= 3 && text.includes(baseName)) {
      foundInsts.push(inst.nombre);
      const idx = text.indexOf(baseName);
      const snippet = text.slice(Math.max(0, idx - 20), Math.min(text.length, idx + 60));
      if (snippet.includes("drone") || snippet.includes("largo") || snippet.includes("continuo")) detectedRoles[inst.nombre] = "drone";
      else if (snippet.includes("arpegio") || snippet.includes("rapido")) detectedRoles[inst.nombre] = "arpeggio";
      else if (snippet.includes("sincopa") || snippet.includes("contratiempo")) detectedRoles[inst.nombre] = "syncopated";
      else if (snippet.includes("melodia") || snippet.includes("lenta")) detectedRoles[inst.nombre] = "melody";
      else detectedRoles[inst.nombre] = "pulse";
    }
  });

  if (foundInsts.length > 0) {
    document.getElementById("new-style-tracks").value = foundInsts.join(", ");
    syncStyleTrackRolesUI(detectedRoles);
  }
  showToast("✨ Idea interpretada. ¡Pulsa Preview Live para escuchar!");
}

function syncStyleTrackRolesUI(presetRoles = {}) {
  const container = document.getElementById("style-track-roles-container");
  if (!container) return;
  const names = (document.getElementById("new-style-tracks")?.value || "").split(",").map(s => s.trim()).filter(Boolean);
  if (names.length === 0) {
    container.innerHTML = `<span class="small-label">🎛 Tiempo y ritmo de cada instrumento aparecerá aquí al seleccionarlos.</span>`;
    return;
  }
  const prevValues = {};
  container.querySelectorAll("select[data-inst-role]").forEach(sel => { prevValues[sel.dataset.instRole] = sel.value; });

  container.innerHTML = `<div class="small-label" style="color:var(--amber-primary); font-weight:600;">🎛 Rol Rítmico de cada Instrumento:</div>` +
    names.map((name, idx) => {
      const role = presetRoles[name] || prevValues[name] || (idx === 0 ? "melody" : idx === 1 ? "arpeggio" : "pulse");
      return `<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
        <span style="font-size:0.8rem; font-weight:600;">${idx + 1}. ${name}</span>
        <select class="warm-select" data-inst-role="${name}" style="padding:0.2rem 0.45rem; font-size:0.76rem;">
          <option value="pulse" ${role === "pulse" ? "selected" : ""}>🥁 Pulso Base / Tierra</option>
          <option value="syncopated" ${role === "syncopated" ? "selected" : ""}>⚡ Síncopa / Contratiempo</option>
          <option value="arpeggio" ${role === "arpeggio" ? "selected" : ""}>🎸 Arpegio / Rítmica Rápida</option>
          <option value="melody" ${role === "melody" ? "selected" : ""}>🎶 Melodía Expresiva</option>
          <option value="drone" ${role === "drone" ? "selected" : ""}>🌬 Drone / Bordón Largo</option>
        </select>
      </div>`;
    }).join("");
}

function stopStylePreview() {
  if (stylePreviewTimer) { clearInterval(stylePreviewTimer); stylePreviewTimer = null; }
  const btn = document.getElementById("btn-preview-new-style");
  if (btn) btn.textContent = "🔊 Preview Live (Todos los Bloques)";
}

function getBlockAtStep(stepIndex) {
  let accSteps = 0;
  for (const blk of styleBlocksState) {
    const blkSteps = (blk.bars || 1) * 16;
    if (stepIndex >= accSteps && stepIndex < accSteps + blkSteps) {
      return { block: blk, localStep: stepIndex - accSteps, totalBlkSteps: blkSteps };
    }
    accSteps += blkSteps;
  }
  return { block: styleBlocksState[0] || { name: "Cuerpo", dev: "full_groove" }, localStep: stepIndex % 16, totalBlkSteps: 16 };
}

function togglePreviewNewStyle() {
  if (stylePreviewTimer) { stopStylePreview(); return; }
  initAudioEngine();
  const bpm = Math.max(40, Math.min(240, Number(document.getElementById("new-style-bpm")?.value) || 105));
  const compas = document.getElementById("new-style-compas")?.value || "4/4";
  const scaleObj = SCALES_MAP[document.getElementById("new-style-scale")?.value] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals);
  const roleSelects = Array.from(document.querySelectorAll("#style-track-roles-container select[data-inst-role]"));
  if (roleSelects.length === 0) return showToast("⚠ Agrega al menos un instrumento");

  const previewTracks = roleSelects.map(sel => {
    const found = state.catalog.instrumentos.find(i => i.nombre.toLowerCase().includes(sel.dataset.instRole.toLowerCase())) || state.catalog.instrumentos[0];
    return { inst: found, role: sel.value, rootMidi: noteNameToMidi(found?.nota_raiz || "C3") };
  });

  const totalCycleSteps = Math.max(16, styleBlocksState.reduce((sum, b) => sum + (b.bars || 1) * 16, 0));
  const btn = document.getElementById("btn-preview-new-style");
  stylePreviewStep = 0;
  const stepSec = 60 / bpm / 4;
  const isTernary = compas === "6/8" || compas === "3/4";

  stylePreviewTimer = setInterval(() => {
    const { block, localStep, totalBlkSteps } = getBlockAtStep(stylePreviewStep);
    if (btn) btn.textContent = `⏹ [${block.name.toUpperCase()}] Detener Preview`;

    previewTracks.forEach((pt, idx) => {
      if (block.dev === "soft_intro" && (pt.role === "syncopated" || pt.role === "arpeggio")) return;
      if (block.dev === "build_up" && localStep < totalBlkSteps / 2 && idx > 1) return;
      if (block.dev === "perc_break" && (pt.role === "melody" || pt.role === "drone")) return;
      if (block.dev === "melodic_solo" && pt.role === "arpeggio") return;
      if (block.dev === "fade_cadence" && localStep >= totalBlkSteps - 6 && pt.role !== "drone" && pt.role !== "melody") return;

      let play = false, midi = pt.rootMidi, dur = stepSec * 1.5;
      if (pt.role === "pulse") play = isTernary ? (stylePreviewStep % 3 === 0) : (stylePreviewStep % 4 === 0);
      else if (pt.role === "syncopated") { play = isTernary ? (stylePreviewStep % 6 === 2 || stylePreviewStep % 6 === 5) : (stylePreviewStep % 4 === 2); midi += (intervals[2 % intervals.length] || 5); }
      else if (pt.role === "arpeggio") { play = (stylePreviewStep % 2 === 0); midi += (intervals[(stylePreviewStep / 2 + idx) % intervals.length] || 0); dur = stepSec; }
      else if (pt.role === "melody") { play = (stylePreviewStep % 4 === 0 && Math.random() > 0.25); midi += (intervals[Math.floor(Math.random() * intervals.length)] || 0) + 12; dur = stepSec * 3; }
      else if (pt.role === "drone") { play = (localStep === 0); dur = stepSec * (totalBlkSteps - 1); }

      const dyn = block.dev === "soft_intro" ? 0.52 : block.dev === "fade_cadence" ? 0.58 : 0.78;
      if (play) triggerInstrumentVoice(audioCtx, autoWahFilter, pt.inst, midi, audioCtx.currentTime, dur, dyn, (idx % 2 === 0 ? -0.2 : 0.2), 0);
    });

    stylePreviewStep = (stylePreviewStep + 1) % totalCycleSteps;
  }, stepSec * 1000);
}

async function createNewMusicalStyle() {
  stopStylePreview();
  const nombre = document.getElementById("new-style-name").value.trim();
  if (!nombre) return showToast("⚠ Escribe un nombre para el nuevo estilo");

  const bpm_base = Math.max(40, Math.min(240, Number(document.getElementById("new-style-bpm").value) || 105));
  const compas = document.getElementById("new-style-compas")?.value || "4/4";
  const escala_cuantizacion = document.getElementById("new-style-scale").value;
  const rawTracks = document.getElementById("new-style-tracks").value.split(",").map(s => s.trim()).filter(Boolean);
  const trackRoles = {};
  document.querySelectorAll("#style-track-roles-container select[data-inst-role]").forEach(sel => { trackRoles[sel.dataset.instRole] = sel.value; });

  const newStyleObj = {
    id: Date.now(), nombre, bpm_base, escala_cuantizacion, compas,
    swing_porcentaje: compas === "6/8" ? 14 : 10,
    fx_sugeridos: { autowah: false, flanger: false, delay: "off", reverb: "Sala" },
    plantilla_pistas: rawTracks.length > 0 ? rawTracks : ["Quena", "Charango", "Kultrún"],
    roles_pistas: trackRoles,
    bloques: JSON.parse(JSON.stringify(styleBlocksState))
  };

  state.catalog.estilos_musicales.push(newStyleObj);
  saveCatalogToLocalBackup();
  renderStylesSelectors();
  closeNewStyleModal();
  fetch(`${BACKEND_URL}/api/estilos`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newStyleObj) }).catch(() => {});
  pushCommunityEdit("estilos", newStyleObj);
  showToast(`🎼 Estilo "${nombre}" creado con ${styleBlocksState.length} bloque(s)`);
  loadStyleAndOpenStudio(newStyleObj.id);
}

async function saveCurrentProject() {
  const titulo = prompt("Título para guardar en el servidor:", `Sesión Tiny Desk (${state.bpm} BPM)`);
  if (!titulo) return;
  await fetch(`${BACKEND_URL}/api/proyectos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titulo,
      bpm: state.bpm,
      pistas_audio_midi: state.tracks
    })
  });
  showToast("💾 Sesión guardada en el servidor");
}


async function exportProjectFileEthno() {
  if (!isUserAuthenticated()) {
    openAuthModal("🔒 Ingresa tu correo autorizado para guardar proyectos.");
    return;
  }

  const title = prompt("Nombre del proyecto EthnoReaper:", `Sesion_${state.bpm}BPM`);
  if (!title) return;

  showToast("⏳ Preparando archivo de proyecto (.ethno)...");

  // Convertir tomas de micrófono a Base64 ligero para que también se guarden en el proyecto
  const savedMicClips = [];
  for (const clip of state.micClips) {
    if (clip.arrayBuffer) {
      try {
        const b64 = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(new Blob([clip.arrayBuffer], { type: "audio/wav" }));
        });
        savedMicClips.push({ name: clip.name, volume: clip.volume, markers: clip.markers || [], dataUrl: b64 });
      } catch (e) {}
    }
  }

  const projectPayload = {
    version: "EthnoReaper-2.5",
    savedAt: new Date().toISOString(),
    title: title.trim(),
    bpm: state.bpm,
    swing: state.swing,
    scale: state.scale,
    baseTuning: state.baseTuning,
    timeSignature: state.timeSignature,
    tracks: state.tracks,
    micClipsData: savedMicClips,
    fxMaster: {
      reverbSpace: document.getElementById("fx-reverb-space")?.value || "Sala",
      reverbMix: document.getElementById("fx-reverb-mix")?.value || 0,
      delayDiv: document.getElementById("fx-delay-div")?.value || "off",
      delayMix: document.getElementById("fx-delay-mix")?.value || 0,
      autowahQ: document.getElementById("fx-autowah-q")?.value || 0,
      flangerDepth: document.getElementById("fx-flanger-depth")?.value || 0,
      echoMix: document.getElementById("fx-echo-mix")?.value || 0,
      tapeDrive: document.getElementById("fx-tape-drive")?.value || 0,
      shimmerMix: document.getElementById("fx-shimmer-mix")?.value || 0,
      masterVol: document.getElementById("master-volume")?.value || 90
    }
  };

  const blob = new Blob([JSON.stringify(projectPayload, null, 2)], { type: "application/json" });
  const safeName = title.trim().replace(/[^a-zA-Z0-9_-]/g, "_") || "Proyecto_EthnoReaper";
  triggerBlobDownload(blob, `${safeName}.ethno`);
  showToast(`💾 Proyecto guardado: ${safeName}.ethno`);
}


async function importProjectFileEthno(fileList) {
  if (!fileList || fileList.length === 0) return;
  const files = Array.from(fileList);
  const firstFile = files[0];
  const ext = firstFile.name.split(".").pop().toLowerCase();

  try {
    // 1. Stems / Pistas de audio exportadas de cualquier DAW (Ableton, FL, Logic, Pro Tools)
    if (["wav", "mp3", "flac", "ogg", "m4a", "aac"].includes(ext)) {
      await importLocalAudioFiles(fileList);
      switchView("studio");
      showToast(`🎚 ${files.length} pista(s) de DAW importada(s) al mezclador`);
      return;
    }

    // 2. Archivo MIDI multipista (.mid / .midi) de Ableton, FL Studio, Logic, Cubase, REAPER
    if (ext === "mid" || ext === "midi") {
      const buf = await firstFile.arrayBuffer();
      parseAndLoadStandardMidi(buf, firstFile.name);
      return;
    }

    // 3. Proyecto nativo de REAPER (.rpp)
    if (ext === "rpp") {
      const rppText = await firstFile.text();
      parseAndLoadReaperRpp(rppText, firstFile.name);
      return;
    }

    // 4. Proyecto nativo EthnoReaper (.ethno / .json)
    const text = await firstFile.text();
    const data = JSON.parse(text);
    if (!Array.isArray(data.tracks)) throw new Error("Formato de proyecto no reconocido");

    updateBpm(data.bpm || 105);
    state.swing = data.swing || 0;
    document.getElementById("swing-input").value = state.swing;
    state.timeSignature = data.timeSignature || "4/4";

    if (data.scale && SCALES_MAP[data.scale]) {
      document.getElementById("scale-select").value = data.scale;
      updateScale(data.scale);
    }
    if (data.baseTuning) {
      document.getElementById("tuning-select").value = data.baseTuning;
      updateBaseTuning(data.baseTuning);
    }

    state.tracks = data.tracks;
    state.activeTrackId = state.tracks[0]?.id || null;
     if (Array.isArray(data.micClipsData) && data.micClipsData.length > 0) {
   for (const mc of data.micClipsData) {
     try {
       const r = await fetch(mc.dataUrl);
       const buf = await r.arrayBuffer();
       const url = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
       const audioEl = new Audio(url);
       audioEl.preload = "auto";
       audioEl.onended = () => renderMicClips();
       state.micClips.push({ id: Date.now() + Math.random(), name: mc.name, url, arrayBuffer: buf, audioEl, volume: mc.volume || 0.9, muted: false, solo: false, markers: mc.markers || [] });
     } catch (e) {}
   }
   renderMicClips();
 }


    if (data.fxMaster) {
      document.getElementById("fx-reverb-space").value = data.fxMaster.reverbSpace || "Sala";
      document.getElementById("fx-reverb-mix").value = data.fxMaster.reverbMix || 0;
      document.getElementById("fx-delay-div").value = data.fxMaster.delayDiv || "off";
      document.getElementById("fx-delay-mix").value = data.fxMaster.delayMix || 0;
      document.getElementById("fx-autowah-q").value = data.fxMaster.autowahQ || 0;
      document.getElementById("fx-flanger-depth").value = data.fxMaster.flangerDepth || 0;
      document.getElementById("fx-echo-mix").value = data.fxMaster.echoMix || 0;
      document.getElementById("fx-tape-drive").value = data.fxMaster.tapeDrive || 0;
      document.getElementById("fx-shimmer-mix").value = data.fxMaster.shimmerMix || 0;
      document.getElementById("master-volume").value = data.fxMaster.masterVol || 90;
      updateMasterFX();
    }

    switchView("studio");
    renderTracksTCP();
    renderPianoRoll();
    showToast(`📂 Proyecto "${data.title || firstFile.name}" cargado`);
  } catch (err) {
    showToast(`⚠ No se pudo abrir el archivo: ${err.message}`);
  }
}

function parseAndLoadReaperRpp(rppText, fileName) {
  const tempoMatch = rppText.match(/TEMPO\s+([\d.]+)/);
  if (tempoMatch) updateBpm(Math.round(Number(tempoMatch[1])));

  const trackBlocks = rppText.split(/<TRACK\b/).slice(1);
  if (trackBlocks.length === 0) throw new Error("El archivo .rpp no contiene pistas");

  state.tracks = [];
  trackBlocks.forEach((block, idx) => {
    const nameMatch = block.match(/NAME\s+"([^"]*)"/);
    const volPanMatch = block.match(/VOLPAN\s+([\d.]+)\s+([-\d.]+)/);
    const trackName = (nameMatch && nameMatch[1]) ? nameMatch[1] : `Pista REAPER ${idx + 1}`;

    // Buscar si el nombre coincide con un instrumento del catálogo étnico
    const matchedInst = state.catalog.instrumentos.find(i =>
      i.nombre.toLowerCase().includes(trackName.toLowerCase()) ||
      trackName.toLowerCase().includes(i.nombre.split(" ")[0].toLowerCase())
    ) || state.catalog.instrumentos[idx % state.catalog.instrumentos.length];

    const newTr = addNewTrack(matchedInst.id);
    newTr.name = `${trackName} (${matchedInst.nombre})`;
    if (volPanMatch) {
      newTr.volume = Math.min(1.25, Math.max(0, Number(volPanMatch[1]) * 0.8));
      newTr.pan = Math.min(1, Math.max(-1, Number(volPanMatch[2])));
    }

    // Extraer eventos MIDI embebidos en el ítem de REAPER (E delta status note vel)
    const midiEvents = [...block.matchAll(/^\s*E\s+(\d+)\s+([0-9a-fA-F]{2})\s+([0-9a-fA-F]{2})\s+([0-9a-fA-F]{2})/gm)];
    let absTicks = 0;
    const activeNotes = {};
    const ticksPer16th = 240; // Resolución estándar REAPER (960 PPQ / 4)

    midiEvents.forEach(ev => {
      absTicks += parseInt(ev[1], 10);
      const status = parseInt(ev[2], 16) & 0xF0;
      const note = parseInt(ev[3], 16);
      const vel = parseInt(ev[4], 16);
      const step = Math.floor(absTicks / ticksPer16th) % state.totalSteps;

      if (status === 0x90 && vel > 0) {
        activeNotes[note] = step;
      } else if ((status === 0x80 || (status === 0x90 && vel === 0)) && activeNotes[note] !== undefined) {
        const startStep = activeNotes[note];
        const len = Math.max(1, step - startStep);
        newTr.notes.push({ midi: note, step: startStep, len, vel: Number((vel / 127).toFixed(2)) || 0.85 });
        delete activeNotes[note];
      }
    });
  });

  switchView("studio");
  renderTracksTCP();
  renderPianoRoll();
  showToast(`🎛 Proyecto REAPER "${fileName}" importado (${state.tracks.length} pistas)`);
}

function parseAndLoadStandardMidi(arrayBuffer, fileName) {
  const view = new DataView(arrayBuffer);
  if (view.getUint32(0) !== 0x4D546864) throw new Error("Cabecera MIDI inválida");

  const numTracks = view.getUint16(10);
  const division = view.getUint16(12);
  const ticksPer16th = Math.max(1, Math.round(division / 4));

  let offset = 14;
  const importedTracks = [];

  for (let t = 0; t < numTracks && offset < view.byteLength - 8; t++) {
    const chunkType = view.getUint32(offset);
    const chunkLen = view.getUint32(offset + 4);
    offset += 8;
    const chunkEnd = Math.min(view.byteLength, offset + chunkLen);

    if (chunkType === 0x4D54726B) {
      let pos = offset;
      let absTicks = 0;
      let runningStatus = 0;
      const notes = [];
      const openNotes = {};
      let trackTitle = "";

      while (pos < chunkEnd) {
        let delta = 0;
        let b = 0;
        do {
          b = view.getUint8(pos++);
          delta = (delta << 7) | (b & 0x7F);
        } while ((b & 0x80) && pos < chunkEnd);
        absTicks += delta;

        if (pos >= chunkEnd) break;
        let status = view.getUint8(pos);
        if (status < 0x80) {
          status = runningStatus;
        } else {
          pos++;
          if (status < 0xF0) runningStatus = status;
        }

        if (status === 0xFF) {
          const metaType = view.getUint8(pos++);
          let metaLen = 0;
          do {
            b = view.getUint8(pos++);
            metaLen = (metaLen << 7) | (b & 0x7F);
          } while ((b & 0x80) && pos < chunkEnd);

          if (metaType === 0x51 && metaLen === 3 && pos + 3 <= chunkEnd) {
            const micros = (view.getUint8(pos) << 16) | (view.getUint8(pos + 1) << 8) | view.getUint8(pos + 2);
            if (micros > 0) updateBpm(Math.round(60000000 / micros));
          } else if (metaType === 0x03 && metaLen > 0) {
            const bytes = new Uint8Array(arrayBuffer, pos, Math.min(metaLen, chunkEnd - pos));
            trackTitle = new TextDecoder().decode(bytes).trim();
          }
          pos += metaLen;
        } else if (status === 0xF0 || status === 0xF7) {
          let sysLen = 0;
          do {
            b = view.getUint8(pos++);
            sysLen = (sysLen << 7) | (b & 0x7F);
          } while ((b & 0x80) && pos < chunkEnd);
          pos += sysLen;
        } else {
          const cmd = status & 0xF0;
          const d1 = view.getUint8(pos++);
          const d2 = (cmd === 0xC0 || cmd === 0xD0) ? 0 : view.getUint8(pos++);
          const step = Math.floor(absTicks / ticksPer16th) % state.totalSteps;

          if (cmd === 0x90 && d2 > 0) {
            openNotes[d1] = { step, vel: d2 };
          } else if ((cmd === 0x80 || (cmd === 0x90 && d2 === 0)) && openNotes[d1]) {
            const start = openNotes[d1].step;
            const len = Math.max(1, step - start);
            notes.push({ midi: d1, step: start, len, vel: Number((openNotes[d1].vel / 127).toFixed(2)) });
            delete openNotes[d1];
          }
        }
      }
      if (notes.length > 0) importedTracks.push({ title: trackTitle, notes });
    }
    offset = chunkEnd;
  }

  if (importedTracks.length === 0) throw new Error("No se encontraron pistas con notas MIDI");

  state.tracks = [];
  importedTracks.forEach((trData, idx) => {
    const inst = state.catalog.instrumentos[idx % state.catalog.instrumentos.length];
    const newTr = addNewTrack(inst.id);
    if (trData.title) newTr.name = `${trData.title} (${inst.nombre})`;
    newTr.notes = trData.notes;
  });

  switchView("studio");
  renderTracksTCP();
  renderPianoRoll();
  showToast(`🎼 Proyecto MIDI "${fileName}" abierto (${state.tracks.length} pistas)`);
}


function showToast(msg) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast-msg";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ==========================================================================
// 15. AFINADOR DSP (AUTOCORRELACIÓN), MULTISAMPLER Y NUEVOS INSTRUMENTOS
// ==========================================================================
let currentSamplerInstrumentId = null;

function openSamplerModal(instId) {
  currentSamplerInstrumentId = instId;
  const inst = state.catalog.instrumentos.find(i => i.id === instId);
  if (!inst) return;
  document.getElementById("sampler-modal-title").textContent = `✏️ Editar & 🎙 Notas: ${inst.nombre}`;
  document.getElementById("edit-sampler-inst-name").value = inst.nombre || "";
  document.getElementById("edit-sampler-inst-cat").value = inst.categoria || "Étnicos";
  document.getElementById("edit-sampler-inst-timbre").value = inst.timbre || "pluck_warm";
  document.getElementById("edit-sampler-inst-origin").value = inst.origen_cultural || "";
  document.getElementById("edit-sampler-inst-root").value = inst.nota_raiz || "C4";
  document.getElementById("edit-sampler-inst-desc").value = inst.descripcion_corta || "";
  const sealCheck = document.getElementById("edit-sampler-inst-sealed");
  if (sealCheck) {
  sealCheck.checked = Boolean(inst.sealed);
  sealCheck.disabled = Boolean(inst.sealed);
  }
  document.getElementById("tuner-live-readout").textContent = `Instrumento: ${inst.nombre} • Nota raíz: ${inst.nota_raiz}`;
  document.getElementById("sampler-modal").classList.remove("hidden");
  renderSamplerNotesList();
}

function renderSamplerNotesList() {
  const list = document.getElementById("sampler-notes-list");
  const inst = state.catalog.instrumentos.find(i => i.id === currentSamplerInstrumentId);
  if (!list || !inst) return;

  const samples = inst.customSamples || [];
  if (samples.length === 0) {
    list.innerHTML = `<p class="muted-text">Este instrumento usa síntesis física actualmente. Graba en vivo o sube notas para reemplazarla.</p>`;
    return;
  }

  list.innerHTML = samples.map((s, idx) => `
    <div class="fs-item" style="flex-wrap:wrap;">
      <div>
        <strong>Nota: <span style="color:var(--amber-primary);">${s.noteName}</span> (${s.freq} Hz)</strong>
        <div class="muted-text">${s.fileName} • ${s.cents >= 0 ? "+" : ""}${s.cents} cents</div>
      </div>
      <div style="display:flex; gap:0.35rem; align-items:center; flex-wrap:wrap;">
        <button class="btn-xs btn-secondary-warm" onclick="shiftSampleSemitone(${inst.id}, ${idx}, -1)" title="Bajar 1 semitono">-1 st</button>
        <button class="btn-xs btn-secondary-warm" onclick="shiftSampleSemitone(${inst.id}, ${idx}, 1)" title="Subir 1 semitono">+1 st</button>
        <button class="btn-xs btn-secondary-warm" onclick="editSampleNotePrompt(${inst.id}, ${idx})" title="Escribir nota exacta (ej: D4, F#3)">✏ Nota</button>
        <button class="btn-xs btn-primary-warm" onclick="previewCustomSample(${inst.id}, ${idx})">▶</button>
        <button class="btn-xs btn-danger" onclick="removeSingleCustomSample(${inst.id}, ${idx})">✕</button>
      </div>
    </div>
  `).join("");
}

function shiftSampleSemitone(instId, idx, delta) {
  const inst = state.catalog.instrumentos.find(i => i.id === instId);
  const s = inst?.customSamples?.[idx];
  if (!s) return;
  const newMidi = Math.max(24, Math.min(108, s.midi + delta));
  const newFreq = 440 * Math.pow(2, (newMidi - 69) / 12);
  const info = freqToNoteDetails(newFreq);
  s.midi = info.midi;
  s.noteName = info.noteName;
  s.freq = info.freq;
  s.cents = 0;
  renderSamplerNotesList();
}

function editSampleNotePrompt(instId, idx) {
  const inst = state.catalog.instrumentos.find(i => i.id === instId);
  const s = inst?.customSamples?.[idx];
  if (!s) return;
  const input = prompt(`Escribe la nota correcta para "${s.fileName}" (ej: C3, D#4, G2):`, s.noteName);
  if (!input) return;
  const clean = input.trim().toUpperCase();
  const midi = noteNameToMidi(clean);
  const freq = 440 * Math.pow(2, (midi - 69) / 12);
  s.midi = midi;
  s.noteName = clean;
  s.freq = Number(freq.toFixed(2));
  s.cents = 0;
  renderSamplerNotesList();
}

async function saveSamplerAndInstrumentChanges() {
  const inst = state.catalog.instrumentos.find(i => i.id === currentSamplerInstrumentId);
  if (!inst) return;
  if (inst.sealed) {
  return showToast("🔒 Este instrumento está sellado. Usa 'Crear Variante' con otro nombre.");
}
const wantsSeal = Boolean(document.getElementById("edit-sampler-inst-sealed")?.checked);
if (wantsSeal && !confirm(`¿Sellar "${inst.nombre}"? Nadie podrá modificarlo después, pero podrán crear variantes con otro nombre.`)) {
  return;
}
inst.sealed = wantsSeal;

  const newName = document.getElementById("edit-sampler-inst-name").value.trim();
  const newCat = document.getElementById("edit-sampler-inst-cat").value;
  const newTimbre = document.getElementById("edit-sampler-inst-timbre").value;
  const newOrigin = document.getElementById("edit-sampler-inst-origin").value.trim();
  const newRoot = document.getElementById("edit-sampler-inst-root").value.trim().toUpperCase();
  const newDesc = document.getElementById("edit-sampler-inst-desc").value.trim();

  if (newName) {
    inst.nombre = newName;
    state.tracks.forEach(t => { if (t.instrumentId === inst.id) t.name = newName; });
  }
  if (newCat) inst.categoria = newCat;
  if (newTimbre) inst.timbre = newTimbre;
  if (newOrigin) inst.origen_cultural = newOrigin;
  if (newDesc) inst.descripcion_corta = newDesc;

  if (Array.isArray(inst.customSamples) && inst.customSamples.length > 0) {
    inst.nota_raiz = inst.customSamples[0].noteName;
  } else if (newRoot) {
    inst.nota_raiz = newRoot;
  }

  saveCatalogToLocalBackup();
  renderCatalog();
  renderTracksTCP();
  await pushInstrumentToCloud(inst);
  await pushCommunityEdit("instrumentos", inst);
  closeSamplerModal();
  showToast(`💾 Instrumento actualizado y sincronizado: ${inst.nombre}`);
}

function deleteCurrentSamplerInstrument() {
  const inst = state.catalog.instrumentos.find(i => i.id === currentSamplerInstrumentId);
  if (!inst) return;
  if (!confirm(`¿Seguro que deseas eliminar "${inst.nombre}" del catálogo?`)) return;

  state.catalog.instrumentos = state.catalog.instrumentos.filter(i => i.id !== inst.id);
  saveCatalogToLocalBackup();
  renderCatalog();
  renderTracksTCP();
  closeSamplerModal();
  showToast(`🗑 Instrumento "${inst.nombre}" eliminado`);
}

async function createCustomInstrument() {
  const nombre = document.getElementById("custom-inst-name").value.trim();
  if (!nombre) return showToast("Escribe el nombre del instrumento");

  const newInst = {
    id: Date.now(),
    nombre,
    categoria: document.getElementById("custom-inst-cat").value,
    origen_cultural: document.getElementById("custom-inst-origin").value.trim() || "Artesanal / Personalizado",
    nota_raiz: document.getElementById("custom-inst-root").value.trim().toUpperCase() || "C4",
    timbre: document.getElementById("custom-inst-timbre").value,
    envolvente_adsr: { attack: 0.01, decay: 0.3, sustain: 0.8, release: 0.35 },
    descripcion_corta: document.getElementById("custom-inst-desc").value.trim() || "Instrumento personalizado creado en EthnoReaper Studio.",
    customSamples: []
  };

  state.catalog.instrumentos.push(newInst);
  saveCatalogToLocalBackup();
  renderCatalog();
  renderTracksTCP();
  closeNewInstrumentModal();
  await pushInstrumentToCloud(newInst);
  showToast(`🪕 "${nombre}" guardado y sincronizado en la nube.`);
  openSamplerModal(newInst.id);
}


function closeSamplerModal() {
  document.getElementById("sampler-modal").classList.add("hidden");
  currentSamplerInstrumentId = null;
}

// ==========================================================================
// GRABACIÓN EN VIVO Y SEPARACIÓN AUTOMÁTICA DE SERIE DE NOTAS (AUTO-SLICING)
// ==========================================================================
let samplerStream = null;
let samplerRecorder = null;
let samplerRecChunks = [];
let samplerLiveAnalyser = null;
let samplerTunerLoop = null;

async function toggleSamplerLiveRecording() {
  const btn = document.getElementById("btn-sampler-mic-rec");
  const readout = document.getElementById("tuner-live-readout");

  // SI YA ESTÁ GRABANDO -> DETENER Y PROCESAR SERIE DE NOTAS
  if (samplerRecorder && samplerRecorder.state === "recording") {
    samplerRecorder.stop();
    cancelAnimationFrame(samplerTunerLoop);
    if (samplerStream) samplerStream.getTracks().forEach(t => t.stop());
    btn.textContent = "🔴 Rec Nota(s) Live";
    readout.textContent = "⏳ Separando notas y analizando afinación de cada una...";
    return;
  }

  // INICIAR GRABACIÓN CON AFINADOR EN TIEMPO REAL
  try {
    initAudioEngine();
    samplerStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    });

    const micSource = audioCtx.createMediaStreamSource(samplerStream);
    samplerLiveAnalyser = audioCtx.createAnalyser();
    samplerLiveAnalyser.fftSize = 4096;
    micSource.connect(samplerLiveAnalyser);

    samplerRecChunks = [];
    samplerRecorder = new MediaRecorder(samplerStream);
    samplerRecorder.ondataavailable = e => { if (e.data.size > 0) samplerRecChunks.push(e.data); };

    samplerRecorder.onstop = async () => {
      const blob = new Blob(samplerRecChunks, { type: "audio/webm" });
      const arrayBuffer = await blob.arrayBuffer();
      const fullBuffer = await audioCtx.decodeAudioData(arrayBuffer);
      await sliceAndRegisterNotesFromBuffer(fullBuffer, "Toma_Vivo");
    };

    samplerRecorder.start();
    btn.textContent = "⏹ Detener y Reconocer Notas";
    readout.textContent = "🎙 Escuchando... Toca una nota o una serie de notas separadas por una breve pausa.";

    // Bucle de lectura del afinador en tiempo real mientras tocas
    const liveBuf = new Float32Array(samplerLiveAnalyser.fftSize);
    function liveTunerTick() {
      if (!samplerRecorder || samplerRecorder.state !== "recording") return;
      samplerLiveAnalyser.getFloatTimeDomainData(liveBuf);
      let rms = 0;
      for (let i = 0; i < liveBuf.length; i++) rms += liveBuf[i] * liveBuf[i];
      rms = Math.sqrt(rms / liveBuf.length);

      if (rms > 0.015) {
        const fakeAudioBuf = { sampleRate: audioCtx.sampleRate, getChannelData: () => liveBuf };
        const hz = detectPitchHz(fakeAudioBuf);
        const info = freqToNoteDetails(hz);
        readout.textContent = `🔴 GRABANDO | Afinador: ${info.noteName} (${info.freq} Hz | ${info.cents >= 0 ? "+" : ""}${info.cents} cents)`;
      }
      samplerTunerLoop = requestAnimationFrame(liveTunerTick);
    }
    liveTunerTick();
  } catch (err) {
    showToast("⚠ No se pudo acceder al micrófono. Revisa permisos.");
  }
}

function normalizeBufferToTargetRms(audioBuffer, targetRms = 0.22) {
  const numChannels = audioBuffer.numberOfChannels;
  const len = audioBuffer.length;
  let sumSquares = 0;
  let totalSamples = 0;

  for (let ch = 0; ch < numChannels; ch++) {
    const data = audioBuffer.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      if (Math.abs(data[i]) > 0.005) { // Ignorar silencios para medir energía real
        sumSquares += data[i] * data[i];
        totalSamples++;
      }
    }
  }

  const currentRms = totalSamples > 0 ? Math.sqrt(sumSquares / totalSamples) : 0.1;
  // Calcular ganancia para igualar sonoridad, evitando saturación (peak <= 0.92)
  let maxPeak = 0.001;
  for (let ch = 0; ch < numChannels; ch++) {
    const data = audioBuffer.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const abs = Math.abs(data[i]);
      if (abs > maxPeak) maxPeak = abs;
    }
  }

  const desiredGain = targetRms / Math.max(currentRms, 0.01);
  const safeGain = Math.min(desiredGain, 0.92 / maxPeak, 4.0);

  for (let ch = 0; ch < numChannels; ch++) {
    const data = audioBuffer.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      data[i] *= safeGain;
    }
  }
  return audioBuffer;
}

// Separa automáticamente una grabación con múltiples notas en clips individuales
function splitAudioBufferIntoNotes(audioBuffer) {
  const sr = audioBuffer.sampleRate;
  const data = audioBuffer.getChannelData(0);
  const hop = Math.floor(sr * 0.02); // Ventanas de 20 ms
  const energies = [];

  for (let i = 0; i < data.length; i += hop) {
    let sum = 0;
    const end = Math.min(i + hop, data.length);
    for (let j = i; j < end; j++) sum += data[j] * data[j];
    energies.push(Math.sqrt(sum / (end - i)));
  }

  const maxEnergy = Math.max(...energies, 0.001);
  const startThresh = Math.max(0.015, maxEnergy * 0.14); // Umbral de ataque de nota
  const stopThresh = Math.max(0.006, maxEnergy * 0.05);  // Umbral de silencio entre notas

  const segments = [];
  let inNote = false;
  let noteStartSample = 0;
  let silenceFrames = 0;
  const minNoteSamples = Math.floor(sr * 0.12);   // Mínimo 120 ms para ser nota válida
  const minSilenceFrames = 6;                      // ~120 ms de pausa separa dos notas

  for (let f = 0; f < energies.length; f++) {
    const e = energies[f];
    if (!inNote && e >= startThresh) {
      inNote = true;
      noteStartSample = Math.max(0, f * hop - Math.floor(sr * 0.015)); // 15 ms de pre-ataque
      silenceFrames = 0;
    } else if (inNote) {
      if (e < stopThresh) {
        silenceFrames++;
        if (silenceFrames >= minSilenceFrames) {
          const noteEndSample = Math.min(data.length, (f - silenceFrames + 2) * hop);
          if (noteEndSample - noteStartSample >= minNoteSamples) {
            segments.push([noteStartSample, noteEndSample]);
          }
          inNote = false;
        }
      } else {
        silenceFrames = 0;
      }
    }
  }

  if (inNote && data.length - noteStartSample >= minNoteSamples) {
    segments.push([noteStartSample, data.length]);
  }

  // Si todo fue continuo sin pausas, devolver el buffer completo como 1 nota
  if (segments.length === 0) {
    segments.push([0, data.length]);
  }

  // Crear un AudioBuffer recortado y normalizado por cada nota detectada
  return segments.map(([start, end]) => {
    const len = end - start;
    const sliceBuf = audioCtx.createBuffer(audioBuffer.numberOfChannels, len, sr);
    const fadeSamples = Math.min(Math.floor(sr * 0.01), Math.floor(len / 4));

    for (let ch = 0; ch < audioBuffer.numberOfChannels; ch++) {
      const srcCh = audioBuffer.getChannelData(ch);
      const dstCh = sliceBuf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        let env = 1.0;
        if (i < fadeSamples) env = i / fadeSamples;
        else if (i > len - fadeSamples) env = (len - i) / fadeSamples;
        dstCh[i] = srcCh[start + i] * env;
      }
    }
    return normalizeBufferToTargetRms(sliceBuf, 0.22);
  });
}

async function sliceAndRegisterNotesFromBuffer(fullBuffer, baseLabel) {
  const inst = state.catalog.instrumentos.find(i => i.id === currentSamplerInstrumentId);
  if (!inst) return;
  if (!Array.isArray(inst.customSamples)) inst.customSamples = [];
  if (!Array.isArray(inst._decodedBuffers)) inst._decodedBuffers = [];

  const noteSlices = splitAudioBufferIntoNotes(fullBuffer);
  const readout = document.getElementById("tuner-live-readout");

  noteSlices.forEach((sliceBuf, idx) => {
    const detectedHz = detectPitchHz(sliceBuf);
    const info = freqToNoteDetails(detectedHz);
    const wavBlob = audioBufferToWav(sliceBuf);
    const dataUrl = URL.createObjectURL(wavBlob);

    // Convertir a Base64 para persistencia permanente en localStorage
    const reader = new FileReader();
    reader.onload = () => {
      const sampleObj = inst.customSamples.find(s => s._tempUrl === dataUrl);
      if (sampleObj) {
        sampleObj.dataUrl = reader.result;
        delete sampleObj._tempUrl;
        saveCatalogToLocalBackup();
      }
    };
    reader.readAsDataURL(wavBlob);

    inst.customSamples.push({
      id: Date.now() + idx + Math.floor(Math.random() * 999),
      fileName: `${baseLabel}_Nota${idx + 1}_${info.noteName}.wav`,
      freq: info.freq,
      midi: info.midi,
      noteName: info.noteName,
      cents: info.cents,
      dataUrl,
      _tempUrl: dataUrl
    });
    inst._decodedBuffers.push(sliceBuf);
  });

  if (inst.customSamples.length > 0) {
    inst.nota_raiz = inst.customSamples[0].noteName;
  }

  saveCatalogToLocalBackup();
  renderSamplerNotesList();
  renderCatalog();
  readout.textContent = `✅ ¡${noteSlices.length} nota(s) separada(s) y reconocida(s) automáticamente!`;
  showToast(`🎯 ${noteSlices.length} nota(s) detectada(s) en ${inst.nombre}`);
}

// Algoritmo de detección de frecuencia fundamental (Hz) por Autocorrelación
function detectPitchHz(audioBuffer) {
  const sampleRate = audioBuffer.sampleRate;
  const channel = audioBuffer.getChannelData(0);

  // Buscar ventana donde haya mayor energía (evitar silencio inicial)
  let bestStart = 0;
  let maxRms = 0;
  const winSize = Math.min(4096, Math.floor(channel.length / 2));
  if (winSize < 512) return 440;

  for (let i = 0; i < channel.length - winSize; i += 1024) {
    let sum = 0;
    for (let j = 0; j < winSize; j++) sum += channel[i + j] * channel[i + j];
    const rms = Math.sqrt(sum / winSize);
    if (rms > maxRms) {
      maxRms = rms;
      bestStart = i;
    }
  }

  const buf = channel.slice(bestStart, bestStart + winSize);
  const minPeriod = Math.floor(sampleRate / 1400); // Máx ~1400 Hz
  const maxPeriod = Math.floor(sampleRate / 45);   // Mín ~45 Hz
  let bestPeriod = -1;
  let bestCorr = 0;

  for (let period = minPeriod; period <= maxPeriod; period++) {
    let corr = 0;
    let norm1 = 0;
    let norm2 = 0;
    for (let i = 0; i < winSize - period; i++) {
      corr += buf[i] * buf[i + period];
      norm1 += buf[i] * buf[i];
      norm2 += buf[i + period] * buf[i + period];
    }
    const denom = Math.sqrt(norm1 * norm2);
    const normalizedCorr = denom > 0 ? corr / denom : 0;
    if (normalizedCorr > bestCorr) {
      bestCorr = normalizedCorr;
      bestPeriod = period;
    }
  }

  return bestPeriod > 0 ? sampleRate / bestPeriod : 440;
}

function freqToNoteDetails(freq) {
  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const midiFloat = 69 + 12 * Math.log2(freq / 440);
  const midiRound = Math.round(midiFloat);
  const cents = Math.round((midiFloat - midiRound) * 100);
  const name = noteNames[((midiRound % 12) + 12) % 12];
  const octave = Math.floor(midiRound / 12) - 1;
  return {
    midi: midiRound,
    noteName: `${name}${octave}`,
    cents,
    freq: Number(freq.toFixed(2))
  };
}

async function handleInstrumentSamplesUpload(fileList) {
  if (!fileList || fileList.length === 0 || !currentSamplerInstrumentId) return;
  initAudioEngine();
  const inst = state.catalog.instrumentos.find(i => i.id === currentSamplerInstrumentId);
  if (!inst) return;

  if (!Array.isArray(inst.customSamples)) inst.customSamples = [];
  if (!Array.isArray(inst._decodedBuffers)) inst._decodedBuffers = [];

  const readout = document.getElementById("tuner-live-readout");
  readout.textContent = "⏳ Analizando frecuencias con el afinador DSP...";

    for (const file of Array.from(fileList)) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const decodedBuffer = await audioCtx.decodeAudioData(arrayBuffer.slice(0));
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      await sliceAndRegisterNotesFromBuffer(decodedBuffer, cleanName);
    } catch (err) {
      readout.textContent = `⚠ Error al procesar ${file.name}`;
    }
  }
}

function previewCustomSample(instId, idx) {
  initAudioEngine();
  const inst = state.catalog.instrumentos.find(i => i.id === instId);
  const sample = inst?.customSamples?.[idx];
  if (!sample) return;
  triggerInstrumentVoice(audioCtx, autoWahFilter, inst, sample.midi, audioCtx.currentTime, 0.8, 0.8, 0);
}

function removeSingleCustomSample(instId, idx) {
  const inst = state.catalog.instrumentos.find(i => i.id === instId);
  if (!inst) return;
  inst.customSamples.splice(idx, 1);
  if (inst._decodedBuffers) inst._decodedBuffers.splice(idx, 1);
  saveCatalogToLocalBackup();
  renderSamplerNotesList();
  renderCatalog();
}

function clearInstrumentSamples() {
  const inst = state.catalog.instrumentos.find(i => i.id === currentSamplerInstrumentId);
  if (!inst) return;
  inst.customSamples = [];
  inst._decodedBuffers = [];
  saveCatalogToLocalBackup();
  renderSamplerNotesList();
  renderCatalog();
  document.getElementById("tuner-live-readout").textContent = "Muestras eliminadas. Restaurada síntesis física.";
}

async function ensureInstrumentSamplesDecoded(inst) {
  if (!inst || !Array.isArray(inst.customSamples) || inst.customSamples.length === 0) return;
  if (Array.isArray(inst._decodedBuffers) && inst._decodedBuffers.length === inst.customSamples.length) return;

  initAudioEngine();
  inst._decodedBuffers = [];
  for (const s of inst.customSamples) {
    try {
      const res = await fetch(s.dataUrl);
      const arrBuf = await res.arrayBuffer();
      const decBuf = await audioCtx.decodeAudioData(arrBuf);
      normalizeBufferToTargetRms(decBuf, 0.22);
      inst._decodedBuffers.push(decBuf);
    } catch (e) {
      inst._decodedBuffers.push(null);
    }
  }
}


function openNewInstrumentModal() {
  document.getElementById("new-inst-modal").classList.remove("hidden");
}

function closeNewInstrumentModal() {
  document.getElementById("new-inst-modal").classList.add("hidden");
}

// ==========================================================================
// 16. SISTEMA DE AUTENTICACIÓN, ROLES Y GESTIÓN DE USUARIOS (ADMIN)
// ==========================================================================
const ADMIN_OWNER_EMAIL = "observatoriochakana@gmail.com";

let pendingProAction = null;

function isUserAuthenticated() {
  try {
    const saved = JSON.parse(localStorage.getItem("ethnoreaper_session") || "null");
    return Boolean(saved && saved.email);
  } catch (e) {
    return false;
  }
}

function openAuthModal(customMsg = "") {
  const fb = document.getElementById("login-feedback-msg");
  if (fb) fb.textContent = customMsg;
  document.getElementById("auth-gate-modal")?.classList.remove("hidden");
}

function closeAuthModal() {
  pendingProAction = null;
  document.getElementById("auth-gate-modal")?.classList.add("hidden");
}

function requireProAuth(actionCallback) {
  if (isUserAuthenticated()) {
    if (typeof actionCallback === "function") actionCallback();
    return true;
  }
  pendingProAction = actionCallback;
  openAuthModal("🔒 Ingresa tu correo autorizado para usar Importación y Exportación.");
  return false;
}

function getOrCreateDeviceId() {
  let devId = localStorage.getItem("ethnoreaper_device_id");
  if (!devId) {
    devId = "dev-" + Date.now() + "-" + Math.random().toString(36).substring(2, 10);
    localStorage.setItem("ethnoreaper_device_id", devId);
  }
  return devId;
}

function toggleAdminPassField(emailVal) {
  const passInput = document.getElementById("login-pass-input");
  if (!passInput) return;
  const isAdmin = String(emailVal || "").trim().toLowerCase() === ADMIN_OWNER_EMAIL;
  passInput.classList.toggle("hidden", !isAdmin);
}

async function submitAuthLogin() {
  const email = document.getElementById("login-email-input").value.trim().toLowerCase();
  const password = document.getElementById("login-pass-input").value;
  const feedback = document.getElementById("login-feedback-msg");
  const btn = document.getElementById("btn-login-submit");

  if (!email) {
    feedback.textContent = "⚠ Escribe tu correo electrónico.";
    return;
  }

  btn.disabled = true;
  feedback.textContent = "⏳ Verificando acceso...";

  try {
    const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, deviceId: getOrCreateDeviceId() })
    });
    const data = await res.json();

    if (!res.ok || !data.ok) {
      feedback.textContent = `⚠ ${data.error || "Acceso denegado."}`;
      btn.disabled = false;
      return;
    }

    const session = { email: data.email, role: data.role };
    localStorage.setItem("ethnoreaper_session", JSON.stringify(session));
    applyAuthenticatedSession(session);
    showToast(`✅ Bienvenido/a: ${data.email}`);
  } catch (err) {
    if (email === ADMIN_OWNER_EMAIL && password === "tierra12345") {
      const session = { email: ADMIN_OWNER_EMAIL, role: "admin" };
      localStorage.setItem("ethnoreaper_session", JSON.stringify(session));
      applyAuthenticatedSession(session);
      showToast("✅ Acceso Admin (Modo Local)");
    } else {
      feedback.textContent = "⚠ Sin conexión con Render. Intenta en unos segundos.";
    }
  }
  btn.disabled = false;
}

function applyAuthenticatedSession(session) {
  document.getElementById("auth-gate-modal")?.classList.add("hidden");
  const loginBtn = document.getElementById("btn-open-login");
  const badge = document.getElementById("user-session-badge");
  const logoutBtn = document.getElementById("btn-logout");
  const adminBtn = document.getElementById("btn-admin-users-modal");

  if (loginBtn) loginBtn.style.display = "none";
  if (badge) {
    badge.style.display = "inline-block";
    badge.textContent = session.role === "admin" ? "👑 Admin" : `👤 ${session.email}`;
  }
  if (logoutBtn) logoutBtn.style.display = "inline-block";
  if (adminBtn) adminBtn.style.display = session.role === "admin" ? "inline-block" : "none";

  if (typeof pendingProAction === "function") {
    const fn = pendingProAction;
    pendingProAction = null;
    setTimeout(fn, 150);
  }
}


function logoutSession() {
  localStorage.removeItem("ethnoreaper_session");
  location.reload();
}

function initAuthSystem() {
  try {
    const saved = localStorage.getItem("ethnoreaper_session");
    if (saved) {
      const session = JSON.parse(saved);
      if (session && session.email) applyAuthenticatedSession(session);
    }
  } catch (e) {}
}

function openAdminUsersModal() {
  document.getElementById("admin-users-modal")?.classList.remove("hidden");
  loadAdminUsersList();
}

function closeAdminUsersModal() {
  document.getElementById("admin-users-modal")?.classList.add("hidden");
}

async function loadAdminUsersList() {
  const listEl = document.getElementById("admin-users-list");
  if (!listEl) return;
  listEl.innerHTML = "<p class='muted-text'>Cargando correos liberados...</p>";

  try {
    const res = await fetch(`${BACKEND_URL}/api/admin/users`, {
      headers: { "x-admin-email": ADMIN_OWNER_EMAIL }
    });
    const data = await res.json();
    const users = data.users || [];

    if (users.length === 0) {
      listEl.innerHTML = "<p class='muted-text'>Aún no has agregado correos de usuarios.</p>";
      return;
    }

    listEl.innerHTML = users.map(u => {
      const count = Array.isArray(u.devices) ? u.devices.length : 0;
      return `
      <div class="fs-item" style="flex-wrap:wrap;">
        <div>
          <strong>${u.email}</strong>
          <div class="muted-text">Dispositivos: <span style="color:var(--amber-primary);">${count} / 2</span></div>
        </div>
        <div style="display:flex; gap:0.35rem;">
          <button class="btn-xs btn-secondary-warm" onclick="adminResetUserDevices('${u.email}')">🔄 Liberar Dispositivos</button>
          <button class="btn-xs btn-danger" onclick="adminRemoveUser('${u.email}')">✕</button>
        </div>
      </div>`;
    }).join("");
  } catch (e) {
    listEl.innerHTML = "<p class='feedback-msg'>⚠ Esperando conexión con Render.</p>";
  }
}

async function adminAddUser() {
  const input = document.getElementById("admin-new-user-email");
  const email = input.value.trim().toLowerCase();
  if (!email) return showToast("Escribe un correo electrónico");

  const res = await fetch(`${BACKEND_URL}/api/admin/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-email": ADMIN_OWNER_EMAIL },
    body: JSON.stringify({ email })
  });
  const data = await res.json();
  if (!res.ok) return showToast(`⚠ ${data.error}`);
  input.value = "";
  showToast(`✅ Correo liberado (máx. 2 dispositivos): ${email}`);
  loadAdminUsersList();
}

async function adminResetUserDevices(email) {
  await fetch(`${BACKEND_URL}/api/admin/users/reset-devices`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-email": ADMIN_OWNER_EMAIL },
    body: JSON.stringify({ email })
  });
  showToast(`🔄 Dispositivos liberados para ${email}`);
  loadAdminUsersList();
}

async function adminRemoveUser(email) {
  if (!confirm(`¿Revocar el acceso a ${email}?`)) return;
  await fetch(`${BACKEND_URL}/api/admin/users`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", "x-admin-email": ADMIN_OWNER_EMAIL },
    body: JSON.stringify({ email })
  });
  showToast(`🗑 Acceso revocado para ${email}`);
  loadAdminUsersList();
}

window.addEventListener("DOMContentLoaded", () => {
  initAuthSystem();
  loadCatalogFromLocalBackup();
  renderCatalog();
  renderStylesSelectors();
  renderPcKeyboardVisual();
  syncWithBackend();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }

  if (navigator.requestMIDIAccess) {
    navigator.requestMIDIAccess().then(midiAccess => {
      for (const input of midiAccess.inputs.values()) {
        input.onmidimessage = (msg) => {
          const [status, note, velocity] = msg.data;
          if ((status & 0xf0) === 0x90 && velocity > 0) {
            initAudioEngine();
                       const activeTrack = state.tracks.find(t => t.id === state.activeTrackId);
            if (!activeTrack) return;
             const inst = state.catalog.instrumentos.find(i => i.id === activeTrack.instrumentId) || state.catalog.instrumentos[0];
              const atVal = activeTrack.fx?.autotune || 0;
              triggerInstrumentVoice(audioCtx, autoWahFilter, inst, note, audioCtx.currentTime, 0.35, (velocity / 127) * activeTrack.volume, activeTrack.pan, atVal);
              if (state.isRecordingMidi && state.isPlaying) {
              activeTrack.notes.push({ midi: note, step: state.currentStep, len: 2 });
              renderPianoRoll();
            }
          }
        };
      }
    }).catch(() => {});
  }
});

// ==========================================================================
// ESPACIO COMÚN ABIERTO (PARTE A): SESIONES Y PESTAÑAS COMUNITARIAS
// ==========================================================================
let communitySessionsCache = [];

function openShareSessionModal() {
  document.getElementById("share-session-modal")?.classList.remove("hidden");
}

function closeShareSessionModal() {
  document.getElementById("share-session-modal")?.classList.add("hidden");
}

function openCommunityModal(initialTab = "sesiones") {
  document.getElementById("community-hub-modal")?.classList.remove("hidden");
  switchCommunityTab(initialTab);
}

function closeCommunityModal() {
  document.getElementById("community-hub-modal")?.classList.add("hidden");
}

async function pushCommunityEdit(tipo, itemObj) {
  try {
    const cleanCopy = { ...itemObj };
    delete cleanCopy._decodedBuffers;
    const session = JSON.parse(localStorage.getItem("ethnoreaper_session") || "null");
    cleanCopy.editado_por = session?.email || "Músico Comunidad";

    await fetch(`${BACKEND_URL}/api/comunidad/${tipo}/${cleanCopy.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleanCopy)
    });
  } catch (e) {
    console.warn("Edición comunitaria guardada localmente:", e);
  }
}

async function publishCurrentSessionToCommunity() {
  const titulo = (document.getElementById("share-session-title")?.value || "").trim() || `Sesión ${state.bpm} BPM`;
  const autor = (document.getElementById("share-session-author")?.value || "").trim() || "Músico Invitado";
  const descripcion = (document.getElementById("share-session-desc")?.value || "").trim();

  const payload = {
    titulo,
    autor,
    descripcion,
    bpm: state.bpm,
    scale: state.scale,
    baseTuning: state.baseTuning,
    timeSignature: state.timeSignature,
    swing: state.swing,
    tracks: state.tracks,
    fxMaster: {
      reverbSpace: document.getElementById("fx-reverb-space")?.value || "Sala",
      reverbMix: document.getElementById("fx-reverb-mix")?.value || 0,
      delayDiv: document.getElementById("fx-delay-div")?.value || "off",
      delayMix: document.getElementById("fx-delay-mix")?.value || 0,
      autowahQ: document.getElementById("fx-autowah-q")?.value || 0,
      flangerDepth: document.getElementById("fx-flanger-depth")?.value || 0,
      echoMix: document.getElementById("fx-echo-mix")?.value || 0,
      tapeDrive: document.getElementById("fx-tape-drive")?.value || 0,
      shimmerMix: document.getElementById("fx-shimmer-mix")?.value || 0,
      masterVol: document.getElementById("master-volume")?.value || 90
    }
  };

  try {
    showToast("⏳ Publicando sesión en el espacio común...");
    const res = await fetch(`${BACKEND_URL}/api/comunidad/sesiones`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error al publicar");
    closeShareSessionModal();
    showToast(`🌍 ¡Sesión "${titulo}" publicada para toda la comunidad!`);
    openCommunityModal("sesiones");
  } catch (err) {
    showToast(`⚠ No se pudo conectar con Render: ${err.message}`);
  }
}

async function switchCommunityTab(tabName) {
  ["sesiones", "instrumentos", "estilos"].forEach(t => {
    const btn = document.getElementById(`tab-com-${t}`);
    if (btn) btn.className = t === tabName ? "btn-primary-warm btn-sm" : "btn-secondary-warm btn-sm";
  });

  const container = document.getElementById("community-tab-content");
  if (!container) return;

  if (tabName === "sesiones") {
    container.innerHTML = `<p class="muted-text">⏳ Cargando sesiones abiertas de la comunidad...</p>`;
    try {
      const res = await fetch(`${BACKEND_URL}/api/comunidad/sesiones`);
      const data = await res.json();
      communitySessionsCache = data.sesiones || [];

      if (communitySessionsCache.length === 0) {
        container.innerHTML = `<p class="muted-text">Aún no hay sesiones publicadas. ¡Sé el primero en pulsar <strong>📤 Compartir Sesión</strong>!</p>`;
        return;
      }

      container.innerHTML = communitySessionsCache.map(s => `
        <div class="fs-item" style="flex-direction:column; align-items:stretch; gap:0.4rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <div>
              <strong style="color:var(--amber-primary); font-size:0.95rem;">${s.titulo}</strong>
              <div class="muted-text">Por: <strong>${s.autor}</strong> • ${s.bpm} BPM • ${s.scale} (${s.timeSignature || "4/4"}) • ${s.tracks?.length || 0} pistas</div>
            </div>
            <div style="display:flex; gap:0.4rem;">
              <button class="btn-xs btn-secondary-warm" onclick="likeCommunitySession(${s.id})">❤️ ${s.likes || 0}</button>
              <button class="btn-xs btn-primary-warm" onclick="loadCommunitySessionIntoDaw(${s.id})">🎹 Abrir en mi Estudio</button>
            </div>
          </div>
          ${s.descripcion ? `<p class="inst-desc">${s.descripcion}</p>` : ""}
        </div>
      `).join("");
    } catch (e) {
      container.innerHTML = `<p class="feedback-msg">⏳ Despertando servidor Render... Reintentando automáticamente en 4s...</p>`;
      setTimeout(() => {
        if (!document.getElementById("community-hub-modal")?.classList.contains("hidden")) {
          switchCommunityTab("sesiones");
        }
      }, 4000);
    }
    
    } else if (tabName === "instrumentos") {
  const sorted = [...state.catalog.instrumentos].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem;">
      <span class="muted-text">Edita instrumentos abiertos o crea una variante propia si uno está sellado:</span>
      <button class="btn-xs btn-primary-warm" onclick="closeCommunityModal(); openNewInstrumentModal();">+ Nuevo Instrumento</button>
    </div>
    ${sorted.map(inst => `
      <div class="fs-item" style="flex-wrap:wrap;">
        <div>
          <strong>${inst.sealed ? "🔒 " : ""}${inst.nombre}</strong> <span class="inst-badge">${inst.categoria}</span>
          <div class="muted-text">${inst.origen_cultural} • Raíz: ${inst.nota_raiz} ${inst.sealed ? "• <em>Sellado</em>" : ""}</div>
        </div>
        <div style="display:flex; gap:0.35rem;">
          <button class="btn-xs btn-secondary-warm" onclick="auditionInstrument(${inst.id})" title="Escuchar">🔊</button>
          <button class="btn-xs btn-secondary-warm" onclick="cloneInstrumentVariant(${inst.id})" title="Crear copia editable con otro nombre">🧬 Crear Variante</button>
          ${inst.sealed ? "" : `<button class="btn-xs btn-primary-warm" onclick="closeCommunityModal(); openSamplerModal(${inst.id});">✏️ Editar</button>`}
        </div>
      </div>
    `).join("")}
  `;

  } else if (tabName === "estilos") {
    const sortedStyles = [...state.catalog.estilos_musicales].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="muted-text">Ritmos y estilos abiertos. Puedes cargar cualquiera en tu estudio o crear uno nuevo:</span>
        <button class="btn-xs btn-primary-warm" onclick="closeCommunityModal(); openNewStyleModal();">+ Crear Estilo / Ritmo</button>
      </div>
      ${sortedStyles.map(st => `
        <div class="fs-item">
          <div>
            <strong>${st.nombre}</strong>
            <div class="muted-text">${st.bpm_base} BPM • Compás ${st.compas || "4/4"} • Escala: ${st.escala_cuantizacion}</div>
          </div>
          <div style="display:flex; gap:0.35rem;">
            <button class="btn-xs btn-secondary-warm" onclick="editCommunityStylePrompt(${st.id})">✏️ Editar</button>
            <button class="btn-xs btn-primary-warm" onclick="closeCommunityModal(); loadStyleAndOpenStudio(${st.id});">▶ Usar en DAW</button>
          </div>
        </div>
      `).join("")}
    `;
  }
}
// ==========================================================================
// ESPACIO COMÚN ABIERTO (PARTE B): CARGA DE SESIÓN Y EDICIÓN DE ESTILOS
// ==========================================================================
async function likeCommunitySession(sessionId) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/comunidad/sesiones/${sessionId}/like`, { method: "POST" });
    if (res.ok) switchCommunityTab("sesiones");
  } catch (e) {}
}

function loadCommunitySessionIntoDaw(sessionId) {
  const s = communitySessionsCache.find(item => item.id === sessionId);
  if (!s) return;

  updateBpm(s.bpm || 105);
  state.swing = s.swing || 0;
  if (document.getElementById("swing-input")) document.getElementById("swing-input").value = state.swing;
  state.timeSignature = s.timeSignature || "4/4";

  if (s.scale && SCALES_MAP[s.scale]) {
    document.getElementById("scale-select").value = s.scale;
    updateScale(s.scale);
  }
  if (s.baseTuning) {
    document.getElementById("tuning-select").value = s.baseTuning;
    updateBaseTuning(s.baseTuning);
  }

  state.tracks = JSON.parse(JSON.stringify(s.tracks || []));
  state.activeTrackId = state.tracks[0]?.id || null;

  if (s.fxMaster) {
    document.getElementById("fx-reverb-space").value = s.fxMaster.reverbSpace || "Sala";
    document.getElementById("fx-reverb-mix").value = s.fxMaster.reverbMix || 0;
    document.getElementById("fx-delay-div").value = s.fxMaster.delayDiv || "off";
    document.getElementById("fx-delay-mix").value = s.fxMaster.delayMix || 0;
    document.getElementById("fx-autowah-q").value = s.fxMaster.autowahQ || 0;
    document.getElementById("fx-flanger-depth").value = s.fxMaster.flangerDepth || 0;
    document.getElementById("fx-echo-mix").value = s.fxMaster.echoMix || 0;
    document.getElementById("fx-tape-drive").value = s.fxMaster.tapeDrive || 0;
    document.getElementById("fx-shimmer-mix").value = s.fxMaster.shimmerMix || 0;
    document.getElementById("master-volume").value = s.fxMaster.masterVol || 90;
    updateMasterFX();
  }

  closeCommunityModal();
  switchView("studio");
  renderTracksTCP();
  renderPianoRoll();
  showToast(`🌍 Sesión "${s.titulo}" cargada en tu estudio. ¡Listo para tocar o remixear!`);
}

async function editCommunityStylePrompt(styleId) {
  const st = state.catalog.estilos_musicales.find(s => s.id === styleId);
  if (!st) return;
  const nuevoNombre = prompt("Nombre del estilo / ritmo:", st.nombre);
  if (!nuevoNombre) return;
  const nuevoBpm = Number(prompt("BPM base (40 - 240):", st.bpm_base)) || st.bpm_base;
  const nuevoCompas = prompt("Compás (ej: 4/4, 6/8, 3/4, 7/8):", st.compas || "4/4") || st.compas;

  st.nombre = nuevoNombre.trim();
  st.bpm_base = Math.max(40, Math.min(240, nuevoBpm));
  st.compas = nuevoCompas.trim();

  saveCatalogToLocalBackup();
  renderStylesSelectors();
  await pushCommunityEdit("estilos", st);
  switchCommunityTab("estilos");
  showToast(`✅ Estilo "${st.nombre}" actualizado en el espacio común`);
}
async function cloneInstrumentVariant(sourceId) {
  const base = state.catalog.instrumentos.find(i => i.id === sourceId);
  if (!base) return;
  const suggested = `${base.nombre} (Variante)`;
  const newName = prompt(`Nombre para tu nueva variante de "${base.nombre}" (ej: Charango del Sur, Charango de Quirquincho):`, suggested);
  if (!newName || !newName.trim()) return;

  const cleanName = newName.trim();
  const exists = state.catalog.instrumentos.some(i => i.nombre.toLowerCase() === cleanName.toLowerCase());
  if (exists) {
    return showToast("⚠ Ya existe un instrumento con ese nombre. Elige otro nombre distinto.");
  }

  const variant = {
    ...JSON.parse(JSON.stringify(base)),
    id: Date.now(),
    nombre: cleanName,
    sealed: false,
    descripcion_corta: `${base.descripcion_corta || ""} (Variante basada en ${base.nombre})`.trim()
  };

  state.catalog.instrumentos.push(variant);
  saveCatalogToLocalBackup();
  renderCatalog();
  renderTracksTCP();
  await pushInstrumentToCloud(variant);
  await pushCommunityEdit("instrumentos", variant);
  closeCommunityModal();
  showToast(`🧬 Variante "${cleanName}" creada. ¡Ya puedes editarla, grabarle notas o sellarla!`);
  openSamplerModal(variant.id);
}

// ==========================================================================
// HISTORIAL DESHACER (CTRL + Z) EN EL ESTUDIO
// ==========================================================================
const undoHistoryStack = [];

function pushUndoState() {
  try {
    undoHistoryStack.push(JSON.stringify(state.tracks));
    if (undoHistoryStack.length > 20) undoHistoryStack.shift();
  } catch (e) {}
}

function undoLastTrackChange() {
  if (undoHistoryStack.length === 0) {
    return showToast("⚠ No hay acciones recientes para deshacer.");
  }
  const prevJson = undoHistoryStack.pop();
  state.tracks = JSON.parse(prevJson);
  renderTracksTCP();
  renderPianoRoll();
  showToast("↩ Último cambio deshecho");
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !["INPUT", "TEXTAREA"].includes(e.target.tagName)) {
    e.preventDefault();
    undoLastTrackChange();
  }
});

// ==========================================================================
// MÓDULO BORDÓN MULTI-INSTRUMENTO (CONSOLA DE BORDONES + DURACIÓN AJUSTABLE)
// ==========================================================================
let droneVoicesList = [
  {
    id: 1,
    active: false,
    instrumentId: 12, // Didgeridoo por defecto
    rootMidi: 38,     // D2
    harmony: "fifth", // Tónica + 5ª
    detuneCents: 0,
    pulseMode: "continuous", // continuous | 1x | 0.5x | 2x | ternary
    targetDurationSec: 30,   // Duración inicial en segundos (30s por defecto)
    volume: 0.55,
    pan: 0,
    reverb: 0.25,
    echo: 0.15,
    _timer: null
  }
];

function addDroneVoiceCard() {
  const defaultInst = state.catalog.instrumentos[droneVoicesList.length % state.catalog.instrumentos.length];
  droneVoicesList.push({
    id: Date.now() + Math.floor(Math.random() * 999),
    active: false,
    instrumentId: defaultInst ? defaultInst.id : 1,
    rootMidi: 38,
    harmony: "root",
    detuneCents: 0,
    pulseMode: "continuous",
    targetDurationSec: 30,
    volume: 0.50,
    pan: droneVoicesList.length % 2 === 0 ? -0.25 : 0.25,
    reverb: 0.2,
    echo: 0,
    _timer: null
  });
  renderDroneVoicesConsole();
}

function removeDroneVoiceCard(id) {
  stopDroneVoiceEngine(id);
  droneVoicesList = droneVoicesList.filter(d => d.id !== id);
  renderDroneVoicesConsole();
}

function updateDroneVoiceParam(id, prop, val) {
  const d = droneVoicesList.find(item => item.id === id);
  if (!d) return;
  d[prop] = ["harmony", "pulseMode"].includes(prop) ? val : Number(val);
  if (d.active) {
    stopDroneVoiceEngine(id);
    startDroneVoiceEngine(id);
  }
}

function toggleDroneVoiceActive(id) {
  const d = droneVoicesList.find(item => item.id === id);
  if (!d) return;
  if (d.active) {
    stopDroneVoiceEngine(id);
    showToast("⏹ Bordón detenido");
  } else {
    startDroneVoiceEngine(id);
    showToast("🌬 Bordón encendido");
  }
  renderDroneVoicesConsole();
}

function renderDroneVoicesConsole() {
  const container = document.getElementById("drone-voices-container");
  if (!container) return;

  const sortedInsts = [...state.catalog.instrumentos].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const rootNotes = [
    { midi: 36, label: "C2 (Do Grave)" }, { midi: 38, label: "D2 (Re Grave)" },
    { midi: 40, label: "E2 (Mi Grave)" }, { midi: 41, label: "F2 (Fa Grave)" },
    { midi: 43, label: "G2 (Sol Grave)" }, { midi: 45, label: "A2 (La Grave)" },
    { midi: 48, label: "C3 (Do Medio)" }, { midi: 50, label: "D3 (Re Medio)" },
    { midi: 52, label: "E3 (Mi Medio)" }, { midi: 55, label: "G3 (Sol Medio)" },
    { midi: 57, label: "A3 (La Medio)" }
  ];

  container.innerHTML = droneVoicesList.map((d, idx) => {
    const instOptions = sortedInsts.map(i =>
      `<option value="${i.id}" ${i.id === d.instrumentId ? "selected" : ""}>${i.nombre} (${i.categoria})</option>`
    ).join("");

    const noteOptions = rootNotes.map(n =>
      `<option value="${n.midi}" ${n.midi === d.rootMidi ? "selected" : ""}>${n.label}</option>`
    ).join("");

    return `
      <div class="tape-lane-card ${d.active ? "active-lane" : ""}">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <button class="transport-btn ${d.active ? "active-play" : ""}" onclick="toggleDroneVoiceActive(${d.id})">
              ${d.active ? "⏹ Apagar Bordón" : "▶ Encender Bordón"}
            </button>
            <strong style="color:var(--amber-primary);">Bordón #${idx + 1}</strong>
          </div>
          <div style="display:flex; gap:0.35rem; align-items:center; flex-wrap:wrap;">
            <label class="small-label">Duración Pista:
              <select class="warm-select" style="padding:0.2rem 0.4rem; font-size:0.75rem;" onchange="handleDroneCardDurationChange(${d.id}, this)">
                <option value="15" ${d.targetDurationSec === 15 ? "selected" : ""}>15 seg</option>
                <option value="30" ${d.targetDurationSec === 30 ? "selected" : ""}>30 seg</option>
                <option value="60" ${d.targetDurationSec === 60 ? "selected" : ""}>1 min (60s)</option>
                <option value="120" ${d.targetDurationSec === 120 ? "selected" : ""}>2 min (120s)</option>
                <option value="180" ${d.targetDurationSec === 180 ? "selected" : ""}>3 min (180s)</option>
                <option value="300" ${d.targetDurationSec === 300 ? "selected" : ""}>5 min (300s)</option>
                <option value="600" ${d.targetDurationSec === 600 ? "selected" : ""}>10 min (600s)</option>
                <option value="900" ${d.targetDurationSec === 900 ? "selected" : ""}>15 min (900s)</option>
                ${![15, 30, 60, 120, 180, 300, 600, 900, -1].includes(d.targetDurationSec) ? `<option value="${d.targetDurationSec}" selected>✏️ ${Math.round(d.targetDurationSec / 60)} min (${d.targetDurationSec}s)</option>` : ""}
                <option value="custom">✏️ Ingresar minutos...</option>

                <option value="-1" ${d.targetDurationSec === -1 ? "selected" : ""}>Igual a pista más larga</option>
              </select>
            </label>
            <button class="btn-xs btn-primary-warm" onclick="promoteDroneToTrack(${d.id})" title="Crear pista con esta duración en la Cinta Multipista">+ Crear Pista Bordón</button>
            <button class="btn-xs btn-danger" onclick="removeDroneVoiceCard(${d.id})" title="Eliminar bordón">✕</button>
          </div>
        </div>

        <div class="tape-lane-controls">
          <label>Instrumento / Timbre:
            <select class="warm-select" style="padding:0.2rem 0.45rem; font-size:0.78rem;" onchange="updateDroneVoiceParam(${d.id}, 'instrumentId', this.value)">
              ${instOptions}
            </select>
          </label>

          <label>Nota Base:
            <select class="warm-select" style="padding:0.2rem 0.4rem; font-size:0.78rem;" onchange="updateDroneVoiceParam(${d.id}, 'rootMidi', this.value)">
              ${noteOptions}
            </select>
          </label>

          <label>Armonía:
            <select class="warm-select" style="padding:0.2rem 0.4rem; font-size:0.78rem;" onchange="updateDroneVoiceParam(${d.id}, 'harmony', this.value)">
              <option value="root" ${d.harmony === "root" ? "selected" : ""}>Solo Tónica</option>
              <option value="fifth" ${d.harmony === "fifth" ? "selected" : ""}>Tónica + 5ª Justa</option>
              <option value="fourth" ${d.harmony === "fourth" ? "selected" : ""}>Tónica + 4ª Justa</option>
              <option value="octave" ${d.harmony === "octave" ? "selected" : ""}>Tónica + Octava</option>
              <option value="open_chord" ${d.harmony === "open_chord" ? "selected" : ""}>Acorde Ancestral (1-5-8)</option>
            </select>
          </label>

          <label>Tempo / Pulso:
            <select class="warm-select" style="padding:0.2rem 0.4rem; font-size:0.78rem;" onchange="updateDroneVoiceParam(${d.id}, 'pulseMode', this.value)">
              <option value="continuous" ${d.pulseMode === "continuous" ? "selected" : ""}>🌬 Continuo (Arco Infinito)</option>
              <option value="0.5x" ${d.pulseMode === "0.5x" ? "selected" : ""}>🐢 Pulso Lento (Blancas)</option>
              <option value="1x" ${d.pulseMode === "1x" ? "selected" : ""}>🥁 Pulso Tierra (Negras)</option>
              <option value="2x" ${d.pulseMode === "2x" ? "selected" : ""}>⚡ Pulso Rápido (Corcheas)</option>
              <option value="ternary" ${d.pulseMode === "ternary" ? "selected" : ""}>💃 Pulso 6/8 (Tresillo)</option>
            </select>
          </label>
        </div>

        <div class="tape-lane-controls">
          <label>Frec. Fina (cents):
            <input type="number" min="-50" max="50" step="2" value="${d.detuneCents}" style="width:54px; padding:0.2rem;" onchange="updateDroneVoiceParam(${d.id}, 'detuneCents', this.value)" />
          </label>
          <label>Nivel:
            <input type="range" min="0.05" max="1.0" step="0.05" value="${d.volume}" style="width:70px; accent-color:var(--amber-primary);" oninput="updateDroneVoiceParam(${d.id}, 'volume', this.value)" />
          </label>
          <label>Pan (L/R):
            <input type="range" min="-1" max="1" step="0.1" value="${d.pan}" style="width:65px; accent-color:var(--amber-primary);" oninput="updateDroneVoiceParam(${d.id}, 'pan', this.value)" />
          </label>
          <label>Reverb:
            <input type="range" min="0" max="0.8" step="0.05" value="${d.reverb}" style="width:65px; accent-color:var(--amber-primary);" oninput="updateDroneVoiceParam(${d.id}, 'reverb', this.value)" />
          </label>
          <label>Eco:
            <input type="range" min="0" max="0.8" step="0.05" value="${d.echo}" style="width:65px; accent-color:var(--amber-primary);" oninput="updateDroneVoiceParam(${d.id}, 'echo', this.value)" />
          </label>
        </div>
      </div>
    `;
  }).join("");
}

function getDroneHarmonyIntervals(harmony) {
  if (harmony === "fifth") return Array.of(0, 7);
  if (harmony === "fourth") return Array.of(0, 5);
  if (harmony === "octave") return Array.of(0, 12);
  if (harmony === "open_chord") return Array.of(0, 7, 12);
  return Array.of(0);
}

async function startDroneVoiceEngine(id) {
  const d = droneVoicesList.find(item => item.id === id);
  if (!d) return;
  initAudioEngine();
  if (audioCtx.state === "suspended") await audioCtx.resume();

  const inst = state.catalog.instrumentos.find(i => i.id === Number(d.instrumentId)) || state.catalog.instrumentos[0];
  await ensureInstrumentSamplesDecoded(inst);

  d.active = true;
  const intervals = getDroneHarmonyIntervals(d.harmony);
  const beatMs = (60 / state.bpm) * 1000;

  let intervalMs = beatMs;
  let noteDurSec = (beatMs / 1000) * 0.85;

  if (d.pulseMode === "continuous") {
    intervalMs = 1500;
    noteDurSec = 2.2;
  } else if (d.pulseMode === "0.5x") {
    intervalMs = beatMs * 2;
    noteDurSec = (beatMs * 1.8) / 1000;
  } else if (d.pulseMode === "2x") {
    intervalMs = beatMs / 2;
    noteDurSec = (beatMs * 0.42) / 1000;
  } else if (d.pulseMode === "ternary") {
    intervalMs = beatMs / 1.5;
    noteDurSec = (beatMs * 0.55) / 1000;
  }

  const triggerCycle = () => {
    if (!d.active) return;
    const droneFxChain = createTrackFxChain(audioCtx, autoWahFilter, {
      reverb: d.reverb,
      echo: d.echo,
      delay: 0,
      tape: 15
    });

    const origTuning = state.baseTuning;
    state.baseTuning = origTuning * Math.pow(2, (d.detuneCents || 0) / 1200);

    intervals.forEach((iv, idx) => {
      const voiceGain = idx === 0 ? d.volume : d.volume * 0.68;
      triggerInstrumentVoice(
        audioCtx,
        droneFxChain,
        inst,
        d.rootMidi + iv,
        audioCtx.currentTime,
        noteDurSec,
        voiceGain,
        d.pan,
        0
      );
    });

    state.baseTuning = origTuning;
  };

  triggerCycle();
  d._timer = setInterval(triggerCycle, intervalMs);
}

function stopDroneVoiceEngine(id) {
  const d = droneVoicesList.find(item => item.id === id);
  if (!d) return;
  d.active = false;
  if (d._timer) {
    clearInterval(d._timer);
    d._timer = null;
  }
}

function refreshEthnicDronePitch() {
  droneVoicesList.forEach(d => {
    if (d.active) {
      stopDroneVoiceEngine(d.id);
      startDroneVoiceEngine(d.id);
    }
  });
}

function fillTrackWithDronePattern(track, droneConfig, desiredSec) {
  const stepSec = 60 / state.bpm / 4;
  let targetSec = Number(desiredSec);

  // Si eligió "Igual a pista más larga" (-1), calcular la duración máxima de las otras pistas
  if (targetSec <= 0) {
    targetSec = 16; // Mínimo 16 segundos si aún no hay otras pistas
    state.importedAudioTracks.forEach(a => {
      if (a.audioEl && isFinite(a.audioEl.duration) && a.audioEl.duration > targetSec) targetSec = a.audioEl.duration;
    });
    state.micClips.forEach(c => {
      if (c.audioEl && isFinite(c.audioEl.duration) && c.audioEl.duration > targetSec) targetSec = c.audioEl.duration;
    });
    state.tracks.forEach(t => {
      if (t.id !== track.id && Array.isArray(t.notes) && t.notes.length > 0) {
        const last = Math.max(...t.notes.map(n => (n.step || 0) + (n.len || 1)));
        if (last * stepSec > targetSec) targetSec = last * stepSec;
      }
    });
  }

  const totalTargetSteps = Math.max(16, Math.ceil(targetSec / stepSec));
  const intervals = getDroneHarmonyIntervals(droneConfig.harmony);
  const stepStride = droneConfig.pulseMode === "continuous" ? 16 : droneConfig.pulseMode === "0.5x" ? 8 : droneConfig.pulseMode === "2x" ? 2 : droneConfig.pulseMode === "ternary" ? 3 : 4;
  const noteLen = droneConfig.pulseMode === "continuous" ? 16 : Math.max(1, Math.floor(stepStride * 0.85));

  track.notes = [];
  for (let step = 0; step < totalTargetSteps; step += stepStride) {
    intervals.forEach((iv, idx) => {
      track.notes.push({
        midi: droneConfig.rootMidi + iv,
        step,
        len: Math.min(noteLen, totalTargetSteps - step),
        vel: idx === 0 ? 0.9 : 0.65
      });
    });
  }

  track.droneDurationSec = Math.round(targetSec);
  updateTotalStepsFromLongestTrack();
}

function resizeDroneTrackDuration(trackId, newSecVal) {
  const tr = state.tracks.find(t => t.id === trackId);
  if (!tr || !tr.droneSourceConfig) return;
  pushUndoState();
  fillTrackWithDronePattern(tr, tr.droneSourceConfig, Number(newSecVal));
  renderPianoRoll();
  showToast(`⏱ Duración de "${tr.name}" ajustada a ${tr.droneDurationSec}s`);
}

function promoteDroneToTrack(id) {
  const d = droneVoicesList.find(item => item.id === id);
  if (!d) return;
  pushUndoState();

  const newTrack = addNewTrack(d.instrumentId);
  newTrack.name = `🌬 Bordón (${newTrack.name})`;
  newTrack.volume = d.volume;
  newTrack.pan = d.pan;
  newTrack.detuneCents = d.detuneCents;
  newTrack.fx.reverb = d.reverb;
  newTrack.fx.echo = d.echo;

  // Guardar configuración del bordón en la pista para permitir redimensionarla después
  newTrack.droneSourceConfig = {
    rootMidi: d.rootMidi,
    harmony: d.harmony,
    pulseMode: d.pulseMode
  };

  fillTrackWithDronePattern(newTrack, newTrack.droneSourceConfig, d.targetDurationSec);

  switchEditorTab("multitrack");
  renderTracksTCP();
  renderPianoRoll();
  showToast(`🌬 Pista de Bordón creada (${newTrack.droneDurationSec}s) en Cinta Multipista`);
}

// ==========================================================================
// FASE 3: AFINADOR PRO MULTI-INSTRUMENTO Y MICROTONAL
// ==========================================================================
const TUNER_PROFILES = {
  chromatic: {
    family: "⚡ Referencia Universal & Electrófonos",
    name: "Cromático Universal (Todas las notas C1–C6)",
    desc: "Detecta cualquier frecuencia fundamental y muestra su desviación exacta en cents respecto a La4.",
    strings: []
  },
  charango: {
    family: "🎸 Cordófonos (Instrumentos de Cuerda)",
    name: "Charango Andino (Temple Natural: G4-C5-E5-A4-E4)",
    desc: "Cordófono andino de 5 órdenes dobles. Afinación tradicional estándar.",
    strings: [
      { label: "1ª Cuerda (Mi5)", note: "E5", midi: 76 },
      { label: "2ª Cuerda (La4)", note: "A4", midi: 69 },
      { label: "3ª Cuerda (Mi4/5)", note: "E4", midi: 64 },
      { label: "4ª Cuerda (Do5)", note: "C5", midi: 72 },
      { label: "5ª Cuerda (Sol4)", note: "G4", midi: 67 }
    ]
  },
  guitar: {
    family: "🎸 Cordófonos (Instrumentos de Cuerda)",
    name: "Guitarra Acústica / Clásica (E2-A2-D3-G3-B3-E4)",
    desc: "Afinación estándar de 6 cuerdas pulsadas.",
    strings: [
      { label: "1ª (Mi4)", note: "E4", midi: 64 },
      { label: "2ª (Si3)", note: "B3", midi: 59 },
      { label: "3ª (Sol3)", note: "G3", midi: 55 },
      { label: "4ª (Re3)", note: "D3", midi: 50 },
      { label: "5ª (La2)", note: "A2", midi: 45 },
      { label: "6ª (Mi2)", note: "E2", midi: 40 }
    ]
  },
  cuatro: {
    family: "🎸 Cordófonos (Instrumentos de Cuerda)",
    name: "Cuatro Venezolano (A3-D4-F#4-B3)",
    desc: "Cordófono tradicional llanero de 4 cuerdas con temple reentrante.",
    strings: [
      { label: "1ª (Si3)", note: "B3", midi: 59 },
      { label: "2ª (Fa#4)", note: "F#4", midi: 66 },
      { label: "3ª (Re4)", note: "D4", midi: 62 },
      { label: "4ª (La3)", note: "A3", midi: 57 }
    ]
  },
  sitar_oud: {
    family: "🎸 Cordófonos (Instrumentos de Cuerda)",
    name: "Sitar / Oud (Cuerdas Maestras y Simpáticas)",
    desc: "Laúdes de Oriente Medio e India. Calibra la tónica (Sa/Do o Re) y la quinta (Pa/Sol).",
    strings: [
      { label: "Bordón Grave (Do3)", note: "C3", midi: 48 },
      { label: "Tónica Re (Re3)", note: "D3", midi: 50 },
      { label: "Quinta Pa (Sol3)", note: "G3", midi: 55 },
      { label: "Tónica Media (Do4)", note: "C4", midi: 60 },
      { label: "Re Medio (Re4)", note: "D4", midi: 62 }
    ]
  },
  quena: {
    family: "🌬 Aerófonos (Instrumentos de Viento)",
    name: "Quena Tradicional en Sol (G4)",
    desc: "Aerófono de bisel andino. Verifica la afinación de la fundamental y su octava soplada.",
    strings: [
      { label: "Fundamental (Sol4)", note: "G4", midi: 67 },
      { label: "2º Grado (La4)", note: "A4", midi: 69 },
      { label: "3º Grado (Si4)", note: "B4", midi: 71 },
      { label: "4º Grado (Do5)", note: "C5", midi: 72 },
      { label: "5º Grado (Re5)", note: "D5", midi: 74 },
      { label: "Octava (Sol5)", note: "G5", midi: 79 }
    ]
  },
  zampona: {
    family: "🌬 Aerófonos (Instrumentos de Viento)",
    name: "Zampoña / Siku (Ira y Arka en Mi Menor / Sol)",
    desc: "Flauta de pan de doble hilera del Altiplano. Verifica la columna de aire por tubo.",
    strings: [
      { label: "Tubo Grave (Mi4)", note: "E4", midi: 64 },
      { label: "Sol4 (Arka)", note: "G4", midi: 67 },
      { label: "Si4 (Arka)", note: "B4", midi: 71 },
      { label: "Re5 (Ira)", note: "D5", midi: 74 },
      { label: "Mi5 (Octava)", note: "E5", midi: 76 }
    ]
  },
  didgeridoo: {
    family: "🌬 Aerófonos (Instrumentos de Viento)",
    name: "Didgeridoo / Trutruka (Bordones Graves)",
    desc: "Aerófonos naturales de tubo largo. Identifica la nota fundamental del bordón.",
    strings: [
      { label: "Bordón Do (C2)", note: "C2", midi: 36 },
      { label: "Bordón Re (D2)", note: "D2", midi: 38 },
      { label: "Bordón Mi (E2)", note: "E2", midi: 40 },
      { label: "Bordón Fa (F2)", note: "F2", midi: 41 },
      { label: "Bordón Sol (G2)", note: "G2", midi: 43 }
    ]
  },
  tabla_perc: {
    family: "🥁 Membranófonos (Percusión de Parche Afinable)",
    name: "Tabla India (Dayan y Baya)",
    desc: "Membranófonos de parche tensado. El Dayan se afina exactamente a la tónica (Sa) de la obra.",
    strings: [
      { label: "Baya Grave (Sol2)", note: "G2", midi: 43 },
      { label: "Dayan en Do (C3)", note: "C3", midi: 48 },
      { label: "Dayan en Re (D3)", note: "D3", midi: 50 },
      { label: "Dayan en Mi (E3)", note: "E3", midi: 52 }
    ]
  },
  kultrun_bombo: {
    family: "🥁 Membranófonos (Percusión de Parche Afinable)",
    name: "Kultrún / Bombo Legüero / Timbal",
    desc: "Tambores de cuero cuya tensión define la fundamental grave de la base rítmica.",
    strings: [
      { label: "Bombo Grave (Mi2)", note: "E2", midi: 40 },
      { label: "Kultrún Tierra (Sol2)", note: "G2", midi: 43 },
      { label: "Parche Agudo (Do3)", note: "C3", midi: 48 }
    ]
  },
  handpan: {
    family: "🔔 Idiófonos (Cuerpo Sólido Vibrante)",
    name: "Handpan / Hang Drum (Escala D Kurd)",
    desc: "Idiófono metálico cuya resonancia nace de su propia estructura sólida, sin cuerdas ni parches.",
    strings: [
      { label: "Ding Central (Re3)", note: "D3", midi: 50 },
      { label: "La3", note: "A3", midi: 57 },
      { label: "Sib3", note: "Bb3", midi: 58 },
      { label: "Do4", note: "C4", midi: 60 },
      { label: "Re4", note: "D4", midi: 62 },
      { label: "Mi4", note: "E4", midi: 64 },
      { label: "Fa4", note: "F4", midi: 65 }
    ]
  },
  kalimba_marimba: {
    family: "🔔 Idiófonos (Cuerpo Sólido Vibrante)",
    name: "Kalimba / Marimba / Balafón / Xilófono",
    desc: "Idiófonos de lengüetas metálicas o láminas de madera afinadas por longitud y masa.",
    strings: [
      { label: "Tónica (Do4)", note: "C4", midi: 60 },
      { label: "3ª Mayor (Mi4)", note: "E4", midi: 64 },
      { label: "5ª Justa (Sol4)", note: "G4", midi: 67 },
      { label: "Octava (Do5)", note: "C5", midi: 72 },
      { label: "Agudo (Mi5)", note: "E5", midi: 76 }
    ]
  },
  trompe_gong: {
    family: "🔔 Idiófonos (Cuerpo Sólido Vibrante)",
    name: "Trompe (Arpa de Boca) / Gong / Campanas",
    desc: "Idiófonos metálicos de armónicos puros y cuerpo sólido vibrante.",
    strings: [
      { label: "Fundamental Trompe (Re3)", note: "D3", midi: 50 },
      { label: "Armónico 3º (La4)", note: "A4", midi: 69 },
      { label: "Armónico 4º (Re5)", note: "D5", midi: 74 },
      { label: "Campana / Triángulo (La5)", note: "A5", midi: 81 }
    ]
  }
};

let proTunerStream = null;
let proTunerAnalyser = null;
let proTunerRaf = null;
let isProTunerActive = false;
let currentTunerProfile = "charango";

function renderProTunerUI() {
  const container = document.getElementById("pro-tuner-container");
  if (!container) return;

  const profile = TUNER_PROFILES[currentTunerProfile] || TUNER_PROFILES.chromatic;

  // Agrupar perfiles por familia organológica (<optgroup>)
  const familiesMap = {};
  Object.entries(TUNER_PROFILES).forEach(([key, val]) => {
    if (!familiesMap[val.family]) familiesMap[val.family] = [];
    familiesMap[val.family].push({ key, ...val });
  });

  const groupedOptionsHtml = Object.entries(familiesMap).map(([famName, items]) => `
    <optgroup label="${famName}">
      ${items.map(it => `<option value="${it.key}" ${it.key === currentTunerProfile ? "selected" : ""}>${it.name}</option>`).join("")}
    </optgroup>
  `).join("");

  const stringsHtml = profile.strings.length > 0
    ? `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:0.5rem; margin-top:0.8rem;">
        ${profile.strings.map(s => {
          const exactHz = midiToFreq(s.midi).toFixed(1);
          return `
            <button class="style-preset-btn" onclick="playTunerReferenceTone(${s.midi}, '${s.label}')" style="text-align:center;">
              <strong>${s.label}</strong>
              <span>${exactHz} Hz (Oír tono guía)</span>
            </button>
          `;
        }).join("")}
      </div>`
    : `<p class="muted-text mt-sm">Modo cromático libre: detecta cualquier nota entre C1 y C6 ajustada a La4 = ${state.baseTuning} Hz.</p>`;

  container.innerHTML = `
    <div class="tape-lane-card active-lane" style="max-width:760px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h3 style="color:var(--amber-primary);">🎯 Afinador Pro Multi-Instrumento</h3>
          <span class="muted-text">Afinación maestra: <strong>La4 = ${state.baseTuning} Hz</strong> (${state.scale})</span>
        </div>
        <button id="btn-pro-tuner-toggle" class="${isProTunerActive ? "btn-danger" : "btn-primary-warm"}" onclick="toggleProTunerMic()">
          ${isProTunerActive ? "⏹ Apagar Micrófono" : "🎙 Encender Afinador"}
        </button>
      </div>

      <div style="margin-top:0.5rem;">
        <label class="small-label">Familia Organológica e Instrumento:</label>
        <select class="warm-select full-width" onchange="currentTunerProfile=this.value; renderProTunerUI();">
          ${groupedOptionsHtml}
        </select>
        <p class="muted-text" style="font-size:0.78rem; margin-top:0.35rem; color:var(--amber-primary);">
          <strong>${profile.family}:</strong> <span style="color:var(--text-muted);">${profile.desc}</span>
        </p>
      </div>

      <!-- PANTALLA DE AGUJA VISUAL -->
      <div style="background:#0d0b0a; border:1px solid var(--border-warm); border-radius:10px; padding:1.2rem; text-align:center; margin-top:0.6rem;">
        <div id="tuner-big-note" style="font-size:3rem; font-weight:800; font-family:var(--font-mono); color:var(--amber-primary); line-height:1.1;">--</div>
        <div id="tuner-big-hz" class="muted-text" style="font-family:var(--font-mono); margin-top:0.25rem;">0.00 Hz • 0 cents</div>

        <div style="position:relative; height:16px; background:#1d1916; border-radius:99px; margin:0.9rem auto 0.3rem; max-width:420px; border:1px solid var(--border-warm);">
  <div style="position:absolute; left:50%; top:0; bottom:0; width:3px; background:var(--sage-green); transform:translateX(-50%);"></div>
  <div id="tuner-needle-dot" style="position:absolute; left:50%; top:2px; width:12px; height:12px; border-radius:50%; background:var(--amber-primary); transform:translateX(-50%); transition:left 0.06s;"></div>
</div>
<div style="display:flex; justify-content:space-between; max-width:420px; margin:0 auto; font-size:0.7rem; color:var(--text-muted); font-family:var(--font-mono);">
  <span>-50 cents (Bajo)</span>
  <span style="color:var(--sage-green);">0 (Afinado)</span>
  <span>+50 cents (Alto)</span>
</div>

      ${stringsHtml}
    </div>
  `;
}

function playTunerReferenceTone(midi, label) {
  initAudioEngine();
  const freq = midiToFreq(midi);
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.28, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + 1.65);
  showToast(`🔔 Tono guía: ${label} (${freq.toFixed(1)} Hz)`);
}

async function toggleProTunerMic() {
  if (isProTunerActive) {
    isProTunerActive = false;
    cancelAnimationFrame(proTunerRaf);
    if (proTunerStream) {
      proTunerStream.getTracks().forEach(t => t.stop());
      proTunerStream = null;
    }
    renderProTunerUI();
    return;
  }

  try {
    initAudioEngine();
    proTunerStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    });
    const src = audioCtx.createMediaStreamSource(proTunerStream);
    proTunerAnalyser = audioCtx.createAnalyser();
    proTunerAnalyser.fftSize = 4096;
    src.connect(proTunerAnalyser);

    isProTunerActive = true;
    renderProTunerUI();

    const buf = new Float32Array(proTunerAnalyser.fftSize);
    const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

    const updateTunerLoop = () => {
      if (!isProTunerActive) return;
      proTunerAnalyser.getFloatTimeDomainData(buf);
      const { hz, confidence, rms } = detectVocalPitchPro(buf, audioCtx.sampleRate);

      const noteEl = document.getElementById("tuner-big-note");
      const hzEl = document.getElementById("tuner-big-hz");
      const dotEl = document.getElementById("tuner-needle-dot");

      if (rms > 0.012 && hz > 40 && confidence >= 0.80 && noteEl && hzEl && dotEl) {
        const midiFloat = 69 + 12 * Math.log2(hz / state.baseTuning);
        const midiRound = Math.round(midiFloat);
        const cents = Math.round((midiFloat - midiRound) * 100);
        const name = noteNames[((midiRound % 12) + 12) % 12];
        const oct = Math.floor(midiRound / 12) - 1;
        const inTune = Math.abs(cents) <= 5;

        noteEl.textContent = `${name}${oct}`;
        noteEl.style.color = inTune ? "var(--sage-green)" : "var(--amber-primary)";
        hzEl.textContent = `${hz.toFixed(2)} Hz • ${cents >= 0 ? "+" : ""}${cents} cents`;

        const clampedCents = Math.max(-50, Math.min(50, cents));
        const pct = 50 + clampedCents;
        dotEl.style.left = `${pct}%`;
        dotEl.style.background = inTune ? "var(--sage-green)" : "var(--amber-primary)";
      }
      proTunerRaf = requestAnimationFrame(updateTunerLoop);
    };
    updateTunerLoop();
  } catch (err) {
    showToast("⚠ No se pudo acceder al micrófono para el afinador.");
  }
}

// ==========================================================================
// FASE 4: ACOMPAÑANTE RÍTMICO UNIVERSAL + PEDALERA LIVE LOOPER ACÚSTICO
// ==========================================================================
let vDrummerTimer = null;
let vDrummerStep = 0;
let vDrummerFillRequested = false;

const VIRTUAL_DRUM_GROOVES = {
  huayno: { name: "Huayno / Trotes Andinos (4/4)", steps: 16, pattern: [1, 0, 0.6, 0.7, 1, 0, 0.6, 0.7, 1, 0, 0.6, 0.7, 1, 0.5, 0.8, 0.6] },
  cueca_68: { name: "Cueca / Purrún / Landó (6/8)", steps: 12, pattern: [1, 0, 0.5, 0.85, 0, 0.6, 1, 0, 0.7, 0.9, 0.5, 0.8] },
  chacarera: { name: "Chacarera / Zamba (6/8 Polirrítmico)", steps: 12, pattern: [0.6, 0, 0.9, 1, 0, 0.5, 0.8, 0, 1, 0, 0.85, 0] },
  afro_groov: { name: "Afro-Tribal / Djembe Groove (4/4)", steps: 16, pattern: [1, 0, 0.7, 0, 0.85, 0.6, 0, 0.9, 1, 0, 0.7, 0.6, 0.9, 0, 0.8, 0.7] },
  sufi_78: { name: "Ritmo Sufi / Balcánico Asimétrico (7/8)", steps: 14, pattern: [1, 0, 0.6, 0, 0.9, 0, 0.6, 0, 1, 0, 0.7, 0.8, 0, 0.6] }
};

let customAudioGrooves = [];
let vDrumCustomRec = null;
let isVDrumRecordingBase = false;
let vDrumActiveAudioEl = null;

function renderVirtualDrummerUI() {
  const box = document.getElementById("virtual-drummer-box");
  if (!box) return;

  const sortedInsts = [...state.catalog.instrumentos].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const instOptions = sortedInsts.map(i =>
    `<option value="${i.id}" ${i.id === 1 ? "selected" : ""}>${i.nombre} (${i.categoria})</option>`
  ).join("");

  const presetGrooveOptions = Object.entries(VIRTUAL_DRUM_GROOVES)
    .map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("");

  const customGrooveOptions = customAudioGrooves.length > 0
    ? `<optgroup label="🎙 Mis Bases Rítmicas Grabadas / Subidas">
        ${customAudioGrooves.map(g => `<option value="custom_${g.id}">⭐ ${g.name}</option>`).join("")}
       </optgroup>`
    : "";

  const isPlayingBase = Boolean(vDrummerTimer || (vDrumActiveAudioEl && !vDrumActiveAudioEl.paused));

  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <div>
        <h3 style="color:var(--amber-primary);">🥁 Acompañante Rítmico Universal Live</h3>
        <span class="muted-text">Usa cualquier instrumento o graba/sube tu propia base rítmica a ${state.bpm} BPM</span>
      </div>
      <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
        <button id="btn-vdrum-toggle" class="${isPlayingBase ? "btn-danger" : "btn-primary-warm"}" onclick="toggleVirtualDrummer()">
          ${isPlayingBase ? "⏹ Stop Base" : "▶ Iniciar Base"}
        </button>
        <button class="btn-secondary-warm btn-sm" onclick="triggerVirtualDrummerFill()">⚡ Redoble / Variación</button>
        <button class="${isVDrumRecordingBase ? "btn-danger" : "btn-secondary-warm"} btn-sm" onclick="toggleRecordCustomBaseRhythm()">
          ${isVDrumRecordingBase ? "⏹ Guardar Base Grabada" : "🔴 Rec Base Live"}
        </button>
        <label class="btn-secondary-warm btn-sm" style="cursor:pointer;">
          📂 Subir Base Audio
          <input type="file" accept="audio/*" style="display:none;" onchange="uploadCustomBaseRhythmFile(this.files)" />
        </label>
      </div>
    </div>
    <div class="tape-lane-controls" style="margin-top:0.5rem;">
      <label>Instrumento (Patrones): <select id="vdrum-inst-select" class="warm-select" style="padding:0.2rem 0.45rem;">${instOptions}</select></label>
      <label>Base Rítmica Activa:
        <select id="vdrum-groove-select" class="warm-select" style="padding:0.2rem 0.45rem;">
          <optgroup label="🎼 Patrones Generativos">${presetGrooveOptions}</optgroup>
          ${customGrooveOptions}
        </select>
      </label>
      <label>Intensidad / Vol:
        <input type="range" id="vdrum-energy" min="0.2" max="1.2" step="0.1" value="0.85" oninput="if(vDrumActiveAudioEl) vDrumActiveAudioEl.volume = Math.min(1, Number(this.value));" style="width:80px; accent-color:var(--amber-primary);" />
      </label>
    </div>
  `;
}

function triggerVirtualDrummerFill() {
  vDrummerFillRequested = true;
  showToast("⚡ Redoble programado para el cierre del compás");
}

async function toggleRecordCustomBaseRhythm() {
  if (isVDrumRecordingBase && vDrumCustomRec) {
    vDrumCustomRec.stop();
    return;
  }
  try {
    initAudioEngine();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    vDrumCustomRec = new MediaRecorder(stream);
    vDrumCustomRec.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };

    vDrumCustomRec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      isVDrumRecordingBase = false;
      const blob = new Blob(chunks, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      const baseName = prompt("Nombre para definir esta nueva base rítmica:", `Base Live #${customAudioGrooves.length + 1}`) || `Base #${customAudioGrooves.length + 1}`;
      const newId = Date.now();
      customAudioGrooves.push({ id: newId, name: baseName.trim(), url });
      renderVirtualDrummerUI();
      const sel = document.getElementById("vdrum-groove-select");
      if (sel) sel.value = `custom_${newId}`;
      showToast(`⭐ Base rítmica "${baseName}" guardada y seleccionada`);
    };

    isVDrumRecordingBase = true;
    renderVirtualDrummerUI();
    vDrumCustomRec.start();
    showToast("🔴 Rec base rítmica... Pulsa '⏹ Guardar Base Grabada' al terminar.");
  } catch (err) {
    isVDrumRecordingBase = false;
    showToast("⚠ No se pudo acceder al micrófono.");
  }
}

function uploadCustomBaseRhythmFile(file) {
  if (!file) return;
  const defaultName = file.name.replace(/\.[^/.]+$/, "");
  const baseName = prompt("Nombre para definir esta base rítmica:", defaultName) || defaultName;
  const url = URL.createObjectURL(file);
  const newId = Date.now();
  customAudioGrooves.push({ id: newId, name: baseName.trim(), url });
  renderVirtualDrummerUI();
  const sel = document.getElementById("vdrum-groove-select");
  if (sel) sel.value = `custom_${newId}`;
  showToast(`📂 Base rítmica "${baseName}" añadida a la lista`);
}

function toggleVirtualDrummer() {
  if (vDrummerTimer || (vDrumActiveAudioEl && !vDrumActiveAudioEl.paused)) {
    if (vDrummerTimer) {
      clearInterval(vDrummerTimer);
      vDrummerTimer = null;
    }
    if (vDrumActiveAudioEl) {
      vDrumActiveAudioEl.pause();
      vDrumActiveAudioEl.currentTime = 0;
      vDrumActiveAudioEl = null;
    }
    renderVirtualDrummerUI();
    return;
  }

  initAudioEngine();
  const grooveKey = document.getElementById("vdrum-groove-select")?.value || "huayno";
  const energy = Number(document.getElementById("vdrum-energy")?.value || 0.85);

  if (grooveKey.startsWith("custom_")) {
    const customId = Number(grooveKey.replace("custom_", ""));
    const foundBase = customAudioGrooves.find(g => g.id === customId);
    if (!foundBase) return;

    vDrumActiveAudioEl = new Audio(foundBase.url);
    vDrumActiveAudioEl.loop = true;
    vDrumActiveAudioEl.volume = Math.min(1, energy);
    vDrumActiveAudioEl.play().catch(() => {});
    renderVirtualDrummerUI();
    showToast(`▶ Base activa: ${foundBase.name}`);
    return;
  }

  vDrummerStep = 0;
  const stepMs = (60 / state.bpm / 4) * 1000;

  vDrummerTimer = setInterval(() => {
    const instId = Number(document.getElementById("vdrum-inst-select")?.value || 1);
    const currentEnergy = Number(document.getElementById("vdrum-energy")?.value || 0.85);
    const groove = VIRTUAL_DRUM_GROOVES[grooveKey] || VIRTUAL_DRUM_GROOVES.huayno;
    const inst = state.catalog.instrumentos.find(i => i.id === instId) || state.catalog.instrumentos;
    const rootMidi = noteNameToMidi(inst?.nota_raiz || "D3");
    const isPerc = ["drum_deep", "drum_slap", "udu_pot"].includes(inst?.timbre);

    const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Pentatónica Menor"];
    const intervals = Array.from(scaleObj.intervals);

    const pos = vDrummerStep % groove.steps;
    let hitVel = groove.pattern[pos] || 0;

    if (vDrummerFillRequested && pos >= groove.steps - 4) {
      hitVel = 0.65 + ((pos - (groove.steps - 4)) * 0.12);
      if (pos === groove.steps - 1) vDrummerFillRequested = false;
    }

    if (hitVel > 0) {
      let pitchOffset = 0;
      if (isPerc) {
        pitchOffset = (pos % 4 === 0) ? 0 : 5;
      } else if (pos % 4 !== 0 && intervals.length > 2) {
        pitchOffset = intervals[(pos % (intervals.length - 1)) + 1] || 7;
      }
      triggerInstrumentVoice(audioCtx, autoWahFilter, inst, rootMidi + pitchOffset, audioCtx.currentTime, 0.22, hitVel * currentEnergy * 0.85, 0, 0);
    }
    vDrummerStep++;
  }, stepMs);

  renderVirtualDrummerUI();
}

// PEDALERA LIVE LOOPER ACÚSTICO
let looperRecorder = null;
let looperAudioEl = null;
let looperBlobUrl = null;
let looperArrayBuffer = null;
let isLooperRecording = false;

function renderAcousticLooperUI() {
  const box = document.getElementById("acoustic-looper-box");
  if (!box) return;

  const loopSec = ((60 / state.bpm) * 8).toFixed(1);

  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <div>
        <h3 style="color:var(--amber-primary);">🔁 Pedalera Live Looper Acústico</h3>
        <span class="muted-text">Graba un bucle automático de 2 compases (${loopSec}s a ${state.bpm} BPM) para acompañar tu improvisación</span>
      </div>
      <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
        <button id="btn-looper-rec" class="${isLooperRecording ? "btn-danger" : "btn-primary-warm"}" onclick="toggleAcousticLooperRec()">
          ${isLooperRecording ? "🔴 Rec Loop..." : "⏺ Rec Loop (2 Comp.)"}
        </button>
        ${looperBlobUrl ? `
          <button class="btn-secondary-warm btn-sm" onclick="toggleAcousticLooperPlay()">⏯ Play / Pausa Loop</button>
          <button class="btn-primary-warm btn-sm" onclick="sendLooperToMixerTrack()">+ Enviar a Pista</button>
          <button class="btn-danger btn-sm" onclick="clearAcousticLooper()">🗑</button>
        ` : ""}
      </div>
    </div>
  `;
}

async function toggleAcousticLooperRec() {
  if (isLooperRecording) return;
  try {
    initAudioEngine();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    looperRecorder = new MediaRecorder(stream);
    looperRecorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };

    looperRecorder.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());
      isLooperRecording = false;
      const blob = new Blob(chunks, { type: "audio/webm" });
      if (looperBlobUrl) URL.revokeObjectURL(looperBlobUrl);
      looperBlobUrl = URL.createObjectURL(blob);
      looperArrayBuffer = await blob.arrayBuffer();

      if (looperAudioEl) looperAudioEl.pause();
      looperAudioEl = new Audio(looperBlobUrl);
      looperAudioEl.loop = true;
      looperAudioEl.play().catch(() => {});

      renderAcousticLooperUI();
      showToast("🔁 ¡Loop acústico grabado y sonando en bucle!");
    };

    isLooperRecording = true;
    renderAcousticLooperUI();
    looperRecorder.start();

    const durationMs = (60 / state.bpm) * 8 * 1000;
    setTimeout(() => {
      if (looperRecorder && looperRecorder.state === "recording") {
        looperRecorder.stop();
      }
    }, durationMs);
  } catch (err) {
    isLooperRecording = false;
    showToast("⚠ No se pudo acceder al micrófono para el Looper.");
  }
}

function toggleAcousticLooperPlay() {
  if (!looperAudioEl) return;
  if (looperAudioEl.paused) {
    looperAudioEl.play().catch(() => {});
    showToast("▶ Loop en marcha");
  } else {
    looperAudioEl.pause();
    showToast("⏸ Loop en pausa");
  }
}

function sendLooperToMixerTrack() {
  if (!looperBlobUrl || !looperArrayBuffer) return;
  if (looperAudioEl) looperAudioEl.pause();

  const audioEl = new Audio(looperBlobUrl);
  audioEl.preload = "auto";
  audioEl.loop = true;

  state.importedAudioTracks.push({
    id: Date.now() + Math.floor(Math.random() * 999),
    name: `🔁 Loop Acústico (${state.bpm} BPM)`,
    url: looperBlobUrl,
    arrayBuffer: looperArrayBuffer.slice(0),
    audioEl,
    volume: 0.85,
    muted: false,
    solo: false
  });

  renderImportedAudioList();
  showToast("🎚 Loop enviado a las pistas de audio del mezclador");
}

function clearAcousticLooper() {
  if (looperAudioEl) looperAudioEl.pause();
  if (looperBlobUrl) URL.revokeObjectURL(looperBlobUrl);
  looperAudioEl = null;
  looperBlobUrl = null;
  looperArrayBuffer = null;
  renderAcousticLooperUI();
  showToast("🗑 Loop borrado");
}

// ==========================================================================
// GRABADORA MASTER TAPE EN VIVO + AUTOGUARDADO ANTI-PÉRDIDAS
// ==========================================================================
let masterTapeRecorder = null;
let masterTapeChunks = [];
let isMasterTapeRecording = false;

function toggleMasterTapeRecording() {
  initAudioEngine();
  const btn = document.getElementById("btn-master-tape-rec");

  // Si ya está grabando -> detener y descargar el archivo WAV de toda la sesión en vivo
  if (isMasterTapeRecording && masterTapeRecorder) {
    masterTapeRecorder.stop();
    isMasterTapeRecording = false;
    if (btn) {
      btn.textContent = "📼 Rec Live";
      btn.classList.remove("active-rec");
    }
    return;
  }

  try {
    const destStream = audioCtx.createMediaStreamDestination();
    masterGain.connect(destStream);

    masterTapeChunks = [];
    masterTapeRecorder = new MediaRecorder(destStream.stream);
    masterTapeRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) masterTapeChunks.push(e.data);
    };

    masterTapeRecorder.onstop = async () => {
      try { masterGain.disconnect(destStream); } catch (e) {}
      const rawBlob = new Blob(masterTapeChunks, { type: "audio/webm" });
      const arrBuf = await rawBlob.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arrBuf);
      const wavBlob = audioBufferToWav(decoded, 24);
      triggerBlobDownload(wavBlob, `EthnoReaper_EnVivo_${state.bpm}BPM_24bit.wav`);
      showToast("✅ Rec Master Live (WAV 24-bit) descargada");
    };

    masterTapeRecorder.start();
    isMasterTapeRecording = true;
    if (btn) {
      btn.textContent = "⏹ Stop & Rec WAV";
      btn.classList.add("active-rec");
    }
    showToast("🔴 Rec todo el estudio en vivo (Bordones, Bases, Teclado y Pistas)...");
  } catch (err) {
    isMasterTapeRecording = false;
    showToast("⚠ No se pudo iniciar la grabación Master en vivo.");
  }
}

// Autoguardado de seguridad cada 15 segundos
setInterval(() => {
  try {
    if (Array.isArray(state.tracks) && state.tracks.length > 0) {
      const backup = {
        savedAt: Date.now(),
        bpm: state.bpm,
        scale: state.scale,
        baseTuning: state.baseTuning,
        timeSignature: state.timeSignature,
        tracks: state.tracks
      };
      localStorage.setItem("ethnoreaper_autosave_session", JSON.stringify(backup));
    }
  } catch (e) {}
}, 15000);

function restoreAutosaveIfAvailable() {
  try {
    const raw = localStorage.getItem("ethnoreaper_autosave_session");
    if (!raw) return;
    const data = JSON.parse(raw);
    const hasNotes = Array.isArray(data.tracks) && data.tracks.some(t => t.notes && t.notes.length > 0);
    if (!hasNotes) return;

    const minsAgo = Math.max(1, Math.round((Date.now() - data.savedAt) / 60000));
    if (confirm(`🛟 Se encontró una sesión autoguardada (hace ${minsAgo} min, ${data.bpm} BPM). ¿Deseas restaurarla?`)) {
      updateBpm(data.bpm || 105);
      if (data.scale && SCALES_MAP[data.scale]) {
        document.getElementById("scale-select").value = data.scale;
        updateScale(data.scale);
      }
      if (data.baseTuning) {
        document.getElementById("tuning-select").value = data.baseTuning;
        updateBaseTuning(data.baseTuning);
      }
      state.tracks = data.tracks;
state.activeTrackId = state.tracks?.id || null;
      renderTracksTCP();
      renderPianoRoll();
      showToast("🛟 Sesión anterior restaurada con éxito");
    }
  } catch (e) {}
}

window.addEventListener("load", () => {
  setTimeout(restoreAutosaveIfAvailable, 1200);
});


// ==========================================================================
// MÓDULOS PRO FINALES (PARTE A): GUÍA, PRESETS MASTER, ESCENAS Y NATURALEZA
// ==========================================================================
function openFullUserGuideModal() {
  document.getElementById("full-user-guide-modal")?.classList.remove("hidden");
}

function closeFullUserGuideModal() {
  document.getElementById("full-user-guide-modal")?.classList.add("hidden");
}

function toggleGuideAccordion(bodyId, arrowId) {
  const body = document.getElementById(bodyId);
  const arrow = document.getElementById(arrowId);
  if (!body) return;
  const isNowHidden = body.classList.toggle("hidden");
  if (arrow) arrow.textContent = isNowHidden ? "▶" : "▼";
}

// 1. PRESETS DE CADENA MASTER EN 1 CLIC
function applyMasterChainPreset(presetKey) {
  initAudioEngine();
  const presets = {
    tinydesk: { revSpace: "EstudioMadera", revMix: 18, delDiv: "off", delMix: 0, wah: 0, flanger: 0, echo: 8, tape: 22, shimmer: 0, label: "🎙 Tiny Desk Puro" },
    canon: { revSpace: "Canon", revMix: 42, delDiv: "1/8d", delMix: 20, wah: 0, flanger: 0, echo: 28, tape: 15, shimmer: 12, label: "🏔 Valle & Cañón" },
    cosmic: { revSpace: "TemploAndino", revMix: 48, delDiv: "1/4", delMix: 25, wah: 0, flanger: 18, echo: 32, tape: 30, shimmer: 38, label: "🌌 Ritual Cósmico 432 Hz" },
    reset: { revSpace: "Sala", revMix: 0, delDiv: "off", delMix: 0, wah: 0, flanger: 0, echo: 0, tape: 0, shimmer: 0, label: "🔄 Bypass Limpio (0)" }
  };

  const p = presets[presetKey];
  if (!p) return;

  document.getElementById("fx-reverb-space").value = p.revSpace;
  document.getElementById("fx-reverb-mix").value = p.revMix;
  document.getElementById("fx-delay-div").value = p.delDiv;
  document.getElementById("fx-delay-mix").value = p.delMix;
  document.getElementById("fx-autowah-q").value = p.wah;
  document.getElementById("fx-flanger-depth").value = p.flanger;
  document.getElementById("fx-echo-mix").value = p.echo;
  document.getElementById("fx-tape-drive").value = p.tape;
  document.getElementById("fx-shimmer-mix").value = p.shimmer;

  updateMasterFX();
  showToast(`🎚 Cadena Master: ${p.label}`);
}

// 2. ESCENAS DE MEZCLA INSTANTÁNEA (SNAPSHOTS A / B / C)
const mixerScenesStore = { 1: null, 2: null, 3: null };
let activeMixerSceneNum = 1;

function saveMixerScene(num) {
  mixerScenesStore[num] = {
    tracks: state.tracks.map(t => ({
      id: t.id,
      volume: t.volume,
      pan: t.pan,
      muted: t.muted,
      solo: t.solo,
      tempoMult: t.tempoMult || 1,
      transpose: t.transpose || 0
    })),
    drones: typeof droneVoicesList !== "undefined" ? droneVoicesList.map(d => ({ id: d.id, active: d.active, volume: d.volume })) : []
  };
  activeMixerSceneNum = num;
  const letter = num === 1 ? "A" : num === 2 ? "B" : "C";
  showToast(`💾 Escena ${letter} guardada (Volúmenes, Mute/Solo y Bordones)`);
}

function saveCurrentActiveScene() {
  saveMixerScene(activeMixerSceneNum);
}

function saveOrRecallMixerScene(num) {
  activeMixerSceneNum = num;
  const letter = num === 1 ? "A" : num === 2 ? "B" : "C";
  const snap = mixerScenesStore[num];
  if (!snap) {
    saveMixerScene(num);
    return;
  }

  snap.tracks.forEach(savedTr => {
    const tr = state.tracks.find(t => t.id === savedTr.id);
    if (tr) {
      tr.volume = savedTr.volume;
      tr.pan = savedTr.pan;
      tr.muted = savedTr.muted;
      tr.solo = savedTr.solo;
      tr.tempoMult = savedTr.tempoMult;
      tr.transpose = savedTr.transpose;
    }
  });

  if (Array.isArray(snap.drones) && typeof droneVoicesList !== "undefined") {
    snap.drones.forEach(savedDr => {
      const dr = droneVoicesList.find(d => d.id === savedDr.id);
      if (dr) {
        dr.volume = savedDr.volume;
        if (savedDr.active && !dr.active) startDroneVoiceEngine(dr.id);
        if (!savedDr.active && dr.active) stopDroneVoiceEngine(dr.id);
      }
    });
    renderDroneVoicesConsole();
  }

  refreshLiveAudioMuting();
  renderTracksTCP();
  renderPianoRoll();
  showToast(`🎛 Escena ${letter} activada`);
}

// 3. GENERADOR PROCEDURAL DE PAISAJES SONOROS NATURALES (VIENTO / AGUA / FOGATA)
let natureEnvNode = null;
let natureEnvGain = null;
let activeNaturePreset = "off";

function renderNatureSoundscapeUI() {
  const box = document.getElementById("nature-soundscape-box");
  if (!box) return;

  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <div>
        <h4 style="color:var(--sage-green);">🌿 Paisaje Sonoro Natural (Atmósfera Orgánica 0 KB)</h4>
        <span class="muted-text">Síntesis acústica de naturaleza para acompañar tus bordones e improvisaciones</span>
      </div>
      <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
        <select id="nature-type-select" class="warm-select" onchange="setNatureSoundscape(this.value)">
          <option value="off" ${activeNaturePreset === "off" ? "selected" : ""}>🔇 Apagado</option>
          <option value="wind" ${activeNaturePreset === "wind" ? "selected" : ""}>🍃 Brisa del Valle del Elqui</option>
          <option value="water" ${activeNaturePreset === "water" ? "selected" : ""}>💧 Vertiente / Arroyo Andino</option>
          <option value="fire" ${activeNaturePreset === "fire" ? "selected" : ""}>🔥 Fogata Ceremonial Nocturna</option>
        </select>
        <label class="small-label">Nivel:
          <input type="range" id="nature-vol-slider" min="0.02" max="0.45" step="0.02" value="0.14" oninput="if(natureEnvGain && audioCtx) natureEnvGain.gain.setTargetAtTime(Number(this.value), audioCtx.currentTime, 0.08);" style="width:75px; accent-color:var(--sage-green);" />
        </label>
      </div>
    </div>
  `;
}

function setNatureSoundscape(type) {
  activeNaturePreset = type;
  if (natureEnvNode) {
    try { natureEnvNode.stop(); natureEnvNode.disconnect(); } catch (e) {}
    natureEnvNode = null;
  }
  if (type === "off") {
    showToast("🔇 Paisaje natural apagado");
    return;
  }

  initAudioEngine();
  const sr = audioCtx.sampleRate;
  const len = sr * 4;
  const buf = audioCtx.createBuffer(2, len, sr);

  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      let sample = b0 + b1 + b2 + white * 0.02;

      if (type === "fire" && Math.random() > 0.9985) {
        sample += (Math.random() * 2 - 1) * 1.8; // Chisporroteo suave de leña
      }
      data[i] = sample * 0.35;
    }
  }

  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  const filter = audioCtx.createBiquadFilter();
  if (type === "wind") {
    filter.type = "bandpass";
    filter.frequency.value = 380;
    filter.Q.value = 2.2;
  } else if (type === "water") {
    filter.type = "bandpass";
    filter.frequency.value = 1100;
    filter.Q.value = 0.9;
  } else {
    filter.type = "lowpass";
    filter.frequency.value = 850;
  }

  natureEnvGain = audioCtx.createGain();
  natureEnvGain.gain.value = Number(document.getElementById("nature-vol-slider")?.value || 0.14);

  src.connect(filter);
  filter.connect(natureEnvGain);
  natureEnvGain.connect(autoWahFilter);
  src.start();

  natureEnvNode = src;
  showToast(`🌿 Paisaje natural activo: ${type === "wind" ? "Brisa del Valle" : type === "water" ? "Arroyo Andino" : "Fogata Nocturna"}`);
}

// ==========================================================================
// MÓDULOS PRO FINALES (PARTE B): WAKE LOCK MÓVIL Y CARGA DIFERIDA (LAZY)
// ==========================================================================
let screenWakeLock = null;

async function keepScreenAwakeForMusicians() {
  try {
    if ("wakeLock" in navigator && !screenWakeLock) {
      screenWakeLock = await navigator.wakeLock.request("screen");
      screenWakeLock.addEventListener("release", () => { screenWakeLock = null; });
    }
  } catch (e) {}
}

document.addEventListener("pointerdown", keepScreenAwakeForMusicians, { passive: true });
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") keepScreenAwakeForMusicians();
});

// Carga diferida (Lazy Loading) de codificadores MP3 y FLAC solo al abrir Exportar
let codecsLoadedPromise = null;

function ensureExportCodecsLoaded() {
  if (codecsLoadedPromise) return codecsLoadedPromise;

  const loadScript = (src) => new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });

const lameUrl = ["https:/", "cdn.jsdelivr.net", "npm", "lamejs@1.2.1", "lame.min.js"].join("/");
const flacUrl = ["https:/", "cdn.jsdelivr.net", "npm", "libflacjs@5.4.0", "dist", "libflac.min.js"].join("/");

  codecsLoadedPromise = Promise.all([
    typeof lamejs !== "undefined" ? Promise.resolve(true) : loadScript(lameUrl),
    typeof Flac !== "undefined" ? Promise.resolve(true) : loadScript(flacUrl)
  ]);

  return codecsLoadedPromise;
}

// Conectar Paisaje Natural al abrir la pestaña de Bordones
const _origRenderDroneVoicesConsole = renderDroneVoicesConsole;
renderDroneVoicesConsole = function () {
  _origRenderDroneVoicesConsole();
  renderNatureSoundscapeUI();
};

// ==========================================================================
// AUTO-BALANCE INTELIGENTE DE MEZCLA (PLANOS SONOROS TINY DESK)
// ==========================================================================
function autoBalanceStudioMix() {
  pushUndoState();
  let adjustedCount = 0;

  // 1. Nivelar pistas de Instrumentos y Bordones según su función
  state.tracks.forEach((tr, idx) => {
    const inst = state.catalog.instrumentos.find(i => i.id === tr.instrumentId) || state.catalog.instrumentos[0];
    const isDrone = Boolean(tr.droneSourceConfig) || tr.name.includes("Bordón");
    const isPerc = ["drum_deep", "drum_slap", "udu_pot"].includes(inst?.timbre);
    const isBass = inst?.timbre === "bass_upright";

    if (isDrone) {
      tr.volume = 0.45; // Colchón armónico suave sin tapar melodías
    } else if (isPerc || isBass) {
      tr.volume = 0.72; // Base rítmica firme
      tr.pan = 0;
    } else if (tr.name.includes("Tarareo") || idx === 0) {
      tr.volume = 0.85; // Melodía principal clara
    } else {
      tr.volume = 0.65; // Acompañamientos armónicos
      tr.pan = idx % 2 === 0 ? -0.25 : 0.25; // Apertura estéreo natural
    }
    adjustedCount++;
  });

  // 2. Dar protagonismo a las pistas de Voz / Micrófono / Audio importado
  state.importedAudioTracks.forEach(item => {
    const isVoice = item.name.includes("Voz") || item.name.includes("Mic") || item.name.includes("Idea");
    item.volume = isVoice ? 0.92 : 0.75;
    if (item.audioEl) item.audioEl.volume = item.volume;
    adjustedCount++;
  });

  state.micClips.forEach(clip => {
    clip.volume = 0.92;
    if (clip.audioEl) clip.audioEl.volume = 0.92;
    adjustedCount++;
  });

  // 3. Nivelar Bordones activos en vivo si hay alguno encendido
  if (Array.isArray(droneVoicesList)) {
    droneVoicesList.forEach(d => {
      if (d.active) d.volume = 0.42;
    });
  }

  renderTracksTCP();
  renderImportedAudioList();
  renderPianoRoll();
  showToast(`⚖️ Auto-Balance aplicado a ${adjustedCount} pista(s): Voces al frente, Bordones cálidos y Apertura Estéreo`);
}

function promptCustomMinutesToSeconds(defaultMins = 7) {
  const input = prompt("Ingresa la duración deseada en MINUTOS (ej: 4, 7, 12, 20):", String(defaultMins));
  if (!input) return null;
  const mins = Number(input.replace(",", "."));
  if (!isFinite(mins) || mins <= 0) {
    showToast("⚠ Ingresa un número válido de minutos mayor a 0.");
    return null;
  }
  return Math.min(3600, Math.round(mins * 60)); // Máximo 60 minutos por seguridad
}

function handleCustomDurationSelect(selectEl) {
  if (selectEl.value !== "custom") return;
  const sec = promptCustomMinutesToSeconds(7);
  if (!sec) {
    selectEl.value = "30";
    return;
  }
  const opt = document.createElement("option");
  opt.value = String(sec);
  opt.textContent = `✏️ ${(sec / 60).toFixed(1).replace(/\.0$/, "")} min (${sec}s)`;
  opt.selected = true;
  selectEl.insertBefore(opt, selectEl.querySelector('option[value="custom"]'));
}

function handleDroneCardDurationChange(droneId, selectEl) {
  if (selectEl.value === "custom") {
    const sec = promptCustomMinutesToSeconds(7);
    if (!sec) {
      renderDroneVoicesConsole();
      return;
    }
    updateDroneVoiceParam(droneId, "targetDurationSec", sec);
    renderDroneVoicesConsole();
  } else {
    updateDroneVoiceParam(droneId, "targetDurationSec", selectEl.value);
  }
}

function handleTrackDroneDurationSelect(trackId, selectEl) {
  if (selectEl.value === "custom") {
    const sec = promptCustomMinutesToSeconds(7);
    if (!sec) {
      renderPianoRoll();
      return;
    }
    resizeDroneTrackDuration(trackId, sec);
  } else {
    resizeDroneTrackDuration(trackId, selectEl.value);
  }
}

// ==========================================================================
// ETAPA 3: INVITACIÓN COLABORATIVA POR ENLACE + ORNAMENTOS ANCESTRALES
// ==========================================================================
async function createCollaborativeInviteLink() {
  const hostName = prompt("Tu nombre o proyecto para la invitación:", "Sesión Colaborativa") || "Sesión Colaborativa";
  const payload = {
    titulo: `🔗 Jam: ${hostName.trim()} (${state.bpm} BPM)`,
    autor: hostName.trim(),
    descripcion: "Invitación colaborativa abierta para grabar pistas encima.",
    bpm: state.bpm,
    scale: state.scale,
    baseTuning: state.baseTuning,
    timeSignature: state.timeSignature,
    swing: state.swing,
    tracks: state.tracks
  };

  try {
    showToast("⏳ Creando enlace de sesión colaborativa en Render...");
    const res = await fetch(`${BACKEND_URL}/api/comunidad/sesiones`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    const sessionId = data?.sesion?.id || data?.id;
    if (!res.ok || !sessionId) throw new Error("No se pudo generar el ID de sesión");

    const inviteUrl = `${window.location.origin}/?jam=${sessionId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(inviteUrl);
      showToast(`🔗 ¡Enlace copiado! Compártelo con otro músico: ${inviteUrl}`);
    } else {
      prompt("Copia y comparte este enlace con otro músico:", inviteUrl);
    }
  } catch (e) {
    showToast("⚠ No se pudo crear el enlace en Render. Revisa tu conexión.");
  }
}

async function checkAndLoadCollaborativeInviteUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const jamId = Number(params.get("jam"));
    if (!jamId) return;

    showToast("⏳ Abriendo sesión colaborativa invitada...");
    const res = await fetch(`${BACKEND_URL}/api/comunidad/sesiones`);
    const data = await res.json();
    communitySessionsCache = data.sesiones || [];
    const found = communitySessionsCache.find(s => Number(s.id) === jamId);
    if (found) {
      loadCommunitySessionIntoDaw(found.id);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  } catch (e) {}
}

window.addEventListener("load", () => {
  setTimeout(checkAndLoadCollaborativeInviteUrl, 1500);
});

// BANCO DE FRASES Y ORNAMENTOS ANCESTRALES POR FAMILIA DE INSTRUMENTO
function insertAncestralOrnamentToTrack(trackId) {
  const track = state.tracks.find(t => t.id === trackId);
  if (!track) return;
  pushUndoState();

  const inst = state.catalog.instrumentos.find(i => i.id === track.instrumentId) || state.catalog.instrumentos[0];
  const rootMidi = noteNameToMidi(inst?.nota_raiz || "D3");
  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals);
  const third = intervals[1] || 3;
  const fifth = intervals[2] || 7;
  const octave = 12;

  const timbre = inst?.timbre || "pluck_warm";
  const startStep = state.currentStep % Math.max(16, state.totalSteps);
  let phraseLabel = "";

  if (timbre === "flute_breath" || timbre === "flute_warm" || timbre === "bowed_warm") {
    // Trino expresivo de Quena / Shakuhachi / Erhu
    phraseLabel = "Trino y Cadencia de Viento";
    track.notes.push(
      { midi: rootMidi + octave, step: startStep, len: 1, vel: 0.75 },
      { midi: rootMidi + octave + third, step: startStep + 1, len: 1, vel: 0.9 },
      { midi: rootMidi + octave, step: startStep + 2, len: 1, vel: 0.8 },
      { midi: rootMidi + fifth, step: startStep + 3, len: 3, vel: 0.95 },
      { midi: rootMidi, step: startStep + 6, len: 4, vel: 0.85 }
    );
  } else if (timbre === "drum_deep" || timbre === "drum_slap" || timbre === "udu_pot") {
    // Repique ceremonial de Kultrún / Bombo Legüero / Tabla
    phraseLabel = "Repique Ceremonial de Percusión";
    track.notes.push(
      { midi: rootMidi, step: startStep, len: 1, vel: 0.95 },
      { midi: rootMidi + 5, step: startStep + 2, len: 1, vel: 0.7 },
      { midi: rootMidi + 5, step: startStep + 3, len: 1, vel: 0.8 },
      { midi: rootMidi, step: startStep + 4, len: 1, vel: 0.9 },
      { midi: rootMidi + 7, step: startStep + 6, len: 1, vel: 0.85 },
      { midi: rootMidi, step: startStep + 7, len: 2, vel: 1.0 }
    );
  } else if (timbre === "horn_drone" || timbre === "jawharp" || timbre === "sitar_buzz") {
    // Llamado de Trutruka / Trompe / Sitar con armónicos
    phraseLabel = "Llamado Armónico Ancestral";
    track.notes.push(
      { midi: rootMidi, step: startStep, len: 3, vel: 0.85 },
      { midi: rootMidi + fifth, step: startStep + 3, len: 2, vel: 0.9 },
      { midi: rootMidi + octave, step: startStep + 5, len: 4, vel: 0.95 }
    );
  } else {
    // Arpegio fluido de Charango / Kora / Kalimba / Handpan
    phraseLabel = "Arpegio Fluido de Cuerdas / Láminas";
    const arpSteps = [0, third, fifth, octave, fifth, third, 0];
    arpSteps.forEach((iv, i) => {
      track.notes.push({
        midi: rootMidi + iv,
        step: startStep + i,
        len: i === arpSteps.length - 1 ? 3 : 1,
        vel: Number((0.72 + (i % 3) * 0.1).toFixed(2))
      });
    });
  }

  updateTotalStepsFromLongestTrack();
  renderPianoRoll();
  showToast(`🎶 ${phraseLabel} insertado en "${track.name}"`);
}

// ==========================================================================
// AUTO-TUNE DE AUDIO REAL PARA TOMAS DE VOZ / MICRÓFONO
// ==========================================================================
async function applyVocalAutoTuneToMicClip(clipId) {
  const clip = state.micClips.find(c => c.id === clipId);
  if (!clip || !clip.arrayBuffer) return;

  const strengthInput = prompt(
    `🎯 Auto-Tune Vocal (Escala: ${state.scale} • La4 = ${state.baseTuning} Hz)\nIngresa intensidad de corrección de 10% (natural) a 100% (efecto moderno):`,
    "75"
  );
  if (!strengthInput) return;
  const strength = Math.max(0.1, Math.min(1.0, (Number(strengthInput) || 75) / 100));

  try {
    initAudioEngine();
    showToast(`⏳ Procesando Auto-Tune vocal (${Math.round(strength * 100)}%)...`);

    const decoded = await audioCtx.decodeAudioData(clip.arrayBuffer.slice(0));
    const sr = decoded.sampleRate;
    const ch0 = decoded.getChannelData(0);
    const outBuf = audioCtx.createBuffer(decoded.numberOfChannels, decoded.length, sr);

    const frameSize = Math.floor(sr * 0.05); // Ventanas de 50 ms con cruce suave
    const hopSize = Math.floor(frameSize / 2);

    for (let ch = 0; ch < decoded.numberOfChannels; ch++) {
      const inData = decoded.getChannelData(ch);
      const outData = outBuf.getChannelData(ch);

      for (let start = 0; start < inData.length - frameSize; start += hopSize) {
        const slice = inData.slice(start, start + frameSize);
        const { hz, confidence, rms } = detectVocalPitchPro(slice, sr);

        let ratio = 1.0;
        if (rms > 0.012 && hz > 75 && hz < 950 && confidence >= 0.78) {
          const targetMidi = quantizeVocalFreqToScale(hz, 0);
          const targetHz = midiToFreq(targetMidi);
          const exactRatio = targetHz / hz;
          // Limitar salto máximo a +-3 semitonos para conservar timbre humano natural
          if (exactRatio > 0.84 && exactRatio < 1.19) {
            ratio = 1 + (exactRatio - 1) * strength;
          }
        }

        // Resampleo con ventana Hann para evitar clics entre tramas
        for (let i = 0; i < frameSize; i++) {
          const hann = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (frameSize - 1)));
          const readIdx = Math.min(frameSize - 1, Math.floor(i * ratio));
          outData[start + i] += slice[readIdx] * hann;
        }
      }
    }

    normalizeBufferToTargetRms(outBuf, 0.22);
    const wavBlob = audioBufferToWav(outBuf, 16);

    if (clip.audioEl) clip.audioEl.pause();
    if (clip.url) URL.revokeObjectURL(clip.url);

    clip.url = URL.createObjectURL(wavBlob);
    clip.arrayBuffer = await wavBlob.arrayBuffer();
    clip.audioEl = new Audio(clip.url);
    clip.audioEl.preload = "auto";
    clip.audioEl.onended = () => renderMicClips();

    if (!clip.name.includes("🎯")) clip.name = `${clip.name} 🎯(${Math.round(strength * 100)}%)`;
    renderMicClips();
    showToast(`✅ Auto-Tune aplicado a "${clip.name}"`);
  } catch (err) {
    showToast("⚠ No se pudo procesar el Auto-Tune en este audio.");
  }
}

// ==========================================================================
// APLICAR RECETAS DEL MANUAL INTERACTIVO EN ESTUDIO (100% EDITABLES)
// ==========================================================================
// ==========================================================================
// APLICAR RECETAS DEL MANUAL INTERACTIVO EN ESTUDIO (100% EDITABLES)
// ==========================================================================
function applyManualRecipeToStudio(recipeKey) {
  initAudioEngine();
  closeFullUserGuideModal();
  switchView("studio");
  pushUndoState();

  if (Array.isArray(droneVoicesList)) {
    droneVoicesList.forEach(d => stopDroneVoiceEngine(d.id));
  }

  if (recipeKey === "binaural") {
    droneVoicesList = [
      { id: Date.now() + 1, active: false, instrumentId: 12, rootMidi: 38, harmony: "root", detuneCents: 0, pulseMode: "continuous", targetDurationSec: 60, volume: 0.55, pan: -0.4, reverb: 0.25, echo: 0.1, _timer: null },
      { id: Date.now() + 2, active: false, instrumentId: 12, rootMidi: 38, harmony: "root", detuneCents: 7, pulseMode: "continuous", targetDurationSec: 60, volume: 0.55, pan: 0.4, reverb: 0.25, echo: 0.1, _timer: null }
    ];
    switchEditorTab("drones");
    renderDroneVoicesConsole();
    startDroneVoiceEngine(droneVoicesList[0].id);
    startDroneVoiceEngine(droneVoicesList[1].id);
    renderDroneVoicesConsole();
    showToast("🌀 Batimento Binaural cargado (0 vs +7 cents). ¡Modifica instrumentos o cents a tu gusto!");
  } else if (recipeKey === "three_layers") {
    droneVoicesList = [
      { id: Date.now() + 10, active: false, instrumentId: 3, rootMidi: 38, harmony: "root", detuneCents: 0, pulseMode: "continuous", targetDurationSec: 60, volume: 0.55, pan: 0, reverb: 0.15, echo: 0, _timer: null },
      { id: Date.now() + 11, active: false, instrumentId: 1, rootMidi: 50, harmony: "fifth", detuneCents: 0, pulseMode: "ternary", targetDurationSec: 60, volume: 0.50, pan: -0.25, reverb: 0.2, echo: 0.2, _timer: null }
    ];
    applyMasterChainPreset("canon");
    setNatureSoundscape("wind");
    switchEditorTab("drones");
    startDroneVoiceEngine(droneVoicesList[0].id);
    startDroneVoiceEngine(droneVoicesList[1].id);
    renderDroneVoicesConsole();
    showToast("🏔 Arquitectura de 3 Capas lista. ¡Edita cualquier parámetro en vivo!");
  } else if (recipeKey === "autotune_folk" || recipeKey === "autotune_modern") {
    const isModern = recipeKey === "autotune_modern";
    if (isModern) {
      document.getElementById("scale-select").value = "Pentatónica Menor";
      updateScale("Pentatónica Menor");
      document.getElementById("tuning-select").value = "432";
      updateBaseTuning(432);
    }
    let targetTrack = state.tracks.find(t => t.id === state.activeTrackId) || state.tracks[0];
    if (!targetTrack) targetTrack = addNewTrack(6);
    targetTrack.fxOpen = true;
    targetTrack.fx.autotune = isModern ? 100 : 35;
    targetTrack.fx.autotuneSpeedMs = isModern ? 15 : 130;
    targetTrack.fx.autotuneScale = isModern ? "Pentatónica Menor" : "GLOBAL";
    renderTracksTCP();
    showToast(isModern ? "⚡ Auto-Tune Moderno (100% • 15ms • 432Hz) listo en panel FX." : "🌿 Auto-Tune Natural (35% • 130ms) listo en panel FX.");
  } else if (recipeKey === "polyrhythm") {
    updateBpm(108);
    document.getElementById("scale-select").value = "Pentatónica Menor";
    updateScale("Pentatónica Menor");
    state.tracks = [];
    const t1 = addNewTrack(2);  // Kultrún 12 pasos (6/8)
    const t2 = addNewTrack(13); // Kalimba 16 pasos (4/4)
    const t3 = addNewTrack(30); // Contrabajo 16 pasos
    t1.loopSteps = 12;
    t2.loopSteps = 16;
    t3.loopSteps = 16;
    generateGrooveForCurrentTracks(false);
    renderTracksTCP();
    renderPianoRoll();
    showToast("🥁 Polirritmia 6/8 (12 pasos) vs 4/4 (16 pasos) creada. ¡Pulsa ▶ Play!");
  } else if (recipeKey === "sufi_maqam") {
    updateBpm(116);
    state.timeSignature = "7/8";
    document.getElementById("scale-select").value = "Maqam Hijaz";
    updateScale("Maqam Hijaz");
    state.tracks = [];
    addNewTrack(24); // Duduk
    addNewTrack(25); // Oud
    addNewTrack(20); // Tabla
    generateGrooveForCurrentTracks(false);
    applyMasterChainPreset("cosmic");
    renderTracksTCP();
    renderPianoRoll();
    showToast("🕌 Trance Sufi en Maqam Hijaz (7/8) cargado. ¡Modifica pistas o efectos!");
  } else if (recipeKey === "aquatic_dub") {
    updateBpm(84);
    document.getElementById("scale-select").value = "Dórica";
    updateScale("Dórica");
    state.tracks = [];
    addNewTrack(4);  // Metawe
    addNewTrack(16); // Udú
    addNewTrack(10); // Ocarina
    addNewTrack(30); // Contrabajo
    generateGrooveForCurrentTracks(false);
    document.getElementById("fx-delay-div").value = "1/8d";
    document.getElementById("fx-delay-mix").value = 32;
    document.getElementById("fx-autowah-q").value = 6;
    updateMasterFX();
    setNatureSoundscape("water");
    renderTracksTCP();
    renderPianoRoll();
    showToast("💧 Dub Acuático (Metawe + Udú + Arroyo) listo. ¡Pulsa ▶ Play!");
  } else if (recipeKey === "megalithic_110") {
    updateBpm(72);
    document.getElementById("tuning-select").value = "110";
    updateBaseTuning(110);
    document.getElementById("scale-select").value = "Frigia";
    updateScale("Frigia");
    droneVoicesList = [
      { id: Date.now() + 20, active: false, instrumentId: 12, rootMidi: 36, harmony: "octave", detuneCents: 0, pulseMode: "continuous", targetDurationSec: 120, volume: 0.6, pan: 0, reverb: 0.45, echo: 0.25, _timer: null }
    ];
    setNatureSoundscape("fire");
    switchEditorTab("drones");
    startDroneVoiceEngine(droneVoicesList[0].id);
    renderDroneVoicesConsole();
    showToast("🗿 Ritual Megalítico (110 Hz + Didgeridoo + Fogata) encendido.");
  } else if (recipeKey === "raga_night") {
    updateBpm(92);
    document.getElementById("tuning-select").value = "432";
    updateBaseTuning(432);
    document.getElementById("scale-select").value = "Raga Bhairav";
    updateScale("Raga Bhairav");
    droneVoicesList = [
      { id: Date.now() + 30, active: false, instrumentId: 19, rootMidi: 38, harmony: "open_chord", detuneCents: 0, pulseMode: "0.5x", targetDurationSec: 120, volume: 0.5, pan: -0.2, reverb: 0.35, echo: 0.2, _timer: null }
    ];
    state.tracks = [];
    addNewTrack(23); // Erhu
    addNewTrack(20); // Tabla
    generateGrooveForCurrentTracks(false);
    startDroneVoiceEngine(droneVoicesList[0].id);
    renderTracksTCP();
    renderPianoRoll();
    showToast("🪷 Raga Nocturno (Sitar 1-5-8 + Erhu + Tabla a 432 Hz) listo.");
  } else if (recipeKey === "tinydesk_live") {
    updateBpm(96);
    document.getElementById("scale-select").value = "Dórica";
    updateScale("Dórica");
    state.tracks = [];
    addNewTrack(8);  // Charango
    addNewTrack(29); // Cajón Peruano
    addNewTrack(30); // Contrabajo
    generateGrooveForCurrentTracks(false);
    applyMasterChainPreset("tinydesk");
    renderTracksTCP();
    renderPianoRoll();
    showToast("🎙 Sesión Tiny Desk lista. ¡Enciende tu micrófono con audífonos y graba encima!");
  }
}

// ==========================================================================
// MÓDULOS PRO DE ESTUDIO: MIS RECETAS, ESTRUCTURA EN VIVO, FICHA Y ESCENARIO
// ==========================================================================

// 1. GUARDAR Y APLICAR "MIS PROPIAS RECETAS" EN EL MANUAL INTERACTIVO
function getSavedUserRecipes() {
  try {
    return JSON.parse(localStorage.getItem("ethnoreaper_user_recipes") || "[]");
  } catch (e) {
    return [];
  }
}

function saveCurrentStudioAsUserRecipe() {
  const name = prompt("Nombre para tu receta personalizada (ej: Mi Ritual Elqui 432Hz):", `Mi Receta (${state.bpm} BPM)`);
  if (!name || !name.trim()) return;

  const desc = prompt("Breve descripción o notas de uso (opcional):", `${state.scale} • La4 = ${state.baseTuning} Hz • ${state.tracks.length} pistas`) || "";

  const newRecipe = {
    id: Date.now(),
    name: name.trim(),
    desc: desc.trim(),
    bpm: state.bpm,
    scale: state.scale,
    baseTuning: state.baseTuning,
    timeSignature: state.timeSignature,
    nature: typeof activeNaturePreset !== "undefined" ? activeNaturePreset : "off",
    drones: Array.isArray(droneVoicesList)
      ? droneVoicesList.map(d => ({ ...d, active: false, _timer: null }))
      : [],
    fxMaster: {
      reverbSpace: document.getElementById("fx-reverb-space")?.value || "Sala",
      reverbMix: document.getElementById("fx-reverb-mix")?.value || 0,
      delayDiv: document.getElementById("fx-delay-div")?.value || "off",
      delayMix: document.getElementById("fx-delay-mix")?.value || 0,
      autowahQ: document.getElementById("fx-autowah-q")?.value || 0,
      flangerDepth: document.getElementById("fx-flanger-depth")?.value || 0,
      echoMix: document.getElementById("fx-echo-mix")?.value || 0,
      tapeDrive: document.getElementById("fx-tape-drive")?.value || 0,
      shimmerMix: document.getElementById("fx-shimmer-mix")?.value || 0
    }
  };

  const list = getSavedUserRecipes();
  list.unshift(newRecipe);
  localStorage.setItem("ethnoreaper_user_recipes", JSON.stringify(list.slice(0, 20)));
  renderUserRecipesInsideManual();
  showToast(`💾 Receta "${newRecipe.name}" guardada en tu Manual Interactivo`);
}

function renderUserRecipesInsideManual() {
  const container = document.getElementById("guide-recipes-body");
  if (!container) return;

  container.querySelectorAll(".user-saved-recipe-card").forEach(el => el.remove());

  const userRecipes = getSavedUserRecipes();
  if (userRecipes.length === 0) return;

  const cardsHtml = userRecipes.map(r => `
    <div class="tape-lane-card guide-card-item user-saved-recipe-card" style="border-left:4px solid #82c498; background:rgba(30, 46, 33, 0.55); display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
          <h4 style="color:#8ee0aa;">⭐ ${r.name}</h4>
          <button class="ms-btn" onclick="deleteUserSavedRecipe(${r.id})" title="Eliminar receta">✕</button>
        </div>
        <p class="muted-text" style="font-size:0.8rem;">${r.desc || `${r.bpm} BPM • ${r.scale} • ${r.baseTuning} Hz`}</p>
      </div>
      <button class="btn-xs btn-primary-warm desktop-only-btn mt-sm" onclick="applyUserSavedRecipe(${r.id})" style="align-self:flex-start;">🎛 Aplicar Mi Receta</button>
    </div>
  `).join("");

  container.insertAdjacentHTML("afterbegin", cardsHtml);
}

function applyUserSavedRecipe(recipeId) {
  const r = getSavedUserRecipes().find(item => item.id === recipeId);
  if (!r) return;

  initAudioEngine();
  closeFullUserGuideModal();
  switchView("studio");
  pushUndoState();

  updateBpm(r.bpm || 105);
  state.timeSignature = r.timeSignature || "4/4";
  if (r.scale && SCALES_MAP[r.scale]) {
    document.getElementById("scale-select").value = r.scale;
    updateScale(r.scale);
  }
  if (r.baseTuning) {
    document.getElementById("tuning-select").value = r.baseTuning;
    updateBaseTuning(r.baseTuning);
  }

  if (r.fxMaster) {
    document.getElementById("fx-reverb-space").value = r.fxMaster.reverbSpace || "Sala";
    document.getElementById("fx-reverb-mix").value = r.fxMaster.reverbMix || 0;
    document.getElementById("fx-delay-div").value = r.fxMaster.delayDiv || "off";
    document.getElementById("fx-delay-mix").value = r.fxMaster.delayMix || 0;
    document.getElementById("fx-autowah-q").value = r.fxMaster.autowahQ || 0;
    document.getElementById("fx-flanger-depth").value = r.fxMaster.flangerDepth || 0;
    document.getElementById("fx-echo-mix").value = r.fxMaster.echoMix || 0;
    document.getElementById("fx-tape-drive").value = r.fxMaster.tapeDrive || 0;
    document.getElementById("fx-shimmer-mix").value = r.fxMaster.shimmerMix || 0;
    updateMasterFX();
  }

  if (Array.isArray(droneVoicesList)) {
    droneVoicesList.forEach(d => stopDroneVoiceEngine(d.id));
  }
  if (Array.isArray(r.drones) && r.drones.length > 0) {
    droneVoicesList = r.drones.map(d => ({ ...d, active: false, _timer: null }));
    renderDroneVoicesConsole();
  }

  if (r.nature && typeof setNatureSoundscape === "function") {
    setNatureSoundscape(r.nature);
  }

  showToast(`⭐ Receta "${r.name}" aplicada. ¡Modifica cualquier parámetro libremente!`);
}

function deleteUserSavedRecipe(recipeId) {
  const filtered = getSavedUserRecipes().filter(r => r.id !== recipeId);
  localStorage.setItem("ethnoreaper_user_recipes", JSON.stringify(filtered));
  renderUserRecipesInsideManual();
  showToast("🗑 Receta eliminada");
}

const _origOpenFullUserGuideModal = openFullUserGuideModal;
openFullUserGuideModal = function () {
  renderUserRecipesInsideManual();
  _origOpenFullUserGuideModal();
};

// 2. DINÁMICA DE ARREGLO EN VIVO (INTRO / VERSO / CLÍMAX / FINAL)
function triggerLiveArrangementSection(section) {
  initAudioEngine();
  pushUndoState();

  state.tracks.forEach((tr, idx) => {
    const inst = state.catalog.instrumentos.find(i => i.id === tr.instrumentId) || state.catalog.instrumentos[0];
    const isDrone = Boolean(tr.droneSourceConfig) || tr.name.includes("Bordón");
    const isPerc = ["drum_deep", "drum_slap", "udu_pot"].includes(inst?.timbre);

    if (section === "intro") {
      tr.muted = !(isDrone || idx === 0);
      tr.volume = isDrone ? 0.55 : 0.65;
    } else if (section === "verse") {
      tr.muted = false;
      tr.volume = isPerc ? 0.58 : isDrone ? 0.45 : 0.78;
    } else if (section === "climax") {
      tr.muted = false;
      tr.volume = isDrone ? 0.52 : 0.92;
    } else if (section === "outro") {
      tr.muted = isPerc;
      tr.volume = isDrone ? 0.48 : 0.62;
    }
  });

  if (!isMobileLiteMode() && document.getElementById("fx-reverb-mix")) {
    const revEl = document.getElementById("fx-reverb-mix");
    if (section === "intro") revEl.value = 38;
    else if (section === "verse") revEl.value = 20;
    else if (section === "climax") revEl.value = 32;
    else if (section === "outro") revEl.value = 50;
    updateMasterFX();
  }

  refreshLiveAudioMuting();
  renderTracksTCP();
  renderPianoRoll();

  const names = { intro: "🌬 Intro Íntima", verse: "🌿 Verso Equilibrado", climax: "🔥 Clímax Pleno", outro: "🌅 Final / Cadencia" };
  showToast(`🎼 Dinámica en vivo: ${names[section]}`);
}

// 3. EXPORTAR FICHA TÉCNICA DE SESIÓN (.TXT IMPRIMIBLE)
function exportSessionTechnicalSheet() {
  const nowStr = new Date().toLocaleString("es-CL");
  const lines = [
    "====================================================================",
    "  ETHNOREAPER STUDIO — FICHA TÉCNICA DE SESIÓN MUSICAL",
    "====================================================================",
    `Fecha y Hora      : ${nowStr}`,
    `Tempo Maestro     : ${state.bpm} BPM (Compás ${state.timeSignature})`,
    `Escala Activa     : ${state.scale}`,
    `Afinación Maestra : La4 = ${state.baseTuning} Hz`,
    "",
    "--- PISTAS DE INSTRUMENTOS Y BORDONES ---",
    ...(state.tracks.length > 0
      ? state.tracks.map((t, i) => `${i + 1}. ${t.name} | Vol: ${Math.round(t.volume * 100)}% | Pan: ${t.pan} | Tempo: ${t.tempoMult || 1}x | Tono: ${t.transpose || 0}st | Fina: ${t.detuneCents || 0}c`)
      : ["(Sin pistas MIDI/Bordón cargadas)"]),
    "",
    "--- TOMAS DE MICRÓFONO Y MARCADORES ---",
    ...(state.micClips.length > 0
      ? state.micClips.map((c, i) => {
          const mkText = Array.isArray(c.markers) && c.markers.length > 0
            ? ` | Marcadores: ${c.markers.map(m => m.label).join(", ")}`
            : "";
          return `${i + 1}. ${c.name}${mkText}`;
        })
      : ["(Sin tomas de micrófono activas)"]),
    "",
    "--- PISTAS DE AUDIO IMPORTADAS ---",
    ...(state.importedAudioTracks.length > 0
      ? state.importedAudioTracks.map((a, i) => `${i + 1}. ${a.name} | Vol: ${Math.round(a.volume * 100)}% | Offset: ${a.offsetMs || 0} ms`)
      : ["(Sin audios externos importados)"]),
    "",
    "--- CADENA MASTER FX ---",
    `Reverb Space      : ${document.getElementById("fx-reverb-space")?.value || "Sala"} (${document.getElementById("fx-reverb-mix")?.value || 0}%)`,
    `Delay / Eco       : ${document.getElementById("fx-delay-div")?.value || "off"} (${document.getElementById("fx-delay-mix")?.value || 0}%) / Eco ${document.getElementById("fx-echo-mix")?.value || 0}%`,
    `Tape / Shimmer    : Tape ${document.getElementById("fx-tape-drive")?.value || 0}% / Shimmer ${document.getElementById("fx-shimmer-mix")?.value || 0}%`,
    `Limitador Master  : -0.3 dBFS Brickwall`,
    "===================================================================="
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  triggerBlobDownload(blob, `Ficha_Sesion_EthnoReaper_${state.bpm}BPM.txt`);
  showToast("📄 Ficha Técnica de Sesión descargada");
}

// 4. MODO ESCENARIO / PRESENTACIÓN EN VIVO
function toggleStagePerformanceMode() {
  const isStage = document.body.classList.toggle("stage-performance-mode");
  const btn = document.getElementById("btn-stage-mode");
  if (btn) {
    btn.classList.toggle("active-play", isStage);
    btn.textContent = isStage ? "✏️ Salir Escenario" : "🎭 Modo Escenario";
  }
  showToast(isStage
    ? "🎭 Modo Escenario activado: Vista limpia para tocar en vivo"
    : "✏️ Modo Edición restaurado");
}

// ==========================================================================
// FUNCIONES ESTILO REAPER (ENTREGA 1): TRACK FREEZE, NORMALIZE Y FASE (Ø)
// ==========================================================================
async function toggleTrackFreeze(trackId) {
  const track = state.tracks.find(t => t.id === trackId);
  if (!track) return;

  if (track.isFrozen) {
    if (track._frozenAudioId) {
      removeImportedAudio(track._frozenAudioId);
      track._frozenAudioId = null;
    }
    track.isFrozen = false;
    track.muted = Boolean(track._preFreezeMuted);
    renderTracksTCP();
    renderPianoRoll();
    showToast(`🔥 Pista "${track.name}" descongelada y lista para editar`);
    return;
  }

  if (!Array.isArray(track.notes) || track.notes.length === 0) {
    return showToast("⚠ Esta pista no tiene eventos grabados para congelar.");
  }

  try {
    initAudioEngine();
    showToast(`❄️ Congelando "${track.name}" a audio ligero...`);

    const stepSec = 60 / state.bpm / 4;
    const tempoMult = track.tempoMult || 1;
    const lastStep = Math.max(...track.notes.map(n => (n.step || 0) + (n.len || 1)));
    const totalDurSec = Math.max(2, (lastStep * stepSec) / tempoMult + 2.0);
    const sr = 44100;

    const offCtx = new OfflineAudioContext(2, Math.ceil(totalDurSec * sr), sr);
    const trackDest = createTrackFxChain(offCtx, offCtx.destination, track.fx);
    const inst = state.catalog.instrumentos.find(i => i.id === track.instrumentId) || state.catalog.instrumentos[0];
    const transpose = track.transpose || 0;
    const detuneRatio = Math.pow(2, (track.detuneCents || 0) / 1200);

    const origTuning = state.baseTuning;
    state.baseTuning = origTuning * detuneRatio;

    track.notes.forEach(n => {
      const shiftedMidi = Math.max(24, Math.min(108, n.midi + transpose));
      triggerInstrumentVoice(
        offCtx,
        trackDest,
        inst,
        shiftedMidi,
        (n.step * stepSec) / tempoMult,
        (stepSec / tempoMult) * (n.len || 1),
        track.volume * (n.vel || 1),
        track.pan,
        track.fx
      );
    });

    state.baseTuning = origTuning;

    const renderedBuf = await offCtx.startRendering();
    const wavBlob = audioBufferToWav(renderedBuf, 16);
    const url = URL.createObjectURL(wavBlob);
    const arrBuf = await wavBlob.arrayBuffer();
    const audioEl = new Audio(url);
    audioEl.preload = "auto";

    const frozenId = Date.now() + Math.floor(Math.random() * 999);
    state.importedAudioTracks.push({
      id: frozenId,
      name: `❄️ [Freeze] ${track.name}`,
      url,
      arrayBuffer: arrBuf,
      audioEl,
      volume: 0.9,
      muted: track.muted,
      solo: track.solo
    });

    track._preFreezeMuted = track.muted;
    track._frozenAudioId = frozenId;
    track.isFrozen = true;
    track.muted = true;

    renderTracksTCP();
    renderImportedAudioList();
    renderPianoRoll();
    showToast(`❄️ "${track.name}" congelada (CPU liberado). Pulsa 🔥 Descongelar si deseas editarla.`);
  } catch (err) {
    showToast("⚠ No se pudo congelar esta pista.");
  }
}

async function normalizeSingleImportedTrack(id) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item || !item.arrayBuffer) return;

  try {
    initAudioEngine();
    showToast(`📏 Normalizando "${item.name}"...`);
    const decoded = await audioCtx.decodeAudioData(item.arrayBuffer.slice(0));
    normalizeBufferToTargetRms(decoded, 0.22);

    const wavBlob = audioBufferToWav(decoded, 16);
    if (item.audioEl) item.audioEl.pause();
    if (item.url) URL.revokeObjectURL(item.url);

    item.url = URL.createObjectURL(wavBlob);
    item.arrayBuffer = await wavBlob.arrayBuffer();
    item.audioEl = new Audio(item.url);
    item.audioEl.preload = "auto";
    item.peaks = null;

    if (!item.name.includes("📏")) item.name = `${item.name} 📏`;
    renderImportedAudioList();
    showToast(`✅ "${item.name}" normalizada al nivel óptimo`);
  } catch (e) {
    showToast("⚠ No se pudo normalizar esta pista.");
  }
}

async function toggleImportedAudioPhase(id) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item || !item.arrayBuffer) return;

  try {
    initAudioEngine();
    const decoded = await audioCtx.decodeAudioData(item.arrayBuffer.slice(0));
    for (let ch = 0; ch < decoded.numberOfChannels; ch++) {
      const data = decoded.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        data[i] = -data[i];
      }
    }

    const wavBlob = audioBufferToWav(decoded, 16);
    if (item.audioEl) item.audioEl.pause();
    if (item.url) URL.revokeObjectURL(item.url);

    item.url = URL.createObjectURL(wavBlob);
    item.arrayBuffer = await wavBlob.arrayBuffer();
    item.audioEl = new Audio(item.url);
    item.audioEl.preload = "auto";
    item.phaseInverted = !item.phaseInverted;

    renderImportedAudioList();
    showToast(`Ø Fase ${item.phaseInverted ? "INVERTIDA (180°)" : "NORMAL (0°)"} en "${item.name}"`);
  } catch (e) {
    showToast("⚠ No se pudo invertir la fase de esta pista.");
  }
}

// ==========================================================================
// FUNCIONES ESTILO REAPER (ENTREGA 2): BUSES DE GRUPO Y TOMAS MÚLTIPLES
// ==========================================================================
function setTrackBusGroup(trackId, groupName) {
  const tr = state.tracks.find(t => t.id === trackId);
  if (!tr) return;
  tr.busGroup = groupName;
  renderTracksTCP();
  if (groupName) showToast(`📁 "${tr.name}" asignada al grupo ${groupName}`);
}

function renderBusFoldersBar(container) {
  const activeGroups = [...new Set(state.tracks.map(t => t.busGroup).filter(Boolean))];
  if (activeGroups.length === 0) return;

  const bar = document.createElement("div");
  bar.style.cssText = "background:var(--bg-deep); border:1px solid var(--amber-primary); border-radius:8px; padding:0.45rem; margin-bottom:0.5rem; display:flex; flex-direction:column; gap:0.35rem;";
  bar.innerHTML = `<span class="small-label" style="color:var(--amber-primary); font-weight:700;">📁 Carpetas / Buses Activos:</span>` +
    activeGroups.map(grp => {
      const members = state.tracks.filter(t => t.busGroup === grp);
      const allMuted = members.every(m => m.muted);
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.3rem; font-size:0.74rem;">
          <span><strong>${grp}</strong> (${members.length})</span>
          <div style="display:flex; gap:0.25rem; align-items:center;">
            <button class="ms-btn ${allMuted ? "mute-on" : ""}" onclick="toggleBusGroupMute('${grp}')" title="Silenciar todo el grupo">M</button>
            <button class="btn-xs btn-secondary-warm" onclick="adjustBusGroupVolume('${grp}', -0.12)" title="Bajar volumen del grupo">-Vol</button>
            <button class="btn-xs btn-secondary-warm" onclick="adjustBusGroupVolume('${grp}', 0.12)" title="Subir volumen del grupo">+Vol</button>
          </div>
        </div>`;
    }).join("");
  container.appendChild(bar);
}

function toggleBusGroupMute(groupName) {
  const members = state.tracks.filter(t => t.busGroup === groupName);
  if (members.length === 0) return;
  const shouldMute = !members.every(m => m.muted);
  members.forEach(m => { m.muted = shouldMute; });
  renderTracksTCP();
  showToast(`📁 Grupo ${groupName}: ${shouldMute ? "🔇 Silenciado" : "🔊 Activado"}`);
}

function adjustBusGroupVolume(groupName, delta) {
  const members = state.tracks.filter(t => t.busGroup === groupName);
  members.forEach(m => {
    m.volume = Math.max(0, Math.min(1.25, Number((m.volume + delta).toFixed(2))));
  });
  renderTracksTCP();
  showToast(`📁 Volumen de grupo ${groupName} ajustado`);
}

let targetClipIdForNewTake = null;

function recordAdditionalTakeForClip(clipId) {
  const clip = state.micClips.find(c => c.id === clipId);
  if (!clip) return;
  if (!Array.isArray(clip.takes)) {
    clip.takes = [{ url: clip.url, arrayBuffer: clip.arrayBuffer }];
    clip.activeTakeIdx = 0;
  }
  targetClipIdForNewTake = clipId;
  currentMicTakePrefix = clip.name.split(" - Toma")[0];
  startInstantQuickIdeaRec();
}

function switchMicClipTake(clipId, takeIdx) {
  const clip = state.micClips.find(c => c.id === clipId);
  if (!clip || !Array.isArray(clip.takes) || !clip.takes[takeIdx]) return;
  if (clip.audioEl) clip.audioEl.pause();

  const chosen = clip.takes[takeIdx];
  clip.activeTakeIdx = takeIdx;
  clip.url = chosen.url;
  clip.arrayBuffer = chosen.arrayBuffer;
  clip.audioEl = new Audio(chosen.url);
  clip.audioEl.preload = "auto";
  clip.audioEl.onended = () => renderMicClips();

  renderMicClips();
  showToast(`★ Seleccionada Toma ${takeIdx + 1} en "${clip.name}"`);
}

// ==========================================================================
// FUNCIONES ESTILO REAPER (ENTREGA 3): AUTOMATIZACIÓN DE EFECTOS (ENVELOPES)
// ==========================================================================
let isRecordingFxAutomation = false;
let isReadingFxAutomation = true;
const fxAutomationTimeline = {};

function toggleFxAutomationRecord() {
  isRecordingFxAutomation = !isRecordingFxAutomation;
  const btn = document.getElementById("btn-fx-automation-rec");
  if (btn) {
    btn.classList.toggle("active-rec", isRecordingFxAutomation);
    btn.textContent = isRecordingFxAutomation ? "🔴 Rec FX..." : "✍️ Rec FX";
  }
  showToast(isRecordingFxAutomation
    ? "✍️ Automatización ARMADA: Dale Play y mueve las perillas del FX Rack"
    : "⏹ Grabación de automatización detenida");
}

function toggleFxAutomationRead() {
  isReadingFxAutomation = !isReadingFxAutomation;
  const btn = document.getElementById("btn-fx-automation-read");
  if (btn) {
    btn.className = isReadingFxAutomation ? "btn-xs btn-primary-warm" : "btn-xs btn-secondary-warm";
    btn.textContent = isReadingFxAutomation ? "▶ Play FX: ON" : "⏸ Pause FX: OFF";
  }
}

function clearFxAutomationData() {
  Object.keys(fxAutomationTimeline).forEach(k => delete fxAutomationTimeline[k]);
  showToast("🗑 Curvas de automatización borradas");
}

function recordCurrentFxSnapshotAtStep(step) {
  if (!isRecordingFxAutomation || !state.isPlaying || isMobileLiteMode()) return;
  fxAutomationTimeline[step] = {
    revMix: document.getElementById("fx-reverb-mix")?.value || 0,
    delMix: document.getElementById("fx-delay-mix")?.value || 0,
    echoMix: document.getElementById("fx-echo-mix")?.value || 0,
    shimmerMix: document.getElementById("fx-shimmer-mix")?.value || 0,
    tapeDrive: document.getElementById("fx-tape-drive")?.value || 0,
    masterVol: document.getElementById("master-volume")?.value || 90
  };
}

function applyFxAutomationAtStep(step) {
  if (isRecordingFxAutomation) {
    recordCurrentFxSnapshotAtStep(step);
    return;
  }
  if (!isReadingFxAutomation || isMobileLiteMode()) return;
  const snap = fxAutomationTimeline[step];
  if (!snap) return;

  if (document.getElementById("fx-reverb-mix")) document.getElementById("fx-reverb-mix").value = snap.revMix;
  if (document.getElementById("fx-delay-mix")) document.getElementById("fx-delay-mix").value = snap.delMix;
  if (document.getElementById("fx-echo-mix")) document.getElementById("fx-echo-mix").value = snap.echoMix;
  if (document.getElementById("fx-shimmer-mix")) document.getElementById("fx-shimmer-mix").value = snap.shimmerMix;
  if (document.getElementById("fx-tape-drive")) document.getElementById("fx-tape-drive").value = snap.tapeDrive;
  if (document.getElementById("master-volume")) document.getElementById("master-volume").value = snap.masterVol;
  updateMasterFX();
}

// ==========================================================================
// INICIO LIMPIO: SIEMPRE ARRIBA (SCROLL TOP) + ACORDEONES CERRADOS AL ABRIR
// ==========================================================================
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function enforceTopAndCollapsedAccordions() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  ["guide-recipes-body", "guide-symbols-body", "landing-recipes-body", "landing-symbols-body"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });

  ["guide-recipes-arrow", "guide-symbols-arrow", "landing-recipes-arrow", "landing-symbols-arrow"].forEach(id => {
    const arrow = document.getElementById(id);
    if (arrow) arrow.textContent = "▶";
  });
}

window.addEventListener("DOMContentLoaded", enforceTopAndCollapsedAccordions);
window.addEventListener("load", () => {
  enforceTopAndCollapsedAccordions();
  setTimeout(() => window.scrollTo(0, 0), 80);
});

// ==========================================================================
// AUTO-MUTE DE PISTAS AL GRABAR (RESPETA PISTAS SELECCIONADAS EN SOLO 'S')
// ==========================================================================
let preRecordMuteSnapshot = null;

function renderMicSetupTracksChecklist() {
  const container = document.getElementById("mic-setup-tracks-checklist");
  const box = document.getElementById("mic-setup-tracks-selector-box");
  if (!container || !box) return;

  const items = [];
  state.tracks.forEach(t => items.push({ type: "track", id: t.id, label: `🎹 ${t.name}`, preChecked: Boolean(t.solo) }));
  state.importedAudioTracks.forEach(a => items.push({ type: "imported", id: a.id, label: `🎵 ${a.name}`, preChecked: Boolean(a.solo) }));
  state.micClips.forEach(c => items.push({ type: "clip", id: c.id, label: `🎤 ${c.name}`, preChecked: Boolean(c.solo) }));

  if (items.length === 0) {
    box.classList.add("hidden");
    return;
  }

  box.classList.remove("hidden");
  container.innerHTML = items.map(it => `
    <label class="checkbox-inline" style="font-size:0.8rem; cursor:pointer;">
      <input type="checkbox" class="mic-monitor-track-cb" data-type="${it.type}" data-id="${it.id}" ${it.preChecked ? "checked" : ""} />
      <span>${it.label}</span>
    </label>
  `).join("");
}

function applyAutoMuteBeforeMicRecord() {
  preRecordMuteSnapshot = {
    tracks: state.tracks.map(t => ({ id: t.id, muted: t.muted })),
    imported: state.importedAudioTracks.map(a => ({ id: a.id, muted: a.muted })),
    clips: state.micClips.map(c => ({ id: c.id, muted: c.muted }))
  };

  // Leer qué pistas marcó el usuario en la ventana Configurar Toma Acústica
  const checkedBoxes = Array.from(document.querySelectorAll(".mic-monitor-track-cb:checked"));

  if (checkedBoxes.length > 0) {
    const allowedSet = new Set(checkedBoxes.map(cb => `${cb.dataset.type}:${cb.dataset.id}`));
    state.tracks.forEach(t => { t.muted = !allowedSet.has(`track:${t.id}`); });
    state.importedAudioTracks.forEach(a => { a.muted = !allowedSet.has(`imported:${a.id}`); });
    state.micClips.forEach(c => { c.muted = !allowedSet.has(`clip:${c.id}`); });
  } else {
    // Si no marcó ninguna en el modal, respetar Solo 'S' si existe o silenciar todo automáticamente
    const anySolo =
      state.tracks.some(t => t.solo) ||
      state.importedAudioTracks.some(a => a.solo) ||
      state.micClips.some(c => c.solo);

    if (anySolo) {
      state.tracks.forEach(t => { t.muted = !t.solo; });
      state.importedAudioTracks.forEach(a => { a.muted = !a.solo; });
      state.micClips.forEach(c => { c.muted = !c.solo; });
    } else {
      state.tracks.forEach(t => { t.muted = true; });
      state.importedAudioTracks.forEach(a => { a.muted = true; });
      state.micClips.forEach(c => { c.muted = true; });
    }
  }

  refreshLiveAudioMuting();
  renderTracksTCP();
  renderImportedAudioList();
  renderMicClips();
}

function restoreTracksMuteAfterMicRecord() {
  if (!preRecordMuteSnapshot) return;

  preRecordMuteSnapshot.tracks.forEach(saved => {
    const tr = state.tracks.find(t => t.id === saved.id);
    if (tr) tr.muted = saved.muted;
  });
  preRecordMuteSnapshot.imported.forEach(saved => {
    const imp = state.importedAudioTracks.find(a => a.id === saved.id);
    if (imp) imp.muted = saved.muted;
  });
  preRecordMuteSnapshot.clips.forEach(saved => {
    const cl = state.micClips.find(c => c.id === saved.id);
    if (cl) cl.muted = saved.muted;
  });

  preRecordMuteSnapshot = null;
  refreshLiveAudioMuting();
  renderTracksTCP();
  renderImportedAudioList();
  renderMicClips();
}

// ==========================================================================
// REWIND (⏮ REW): VOLVER AL INICIO (00:00.0 | 1.1.1) EN PC Y TELÉFONO
// ==========================================================================
function rewindPlaybackToStart() {
  state.currentStep = 0;
  updateTimecodeUI();

  // Reiniciar al segundo 0 todas las pistas de audio importadas y tomas de micrófono
  state.importedAudioTracks.forEach(item => {
    if (item.audioEl) {
      item.audioEl.currentTime = 0;
      if (state.isPlaying) item.audioEl.play().catch(() => {});
    }
  });

  state.micClips.forEach(clip => {
    if (clip.audioEl) {
      clip.audioEl.currentTime = 0;
      if (state.isPlaying) clip.audioEl.play().catch(() => {});
    }
  });

  if (typeof renderPianoRoll === "function") renderPianoRoll();
  if (typeof renderImportedAudioList === "function") renderImportedAudioList();
  showToast("⏮ Rewind: Inicio (00:00.0 | 1.1.1)");
}

// ==========================================================================
// MEJORAS PRO: RETAKE EN 1 TOQUE, STEMS POR GRUPO (📁) Y SYNC BADGE (☁️)
// ==========================================================================
let isRetakingMicCapture = false;

function retakeCurrentMicRecording() {
  if (!micRecorder || micRecorder.state !== "recording") return;
  isRetakingMicCapture = true;
  clearInterval(micDurationTimer);

  // Evitar que onstop guarde la toma descartada
  micRecorder.onstop = () => {
    isRetakingMicCapture = false;
    showToast("🔄 Reiniciando toma al instante...");
    setTimeout(() => {
      beginActualMicCapture();
    }, 180);
  };

  micRecorder.stop();
  micRecorder.stream.getTracks().forEach(t => t.stop());
}

// Deshabilitar botón Reintentar al detener grabación normal
const _origStopMicRecording = stopMicRecording;
stopMicRecording = function () {
  const retakeBtn = document.getElementById("btn-mic-retake");
  if (retakeBtn) retakeBtn.disabled = true;
  _origStopMicRecording();
};

// EXPORTAR STEMS AGRUPADOS POR CARPETA / BUS (📁)
async function executeGroupBusStemsExport() {
  const statusEl = document.getElementById("export-progress-status");
  const activeGroups = [...new Set(state.tracks.map(t => t.busGroup).filter(Boolean))];

  if (activeGroups.length === 0) {
    if (statusEl) statusEl.textContent = "⚠ Asigna primero tus pistas a un Grupo/Bus (📁) en el panel izquierdo.";
    return showToast("⚠ No hay pistas agrupadas en carpetas aún.");
  }

  const baseName = `EthnoReaper_${state.bpm}BPM_Grupo`;
  const backupTracks = state.tracks.map(t => ({ id: t.id, muted: t.muted, solo: t.solo }));
  const backupImported = state.importedAudioTracks.map(a => ({ id: a.id, muted: a.muted, solo: a.solo }));

  try {
    state.importedAudioTracks.forEach(a => { a.muted = true; a.solo = false; });

    for (let i = 0; i < activeGroups.length; i++) {
      const grpName = activeGroups[i];
      if (statusEl) statusEl.textContent = `⏳ Renderizando Grupo ${i + 1}/${activeGroups.length}: ${grpName}...`;

      state.tracks.forEach(t => {
        t.muted = t.busGroup !== grpName;
        t.solo = false;
      });

      const groupBuf = await renderProjectOfflineBuffer(48000);
      const wavBlob = audioBufferToWav(groupBuf, 24);
      const cleanGrp = grpName.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/^_+/, "");
      triggerBlobDownload(wavBlob, `${baseName}_${cleanGrp}_24bit.wav`);
      await new Promise(r => setTimeout(r, 250));
    }

    if (statusEl) statusEl.textContent = `✅ ${activeGroups.length} Stems de Grupo exportados en WAV 24-bit.`;
    showToast(`📁 Stems por Grupo descargados (${activeGroups.length} archivos)`);
  } catch (err) {
    if (statusEl) statusEl.textContent = `⚠ Error al exportar grupos: ${err.message}`;
  } finally {
    backupTracks.forEach(b => {
      const t = state.tracks.find(tr => tr.id === b.id);
      if (t) { t.muted = b.muted; t.solo = b.solo; }
    });
    backupImported.forEach(b => {
      const a = state.importedAudioTracks.find(au => au.id === b.id);
      if (a) { a.muted = b.muted; a.solo = b.solo; }
    });
    refreshLiveAudioMuting();
    renderTracksTCP();
  }
}

// INDICADOR VISUAL DE SINCRONIZACIÓN AUTOMÁTICA (☁️)
setInterval(() => {
  const pill = document.getElementById("cloud-sync-pill");
  if (!pill) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  pill.textContent = `☁️ Guardado ${hh}:${mm}`;
  pill.style.color = "var(--sage-green)";
}, 15000);

// ==========================================================================
// PANEO ESTÉREO EN PISTAS DE AUDIO IMPORTADAS (L / CENTRO / R)
// ==========================================================================
function ensureImportedAudioPanner(item) {
  if (!item || !item.audioEl) return null;
  initAudioEngine();
  if (!item._pannerNode) {
    try {
      const srcNode = audioCtx.createMediaElementSource(item.audioEl);
      const panNode = audioCtx.createStereoPanner();
      panNode.pan.value = item.pan || 0;
      srcNode.connect(panNode);
      panNode.connect(autoWahFilter || masterGain || audioCtx.destination);
      item._mediaSourceNode = srcNode;
      item._pannerNode = panNode;
    } catch (e) {}
  }
  return item._pannerNode || null;
}

function setImportedAudioPan(id, val) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item) return;
  const panVal = Number(val) || 0;
  item.pan = panVal;

  const panner = ensureImportedAudioPanner(item);
  if (panner && audioCtx) {
    panner.pan.setTargetAtTime(panVal, audioCtx.currentTime, 0.02);
  }

  const lbl = document.getElementById(`imp-pan-label-${id}`);
  if (lbl) {
    lbl.textContent = panVal === 0 ? "Centro" : (panVal < 0 ? `L ${Math.abs(panVal)}` : `R ${panVal}`);
  }
}

// ==========================================================================
// 4 MEJORAS PRO: CONSOLIDAR (BOUNCE), FADE IN/OUT, MONITOR REVERB Y DOBLE ESTÉREO
// ==========================================================================

// 1. DUPLICAR PISTA CON EFECTO ESTÉREO ANCHO AUTOMÁTICO (L 0.6 / R 0.6 + 15 ms)
function duplicateTrackWideStereo(id) {
  const orig = state.importedAudioTracks.find(a => a.id === id);
  if (!orig || !orig.arrayBuffer) return;

  // Configurar pista original a la izquierda (L 0.6)
  orig.pan = -0.6;
  setImportedAudioPan(orig.id, -0.6);

  // Crear copia exacta paneada a la derecha (R 0.6) y desfasada +15 ms
  const copyBuf = orig.arrayBuffer.slice(0);
  const copyBlob = new Blob([copyBuf], { type: "audio/wav" });
  const copyUrl = URL.createObjectURL(copyBlob);
  const copyAudioEl = new Audio(copyUrl);
  copyAudioEl.preload = "auto";

  const copyId = Date.now() + Math.floor(Math.random() * 999);
  const copyItem = {
    id: copyId,
    name: `${orig.name} (Doble R +15ms)`,
    url: copyUrl,
    arrayBuffer: copyBuf,
    audioEl: copyAudioEl,
    volume: orig.volume,
    pan: 0.6,
    offsetMs: (orig.offsetMs || 0) + 15,
    muted: orig.muted,
    solo: false
  };

  state.importedAudioTracks.push(copyItem);
  renderImportedAudioList();
  setImportedAudioPan(copyId, 0.6);
  showToast("👯 Efecto Estéreo Ancho aplicado: Original L 0.6 + Copia R 0.6 (+15 ms)");
}

// 2. FADE IN Y FADE OUT SUAVE (50 ms) EN PISTA DE AUDIO
async function applySmoothFadeInOut(id) {
  const item = state.importedAudioTracks.find(a => a.id === id);
  if (!item || !item.arrayBuffer) return;

  try {
    initAudioEngine();
    const decoded = await audioCtx.decodeAudioData(item.arrayBuffer.slice(0));
    const sr = decoded.sampleRate;
    const fadeSamples = Math.min(Math.floor(sr * 0.06), Math.floor(decoded.length / 4));

    for (let ch = 0; ch < decoded.numberOfChannels; ch++) {
      const data = decoded.getChannelData(ch);
      for (let i = 0; i < fadeSamples; i++) {
        const gainIn = i / fadeSamples;
        data[i] *= gainIn;
        const endIdx = decoded.length - 1 - i;
        if (endIdx >= 0) data[endIdx] *= gainIn;
      }
    }

    const wavBlob = audioBufferToWav(decoded, 16);
    if (item.audioEl) item.audioEl.pause();
    if (item.url) URL.revokeObjectURL(item.url);

    item.url = URL.createObjectURL(wavBlob);
    item.arrayBuffer = await wavBlob.arrayBuffer();
    item.audioEl = new Audio(item.url);
    item.audioEl.preload = "auto";
    item._pannerNode = null;
    item._mediaSourceNode = null;
    item.peaks = null;

    if (!item.name.includes("📐")) item.name = `${item.name} 📐`;
    renderImportedAudioList();
    setImportedAudioPan(item.id, item.pan || 0);
    showToast(`📐 Fade In/Out suave aplicado a "${item.name}"`);
  } catch (e) {
    showToast("⚠ No se pudo aplicar Fade en esta pista.");
  }
}

// 3. CONSOLIDAR (BOUNCE) TODAS LAS PISTAS ACTIVAS EN 1 SOLA PISTA ESTÉREO
async function bounceImportedTracksToSingleStem() {
  const anySolo = isAnyTrackSoloed();
  const activeList = state.importedAudioTracks.filter(a => !a.muted && (!anySolo || a.solo) && a.arrayBuffer);

  if (activeList.length < 2) {
    return showToast("⚠ Necesitas al menos 2 pistas activas para consolidarlas en 1.");
  }

  try {
    initAudioEngine();
    showToast(`🔀 Consolidando ${activeList.length} pistas con su volumen y paneo...`);

    const sr = 44100;
    let maxSec = 2;
    const decodedItems = [];

    for (const item of activeList) {
      const dec = await audioCtx.decodeAudioData(item.arrayBuffer.slice(0));
      const offsetSec = Math.max(0, (item.offsetMs || 0) / 1000);
      if (dec.duration + offsetSec > maxSec) maxSec = dec.duration + offsetSec;
      decodedItems.push({ item, dec, offsetSec });
    }

    const offCtx = new OfflineAudioContext(2, Math.ceil(maxSec * sr), sr);
    decodedItems.forEach(({ item, dec, offsetSec }) => {
      const src = offCtx.createBufferSource();
      const gain = offCtx.createGain();
      const panner = offCtx.createStereoPanner();
      src.buffer = dec;
      gain.gain.value = item.volume;
      panner.pan.value = item.pan || 0;
      src.connect(gain);
      gain.connect(panner);
      panner.connect(offCtx.destination);
      src.start(offsetSec);
    });

    const rendered = await offCtx.startRendering();
    const wavBlob = audioBufferToWav(rendered, 16);
    const url = URL.createObjectURL(wavBlob);
    const arrBuf = await wavBlob.arrayBuffer();
    const audioEl = new Audio(url);
    audioEl.preload = "auto";

    // Silenciar pistas originales para que no se duplique el sonido
    activeList.forEach(a => { a.muted = true; });

    state.importedAudioTracks.push({
      id: Date.now(),
      name: `🔀 Mezcla Consolidada (${activeList.length} pistas)`,
      url,
      arrayBuffer: arrBuf,
      audioEl,
      volume: 0.9,
      pan: 0,
      muted: false,
      solo: false
    });

    renderImportedAudioList();
    refreshLiveAudioMuting();
    showToast("✅ Pistas consolidadas en 1 sola pista estéreo limpia");
  } catch (e) {
    showToast("⚠ No se pudo consolidar las pistas.");
  }
}

// 4. MONITOREO VOCAL DIRECTO CON REVERB SUTIL AL GRABAR (SOLO PC)
let liveMonitorSource = null;
let liveMonitorGain = null;

function startLiveVocalReverbMonitor(micStream) {
  stopLiveVocalReverbMonitor();
  if (isMobileLiteMode()) return;
  const wantsMonitor = document.getElementById("mic-modal-live-reverb-monitor")?.checked;
  if (!wantsMonitor || !audioCtx || !micStream) return;

  try {
    liveMonitorSource = audioCtx.createMediaStreamSource(micStream);
    const wetConv = audioCtx.createConvolver();
    wetConv.buffer = createImpulseResponse(1.4, 2.8);
    liveMonitorGain = audioCtx.createGain();
    liveMonitorGain.gain.value = 0.35;

    liveMonitorSource.connect(wetConv);
    wetConv.connect(liveMonitorGain);
    liveMonitorGain.connect(audioCtx.destination);
  } catch (e) {}
}

function stopLiveVocalReverbMonitor() {
  if (liveMonitorSource) {
    try { liveMonitorSource.disconnect(); } catch (e) {}
    liveMonitorSource = null;
  }
  if (liveMonitorGain) {
    try { liveMonitorGain.disconnect(); } catch (e) {}
    liveMonitorGain = null;
  }
}

// ==========================================================================
// NUEVO PROYECTO VACÍO (CON ADVERTENCIA OBLIGATORIA ANTES DE BORRAR TODO)
// ==========================================================================
function createBlankNewProject() {
  const confirmed = confirm(
    "⚠️ ADVERTENCIA — NUEVO PROYECTO VACÍO\n\n" +
    "¿Deseas continuar? Esto borrará todo el trabajo actual del estudio (pistas, grabaciones de micrófono, audios importados, bordones y ajustes de efectos) que no hayas guardado.\n\n" +
    "Pulsa Aceptar para limpiar todo o Cancelar para volver a tu sesión."
  );

  if (!confirmed) return;

  stopTransport();

  // 1. Apagar bordones activos
  if (Array.isArray(droneVoicesList)) {
    droneVoicesList.forEach(d => stopDroneVoiceEngine(d.id));
    renderDroneVoicesConsole();
  }

  // 2. Limpiar pistas, clips de micrófono y audios importados
  state.tracks = [];
  state.activeTrackId = null;

  state.micClips.forEach(c => {
    if (c.audioEl) c.audioEl.pause();
    if (c.url) URL.revokeObjectURL(c.url);
  });
  state.micClips = [];

  state.importedAudioTracks.forEach(a => {
    if (a.audioEl) a.audioEl.pause();
    if (a.url) URL.revokeObjectURL(a.url);
  });
  state.importedAudioTracks = [];

  // 3. Restablecer parámetros base y efectos a limpio
  updateBpm(105);
  state.timeSignature = "4/4";
  state.swing = 0;
  if (document.getElementById("swing-input")) document.getElementById("swing-input").value = 0;
  if (document.getElementById("scale-select")) {
    document.getElementById("scale-select").value = "Cromática";
    updateScale("Cromática");
  }
  if (document.getElementById("tuning-select")) {
    document.getElementById("tuning-select").value = "440";
    updateBaseTuning(440);
  }
  if (typeof applyMasterChainPreset === "function") {
    applyMasterChainPreset("reset");
  }

  // 4. Borrar autoguardado anterior para que no vuelva a ofrecer restaurarlo
  localStorage.removeItem("ethnoreaper_autosave_session");

  renderTracksTCP();
  renderPianoRoll();
  renderMicClips();
  renderImportedAudioList();
  showToast("📄 Nuevo Proyecto vacío creado y listo para grabar");
}

// ==========================================================================
// EDITOR DE ONDA PRO ESTILO SOUND FORGE / COOL EDIT + AUTO-PANEO (SOLO PC)
// ==========================================================================
let waveEdState = {
  sourceType: null, // 'imported' | 'mic'
  itemId: null,
  buffer: null,
  undoStack: [],
  selStartRatio: 0,
  selEndRatio: 1,
  isDragging: false,
  previewSource: null
};

async function openWaveEditorForTrack(sourceType, itemId) {
  if (isMobileLiteMode()) {
    return showToast("💻 El Editor de Onda Pro está disponible en la versión para computador.");
  }

  const list = sourceType === "mic" ? state.micClips : state.importedAudioTracks;
  const item = list.find(x => x.id === itemId);
  if (!item || !item.arrayBuffer) return showToast("⚠ Audio no disponible para editar.");

  try {
    initAudioEngine();
    const decoded = await audioCtx.decodeAudioData(item.arrayBuffer.slice(0));

    // Asegurar buffer estéreo (2 canales) para soportar Auto-Paneo completo
    const stereoBuf = audioCtx.createBuffer(2, decoded.length, decoded.sampleRate);
    const ch0 = decoded.getChannelData(0);
    const ch1 = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : ch0;
    stereoBuf.getChannelData(0).set(ch0);
    stereoBuf.getChannelData(1).set(ch1);

    waveEdState = {
      sourceType,
      itemId,
      buffer: stereoBuf,
      undoStack: [],
      selStartRatio: 0,
      selEndRatio: 1,
      isDragging: false,
      previewSource: null
    };

    const titleEl = document.getElementById("wave-editor-title");
    if (titleEl) titleEl.textContent = `🎛 Editor de Onda Pro: ${item.name}`;
    document.getElementById("wave-editor-zoom").value = "1";
    document.getElementById("wave-editor-modal")?.classList.remove("hidden");

    bindWaveEditorCanvasEvents();
    renderWaveEditorCanvas();
  } catch (e) {
    showToast("⚠ No se pudo abrir el editor para este archivo.");
  }
}

function closeWaveEditorModal() {
  stopWaveEditorPlayback();
  waveEdState.buffer = null;
  waveEdState.undoStack = [];
  document.getElementById("wave-editor-modal")?.classList.add("hidden");
}

function bindWaveEditorCanvasEvents() {
  const canvas = document.getElementById("wave-editor-canvas");
  if (!canvas || canvas._bound) return;
  canvas._bound = true;

  const getRatioFromEvent = (e) => {
    const rect = canvas.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  };

  canvas.addEventListener("pointerdown", (e) => {
    waveEdState.isDragging = true;
    const r = getRatioFromEvent(e);
    waveEdState.selStartRatio = r;
    waveEdState.selEndRatio = r;
    renderWaveEditorCanvas();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!waveEdState.isDragging) return;
    waveEdState.selEndRatio = getRatioFromEvent(e);
    renderWaveEditorCanvas();
  });

  window.addEventListener("pointerup", () => {
    if (!waveEdState.isDragging) return;
    waveEdState.isDragging = false;
    if (Math.abs(waveEdState.selEndRatio - waveEdState.selStartRatio) < 0.005) {
      waveEdState.selStartRatio = 0;
      waveEdState.selEndRatio = 1;
    }
    renderWaveEditorCanvas();
  });
}

function selectAllWaveEditor() {
  waveEdState.selStartRatio = 0;
  waveEdState.selEndRatio = 1;
  renderWaveEditorCanvas();
}

function getNormalizedWaveSelectionSamples() {
  const buf = waveEdState.buffer;
  if (!buf) return { start: 0, end: 0 };
  const r1 = Math.min(waveEdState.selStartRatio, waveEdState.selEndRatio);
  const r2 = Math.max(waveEdState.selStartRatio, waveEdState.selEndRatio);
  const start = Math.floor(r1 * buf.length);
  const end = Math.max(start + 1, Math.floor(r2 * buf.length));
  return { start, end };
}

function renderWaveEditorCanvas() {
  const canvas = document.getElementById("wave-editor-canvas");
  const buf = waveEdState.buffer;
  if (!canvas || !buf) return;

  const zoom = Number(document.getElementById("wave-editor-zoom")?.value || 1);
  canvas.width = Math.floor(860 * zoom);

  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = "#0a0807";
  ctx.fillRect(0, 0, w, h);

  // Dibujar zona seleccionada
  const r1 = Math.min(waveEdState.selStartRatio, waveEdState.selEndRatio);
  const r2 = Math.max(waveEdState.selStartRatio, waveEdState.selEndRatio);
  ctx.fillStyle = "rgba(232, 141, 56, 0.22)";
  ctx.fillRect(r1 * w, 0, Math.max(2, (r2 - r1) * w), h);

  // Líneas centrales L y R
  const chL = buf.getChannelData(0);
  const chR = buf.getChannelData(1);
  const step = Math.max(1, Math.floor(buf.length / w));

  const drawChannelWave = (data, centerY, ampH, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const idx = x * step;
      let min = 1, max = -1;
      for (let j = 0; j < step && (idx + j) < data.length; j += Math.max(1, Math.floor(step / 8))) {
        const v = data[idx + j];
        if (v < min) min = v;
        if (v > max) max = v;
      }
      ctx.moveTo(x, centerY + min * ampH);
      ctx.lineTo(x, centerY + max * ampH);
    }
    ctx.stroke();
  };

  drawChannelWave(chL, h * 0.27, h * 0.22, "#e88d38");
  drawChannelWave(chR, h * 0.73, h * 0.22, "#8ee0aa");

  // Actualizar estadísticas de tiempo y dBFS
  const { start, end } = getNormalizedWaveSelectionSamples();
  let peak = 0.00001;
  for (let i = start; i < end; i += 4) {
    const p = Math.max(Math.abs(chL[i]), Math.abs(chR[i]));
    if (p > peak) peak = p;
  }
  const peakDb = (20 * Math.log10(peak)).toFixed(1);
  const statsEl = document.getElementById("wave-editor-stats");
  if (statsEl) {
    statsEl.textContent = `${(start / buf.sampleRate).toFixed(2)}s → ${(end / buf.sampleRate).toFixed(2)}s | Pico: ${peakDb} dB`;
  }
}

function playWaveEditorSelection(onlySelection = true) {
  stopWaveEditorPlayback();
  const buf = waveEdState.buffer;
  if (!buf || !audioCtx) return;

  const { start, end } = getNormalizedWaveSelectionSamples();
  const startSec = onlySelection ? start / buf.sampleRate : 0;
  const durSec = onlySelection ? Math.max(0.05, (end - start) / buf.sampleRate) : buf.duration;

  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  src.connect(audioCtx.destination);
  src.start(0, startSec, durSec);
  waveEdState.previewSource = src;
}

function stopWaveEditorPlayback() {
  if (waveEdState.previewSource) {
    try { waveEdState.previewSource.stop(); waveEdState.previewSource.disconnect(); } catch (e) {}
    waveEdState.previewSource = null;
  }
}

function cloneAudioBuffer(srcBuf) {
  const copy = audioCtx.createBuffer(srcBuf.numberOfChannels, srcBuf.length, srcBuf.sampleRate);
  for (let c = 0; c < srcBuf.numberOfChannels; c++) {
    copy.getChannelData(c).set(srcBuf.getChannelData(c));
  }
  return copy;
}

function waveEditorUndo() {
  if (waveEdState.undoStack.length === 0) return showToast("⚠ No hay cambios previos para deshacer.");
  waveEdState.buffer = waveEdState.undoStack.pop();
  renderWaveEditorCanvas();
  showToast("↩ Edición deshecha");
}

async function applyWaveEditAction(action) {
  const buf = waveEdState.buffer;
  if (!buf) return;
  stopWaveEditorPlayback();

  // Guardar copia para Deshacer
  waveEdState.undoStack.push(cloneAudioBuffer(buf));
  if (waveEdState.undoStack.length > 10) waveEdState.undoStack.shift();

  const { start, end } = getNormalizedWaveSelectionSamples();
  const selLen = end - start;
  const sr = buf.sampleRate;

  if (action === "cut") {
    const newLen = Math.max(Math.floor(sr * 0.05), buf.length - selLen);
    const out = audioCtx.createBuffer(2, newLen, sr);
    for (let c = 0; c < 2; c++) {
      const src = buf.getChannelData(c);
      const dst = out.getChannelData(c);
      dst.set(src.subarray(0, start), 0);
      if (end < src.length) dst.set(src.subarray(end), start);
    }
    waveEdState.buffer = out;
    waveEdState.selStartRatio = 0;
    waveEdState.selEndRatio = 1;
    showToast("✂ Tramo cortado");
  } else if (action === "silence") {
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = start; i < end; i++) d[i] = 0;
    }
    showToast("🔇 Tramo silenciado");
  } else if (action === "fadein" || action === "fadeout") {
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < selLen; i++) {
        const g = action === "fadein" ? (i / selLen) : (1 - i / selLen);
        d[start + i] *= g;
      }
    }
    showToast(action === "fadein" ? "📐 Fade In aplicado" : "📐 Fade Out aplicado");
  } else if (action === "gain_up" || action === "gain_down") {
    const factor = action === "gain_up" ? 1.4125 : 0.7079; // +3 dB / -3 dB
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = start; i < end; i++) {
        d[i] = Math.max(-0.98, Math.min(0.98, d[i] * factor));
      }
    }
    showToast(action === "gain_up" ? "🔊 Ganancia +3 dB aplicada" : "🔉 Ganancia -3 dB aplicada");
  } else if (action === "normalize_sel") {
    let maxP = 0.001;
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = start; i < end; i++) {
        if (Math.abs(d[i]) > maxP) maxP = Math.abs(d[i]);
      }
    }
    const normGain = 0.92 / maxP;
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = start; i < end; i++) d[i] *= normGain;
    }
    showToast("📏 Selección normalizada a -0.7 dBFS");
  } else if (action === "reverse") {
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      const sub = d.slice(start, end).reverse();
      d.set(sub, start);
    }
    showToast("⏪ Audio invertido (Reverse)");
  } else if (action === "dehum" || action === "deesser") {
    const off = new OfflineAudioContext(2, buf.length, sr);
    const src = off.createBufferSource();
    src.buffer = buf;
    const filter = off.createBiquadFilter();
    if (action === "dehum") {
      filter.type = "highpass";
      filter.frequency.value = 85; // Limpia zumbido 50/60 Hz y golpes graves
    } else {
      filter.type = "peaking";
      filter.frequency.value = 6800; // Atenúa sibilancias vocales
      filter.Q.value = 2.5;
      filter.gain.value = -7.5;
    }
    src.connect(filter);
    filter.connect(off.destination);
    src.start(0);
    waveEdState.buffer = await off.startRendering();
    showToast(action === "dehum" ? "🧹 Limpieza de ruido grave / 50Hz aplicada" : "🎙 De-Esser vocal aplicado");
  } else if (action === "pitch_up" || action === "pitch_down") {
    const ratio = action === "pitch_up" ? Math.pow(2, 1 / 12) : Math.pow(2, -1 / 12);
    const newLen = Math.max(100, Math.floor(buf.length / ratio));
    const off = new OfflineAudioContext(2, newLen, sr);
    const src = off.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = ratio;
    src.connect(off.destination);
    src.start(0);
    waveEdState.buffer = await off.startRendering();
    showToast(action === "pitch_up" ? "⬆ Tono/Velocidad +1 semitono" : "⬇ Tono/Velocidad -1 semitono");
    } else if (action === "compress_sel") {
  // Compresor / Nivelador dinámico suave para emparejar voz o percusión
  const threshold = 0.28;
  const ratio = 3.2;
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = start; i < end; i++) {
      const abs = Math.abs(d[i]);
      if (abs > threshold) {
        const over = abs - threshold;
        const compressed = threshold + over / ratio;
        d[i] = Math.sign(d[i]) * Math.min(0.95, compressed * 1.45);
      } else {
        d[i] = Math.max(-0.95, Math.min(0.95, d[i] * 1.35));
      }
    }
  }
  showToast("🗜 Compresor dinámico aplicado a la selección");
} else if (action === "echo_sel" || action === "reverb_sel") {
  // Aplicar cola de Eco o Reverb únicamente al tramo seleccionado
  const tailSamples = Math.floor(sr * 1.4);
  const sliceBuf = audioCtx.createBuffer(2, selLen + tailSamples, sr);
  for (let c = 0; c < 2; c++) {
    sliceBuf.getChannelData(c).set(buf.getChannelData(c).subarray(start, end), 0);
  }
  const off = new OfflineAudioContext(2, sliceBuf.length, sr);
  const src = off.createBufferSource();
  src.buffer = sliceBuf;
  const dryG = off.createGain();
  dryG.gain.value = 0.85;
  const wetG = off.createGain();
  wetG.gain.value = 0.55;

  src.connect(dryG);
  dryG.connect(off.destination);

  if (action === "echo_sel") {
    const del = off.createDelay(2.0);
    del.delayTime.value = (60 / state.bpm) * 0.75;
    const fb = off.createGain();
    fb.gain.value = 0.42;
    src.connect(del);
    del.connect(fb);
    fb.connect(del);
    del.connect(wetG);
  } else {
    const conv = off.createConvolver();
    conv.buffer = buildOfflineImpulse(off, 2.2, 2.0);
    src.connect(conv);
    conv.connect(wetG);
  }
  wetG.connect(off.destination);
  src.start(0);

  const fxRendered = await off.startRendering();
  for (let c = 0; c < 2; c++) {
    const mainD = buf.getChannelData(c);
    const fxD = fxRendered.getChannelData(c);
    for (let i = 0; i < fxD.length && (start + i) < mainD.length; i++) {
      mainD[start + i] = i < selLen ? fxD[i] : Math.max(-0.98, Math.min(0.98, mainD[start + i] + fxD[i] * 0.7));
    }
  }
  showToast(action === "echo_sel" ? "🏔 Eco impreso en el fragmento" : "🌊 Reverb impresa en el fragmento");

  } else if (action === "autopan") {
    const shape = document.getElementById("wave-autopan-shape")?.value || "sine";
    const rateVal = document.getElementById("wave-autopan-rate")?.value || "0.5";
    const freqHz = rateVal === "bpm" ? (state.bpm / 60) / 2 : Number(rateVal);

    const chL = buf.getChannelData(0);
    const chR = buf.getChannelData(1);

    for (let i = start; i < end; i++) {
      const t = (i - start) / sr;
      const phase = (t * freqHz) % 1;
      let panPos = 0; // -1 (Izquierda) a +1 (Derecha)

      if (shape === "sine") {
        panPos = Math.sin(2 * Math.PI * freqHz * t);
      } else if (shape === "triangle") {
        panPos = 4 * Math.abs(phase - 0.5) - 1;
      } else {
        panPos = phase < 0.5 ? -0.95 : 0.95; // Ping-Pong Rítmico
      }

      const monoMix = (chL[i] + chR[i]) * 0.5;
      const angle = ((panPos + 1) / 2) * (Math.PI / 2); // Ley de paneo potencia constante
      chL[i] = monoMix * Math.cos(angle) * 1.35;
      chR[i] = monoMix * Math.sin(angle) * 1.35;
    }
    showToast("🔄 Auto-Paneo Estéreo aplicado a la selección");
  }

  renderWaveEditorCanvas();
}

async function saveWaveEditorChangesToTrack() {
  const buf = waveEdState.buffer;
  if (!buf) return;

  const list = waveEdState.sourceType === "mic" ? state.micClips : state.importedAudioTracks;
  const item = list.find(x => x.id === waveEdState.itemId);
  if (!item) return;

  const wavBlob = audioBufferToWav(buf, 16);
  if (item.audioEl) item.audioEl.pause();
  if (item.url) URL.revokeObjectURL(item.url);

  item.url = URL.createObjectURL(wavBlob);
  item.arrayBuffer = await wavBlob.arrayBuffer();
  item.audioEl = new Audio(item.url);
  item.audioEl.preload = "auto";
  item.peaks = null;
  item._pannerNode = null;
  item._mediaSourceNode = null;

  if (!item.name.includes("🎛")) item.name = `${item.name} 🎛`;

  if (waveEdState.sourceType === "mic") {
    item.audioEl.onended = () => renderMicClips();
    renderMicClips();
  } else {
    renderImportedAudioList();
  }

  closeWaveEditorModal();
  showToast(`✅ Cambios guardados en "${item.name}"`);
}

// ==========================================================================
// HERRAMIENTAS PRO ADICIONALES: COPIAR/PEGAR ONDA, DUCKING (🦆) Y ACORDES (🎹)
// ==========================================================================
let waveEditorClipboardBuf = null;

function waveEditorCopySelection() {
  const buf = waveEdState.buffer;
  if (!buf) return;
  const { start, end } = getNormalizedWaveSelectionSamples();
  const len = Math.max(1, end - start);
  const clip = audioCtx.createBuffer(2, len, buf.sampleRate);
  for (let c = 0; c < 2; c++) {
    clip.getChannelData(c).set(buf.getChannelData(c).subarray(start, end), 0);
  }
  waveEditorClipboardBuf = clip;
  showToast(`📋 Tramo copiado (${(len / buf.sampleRate).toFixed(2)}s)`);
}

function waveEditorPasteAtEnd() {
  const buf = waveEdState.buffer;
  if (!buf || !waveEditorClipboardBuf) {
    return showToast("⚠ Primero selecciona un tramo y pulsa 📋 Copiar Tramo.");
  }
  waveEdState.undoStack.push(cloneAudioBuffer(buf));
  const newLen = buf.length + waveEditorClipboardBuf.length;
  const combined = audioCtx.createBuffer(2, newLen, buf.sampleRate);

  for (let c = 0; c < 2; c++) {
    const dst = combined.getChannelData(c);
    dst.set(buf.getChannelData(c), 0);
    dst.set(waveEditorClipboardBuf.getChannelData(c), buf.length);
  }

  waveEdState.buffer = combined;
  waveEdState.selStartRatio = buf.length / newLen;
  waveEdState.selEndRatio = 1;
  renderWaveEditorCanvas();
  showToast("📌 Tramo pegado al final de la onda");
}

// SIDECHAIN / DUCKING AUTOMÁTICO (🦆) ENTRE PERCUSIÓN/VOZ Y BORDONES
let isSidechainDuckingOn = false;

function toggleSidechainDucking() {
  isSidechainDuckingOn = !isSidechainDuckingOn;
  const btn = document.getElementById("btn-sidechain-ducking");
  if (btn) {
    btn.classList.toggle("active-loop", isSidechainDuckingOn);
    btn.textContent = isSidechainDuckingOn ? "🦆 Ducking: ON" : "🦆 Ducking: OFF";
  }
  showToast(isSidechainDuckingOn
    ? "🦆 Sidechain Ducking ON: Los bordones ceden espacio automáticamente en cada golpe rítmico"
    : "🦆 Sidechain Ducking OFF");
}

setInterval(() => {
  if (!isSidechainDuckingOn || !state.isPlaying || isMobileLiteMode()) return;
  const isBeatHit = (state.currentStep % 4 === 0);
  state.tracks.forEach(tr => {
    const isDrone = Boolean(tr.droneSourceConfig) || tr.name.includes("Bordón");
    if (isDrone) {
      if (tr._baseDuckVol === undefined) tr._baseDuckVol = tr.volume;
      tr.volume = isBeatHit ? tr._baseDuckVol * 0.45 : tr._baseDuckVol;
    }
  });
}, 60);

// GENERADOR DE ACORDES Y ARMONÍAS ÉTNICAS (🎹)
function openEthnicChordGeneratorPrompt() {
  const prog = prompt(
    `🎹 Generador de Acordes y Armonías (${state.scale})\n` +
    `Elige una progresión para crear una pista de acompañamiento:\n` +
    `1 = Trance Ancestral (I - I - bVII - I)\n` +
    `2 = Viaje Andino (I - bIII - IV - I)\n` +
    `3 = Cadencia Mística (I - IV - V - I)`,
    "1"
  );
  if (!prog) return;

  pushUndoState();
  const scaleObj = SCALES_MAP[state.scale] || SCALES_MAP["Pentatónica Menor"];
  const intervals = Array.from(scaleObj.intervals).sort((a, b) => a - b);
  if (intervals.length < 3) intervals.push(0, 3, 7);

  const track = addNewTrack(8); // Charango por defecto (editable)
  track.name = `🎹 Armonía (${state.scale})`;
  track.volume = 0.62;

  const rootMidi = 48; // C3
  const degMap = prog === "2" ? [0, 1, 2, 0] : prog === "3" ? [0, 2, 3, 0] : [0, 0, intervals.length - 1, 0];

  degMap.forEach((degIdx, barIdx) => {
    const baseNote = rootMidi + (intervals[degIdx % intervals.length] || 0);
    const fifthNote = baseNote + 7;
    const octNote = baseNote + 12;
    const barStart = barIdx * 16;

    for (let s = 0; s < 16; s += 4) {
      track.notes.push({ midi: baseNote, step: barStart + s, len: 3, vel: 0.78 });
      track.notes.push({ midi: fifthNote, step: barStart + s + 1, len: 2, vel: 0.68 });
      track.notes.push({ midi: octNote, step: barStart + s + 2, len: 2, vel: 0.72 });
    }
  });

  updateTotalStepsFromLongestTrack();
  renderTracksTCP();
  renderPianoRoll();
  showToast(`🎹 Pista de Acordes "${track.name}" generada (puedes cambiar su instrumento libremente)`);
}
