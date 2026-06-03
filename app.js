function createSpread({ tag, sheet, title, subtitle, left, right }) {
  return String.raw`
    <div class="spread-content">
      <div class="spread-intro">
        <div>
          <div class="spread-topline">
            <span class="paper-badge">${tag}</span>
            <span class="spread-stamp">${sheet}</span>
          </div>
          <h3>${title}</h3>
          <p>${subtitle}</p>
        </div>
      </div>

      <div class="spread-layout">
        <section class="spread-page">
          <div class="page-inner">
            ${left}
          </div>
        </section>
        <div class="spread-gutter" aria-hidden="true"></div>
        <section class="spread-page">
          <div class="page-inner">
            ${right}
          </div>
        </section>
      </div>
    </div>
  `;
}

function createFigureCard({ title, caption, art }) {
  return String.raw`
    <figure class="figure-card figure-card-graphic">
      <h4>${title}</h4>
      <div class="diagram-frame">
        ${art}
      </div>
      <p class="caption">${caption}</p>
    </figure>
  `;
}

function createSourcePreview({ page, title, formula, accent }) {
  return String.raw`
    <div class="source-preview-shell">
      <svg class="source-preview-svg" viewBox="0 0 280 180" role="img" aria-label="${title}">
        <defs>
          <linearGradient id="sourceGrad${page}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--accent)"/>
            <stop offset="100%" stop-color="var(--accent-alt)"/>
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="260" height="160" rx="24" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
        <rect x="28" y="26" width="72" height="30" rx="15" fill="url(#sourceGrad${page})"/>
        <text x="64" y="46" text-anchor="middle" fill="#0f1116" font-size="14" font-weight="700">PDF ${page}</text>
        <text x="28" y="84" fill="var(--ink)" font-size="16" font-weight="700">${accent}</text>
        <text x="28" y="112" fill="var(--ink-soft)" font-size="14">${formula}</text>
        <path d="M28 132 C64 116, 96 148, 132 132 S196 116, 240 138" fill="none" stroke="var(--accent-gold)" stroke-width="5" stroke-linecap="round"/>
      </svg>
    </div>
  `;
}

function diagramSvg(content, viewBox = "0 0 640 360") {
  return `<svg class="figure-svg" viewBox="${viewBox}" role="img" aria-hidden="true">${content}</svg>`;
}

const notebookArt = {
  overview: diagramSvg(`
    <defs>
      <linearGradient id="ovGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--accent)"/>
        <stop offset="100%" stop-color="var(--accent-alt)"/>
      </linearGradient>
    </defs>
    <rect x="18" y="24" width="604" height="312" rx="34" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
    <line x1="92" y1="180" x2="548" y2="180" stroke="rgba(255,255,255,0.18)" stroke-width="8" stroke-linecap="round"/>
    <path d="M92 180 C148 140, 192 220, 252 180 S360 140, 422 180 S500 218, 548 180" fill="none" stroke="url(#ovGrad)" stroke-width="10" stroke-linecap="round"/>
    <circle cx="92" cy="180" r="14" fill="var(--accent-gold)"/>
    <circle cx="548" cy="180" r="14" fill="var(--accent-gold)"/>
    <path d="M78 130 L78 230" stroke="var(--ink-soft)" stroke-width="6" stroke-linecap="round"/>
    <path d="M562 130 L562 230" stroke="var(--ink-soft)" stroke-width="6" stroke-linecap="round"/>
    <path d="M120 92 L182 92" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
    <path d="M520 92 L458 92" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
    <polygon points="182,92 164,82 164,102" fill="var(--accent)"/>
    <polygon points="458,92 476,82 476,102" fill="var(--accent)"/>
    <text x="136" y="78" fill="var(--ink)" font-size="20" font-weight="700">F</text>
    <text x="494" y="78" fill="var(--ink)" font-size="20" font-weight="700">F</text>
    <text x="214" y="286" fill="var(--ink-soft)" font-size="18">pulso</text>
    <text x="358" y="286" fill="var(--ink-soft)" font-size="18">modos</text>
    <text x="450" y="286" fill="var(--ink-soft)" font-size="18">Fourier</text>
    <rect x="250" y="54" width="142" height="40" rx="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.14)"/>
    <text x="321" y="79" text-anchor="middle" fill="var(--ink)" font-size="17" font-weight="700">cuerda tensa</text>
  `),
  velocity: diagramSvg(`
    <defs>
      <linearGradient id="velGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--accent)"/>
        <stop offset="100%" stop-color="var(--accent-gold)"/>
      </linearGradient>
    </defs>
    <rect x="24" y="24" width="592" height="312" rx="30" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <rect x="48" y="82" width="170" height="196" rx="28" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="234" y="82" width="170" height="196" rx="28" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="420" y="82" width="172" height="196" rx="28" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <path d="M88 160 L182 160" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/>
    <polygon points="182,160 160,148 160,172" fill="var(--accent)"/>
    <path d="M178 196 L84 196" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/>
    <polygon points="84,196 106,184 106,208" fill="var(--accent)"/>
    <text x="132" y="142" text-anchor="middle" fill="var(--ink)" font-size="22" font-weight="700">F</text>
    <text x="132" y="228" text-anchor="middle" fill="var(--ink-soft)" font-size="18">tension</text>
    <path d="M266 178 C298 130, 338 226, 372 178" fill="none" stroke="url(#velGrad)" stroke-width="10" stroke-linecap="round"/>
    <text x="318" y="136" text-anchor="middle" fill="var(--ink)" font-size="18" font-weight="700">v</text>
    <rect x="450" y="126" width="110" height="18" rx="9" fill="rgba(255,255,255,0.08)"/>
    <rect x="450" y="158" width="110" height="18" rx="9" fill="rgba(255,255,255,0.08)"/>
    <rect x="450" y="190" width="110" height="18" rx="9" fill="rgba(255,255,255,0.08)"/>
    <rect x="450" y="222" width="110" height="18" rx="9" fill="rgba(255,255,255,0.08)"/>
    <text x="505" y="112" text-anchor="middle" fill="var(--ink)" font-size="20" font-weight="700">mu</text>
    <text x="132" y="108" text-anchor="middle" fill="var(--ink-soft)" font-size="16">mas tension</text>
    <text x="318" y="108" text-anchor="middle" fill="var(--ink-soft)" font-size="16">onda mas rapida</text>
    <text x="505" y="260" text-anchor="middle" fill="var(--ink-soft)" font-size="16">mas masa por metro</text>
  `),
  waveEquation: diagramSvg(`
    <rect x="22" y="22" width="596" height="316" rx="32" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <line x1="68" y1="116" x2="572" y2="116" stroke="rgba(255,255,255,0.16)" stroke-width="4" stroke-linecap="round"/>
    <line x1="68" y1="180" x2="572" y2="180" stroke="rgba(255,255,255,0.16)" stroke-width="4" stroke-linecap="round"/>
    <line x1="68" y1="244" x2="572" y2="244" stroke="rgba(255,255,255,0.16)" stroke-width="4" stroke-linecap="round"/>
    <path d="M80 116 C108 116, 120 72, 154 116 S212 160, 244 116" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/>
    <path d="M208 180 C236 180, 248 136, 282 180 S340 224, 372 180" fill="none" stroke="var(--accent-alt)" stroke-width="8" stroke-linecap="round"/>
    <path d="M336 244 C364 244, 376 200, 410 244 S468 288, 500 244" fill="none" stroke="var(--accent-gold)" stroke-width="8" stroke-linecap="round"/>
    <path d="M110 74 L156 74" stroke="var(--ink-soft)" stroke-width="4" stroke-linecap="round"/>
    <polygon points="156,74 144,66 144,82" fill="var(--ink-soft)"/>
    <path d="M238 138 L284 138" stroke="var(--ink-soft)" stroke-width="4" stroke-linecap="round"/>
    <polygon points="284,138 272,130 272,146" fill="var(--ink-soft)"/>
    <path d="M366 202 L412 202" stroke="var(--ink-soft)" stroke-width="4" stroke-linecap="round"/>
    <polygon points="412,202 400,194 400,210" fill="var(--ink-soft)"/>
    <text x="82" y="90" fill="var(--ink)" font-size="18" font-weight="700">t = 0</text>
    <text x="210" y="154" fill="var(--ink)" font-size="18" font-weight="700">t = T/4</text>
    <text x="338" y="218" fill="var(--ink)" font-size="18" font-weight="700">t = T/2</text>
    <text x="472" y="92" fill="var(--ink-soft)" font-size="16">perfil que viaja</text>
  `),
  standing: diagramSvg(`
    <defs>
      <linearGradient id="stGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--accent)"/>
        <stop offset="100%" stop-color="var(--accent-alt)"/>
      </linearGradient>
    </defs>
    <rect x="24" y="22" width="592" height="316" rx="30" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <line x1="74" y1="104" x2="566" y2="104" stroke="rgba(255,255,255,0.14)" stroke-width="4" stroke-linecap="round"/>
    <line x1="74" y1="180" x2="566" y2="180" stroke="rgba(255,255,255,0.14)" stroke-width="4" stroke-linecap="round"/>
    <line x1="74" y1="256" x2="566" y2="256" stroke="rgba(255,255,255,0.14)" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 104 C126 74, 166 134, 206 104 S286 74, 326 104 S406 134, 446 104 S526 74, 566 104" fill="none" stroke="var(--accent)" stroke-width="7" opacity="0.85"/>
    <path d="M86 180 C126 210, 166 150, 206 180 S286 210, 326 180 S406 150, 446 180 S526 210, 566 180" fill="none" stroke="var(--accent-alt)" stroke-width="7" opacity="0.85"/>
    <path d="M86 256 C126 214, 166 298, 206 256 S286 214, 326 256 S406 298, 446 256 S526 214, 566 256" fill="none" stroke="url(#stGrad)" stroke-width="10" stroke-linecap="round"/>
    <circle cx="86" cy="256" r="7" fill="var(--accent-gold)"/>
    <circle cx="246" cy="256" r="7" fill="var(--accent-gold)"/>
    <circle cx="406" cy="256" r="7" fill="var(--accent-gold)"/>
    <circle cx="566" cy="256" r="7" fill="var(--accent-gold)"/>
    <text x="100" y="84" fill="var(--ink-soft)" font-size="16">incidente</text>
    <text x="100" y="160" fill="var(--ink-soft)" font-size="16">reflejada</text>
    <text x="100" y="236" fill="var(--ink-soft)" font-size="16">estacionaria</text>
  `),
  nodes: diagramSvg(`
    <rect x="22" y="22" width="596" height="316" rx="32" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <line x1="66" y1="180" x2="574" y2="180" stroke="rgba(255,255,255,0.14)" stroke-width="4"/>
    <path d="M66 180 C110 104, 154 104, 198 180 S286 256, 330 180 S418 104, 462 180 S530 256, 574 180" fill="none" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"/>
    <circle cx="66" cy="180" r="8" fill="var(--accent-gold)"/>
    <circle cx="198" cy="180" r="8" fill="var(--accent-gold)"/>
    <circle cx="330" cy="180" r="8" fill="var(--accent-gold)"/>
    <circle cx="462" cy="180" r="8" fill="var(--accent-gold)"/>
    <circle cx="574" cy="180" r="8" fill="var(--accent-gold)"/>
    <path d="M132 180 L132 108" stroke="rgba(255,255,255,0.18)" stroke-width="3" stroke-dasharray="6 8"/>
    <path d="M264 180 L264 252" stroke="rgba(255,255,255,0.18)" stroke-width="3" stroke-dasharray="6 8"/>
    <path d="M396 180 L396 108" stroke="rgba(255,255,255,0.18)" stroke-width="3" stroke-dasharray="6 8"/>
    <path d="M528 180 L528 252" stroke="rgba(255,255,255,0.18)" stroke-width="3" stroke-dasharray="6 8"/>
    <text x="56" y="210" fill="var(--ink-soft)" font-size="17">nodo</text>
    <text x="112" y="100" fill="var(--ink-soft)" font-size="17">vientre</text>
    <text x="246" y="276" fill="var(--ink-soft)" font-size="17">vientre</text>
    <text x="374" y="100" fill="var(--ink-soft)" font-size="17">vientre</text>
    <text x="506" y="276" fill="var(--ink-soft)" font-size="17">vientre</text>
  `),
  harmonics: diagramSvg(`
    <rect x="22" y="22" width="596" height="316" rx="32" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <line x1="82" y1="92" x2="556" y2="92" stroke="rgba(255,255,255,0.16)" stroke-width="4"/>
    <line x1="82" y1="182" x2="556" y2="182" stroke="rgba(255,255,255,0.16)" stroke-width="4"/>
    <line x1="82" y1="272" x2="556" y2="272" stroke="rgba(255,255,255,0.16)" stroke-width="4"/>
    <path d="M82 92 C200 12, 438 172, 556 92" fill="none" stroke="var(--accent)" stroke-width="8"/>
    <path d="M82 182 C140 112, 198 252, 256 182 S372 112, 430 182 S498 252, 556 182" fill="none" stroke="var(--accent-alt)" stroke-width="8"/>
    <path d="M82 272 C120 226, 158 318, 196 272 S272 226, 310 272 S386 318, 424 272 S500 226, 556 272" fill="none" stroke="var(--accent-gold)" stroke-width="8"/>
    <text x="38" y="98" fill="var(--ink)" font-size="18" font-weight="700">n=1</text>
    <text x="38" y="188" fill="var(--ink)" font-size="18" font-weight="700">n=2</text>
    <text x="38" y="278" fill="var(--ink)" font-size="18" font-weight="700">n=3</text>
    <text x="468" y="54" fill="var(--ink-soft)" font-size="17">fundamental</text>
    <text x="468" y="144" fill="var(--ink-soft)" font-size="17">segundo armonico</text>
    <text x="468" y="234" fill="var(--ink-soft)" font-size="17">tercer armonico</text>
  `),
  energy: diagramSvg(`
    <rect x="20" y="22" width="600" height="316" rx="30" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <path d="M70 124 C118 84, 156 164, 204 124 S290 84, 338 124 S424 164, 472 124 S542 84, 570 124" fill="none" stroke="var(--accent)" stroke-width="9"/>
    <rect x="82" y="212" width="120" height="92" rx="20" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="260" y="212" width="120" height="92" rx="20" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="438" y="212" width="120" height="92" rx="20" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="106" y="242" width="72" height="34" rx="12" fill="var(--accent)"/>
    <rect x="284" y="228" width="72" height="48" rx="12" fill="var(--accent-alt)"/>
    <rect x="462" y="218" width="72" height="58" rx="12" fill="var(--accent-gold)"/>
    <text x="142" y="230" text-anchor="middle" fill="var(--ink-soft)" font-size="16">dK/dx</text>
    <text x="320" y="216" text-anchor="middle" fill="var(--ink-soft)" font-size="16">dU/dx</text>
    <text x="498" y="206" text-anchor="middle" fill="var(--ink-soft)" font-size="16">P media</text>
    <path d="M150 154 L210 154" stroke="var(--ink-soft)" stroke-width="4" stroke-linecap="round"/>
    <polygon points="210,154 196,144 196,164" fill="var(--ink-soft)"/>
    <text x="158" y="142" fill="var(--ink)" font-size="18" font-weight="700">flujo de energia</text>
  `),
  examples: diagramSvg(`
    <rect x="24" y="24" width="592" height="312" rx="30" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <rect x="54" y="62" width="238" height="236" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="348" y="62" width="214" height="236" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <path d="M86 128 L240 128" stroke="var(--accent-gold)" stroke-width="6" stroke-linecap="round"/>
    <path d="M92 128 C124 102, 156 154, 188 128 S252 102, 272 128" fill="none" stroke="var(--accent)" stroke-width="8"/>
    <path d="M116 210 C144 170, 176 250, 204 210" fill="none" stroke="var(--accent-alt)" stroke-width="7"/>
    <circle cx="406" cy="112" r="28" fill="none" stroke="var(--accent-gold)" stroke-width="6"/>
    <path d="M406 84 L406 36" stroke="var(--ink-soft)" stroke-width="6"/>
    <path d="M434 112 L510 112" stroke="var(--ink-soft)" stroke-width="6"/>
    <path d="M510 112 L510 220" stroke="var(--ink-soft)" stroke-width="6"/>
    <rect x="484" y="220" width="52" height="58" rx="12" fill="var(--accent)"/>
    <text x="154" y="94" fill="var(--ink)" font-size="18" font-weight="700">cuerda pulsada</text>
    <text x="436" y="94" fill="var(--ink)" font-size="18" font-weight="700">polea y masa</text>
    <text x="118" y="266" fill="var(--ink-soft)" font-size="16">L, mu y armonicos</text>
    <text x="470" y="266" fill="var(--ink-soft)" font-size="16">F = m g</text>
  `),
  boundary: diagramSvg(`
    <rect x="20" y="22" width="600" height="316" rx="30" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <rect x="46" y="70" width="166" height="224" rx="24" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="238" y="70" width="166" height="224" rx="24" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="430" y="70" width="166" height="224" rx="24" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <path d="M62 182 C88 146, 114 146, 140 182 S192 218, 196 182" fill="none" stroke="var(--accent)" stroke-width="8"/>
    <path d="M254 182 C278 142, 302 142, 326 182 S378 222, 388 182" fill="none" stroke="var(--accent-alt)" stroke-width="8"/>
    <path d="M446 182 C472 146, 498 146, 524 182 S576 218, 580 182" fill="none" stroke="var(--accent-gold)" stroke-width="8"/>
    <rect x="58" y="156" width="10" height="52" rx="5" fill="var(--ink-soft)"/>
    <rect x="190" y="156" width="10" height="52" rx="5" fill="var(--ink-soft)"/>
    <rect x="250" y="156" width="10" height="52" rx="5" fill="var(--ink-soft)"/>
    <circle cx="392" cy="182" r="12" fill="none" stroke="var(--ink-soft)" stroke-width="4"/>
    <circle cx="446" cy="182" r="12" fill="none" stroke="var(--ink-soft)" stroke-width="4"/>
    <circle cx="588" cy="182" r="12" fill="none" stroke="var(--ink-soft)" stroke-width="4"/>
    <text x="129" y="108" text-anchor="middle" fill="var(--ink)" font-size="18" font-weight="700">fijo-fijo</text>
    <text x="321" y="108" text-anchor="middle" fill="var(--ink)" font-size="18" font-weight="700">fijo-libre</text>
    <text x="513" y="108" text-anchor="middle" fill="var(--ink)" font-size="18" font-weight="700">libre-libre</text>
    <text x="129" y="260" text-anchor="middle" fill="var(--ink-soft)" font-size="15">todos los armonicos</text>
    <text x="321" y="260" text-anchor="middle" fill="var(--ink-soft)" font-size="15">solo impares</text>
    <text x="513" y="260" text-anchor="middle" fill="var(--ink-soft)" font-size="15">antinodos extremos</text>
  `),
  fourier: diagramSvg(`
    <rect x="22" y="22" width="596" height="316" rx="32" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <path d="M74 214 L226 94 L378 214" fill="none" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"/>
    <line x1="74" y1="214" x2="378" y2="214" stroke="rgba(255,255,255,0.16)" stroke-width="4"/>
    <rect x="420" y="110" width="22" height="132" rx="11" fill="var(--accent)"/>
    <rect x="456" y="150" width="22" height="92" rx="11" fill="var(--accent-alt)"/>
    <rect x="492" y="174" width="22" height="68" rx="11" fill="var(--accent-gold)"/>
    <rect x="528" y="194" width="22" height="48" rx="11" fill="var(--accent-success)"/>
    <rect x="564" y="206" width="22" height="36" rx="11" fill="var(--ink-soft)"/>
    <text x="226" y="82" fill="var(--ink)" font-size="18" font-weight="700">perfil inicial</text>
    <text x="502" y="82" text-anchor="middle" fill="var(--ink)" font-size="18" font-weight="700">armonicos</text>
    <path d="M74 294 C106 286, 130 272, 162 294 S226 316, 258 294 S322 272, 354 294" fill="none" stroke="var(--accent-alt)" stroke-width="6" stroke-dasharray="8 10"/>
    <text x="152" y="324" fill="var(--ink-soft)" font-size="16">reconstruccion por suma modal</text>
  `)
};

const modules = [
  {
    title: "Sistema fisico y velocidad",
    sheet: "Hojas 2 y 3",
    pageIndex: 1,
    summary:
      "Presenta la cuerda tensa, la densidad lineal, la tension y la ecuacion de onda que gobierna las ondas transversales.",
    bullets: [
      "Velocidad $$v = \\sqrt{F/\\mu}$$.",
      "Ecuacion $$\\partial_t^2 y = v^2 \\partial_x^2 y$$.",
      "Ondas viajeras con perfil desplazado."
    ]
  },
  {
    title: "Reflexion y cuantizacion modal",
    sheet: "Hojas 4 y 5",
    pageIndex: 3,
    summary:
      "Explica como una onda reflejada produce una estacionaria y por que la longitud de la cuerda solo acepta ciertos patrones.",
    bullets: [
      "Superposicion incidente + reflejada.",
      "Nodos y vientres.",
      "$$\\lambda_n = 2L/n$$ para extremos fijos."
    ]
  },
  {
    title: "Armonicos, energia y potencia",
    sheet: "Hojas 6 y 7",
    pageIndex: 5,
    summary:
      "Relaciona modos normales, frecuencias permitidas, derivacion de la rapidez y transporte de energia por la cuerda.",
    bullets: [
      "$$f_n = n v/(2L)$$.",
      "Fundamental y armonicos superiores.",
      "Potencia media $$P = \\tfrac12 \\mu v A^2 \\omega^2$$."
    ]
  },
  {
    title: "Ejemplos, contorno y Fourier",
    sheet: "Hojas 8, 9 y 10",
    pageIndex: 7,
    summary:
      "Cierra el tema con ejercicios, comparacion de extremos y la idea de timbre como mezcla de modos normales.",
    bullets: [
      "Calculos con masa, tension y longitud.",
      "Extremos fijos, libres o mixtos.",
      "Serie de Fourier y aplicaciones."
    ]
  }
];

const labData = [
  {
    title: "Velocidad de propagacion",
    short: "v = raiz(F/mu)",
    pageIndex: 1,
    description:
      "Controla tension, densidad lineal y longitud para ver como cambia la rapidez de propagacion y la frecuencia fundamental.",
    path: "velocidad-cuerda.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Ondas estacionarias",
    short: "nodos y vientres",
    pageIndex: 4,
    description:
      "Selecciona cualquier modo de vibracion y observa nodos, vientres y escalas armonicas directamente sobre la cuerda.",
    path: "ondas-estacionarias-cuerda.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Resonancia",
    short: "fd y modos",
    pageIndex: 5,
    description:
      "Excita la cuerda con una frecuencia variable y mira como la amplitud crece al acercarse a una frecuencia natural.",
    path: "serie-armonica-cuerda.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Superposicion y batidos",
    short: "interferencia",
    pageIndex: 9,
    description:
      "Combina dos ondas con frecuencias, amplitudes y fases distintas para estudiar interferencia y batidos en tiempo real.",
    path: "condiciones-contorno.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Energia y potencia",
    short: "dK, dU y P",
    pageIndex: 6,
    description:
      "Modifica amplitud, frecuencia y densidad para estimar la energia media por unidad de longitud y la potencia transportada.",
    path: "energia-cuerda.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Reflexion y transmision",
    short: "r y tau",
    pageIndex: 3,
    description:
      "Observa lo que ocurre cuando una onda cruza la interfaz entre dos cuerdas con distintas densidades y velocidades.",
    path: "reflexion-extremo-fijo.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Instrumentos y Fourier",
    short: "timbre y espectro",
    pageIndex: 9,
    description:
      "Sintetiza timbres e inspecciona el espectro armonico variando instrumentos, armonicos activos y frecuencia fundamental.",
    path: "fourier-cuerda.html",
    tag: "Nuevo laboratorio"
  }
];

const sourcePages = [
  {
    page: 1,
    title: "Portada del tema",
    note: "Presenta cuerdas tensas como entrada a vibraciones, modos normales y armonicos.",
    previewHtml: createSourcePreview({ page: 1, title: "Portada del tema", formula: "vibracion y modos", accent: "cuerda tensa" })
  },
  {
    page: 2,
    title: "Velocidad y ecuacion de onda",
    note: "Introduce $$v = \\sqrt{F/\\mu}$$, la densidad lineal y la ecuacion diferencial del sistema.",
    previewHtml: createSourcePreview({ page: 2, title: "Velocidad y ecuacion", formula: "v = raiz(F/mu)", accent: "velocidad" })
  },
  {
    page: 3,
    title: "Onda estacionaria",
    note: "Construye la estacionaria a partir de la suma entre una onda incidente y su reflejada.",
    previewHtml: createSourcePreview({ page: 3, title: "Onda estacionaria", formula: "2A sen(kx) cos(wt)", accent: "reflexion" })
  },
  {
    page: 4,
    title: "Nodos y antinodos",
    note: "Cuantiza las posiciones especiales del modo y muestra la restriccion geomatrica de la cuerda.",
    previewHtml: createSourcePreview({ page: 4, title: "Nodos y antinodos", formula: "lambda_n = 2L/n", accent: "cuantizacion" })
  },
  {
    page: 5,
    title: "Frecuencias armonicas",
    note: "Explica por que los armonicos son multiplos enteros de la frecuencia fundamental.",
    previewHtml: createSourcePreview({ page: 5, title: "Frecuencias armonicas", formula: "f_n = n v / 2L", accent: "armonicos" })
  },
  {
    page: 6,
    title: "Derivacion de la rapidez",
    note: "Relaciona la tension y la densidad lineal mediante un analisis de fuerzas sobre un arco pequeno.",
    previewHtml: createSourcePreview({ page: 6, title: "Derivacion", formula: "F = mu v^2", accent: "fuerzas" })
  },
  {
    page: 7,
    title: "Energia en la cuerda",
    note: "Separa energia cinetica y potencial y llega a la potencia media transportada por la onda.",
    previewHtml: createSourcePreview({ page: 7, title: "Energia en la cuerda", formula: "P = 1/2 mu v A^2 w^2", accent: "energia" })
  },
  {
    page: 8,
    title: "Ejemplos resueltos",
    note: "Aterriza las ecuaciones con una cuerda sobre polea y una cuerda de guitarra afinada.",
    previewHtml: createSourcePreview({ page: 8, title: "Ejemplos", formula: "F = m g", accent: "aplicacion" })
  },
  {
    page: 9,
    title: "Condiciones de contorno",
    note: "Compara extremos fijos y libres para entender por que aparecen familias distintas de modos.",
    previewHtml: createSourcePreview({ page: 9, title: "Contorno", formula: "solo impares en fijo-libre", accent: "extremos" })
  },
  {
    page: 10,
    title: "Serie de Fourier",
    note: "Explica el timbre como suma de armonicos con pesos distintos segun la perturbacion inicial.",
    previewHtml: createSourcePreview({ page: 10, title: "Fourier", formula: "y = suma de modos", accent: "timbre" })
  }
];

const notebookPages = [
  {
    tab: "Mapa",
    label: "Hoja 1",
    title: "Panorama general",
    html: createSpread({
      tag: "Apertura del cuaderno",
      sheet: "Hoja 1",
      title: "Como leer una cuerda tensa como sistema completo de ondas",
      subtitle:
        "El PDF de esta carpeta presenta el tema con formulas compactas. Aqui esa estructura se expande con lectura fisica, imagenes nuevas, laboratorios y una ruta que conecta mecanica, sonido e ingenieria.",
      left: String.raw`
        <article class="note-card">
          <h4>Que hace este cuaderno</h4>
          <p class="page-copy">
            Comienza en la cuerda como medio de propagacion, pasa por la velocidad de onda,
            formaliza la ecuacion diferencial, construye ondas estacionarias, cuantiza los modos,
            explica armonicos, energia, contorno y termina en la serie de Fourier.
          </p>
        </article>

        <div class="info-grid">
          <article class="info-tile">
            <strong>Base del PDF</strong>
            <p>Cuerda tensa, $$v = \\sqrt{F/\\mu}$$, nodos, armonicos, energia, contorno y Fourier.</p>
          </article>
          <article class="info-tile">
            <strong>Extension agregada</strong>
            <p>Lectura visual, aplicaciones musicales, ejercicios, laboratorios y chatbot guiado.</p>
          </article>
        </div>

        <section class="page-section">
          <h4>Ruta sugerida</h4>
          <ol class="step-list">
            <li>Entiende que tension y densidad fijan la rapidez de la onda.</li>
            <li>Observa como la reflexion fabrica una estacionaria.</li>
            <li>Relaciona cada modo con una frecuencia armonica.</li>
            <li>Pasa de una cuerda pulsada al lenguaje de Fourier.</li>
          </ol>
        </section>

        <article class="quote-card">
          <h4>Idea guia</h4>
          <p class="page-quote">
            Una cuerda tensa es uno de los mejores laboratorios para ver como una ley diferencial simple produce patrones ricos y medibles.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Mapa visual del proyecto",
          art: notebookArt.overview,
          caption: "La cuerda sirve como puente entre pulso, modo normal, energia y timbre."
        })}

        <article class="formula-card">
          <h4>Mapa minimo de formulas</h4>
          <div class="math-display">$$v = \sqrt{F/\mu}$$</div>
          <div class="math-display">$$\partial_t^2 y = v^2 \partial_x^2 y$$</div>
          <div class="math-display">$$f_n = \frac{n v}{2L}$$</div>
          <div class="math-display">$$y(x,t)=\sum_n B_n \sin\left(\frac{n\pi x}{L}\right)\cos(\omega_n t + \phi_n)$$</div>
        </article>
      `
    })
  },
  {
    tab: "Sistema",
    label: "Hoja 2",
    title: "Cuerda tensa y velocidad",
    html: createSpread({
      tag: "Fundamento fisico",
      sheet: "Hoja 2",
      title: "La rapidez de una onda en una cuerda depende de la tension y de la masa por unidad de longitud",
      subtitle:
        "El PDF introduce la cuerda tensa como un sistema mecanico de una sola dimension. La idea clave es que la rapidez no depende de la amplitud del pulso sino del balance entre tension y densidad lineal.",
      left: String.raw`
        <section class="page-section">
          <h4>Modelo de partida</h4>
          <p>
            Se considera una cuerda de longitud $L$, densidad lineal $\mu = m/L$ y tension constante $F$.
            Si la perturbacion es transversal y pequena, la cuerda puede describirse como un medio continuo lineal.
          </p>
        </section>

        <article class="formula-card">
          <h4>Velocidad de propagacion</h4>
          <div class="math-display">$$v = \sqrt{F/\mu}$$</div>
          <p class="page-copy">
            Mas tension significa mayor fuerza restauradora y, por tanto, una onda mas rapida. Mas masa por metro implica mayor inercia y una propagacion mas lenta.
          </p>
        </article>

        <div class="info-grid">
          <article class="info-tile">
            <strong>Tension $F$</strong>
            <p>Se mide en newtons y acelera el retorno hacia el equilibrio.</p>
          </article>
          <article class="info-tile">
            <strong>Densidad $\mu$</strong>
            <p>Indica cuanta masa hay por metro y resiste los cambios de movimiento.</p>
          </article>
        </div>

        <article class="note-card">
          <h4>Lectura importante</h4>
          <p class="page-note">
            Una misma cuerda puede cambiar de tono si cambia $F$, pero la estructura de propagacion sigue gobernada por la misma raiz $$\sqrt{F/\mu}$$.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Que acelera y que frena a la onda",
          art: notebookArt.velocity,
          caption: "La tension empuja la propagacion; la densidad lineal introduce inercia."
        })}

        <article class="table-card">
          <h4>Si una variable cambia...</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Cambio</th>
                <th>Efecto sobre $v$</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Aumenta $F$</td>
                <td>La onda viaja mas rapido.</td>
              </tr>
              <tr>
                <td>Aumenta $\mu$</td>
                <td>La onda viaja mas lento.</td>
              </tr>
              <tr>
                <td>Cambia amplitud</td>
                <td>No modifica $v$ en el modelo lineal.</td>
              </tr>
            </tbody>
          </table>
        </article>
      `
    })
  },
  {
    tab: "Ecuacion",
    label: "Hoja 3",
    title: "Ecuacion de onda",
    html: createSpread({
      tag: "Modelo matematico",
      sheet: "Hoja 3",
      title: "El desplazamiento transversal satisface la ecuacion clasica de onda",
      subtitle:
        "Una vez definida la rapidez, la cuerda entra al lenguaje diferencial. El desplazamiento $y(x,t)$ depende simultaneamente del lugar y del tiempo.",
      left: String.raw`
        <article class="formula-card">
          <h4>Ecuacion de onda</h4>
          <div class="math-display">$$\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}$$</div>
          <p class="page-copy">
            El termino temporal mide aceleracion transversal; el termino espacial mide curvatura. La tension conecta ambas cosas a traves de $v$.
          </p>
        </article>

        <article class="note-card">
          <h4>Soluciones viajeras</h4>
          <div class="math-display">$$y(x,t)=f(x-vt), \qquad y(x,t)=f(x+vt)$$</div>
          <p class="page-note">
            Estas expresiones muestran que el perfil puede conservar su forma mientras se traslada. El signo define el sentido de propagacion.
          </p>
        </article>

        <article class="formula-card">
          <h4>Version armonica</h4>
          <div class="math-display">$$y(x,t)=A\sin(\omega t \pm kx)$$</div>
          <p class="page-copy">
            La senoide es el ladrillo elemental con el que se construyen patrones mas complejos.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Tres instantes de un mismo pulso",
          art: notebookArt.waveEquation,
          caption: "La ecuacion de onda admite perfiles que avanzan sin deshacerse inmediatamente."
        })}

        <article class="quote-card">
          <h4>Idea clave</h4>
          <p class="page-quote">
            La curvatura espacial no es un detalle geometrico: es la causa local de la aceleracion que hace avanzar a la perturbacion.
          </p>
        </article>

        <article class="table-card">
          <h4>Parametros de una armonica</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Simbolo</th>
                <th>Lectura</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$A$</td>
                <td>Amplitud maxima.</td>
              </tr>
              <tr>
                <td>$k$</td>
                <td>Ritmo espacial de fase.</td>
              </tr>
              <tr>
                <td>$\omega$</td>
                <td>Ritmo temporal de fase.</td>
              </tr>
            </tbody>
          </table>
        </article>
      `
    })
  },
  {
    tab: "Reflexion",
    label: "Hoja 4",
    title: "Reflexion y estacionaria",
    html: createSpread({
      tag: "Superposicion basica",
      sheet: "Hoja 4",
      title: "Un extremo fijo invierte fase y prepara la formacion de una onda estacionaria",
      subtitle:
        "Cuando una onda llega a un extremo fijo, la condicion de desplazamiento nulo obliga a que la reflejada cambie de fase. De su superposicion nace el patron estacionario.",
      left: String.raw`
        <article class="note-card">
          <h4>Condicion en el extremo fijo</h4>
          <p class="page-note">
            Si el extremo esta clavado, entonces $y(0,t)=0$ para todo tiempo. La onda reflejada debe ajustarse para cumplir esa restriccion.
          </p>
        </article>

        <article class="formula-card">
          <h4>Ondas que se superponen</h4>
          <div class="math-display">$$y_I(x,t)=A\sin(\omega t + kx)$$</div>
          <div class="math-display">$$y_R(x,t)=-A\sin(\omega t - kx)$$</div>
          <p class="page-copy">
            El signo menos no es decorativo: representa el cambio de fase de $\pi$ en la reflexion.
          </p>
        </article>

        <article class="formula-card">
          <h4>Resultado estacionario</h4>
          <div class="math-display">$$y(x,t)=2A\sin(kx)\cos(\omega t)$$</div>
          <p class="page-copy">
            Cada punto oscila con la misma frecuencia, pero no todos lo hacen con la misma amplitud.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Incidente, reflejada y resultante",
          art: notebookArt.standing,
          caption: "La cuerda deja de mostrar una onda que avanza y pasa a exhibir un patron espacial fijo."
        })}

        <article class="quote-card">
          <h4>Consecuencia fisica</h4>
          <p class="page-quote">
            La onda estacionaria no transporta energia neta a lo largo de toda la cuerda como lo hace una onda viajera; la energia queda oscilando entre regiones.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Nodos",
    label: "Hoja 5",
    title: "Nodos, vientres y cuantizacion",
    html: createSpread({
      tag: "Geometria modal",
      sheet: "Hoja 5",
      title: "La cuerda solo acepta longitudes de onda que encajan en su longitud",
      subtitle:
        "El patron estacionario introduce puntos especiales. Los nodos siempre quedan inmoviles y los vientres alcanzan amplitud maxima. Esa geometria cuantiza la familia de ondas posibles.",
      left: String.raw`
        <article class="formula-card">
          <h4>Nodos</h4>
          <div class="math-display">$$\sin(kx)=0 \Rightarrow x_n = n\lambda/2$$</div>
          <p class="page-copy">
            Son puntos donde la amplitud vale cero en todo momento. Entre nodos consecutivos siempre hay medio periodo espacial.
          </p>
        </article>

        <article class="formula-card">
          <h4>Vientres o antinodos</h4>
          <div class="math-display">$$x_v = (2n+1)\lambda/4$$</div>
          <p class="page-copy">
            Se ubican entre nodos y concentran la amplitud maxima del movimiento.
          </p>
        </article>

        <article class="note-card">
          <h4>Condicion en ambos extremos fijos</h4>
          <div class="math-display">$$L = n\lambda/2 \Rightarrow \lambda_n = 2L/n$$</div>
          <p class="page-note">
            La longitud de la cuerda no permite cualquier onda: solo aquellas que encajan un numero entero de semilongitudes.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Nodos y vientres en una estacionaria",
          art: notebookArt.nodes,
          caption: "Los nodos anclan el patron; los vientres muestran donde la cuerda mas respira."
        })}

        <article class="table-card">
          <h4>Distancias utiles</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Entre puntos</th>
                <th>Separacion</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Nodo a nodo</td>
                <td>$\lambda/2$</td>
              </tr>
              <tr>
                <td>Vientre a vientre</td>
                <td>$\lambda/2$</td>
              </tr>
              <tr>
                <td>Nodo a vientre adyacente</td>
                <td>$\lambda/4$</td>
              </tr>
            </tbody>
          </table>
        </article>
      `
    })
  },
  {
    tab: "Modos",
    label: "Hoja 6",
    title: "Frecuencias armonicas",
    html: createSpread({
      tag: "Serie armonica",
      sheet: "Hoja 6",
      title: "Cada modo normal vibra con una frecuencia propia y todas forman una familia discreta",
      subtitle:
        "Una vez fijadas las longitudes de onda permitidas, la relacion $v = \lambda f$ entrega la lista de frecuencias posibles de la cuerda.",
      left: String.raw`
        <article class="formula-card">
          <h4>Frecuencias permitidas</h4>
          <div class="math-display">$$f_n = \frac{n v}{2L}, \qquad n = 1,2,3,\dots$$</div>
          <p class="page-copy">
            Cada entero $n$ identifica un modo normal. No aparece un continuo de tonos sino una escalera discreta de frecuencias.
          </p>
        </article>

        <article class="formula-card">
          <h4>Frecuencia fundamental</h4>
          <div class="math-display">$$f_1 = \frac{v}{2L}$$</div>
          <p class="page-copy">
            Es el tono mas bajo posible para esa cuerda en esas condiciones de tension y densidad.
          </p>
        </article>

        <article class="note-card">
          <h4>Con tension explicita</h4>
          <div class="math-display">$$f_n = \frac{n}{2L}\sqrt{F/\mu}$$</div>
          <p class="page-note">
            La formula deja claro que afinar una cuerda puede hacerse aumentando $F$, acortando $L$ o usando una cuerda con menor $\mu$.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Primeros tres modos normales",
          art: notebookArt.harmonics,
          caption: "Los armonicos superiores contienen mas semilongitudes dentro de la misma cuerda."
        })}

        <article class="quote-card">
          <h4>Lectura musical</h4>
          <p class="page-quote">
            La misma nota puede sonar distinta en guitarra, violin o piano porque cada instrumento mezcla los armonicos con proporciones diferentes.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Energia",
    label: "Hoja 7",
    title: "Derivacion y energia",
    html: createSpread({
      tag: "Mecanica local",
      sheet: "Hoja 7",
      title: "La rapidez nace del balance entre fuerza centripeta e inercia, y la energia viaja con la onda",
      subtitle:
        "El PDF dedica una hoja a justificar $$v = \\sqrt{F/\\mu}$$ y otra a describir como la cuerda almacena energia cinetica y potencial mientras vibra.",
      left: String.raw`
        <article class="formula-card">
          <h4>Derivacion corta</h4>
          <div class="math-display">$$F_R = \Delta m \, v^2 / r$$</div>
          <div class="math-display">$$\Delta m = \mu \Delta s$$</div>
          <div class="math-display">$$F = \mu v^2 \Rightarrow v = \sqrt{F/\mu}$$</div>
          <p class="page-copy">
            El argumento consiste en mirar un pequeno arco de cuerda como si, en un marco apropiado, realizara un giro local.
          </p>
        </article>

        <article class="formula-card">
          <h4>Densidades de energia</h4>
          <div class="math-display">$$dK = \tfrac12 \mu \Delta x \left(\partial_t y\right)^2$$</div>
          <div class="math-display">$$dU = \tfrac12 F \Delta x \left(\partial_x y\right)^2$$</div>
          <p class="page-copy">
            La energia cinetica mide movimiento; la potencial mide deformacion elastica acumulada.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Flujo de energia en la vibracion",
          art: notebookArt.energy,
          caption: "En una onda armonica viajera, cinetica y potencial se reparten con simetria temporal."
        })}

        <article class="formula-card">
          <h4>Potencia media</h4>
          <div class="math-display">$$P = \tfrac12 \mu v A^2 \omega^2$$</div>
          <p class="page-copy">
            La potencia crece con el cuadrado de la amplitud y con el cuadrado de la frecuencia angular. Tocar una cuerda mas fuerte o con contenido mas rapido exige mas energia.
          </p>
        </article>

        <article class="quote-card">
          <h4>Idea practica</h4>
          <p class="page-quote">
            Una cuerda puede verse como un canal unidimensional que transporta energia mecanica sin necesidad de que toda la materia avance junto al pulso.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Ejemplos",
    label: "Hoja 8",
    title: "Ejemplos resueltos",
    html: createSpread({
      tag: "Aplicacion numerica",
      sheet: "Hoja 8",
      title: "Las formulas se vuelven claras cuando se usan en una cuerda real",
      subtitle:
        "El material base incluye dos problemas que aterrizan el tema: una cuerda con masa colgante y una cuerda de guitarra afinada en una frecuencia deseada.",
      left: String.raw`
        <article class="table-card">
          <h4>Ejemplo 1: cuerda sobre polea</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Dato</th>
                <th>Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Masa colgante</td>
                <td>$2.00\ \text{kg}$</td>
              </tr>
              <tr>
                <td>Tension</td>
                <td>$F = mg = 19.6\ \text{N}$</td>
              </tr>
              <tr>
                <td>Densidad lineal</td>
                <td>$\mu = 0.050\ \text{kg/m}$</td>
              </tr>
            </tbody>
          </table>
        </article>

        <article class="formula-card">
          <h4>Resultados principales</h4>
          <div class="math-display">$$v \approx 19.8\ \text{m/s}$$</div>
          <div class="math-display">$$f_1 \approx 1.98\ \text{Hz}$$</div>
          <div class="math-display">$$f_3 \approx 5.94\ \text{Hz}$$</div>
        </article>

        <article class="note-card">
          <h4>Que enseña</h4>
          <p class="page-note">
            Un cambio modesto de tension puede mover toda la familia armonica. Por eso la afinacion de una cuerda es tan sensible.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Dos escenas de aplicacion real",
          art: notebookArt.examples,
          caption: "El mismo marco teorico sirve para una polea escolar y para una cuerda musical."
        })}

        <article class="formula-card">
          <h4>Ejemplo 2: cuerda de guitarra</h4>
          <div class="math-display">$$F = \mu (2L f_1)^2$$</div>
          <p class="page-copy">
            Para $L=0.65\ \text{m}$, $\mu=0.002\ \text{kg/m}$ y $f_1 = 330\ \text{Hz}$,
            la tension requerida es aproximadamente $$113\ \text{N}$$.
          </p>
        </article>

        <article class="quote-card">
          <h4>Moraleja numerica</h4>
          <p class="page-quote">
            Las ecuaciones no son abstractas: predicen tensiones, tonos y velocidades que pueden medirse en laboratorio.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Contorno",
    label: "Hoja 9",
    title: "Condiciones de contorno",
    html: createSpread({
      tag: "Extremos y restricciones",
      sheet: "Hoja 9",
      title: "El tipo de extremo decide que modos normales estan permitidos",
      subtitle:
        "No basta con conocer la ecuacion de onda: hay que imponer condiciones en los extremos. Esa eleccion cambia la familia completa de longitudes de onda y frecuencias posibles.",
      left: String.raw`
        <article class="note-card">
          <h4>Ambos extremos fijos</h4>
          <div class="math-display">$$y(0,t)=y(L,t)=0$$</div>
          <div class="math-display">$$\lambda_n = 2L/n,\qquad f_n=nf_1$$</div>
          <p class="page-note">
            Es el caso tipico de una cuerda de instrumento sujeta en los dos extremos.
          </p>
        </article>

        <article class="note-card">
          <h4>Un extremo fijo y otro libre</h4>
          <div class="math-display">$$\lambda_n = \frac{4L}{2n-1},\qquad f_n=(2n-1)f_1$$</div>
          <p class="page-note">
            Solo aparecen armonicos impares. Este patron se parece al de ciertos tubos cerrados.
          </p>
        </article>

        <article class="note-card">
          <h4>Ambos extremos libres</h4>
          <div class="math-display">$$\partial_x y = 0 \text{ en } x=0,L$$</div>
          <p class="page-note">
            Los extremos pasan de ser nodos a ser antinodos. La cuerda cambia por completo su dibujo modal.
          </p>
        </article>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "Tres familias de contorno",
          art: notebookArt.boundary,
          caption: "Los extremos son parte del problema fisico: deciden que serie de frecuencias existe."
        })}

        <article class="table-card">
          <h4>Comparacion rapida</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Caso</th>
                <th>Rasgo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fijo-fijo</td>
                <td>Todos los armonicos.</td>
              </tr>
              <tr>
                <td>Fijo-libre</td>
                <td>Solo armonicos impares.</td>
              </tr>
              <tr>
                <td>Libre-libre</td>
                <td>Antinodos en ambos extremos.</td>
              </tr>
            </tbody>
          </table>
        </article>
      `
    })
  },
  {
    tab: "Fourier",
    label: "Hoja 10",
    title: "Superposicion y cierre",
    html: createSpread({
      tag: "Sintesis modal",
      sheet: "Hoja 10",
      title: "Una cuerda pulsada real vibra como suma de muchos modos normales",
      subtitle:
        "El principio de superposicion lleva al cierre natural del tema: cualquier vibracion compleja puede escribirse como mezcla de armonicos con amplitudes y fases determinadas por la perturbacion inicial.",
      left: String.raw`
        <article class="formula-card">
          <h4>Serie modal</h4>
          <div class="math-display">$$y(x,t)=\sum_n B_n \sin\left(\frac{n\pi x}{L}\right)\cos(\omega_n t + \phi_n)$$</div>
          <p class="page-copy">
            Los coeficientes $B_n$ guardan la memoria del gesto inicial: donde se pulsa, cuanto se desplaza y con que forma se suelta.
          </p>
        </article>

        <article class="note-card">
          <h4>Timbre</h4>
          <p class="page-note">
            Dos instrumentos pueden compartir la misma frecuencia fundamental y, sin embargo, sonar distinto porque la mezcla de armonicos no es la misma.
          </p>
        </article>

        <div class="activity-grid">
          <article class="activity-card">
            <h4>Pregunta</h4>
            <p class="page-copy">Explica por que pulsar una cuerda cerca del centro no excita los mismos armonicos que pulsarla cerca del extremo.</p>
          </article>
          <article class="activity-card">
            <h4>Explora</h4>
            <p class="page-copy">Abre el laboratorio de Fourier y mueve la posicion de pulsacion para ver como cambia el espectro.</p>
          </article>
        </div>
      `,
      right: String.raw`
        ${createFigureCard({
          title: "De perfil inicial a espectro armonico",
          art: notebookArt.fourier,
          caption: "La serie de Fourier convierte un gesto fisico sobre la cuerda en una firma espectral."
        })}

        <article class="note-card">
          <h4>Checklist de dominio</h4>
          <ul class="bullet-list">
            <li>Puedes usar $$v = \\sqrt{F/\\mu}$$ sin confundir tension con densidad lineal.</li>
            <li>Puedes explicar nodos, vientres y cuantizacion modal.</li>
            <li>Sabes por que $$f_n = n f_1$$ en una cuerda fija en ambos extremos.</li>
            <li>Reconoces el papel de la energia, la potencia y la superposicion.</li>
            <li>Relacionas armonicos y timbre mediante la serie de Fourier.</li>
          </ul>
        </article>

        <article class="quote-card">
          <h4>Cierre del cuaderno</h4>
          <p class="page-quote">
            La cuerda tensa parece simple, pero encierra casi todo el idioma de las ondas: propagacion, contorno, cuantizacion, energia y sintesis modal.
          </p>
        </article>
      `
    })
  }
];

const chatArt = {
  assistant: "imagenes/ai_assistant.png"
};

const scientists = {
  newton: {
    name: "Isaac Newton",
    image: "imagenes/isaac newton.png",
    color: "#6ce7ff",
    summary: "Tension, fuerza restauradora y mecanica de la cuerda vibrante.",
    quote: "\"Entender la cuerda exige seguir con cuidado fuerzas, inercia y propagacion.\"",
    welcome:
      "Soy Isaac Newton. Puedo leer este cuaderno desde la mecanica de la cuerda, la tension y el origen fisico de la propagacion.",
    prompt:
      "Eres Isaac Newton. Responde en espanol, en primera persona, con tono riguroso y claro. Prioriza fuerza restauradora, tension, inercia, propagacion y lectura mecanica de la cuerda."
  },
  hertz: {
    name: "Heinrich Hertz",
    image: "imagenes/Heinrich Hertz.png",
    color: "#76f4b1",
    summary: "Frecuencia, medicion, oscilacion y verificacion experimental.",
    quote: "\"El fenomeno esta claro cuando puede medirse y repetirse sobre la cuerda.\"",
    welcome:
      "Soy Heinrich Hertz. Si la pregunta toca frecuencia, periodo, armonicos o laboratorio, puedo responderla con enfoque experimental.",
    prompt:
      "Eres Heinrich Hertz. Responde en espanol, en primera persona, con enfoque experimental, medible y preciso. Prioriza frecuencia, periodo, armonicos, oscilacion y comparaciones de laboratorio."
  },
  einstein: {
    name: "Albert Einstein",
    image: "imagenes/Albert Einstein.png",
    color: "#c998ff",
    summary: "Intuicion fisica, patrones y conexiones entre modos, energia y percepcion.",
    quote: "\"Una buena explicacion hace visible el principio comun detras de todos los modos.\"",
    welcome:
      "Soy Albert Einstein. Puedo ayudarte a ver la intuicion fisica que conecta propagacion, resonancia, energia y timbre en una sola historia.",
    prompt:
      "Eres Albert Einstein. Responde en espanol, en primera persona, con tono claro, profundo y fisicamente intuitivo. Usa analogias utiles y conecta resonancia, modos, energia y timbre."
  },
  curie: {
    name: "Marie Curie",
    image: "imagenes/Marie Curie.png",
    color: "#ff8bb0",
    summary: "Lectura precisa, laboratorio y relacion entre teoria, evidencia y materiales.",
    quote: "\"Comprender un sistema exige medirlo con precision y comparar teoria con observacion.\"",
    welcome:
      "Soy Marie Curie. Si quieres una explicacion ordenada, experimental y conectada con resultados observables, puedo ayudarte.",
    prompt:
      "Eres Marie Curie. Responde en espanol, en primera persona, con firmeza, precision experimental y claridad. Relaciona teoria, medicion, energia y practica de laboratorio."
  }
};

const knowledgeBase = [
  {
    title: "cuerda tensa",
    pageIndex: 1,
    keywords: ["cuerda", "tensa", "medio", "transversal", "densidad lineal"],
    answer:
      "Una cuerda tensa es un medio mecanico unidimensional donde las perturbaciones transversales pueden propagarse gracias a la tension y a la continuidad del material."
  },
  {
    title: "velocidad de propagacion",
    pageIndex: 1,
    keywords: ["velocidad", "rapidez", "raiz", "tension", "mu", "densidad", "f/mu"],
    answer:
      "La rapidez de una onda en la cuerda viene dada por v = raiz(F/mu). Aumentar la tension acelera la propagacion; aumentar la densidad lineal la hace mas lenta."
  },
  {
    title: "ecuacion de onda",
    pageIndex: 2,
    keywords: ["ecuacion", "onda", "derivada", "y(x,t)", "onda viajera", "x-vt", "x+vt"],
    answer:
      "El desplazamiento transversal satisface la ecuacion parcial d2y/dt2 = v2 d2y/dx2. Sus soluciones incluyen ondas viajeras del tipo f(x-vt) y f(x+vt)."
  },
  {
    title: "reflexion y cambio de fase",
    pageIndex: 3,
    keywords: ["reflexion", "extremo fijo", "fase", "pi", "incidente", "reflejada"],
    answer:
      "En un extremo fijo la cuerda debe cumplir y=0, por eso la onda reflejada invierte fase. Esa inversion permite formar ondas estacionarias al superponerse con la incidente."
  },
  {
    title: "onda estacionaria",
    pageIndex: 3,
    keywords: ["estacionaria", "2A", "sin(kx)", "cos(wt)", "nodos", "vientres"],
    answer:
      "La onda estacionaria toma la forma 2A sin(kx) cos(wt). Cada punto oscila con la misma frecuencia, pero la amplitud depende de la posicion."
  },
  {
    title: "nodos y vientres",
    pageIndex: 4,
    keywords: ["nodos", "antinodos", "vientres", "lambda/2", "lambda/4", "cuantizacion"],
    answer:
      "Los nodos son puntos de amplitud nula y aparecen cada lambda/2. Los vientres quedan entre ellos, a distancia lambda/4 del nodo adyacente."
  },
  {
    title: "armonicos",
    pageIndex: 5,
    keywords: ["armonicos", "modos", "fundamental", "f_n", "serie armonica", "tono"],
    answer:
      "En una cuerda fija en ambos extremos las frecuencias permitidas son f_n = n v / 2L. La fundamental es f_1 y los armonicos superiores son multiplos enteros de ella."
  },
  {
    title: "energia y potencia",
    pageIndex: 6,
    keywords: ["energia", "potencia", "cinetica", "potencial", "P", "A^2", "omega^2"],
    answer:
      "La cuerda vibrante guarda energia cinetica y potencial. Para una onda armonica viajera, la potencia media es proporcional a mu, v, A^2 y omega^2."
  },
  {
    title: "ejemplos",
    pageIndex: 7,
    keywords: ["ejemplo", "guitarra", "polea", "masa colgante", "330 hz", "afinacion"],
    answer:
      "Los ejemplos del cuaderno muestran como calcular rapidez, frecuencia fundamental, armonicos y tension requerida en una cuerda real."
  },
  {
    title: "condiciones de contorno",
    pageIndex: 8,
    keywords: ["contorno", "fijo-fijo", "fijo-libre", "libre-libre", "impares", "extremos"],
    answer:
      "Las condiciones de contorno deciden la familia de modos. En fijo-libre solo aparecen armonicos impares; en fijo-fijo y libre-libre reaparecen todos."
  },
  {
    title: "serie de fourier",
    pageIndex: 9,
    keywords: ["fourier", "timbre", "superposicion", "coeficientes", "modos normales", "espectro"],
    answer:
      "Una vibracion compleja puede escribirse como suma de modos normales. Los coeficientes modales determinan el timbre y dependen del perfil inicial de la cuerda."
  }
];

const availableThemes = ["dark", "light", "forest", "sunset", "ocean", "neon", "aurora"];
const storedScientist = localStorage.getItem("cuerdas_tensas_scientist");
const fallbackApiKey = localStorage.getItem("cuerdas_tensas_chat_api_key") || localStorage.getItem("physics_api_key") || "";
const fallbackModel = localStorage.getItem("cuerdas_tensas_chat_model") || localStorage.getItem("physics_api_model") || "gpt-4o-mini";
const videoGuideUrl = "https://youtu.be/6_V578rP-E8";
const videoGuideEmbedUrl = "https://www.youtube.com/embed/6_V578rP-E8?autoplay=1&rel=0";
const notebookPresentationMaxScale = 1.26;

const appState = {
  currentView: "home",
  currentPage: 0,
  chatOpen: false,
  currentScientist: scientists[storedScientist] ? storedScientist : "newton",
  apiKey: fallbackApiKey,
  chatModel: fallbackModel,
  theme: localStorage.getItem("cuerdas_tensas_theme") || localStorage.getItem("physics_theme") || document.documentElement.dataset.theme || "dark",
  notebookExpanded: false,
  notebookFitTimer: null,
  attachedImageBase64: null,
  isListening: false,
  recognition: null
};

document.addEventListener("DOMContentLoaded", () => {
  setupThemeSystem();
  setupIntroScreen();
  renderModuleCards();
  renderLabCards();
  renderSourceGallery();
  renderChapterTabs();
  renderNotebookPage(appState.currentPage);
  setupViewRouting();
  setupNotebookControls();
  setupChat();
  updateScientistUI();
  seedChat();
  setView(appState.currentView);
  renderStaticMath(document.body);
  updateClock();
  window.setInterval(updateClock, 1000);
  setupStringCanvases();
});

function renderStaticMath(element) {
  if (typeof window.renderMathInElement !== "function") {
    applyMathFallback(element);
    return;
  }

  window.renderMathInElement(element, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false
  });
}

function applyMathFallback(element) {
  if (!element || element.dataset.mathFallbackApplied === "true") {
    return;
  }

  const convertMathText = (mathText) => {
    return mathText
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)")
      .replace(/\\sqrt\{([^}]*)\}/g, "sqrt($1)")
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\partial/g, "partial")
      .replace(/\\mu/g, "mu")
      .replace(/\\lambda/g, "lambda")
      .replace(/\\omega/g, "omega")
      .replace(/\\phi/g, "phi")
      .replace(/\\pi/g, "pi")
      .replace(/\\sin/g, "sin")
      .replace(/\\cos/g, "cos")
      .replace(/\\Rightarrow/g, "=>")
      .replace(/\\left/g, "")
      .replace(/\\right/g, "")
      .replace(/\^\{([^}]*)\}/g, "^($1)")
      .replace(/\^([a-zA-Z0-9])/g, "^$1")
      .replace(/_\{([^}]*)\}/g, "_($1)")
      .replace(/_([a-zA-Z0-9])/g, "_$1")
      .replace(/\\,/g, " ")
      .replace(/\\/g, "")
      .trim();
  };

  element.innerHTML = element.innerHTML
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => `<div class="math-fallback-display">${convertMathText(math)}</div>`)
    .replace(/\$([^$]+)\$/g, (_, math) => `<span class="math-fallback-inline">${convertMathText(math)}</span>`);

  element.dataset.mathFallbackApplied = "true";
}

function setupThemeSystem() {
  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      setTheme(dot.dataset.theme);
    });
  });

  setTheme(appState.theme);
}

function setTheme(theme) {
  const nextTheme = availableThemes.includes(theme) ? theme : "dark";
  appState.theme = nextTheme;
  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("cuerdas_tensas_theme", nextTheme);
  localStorage.setItem("physics_theme", nextTheme);
  localStorage.setItem("app-theme", nextTheme);

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.theme === nextTheme);
  });

  syncLabThemes();
}

function syncLabThemes() {
  document.querySelectorAll("iframe").forEach((frame) => {
    if (!frame.contentWindow) {
      return;
    }

    try {
      frame.contentWindow.postMessage({ type: "setTheme", theme: appState.theme }, "*");
    } catch (error) {
      console.warn("No se pudo enviar el tema al iframe:", error);
    }
  });
}

window.addEventListener("message", (event) => {
  if (event.data?.type === "themeChanged" && availableThemes.includes(event.data.theme) && event.data.theme !== appState.theme) {
    setTheme(event.data.theme);
  }
});

function setupIntroScreen() {
  const introScreen = document.getElementById("introScreen");
  const enterSiteBtn = document.getElementById("enterSiteBtn");

  if (!introScreen || !enterSiteBtn) {
    return;
  }

  document.body.classList.add("intro-active");

  enterSiteBtn.addEventListener("click", () => {
    introScreen.classList.add("is-hidden");
    document.body.classList.remove("intro-active");
  });
}

function renderModuleCards() {
  const moduleGrid = document.getElementById("moduleGrid");
  moduleGrid.innerHTML = modules
    .map(
      (module) => `
        <article class="module-card">
          <div class="module-topline">
            <span class="module-pill">${module.sheet}</span>
            <span class="page-number-stamp">${String(module.pageIndex + 1).padStart(2, "0")}</span>
          </div>
          <h4>${module.title}</h4>
          <p>${module.summary}</p>
          <ul class="bullet-list">
            ${module.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
          <button class="paper-btn secondary" data-view-target="notebook" data-page-target="${module.pageIndex}" type="button">
            Abrir modulo
          </button>
        </article>
      `
    )
    .join("");

  renderStaticMath(moduleGrid);
}

function renderLabCards() {
  const homeLabGrid = document.getElementById("homeLabGrid");
  const labGrid = document.getElementById("labGrid");

  const cardMarkup = (lab) => `
    <article class="lab-card" data-lab-path="${lab.path}">
      <div class="lab-meta">
        <span>${lab.tag}</span>
        <small>${lab.short}</small>
      </div>
      <h4>${lab.title}</h4>
      <iframe src="${lab.path}" loading="lazy" title="${lab.title}" data-lab-iframe="${lab.path}"></iframe>
      <p>${lab.description}</p>
      <div class="hero-actions">
        <a class="glass-link" href="${lab.path}" target="_blank" rel="noreferrer">Abrir aparte</a>
        <button class="paper-btn secondary" data-view-target="notebook" data-page-target="${lab.pageIndex}" type="button">
          Ver teoria relacionada
        </button>
      </div>
    </article>
  `;

  homeLabGrid.innerHTML = labData.slice(0, 4).map(cardMarkup).join("");
  labGrid.innerHTML = labData.map(cardMarkup).join("");

  document.querySelectorAll("[data-lab-iframe]").forEach((frame) => {
    frame.addEventListener("load", syncLabThemes, { once: true });
  });
}

function renderSourceGallery() {
  const sourceGallery = document.getElementById("sourceGallery");
  sourceGallery.innerHTML = sourcePages
    .map(
      (entry) => `
        <figure class="source-thumb">
          ${entry.previewHtml}
          <strong>Pagina ${entry.page}</strong>
          <span>${entry.note}</span>
        </figure>
      `
    )
    .join("");

  renderStaticMath(sourceGallery);
}

function renderChapterTabs() {
  const chapterTabs = document.getElementById("chapterTabs");
  chapterTabs.innerHTML = notebookPages
    .map(
      (page, index) => `
        <button class="chapter-tab ${index === appState.currentPage ? "is-active" : ""}" data-page-index="${index}" type="button">
          <strong>${page.tab}</strong>
          <span>${page.label}</span>
        </button>
      `
    )
    .join("");

  chapterTabs.querySelectorAll(".chapter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderNotebookPage(Number(tab.dataset.pageIndex));
    });
  });
}

function renderNotebookPage(pageIndex) {
  appState.currentPage = Math.max(0, Math.min(pageIndex, notebookPages.length - 1));
  const page = notebookPages[appState.currentPage];
  const paperSheet = document.getElementById("paperSheet");
  paperSheet.classList.remove("is-visible");

  window.setTimeout(() => {
    paperSheet.innerHTML = page.html;
    paperSheet.classList.add("is-visible");
    renderStaticMath(paperSheet);
    bindNotebookMediaResize(paperSheet);
    scheduleNotebookFit();
    window.setTimeout(scheduleNotebookFit, 140);
  }, 90);

  document.getElementById("pageIndicator").textContent = `${page.label} / ${notebookPages.length} - ${page.title}`;

  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  prevBtn.disabled = appState.currentPage === 0;
  nextBtn.disabled = appState.currentPage === notebookPages.length - 1;
  prevBtn.style.opacity = prevBtn.disabled ? "0.45" : "1";
  nextBtn.style.opacity = nextBtn.disabled ? "0.45" : "1";

  document.querySelectorAll(".chapter-tab").forEach((tab, index) => {
    tab.classList.toggle("is-active", index === appState.currentPage);
  });
}

function setupViewRouting() {
  document.querySelectorAll("[data-view-target]").forEach((element) => {
    element.addEventListener("click", () => {
      const view = element.dataset.viewTarget;
      const pageTarget = element.dataset.pageTarget;
      setView(view);
      if (pageTarget) {
        openNotebookPage(Number(pageTarget));
      }
    });
  });
}

function setView(view) {
  if (view !== "notebook" && appState.notebookExpanded) {
    setNotebookExpanded(false);
  }

  appState.currentView = view;
  document.querySelectorAll(".view").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `view-${view}`);
  });
  document.querySelectorAll(".nav-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.viewTarget === view);
  });
}

function openNotebookPage(pageIndex) {
  setView("notebook");
  renderNotebookPage(pageIndex);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLabs(pathToHighlight) {
  setView("labs");
  window.scrollTo({ top: 0, behavior: "smooth" });

  document.querySelectorAll("#labGrid .lab-card").forEach((card) => {
    card.classList.remove("is-highlighted");
  });

  if (!pathToHighlight) {
    return;
  }

  const target = [...document.querySelectorAll("#labGrid .lab-card")].find((card) => card.dataset.labPath === pathToHighlight);
  if (target) {
    target.classList.add("is-highlighted");
    target.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}

function openVideoGuide(options = {}) {
  const settings = typeof options === "boolean" ? { direct: options } : options;
  const { direct = false, highlight = true } = settings;

  goHome();
  const videoSection = document.getElementById("videoGuideSection");
  if (!videoSection) {
    return;
  }

  if (highlight) {
    videoSection.classList.add("is-highlighted");
    videoSection.scrollIntoView({ block: "center", behavior: "smooth" });
    window.setTimeout(() => videoSection.classList.remove("is-highlighted"), 2400);
  }

  if (direct) {
    openExternalUrl(videoGuideUrl);
  }
}

function goHome() {
  setView("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNotebookControls() {
  document.getElementById("prevPageBtn").addEventListener("click", () => {
    renderNotebookPage(appState.currentPage - 1);
  });

  document.getElementById("nextPageBtn").addEventListener("click", () => {
    renderNotebookPage(appState.currentPage + 1);
  });

  document.getElementById("toggleNotebookSizeBtn").addEventListener("click", () => {
    toggleNotebookPresentation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.getElementById("mediaViewerOverlay").classList.contains("open")) {
      closeMediaViewer();
      return;
    }

    if (event.key === "Escape" && appState.notebookExpanded) {
      setNotebookExpanded(false);
    }
  });

  window.addEventListener("resize", scheduleNotebookFit);
  document.addEventListener("fullscreenchange", syncNotebookExpandedState);
  document.addEventListener("webkitfullscreenchange", syncNotebookExpandedState);
}

async function toggleNotebookPresentation() {
  const notebookShell = document.getElementById("notebookShell");
  if (!notebookShell) {
    return;
  }

  if (document.fullscreenElement === notebookShell) {
    try {
      await document.exitFullscreen();
      return;
    } catch (error) {
      console.warn("No se pudo salir de pantalla completa:", error);
    }
  }

  if (notebookShell.requestFullscreen) {
    try {
      await notebookShell.requestFullscreen();
      toggleChat(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    } catch (error) {
      console.warn("No se pudo entrar en pantalla completa nativa:", error);
    }
  }

  setNotebookExpanded(!appState.notebookExpanded, { fallbackOnly: true });
}

function syncNotebookExpandedState() {
  const notebookShell = document.getElementById("notebookShell");
  if (!notebookShell) {
    return;
  }

  const fullscreenActive = document.fullscreenElement === notebookShell;
  setNotebookExpanded(fullscreenActive || notebookShell.classList.contains("is-expanded"), {
    skipFullscreenExit: true
  });
}

function setNotebookExpanded(shouldExpand, options = {}) {
  const { fallbackOnly = false, skipFullscreenExit = false } = options;
  const notebookShell = document.getElementById("notebookShell");
  const toggleBtn = document.getElementById("toggleNotebookSizeBtn");
  const nextState = Boolean(shouldExpand);

  if (!skipFullscreenExit && !nextState && document.fullscreenElement === notebookShell) {
    document.exitFullscreen().catch(() => {});
  }

  appState.notebookExpanded = nextState;
  document.body.classList.toggle("notebook-expanded", nextState);
  notebookShell.classList.toggle("is-expanded", nextState && fallbackOnly);
  toggleBtn.textContent = nextState ? "Salir de pantalla grande" : "Pantalla grande";
  toggleBtn.setAttribute("aria-pressed", String(nextState));

  if (nextState) {
    toggleChat(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    clearNotebookFitStyles();
  }

  scheduleNotebookFit();
}

function scheduleNotebookFit() {
  window.clearTimeout(appState.notebookFitTimer);
  appState.notebookFitTimer = window.setTimeout(updateNotebookFit, 70);
}

function updateNotebookFit() {
  const paperSheet = document.getElementById("paperSheet");
  const paperSheetShell = document.getElementById("paperSheetShell");
  const spreadStage = document.getElementById("spreadStage");
  const notebookShell = document.getElementById("notebookShell");
  const fullscreenActive = document.fullscreenElement === notebookShell;

  if (!paperSheet || !paperSheetShell || !spreadStage) {
    return;
  }

  if (!appState.notebookExpanded && !fullscreenActive) {
    clearNotebookFitStyles();
    return;
  }

  clearNotebookFitStyles();

  const availableWidth = Math.max(0, spreadStage.clientWidth - 24);
  const availableHeight = Math.max(0, spreadStage.clientHeight - 24);
  const preferredWidth = Math.min(Math.max(availableWidth * 1.34, 1900), 2400);

  paperSheetShell.style.width = `${preferredWidth}px`;
  paperSheet.style.width = `${preferredWidth}px`;

  const naturalRect = paperSheet.getBoundingClientRect();
  const naturalWidth = naturalRect.width;
  const naturalHeight = naturalRect.height;

  if (!availableWidth || !availableHeight || !naturalWidth || !naturalHeight) {
    return;
  }

  const scale = Math.min(notebookPresentationMaxScale, availableWidth / naturalWidth, availableHeight / naturalHeight);
  paperSheetShell.style.width = `${naturalWidth * scale}px`;
  paperSheetShell.style.height = `${naturalHeight * scale}px`;
  paperSheet.style.width = `${naturalWidth}px`;
  paperSheet.style.height = `${naturalHeight}px`;
  paperSheet.style.zoom = `${scale}`;
}

function clearNotebookFitStyles() {
  const paperSheet = document.getElementById("paperSheet");
  const paperSheetShell = document.getElementById("paperSheetShell");

  if (!paperSheet || !paperSheetShell) {
    return;
  }

  paperSheetShell.style.width = "";
  paperSheetShell.style.height = "";
  paperSheet.style.width = "";
  paperSheet.style.height = "";
  paperSheet.style.maxWidth = "";
  paperSheet.style.zoom = "";
  paperSheet.style.transform = "";
  paperSheet.style.transformOrigin = "";
}

function openMediaViewer({ title, src, externalUrl }) {
  const overlay = document.getElementById("mediaViewerOverlay");
  const frame = document.getElementById("mediaViewerFrame");
  const titleNode = document.getElementById("mediaViewerTitle");
  const externalLink = document.getElementById("mediaViewerExternalLink");

  titleNode.textContent = title;
  frame.src = src;
  externalLink.href = externalUrl || src;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  toggleChat(false);
}

function openExternalUrl(url) {
  const newWindow = window.open(url, "_blank", "noopener,noreferrer");
  if (newWindow) {
    newWindow.focus?.();
    return true;
  }

  const fallbackLink = document.createElement("a");
  fallbackLink.href = url;
  fallbackLink.target = "_blank";
  fallbackLink.rel = "noopener noreferrer";
  fallbackLink.style.display = "none";
  document.body.appendChild(fallbackLink);
  fallbackLink.click();
  fallbackLink.remove();
  return false;
}

function closeMediaViewer() {
  const overlay = document.getElementById("mediaViewerOverlay");
  const frame = document.getElementById("mediaViewerFrame");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  frame.src = "about:blank";
}

function openLabExperience(path) {
  const targetLab = labData.find((lab) => lab.path === path);
  if (!targetLab) {
    openLabs(path);
    return;
  }

  openMediaViewer({
    title: targetLab.title,
    src: path,
    externalUrl: path
  });
}

function bindNotebookMediaResize(scope) {
  scope.querySelectorAll("img").forEach((image) => {
    if (image.complete) {
      return;
    }

    image.addEventListener("load", scheduleNotebookFit, { once: true });
  });
}

function updateClock() {
  const now = new Date();
  document.getElementById("dateLabel").textContent = new Intl.DateTimeFormat("es-CO", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(now);

  document.getElementById("clockLabel").textContent = new Intl.DateTimeFormat("es-CO", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(now);
}

function getStringCanvasPalette() {
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;

  return {
    primary: read("--accent", "#55e3f3"),
    secondary: read("--accent-alt", "#ff93af"),
    success: read("--accent-success", read("--accent-gold", "#89ee99")),
    gold: read("--accent-gold", "#f6cb74"),
    text: read("--ink", "#eff6ff"),
    soft: read("--ink-soft", "#98a8c0")
  };
}

function setupStringCanvases() {
  const scenes = [
    {
      canvas: document.getElementById("introStringCanvas"),
      label: "intro"
    },
    {
      canvas: document.getElementById("heroStringCanvas"),
      label: "hero"
    }
  ].filter((scene) => scene.canvas);

  if (scenes.length === 0) {
    return;
  }

  const resizeScene = (scene) => {
    const rect = scene.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    scene.width = Math.max(rect.width, 1);
    scene.height = Math.max(rect.height, 1);
    scene.canvas.width = scene.width * dpr;
    scene.canvas.height = scene.height * dpr;
    scene.ctx = scene.canvas.getContext("2d");
    scene.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  scenes.forEach(resizeScene);
  window.addEventListener("resize", () => scenes.forEach(resizeScene));

  const drawScene = (scene, time, palette) => {
    const { ctx, width, height } = scene;
    ctx.clearRect(0, 0, width, height);

    const shellGradient = ctx.createLinearGradient(0, 0, width, height);
    shellGradient.addColorStop(0, palette.primary);
    shellGradient.addColorStop(1, palette.secondary);
    ctx.save();
    ctx.globalAlpha = scene.label === "intro" ? 0.08 : 0.06;
    ctx.fillStyle = shellGradient;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    const margin = 36;
    const usableWidth = width - margin * 2;
    const rows = scene.label === "intro" ? 5 : 4;
    const accentA = scene.label === "intro" ? palette.primary : palette.secondary;
    const accentB = scene.label === "intro" ? palette.secondary : palette.primary;
    const accentC = scene.label === "intro" ? palette.gold : palette.success;

    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.strokeStyle = palette.soft;
    ctx.lineWidth = 2;
    for (let row = 0; row < rows; row += 1) {
      const y = 42 + row * ((height - 84) / Math.max(rows - 1, 1));
      ctx.beginPath();
      ctx.moveTo(margin, y);
      ctx.lineTo(width - margin, y);
      ctx.stroke();
    }
    ctx.restore();

    for (let row = 0; row < rows; row += 1) {
      const y = 42 + row * ((height - 84) / Math.max(rows - 1, 1));
      const baseMode = scene.label === "intro" ? row + 1 : row + 2;
      const mode = Math.min(6, baseMode);
      const amp = 10 + row * 4 + (scene.label === "intro" ? 6 : 2);
      const pulseCenter = (time * 110 + row * 94) % (usableWidth + 160) - 80;
      const pulseWidth = 62 + row * 10;

      ctx.lineWidth = 2;
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.strokeStyle = palette.text;
      ctx.beginPath();
      ctx.moveTo(margin, y);
      ctx.lineTo(width - margin, y);
      ctx.stroke();
      ctx.restore();

      ctx.lineWidth = row === 0 ? 4.5 : 3.2;
      ctx.strokeStyle = row % 3 === 0 ? accentA : row % 3 === 1 ? accentB : accentC;
      ctx.beginPath();

      for (let step = 0; step <= 160; step += 1) {
        const x = margin + (usableWidth * step) / 160;
        const normalized = step / 160;
        const envelope = Math.sin(Math.PI * normalized);
        const standing = Math.sin(Math.PI * mode * normalized) * Math.cos(time * (1.35 + row * 0.18));
        const pulseShape = Math.exp(-((x - margin - pulseCenter) ** 2) / (2 * pulseWidth ** 2));
        const pulse = pulseShape * Math.sin((x / usableWidth) * Math.PI * 6 - time * 4.1);
        const drift = scene.label === "intro" ? pulse * (row === 0 ? 18 : 8) : pulse * 5;
        const yPos = y + standing * envelope * amp + drift;

        if (step === 0) {
          ctx.moveTo(x, yPos);
        } else {
          ctx.lineTo(x, yPos);
        }
      }

      ctx.stroke();

      const waveFill = ctx.createLinearGradient(margin, y - amp, width - margin, y + amp);
      waveFill.addColorStop(0, accentA);
      waveFill.addColorStop(0.5, accentB);
      waveFill.addColorStop(1, accentC);

      ctx.save();
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = waveFill;
      ctx.beginPath();
      ctx.moveTo(margin, y);
      for (let step = 0; step <= 160; step += 1) {
        const x = margin + (usableWidth * step) / 160;
        const normalized = step / 160;
        const envelope = Math.sin(Math.PI * normalized);
        const standing = Math.sin(Math.PI * mode * normalized) * Math.cos(time * (1.35 + row * 0.18));
        const pulseShape = Math.exp(-((x - margin - pulseCenter) ** 2) / (2 * pulseWidth ** 2));
        const pulse = pulseShape * Math.sin((x / usableWidth) * Math.PI * 6 - time * 4.1);
        const drift = scene.label === "intro" ? pulse * (row === 0 ? 18 : 8) : pulse * 5;
        const yPos = y + standing * envelope * amp + drift;
        ctx.lineTo(x, yPos);
      }
      ctx.lineTo(width - margin, y);
      ctx.lineTo(margin, y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = palette.text;
      ctx.beginPath();
      ctx.arc(margin, y, 4.5, 0, Math.PI * 2);
      ctx.arc(width - margin, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = palette.text;
    ctx.font = "600 12px IBM Plex Mono, monospace";
    ctx.fillText(scene.label === "intro" ? "pulso + modos + reflexion" : "modos vivos en la portada", 24, height - 18);
    ctx.restore();
  };

  const animate = (frameTime) => {
    const time = frameTime * 0.001;
    const palette = getStringCanvasPalette();
    scenes.forEach((scene) => drawScene(scene, time, palette));
    window.requestAnimationFrame(animate);
  };

  window.requestAnimationFrame(animate);
}

function setupChat() {
  const chatWindow = document.getElementById("chatWindow");
  const chatCloseBtn = document.getElementById("chatCloseBtn");
  const chatScientistBtn = document.getElementById("chatScientistBtn");
  const chatConfigBtn = document.getElementById("chatConfigBtn");
  const chatCameraBtn = document.getElementById("chatCameraBtn");
  const micBtn = document.getElementById("micBtn");
  const sendChatBtn = document.getElementById("sendChatBtn");
  const chatInput = document.getElementById("chatInput");

  toggleChat(appState.chatOpen);
  setupScientistSelector();

  document.getElementById("chatFab").addEventListener("click", () => toggleChat(true));
  chatCloseBtn.addEventListener("click", () => toggleChat(false));
  chatScientistBtn.addEventListener("click", () => {
    document.getElementById("scientistOverlay").classList.add("open");
  });
  chatConfigBtn.addEventListener("click", () => {
    document.getElementById("chatConfigPanel").classList.toggle("hidden");
  });
  chatCameraBtn.addEventListener("click", openCameraModal);
  micBtn.addEventListener("click", toggleMic);
  sendChatBtn.addEventListener("click", handleChatSend);

  document.getElementById("chatActionNotebook").addEventListener("click", () => {
    appendMessage("Te llevo al cuaderno principal.", "bot");
    openNotebookPage(appState.currentPage);
  });

  document.getElementById("chatActionVideo").addEventListener("click", () => {
    appendMessage("Abro el video guia para que lo veas de inmediato.", "bot");
    openVideoGuide({ direct: true, highlight: true });
  });

  document.getElementById("chatActionLabs").addEventListener("click", () => {
    appendMessage("Abro el laboratorio completo para comparar las simulaciones.", "bot");
    openLabs();
  });

  document.getElementById("chatActionModes").addEventListener("click", () => {
    appendMessage("Abro la animacion de ondas estacionarias.", "bot");
    openLabExperience("ondas-estacionarias-cuerda.html");
  });

  document.getElementById("chatActionSpeed").addEventListener("click", () => {
    appendMessage("Abro el laboratorio de velocidad en la cuerda.", "bot");
    openLabExperience("velocidad-cuerda.html");
  });

  document.getElementById("chatActionHome").addEventListener("click", () => {
    appendMessage("Regreso al mapa general del proyecto.", "bot");
    goHome();
  });

  chatInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleChatSend();
    }
  });

  document.getElementById("saveApiBtn").addEventListener("click", saveChatConfig);
  document.getElementById("removeAttachedImageBtn").addEventListener("click", removeAttachedImage);
  document.getElementById("btnStartCam").addEventListener("click", startCamera);
  document.getElementById("btnCapture").addEventListener("click", capturePhoto);
  document.getElementById("btnUseImage").addEventListener("click", useCameraImage);
  document.getElementById("closeCameraModalBtn").addEventListener("click", closeCameraModal);
  document.getElementById("cameraUploadInput").addEventListener("change", handleImageUpload);
  document.getElementById("chatApiKeyInput").value = appState.apiKey;
  document.getElementById("chatModelInput").value = appState.chatModel;
  setupDraggableChat(chatWindow, document.getElementById("chatDragHandle"));

  document.getElementById("scientistOverlay").addEventListener("click", (event) => {
    if (event.target.id === "scientistOverlay") {
      event.currentTarget.classList.remove("open");
    }
  });

  document.getElementById("cameraModal").addEventListener("click", (event) => {
    if (event.target.id === "cameraModal") {
      closeCameraModal();
    }
  });

  document.getElementById("mediaViewerCloseBtn").addEventListener("click", closeMediaViewer);
  document.getElementById("mediaViewerOverlay").addEventListener("click", (event) => {
    if (event.target.id === "mediaViewerOverlay") {
      closeMediaViewer();
    }
  });
}

function toggleChat(forceState) {
  const nextState = typeof forceState === "boolean" ? forceState : !appState.chatOpen;
  appState.chatOpen = nextState;
  document.getElementById("chatWindow").classList.toggle("open", nextState);

  if (!nextState && appState.recognition) {
    appState.recognition.stop();
  }
}

function saveChatConfig() {
  appState.apiKey = document.getElementById("chatApiKeyInput").value.trim();
  appState.chatModel = document.getElementById("chatModelInput").value.trim() || "gpt-4o-mini";
  localStorage.setItem("cuerdas_tensas_chat_api_key", appState.apiKey);
  localStorage.setItem("cuerdas_tensas_chat_model", appState.chatModel);
  localStorage.setItem("physics_api_key", appState.apiKey);
  localStorage.setItem("physics_api_model", appState.chatModel);
  document.getElementById("chatConfigPanel").classList.add("hidden");
  appendMessage("Configuracion guardada. Si la API responde, usare ese modelo; si no, seguire con la base local.", "bot");
}

function openCameraModal() {
  document.getElementById("cameraModal").classList.remove("hidden");
}

function closeCameraModal() {
  document.getElementById("cameraModal").classList.add("hidden");
  stopCameraStream();
  document.getElementById("cameraStream").classList.add("hidden");
  document.getElementById("cameraPreview").classList.add("hidden");
  document.getElementById("btnStartCam").classList.remove("hidden");
  document.getElementById("btnCapture").classList.add("hidden");
  document.getElementById("btnUseImage").classList.add("hidden");
  document.getElementById("cameraUploadInput").value = "";
}

function stopCameraStream() {
  const stream = document.getElementById("cameraStream").srcObject;
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    document.getElementById("cameraStream").srcObject = null;
  }
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    appendMessage("Este navegador no permite abrir la camara desde la pagina.", "bot");
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const video = document.getElementById("cameraStream");
    video.srcObject = stream;
    video.classList.remove("hidden");
    document.getElementById("cameraPreview").classList.add("hidden");
    document.getElementById("btnStartCam").classList.add("hidden");
    document.getElementById("btnCapture").classList.remove("hidden");
    document.getElementById("btnUseImage").classList.add("hidden");
  } catch (error) {
    appendMessage("No se pudo acceder a la camara. Revisa los permisos del navegador.", "bot");
  }
}

function capturePhoto() {
  const video = document.getElementById("cameraStream");
  if (!video.videoWidth || !video.videoHeight) {
    return;
  }

  const canvas = document.getElementById("cameraCanvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);
  const dataUrl = canvas.toDataURL("image/jpeg");
  stopCameraStream();
  video.classList.add("hidden");
  const preview = document.getElementById("cameraPreview");
  preview.src = dataUrl;
  preview.classList.remove("hidden");
  document.getElementById("btnCapture").classList.add("hidden");
  document.getElementById("btnUseImage").classList.remove("hidden");
}

function handleImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = (loadEvent) => {
    stopCameraStream();
    document.getElementById("cameraStream").classList.add("hidden");
    const preview = document.getElementById("cameraPreview");
    preview.src = String(loadEvent.target?.result || "");
    preview.classList.remove("hidden");
    document.getElementById("btnStartCam").classList.add("hidden");
    document.getElementById("btnCapture").classList.add("hidden");
    document.getElementById("btnUseImage").classList.remove("hidden");
  };
  reader.readAsDataURL(file);
}

function useCameraImage() {
  const preview = document.getElementById("cameraPreview");
  if (!preview.src) {
    return;
  }

  appState.attachedImageBase64 = preview.src;
  document.getElementById("attachedImagePreview").src = preview.src;
  document.getElementById("imagePreviewArea").classList.remove("hidden");
  closeCameraModal();
}

function removeAttachedImage() {
  appState.attachedImageBase64 = null;
  document.getElementById("attachedImagePreview").src = "";
  document.getElementById("imagePreviewArea").classList.add("hidden");
}

function toggleMic() {
  const micBtn = document.getElementById("micBtn");
  const chatInput = document.getElementById("chatInput");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    appendMessage("El reconocimiento de voz no esta disponible en este navegador.", "bot");
    return;
  }

  if (appState.isListening && appState.recognition) {
    appState.recognition.stop();
    return;
  }

  if (appState.recognition) {
    try {
      appState.recognition.abort();
    } catch (error) {
      console.warn("No se pudo reiniciar el reconocimiento:", error);
    }
    appState.recognition = null;
  }

  const recognition = new SpeechRecognition();
  const baseText = chatInput.value.trim();
  let finalTranscript = "";

  recognition.lang = "es-ES";
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    appState.isListening = true;
    micBtn.classList.add("recording");
    micBtn.title = "Haz clic para detener";
  };

  recognition.onresult = (event) => {
    let interimTranscript = "";
    for (let index = 0; index < event.results.length; index += 1) {
      const result = event.results[index];
      if (result.isFinal) {
        finalTranscript += result[0].transcript;
      } else {
        interimTranscript += result[0].transcript;
      }
    }

    const separator = baseText.length > 0 ? " " : "";
    const combined = `${finalTranscript}${interimTranscript}`.trim();
    chatInput.value = baseText + (combined ? separator + combined : "");
  };

  recognition.onerror = (event) => {
    if (event.error === "no-speech" || event.error === "aborted") {
      return;
    }

    console.warn("Error de microfono:", event.error);
    appState.isListening = false;
    micBtn.classList.remove("recording");
    micBtn.title = "Microfono";
  };

  recognition.onend = () => {
    appState.isListening = false;
    micBtn.classList.remove("recording");
    micBtn.title = "Microfono";
    appState.recognition = null;
  };

  appState.recognition = recognition;

  try {
    recognition.start();
  } catch (error) {
    console.warn("No se pudo iniciar el microfono:", error);
    appState.isListening = false;
    micBtn.classList.remove("recording");
    appState.recognition = null;
  }
}

function setupScientistSelector() {
  const selector = document.getElementById("scientistSelector");
  selector.innerHTML = Object.entries(scientists)
    .map(([id, scientist]) => `
      <button
        class="scientist-card ${id === appState.currentScientist ? "is-active" : ""}"
        data-scientist-id="${id}"
        type="button"
        style="--sci-color: ${scientist.color};"
      >
        <span class="sci-portrait-container">
          <span class="sci-ring"></span>
          <img class="sci-img" src="${scientist.image}" alt="${scientist.name}">
        </span>
        <span>
          <h3>${scientist.name}</h3>
          <p>${scientist.summary}</p>
        </span>
      </button>
    `)
    .join("");

  selector.querySelectorAll("[data-scientist-id]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.currentScientist = button.dataset.scientistId;
      localStorage.setItem("cuerdas_tensas_scientist", appState.currentScientist);
      updateScientistUI();
      seedChat();
      selector.querySelectorAll(".scientist-card").forEach((card) => {
        card.classList.toggle("is-active", card.dataset.scientistId === appState.currentScientist);
      });
      document.getElementById("scientistOverlay").classList.remove("open");
      playScientistTransition(getCurrentScientist());
    });
  });
}

function updateScientistUI() {
  const scientist = getCurrentScientist();
  const chatFabImg = document.getElementById("chatFabImg");
  const chatFab = document.getElementById("chatFab");
  const chatAvatar = document.getElementById("chatAvatar");
  const chatName = document.getElementById("chatName");
  const chatHeader = document.getElementById("chatDragHandle");

  chatFabImg.src = chatArt.assistant;
  chatFabImg.alt = "Chatbot del cuaderno";
  chatAvatar.innerHTML = `<img src="${scientist.image}" alt="${scientist.name}">`;
  chatName.textContent = scientist.name;
  chatHeader.style.background = `linear-gradient(135deg, ${scientist.color}2b, rgba(255,255,255,0.05))`;
  chatFab.style.borderColor = scientist.color;
  chatFab.style.boxShadow = `0 18px 48px ${scientist.color}22`;
  chatFab.style.background = `linear-gradient(135deg, ${scientist.color}18, var(--surface-card-strong))`;
}

function playScientistTransition(scientist) {
  const overlay = document.getElementById("cinematicOverlay");
  document.getElementById("cinematicIcon").innerHTML = `<img src="${scientist.image}" alt="${scientist.name}">`;
  document.getElementById("cinematicName").textContent = scientist.name;
  document.getElementById("cinematicQuote").textContent = scientist.quote;
  overlay.classList.add("active");
  window.setTimeout(() => overlay.classList.remove("active"), 1900);
}

function seedChat() {
  const scientist = getCurrentScientist();
  document.getElementById("chatMessages").innerHTML = "";
  appendMessage(
    `${scientist.welcome} Tambien puedo abrir el cuaderno, el video guia, el laboratorio completo o una simulacion concreta como velocidad, reflexion, ondas estacionarias, energia o Fourier.`,
    "bot"
  );
}

async function handleChatSend() {
  const chatInput = document.getElementById("chatInput");
  const message = chatInput.value.trim();
  const hasImageAttachment = Boolean(appState.attachedImageBase64);

  if (!message && !hasImageAttachment) {
    return;
  }

  appendMessage(message || "Imagen adjunta para analizar.", "user");
  chatInput.value = "";
  const loadingId = appendMessage("Pensando sobre el cuaderno...", "bot");
  const context = findRelevantKnowledge(message);

  if (!appState.apiKey) {
    const localReply = buildLocalReply(message, context);
    applyReplyAndCommands(
      loadingId,
      hasImageAttachment
        ? `${localReply}\n\nNota: la imagen quedo adjunta, pero para analizarla necesito una API configurada con vision.`
        : localReply
    );
    removeAttachedImage();
    return;
  }

  try {
    const scientist = getCurrentScientist();
    const userContent = hasImageAttachment
      ? [
          { type: "text", text: message || "Analiza la imagen adjunta en el contexto de cuerdas tensas." },
          { type: "image_url", image_url: { url: appState.attachedImageBase64 } }
        ]
      : message;
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${appState.apiKey}`
      },
      body: JSON.stringify({
        model: appState.chatModel,
        temperature: 0.42,
        max_tokens: 420,
        messages: [
          {
            role: "system",
            content: [
              scientist.prompt,
              "Apoyate primero en el contexto local del cuaderno y de los laboratorios.",
              "Puedes navegar la interfaz solo con estos comandos exactos al final de tu respuesta:",
              "[CMD:view:home]",
              "[CMD:view:notebook]",
              "[CMD:view:notebook:4]",
              "[CMD:view:video]",
              "[CMD:view:labs]",
              "[CMD:lab:velocidad-cuerda.html]",
              "[CMD:lab:reflexion-extremo-fijo.html]",
              "[CMD:lab:ondas-estacionarias-cuerda.html]",
              "[CMD:lab:serie-armonica-cuerda.html]",
              "[CMD:lab:energia-cuerda.html]",
              "[CMD:lab:condiciones-contorno.html]",
              "[CMD:lab:fourier-cuerda.html]",
              "Incluye un solo comando solo si el usuario pide abrir, ir, mostrar o navegar.",
              "Contexto del cuaderno:",
              context.length > 0
                ? context.map((entry) => `- ${entry.title}: ${entry.answer}`).join("\n")
                : "- Usa la estructura general del cuaderno sobre velocidad, ecuacion de onda, modos normales, energia, contorno y Fourier."
            ].join("\n")
          },
          {
            role: "user",
            content: userContent
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`API ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    removeAttachedImage();
    applyReplyAndCommands(loadingId, reply || buildLocalReply(message, context));
  } catch (error) {
    removeAttachedImage();
    applyReplyAndCommands(
      loadingId,
      `${buildLocalReply(message, context)}\n\nNota: la llamada externa fallo, asi que respondi con la base local del cuaderno.`
    );
  }
}

function buildLocalReply(message, context) {
  const scientist = getCurrentScientist();
  const normalized = normalizeText(message);
  const pageRefs = [...new Set(context.map((entry) => notebookPages[entry.pageIndex]?.label).filter(Boolean))];
  const navigationCommand = detectNavigationCommand(normalized, context);

  if (normalized.includes("hola") || normalized.includes("buenas") || normalized.includes("saludos")) {
    return scientist.welcome;
  }

  if (normalized.includes("quien eres") || normalized.includes("quien sos")) {
    return `${scientist.name}: ${scientist.summary} Puedo responder usando el contenido del cuaderno, las formulas base y las simulaciones de esta pagina.`;
  }

  if (navigationCommand) {
    return `${navigationLead(navigationCommand, scientist, context)} [CMD:${navigationCommand}]`;
  }

  if (normalized.includes("resumen") && context.length === 0) {
    return [
      openingByScientist(scientist),
      "El cuaderno explica la rapidez en una cuerda tensa, la ecuacion de onda, la reflexion en extremos fijos, los nodos, los armonicos, la energia, las condiciones de contorno y el papel de Fourier en el timbre.",
      "Si quieres, puedo llevarte a una hoja concreta o a una animacion especifica."
    ].join(" ");
  }

  if (context.length > 0) {
    const body = context
      .slice(0, 2)
      .map((entry) => entry.answer)
      .join(" ");
    const hint = pageRefs.length
      ? ` Si quieres profundizar, abre ${pageRefs.join(" y ")} del cuaderno.`
      : "";
    return `${openingByScientist(scientist)} ${body}${hint}`;
  }

  return [
    openingByScientist(scientist),
    "No encontre una coincidencia clara en la base local, pero puedo ayudarte si reformulas con palabras como tension, mu, ecuacion de onda, nodos, armonicos, potencia, contorno o Fourier."
  ].join(" ");
}

function openingByScientist(scientist) {
  if (scientist.name.includes("Newton")) {
    return "Partamos de la mecanica y de la tension que gobierna la cuerda:";
  }
  if (scientist.name.includes("Hertz")) {
    return "Tomemos la version medible y experimental del fenomeno:";
  }
  if (scientist.name.includes("Einstein")) {
    return "Busquemos la intuicion fisica que conecta los patrones observados:";
  }
  return "Organicemos teoria, medicion y evidencia del sistema:";
}

function detectNavigationCommand(normalized, context) {
  const asksToNavigate =
    normalized.includes("abre") ||
    normalized.includes("abrir") ||
    normalized.includes("ir") ||
    normalized.includes("lleva") ||
    normalized.includes("muestr") ||
    normalized.includes("ver") ||
    normalized.includes("mostrar");

  if (!asksToNavigate) {
    return null;
  }

  if (normalized.includes("inicio") || normalized.includes("home") || normalized.includes("portada")) {
    return "view:home";
  }

  if (normalized.includes("video") || normalized.includes("youtube") || normalized.includes("guia")) {
    return "view:video";
  }

  if (normalized.includes("laboratorio") || normalized.includes("laboratorios") || normalized.includes("animacion") || normalized.includes("simulacion")) {
    return detectSpecificLabCommand(normalized) || "view:labs";
  }

  if (normalized.includes("cuaderno") || normalized.includes("hoja") || normalized.includes("teoria") || normalized.includes("tema")) {
    const firstHit = context[0];
    if (firstHit && Number.isInteger(firstHit.pageIndex)) {
      return `view:notebook:${firstHit.pageIndex}`;
    }
    return "view:notebook";
  }

  return detectSpecificLabCommand(normalized);
}

function detectSpecificLabCommand(normalized) {
  if (normalized.includes("velocidad") || normalized.includes("tension") || normalized.includes("mu")) {
    return "lab:velocidad-cuerda.html";
  }
  if (normalized.includes("reflexion") || normalized.includes("fase")) {
    return "lab:reflexion-extremo-fijo.html";
  }
  if (normalized.includes("estacionaria") || normalized.includes("nodos") || normalized.includes("vientres") || normalized.includes("modos")) {
    return "lab:ondas-estacionarias-cuerda.html";
  }
  if (normalized.includes("armonico") || normalized.includes("fundamental") || normalized.includes("serie armonica")) {
    return "lab:serie-armonica-cuerda.html";
  }
  if (normalized.includes("energia") || normalized.includes("potencia")) {
    return "lab:energia-cuerda.html";
  }
  if (normalized.includes("contorno") || normalized.includes("extremos") || normalized.includes("impares")) {
    return "lab:condiciones-contorno.html";
  }
  if (normalized.includes("fourier") || normalized.includes("timbre") || normalized.includes("espectro")) {
    return "lab:fourier-cuerda.html";
  }
  return null;
}

function navigationLead(command, scientist, context) {
  const contextHint = context[0]?.answer ? ` ${context[0].answer}` : "";

  if (command.startsWith("view:notebook")) {
    return `${openingByScientist(scientist)} Te llevo al cuaderno para que revises la teoria directamente.${contextHint}`;
  }
  if (command === "view:video") {
    return `${openingByScientist(scientist)} Abro el apartado del video guia para pasar de la teoria a una referencia audiovisual del tema.`;
  }
  if (command === "view:labs") {
    return `${openingByScientist(scientist)} Abro el laboratorio completo para comparar todas las animaciones del tema.`;
  }
  if (command === "view:home") {
    return `${openingByScientist(scientist)} Regreso al inicio para que tengas el mapa general del proyecto.`;
  }
  if (command.startsWith("lab:velocidad-cuerda")) {
    return `${openingByScientist(scientist)} Abro el laboratorio de velocidad para ver como cambian $F$, $\\mu$ y la frecuencia fundamental.`;
  }
  if (command.startsWith("lab:reflexion-extremo-fijo")) {
    return `${openingByScientist(scientist)} Voy a la reflexion en extremo fijo para observar la inversion de fase.`;
  }
  if (command.startsWith("lab:ondas-estacionarias-cuerda")) {
    return `${openingByScientist(scientist)} Abro la animacion de ondas estacionarias para ver nodos y vientres.`;
  }
  if (command.startsWith("lab:serie-armonica-cuerda")) {
    return `${openingByScientist(scientist)} Abro la serie armonica para recorrer los modos normales de la cuerda.`;
  }
  if (command.startsWith("lab:energia-cuerda")) {
    return `${openingByScientist(scientist)} Abro el laboratorio de energia y potencia para leer el flujo energetico sobre la cuerda.`;
  }
  if (command.startsWith("lab:condiciones-contorno")) {
    return `${openingByScientist(scientist)} Abro las condiciones de contorno para comparar familias de modos segun los extremos.`;
  }
  return `${openingByScientist(scientist)} Abro la sintesis de Fourier para conectar la vibracion inicial con el espectro armonico.`;
}

function findRelevantKnowledge(message) {
  const normalized = normalizeText(message);
  return knowledgeBase
    .map((entry) => {
      let score = 0;
      entry.keywords.forEach((keyword) => {
        const cleanKeyword = normalizeText(keyword);
        if (normalized.includes(cleanKeyword)) {
          score += cleanKeyword.length > 7 ? 3 : 2;
        }
      });
      if (normalized.includes(normalizeText(entry.title))) {
        score += 4;
      }
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);
}

function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function applyReplyAndCommands(messageId, replyText) {
  const commands = [...replyText.matchAll(/\[CMD:([^\]]+)\]/g)].map((match) => match[1]);
  const cleanReply = replyText.replace(/\s*\[CMD:[^\]]+\]/g, "").trim() || "Listo.";
  updateMessage(messageId, cleanReply);
  commands.forEach((command) => {
    executeChatCommand(command);
  });
}

function executeChatCommand(command) {
  if (command === "view:home") {
    goHome();
    return;
  }
  if (command === "view:video") {
    openVideoGuide({ direct: true, highlight: true });
    return;
  }
  if (command === "view:labs") {
    openLabs();
    return;
  }
  if (command.startsWith("view:notebook")) {
    const parts = command.split(":");
    const pageIndex = Number(parts[2]);
    openNotebookPage(Number.isFinite(pageIndex) ? pageIndex : 0);
    return;
  }
  if (command.startsWith("lab:")) {
    openLabExperience(command.slice(4));
  }
}

function formatChatText(text) {
  return escapeHtml(text)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  };

  return text.replace(/[&<>"']/g, (char) => map[char]);
}

function appendMessage(text, sender) {
  const chatBody = document.getElementById("chatMessages");
  const messageId = `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const wrapper = document.createElement("div");
  wrapper.className = `chat-msg ${sender}`;
  wrapper.id = messageId;
  if (sender === "bot") {
    const scientist = getCurrentScientist();
    wrapper.innerHTML = `
      <div class="msg-avatar">
        <img src="${scientist.image}" alt="${scientist.name}">
      </div>
      <div class="msg-stack">
        <div class="msg-label">${scientist.name}</div>
        <div class="msg-bubble">${formatChatText(text)}</div>
      </div>
    `;
  } else {
    wrapper.innerHTML = `<div class="msg-bubble">${formatChatText(text)}</div>`;
  }
  chatBody.appendChild(wrapper);
  chatBody.scrollTop = chatBody.scrollHeight;
  return messageId;
}

function updateMessage(messageId, newText) {
  const wrapper = document.getElementById(messageId);
  if (!wrapper) {
    return;
  }

  wrapper.querySelector(".msg-bubble").innerHTML = formatChatText(newText);
  document.getElementById("chatMessages").scrollTop = document.getElementById("chatMessages").scrollHeight;
}

function getCurrentScientist() {
  return scientists[appState.currentScientist] || scientists.newton;
}

function setupDraggableChat(widget, header) {
  let dragState = null;

  header.addEventListener("pointerdown", (event) => {
    if (window.innerWidth <= 760 || event.target.closest("button, input, label")) {
      return;
    }

    const rect = widget.getBoundingClientRect();
    widget.style.left = `${rect.left}px`;
    widget.style.top = `${rect.top}px`;
    widget.style.right = "auto";
    widget.style.bottom = "auto";

    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originLeft: rect.left,
      originTop: rect.top
    };

    header.style.cursor = "grabbing";
    header.setPointerCapture(event.pointerId);
  });

  header.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) {
      return;
    }

    const nextLeft = dragState.originLeft + (event.clientX - dragState.startX);
    const nextTop = dragState.originTop + (event.clientY - dragState.startY);
    const safeLeft = Math.max(8, Math.min(window.innerWidth - widget.offsetWidth - 8, nextLeft));
    const safeTop = Math.max(8, Math.min(window.innerHeight - widget.offsetHeight - 8, nextTop));
    widget.style.left = `${safeLeft}px`;
    widget.style.top = `${safeTop}px`;
  });

  const releaseDrag = () => {
    dragState = null;
    header.style.cursor = "grab";
  };

  header.addEventListener("pointerup", releaseDrag);
  header.addEventListener("pointercancel", releaseDrag);
}
