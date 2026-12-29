/* =========================================
   HidraPerú - Data, Audio & Interactivity
   ========================================= */

const BRANDS = [
  {
    id: 'cielo',
    rank: 1,
    name: 'Cielo',
    company: 'Grupo AJE',
    share: 36.4,
    barColor: 'from-sky-500 to-crystal-700',
    swatch: '#0284c7',
    badgeBg: 'bg-sky-100 text-sky-800 dark:bg-sky-500/25 dark:text-sky-200',
    category: 'purificada',
    categoryLabel: 'Agua Purificada / De Mesa',
    summary: 'Líder indiscutible por precio competitivo y distribución masiva en todo el país.',
    origin: 'Agua purificada / de mesa tratada mediante ósmosis inversa y ozonización para asegurar pureza constante.',
    benefits: [
      'Hidratación ligera y accesible para el consumo diario.',
      'Disponible en versión Cielo Alcalina (pH más elevado).',
      'Amplia variedad de formatos: personal, deportiva y bidón.',
    ],
    funFact: 'Fue distinguida con el premio internacional "Sabor Superior" (Superior Taste Award) en Bruselas, Bélgica.',
    ph: '~7.0 (Alcalina: ~8.5)',
    phValue: 7.0,
    flavorProfile: 'Neutro y ligero',
    flavorBadge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/30',
    minerals: { sodium: 6, calcium: 4, magnesium: 2 },
    price625: 1.2,
    priceJug20: 15.0,
    ecoScore: 80,
    ecoLabel: 'Envases ligeros con menor gramaje de plástico y campañas de reciclaje.',
    idealFor: 'Consumo diario, oficinas y hogares que buscan el mejor precio.',
  },
  {
    id: 'san-luis',
    rank: 2,
    name: 'San Luis',
    company: 'Coca-Cola Perú',
    share: 27.0,
    barColor: 'from-cyan-400 to-sky-600',
    swatch: '#0ea5e9',
    badgeBg: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-500/25 dark:text-cyan-200',
    category: 'purificada',
    categoryLabel: 'Agua Purificada / De Mesa',
    summary: 'Fuerte crecimiento, especialmente en presentaciones saborizadas y envases eco-amigables.',
    origin: 'Agua purificada / de mesa sometida a rigurosos procesos de ósmosis inversa y ozonización.',
    benefits: [
      'Botellas elaboradas con 100% plástico reciclado (rPET) en formatos seleccionados.',
      'Portafolio innovador con opciones con gas y aguas saborizadas.',
      'Perfil refrescante y bajo en sodio.',
    ],
    funFact: 'Es una de las pioneras en el Perú en masificar botellas eco-amigables de resina 100% reciclada bajo la campaña de sostenibilidad de Coca-Cola.',
    ph: '~6.8 – 7.2',
    phValue: 7.0,
    flavorProfile: 'Neutro y fresco',
    flavorBadge: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-200 dark:border-cyan-400/30',
    minerals: { sodium: 5, calcium: 3, magnesium: 2 },
    price625: 1.8,
    priceJug20: 20.0,
    ecoScore: 95,
    ecoLabel: 'Líder eco-amigable: botellas de plástico 100% reciclado (rPET).',
    idealFor: 'Consumo urbano consciente, opciones con gas y bebidas saborizadas.',
  },
  {
    id: 'san-mateo',
    rank: 3,
    name: 'San Mateo',
    company: 'Grupo Gloria',
    share: 11.9,
    barColor: 'from-blue-600 to-navy-800',
    swatch: '#1d4ed8',
    badgeBg: 'bg-blue-100 text-blue-900 dark:bg-blue-500/25 dark:text-blue-200',
    category: 'mineral',
    categoryLabel: 'Agua Mineral Natural',
    summary: 'Dato clave: fue adquirida por el Grupo Gloria a Backus, intensificando la competencia en el sector.',
    origin: 'Agua mineral natural de manantial extraída a más de 3,000 m s. n. m. en Huarochirí (sierra de Lima), conservando minerales naturales como calcio, magnesio y sodio.',
    benefits: [
      'Aporte de electrolitos y minerales naturales de origen andino.',
      'Ideal para hidratación después de actividad física o esfuerzo.',
      'Envasada preservando su pureza mineral de altura.',
    ],
    funFact: 'En Perú el consumo per cápita ronda los 25 L/año (menor que en México o Brasil), y la compra de San Mateo por Grupo Gloria busca acelerar la competencia en el segmento mineral.',
    ph: '~7.4 – 7.8',
    phValue: 7.6,
    flavorProfile: 'Mineralizado',
    flavorBadge: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/15 dark:text-blue-200 dark:border-blue-400/30',
    minerals: { sodium: 22, calcium: 42, magnesium: 18 },
    price625: 2.0,
    priceJug20: 23.0,
    ecoScore: 78,
    ecoLabel: 'Compromiso de protección de la fuente andina y envases reciclables.',
    idealFor: 'Deporte, recuperación física y quienes buscan minerales naturales.',
  },
  {
    id: 'san-carlos',
    rank: 4,
    name: 'San Carlos',
    company: 'PepsiCo / CBC',
    share: 9.1,
    barColor: 'from-indigo-400 to-sky-600',
    swatch: '#38bdf8',
    badgeBg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/25 dark:text-indigo-200',
    category: 'purificada',
    categoryLabel: 'Agua Purificada / De Mesa',
    summary: 'Fuerte presencia en bodegas, canal tradicional y combos gastronómicos.',
    origin: 'Agua purificada / de mesa tratada mediante filtración avanzada, ósmosis inversa y ozonización.',
    benefits: [
      'Hidratación equilibrada y ligera para acompañar comidas.',
      'Excelente relación calidad-precio en bodegas y restaurantes.',
      'Presentaciones prácticas para el hogar y consumo al paso.',
    ],
    funFact: 'Gracias a la alianza comercial de PepsiCo y CBC, suele integrarse en combos gastronómicos y promociones junto a otras bebidas populares.',
    ph: '~6.8 – 7.2',
    phValue: 7.0,
    flavorProfile: 'Neutro suave',
    flavorBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-200 dark:border-indigo-400/30',
    minerals: { sodium: 7, calcium: 4, magnesium: 2 },
    price625: 1.5,
    priceJug20: 17.5,
    ecoScore: 75,
    ecoLabel: 'Optimización de peso PET y programas de acopio en distribución.',
    idealFor: 'Acompañar comidas, bodegas y combos gastronómicos.',
  },
  {
    id: 'loa',
    rank: 5,
    name: 'Loa',
    company: 'ISM (Industrias San Miguel)',
    share: 7.5,
    barColor: 'from-teal-400 to-cyan-600',
    swatch: '#0d9488',
    badgeBg: 'bg-teal-100 text-teal-800 dark:bg-teal-500/25 dark:text-teal-200',
    category: 'purificada',
    categoryLabel: 'Agua Purificada / De Mesa',
    summary: 'Gran expansión nacional con fuertes inversiones en plantas de producción.',
    origin: 'Agua purificada / de mesa procesada mediante ósmosis inversa y ozonización en modernas plantas de ISM.',
    benefits: [
      'Fórmula de hidratación ligera orientada a un estilo de vida activo.',
      'Opciones con pH alcalino y versiones saborizadas sin azúcar.',
      'Creciente disponibilidad en supermercados y bodegas.',
    ],
    funFact: 'ISM, nacida en Ayacucho, ha realizado millonarias inversiones en capacidad industrial para impulsar a Loa como uno de los competidores que más rápido crece en el Perú.',
    ph: '~7.0 – 8.0+',
    phValue: 7.8,
    flavorProfile: 'Neutro y ligero',
    flavorBadge: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/15 dark:text-teal-200 dark:border-teal-400/30',
    minerals: { sodium: 4, calcium: 3, magnesium: 3 },
    price625: 1.3,
    priceJug20: 16.0,
    ecoScore: 84,
    ecoLabel: 'Modernas plantas con eficiencia hídrica y botellas 100% reciclables.',
    idealFor: 'Quienes buscan agua ligera o con perfil alcalino a buen precio.',
  },
];

const REGIONS = {
  huarochiri: {
    name: 'Huarochirí (Sierra de Lima)',
    badge: 'Manantial de Altura',
    brands: ['San Mateo'],
    altitude: '+3,000 m s. n. m.',
    summary: 'Corazón mineral de los Andes limeños. Aquí nace el manantial natural de Agua San Mateo, donde la filtración a través de rocas andinas aporta calcio, magnesio y sodio de forma natural antes del envasado.',
    highlight: 'Única marca del Top 5 que se envasa como agua mineral natural de manantial de altura.',
  },
  lima: {
    name: 'Lima Metropolitana y Huachipa',
    badge: 'Principal Hub Industrial',
    brands: ['Cielo', 'San Luis', 'San Carlos', 'Loa'],
    altitude: '~150 – 350 m s. n. m.',
    summary: 'Concentra las mayores plantas de embotellado y centros logísticos del país (incluyendo Huachipa y el corredor industrial de Lima Este y Sur). Abastece a cerca del 54% del consumo nacional.',
    highlight: 'El consumo urbano y los bidones de 20L impulsan el mayor volumen del Perú.',
  },
  huaura: {
    name: 'Huaura (Norte Chico)',
    badge: 'Expansión Industrial ISM',
    brands: ['Loa', 'Cielo (abastecimiento regional)'],
    altitude: '~30 – 80 m s. n. m.',
    summary: 'Polo estratégico al norte de Lima donde Industrias San Miguel (ISM) opera moderna infraestructura productiva que impulsa la distribución de Agua Loa hacia la costa central y el norte.',
    highlight: 'Reducción de tiempos logísticos y eficiencia hídrica en líneas de embotellado.',
  },
  trujillo: {
    name: 'Trujillo (La Libertad)',
    badge: 'Eje del Norte',
    brands: ['Cielo', 'San Luis', 'San Carlos', 'Loa'],
    altitude: '~34 m s. n. m.',
    summary: 'Centro clave de producción y distribución para el corredor norte (La Libertad, Lambayeque y Piura), donde el clima cálido eleva el consumo per cápita en temporada de verano.',
    highlight: 'El norte concentra alrededor del 21% de la demanda embotellada del país.',
  },
  arequipa: {
    name: 'Arequipa (Sur del Perú)',
    badge: 'Eje del Sur',
    brands: ['Loa', 'Cielo', 'San Luis', 'San Mateo'],
    altitude: '~2,335 m s. n. m.',
    summary: 'Principal nodo productivo del sur peruano. Abastece a Cusco, Puno, Moquegua y Tacna, una región con arraigada cultura de consumo de aguas minerales y opciones con gas.',
    highlight: 'El sur representa cerca del 16% del mercado nacional de agua embotellada.',
  },
};

const GLOSSARY_ITEMS = [
  {
    q: '¿Qué es realmente la ósmosis inversa y la ozonización?',
    tag: 'Proceso industrial',
    a: 'La <strong>ósmosis inversa</strong> es un sistema de filtración de alta precisión que hace pasar el agua por una membrana semipermeable para retener sales excesivas, metales pesados y partículas microscópicas. Posteriormente, la <strong>ozonización</strong> inyecta gas ozono (O₃) para desinfectar el agua y el envase sin alterar el sabor ni dejar residuos químicos como el cloro.',
  },
  {
    q: 'Diferencia real entre agua mineral, de manantial, purificada y alcalina',
    tag: 'Categorías',
    a: '<strong>Agua mineral natural:</strong> brota de fuentes subterráneas protegidas con una composición constante de minerales (calcio, magnesio, sodio). <strong>Agua de manantial:</strong> proviene de un acuífero natural pero con menor regulación mineral que una mineral. <strong>Agua purificada / de mesa:</strong> suele partir de agua potable sometida a ósmosis inversa y ozonización para lograr sabor neutro. <strong>Agua alcalina:</strong> es agua (usualmente purificada) a la que se eleva el pH por encima de 7.5–8.5.',
  },
  {
    q: '¿Qué significan los "Sólidos Disueltos Totales" (TDS) en la etiqueta?',
    tag: 'Etiquetado',
    a: 'El <strong>TDS</strong> (medido en mg/L o ppm) indica la concentración total de minerales y sales disueltas en el agua. Un TDS muy bajo (&lt;50 mg/L) produce un sabor ligero y neutro típico de aguas purificadas; un TDS moderado o alto (100–300+ mg/L) refleja mayor aporte de minerales naturales y un sabor con más cuerpo, como en el agua mineral.',
  },
  {
    q: 'Mito frecuente: ¿El agua alcalina reemplaza una dieta saludable o "cura" enfermedades?',
    tag: 'Mito vs. Ciencia',
    a: '<strong>No.</strong> Tu organismo regula de forma muy estricta el pH de la sangre a través de los riñones y pulmones, independientemente de la acidez o alcalinidad del agua que bebas. El agua alcalina puede resultar agradable por su sabor suave, pero no tiene evidencia científica sólida para prevenir o curar enfermedades.',
  },
];

const ACTIVITY_LEVELS = {
  baja: { bonus: 0.0, hint: 'Trabajo de oficina o poca actividad física (+0.0 L/día).' },
  moderada: { bonus: 0.5, hint: 'Ejercicio ligero o caminatas 2–4 días/semana (+0.5 L/día).' },
  alta: { bonus: 1.0, hint: 'Entrenamiento intenso, deporte o trabajo físico (+1.0 L/día).' },
};

/* ---------- State ---------- */
let selectedBrandId = BRANDS[0].id;
let activeFilter = 'all';
let activeActivity = 'moderada';
let activeRegion = 'huarochiri';
let barsAnimated = false;
let soundEnabled = false;
let audioCtx = null;

/* =========================================
   Web Audio API Synthesizer (No MP3s!)
   ========================================= */
function ensureAudioContext() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playDropSound() {
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.065);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.075, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  } catch (e) {
    // Gracefully ignore audio errors
  }
}

function playBubbleSound() {
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [0, 0.075, 0.14].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const baseFreq = 320 + i * 115;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.9, now + offset + 0.07);

      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.055, now + offset + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.1);
    });
  } catch (e) {
    // Gracefully ignore audio errors
  }
}

function initAudioControl() {
  const btn = document.getElementById('audio-toggle');
  const iconOn = document.getElementById('audio-icon-on');
  const iconOff = document.getElementById('audio-icon-off');
  if (!btn) return;

  try {
    soundEnabled = localStorage.getItem('hidraperu-sound') === 'on';
  } catch (e) {
    soundEnabled = false;
  }

  const syncUI = () => {
    btn.setAttribute('aria-pressed', String(soundEnabled));
    btn.setAttribute('aria-label', soundEnabled ? 'Silenciar sonidos de agua' : 'Activar sonidos de agua');
    iconOn?.classList.toggle('hidden', !soundEnabled);
    iconOff?.classList.toggle('hidden', soundEnabled);
  };

  syncUI();

  btn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    try {
      localStorage.setItem('hidraperu-sound', soundEnabled ? 'on' : 'off');
    } catch (e) {}
    syncUI();
    if (soundEnabled) {
      playDropSound();
    }
  });
}

/* =========================================
   Theme Toggle (Dark / Light)
   ========================================= */
function initThemeControl() {
  const btn = document.getElementById('theme-toggle');
  const moon = document.getElementById('theme-icon-moon');
  const sun = document.getElementById('theme-icon-sun');
  if (!btn) return;

  const syncUI = () => {
    const isDark = document.documentElement.classList.contains('dark');
    moon?.classList.toggle('hidden', isDark);
    sun?.classList.toggle('hidden', !isDark);
  };

  syncUI();

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('hidraperu-theme', isDark ? 'dark' : 'light');
    } catch (e) {}
    syncUI();
    playDropSound();
  });
}

/* =========================================
   Interactive Hero Bubbles & Mouse Trail
   ========================================= */
function initAmbientBubbles() {
  const hero = document.getElementById('hero');
  const layer = document.getElementById('hero-bubbles');
  if (!hero || !layer) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ambientCount = window.innerWidth < 640 ? 14 : 22;
  const MAX_TRAIL_BUBBLES = 28;
  const REPULSE_RADIUS = 130;

  let heroRect = hero.getBoundingClientRect();
  const pointer = { x: -9999, y: -9999, active: false };
  let lastSpawnTime = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;

  const updateHeroBounds = () => {
    heroRect = hero.getBoundingClientRect();
  };
  window.addEventListener('resize', updateHeroBounds, { passive: true });
  window.addEventListener('scroll', updateHeroBounds, { passive: true });

  // Ambient persistent bubbles with physics
  const bubbles = [];
  for (let i = 0; i < ambientCount; i++) {
    const el = document.createElement('span');
    el.className = 'bubble';
    const size = 12 + Math.random() * 28;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    layer.appendChild(el);

    const baseSpeed = 0.35 + Math.random() * 0.55;
    bubbles.push({
      el,
      size,
      x: Math.random() * Math.max(heroRect.width, 320),
      y: Math.random() * Math.max(heroRect.height, 420),
      vx: 0,
      vy: 0,
      baseSpeed,
      phase: Math.random() * Math.PI * 2,
      wobbleAmp: 0.25 + Math.random() * 0.35,
      opacity: 0.4 + Math.random() * 0.35,
    });
  }

  // Ephemeral cursor micro-bubble trail
  const trailBubbles = [];

  const spawnTrailBubble = (x, y) => {
    if (trailBubbles.length >= MAX_TRAIL_BUBBLES) {
      const oldest = trailBubbles.shift();
      oldest.el.remove();
    }

    const el = document.createElement('span');
    el.className = 'micro-bubble';
    const size = 4 + Math.random() * 9;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    layer.appendChild(el);

    trailBubbles.push({
      el,
      size,
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 1.1,
      vy: -(0.9 + Math.random() * 1.4),
      life: 1.0,
      decay: 0.016 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
    });
  };

  hero.addEventListener(
    'mousemove',
    (e) => {
      updateHeroBounds();
      const x = e.clientX - heroRect.left;
      const y = e.clientY - heroRect.top;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;

      if (prefersReduced) return;

      const now = performance.now();
      const dist = Math.hypot(x - lastPointerX, y - lastPointerY);
      if (now - lastSpawnTime > 38 && dist > 6) {
        spawnTrailBubble(x, y);
        if (dist > 26 && Math.random() > 0.45) {
          spawnTrailBubble(x, y);
        }
        lastSpawnTime = now;
        lastPointerX = x;
        lastPointerY = y;
      }
    },
    { passive: true }
  );

  hero.addEventListener(
    'mouseleave',
    () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    },
    { passive: true }
  );

  // Render static positions once if user prefers reduced motion
  const renderAmbient = (b) => {
    b.el.style.transform = `translate3d(${(b.x - b.size / 2).toFixed(1)}px, ${(b.y - b.size / 2).toFixed(1)}px, 0)`;
    b.el.style.opacity = b.opacity.toFixed(2);
  };

  if (prefersReduced) {
    bubbles.forEach(renderAmbient);
    return;
  }

  let time = 0;
  const tick = () => {
    time += 0.025;
    const width = heroRect.width || window.innerWidth;
    const height = heroRect.height || 640;

    // Update ambient bubbles with organic rise + cursor repulsion
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];

      if (pointer.active) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < REPULSE_RADIUS && dist > 0.5) {
          const force = (1 - dist / REPULSE_RADIUS) * 0.95;
          b.vx += (dx / dist) * force;
          // Push outward and gently accelerate upward (water turbulence)
          b.vy += (dy / dist) * force * 0.7 - force * 0.45;
        }
      }

      // Apply organic wobble, upward buoyancy and viscous water damping
      const wobble = Math.sin(time + b.phase) * b.wobbleAmp;
      b.vx *= 0.93;
      b.vy *= 0.93;
      b.x += b.vx + wobble;
      b.y += b.vy - b.baseSpeed;

      // Wrap smoothly around Hero edges
      if (b.y < -b.size - 10) {
        b.y = height + b.size + Math.random() * 20;
        b.x = Math.random() * width;
        b.vx = 0;
        b.vy = 0;
      }
      if (b.x < -b.size) b.x = width + b.size * 0.5;
      if (b.x > width + b.size) b.x = -b.size * 0.5;

      // Fade smoothly near top/bottom edges
      const edgeFade = Math.min(1, Math.max(0, b.y / 90), Math.max(0, (height - b.y) / 70));
      b.el.style.transform = `translate3d(${(b.x - b.size / 2).toFixed(1)}px, ${(b.y - b.size / 2).toFixed(1)}px, 0)`;
      b.el.style.opacity = (b.opacity * (0.25 + 0.75 * edgeFade)).toFixed(2);
    }

    // Update ephemeral trail micro-bubbles
    for (let i = trailBubbles.length - 1; i >= 0; i--) {
      const tb = trailBubbles[i];
      tb.life -= tb.decay;
      if (tb.life <= 0) {
        tb.el.remove();
        trailBubbles.splice(i, 1);
        continue;
      }

      tb.x += tb.vx + Math.sin(time * 2.2 + tb.phase) * 0.35;
      tb.y += tb.vy;
      tb.vx *= 0.97;
      tb.vy *= 0.985;

      const scale = 0.65 + (1 - tb.life) * 0.55;
      tb.el.style.transform = `translate3d(${(tb.x - tb.size / 2).toFixed(1)}px, ${(tb.y - tb.size / 2).toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
      tb.el.style.opacity = (tb.life * 0.8).toFixed(2);
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

function initRippleEffect() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('.ripple-target');
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const wave = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 0.65;
    wave.className = 'ripple-wave';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${event.clientX - rect.left - size / 2}px`;
    wave.style.top = `${event.clientY - rect.top - size / 2}px`;
    target.appendChild(wave);

    wave.addEventListener('animationend', () => wave.remove());

    if (target.classList.contains('sound-drop')) {
      playDropSound();
    }
  });
}

/* =========================================
   Animated Counters
   ========================================= */
function animateCounter(el, targetOverride = null) {
  const target = targetOverride !== null ? targetOverride : parseFloat(el.dataset.target || '0');
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 900;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = target * eased;
    el.textContent = `${prefix}${val.toFixed(decimals)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
    }
  };

  requestAnimationFrame(step);
}

/* =========================================
   Ranking Section
   ========================================= */
function renderRankingBars() {
  const container = document.getElementById('ranking-bars');
  if (!container) return;

  const maxShare = Math.max(...BRANDS.map((b) => b.share));

  container.innerHTML = BRANDS.map((brand) => {
    const relativeWidth = ((brand.share / maxShare) * 100).toFixed(1);
    const isActive = brand.id === selectedBrandId;

    return `
      <button
        type="button"
        role="listitem"
        data-brand-id="${brand.id}"
        class="ranking-item ripple-target w-full text-left ${isActive ? 'active' : ''}"
        aria-pressed="${isActive}"
      >
        <div class="flex items-center justify-between gap-3 mb-2">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-7 h-7 shrink-0 rounded-lg bg-navy-900 dark:bg-crystal-600 text-white text-xs font-display font-bold flex items-center justify-center">
              ${brand.rank}
            </span>
            <div class="truncate">
              <span class="font-display font-bold text-navy-950 dark:text-white text-sm sm:text-base">${brand.name}</span>
              <span class="text-xs sm:text-sm text-navy-700/80 dark:text-sky-200/75 ml-1.5">(${brand.company})</span>
            </div>
          </div>
          <span class="font-display font-extrabold text-crystal-700 dark:text-crystal-300 text-sm sm:text-base shrink-0">
            ~<span class="counter" data-target="${brand.share}" data-decimals="1" data-suffix="%">${brand.share.toFixed(1)}%</span>
          </span>
        </div>
        <div class="w-full h-3.5 rounded-full bg-crystal-100/90 dark:bg-white/10 overflow-hidden">
          <div
            class="bar-fill h-full rounded-full bg-gradient-to-r ${brand.barColor}"
            data-target-width="${relativeWidth}%"
            style="width: ${barsAnimated ? `${relativeWidth}%` : '0%'};"
          ></div>
        </div>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.ranking-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedBrandId = btn.dataset.brandId;
      playDropSound();
      updateRankingSelection();
    });
  });
}

function updateRankingSelection() {
  document.querySelectorAll('.ranking-item').forEach((item) => {
    const active = item.dataset.brandId === selectedBrandId;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderRankingDetail();
}

function renderRankingDetail() {
  const detail = document.getElementById('ranking-detail');
  if (!detail) return;

  const brand = BRANDS.find((b) => b.id === selectedBrandId) || BRANDS[0];
  const isMineral = brand.category === 'mineral';

  detail.innerHTML = `
    <div class="flex items-start justify-between gap-4 mb-5">
      <div>
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold ${brand.badgeBg} mb-2">
          #${brand.rank} en Perú · ${brand.categoryLabel}
        </span>
        <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-navy-950 dark:text-white">${brand.name}</h3>
        <p class="text-sm font-medium text-navy-700/85 dark:text-sky-200/80 mt-0.5">${brand.company}</p>
      </div>
      <div class="text-right shrink-0">
        <p class="font-display font-extrabold text-3xl text-crystal-700 dark:text-crystal-300 leading-none">~${brand.share.toFixed(1)}%</p>
        <p class="text-[11px] font-semibold uppercase tracking-wider text-navy-700/70 dark:text-sky-200/60 mt-1">Market Share</p>
      </div>
    </div>

    <div class="p-4 rounded-2xl bg-crystal-50/90 dark:bg-white/5 border border-crystal-100 dark:border-white/10 mb-5">
      <p class="text-xs font-bold uppercase tracking-wider text-crystal-700 dark:text-crystal-300 mb-1">Clave del éxito</p>
      <p class="text-sm sm:text-base text-navy-900 dark:text-sky-100 leading-relaxed">${brand.summary}</p>
    </div>

    <div class="grid grid-cols-2 gap-3 text-center">
      <div class="p-3 rounded-xl bg-white/80 dark:bg-white/5 border border-crystal-100 dark:border-white/10">
        <p class="text-[11px] font-semibold uppercase tracking-wider text-navy-700/70 dark:text-sky-200/65">pH Aproximado</p>
        <p class="font-display font-bold text-sm text-navy-950 dark:text-white mt-1">${brand.ph}</p>
      </div>
      <div class="p-3 rounded-xl bg-white/80 dark:bg-white/5 border border-crystal-100 dark:border-white/10">
        <p class="text-[11px] font-semibold uppercase tracking-wider text-navy-700/70 dark:text-sky-200/65">Perfil</p>
        <p class="font-display font-bold text-sm text-navy-950 dark:text-white mt-1">${isMineral ? 'Mineral Natural' : 'Purificada'}</p>
      </div>
    </div>
  `;
}

function renderStackedBar() {
  const bar = document.getElementById('stacked-share');
  const legend = document.getElementById('stacked-legend');
  if (!bar || !legend) return;

  bar.innerHTML =
    BRANDS.map(
      (b) => `<div style="width: ${b.share}%; background-color: ${b.swatch};" class="h-full first:rounded-l-full" title="${b.name}: ~${b.share}%"></div>`
    ).join('') + `<div style="width: 8.1%; background-color: #cbd5e1;" class="h-full rounded-r-full" title="Otras marcas: ~8.1%"></div>`;

  legend.innerHTML =
    BRANDS.map(
      (b) => `
      <span class="inline-flex items-center gap-1.5">
        <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${b.swatch};"></span>
        <span>${b.name} <strong>${b.share.toFixed(1)}%</strong></span>
      </span>`
    ).join('') +
    `
    <span class="inline-flex items-center gap-1.5">
      <span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
      <span>Otros <strong>8.1%</strong></span>
    </span>`;
}

/* =========================================
   Brand Cards & Filters
   ========================================= */
function renderBrandCards(filter = 'all') {
  const grid = document.getElementById('brands-grid');
  const status = document.getElementById('filter-status');
  if (!grid || !status) return;

  const filtered = filter === 'all' ? BRANDS : BRANDS.filter((b) => b.category === filter);
  status.textContent = `Mostrando ${filtered.length} de ${BRANDS.length} marcas`;

  grid.innerHTML = filtered
    .map((brand, idx) => {
      const isMineral = brand.category === 'mineral';
      const typeAccent = isMineral
        ? 'bg-blue-600 text-white'
        : 'bg-crystal-100 text-crystal-800 dark:bg-crystal-500/20 dark:text-crystal-200';

      const benefitsList = brand.benefits
        .map(
          (item) => `
        <li class="flex items-start gap-2 text-sm text-navy-800/90 dark:text-sky-100/85">
          <svg class="w-4 h-4 text-crystal-600 dark:text-crystal-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span>${item}</span>
        </li>`
        )
        .join('');

      return `
      <article class="brand-card brand-card-enter glass-card rounded-3xl p-6 flex flex-col justify-between border border-white/90 dark:border-white/10" style="animation-delay: ${idx * 60}ms">
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${typeAccent}">
              ${brand.categoryLabel}
            </span>
            <span class="text-xs font-display font-bold text-navy-700 dark:text-sky-200">#${brand.rank} · ~${brand.share.toFixed(1)}%</span>
          </div>

          <h3 class="font-display font-extrabold text-2xl text-navy-950 dark:text-white">${brand.name}</h3>
          <p class="text-xs font-semibold text-crystal-700 dark:text-crystal-300 mb-4">${brand.company}</p>

          <div class="mb-4 p-3.5 rounded-2xl bg-crystal-50/85 dark:bg-white/5 border border-crystal-100 dark:border-white/10">
            <p class="text-[11px] font-bold uppercase tracking-wider text-navy-700 dark:text-crystal-300 mb-1">Tipo de agua y origen</p>
            <p class="text-sm text-navy-900 dark:text-sky-100 leading-relaxed">${brand.origin}</p>
          </div>

          <div class="mb-4">
            <p class="text-[11px] font-bold uppercase tracking-wider text-navy-700 dark:text-crystal-300 mb-2">Beneficios principales</p>
            <ul class="space-y-2">${benefitsList}</ul>
          </div>
        </div>

        <div class="pt-4 mt-2 border-t border-crystal-200/70 dark:border-white/10">
          <div class="flex items-start gap-2.5">
            <span class="w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
              </svg>
            </span>
            <p class="text-xs sm:text-[13px] text-navy-800/85 dark:text-sky-100/80 leading-relaxed">
              <strong class="text-navy-950 dark:text-white">Dato interesante:</strong> ${brand.funFact}
            </p>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      playDropSound();
      renderBrandCards(activeFilter);
    });
  });
}

/* =========================================
   Versus Comparator
   ========================================= */
function initVersus() {
  const selA = document.getElementById('versus-brand-a');
  const selB = document.getElementById('versus-brand-b');
  const swap = document.getElementById('versus-swap');
  if (!selA || !selB) return;

  const opts = BRANDS.map((b) => `<option value="${b.id}">${b.name} (${b.company})</option>`).join('');
  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.value = 'san-mateo';
  selB.value = 'cielo';

  const onChange = () => {
    playBubbleSound();
    renderVersusComparison(selA.value, selB.value);
  };

  selA.addEventListener('change', onChange);
  selB.addEventListener('change', onChange);
  swap?.addEventListener('click', () => {
    const tmp = selA.value;
    selA.value = selB.value;
    selB.value = tmp;
    onChange();
  });

  renderVersusComparison(selA.value, selB.value);
}

function renderVersusComparison(idA, idB) {
  const out = document.getElementById('versus-output');
  if (!out) return;

  const a = BRANDS.find((b) => b.id === idA) || BRANDS[2];
  const b = BRANDS.find((x) => x.id === idB) || BRANDS[0];

  const mineralMax = 45;
  const barRow = (label, valA, valB, unit) => `
    <div class="grid grid-cols-11 gap-2 sm:gap-4 items-center text-xs sm:text-sm">
      <div class="col-span-4">
        <div class="flex justify-between font-semibold mb-1 text-navy-900 dark:text-white">
          <span>${a.name}</span><span>${valA} ${unit}</span>
        </div>
        <div class="h-2.5 rounded-full bg-crystal-100 dark:bg-white/10 overflow-hidden flex justify-end">
          <div class="h-full rounded-full transition-all duration-500" style="width:${Math.min(100, (valA / mineralMax) * 100)}%; background:${a.swatch};"></div>
        </div>
      </div>
      <div class="col-span-3 text-center font-display font-bold text-navy-700 dark:text-crystal-300 text-[11px] sm:text-xs uppercase tracking-wider">
        ${label}
      </div>
      <div class="col-span-4">
        <div class="flex justify-between font-semibold mb-1 text-navy-900 dark:text-white">
          <span>${valB} ${unit}</span><span>${b.name}</span>
        </div>
        <div class="h-2.5 rounded-full bg-crystal-100 dark:bg-white/10 overflow-hidden">
          <div class="h-full rounded-full transition-all duration-500" style="width:${Math.min(100, (valB / mineralMax) * 100)}%; background:${b.swatch};"></div>
        </div>
      </div>
    </div>`;

  out.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-5 rounded-2xl bg-white/80 dark:bg-white/5 border border-crystal-200/80 dark:border-white/10">
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-bold ${a.badgeBg}">${a.categoryLabel}</span>
          <span class="font-display font-extrabold text-crystal-700 dark:text-crystal-300 text-lg">S/ ${a.price625.toFixed(2)}</span>
        </div>
        <h3 class="font-display font-extrabold text-2xl text-navy-950 dark:text-white">${a.name}</h3>
        <p class="text-xs text-navy-700/80 dark:text-sky-200/75 mb-3">${a.company} · Precio aprox. 625 ml</p>
        <div class="space-y-2 text-sm">
          <p><strong class="text-navy-950 dark:text-white">pH:</strong> ${a.ph}</p>
          <p><strong class="text-navy-950 dark:text-white">Eco-compromiso (${a.ecoScore}/100):</strong> ${a.ecoLabel}</p>
          <div class="mt-3 p-3 rounded-xl bg-crystal-50 dark:bg-sky-500/10 border border-crystal-200/70 dark:border-sky-400/20">
            <span class="text-[11px] font-bold uppercase tracking-wider text-crystal-700 dark:text-crystal-300">Ideal para</span>
            <p class="text-sm font-medium text-navy-900 dark:text-sky-100 mt-0.5">${a.idealFor}</p>
          </div>
        </div>
      </div>

      <div class="p-5 rounded-2xl bg-white/80 dark:bg-white/5 border border-crystal-200/80 dark:border-white/10">
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-bold ${b.badgeBg}">${b.categoryLabel}</span>
          <span class="font-display font-extrabold text-crystal-700 dark:text-crystal-300 text-lg">S/ ${b.price625.toFixed(2)}</span>
        </div>
        <h3 class="font-display font-extrabold text-2xl text-navy-950 dark:text-white">${b.name}</h3>
        <p class="text-xs text-navy-700/80 dark:text-sky-200/75 mb-3">${b.company} · Precio aprox. 625 ml</p>
        <div class="space-y-2 text-sm">
          <p><strong class="text-navy-950 dark:text-white">pH:</strong> ${b.ph}</p>
          <p><strong class="text-navy-950 dark:text-white">Eco-compromiso (${b.ecoScore}/100):</strong> ${b.ecoLabel}</p>
          <div class="mt-3 p-3 rounded-xl bg-crystal-50 dark:bg-sky-500/10 border border-crystal-200/70 dark:border-sky-400/20">
            <span class="text-[11px] font-bold uppercase tracking-wider text-crystal-700 dark:text-crystal-300">Ideal para</span>
            <p class="text-sm font-medium text-navy-900 dark:text-sky-100 mt-0.5">${b.idealFor}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="p-5 rounded-2xl bg-crystal-50/80 dark:bg-white/5 border border-crystal-100 dark:border-white/10 space-y-4">
      <p class="text-xs font-bold uppercase tracking-wider text-center text-navy-700 dark:text-crystal-300">
        Contenido mineral aproximado (mg/L referencial)
      </p>
      ${barRow('Calcio', a.minerals.calcium, b.minerals.calcium, 'mg/L')}
      ${barRow('Sodio', a.minerals.sodium, b.minerals.sodium, 'mg/L')}
      ${barRow('Magnesio', a.minerals.magnesium, b.minerals.magnesium, 'mg/L')}
    </div>`;
}

/* =========================================
   Hydration & Monthly Cost Calculator
   ========================================= */
function initCalculator() {
  const form = document.getElementById('hydration-form');
  const weightInput = document.getElementById('calc-weight');
  const weightLabel = document.getElementById('calc-weight-label');
  const brandSelect = document.getElementById('calc-brand');
  const activityButtons = document.querySelectorAll('.activity-btn');
  const activityHint = document.getElementById('activity-hint');
  if (!form || !weightInput || !brandSelect) return;

  brandSelect.innerHTML = BRANDS.map(
    (b) => `<option value="${b.id}">${b.name} — S/ ${b.price625.toFixed(2)} aprox. (625 ml)</option>`
  ).join('');
  brandSelect.value = 'cielo';

  const calculate = (withSound = false) => {
    const weight = parseFloat(weightInput.value) || 70;
    const brand = BRANDS.find((b) => b.id === brandSelect.value) || BRANDS[0];
    const act = ACTIVITY_LEVELS[activeActivity] || ACTIVITY_LEVELS.moderada;

    weightLabel.textContent = `${weight} kg`;
    activityHint.textContent = act.hint;

    const litersDay = weight * 0.033 + act.bonus;
    const litersMonth = litersDay * 30;
    const bottles = Math.ceil(litersMonth / 0.625);
    const jugs7 = Math.ceil(litersMonth / 7);
    const jugs20 = Math.ceil(litersMonth / 20);
    const costBottles = bottles * brand.price625;
    const costJugs20 = jugs20 * brand.priceJug20;
    const savings = Math.max(0, costBottles - costJugs20);

    document.getElementById('calc-brand-badge').textContent = `${brand.name} · ${brand.company}`;
    document.getElementById('res-liters-day').textContent = `${litersDay.toFixed(1)} L`;
    document.getElementById('res-liters-month').textContent = `≈ ${Math.round(litersMonth)} litros al mes (30 días)`;
    document.getElementById('res-cost-bottles').textContent = `S/ ${Math.round(costBottles)}`;
    document.getElementById('res-savings-tip').textContent = `Con ${jugs20} bidones de 20L (~S/ ${Math.round(costJugs20)}) ahorrarías aprox. S/ ${Math.round(savings)}/mes.`;
    document.getElementById('res-bottles').textContent = String(bottles);
    document.getElementById('res-jugs-7').textContent = String(jugs7);
    document.getElementById('res-jugs-20').textContent = String(jugs20);

    if (withSound) playBubbleSound();
  };

  weightInput.addEventListener('input', () => calculate(false));
  brandSelect.addEventListener('change', () => calculate(true));

  activityButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeActivity = btn.dataset.activity;
      activityButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      calculate(true);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate(true);
  });

  calculate(false);
}

/* =========================================
   Interactive Peru Origin Map
   ========================================= */
function initPeruMap() {
  const pillsContainer = document.getElementById('region-pills');
  const pins = document.querySelectorAll('.map-pin');
  if (!pillsContainer) return;

  pillsContainer.innerHTML = Object.entries(REGIONS)
    .map(
      ([key, r]) => `
      <button type="button" data-region="${key}" class="region-pill ripple-target px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${key === activeRegion ? 'active' : ''}">
        ${r.name.split(' (')[0]}
      </button>`
    )
    .join('');

  const selectRegion = (key) => {
    if (!REGIONS[key]) return;
    activeRegion = key;
    pins.forEach((p) => p.classList.toggle('active', p.dataset.region === key));
    pillsContainer.querySelectorAll('.region-pill').forEach((b) => b.classList.toggle('active', b.dataset.region === key));
    renderRegionDetail(key);
    playDropSound();
  };

  pins.forEach((pin) => {
    pin.addEventListener('click', () => selectRegion(pin.dataset.region));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectRegion(pin.dataset.region);
      }
    });
  });

  pillsContainer.querySelectorAll('.region-pill').forEach((pill) => {
    pill.addEventListener('click', () => selectRegion(pill.dataset.region));
  });

  renderRegionDetail(activeRegion);
}

function renderRegionDetail(key) {
  const detail = document.getElementById('region-detail');
  const r = REGIONS[key];
  if (!detail || !r) return;

  detail.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <span class="px-3 py-1 rounded-full text-xs font-bold bg-crystal-100 dark:bg-crystal-500/20 text-crystal-800 dark:text-crystal-300">
        ${r.badge}
      </span>
      <span class="text-xs font-semibold text-navy-700/80 dark:text-sky-200/75">Altitud: ${r.altitude}</span>
    </div>
    <h3 class="font-display font-extrabold text-2xl text-navy-950 dark:text-white mb-2">${r.name}</h3>
    <p class="text-sm sm:text-base text-navy-800/90 dark:text-sky-100/85 leading-relaxed mb-4">${r.summary}</p>
    <div class="flex flex-wrap gap-2 mb-4">
      ${r.brands
        .map((brand) => `<span class="px-3 py-1 rounded-xl text-xs font-bold bg-navy-900 dark:bg-crystal-600 text-white">${brand}</span>`)
        .join('')}
    </div>
    <div class="p-3.5 rounded-2xl bg-crystal-50/90 dark:bg-white/5 border border-crystal-100 dark:border-white/10 text-xs sm:text-sm text-navy-800 dark:text-sky-100">
      <strong class="text-crystal-700 dark:text-crystal-300">Dato regional:</strong> ${r.highlight}
    </div>`;
}

/* =========================================
   Comparison Table
   ========================================= */
function renderComparisonTable() {
  const tbody = document.getElementById('comparison-tbody');
  if (!tbody) return;

  tbody.innerHTML = BRANDS.map((brand) => {
    const isMineral = brand.category === 'mineral';
    return `
      <tr class="hover:bg-crystal-50/90 dark:hover:bg-white/5 transition-colors">
        <td class="py-4 px-6 font-display font-bold text-navy-950 dark:text-white">
          <div class="flex items-center gap-2.5">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${brand.swatch};"></span>
            ${brand.name}
          </div>
        </td>
        <td class="py-4 px-6 text-navy-800 dark:text-sky-100/85">${brand.company}</td>
        <td class="py-4 px-6">
          <span class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${isMineral ? 'bg-blue-100 text-blue-900 dark:bg-blue-500/25 dark:text-blue-200' : 'bg-crystal-100 text-crystal-800 dark:bg-crystal-500/20 dark:text-crystal-200'}">
            ${brand.categoryLabel}
          </span>
        </td>
        <td class="py-4 px-6 font-semibold text-navy-900 dark:text-white">${brand.ph}</td>
        <td class="py-4 px-6">
          <span class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold border ${brand.flavorBadge}">
            ${brand.flavorProfile}
          </span>
        </td>
      </tr>`;
  }).join('');
}

/* =========================================
   Glossary Accordion
   ========================================= */
function initGlossary() {
  const container = document.getElementById('glossary-accordion');
  if (!container) return;

  container.innerHTML = GLOSSARY_ITEMS.map(
    (item, idx) => `
    <div class="accordion-item glass-card rounded-2xl overflow-hidden border border-white/80 dark:border-white/10 ${idx === 0 ? 'open' : ''}">
      <button type="button" class="accordion-trigger ripple-target w-full px-6 py-5 flex items-center justify-between gap-4 text-left" aria-expanded="${idx === 0}">
        <div>
          <span class="inline-block text-[10px] font-bold uppercase tracking-wider text-crystal-700 dark:text-crystal-300 mb-1">${item.tag}</span>
          <h3 class="font-display font-bold text-base sm:text-lg text-navy-950 dark:text-white">${item.q}</h3>
        </div>
        <svg class="accordion-chevron w-5 h-5 shrink-0 text-crystal-600 dark:text-crystal-300" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div class="accordion-body">
        <div class="accordion-inner">
          <p class="px-6 pb-5 text-sm sm:text-base text-navy-800/90 dark:text-sky-100/85 leading-relaxed">${item.a}</p>
        </div>
      </div>
    </div>`
  ).join('');

  container.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      playDropSound();
    });
  });
}

/* =========================================
   Scroll Progress, Reveal & Counters
   ========================================= */
function initScrollEffects() {
  const progressBar = document.getElementById('reading-progress');
  const nav = document.querySelector('.glass-nav');

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (nav) nav.classList.toggle('scrolled', scrollTop > 30);
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        entry.target.querySelectorAll('.bar-fill').forEach((fill, idx) => {
          setTimeout(() => {
            fill.style.width = fill.dataset.targetWidth || '0%';
          }, idx * 80);
        });

        entry.target.querySelectorAll('.counter').forEach((c) => {
          if (!c.dataset.animated) {
            c.dataset.animated = '1';
            animateCounter(c);
          }
        });

        if (entry.target.closest('#ranking')) {
          barsAnimated = true;
        }
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Animate hero KPI counters immediately on view
  const heroCounters = document.querySelectorAll('#hero .counter');
  const heroObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        heroCounters.forEach((c) => {
          if (!c.dataset.animated) {
            c.dataset.animated = '1';
            animateCounter(c);
          }
        });
        heroObserver.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  const hero = document.getElementById('hero');
  if (hero) heroObserver.observe(hero);
}

/* =========================================
   Mobile Menu
   ========================================= */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !isHidden);
    mobileMenu.classList.toggle('flex', isHidden);
    menuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================
   Bootstrapping
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  initAudioControl();
  initThemeControl();
  initAmbientBubbles();
  initRippleEffect();
  renderRankingBars();
  renderRankingDetail();
  renderStackedBar();
  renderBrandCards('all');
  initFilters();
  initVersus();
  initCalculator();
  initPeruMap();
  renderComparisonTable();
  initGlossary();
  initScrollEffects();
  initMobileMenu();
});
