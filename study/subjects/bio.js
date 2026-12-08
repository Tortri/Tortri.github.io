/* =========================================================================
   BIOLOGÍA CELULAR Y GENÉTICA · contenido (bloques de Biología Celular y Genética)
   El esquema de cada tema está explicado al principio de subjects/mates.js.
   Fuentes: diapositivas de los Temas 1–12 (Dpto. Biología Celular, Genética y
   Fisiología, curso 2026-27). Lo marcado como «ampliación» no está en ellas.
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const U = Cuaderno.util;
  const T = [];
  const G = {};
  const ARW = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';

  /* ===================================================================== */
  /*  VISTAZO GENERAL                                                       */
  /* ===================================================================== */
  T.push({
    id: 'vistazo', group: 'general', title: 'La célula eucariota de un vistazo', short: 'La célula de un vistazo',
    sheet: R`
# Compartimentos
| Compartimento | Membranas | Función | Dato |
|---|---|---|---|
| Núcleo | 2 + poros | ADN, transcripción | 3000–4000 poros de 120 nm |
| Nucléolo | ninguna | ARNr y subunidades | 45S → 18S + 5,8S + 28S |
| RE rugoso | 1 + ribosomas | proteínas de secreción y membrana | señal ≥ 8 aa hidrófobos |
| RE liso | 1 | lípidos, esteroides, Ca²⁺, detoxificación | citocromo P450 |
| Golgi | cisternas | modifica, clasifica, envía | cis entra, trans sale; M6P |
| Lisosoma | 1 | digestión | ≈ 40 hidrolasas, pH ≈ 5 |
| Vacuola | 1 (tonoplasto) | digiere, almacena, turgencia | hasta 90 % del volumen |
| Mitocondria | 2 (crestas) | ATP | ADN propio, ≈ 26 ATP/glucosa |
| Cloroplasto | 2 + tilacoides | fotosíntesis | Rubisco, 3 CO₂ → 1 G3P |
| Peroxisoma | 1 | oxidación, detoxificación | oxidasas + catalasa, sin ADN |
# Biomarcadores ambientales
- **Biomarcador**: cambio medible que indica exposición o efecto de un contaminante
- Envoltura y poros alterados → estrés por contaminantes
- Aberraciones cromosómicas y menor índice mitótico en meristemos → **genotoxicidad**
- Más **CYP1A** (P450) en el RE liso de organismos acuáticos → exposición temprana a orgánicos
- Peroxisomas más numerosos y grandes → hidrocarburos, fármacos, tóxicos
- **ADN ambiental** mitocondrial → identificar especies sin capturarlas
- **Blanqueamiento** del coral → calentamiento del océano
~ Nitrificantes en depuradoras · sumideros de carbono por la Rubisco · Gran Oxidación por cianobacterias
`,
    src: 'Síntesis de los Temas 1–4',
    intro: R`Todos los compartimentos de la célula eucariota en una tabla y un mapa, y los <strong>biomarcadores ambientales</strong> que han ido apareciendo en los temas (lo que conecta la biología celular con Ciencias Ambientales).`,
    theory: [
      { t: 'Compartimentos y funciones', h: R`
<div class="tw"><table class="t"><thead><tr><th>Compartimento</th><th>Membranas</th><th>Función principal</th><th>Dato para recordar</th></tr></thead><tbody>
<tr><td>Núcleo</td><td>2 (envoltura con poros)</td><td>Guarda el ADN; transcripción</td><td>3000–4000 poros de 120 nm</td></tr>
<tr><td>Nucléolo</td><td>ninguna</td><td>Fabrica el ARNr y ensambla las subunidades ribosómicas</td><td>45S → 18S + 5,8S + 28S</td></tr>
<tr><td>RE rugoso</td><td>1 (con ribosomas)</td><td>Proteínas de secreción, de membrana y lisosomales; N-glicosilación</td><td>Secuencia señal de ≥ 8 aa hidrófobos</td></tr>
<tr><td>RE liso</td><td>1</td><td>Lípidos, hormonas esteroideas, Ca²⁺, detoxificación</td><td>Citocromo P450 (CYP1A)</td></tr>
<tr><td>Aparato de Golgi</td><td>cisternas</td><td>Modifica, clasifica y envía</td><td>Entrada cis, salida trans; manosa-6-fosfato</td></tr>
<tr><td>Lisosoma</td><td>1</td><td>Digestión</td><td>≈ 40 hidrolasas, pH ≈ 5</td></tr>
<tr><td>Endosoma</td><td>1</td><td>Recibe lo endocitado y lo pasa al lisosoma</td><td>Vía endocítica</td></tr>
<tr><td>Vacuola (plantas)</td><td>1 (tonoplasto)</td><td>Digiere, almacena, turgencia</td><td>Hasta el 90 % del volumen</td></tr>
<tr><td>Mitocondria</td><td>2 (crestas)</td><td>ATP por fosforilación oxidativa</td><td>ADN propio; ≈ 26 ATP/glucosa en la cadena</td></tr>
<tr><td>Cloroplasto</td><td>2 + tilacoides</td><td>Fotosíntesis</td><td>Rubisco; 3 CO₂ → 1 G3P</td></tr>
<tr><td>Peroxisoma</td><td>1</td><td>Oxidaciones y detoxificación</td><td>Oxidasas + catalasa; sin ADN</td></tr>
</tbody></table></div>` },
      { t: 'Biomarcadores ambientales del bloque', h: R`
<p>Un <strong>biomarcador</strong> es un cambio medible en un organismo que indica exposición o efecto de un contaminante. Los que aparecen en los temas:</p>
<div class="tw"><table class="t"><thead><tr><th>Biomarcador</th><th>Dónde</th><th>Qué indica</th><th>Tema</th></tr></thead><tbody>
<tr><td>Alteraciones de la envoltura nuclear y los poros</td><td>Núcleo</td><td>Estrés por exposición a contaminantes</td><td>3</td></tr>
<tr><td>Aberraciones cromosómicas y menor índice mitótico</td><td>Tejido meristemático en crecimiento</td><td>Genotoxicidad en aguas, suelos y efluentes</td><td>3</td></tr>
<tr><td>Aumento de isoformas del citocromo P450 (CYP1A)</td><td>RE liso de organismos acuáticos</td><td>Exposición temprana a contaminantes orgánicos</td><td>3</td></tr>
<tr><td>Más peroxisomas, más grandes y con más enzimas</td><td>Peroxisomas</td><td>Hidrocarburos, fármacos y otros tóxicos</td><td>4</td></tr>
<tr><td>ADN mitocondrial en el ambiente</td><td>Agua o suelo</td><td>Identifica especies (invasoras o amenazadas) sin capturarlas</td><td>4</td></tr>
<tr><td>Blanqueamiento del coral</td><td>Endosimbiosis coral–zooxantelas</td><td>Calentamiento del océano</td><td>4</td></tr>
</tbody></table></div>
<div class="note"><p>Otras conexiones ambientales: las bacterias nitrificantes (quimioautótrofas) eliminan nitrógeno en las depuradoras; bosques, praderas marinas y océanos son sumideros de carbono gracias a la Rubisco; la Gran Oxidación de hace unos 2400 millones de años la causaron las cianobacterias.</p></div>` },
    ],
    map: { t: 'Célula eucariota', c: [
      { t: 'Membrana plasmática', n: 'Mosaico fluido: bicapa de lípidos con proteínas; glucocáliz por fuera.', c: [{ t: 'Lípidos ~50 %' }, { t: 'Proteínas ~50 %' }, { t: 'Glúcidos 2–10 %' }] },
      { t: 'Núcleo', c: [{ t: 'Envoltura con poros', n: 'Su membrana externa continúa con el RE.' }, { t: 'Lámina nuclear' }, { t: 'Cromatina' }, { t: 'Nucléolo → ribosomas' }] },
      { t: 'Sistema de endomembranas', n: 'Conectado por vesículas: vía secretora y vía endocítica.', c: [
        { t: 'RE rugoso', n: 'Recibe proteínas con secuencia señal (SRP).' }, { t: 'RE liso' },
        { t: 'Golgi', n: 'cis → trans; manosa-6-fosfato para los lisosomas.' },
        { t: 'Endosomas → lisosomas' }, { t: 'Vacuola (plantas)' }] },
      { t: 'Orgánulos de la energía', c: [
        { t: 'Mitocondria', n: 'Origen endosimbiótico (α-proteobacteria).' },
        { t: 'Cloroplasto', n: 'Origen endosimbiótico (cianobacteria).' },
        { t: 'Peroxisoma', n: 'No endosimbiótico: nace del RE.' }] },
      { t: 'Citosol', n: 'Ribosomas libres: aquí empiezan todas las proteínas; glucólisis.' },
    ] },
    cards: [
      { f: 'Biomarcador', b: 'Cambio medible en un organismo que indica exposición o efecto de un contaminante.' },
      { f: 'CYP1A como biomarcador', b: 'Su aumento en el RE liso de organismos acuáticos es una señal temprana de exposición a contaminantes orgánicos.' },
      { f: 'Proliferación de peroxisomas', b: 'Más peroxisomas, más grandes y con más enzimas en respuesta a hidrocarburos, fármacos o tóxicos.' },
      { f: 'Índice mitótico y aberraciones cromosómicas', b: 'En meristemos (p. ej. raíz de cebolla) son biomarcadores de genotoxicidad de aguas, suelos y efluentes.' },
      { f: 'ADN ambiental mitocondrial', b: 'Un gen mitocondrial presente en agua o suelo identifica especies sin capturarlas.' },
      { f: 'Blanqueamiento del coral', b: 'Con agua demasiado caliente el coral expulsa sus zooxantelas, pierde el color y puede morir.' },
    ],
    quiz: [
      { q: '¿Qué biomarcador indica exposición temprana a contaminantes orgánicos en peces?', o: ['Aumento de CYP1A en el RE liso', 'Más lisosomas', 'Menos ribosomas', 'Más cloroplastos'], a: 0 },
      { q: 'Las aberraciones cromosómicas en meristemos son biomarcadores de…', o: ['genotoxicidad', 'calentamiento', 'eutrofización', 'radiación UV solamente'], a: 0 },
      { q: '¿Qué orgánulo NO tiene origen endosimbiótico?', o: ['Mitocondria', 'Cloroplasto', 'Peroxisoma', 'Ninguno'], a: 2 },
    ],
    prac: ['organulo', 'destino', 'vf'],
    links: [
      { t: 'Atlas de Histología Vegetal y Animal (Universidad de Vigo) · La célula', u: 'https://mmegias.webs.uvigo.es/5-celulas/4-nucleolo.php', d: 'El atlas que citan las diapositivas: dibujos y micrografías de cada orgánulo, en español. Usa su menú para ir a cada parte.' },
      { t: 'Khan Academy · Estructura de la célula (español)', u: 'https://es.khanacademy.org/science/biology/structure-of-a-cell', d: 'Procariotas, eucariotas y orgánulos con vídeos cortos.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 1 · LA CÉLULA                                                    */
  /* ===================================================================== */
  T.push({
    id: 'celula', group: 'temas', title: 'Tema 1 · La célula, unidad de la vida', short: 'Tema 1 · Introducción',
    sheet: R`
# Niveles de organización
- Átomo → molécula → **célula** → tejido → órgano → sistema → organismo → población → comunidad → ecosistema → biosfera
- **Tejido**: células especializadas + matriz extracelular. Vertebrados: epitelial, conectivo, muscular, nervioso
- **Órgano**: dos o más tejidos · **sistema**: órganos con funciones relacionadas
# Teoría celular
| Año | Quién | Qué |
|---|---|---|
| 1665 | Hooke | celdillas en el corcho: «cells» |
| 1838–39 | Schleiden y Schwann | teoría celular (plantas, animales) |
| 1855 | Virchow | *omnis cellula e cellula* |
| 1889 | Ramón y Cajal | individualidad de la neurona (Nobel 1906) |
> 1) Todo ser vivo está formado por células · 2) la célula es la unidad estructural y funcional · 3) toda célula procede de otra
? «38, 39, 55»: primero las plantas
# Procariota y eucariota
| | Procariota | Eucariota |
|---|---|---|
| Tamaño | ≈ 1 µm | ≈ 10–100 µm |
| Núcleo | no (ADN en el citoplasma) | sí, con envoltura |
| Orgánulos con membrana | no | sí |
| Ejemplos | bacterias, arqueas | animales, plantas, hongos, protistas |
# Biomoléculas: GLiPA
| Familia | Monómero | Función |
|---|---|---|
| Glúcidos | monosacárido | energía, estructura |
| Lípidos | ácido graso + glicerol | reserva, membranas (no son polímeros clásicos) |
| Proteínas | aminoácido (20) | catálisis, estructura, transporte… |
| Ácidos nucleicos | nucleótido | información genética |
- Nucleótido = azúcar de 5 C + fosfato + base · A–T (A–U en ARN), G–C
- ADN: doble hebra, desoxirribosa, timina · ARN: sencilla, ribosa, uracilo
- **ATP**: transportador de energía · bacteria ≈ 70 % agua
# Escalas
- $1\ \text{m}=10^3\ \text{mm}=10^6\ \mu\text{m}=10^9\ \text{nm}$
- Ojo 0,2 mm · células ≈ 20 µm (óptico) · límite del óptico ≈ 200 nm · macromoléculas 2–20 nm y átomos 0,2 nm (electrónico)
`,
    src: 'Diapositivas del Tema 1',
    intro: R`Niveles de organización, historia de la teoría celular, células procariotas y eucariotas, las cuatro familias de biomoléculas y las escalas de tamaño.`,
    theory: [
      { t: 'Niveles de organización', h: R`
<p>Químico (átomos → moléculas) → <strong>celular</strong> → <strong>tisular</strong> → <strong>órgano</strong> → <strong>sistema o aparato</strong> → organismo → población → comunidad → ecosistema → biosfera (el de mayor complejidad).</p>
<ul>
<li><strong>Tejido:</strong> conjunto de células especializadas en la misma función, unidas por cantidades variables de matriz extracelular. Vertebrados: epitelial, conectivo, muscular y nervioso. Plantas: meristemático, epitelial, parénquima, colénquima, xilema y floema.</li>
<li><strong>Órgano:</strong> unidad funcional formada por dos o más tejidos. Vertebrados: riñón, corazón, pulmón, hígado… (la vejiga urinaria tiene epitelio, tejido conectivo y músculo liso). Plantas: raíz, tallo, hoja, flor y fruto.</li>
<li><strong>Aparato o sistema:</strong> órganos con funciones relacionadas. Vertebrados: urinario, digestivo, respiratorio, nervioso… Plantas: dérmico, fundamental y vascular.</li>
</ul>
<div class="mnemo"><p>De menor a mayor: «<strong>A</strong>lgunos <strong>M</strong>ilagros <strong>C</strong>uriosos <strong>T</strong>ienen <strong>O</strong>rigen <strong>S</strong>olo <strong>O</strong>bservando <strong>P</strong>equeñas <strong>C</strong>osas <strong>E</strong>n la <strong>B</strong>iosfera» → átomo, molécula, célula, tejido, órgano, sistema, organismo, población, comunidad, ecosistema, biosfera.</p></div>` },
      { t: 'Historia y teoría celular', h: R`
<div class="tw"><table class="t"><thead><tr><th>Año</th><th>Quién</th><th>Qué</th></tr></thead><tbody>
<tr><td class="num">1590</td><td>Hermanos Jansen</td><td>Primer microscopio rudimentario (5×)</td></tr>
<tr><td class="num">1610</td><td>Malpighi</td><td>Observa «adiposi globuli» con un microscopio elemental</td></tr>
<tr><td class="num">1665</td><td>Robert Hooke</td><td>Ve celdillas en una lámina de corcho (30×) y las llama «cells»</td></tr>
<tr><td class="num">1838–39</td><td>Schleiden (botánico) y Schwann (zoólogo)</td><td>Proponen la teoría celular</td></tr>
<tr><td class="num">1855</td><td>Virchow (médico)</td><td>Toda célula procede de otra célula preexistente</td></tr>
<tr><td class="num">1889</td><td>Santiago Ramón y Cajal</td><td>Demuestra la individualidad de las neuronas: la teoría celular vale para todos los tejidos (Nobel en 1906)</td></tr>
</tbody></table></div>
<div class="key"><p><strong>Teoría celular:</strong> (1) todos los organismos están formados por una o más células; (2) la célula es la unidad estructural y funcional de los seres vivos; (3) toda célula procede de otra célula preexistente.</p></div>
<div class="mnemo"><p>«38, 39, 55»: Schleiden (plantas) 1838, Schwann (animales) 1839, Virchow 1855 («omnis cellula e cellula»). Primero las plantas.</p></div>
<p>El conocimiento avanzó con los instrumentos: microscopio simple (s. XVI–XVII), compuesto (XVI–XVIII), acromático (XIX–XX) y electrónico y de fluorescencia (XX–XXI).</p>` },
      { t: 'Procariota y eucariota', h: R`
<p>La célula es la unidad <strong>estructural, fisiológica y genética</strong> de los seres vivos.</p>
<div class="tw"><table class="t"><thead><tr><th></th><th>Procariota</th><th>Eucariota</th></tr></thead><tbody>
<tr><td>Tamaño</td><td>≈ 1 µm</td><td>≈ 10–100 µm</td></tr>
<tr><td>Núcleo</td><td>No: el ADN está en el citoplasma</td><td>Sí, rodeado de envoltura nuclear</td></tr>
<tr><td>Orgánulos con membrana</td><td>No</td><td>Sí: mitocondrias, RE, Golgi, lisosomas, peroxisomas…</td></tr>
<tr><td>Otras estructuras</td><td>Membrana, pared celular, ribosomas, flagelo</td><td>Citoesqueleto (microtúbulos, filamentos de actina e intermedios), centrosoma, vesículas</td></tr>
<tr><td>Ejemplos</td><td>Bacterias, arqueas</td><td>Animales, plantas, hongos, protistas</td></tr>
</tbody></table></div>` },
      { t: 'Componentes químicos de la vida', h: R`
<p>Las células están hechas de compuestos de carbono. Solo hay <strong>cuatro familias</strong> de moléculas orgánicas pequeñas, precursoras (monómeros) de las macromoléculas:</p>
<div class="tw"><table class="t"><thead><tr><th>Familia</th><th>Monómero</th><th>Polímero</th><th>Función principal</th></tr></thead><tbody>
<tr><td>Glúcidos (azúcares)</td><td>Monosacárido</td><td>Polisacárido (glucógeno; almidón en plantas)</td><td>Energía y estructura</td></tr>
<tr><td>Lípidos</td><td>Ácido graso + glicerol</td><td>Triglicéridos, lípidos de membrana (no son polímeros clásicos)</td><td>Reserva de energía a largo plazo, aislamiento, membranas</td></tr>
<tr><td>Proteínas</td><td>Aminoácido (20 tipos)</td><td>Polipéptido (enlaces peptídicos)</td><td>Catálisis y estructura; también transporte, defensa, señalización</td></tr>
<tr><td>Ácidos nucleicos</td><td>Nucleótido</td><td>ADN y ARN</td><td>Información genética</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Las cuatro familias forman la palabra <strong>GLiPA</strong>: Glúcidos, Lípidos, Proteínas, Ácidos nucleicos.</p></div>
<ul>
<li><strong>Nucleótido</strong> = azúcar de 5 carbonos + grupo fosfato + base nitrogenada. Pares: A–T (A–U en ARN) y G–C.</li>
<li><strong>ADN:</strong> doble hebra, desoxirribosa, timina; almacena la información. <strong>ARN:</strong> hebra sencilla, ribosa, uracilo; transmite y expresa la información.</li>
<li><strong>ATP</strong> (adenosina + tres fosfatos): el principal transportador de energía de la célula.</li>
<li>Una bacteria es ≈ 70 % agua; del 30 % restante, lo más abundante son las proteínas (≈ 15 %) y el ARN (≈ 6 %).</li>
</ul>` },
      { t: 'Escalas de tamaño y de tiempo', h: R`
<div class="tw"><table class="t"><thead><tr><th>Tamaño</th><th>Qué hay</th><th>Cómo se ve</th></tr></thead><tbody>
<tr><td class="num">0,2 mm</td><td>Lo más pequeño visible a simple vista</td><td>Ojo</td></tr>
<tr><td class="num">≈ 20 µm</td><td>Células</td><td>Microscopio óptico</td></tr>
<tr><td class="num">≈ 200 nm</td><td>Límite del microscopio óptico</td><td>Fluorescencia de superresolución</td></tr>
<tr><td class="num">20 – 2 nm</td><td>Macromoléculas</td><td>Microscopio electrónico</td></tr>
<tr><td class="num">0,2 nm</td><td>Átomos</td><td>Microscopio electrónico</td></tr>
</tbody></table></div>
<p>$1\ \text{m}=10^3\ \text{mm}=10^6\ \mu\text{m}=10^9\ \text{nm}$. Cada salto de la tabla es ×10 o ×100.</p>
<p>En el tiempo también hay escalas muy distintas: el ciclo celular dura ≈ 1 hora en <em>E. coli</em> y ≈ 1 día en una célula de mamífero en cultivo.</p>
<h3>Una disciplina integradora</h3>
<p>La biología celular nace de la citología, la fisiología, la bioquímica y la genética; en Ciencias Ambientales incorpora además ecología, botánica, microbiología ambiental y ecotoxicología. La célula es el puente entre el nivel molecular y el de organismo y ecosistema.</p>` },
    ],
    map: { t: 'La célula', c: [
      { t: 'Niveles de organización', c: [{ t: 'Químico → celular → tisular' }, { t: 'Órgano → sistema → organismo' }, { t: 'Población → … → biosfera' }] },
      { t: 'Teoría celular', c: [
        { t: 'Hooke 1665: «cells» en el corcho' },
        { t: 'Schleiden 1838 y Schwann 1839', n: 'Todos los organismos están hechos de células; la célula es la unidad estructural y funcional.' },
        { t: 'Virchow 1855', n: 'Toda célula procede de otra.' },
        { t: 'Ramón y Cajal 1889', n: 'Individualidad de las neuronas; Nobel 1906.' }] },
      { t: 'Tipos de célula', c: [{ t: 'Procariota: ≈ 1 µm, sin núcleo' }, { t: 'Eucariota: 10–100 µm, núcleo y orgánulos' }] },
      { t: 'Biomoléculas (GLiPA)', c: [
        { t: 'Glúcidos: energía y estructura' }, { t: 'Lípidos: reserva y membranas' }, { t: 'Proteínas: catálisis y estructura' },
        { t: 'Ácidos nucleicos: información', n: 'ADN (desoxirribosa, T, doble hebra) y ARN (ribosa, U, hebra sencilla).' }, { t: 'ATP: transportador de energía' }] },
      { t: 'Escalas', c: [{ t: 'Célula ≈ 20 µm' }, { t: 'Límite óptico ≈ 200 nm' }, { t: 'Átomo ≈ 0,2 nm' }] },
    ] },
    cards: [
      { f: 'Postulados de la teoría celular', b: '1) Todos los organismos están formados por una o más células. 2) La célula es la unidad estructural y funcional. 3) Toda célula procede de otra preexistente.' },
      { f: '¿Quién añadió que toda célula procede de otra?', b: 'Virchow, en 1855 («omnis cellula e cellula»).' },
      { f: 'Schleiden y Schwann', b: 'Proponen la teoría celular: Schleiden (botánico, 1838) y Schwann (zoólogo, 1839).', m: '«38, 39, 55»: primero las plantas.' },
      { f: '¿Qué hizo Robert Hooke en 1665?', b: 'Observó celdillas en una lámina de corcho (30×) y las llamó «cells».' },
      { f: '¿Qué aportó Ramón y Cajal?', b: 'Demostró la individualidad de las neuronas (1889): la teoría celular vale para todos los tejidos. Nobel en 1906.' },
      { f: 'Tejido', b: 'Conjunto de células especializadas en la misma función unidas por matriz extracelular.' },
      { f: 'Los 4 tejidos de vertebrados', b: 'Epitelial, conectivo, muscular y nervioso.' },
      { f: 'Tejidos vegetales', b: 'Meristemático, epitelial, parénquima, colénquima, xilema y floema.' },
      { f: 'Órgano', b: 'Unidad funcional formada por dos o más tejidos.' },
      { f: 'Tamaño de procariotas y eucariotas', b: 'Procariota ≈ 1 µm; eucariota ≈ 10–100 µm.' },
      { f: 'Las cuatro familias de biomoléculas', b: 'Glúcidos, lípidos, proteínas y ácidos nucleicos.', m: 'GLiPA.' },
      { f: 'Monómero de las proteínas', b: 'El aminoácido (20 tipos), unidos por enlaces peptídicos.' },
      { f: 'Partes de un nucleótido', b: 'Azúcar de 5 carbonos + grupo fosfato + base nitrogenada.' },
      { f: 'ADN frente a ARN', b: 'ADN: doble hebra, desoxirribosa, timina. ARN: hebra sencilla, ribosa, uracilo.' },
      { f: '¿Qué es el ATP?', b: 'Un nucleótido (adenosina + 3 fosfatos): el principal transportador de energía de la célula.' },
      { f: 'Límite de resolución del microscopio óptico', b: '≈ 200 nm (las células, ≈ 20 µm, se ven bien; las moléculas no).' },
      { f: '¿Por qué los lípidos «no son polímeros clásicos»?', b: 'No son cadenas de monómeros repetidos: se forman a partir de ácidos grasos y glicerol.' },
    ],
    quiz: [
      { q: '¿Quién propuso que toda célula procede de otra célula?', o: ['Hooke', 'Virchow', 'Schwann', 'Malpighi'], a: 1 },
      { q: 'Ramón y Cajal consolidó la teoría celular al demostrar…', o: ['que las plantas tienen células', 'la individualidad de las neuronas', 'la existencia del núcleo', 'el ADN'], a: 1 },
      { q: '¿Cuál NO es un tejido animal básico?', o: ['Epitelial', 'Conectivo', 'Parénquima', 'Nervioso'], a: 2 },
      { q: 'Tamaño típico de una célula procariota', o: ['≈ 1 µm', '≈ 1 nm', '≈ 1 mm', '≈ 100 µm'], a: 0 },
      { q: 'El ARN se diferencia del ADN en que tiene…', o: ['desoxirribosa y timina', 'ribosa y uracilo', 'doble hebra', 'aminoácidos'], a: 1 },
      { q: 'La función principal de los glúcidos es…', o: ['información genética', 'energía y estructura', 'catálisis', 'aislamiento térmico'], a: 1 },
      { q: '¿Qué nivel de organización está entre «tejido» y «sistema»?', o: ['Célula', 'Órgano', 'Organismo', 'Población'], a: 1 },
      { q: 'Las moléculas de 2 nm se observan con…', o: ['lupa', 'microscopio óptico', 'microscopio electrónico', 'a simple vista'], a: 2 },
    ],
    order: [
      { t: 'Niveles de organización (de menor a mayor)', i: ['Molécula', 'Célula', 'Tejido', 'Órgano', 'Sistema', 'Organismo', 'Población', 'Ecosistema'] },
      { t: 'Historia de la teoría celular', i: ['Jansen: primer microscopio (1590)', 'Hooke: «cells» en el corcho (1665)', 'Schleiden y Schwann: teoría celular (1838–39)', 'Virchow: toda célula procede de otra (1855)', 'Ramón y Cajal: individualidad de las neuronas (1889)'] },
    ],
    match: [
      { t: 'Biomolécula y monómero', p: [['Polisacárido', 'Monosacárido'], ['Proteína', 'Aminoácido'], ['Ácido nucleico', 'Nucleótido'], ['Triglicérido', 'Ácido graso + glicerol']] },
      { t: 'Científico y aportación', p: [['Hooke', 'Bautiza las «cells»'], ['Schleiden', 'Teoría celular en plantas'], ['Schwann', 'Teoría celular en animales'], ['Virchow', 'Toda célula viene de otra'], ['Ramón y Cajal', 'Individualidad neuronal']] },
    ],
    prac: ['vf1'],
    links: [
      { t: 'Khan Academy · Introducción a las células (español)', u: 'https://es.khanacademy.org/science/biology/structure-of-a-cell', d: 'Teoría celular, procariotas y eucariotas.' },
      { t: 'Atlas de Histología Vegetal y Animal (Universidad de Vigo)', u: 'https://mmegias.webs.uvigo.es/5-celulas/4-nucleolo.php', d: 'Atlas en español; desde su menú se accede a la introducción a la célula y a cada orgánulo.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 2 · BIOMEMBRANAS                                                 */
  /* ===================================================================== */
  T.push({
    id: 'membranas', group: 'temas', title: 'Tema 2 · Biomembranas', short: 'Tema 2 · Biomembranas',
    sheet: R`
# La biomembrana
- Lámina de ≈ **5 nm**, dinámica y fluida · separa citosol y exterior (u orgánulo)
- Lípidos ≈ 50 % · proteínas ≈ 50 % · glúcidos 2–10 %
- Más proteína si es muy activa (mitocondrial interna, ≈ 25 % lípidos); menos si aísla (mielina, ≈ 80 % lípidos)
> **Mosaico fluido** (Singer y Nicholson, 1972): bicapa fluida con proteínas que se desplazan lateralmente
# Lípidos
- **Anfipáticos**: cabeza hidrófila + colas hidrófobas · el más común, la fosfatidilcolina
- En agua forman micelas o bicapas, que se cierran solas
- Se mueven en su hoja; pasar de una hoja a otra es raro sin enzimas
- **Colesterol**: rellena huecos → bicapa más rígida y menos permeable
- **Glucolípidos**: ceramida + glúcido corto, sin fosfato; en la cara externa
# Fluidez
- Colas **cortas**, dobles enlaces **cis** y **temperatura** alta → más fluida
- Colesterol → menos fluida
- Peces polares: más ácidos grasos insaturados
? Las 4 C: Cortas, Curvadas y Calientes fluyen; el Colesterol las calma
# Asimetría
- Lípidos sintetizados en la **cara citosólica del RE**
- **Escramblasa** (RE): pasa lípidos de una hoja a otra sin preferencia (*scramble*, revolver)
- **Flipasa** (membrana plasmática): lleva PS y PE a la cara citosólica gastando energía (*flip*, dar la vuelta)
# Proteínas y glucocáliz
- Funciones: transporte, receptores, enzimas, anclaje · transmembrana o periféricas
- Azúcares y puentes disulfuro, siempre en la cara **no citosólica** (se añaden en RE y Golgi; el citosol es reductor)
- **Glucocáliz**: azúcares de glucoproteínas y glucolípidos → reconocimiento, protección e hidratación, adhesión
- **Dominios**: movilidad restringida (apical/basolateral) → polaridad
`,
    src: 'Diapositivas del Tema 2 (organización de las biomembranas)',
    intro: R`Composición, modelo del mosaico fluido, lípidos y proteínas de membrana, fluidez, asimetría, glucocáliz y dominios. Las diapositivas recibidas cubren la estructura; el transporte (difusión, transporte activo, endocitosis) se añadirá cuando las tengas.`,
    theory: [
      { t: 'Qué es una biomembrana', h: R`
<ul>
<li>Todas las células y muchos orgánulos están rodeados por membranas: la <strong>plasmática</strong> y las <strong>endomembranas</strong>.</li>
<li>Lámina continua de unos <strong>5 nm</strong> de lípidos y proteínas; estructura <strong>dinámica y fluida</strong>, no una envoltura pasiva.</li>
<li>Es la frontera entre el citosol y el exterior (o entre el citosol y un orgánulo) y permite un interior químicamente distinto, condición esencial para la vida.</li>
<li>Todas comparten la misma organización, pero cada una tiene su composición según su función.</li>
</ul>` },
      { t: 'Composición', h: R`
<div class="tw"><table class="t"><thead><tr><th>Componente</th><th>Proporción</th><th>Función</th></tr></thead><tbody>
<tr><td>Lípidos (fosfolípidos, glucolípidos, colesterol)</td><td class="num">≈ 50 %</td><td>Estructural: forman la bicapa</td></tr>
<tr><td>Proteínas (transmembrana, periféricas)</td><td class="num">≈ 50 %</td><td>Transporte, receptores, enzimas, anclaje</td></tr>
<tr><td>Glúcidos</td><td class="num">2–10 %</td><td>Reconocimiento celular, adhesión, protección</td></tr>
</tbody></table></div>
<p>La proporción lípido/proteína depende de la función: más proteína en membranas muy activas (la <strong>mitocondrial interna</strong>, ≈ 25 % de lípidos) y menos en las aislantes (la <strong>mielina</strong>, ≈ 80 % de lípidos).</p>` },
      { t: 'Modelo del mosaico fluido', h: R`
<p><strong>Singer y Nicholson, 1972.</strong> Una bicapa lipídica fluida y bidimensional con proteínas insertadas o ancladas que se desplazan lateralmente: «mosaico» (proteínas sueltas entre los lípidos) + «fluido» (todo se mueve). Sustituyó al modelo en «sándwich». Hoy se sabe que también hay <strong>dominios</strong> con movilidad restringida.</p>
<figure class="fig"><svg viewBox="0 0 640 230" role="img" aria-label="Bicapa de fosfolípidos con proteínas: transmembrana, periférica y glucoproteína con su cadena de azúcares hacia fuera">
<g font-size="12" fill="currentColor"><text x="10" y="22">Espacio extracelular</text><text x="10" y="222">Citosol</text></g>
${(() => { let s = ''; for (let x = 22; x < 630; x += 18) { if (x > 214 && x < 290) continue; if (x > 420 && x < 470) continue; s += '<circle cx="' + x + '" cy="72" r="7" class="flsoft stac"/><line x1="' + (x - 3) + '" y1="79" x2="' + (x - 3) + '" y2="112" stroke="currentColor" stroke-opacity=".55"/><line x1="' + (x + 3) + '" y1="79" x2="' + (x + 3) + '" y2="112" stroke="currentColor" stroke-opacity=".55"/>' + '<circle cx="' + x + '" cy="168" r="7" class="flsoft stac"/><line x1="' + (x - 3) + '" y1="161" x2="' + (x - 3) + '" y2="128" stroke="currentColor" stroke-opacity=".55"/><line x1="' + (x + 3) + '" y1="161" x2="' + (x + 3) + '" y2="128" stroke="currentColor" stroke-opacity=".55"/>'; } return s; })()}
<rect x="222" y="52" width="62" height="136" rx="22" class="fl1" fill-opacity=".85"/>
<path d="M253,52 L253,34 M253,34 L242,24 M253,34 L264,22 M264,22 L272,12" stroke="currentColor" stroke-width="2" fill="none"/>
<g class="fl2"><circle cx="242" cy="24" r="4"/><circle cx="264" cy="22" r="4"/><circle cx="272" cy="12" r="4"/></g>
<rect x="428" y="56" width="36" height="128" rx="14" class="fl1" fill-opacity=".85"/>
<ellipse cx="560" cy="194" rx="34" ry="14" class="fl3" fill-opacity=".9"/>
<g font-size="11.5" fill="currentColor"><text x="292" y="22">glucoproteína (azúcares fuera)</text><text x="472" y="46">proteína transmembrana</text><text x="514" y="222" text-anchor="end">periférica</text><text x="20" y="124" class="fmut">≈ 5 nm</text></g>
</svg><figcaption>Cabezas polares (círculos) hacia el agua y colas hidrófobas hacia dentro. Las cadenas de azúcares siempre quedan en la cara no citosólica.</figcaption></figure>` },
      { t: 'Fosfolípidos y fluidez', h: R`
<ul>
<li><strong>Anfipáticos:</strong> cabeza hidrófila (con el grupo fosfato) y dos colas hidrófobas (dos ácidos grasos unidos al glicerol). El más común en animales y plantas es la <strong>fosfatidilcolina</strong> (cabeza de colina + fosfato).</li>
<li>En agua, según su forma, forman <strong>micelas</strong> o <strong>bicapas</strong>; las bicapas se cierran espontáneamente formando compartimentos.</li>
<li>Los fosfolípidos se mueven dentro de su hoja (difusión lateral, rotación, flexión de las colas); pasar de una hoja a la otra es raro sin ayuda de enzimas.</li>
</ul>
<h3>¿De qué depende la fluidez?</h3>
<ul>
<li><strong>Longitud</strong> de las colas: más cortas → más fluida.</li>
<li><strong>Dobles enlaces cis</strong> (insaturaciones): más dobles enlaces → colas dobladas que empaquetan peor → más fluida.</li>
<li><strong>Temperatura:</strong> a más temperatura, más fluidez. Los peces de aguas polares aumentan sus ácidos grasos insaturados para no «congelar» sus membranas.</li>
</ul>
<div class="mnemo"><p><strong>Las 4 C:</strong> colas <strong>C</strong>ortas, <strong>C</strong>urvadas (cis) y <strong>C</strong>alientes fluyen más; el <strong>C</strong>olesterol las calma (endurece la bicapa).</p></div>` },
      { t: 'Colesterol y glucolípidos', h: R`
<ul>
<li><strong>Colesterol:</strong> esterol con anillos, un grupo OH polar y una cola corta. Rellena los huecos entre fosfolípidos: <strong>endurece</strong> la bicapa, la hace <strong>menos flexible y menos permeable</strong>. Soporte estructural y regulación de sus propiedades.</li>
<li><strong>Glucolípidos:</strong> una <strong>ceramida</strong> (esfingosina + ácido graso) + un glúcido de cadena corta; <strong>sin grupo fosfato</strong>. Están en la cara <strong>externa</strong> de la membrana plasmática (en el RE y el Golgi, en la cara interna, la del lumen). Funciones: reconocimiento celular y molecular, adhesión, hidratación y protección.</li>
<li>Todos los lípidos de membrana son <strong>anfipáticos</strong>.</li>
</ul>` },
      { t: 'Asimetría y síntesis de los lípidos', h: R`
<p>Las dos hojas tienen <strong>composición distinta</strong>, lo que permite funciones de señalización propias en cada cara.</p>
<ul>
<li>Los lípidos se sintetizan en la <strong>cara citosólica del RE</strong> (p. ej. la fosfatidilcolina, vía CDP-colina; otras cabezas: etanolamina, serina, inositol).</li>
<li>La <strong>escramblasa</strong> (RE) los pasa de una hoja a otra sin preferencia, para que crezcan las dos.</li>
<li>La <strong>flipasa</strong> (membrana plasmática) transloca <strong>activamente</strong> fosfatidilserina y fosfatidiletanolamina hacia la cara citosólica: crea la asimetría.</li>
</ul>
<div class="mnemo"><p><em>Scramble</em> = revolver (como los huevos revueltos): la escramblasa mezcla. <em>Flip</em> = dar la vuelta: la flipasa gira lípidos concretos hacia dentro, gastando energía.</p></div>` },
      { t: 'Proteínas de membrana y glucocáliz', h: R`
<ul>
<li>Segundo componente clave; responsables de las funciones específicas: <strong>transportadoras, estructurales (anclaje), receptoras y enzimas</strong>.</li>
<li>Son anfipáticas y se asocian a la bicapa de distintas formas: transmembrana (atraviesan la bicapa) o periféricas (unidas por un lado).</li>
<li>Asimetría proteica: las cadenas de azúcares (glicosilación) y los <strong>puentes disulfuro</strong> están siempre en la cara <strong>no citosólica</strong>, porque se añaden en el RE y el Golgi, y el citosol, al ser <strong>reductor</strong>, impide los puentes disulfuro.</li>
</ul>
<p>El <strong>glucocáliz</strong> es la capa de carbohidratos que recubre la superficie externa: cadenas de azúcares de glucoproteínas y glucolípidos (y glucoproteínas secretadas que se quedan pegadas). Funciones: reconocimiento celular y molecular; lubricación, hidratación y protección; adhesión celular.</p>
<h3>Dominios de membrana</h3>
<p>Aunque las proteínas pueden moverse por la bicapa, a veces su movilidad está <strong>restringida</strong>. Así existen regiones especializadas (en un epitelio, la membrana <strong>apical</strong> y la <strong>basolateral</strong>) que dan a la célula <strong>polaridad</strong> estructural y funcional.</p>` },
    ],
    map: { t: 'Biomembranas', c: [
      { t: 'Concepto', c: [{ t: 'Plasmática y endomembranas' }, { t: '≈ 5 nm, dinámica y fluida' }, { t: 'Frontera: interior distinto' }] },
      { t: 'Composición', c: [{ t: 'Lípidos ≈ 50 %' }, { t: 'Proteínas ≈ 50 %' }, { t: 'Glúcidos 2–10 %' }, { t: 'Mielina 80 % lípidos; mitocondria interna 25 %' }] },
      { t: 'Mosaico fluido (1972)', n: 'Singer y Nicholson; sustituye al modelo en sándwich; hay dominios.' },
      { t: 'Lípidos', c: [
        { t: 'Fosfolípidos anfipáticos', n: 'Cabeza con fosfato + dos colas. Fosfatidilcolina, el más común.' },
        { t: 'Fluidez: las 4 C', n: 'Cortas, curvadas (cis) y calientes fluyen; el colesterol endurece.' },
        { t: 'Colesterol: endurece, menos permeable' },
        { t: 'Glucolípidos: ceramida + azúcar', n: 'Sin fosfato; en la cara externa.' },
        { t: 'Asimetría', n: 'Síntesis en la cara citosólica del RE; escramblasa mezcla; flipasa crea asimetría.' }] },
      { t: 'Proteínas', c: [{ t: 'Transporte, receptores, enzimas, anclaje' }, { t: 'Azúcares y S–S en la cara no citosólica' }, { t: 'Glucocáliz' }, { t: 'Dominios: apical / basolateral' }] },
    ] },
    cards: [
      { f: 'Grosor de una biomembrana', b: '≈ 5 nm.' },
      { f: 'Composición aproximada de una membrana', b: 'Lípidos ≈ 50 %, proteínas ≈ 50 %, glúcidos 2–10 %.' },
      { f: '¿Por qué la mielina tiene ≈ 80 % de lípidos?', b: 'Es una membrana aislante, con poca actividad: necesita pocas proteínas.' },
      { f: '¿Por qué la membrana mitocondrial interna tiene solo ≈ 25 % de lípidos?', b: 'Es muy activa (cadena respiratoria, ATP sintasa): está llena de proteínas.' },
      { f: 'Modelo del mosaico fluido', b: 'Singer y Nicholson (1972): bicapa fluida con proteínas que se desplazan lateralmente.' },
      { f: 'Molécula anfipática', b: 'Con una parte hidrófila y otra hidrófoba. Todos los lípidos de membrana lo son.' },
      { f: 'Fosfolípido más común', b: 'La fosfatidilcolina.' },
      { f: 'Factores que aumentan la fluidez', b: 'Colas más cortas, más dobles enlaces cis y más temperatura.', m: 'Las 4 C: Cortas, Curvadas, Calientes… y el Colesterol las calma.' },
      { f: '¿Cómo se adaptan los peces de aguas polares?', b: 'Aumentan los ácidos grasos insaturados de sus membranas para mantener la fluidez.' },
      { f: 'Efecto del colesterol', b: 'Rellena huecos: endurece la bicapa, la hace menos flexible y menos permeable.' },
      { f: 'Glucolípido', b: 'Ceramida (esfingosina + ácido graso) + glúcido corto; sin fosfato.' },
      { f: '¿En qué cara están los glucolípidos?', b: 'En la externa de la membrana plasmática (en RE y Golgi, en la del lumen).' },
      { f: '¿Dónde se sintetizan los lípidos de membrana?', b: 'En la cara citosólica de la membrana del RE.' },
      { f: 'Escramblasa', b: 'Enzima del RE que pasa lípidos de una hoja a otra sin preferencia.', m: 'Scramble = revolver.' },
      { f: 'Flipasa', b: 'Enzima de la membrana plasmática que lleva activamente fosfatidilserina y fosfatidiletanolamina a la cara citosólica.', m: 'Flip = dar la vuelta.' },
      { f: 'Cuatro funciones de las proteínas de membrana', b: 'Transporte, receptores, enzimas y anclaje (estructurales).' },
      { f: '¿Por qué los puentes disulfuro están en la cara no citosólica?', b: 'Se forman en el RE/Golgi y el citosol es reductor, lo que impide su formación.' },
      { f: 'Glucocáliz', b: 'Capa de carbohidratos de glucoproteínas y glucolípidos en la cara externa: reconocimiento, protección/hidratación y adhesión.' },
      { f: 'Dominios de membrana', b: 'Regiones con movilidad restringida (apical y basolateral) que dan polaridad a la célula.' },
    ],
    quiz: [
      { q: '¿Qué hace el colesterol en la bicapa?', o: ['La hace más fluida y permeable', 'La endurece y la hace menos permeable', 'Forma canales', 'Rompe la bicapa'], a: 1 },
      { q: '¿Qué membrana tiene más proporción de lípidos?', o: ['Mitocondrial interna', 'Mielina', 'Plasmática de eritrocito', 'Nuclear'], a: 1 },
      { q: 'Más dobles enlaces cis en las colas hacen la membrana…', o: ['más fluida', 'más rígida', 'más gruesa', 'impermeable'], a: 0 },
      { q: 'Los glucolípidos carecen de…', o: ['ácido graso', 'grupo fosfato', 'glúcido', 'esfingosina'], a: 1 },
      { q: '¿Quién propuso el modelo del mosaico fluido?', o: ['Watson y Crick', 'Singer y Nicholson', 'Schleiden y Schwann', 'Hooke'], a: 1 },
      { q: 'Los lípidos de membrana se sintetizan en…', o: ['la cara del lumen del RE', 'la cara citosólica del RE', 'el Golgi', 'la membrana plasmática'], a: 1 },
      { q: 'La flipasa…', o: ['mezcla lípidos sin preferencia', 'lleva PS y PE a la cara citosólica gastando energía', 'sintetiza colesterol', 'añade azúcares'], a: 1 },
      { q: 'Las cadenas de azúcares de las glucoproteínas están…', o: ['en la cara citosólica', 'en la cara no citosólica', 'dentro de la bicapa', 'en ambas caras'], a: 1 },
      { q: 'La polaridad de una célula epitelial se debe a…', o: ['dominios de membrana con movilidad restringida', 'la falta de proteínas', 'el colesterol', 'la pared celular'], a: 0 },
      { q: 'La proporción de glúcidos en una membrana es de…', o: ['2–10 %', '≈ 50 %', '≈ 80 %', '< 0,1 %'], a: 0 },
    ],
    match: [{ t: 'Componente y característica', p: [['Fosfatidilcolina', 'Fosfolípido más común'], ['Colesterol', 'Endurece la bicapa'], ['Glucolípido', 'Ceramida + azúcar, sin fosfato'], ['Escramblasa', 'Mezcla las dos hojas (RE)'], ['Flipasa', 'Crea asimetría gastando energía'], ['Glucocáliz', 'Capa de azúcares externa']] }],
    prac: ['vf2'],
    links: [
      { t: 'Atlas de Histología Vegetal y Animal · Membrana celular', u: 'https://mmegias.webs.uvigo.es/5-celulas/3-membrana_celular.php', d: 'Lípidos, proteínas, glucocáliz y dominios con buenos dibujos.' },
      { t: 'Khan Academy · Membranas y transporte (español)', u: 'https://es.khanacademy.org/science/biology/membranes-and-transport', d: 'Mosaico fluido, fluidez y (para cuando toque) transporte.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 3 · COMPARTIMENTACIÓN INTRACELULAR                               */
  /* ===================================================================== */
  T.push({
    id: 'compartimentos', group: 'temas', title: 'Tema 3 · Compartimentación intracelular', short: 'Tema 3 · Compartimentos',
    sheet: R`
# Núcleo
- Protege el ADN y separa transcripción (núcleo) y traducción (citosol): control extra
- **Envoltura**: doble membrana (la externa sigue con el RE) + poros + lámina
- **Poro**: 3000–4000 por núcleo, ≈ 30 nucleoporinas (simetría 8), 120 nm, ≈ 1000 moléculas/s; pasivo hasta ≈ 40 kDa
- **NLS** → importinas meten · exportinas sacan · **Ran-GTP** da la energía
- **Lámina**: filamentos intermedios; se fosforila → envoltura fuera en la mitosis
- Eucromatina laxa y activa · heterocromatina compacta y silenciada · **nucleosoma**: octámero de histonas + ADN
# Del ADN a la proteína
- Transcripción → maduración (caperuza, poli-A, sin intrones) → poros → traducción
? «Sombrero, cola y tijera»
- **Nucléolo** (sin membrana): centro fibrilar (NOR) · fibrilar denso (pre-ARNr 45S) · granular (ensamblaje)
- 40S = 18S · 60S = 28S + 5,8S + 5S → 80S (los S no se suman)
# Tráfico de proteínas
- Todas empiezan en ribosomas citosólicos; la **señal** decide el destino (necesaria y suficiente)
- Poros (núcleo) · translocadores (RE, mitocondria, cloroplasto, peroxisoma) · vesículas
? Puerta, túnel y autobús
- Señal del RE: ≥ 8 aminoácidos hidrófobos · **SRP**: reconoce → lleva al receptor → suelta → se recicla
- Soluble: pasa entera y la señal se corta · transmembrana: **secuencia de detención** que se queda en la bicapa
- **N-glucosilación** en asparagina (N): protege, pliega y sirve de etiqueta
# RE y Golgi
- **RE rugoso**: proteínas de secreción, membrana y lisosomas
- **RE liso**: lípidos, triglicéridos, hormonas esteroideas, glucogenólisis (glucosa-6-fosfatasa), Ca²⁺, detoxificación (P450)
? «Los Tristes Hígados Guardan Calcio y Desintoxican»
- **Golgi**: cis entra (del RE) → trans sale; glucosila, pone **M6P**, sulfata, clasifica; en plantas, pectinas y hemicelulosas
- Vía secretora RE → Golgi → membrana o lisosoma · vía endocítica membrana → endosoma → lisosoma
- Cubiertas: COPII (RE → Golgi), COPI (vuelta), clatrina (membrana y trans Golgi)
# Lisosomas y vacuolas
- ≈ 40 hidrolasas ácidas, **pH ≈ 5** (bomba de H⁺); roto, apenas digiere (citosol pH 7,2)
- Enzimas: RE rugoso → M6P en el Golgi → receptor en el trans Golgi → endosomas → lisosomas
- Entradas: endocitosis (líquido), fagocitosis (partículas), autofagia (orgánulos propios)
- **Vacuola** vegetal: tonoplasto, hasta 90 % del volumen, digiere, almacena, **turgencia**
`,
    src: 'Diapositivas del Tema 3',
    intro: R`El núcleo (envoltura, poros, lámina, cromatina y nucléolo), el camino del ADN a la proteína, cómo viaja cada proteína a su sitio y el sistema de endomembranas: RE, Golgi, vesículas, lisosomas, endosomas y vacuolas.`,
    theory: [
      { t: 'Una célula dividida en compartimentos', h: R`
<ul>
<li>La célula eucariota está subdividida en <strong>compartimentos rodeados de membrana</strong> (orgánulos).</li>
<li>Cada uno tiene una <strong>función determinada</strong>, con sus propias enzimas y moléculas.</li>
<li>Los compartimentos están <strong>conectados</strong> entre sí: por poros, por translocadores y por vesículas (lo verás en este tema).</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Compartimento (hepatocito)</th><th>% del volumen celular</th><th>Número por célula</th></tr></thead><tbody>
<tr><td>Citosol</td><td class="num">54</td><td class="num">1</td></tr>
<tr><td>Mitocondrias</td><td class="num">22</td><td class="num">≈ 1700</td></tr>
<tr><td>RE rugoso</td><td class="num">9</td><td class="num">1</td></tr>
<tr><td>RE liso y Golgi</td><td class="num">6</td><td class="num">—</td></tr>
<tr><td>Núcleo</td><td class="num">6</td><td class="num">1</td></tr>
<tr><td>Peroxisomas</td><td class="num">1</td><td class="num">≈ 400</td></tr>
<tr><td>Lisosomas</td><td class="num">1</td><td class="num">≈ 300</td></tr>
<tr><td>Endosomas</td><td class="num">1</td><td class="num">≈ 200</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Más de la <strong>mitad</strong> de la célula es citosol y casi una <strong>cuarta parte</strong> son mitocondrias (un hepatocito gasta mucha energía). El RE cuenta como «1» porque todas sus cisternas están conectadas en un único compartimento.</p></div>` },
      { t: 'El núcleo', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Procariota</th><th>Eucariota</th></tr></thead><tbody>
<tr><td>Diámetro</td><td>≈ 1 µm</td><td>≈ 10–100 µm</td></tr>
<tr><td>Núcleo</td><td>No</td><td>Sí, de forma, posición, tamaño y número variables según la célula</td></tr>
</tbody></table></div>
<div class="key"><p>Encerrar el ADN en un núcleo aporta dos ventajas: <strong>protege la integridad del ADN</strong> y añade un <strong>punto de control extra</strong> a la expresión génica, porque separa la transcripción (núcleo) de la traducción (citosol).</p></div>
<p>Partes: <strong>envoltura nuclear</strong> perforada por <strong>poros</strong>, <strong>lámina nuclear</strong>, <strong>cromatina</strong> (eucromatina y heterocromatina) y <strong>nucléolo</strong>.</p>
<figure class="fig"><svg class="wide" viewBox="0 0 720 310" role="img" aria-label="Núcleo: envoltura de dos membranas atravesada por poros, con la membrana externa continua con el retículo endoplasmático rugoso; lámina bajo la envoltura; heterocromatina en la periferia, eucromatina laxa y nucléolo sin membrana">
<text x="16" y="28" font-size="12" class="fmut">citosol</text>
<path d="M416.85,148.58 A118,118 0 1 1 409.4,120.8 C450,109 500,105 540,109 A16,16 0 0 1 540,141 C500,145 450,155 416.85,148.58 Z" class="flsoft" stroke="currentColor" stroke-width="1.6"/>
<circle cx="300" cy="165" r="108" class="flsurf" stroke="currentColor" stroke-width="1.6"/>
<circle cx="300" cy="165" r="104" fill="none" class="st3" stroke-width="3"/>
<g fill="currentColor" fill-opacity=".45">
<ellipse rx="16" ry="6" transform="translate(229.5 224.1) rotate(230)"/>
<ellipse rx="16" ry="6" transform="translate(208.4 157) rotate(275)"/>
<ellipse rx="16" ry="6" transform="translate(240.9 94.5) rotate(320)"/>
<ellipse rx="16" ry="6" transform="translate(365.1 230.1) rotate(135)"/>
<ellipse rx="16" ry="6" transform="translate(284 255.6) rotate(190)"/>
<ellipse rx="16" ry="6" transform="translate(379.7 119) rotate(60)"/>
</g>
<path d="M245,140 q6,-8 12,0 t12,0 t12,0 t12,0 M252,182 q6,-8 12,0 t12,0 t12,0 M300,108 q6,-8 12,0 t12,0 t12,0" fill="none" stroke="currentColor" stroke-opacity=".4"/>
<circle cx="325" cy="185" r="28" class="fl2" fill-opacity=".85"/>
<g class="flsurf" fill-opacity=".9"><circle cx="316" cy="178" r="5"/><circle cx="334" cy="195" r="4"/></g>
<g class="flac">
<rect x="-9" y="-5" width="18" height="10" rx="3" transform="translate(397.9 221.5) rotate(30)"/>
<rect x="-9" y="-5" width="18" height="10" rx="3" transform="translate(329.2 274.2) rotate(75)"/>
<rect x="-9" y="-5" width="18" height="10" rx="3" transform="translate(243.5 262.9) rotate(120)"/>
<rect x="-9" y="-5" width="18" height="10" rx="3" transform="translate(190.9 194.2) rotate(165)"/>
<rect x="-9" y="-5" width="18" height="10" rx="3" transform="translate(202.1 108.5) rotate(210)"/>
<rect x="-9" y="-5" width="18" height="10" rx="3" transform="translate(270.8 55.9) rotate(255)"/>
<rect x="-9" y="-5" width="18" height="10" rx="3" transform="translate(356.5 67.1) rotate(300)"/>
</g>
<g fill="currentColor"><circle cx="321.4" cy="43.9" r="3"/><circle cx="387" cy="78" r="3"/><circle cx="415.6" cy="207.1" r="3"/><circle cx="441" cy="103" r="3"/><circle cx="475" cy="98.5" r="3"/><circle cx="508" cy="97" r="3"/><circle cx="508.6" cy="150" r="3"/><circle cx="476" cy="154" r="3"/><circle cx="444.5" cy="156" r="3"/></g>
<g font-size="12.5" fill="currentColor">
<text x="180" y="86" text-anchor="end">Poro nuclear</text>
<text x="180" y="150" text-anchor="end">Heterocromatina</text>
<text x="180" y="166" text-anchor="end" font-size="11" class="fmut">(compacta, inactiva)</text>
<text x="180" y="240" text-anchor="end">Lámina nuclear</text>
<text x="252" y="128" font-size="11" class="fmut">eucromatina (laxa)</text>
<text x="436" y="196">Nucléolo (sin membrana)</text>
<text x="436" y="262">Envoltura nuclear:</text>
<text x="436" y="278" font-size="11" class="fmut">dos membranas + poros + lámina</text>
<text x="562" y="120">RE rugoso</text>
<text x="562" y="136" font-size="11" class="fmut">su membrana continúa</text>
<text x="562" y="151" font-size="11" class="fmut">con la nuclear externa</text>
</g>
<g stroke="currentColor" stroke-width="1" fill="none">
<line x1="184" y1="90" x2="196" y2="103"/><line x1="184" y1="153" x2="200" y2="156"/><line x1="184" y1="236" x2="208" y2="219"/>
<line x1="432" y1="192" x2="354" y2="187"/><line x1="432" y1="258" x2="370" y2="262"/>
</g>
</svg><figcaption>Las dos membranas de la envoltura delimitan un espacio que es el mismo que el interior del RE (mismo color). Los poros la atraviesan y la lámina la sostiene por dentro.</figcaption></figure>` },
      { t: 'Envoltura nuclear y poros', h: R`
<ul>
<li>Rodea al ADN. Es un sistema de <strong>doble membrana</strong> (interna y externa); la <strong>membrana externa se continúa con la del RE</strong>.</li>
<li>Envoltura nuclear = las dos bicapas + los poros + la lámina nuclear.</li>
<li>No es una barrera impermeable: los <strong>poros</strong> permiten un tráfico <strong>bidireccional</strong> entre citosol y núcleo.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Complejo del poro nuclear</th><th>Dato</th></tr></thead><tbody>
<tr><td>Poros por núcleo</td><td class="num">3000–4000</td></tr>
<tr><td>Densidad</td><td class="num">40–60 poros/µm²</td></tr>
<tr><td>Proteínas</td><td>≈ 30 nucleoporinas, en estructura octomérica (simetría de 8)</td></tr>
<tr><td>Diámetro</td><td class="num">120 nm</td></tr>
<tr><td>Flujo</td><td>≈ 1000 macromoléculas por segundo, en los dos sentidos</td></tr>
<tr><td>Paso pasivo</td><td>Hasta ≈ 40 kDa; las proteínas mayores necesitan transporte activo con transportadores</td></tr>
</tbody></table></div>
<h3>Transporte regulado por los poros</h3>
<ol class="steps-list">
<li><strong>Importación:</strong> la <strong>NLS</strong> (secuencia de localización nuclear) de la proteína es reconocida por las <strong>importinas</strong>, que la llevan a través del poro.</li>
<li><strong>Exportación:</strong> las <strong>exportinas</strong> hacen el proceso inverso, reconociendo señales de exportación distintas de la NLS.</li>
<li><strong>Reciclaje:</strong> tras soltar su carga, el receptor vuelve al citosol para empezar otro ciclo.</li>
<li><strong>Energía:</strong> el transporte activo lo impulsa la hidrólisis de <strong>GTP</strong> mediada por la proteína <strong>Ran</strong>.</li>
</ol>
<div class="mnemo"><p>La <strong>NLS</strong> es el billete de entrada. Las <strong>im</strong>portinas meten (<em>in</em>), las <strong>ex</strong>portinas sacan (<em>exit</em>) y <strong>Ran</strong> pone el motor: sin GTP no hay transporte activo.</p></div>
<div class="eco"><p>Las alteraciones de la envoltura nuclear y de los poros son un <strong>biomarcador citológico</strong> de estrés por exposición a contaminantes.</p></div>` },
      { t: 'Lámina nuclear y cromatina', h: R`
<ul>
<li><strong>Lámina nuclear:</strong> red de <strong>filamentos intermedios</strong> (láminas) bajo la membrana interna. Sostiene la envoltura y ancla los poros y la cromatina.</li>
<li>En la <strong>mitosis</strong>, la <strong>fosforilación</strong> despolimeriza las láminas y la envoltura se desarma; la <strong>desfosforilación</strong> las vuelve a polimerizar y la envoltura se reconstruye.</li>
</ul>
<div class="mnemo"><p><strong>F</strong>osforilar = <strong>f</strong>uera la envoltura (se desmonta para dividirse); desfosforilar = se vuelve a montar.</p></div>
<h3>Eucromatina y heterocromatina</h3>
<div class="tw"><table class="t"><thead><tr><th></th><th>Eucromatina</th><th>Heterocromatina</th></tr></thead><tbody>
<tr><td>Aspecto</td><td>Laxa, clara</td><td>Compacta, oscura (sobre todo junto a la envoltura)</td></tr>
<tr><td>Transcripción</td><td>Activa: los genes se leen</td><td>Silenciada</td></tr>
<tr><td>Ejemplos</td><td>Células secretoras del epidídimo (mucha transcripción)</td><td>Espermatozoide: silenciamiento total y máxima compactación; también eritroblasto y neutrófilo</td></tr>
</tbody></table></div>
<h3>Compactación del ADN</h3>
<ul>
<li>La cromatina es <strong>ADN + proteínas</strong> de unión al ADN: <strong>histonas</strong> y proteínas cromosómicas no histónicas.</li>
<li>El <strong>nucleosoma</strong> es el primer nivel de empaquetamiento: un <strong>octámero de histonas</strong> en forma de disco con el ADN enrollado alrededor.</li>
<li>Los nucleosomas se pliegan en niveles cada vez más compactos hasta llegar al cromosoma.</li>
</ul>
<div class="eco"><p>Las <strong>aberraciones cromosómicas</strong> y la <strong>reducción del índice mitótico</strong> en tejido meristemático en crecimiento (por ejemplo, raíces de cebolla) son biomarcadores directos de <strong>genotoxicidad</strong>, usados para evaluar la contaminación de aguas, suelos y efluentes.</p></div>` },
      { t: 'Del ADN a la proteína', h: R`
<ol class="steps-list">
<li><strong>Transcripción</strong> (núcleo): el ADN se copia en ARN.</li>
<li><strong>Maduración</strong> (núcleo): <strong>encapuchamiento</strong> (caperuza en un extremo), <strong>poliadenilación</strong> (cola de poli-A en el otro) y <strong>eliminación de los intrones</strong>. Estas modificaciones aumentan la estabilidad del ARNm, facilitan su exportación y lo marcan como ARNm.</li>
<li><strong>Transporte</strong> al citosol a través de los poros nucleares.</li>
<li><strong>Traducción</strong> (citosol): los ribosomas convierten la información del ARNm en proteína.</li>
</ol>
<div class="key"><p>Como la transcripción y la traducción están separadas, la célula eucariota necesita un tráfico núcleo–citosol <strong>intenso y muy regulado</strong>: proteínas hacia dentro y ARN hacia fuera, de forma continua.</p></div>
<div class="mnemo"><p>Maduración = «<strong>sombrero, cola y tijera</strong>»: caperuza, cola de poli-A y corte de los intrones.</p></div>` },
      { t: 'Nucléolo y ribosomas', h: R`
<p>Región interna del núcleo <strong>sin membrana</strong>: una concentración de proteínas y cromatina. Aquí se sintetiza la mayor parte del <strong>ARN ribosómico</strong> y se <strong>ensamblan las subunidades ribosómicas</strong>.</p>
<div class="tw"><table class="t"><thead><tr><th>Parte del nucléolo</th><th>Qué pasa</th></tr></thead><tbody>
<tr><td>Centro fibrilar</td><td>Copias del gen del ARNr: el <strong>NOR</strong> (región organizadora nucleolar)</td></tr>
<tr><td>Componente fibrilar denso</td><td>Se transcribe el pre-ARNr (<strong>ARN 45S</strong>)</td></tr>
<tr><td>Componente granular</td><td>Procesamiento de los ARNr y ensamblaje de las subunidades</td></tr>
</tbody></table></div>
<figure class="fig"><svg class="wide" viewBox="0 0 660 260" role="img" aria-label="El pre-ARNr 45S se corta en los ARNr 18S, 5,8S y 28S; el 18S forma la subunidad 40S, y el 28S, el 5,8S y el 5S, que llega de fuera del nucléolo, forman la subunidad 60S">${ARW}
<g font-size="12.5" fill="currentColor">
<text x="150" y="45" text-anchor="end">pre-ARNr 45S</text>
<text x="150" y="61" text-anchor="end" font-size="11" class="fmut">(fibrilar denso)</text>
<text x="150" y="80" text-anchor="end" font-size="11" class="fmut">procesamiento</text>
<text x="150" y="95" text-anchor="end" font-size="11" class="fmut">(granular)</text>
<text x="235" y="24" text-anchor="middle">18S</text>
<text x="327" y="24" text-anchor="middle">5,8S</text>
<text x="482" y="24" text-anchor="middle">28S</text>
<text x="628" y="90" text-anchor="middle">5S</text>
<text x="628" y="130" text-anchor="middle" font-size="10.5" class="fmut">de fuera</text>
</g>
<rect x="160" y="32" width="460" height="18" rx="4" class="flsurf2 stl"/>
<rect x="180" y="32" width="110" height="18" class="fl1"/>
<rect x="310" y="32" width="34" height="18" class="fl3"/>
<rect x="364" y="32" width="236" height="18" class="fl2"/>
<g stroke="currentColor" stroke-width="1.4" marker-end="url(#ah)"><line x1="235" y1="54" x2="235" y2="92"/><line x1="327" y1="54" x2="327" y2="92"/><line x1="482" y1="54" x2="482" y2="92"/></g>
<rect x="180" y="96" width="110" height="18" rx="3" class="fl1"/>
<rect x="310" y="96" width="34" height="18" rx="3" class="fl3"/>
<rect x="364" y="96" width="236" height="18" rx="3" class="fl2"/>
<rect x="612" y="96" width="32" height="18" rx="3" fill="currentColor" fill-opacity=".5"/>
<g stroke="currentColor" stroke-width="1.4" marker-end="url(#ah)" fill="none"><line x1="235" y1="118" x2="240" y2="166"/><line x1="327" y1="118" x2="420" y2="166"/><line x1="482" y1="118" x2="490" y2="166"/><line x1="628" y1="136" x2="600" y2="166"/></g>
<rect x="160" y="170" width="170" height="46" rx="8" class="flsoft stac" stroke-width="1.5"/>
<rect x="360" y="170" width="290" height="46" rx="8" class="flsoft stac" stroke-width="1.5"/>
<g font-size="12.5" fill="currentColor" text-anchor="middle">
<text x="245" y="189" font-weight="600">Subunidad 40S (menor)</text>
<text x="245" y="206" font-size="11" class="fmut">ARNr 18S + proteínas</text>
<text x="505" y="189" font-weight="600">Subunidad 60S (mayor)</text>
<text x="505" y="206" font-size="11" class="fmut">ARNr 28S + 5,8S + 5S + proteínas</text>
<text x="405" y="248" font-size="11.5" class="fmut">Salen por los poros al citosol, donde se unen para traducir el ARNm</text>
</g>
</svg><figcaption>Un único transcrito, el 45S, contiene los ARNr 18S, 5,8S y 28S separados por tramos que se eliminan. El 5S se fabrica fuera del nucléolo.</figcaption></figure>
<ul>
<li>El <strong>ribosoma</strong> es la maquinaria de la <strong>traducción</strong>: convierte la información del ARNm en proteína. Tiene dos subunidades, mayor y menor, ambas de ARNr + proteínas.</li>
<li>El ensamblaje exige un gran transporte entre citoplasma y núcleo: las proteínas ribosómicas entran desde el citosol y las subunidades salen ya montadas.</li>
</ul>
<div class="mnemo"><p>La pequeña lleva <strong>1</strong> ARNr (18S); la grande lleva <strong>3</strong> (28S, 5,8S y 5S).</p></div>
<div class="ojo"><p>Los valores S (Svedberg) miden la velocidad de sedimentación y no se suman: 40S + 60S forman el ribosoma de 80S.</p></div>` },
      { t: 'Tráfico de proteínas', h: R`
<p>Todas las proteínas empiezan a sintetizarse en <strong>ribosomas citosólicos</strong> (salvo algunas de mitocondrias y cloroplastos, que se fabrican dentro de ellos). Si llevan una <strong>señal de distribución</strong>, esta las dirige al orgánulo donde hacen falta; sin señal, se quedan en el citosol.</p>
<div class="tw"><table class="t"><thead><tr><th>Vía</th><th>Hacia dónde</th><th>Cómo</th></tr></thead><tbody>
<tr><td>1 · Poros nucleares</td><td>Citosol ⇄ núcleo</td><td>A través del poro (transporte regulado)</td></tr>
<tr><td>2 · Translocadores</td><td>Citosol → RE, mitocondrias, cloroplastos y peroxisomas</td><td>Atravesando la membrana del orgánulo</td></tr>
<tr><td>3 · Vesículas</td><td>Del RE al resto de las endomembranas y al exterior</td><td>Vesículas que brotan de una membrana y se fusionan con otra</td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>Puerta, túnel y autobús.</strong> El poro es una puerta con portero (las importinas); el translocador, un túnel a través de la membrana; la vesícula, un autobús que lleva la carga entre orgánulos sin abrir agujeros.</p></div>
<figure class="fig"><svg class="wide" viewBox="0 0 700 452" role="img" aria-label="Mapa del tráfico de proteínas: del citosol al núcleo por los poros; al RE, las mitocondrias, los plastos y los peroxisomas por translocadores; y por vesículas del RE al Golgi y de ahí a los endosomas, los lisosomas y las vesículas de secreción, más la vía endocítica desde el exterior">
<defs>
<marker id="mkP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fl2"/></marker>
<marker id="mkT" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fl1"/></marker>
<marker id="mkV" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fl3"/></marker>
</defs>
<g class="flsurf2 stl" stroke-width="1.2">
<rect x="250" y="10" width="200" height="36" rx="8"/>
<rect x="10" y="96" width="104" height="36" rx="8"/><rect x="126" y="96" width="116" height="36" rx="8"/><rect x="254" y="96" width="120" height="36" rx="8"/><rect x="386" y="96" width="92" height="36" rx="8"/><rect x="490" y="96" width="200" height="36" rx="8"/>
<rect x="530" y="166" width="120" height="36" rx="8"/>
<rect x="310" y="236" width="150" height="36" rx="8"/><rect x="520" y="236" width="170" height="36" rx="8"/>
<rect x="90" y="306" width="170" height="36" rx="8"/><rect x="310" y="306" width="150" height="36" rx="8"/>
<rect x="10" y="376" width="680" height="36" rx="8"/>
</g>
<g font-size="12.5" fill="currentColor" text-anchor="middle">
<text x="350" y="33" font-weight="600">Citosol</text>
<text x="62" y="119">Núcleo</text><text x="184" y="119">Peroxisomas</text><text x="314" y="119">Mitocondrias</text><text x="432" y="119">Plastos</text><text x="590" y="119">Retículo endoplasmático</text>
<text x="590" y="189">Golgi</text>
<text x="385" y="259">Endosoma tardío</text><text x="605" y="259">Vesículas de secreción</text>
<text x="175" y="329">Endosoma temprano</text><text x="385" y="329">Lisosoma</text>
<text x="350" y="399">Exterior de la célula</text>
</g>
<g fill="none" stroke-width="2">
<line x1="262" y1="47" x2="72" y2="94" class="st2" stroke-dasharray="2 3" marker-start="url(#mkP)" marker-end="url(#mkP)"/>
<line x1="300" y1="47" x2="192" y2="94" class="st1" stroke-dasharray="7 4" marker-end="url(#mkT)"/>
<line x1="340" y1="47" x2="318" y2="94" class="st1" stroke-dasharray="7 4" marker-end="url(#mkT)"/>
<line x1="385" y1="47" x2="430" y2="94" class="st1" stroke-dasharray="7 4" marker-end="url(#mkT)"/>
<line x1="430" y1="47" x2="560" y2="94" class="st1" stroke-dasharray="7 4" marker-end="url(#mkT)"/>
<line x1="590" y1="134" x2="590" y2="164" class="st3" marker-start="url(#mkV)" marker-end="url(#mkV)"/>
<line x1="548" y1="203" x2="440" y2="234" class="st3" marker-end="url(#mkV)"/>
<line x1="605" y1="203" x2="605" y2="234" class="st3" marker-end="url(#mkV)"/>
<line x1="385" y1="273" x2="385" y2="304" class="st3" marker-end="url(#mkV)"/>
<line x1="235" y1="305" x2="330" y2="275" class="st3" marker-end="url(#mkV)"/>
<line x1="605" y1="273" x2="605" y2="374" class="st3" marker-end="url(#mkV)"/>
<line x1="175" y1="374" x2="175" y2="344" class="st3" marker-start="url(#mkV)" marker-end="url(#mkV)"/>
</g>
<g font-size="11.5" class="fmut" font-style="italic"><text x="470" y="160">vía secretora</text><text x="20" y="364">vía endocítica</text></g>
<g font-size="12" fill="currentColor">
<line x1="14" y1="436" x2="44" y2="436" class="st2" stroke-width="2" stroke-dasharray="2 3"/><text x="50" y="440">1 · poros nucleares</text>
<line x1="210" y1="436" x2="240" y2="436" class="st1" stroke-width="2" stroke-dasharray="7 4"/><text x="246" y="440">2 · translocadores</text>
<line x1="400" y1="436" x2="430" y2="436" class="st3" stroke-width="2"/><text x="436" y="440">3 · vesículas</text>
</g>
</svg><figcaption>Punteado: poros (en los dos sentidos). Discontinuo: translocadores (la proteína cruza la membrana). Continuo: vesículas, que unen todo el sistema de endomembranas con el exterior.</figcaption></figure>
<ul>
<li>Las <strong>secuencias señal</strong> (péptidos señal) son <strong>necesarias y suficientes</strong> para llevar una proteína a su destino: si se le pegan a otra proteína, esta va al mismo sitio.</li>
<li>La señal del RE tiene <strong>8 o más aminoácidos hidrófobos</strong>.</li>
</ul>` },
      { t: 'Retículo endoplasmático rugoso', h: R`
<ul>
<li>El RE es el <strong>sistema de membranas más extenso</strong> de la célula eucariota.</li>
<li>Las proteínas destinadas al <strong>Golgi, los endosomas, los lisosomas y la superficie celular</strong> entran primero en el RE desde el citosol.</li>
<li>Entran dos tipos: <strong>proteínas solubles</strong> (acaban en el lumen) y <strong>futuras proteínas transmembrana</strong> (se quedan en la membrana).</li>
<li>Para que una proteína entre, su ribosoma se une a la membrana del RE: las regiones cubiertas de ribosomas forman el <strong>RE rugoso</strong>. Los ribosomas que traducen proteínas sin señal siguen libres en el citosol.</li>
</ul>
<h3>La SRP lleva el ribosoma al RE</h3>
<ol class="steps-list">
<li><strong>Reconocimiento:</strong> la <strong>partícula de reconocimiento de señal (SRP)</strong> se une a la secuencia señal en cuanto asoma del ribosoma.</li>
<li><strong>Direccionamiento:</strong> el complejo ribosoma–SRP se une al <strong>receptor de SRP</strong> de la membrana del RE.</li>
<li><strong>Liberación:</strong> la SRP se suelta y el ribosoma queda sobre el <strong>translocador</strong>; la cadena sigue creciendo y entra en el RE.</li>
<li><strong>Reciclaje:</strong> la SRP vuelve al citosol para otra ronda.</li>
</ol>
<h3>Solubles y transmembrana</h3>
<ul>
<li><strong>Solubles:</strong> la secuencia señal abre el translocador, la cadena pasa entera al lumen y la señal se corta.</li>
<li><strong>Transmembrana de paso único:</strong> además de la señal (que se corta) tienen una <strong>secuencia de detención de la transferencia</strong>, que se queda en la bicapa y deja la proteína anclada.</li>
<li><strong>Transmembrana de doble paso:</strong> la señal de RE es <strong>interna</strong> (no se corta) y, con la de detención, forma los dos tramos que cruzan la membrana.</li>
<li>Las secuencias señal y de detención son <strong>hidrófobas</strong>: por eso pueden quedarse dentro de la bicapa.</li>
</ul>
<h3>N-glucosilación</h3>
<p>Mientras la proteína entra en el RE, la <strong>oligosacaril transferasa</strong> le añade un oligosacárido en una <strong>asparagina</strong>. La glucosilación (o glicosilación):</p>
<ul><li>protege a la proteína de la degradación;</li><li>facilita su plegamiento;</li><li>sirve de señal de transporte para empaquetarla en las vesículas adecuadas.</li></ul>
<div class="mnemo"><p><strong>N</strong>-glucosilación en la <strong>N</strong>: la letra de la asparagina en el código de aminoácidos es la N.</p></div>
<h3>Funciones del RE rugoso</h3>
<ul>
<li>Síntesis de <strong>proteínas solubles</strong>: hormonas peptídicas, factores de crecimiento, hidrolasas ácidas de los lisosomas, proteínas séricas (anticuerpos) y de la matriz extracelular (colágeno).</li>
<li>Síntesis de <strong>proteínas transmembrana</strong> del RE, del Golgi y de la membrana plasmática.</li>
<li><strong>Glucosilación</strong> de proteínas, que después se modifica en el Golgi.</li>
</ul>` },
      { t: 'Retículo endoplasmático liso', h: R`
<p>Comparte membrana con el RE rugoso, pero sin ribosomas, y se especializa en la síntesis de <strong>lípidos</strong> (fosfolípidos y colesterol) para fabricar membranas nuevas. Sus funciones dependen del tipo celular:</p>
<div class="tw"><table class="t"><thead><tr><th>Función</th><th>Dónde destaca</th></tr></thead><tbody>
<tr><td>Síntesis de lípidos de membrana (fosfolípidos, colesterol)</td><td>Todas las células</td></tr>
<tr><td>Triacilglicéridos</td><td>Adipocitos</td></tr>
<tr><td>Hormonas esteroideas</td><td>Corteza adrenal</td></tr>
<tr><td>Glucogenolisis: la <strong>glucosa-6-fosfatasa</strong> libera glucosa del glucógeno</td><td>Hepatocitos</td></tr>
<tr><td>Almacén de Ca²⁺</td><td>Células musculares</td></tr>
<tr><td>Detoxificación (<strong>citocromo P450</strong>)</td><td>Hepatocitos</td></tr>
</tbody></table></div>
<div class="mnemo"><p>«<strong>L</strong>os <strong>T</strong>ristes <strong>H</strong>ígados <strong>G</strong>uardan <strong>C</strong>alcio y <strong>D</strong>esintoxican»: Lípidos, Triglicéridos, Hormonas esteroideas, Glucogenolisis, Calcio y Detoxificación.</p></div>
<div class="eco"><p>El aumento de isoformas del citocromo P450 (como la <strong>CYP1A</strong>) en organismos acuáticos es un <strong>biomarcador temprano</strong> de exposición a contaminantes orgánicos, usado para vigilar ríos y zonas costeras.</p></div>
<h3>Síntesis de lípidos de membrana</h3>
<p>Los fosfolípidos (por ejemplo, la fosfatidilcolina a partir de CDP-colina; otras cabezas: etanolamina, serina, inositol) se sintetizan en la <strong>cara citosólica</strong> de la membrana del RE, y un <strong>translocador de fosfolípidos</strong> (la escramblasa del Tema 2) pasa parte de ellos a la cara del lumen.</p>` },
      { t: 'Aparato de Golgi', h: R`
<p>Recibe proteínas y lípidos del RE, los <strong>modifica</strong>, los <strong>clasifica</strong> y los <strong>envía</strong> a su destino final: membrana plasmática, endosomas, lisosomas o vesículas de secreción.</p>
<div class="tw"><table class="t"><thead><tr><th>Parte</th><th>Qué es</th></tr></thead><tbody>
<tr><td>Red del <strong>cis</strong> Golgi</td><td>Entrada, orientada hacia el RE</td></tr>
<tr><td>Dictiosoma</td><td>Pila de sacos aplanados (cisternas)</td></tr>
<tr><td>Red del <strong>trans</strong> Golgi</td><td>Salida, orientada hacia la membrana plasmática</td></tr>
<tr><td>Vesículas</td><td>De transporte y de secreción</td></tr>
</tbody></table></div>
<ul>
<li><strong>Modifica</strong> proteínas y lípidos: glucosilación (N- y O-glucosilación), fosforilación (<strong>manosa-6-fosfato</strong>), sulfatación y síntesis de glucolípidos.</li>
<li><strong>Clasifica y empaqueta</strong> las moléculas en vesículas.</li>
<li><strong>Envía</strong> a los lisosomas (enzimas hidrolíticas), a secreción y a la membrana plasmática.</li>
<li>En las <strong>plantas</strong>, fabrica buena parte de los polisacáridos de la pared (hemicelulosas y pectinas).</li>
</ul>
<div class="key"><p>El orden importa: cada enzima usa como sustrato el producto de la anterior, y por eso están repartidas en cisternas sucesivas. El Golgi es a la vez una <strong>fábrica</strong> (modifica) y una <strong>oficina de correos</strong> (clasifica a la entrada y a la salida).</p></div>
<div class="mnemo"><p>En latín, <em>cis</em> = «de este lado» (el del RE, por donde se entra) y <em>trans</em> = «al otro lado» (hacia la membrana, por donde se sale).</p></div>` },
      { t: 'Tráfico vesicular', h: R`
<p>El sistema de endomembranas funciona con dos grandes vías en sentidos opuestos:</p>
<ul>
<li><strong>Vía secretora:</strong> RE → Golgi → membrana plasmática o lisosomas.</li>
<li><strong>Vía endocítica:</strong> membrana plasmática → endosomas → lisosomas.</li>
</ul>
<p>Las dos usan el mismo mecanismo: <strong>vesículas</strong> que se desprenden de una membrana y se fusionan con otra, <strong>conservando siempre la orientación</strong> de la membrana. Lo que miraba al lumen del RE acaba mirando al exterior: por eso los azúcares de las glucoproteínas quedan fuera de la célula (Tema 2).</p>
<p>Las vesículas se forman gracias a <strong>proteínas de cubierta</strong> —<strong>clatrina, COPI y COPII</strong>—, distintas según el tramo del recorrido: cada una da forma a la vesícula y selecciona la carga que debe viajar en ella. La clatrina reviste, por ejemplo, las vesículas de la endocitosis mediada por receptor.</p>
<div class="note"><p>Ampliación: COPII lleva del RE al Golgi; COPI devuelve del Golgi al RE y mueve carga entre cisternas; la clatrina actúa en la membrana plasmática y en la red trans del Golgi. Las GTPasas <strong>Rab</strong> (Tema 4) dirigen cada vesícula a su destino.</p></div>` },
      { t: 'Lisosomas, endosomas y vacuolas', h: R`
<ul>
<li>Los lisosomas contienen unas <strong>40 enzimas hidrolíticas</strong> (hidrolasas ácidas) que degradan todo tipo de macromoléculas: proteínas, ácidos nucleicos, azúcares y lípidos.</li>
<li>Mantienen un interior <strong>ácido (pH ≈ 5)</strong>, el óptimo de sus enzimas, gracias a una <strong>bomba de H⁺</strong>.</li>
<li>Su membrana tiene transportadores que devuelven al citosol los productos de la digestión para reutilizarlos.</li>
</ul>
<div class="key"><p>El pH ácido también <strong>protege a la célula de la autodigestión</strong>: si un lisosoma se rompe, sus enzimas apenas actúan en el citosol (pH ≈ 7,2).</p></div>
<h3>Cómo llegan las enzimas al lisosoma</h3>
<ol class="steps-list">
<li>Se sintetizan en el <strong>RE</strong> rugoso.</li>
<li>En el <strong>Golgi</strong> reciben una etiqueta química: la <strong>manosa-6-fosfato (M6P)</strong>.</li>
<li>En la <strong>red trans del Golgi</strong>, un receptor de M6P las reconoce y las empaqueta en vesículas.</li>
<li>Las vesículas las llevan a los <strong>endosomas</strong> y de ahí a los <strong>lisosomas</strong>.</li>
</ol>
<h3>Digestión celular: tres vías de entrada</h3>
<div class="tw"><table class="t"><thead><tr><th>Vía</th><th>Qué se digiere</th><th>Recorrido</th></tr></thead><tbody>
<tr><td>Endocitosis</td><td>Moléculas y líquido</td><td>Vesículas → endosomas → lisosoma</td></tr>
<tr><td>Fagocitosis</td><td>Bacterias o restos celulares (macrófagos y protozoos)</td><td>Fagosoma → lisosoma</td></tr>
<tr><td>Autofagia</td><td>Orgánulos dañados y proteínas propias</td><td>Autofagosoma → lisosoma</td></tr>
</tbody></table></div>
<p>En los tres casos, los productos de la digestión vuelven al citosol para reutilizarse.</p>
<div class="mnemo"><p><em>Endo</em> = dentro (meter líquido y moléculas); <em>fago</em> = comer (partículas grandes); <em>auto</em> = a sí mismo (la célula recicla sus propias piezas).</p></div>
<h3>Vacuolas vegetales</h3>
<ul>
<li>Orgánulo característico de la célula vegetal; se forma a partir de vesículas del Golgi y está rodeada por el <strong>tonoplasto</strong>.</li>
<li>Puede ocupar hasta el <strong>90 %</strong> del volumen celular.</li>
<li>Digiere (como un lisosoma), <strong>almacena</strong> sustancias y genera la <strong>presión de turgencia</strong>, que mantiene erguidos los tejidos y permite crecer a la célula.</li>
</ul>` },
    ],
    map: { t: 'Compartimentación', c: [
      { t: 'Núcleo', n: 'Protege el ADN y separa transcripción (núcleo) y traducción (citosol).', c: [
        { t: 'Envoltura: 2 membranas', n: 'La externa se continúa con el RE.' },
        { t: 'Poros', n: '3000–4000, de 120 nm; paso pasivo hasta ≈ 40 kDa.', c: [{ t: 'NLS + importinas: entrada' }, { t: 'Exportinas: salida' }, { t: 'Ran-GTP: energía' }] },
        { t: 'Lámina nuclear', n: 'Filamentos intermedios; se desarma al fosforilarse en la mitosis.' },
        { t: 'Cromatina', c: [{ t: 'Eucromatina: laxa, activa' }, { t: 'Heterocromatina: compacta, silenciada' }, { t: 'Nucleosoma: octámero de histonas + ADN' }] },
        { t: 'Nucléolo', n: 'Sin membrana; centro fibrilar (NOR), fibrilar denso y granular.', c: [{ t: '45S → 18S + 5,8S + 28S' }, { t: '40S (18S) y 60S (28S, 5,8S, 5S)' }] }] },
      { t: 'Del ADN a la proteína', c: [{ t: 'Transcripción' }, { t: 'Maduración: caperuza, poli-A, sin intrones' }, { t: 'Exportación por los poros' }, { t: 'Traducción en el citosol' }] },
      { t: 'Tráfico de proteínas', n: 'Todas empiezan en ribosomas citosólicos; la señal decide el destino.', c: [
        { t: '1 · Poros: núcleo' }, { t: '2 · Translocadores: RE, mitocondria, cloroplasto, peroxisoma' }, { t: '3 · Vesículas: endomembranas' }, { t: 'Señal de RE: ≥ 8 aa hidrófobos' }] },
      { t: 'Sistema de endomembranas', c: [
        { t: 'RE rugoso', n: 'SRP + receptor de SRP + translocador; N-glucosilación en asparagina.', c: [{ t: 'Proteínas solubles' }, { t: 'Proteínas transmembrana' }] },
        { t: 'RE liso', n: 'Lípidos, triglicéridos, esteroides, glucogenolisis, Ca²⁺ y P450 (CYP1A).' },
        { t: 'Golgi', n: 'cis (entrada) → trans (salida): fábrica + oficina de correos.', c: [{ t: 'Glucosilación, M6P, sulfatación' }, { t: 'Pared vegetal: hemicelulosas, pectinas' }] },
        { t: 'Vesículas', n: 'Cubiertas de clatrina, COPI y COPII.', c: [{ t: 'Vía secretora: RE → Golgi → membrana o lisosoma' }, { t: 'Vía endocítica: membrana → endosoma → lisosoma' }] },
        { t: 'Lisosomas', n: '≈ 40 hidrolasas a pH ≈ 5.', c: [{ t: 'Endocitosis' }, { t: 'Fagocitosis' }, { t: 'Autofagia' }] },
        { t: 'Vacuola vegetal', n: 'Tonoplasto; hasta el 90 % del volumen; turgencia.' }] },
    ] },
    cards: [
      { f: '¿Qué ocupa más volumen en un hepatocito?', b: 'El citosol (≈ 54 %), seguido de las mitocondrias (≈ 22 %, unas 1700).' },
      { f: 'Dos ventajas de tener núcleo', b: 'Protege la integridad del ADN y añade un punto de control a la expresión génica al separar transcripción y traducción.' },
      { f: 'Partes del núcleo', b: 'Envoltura nuclear con poros, lámina nuclear, cromatina (eu- y heterocromatina) y nucléolo.' },
      { f: 'Envoltura nuclear', b: 'Doble membrana (interna y externa) + poros + lámina. La membrana externa se continúa con la del RE.' },
      { f: 'Datos del poro nuclear', b: '3000–4000 poros por núcleo, 40–60 por µm², ≈ 30 nucleoporinas en estructura octomérica, 120 nm de diámetro, ≈ 1000 macromoléculas/s.' },
      { f: '¿Qué pasa libremente por el poro nuclear?', b: 'Moléculas de hasta ≈ 40 kDa (transporte pasivo). Las mayores necesitan transporte activo.' },
      { f: 'NLS', b: 'Secuencia de localización nuclear: la reconocen las importinas para meter la proteína en el núcleo.' },
      { f: 'Exportinas', b: 'Receptores que sacan moléculas del núcleo reconociendo señales de exportación distintas de la NLS.' },
      { f: '¿Qué aporta la energía al transporte por el poro?', b: 'La hidrólisis de GTP mediada por la proteína Ran.' },
      { f: 'Lámina nuclear', b: 'Red de filamentos intermedios que sostiene la envoltura y ancla poros y cromatina.' },
      { f: '¿Qué le pasa a la lámina en la mitosis?', b: 'Se fosforila, se despolimeriza y la envoltura se desarma; al desfosforilarse se reconstruye.', m: 'Fosforilar = fuera la envoltura.' },
      { f: 'Eucromatina frente a heterocromatina', b: 'Eucromatina: laxa y transcripcionalmente activa. Heterocromatina: compacta y silenciada (máxima en el espermatozoide).' },
      { f: 'Nucleosoma', b: 'Primer nivel de empaquetamiento: un octámero de histonas en forma de disco con el ADN enrollado alrededor.' },
      { f: 'Biomarcador de genotoxicidad en meristemos', b: 'Aberraciones cromosómicas y reducción del índice mitótico en tejido en crecimiento (aguas, suelos, efluentes).' },
      { f: 'Maduración del ARNm', b: 'Encapuchamiento, poliadenilación y eliminación de intrones: más estabilidad, exportación y marca de ARNm.', m: 'Sombrero, cola y tijera.' },
      { f: 'Nucléolo', b: 'Región del núcleo sin membrana donde se fabrica la mayor parte del ARNr y se ensamblan las subunidades ribosómicas.' },
      { f: 'Partes del nucléolo', b: 'Centro fibrilar (genes del ARNr, NOR), componente fibrilar denso (transcripción del 45S) y componente granular (procesamiento y ensamblaje).' },
      { f: '¿Qué sale del pre-ARNr 45S?', b: 'Los ARNr 18S, 5,8S y 28S. El 5S se fabrica aparte.' },
      { f: 'Composición de las subunidades ribosómicas', b: '40S (menor): ARNr 18S + proteínas. 60S (mayor): ARNr 28S, 5,8S y 5S + proteínas.', m: 'La pequeña lleva 1 ARNr; la grande, 3.' },
      { f: 'Tres formas de llevar proteínas a su destino', b: '1) Poros nucleares (núcleo). 2) Translocadores (RE, mitocondrias, cloroplastos, peroxisomas). 3) Vesículas (endomembranas).', m: 'Puerta, túnel y autobús.' },
      { f: '¿Dónde empiezan a sintetizarse las proteínas?', b: 'En ribosomas citosólicos, todas salvo algunas de mitocondrias y cloroplastos.' },
      { f: 'Secuencia señal del RE', b: '8 o más aminoácidos hidrófobos. Las secuencias señal son necesarias y suficientes para dirigir la proteína.' },
      { f: 'SRP', b: 'Partícula de reconocimiento de señal: reconoce la señal de RE y lleva el ribosoma al receptor de SRP de la membrana del RE.' },
      { f: 'Ciclo de la SRP', b: 'Reconocimiento → direccionamiento → liberación (el ribosoma pasa al translocador) → reciclaje.' },
      { f: 'Secuencia de detención de la transferencia', b: 'Tramo hidrófobo que se queda en la bicapa y deja anclada una proteína transmembrana.' },
      { f: 'N-glucosilación', b: 'La oligosacaril transferasa añade un oligosacárido a una asparagina al entrar la proteína en el RE.', m: 'N de asparagina (su letra es la N).' },
      { f: '¿Para qué sirve la glucosilación?', b: 'Protege de la degradación, ayuda al plegamiento y sirve de señal para empaquetar la proteína en la vesícula correcta.' },
      { f: 'Proteínas solubles que fabrica el RE rugoso', b: 'Hormonas peptídicas, factores de crecimiento, hidrolasas lisosomales, proteínas séricas (anticuerpos) y de matriz (colágeno).' },
      { f: 'Funciones del RE liso', b: 'Lípidos de membrana, triglicéridos, hormonas esteroideas, glucogenolisis, almacén de Ca²⁺ y detoxificación (P450).', m: 'Los Tristes Hígados Guardan Calcio y Desintoxican.' },
      { f: 'Glucosa-6-fosfatasa', b: 'Enzima del RE liso de los hepatocitos que permite liberar glucosa del glucógeno.' },
      { f: 'CYP1A como biomarcador', b: 'El aumento de esta isoforma del P450 en organismos acuáticos indica exposición temprana a contaminantes orgánicos.' },
      { f: 'Cis y trans en el Golgi', b: 'Red cis: entrada, hacia el RE. Red trans: salida, hacia la membrana plasmática.', m: 'Cis = de este lado; trans = al otro lado.' },
      { f: 'Funciones del Golgi', b: 'Modifica (glucosilación, M6P, sulfatación, glucolípidos), clasifica, empaqueta y envía; en plantas, hemicelulosas y pectinas.' },
      { f: '¿Por qué las enzimas del Golgi están en cisternas sucesivas?', b: 'Cada enzima necesita como sustrato el producto de la anterior: el orden importa.' },
      { f: 'Vía secretora y vía endocítica', b: 'Secretora: RE → Golgi → membrana plasmática o lisosomas. Endocítica: membrana plasmática → endosomas → lisosomas.' },
      { f: 'Proteínas de cubierta de las vesículas', b: 'Clatrina, COPI y COPII: dan forma a la vesícula y seleccionan su carga.' },
      { f: 'Lisosoma', b: '≈ 40 hidrolasas ácidas, pH ≈ 5 mantenido por una bomba de H⁺; devuelve los productos de la digestión al citosol.' },
      { f: '¿Por qué un lisosoma roto no digiere la célula?', b: 'Sus enzimas necesitan pH ≈ 5 y el citosol está a pH ≈ 7,2.' },
      { f: 'Manosa-6-fosfato (M6P)', b: 'Etiqueta que reciben en el Golgi las enzimas lisosomales; un receptor de la red trans las envía a endosomas y lisosomas.' },
      { f: 'Tres vías de digestión celular', b: 'Endocitosis (moléculas y líquido), fagocitosis (bacterias y restos; macrófagos y protozoos) y autofagia (orgánulos propios).' },
      { f: 'Vacuola vegetal', b: 'Rodeada por el tonoplasto; hasta el 90 % del volumen; digiere, almacena y genera la presión de turgencia.' },
    ],
    quiz: [
      { q: 'La membrana nuclear externa se continúa con…', o: ['la membrana plasmática', 'la membrana del RE', 'la lámina nuclear', 'el nucléolo'], a: 1 },
      { q: '¿Qué proteína aporta la energía (hidrólisis de GTP) al transporte por el poro?', o: ['Ran', 'SRP', 'Clatrina', 'Rubisco'], a: 0 },
      { q: 'Las importinas reconocen…', o: ['la NLS', 'la manosa-6-fosfato', 'la secuencia de detención', 'la caperuza del ARNm'], a: 0 },
      { q: 'Por los poros nucleares pasan por transporte pasivo moléculas de hasta…', o: ['≈ 40 kDa', '≈ 4000 kDa', '≈ 0,4 kDa', 'cualquier tamaño'], a: 0 },
      { q: 'La lámina nuclear está formada por…', o: ['microtúbulos', 'filamentos de actina', 'filamentos intermedios', 'histonas'], a: 2 },
      { q: 'El primer nivel de compactación del ADN es…', o: ['el nucleosoma', 'el nucléolo', 'la lámina', 'el cromosoma mitótico'], a: 0 },
      { q: 'En el componente fibrilar denso del nucléolo…', o: ['se transcribe el pre-ARNr 45S', 'se ensamblan las subunidades', 'se fabrica el ARNr 5S', 'se traduce el ARNm'], a: 0 },
      { q: 'La subunidad ribosómica 40S contiene el ARNr…', o: ['28S', '18S', '5,8S', '5S'], a: 1 },
      { q: '¿Qué vía usan las proteínas que van del citosol a las mitocondrias?', o: ['Poros', 'Translocadores', 'Vesículas', 'Ninguna: se fabrican todas dentro'], a: 1 },
      { q: 'La secuencia señal del RE tiene…', o: ['3 aminoácidos en el extremo final', '8 o más aminoácidos hidrófobos', 'una manosa-6-fosfato', 'una NLS'], a: 1 },
      { q: '¿Qué hace la SRP?', o: ['Corta la secuencia señal', 'Reconoce la señal y lleva el ribosoma al RE', 'Añade azúcares', 'Exporta ARNm'], a: 1 },
      { q: 'La N-glucosilación añade azúcares a…', o: ['una serina', 'una asparagina', 'una lisina', 'un fosfolípido'], a: 1 },
      { q: 'La síntesis de hormonas esteroideas ocurre en…', o: ['el RE liso', 'el RE rugoso', 'el lisosoma', 'el nucléolo'], a: 0 },
      { q: 'La red trans del Golgi…', o: ['es la entrada, junto al RE', 'es la salida, hacia la membrana plasmática', 'fabrica ribosomas', 'no existe en plantas'], a: 1 },
      { q: '¿Qué etiqueta envía las enzimas a los lisosomas?', o: ['NLS', 'Manosa-6-fosfato', 'Secuencia señal del RE', 'Poli-A'], a: 1 },
      { q: 'El pH en el interior de un lisosoma es de…', o: ['≈ 5', '≈ 7,2', '≈ 9', '≈ 2'], a: 0 },
      { q: 'La autofagia digiere…', o: ['bacterias captadas', 'líquido extracelular', 'orgánulos dañados de la propia célula', 'el ARNr'], a: 2 },
      { q: 'La membrana de la vacuola vegetal se llama…', o: ['tonoplasto', 'tilacoide', 'lámina', 'glucocáliz'], a: 0 },
    ],
    order: [
      { t: 'Del ADN a la proteína', i: ['Transcripción en el núcleo', 'Maduración: caperuza, poli-A y sin intrones', 'Exportación por el poro nuclear', 'Traducción en el citosol'] },
      { t: 'Ciclo de la SRP', i: ['Reconocimiento de la secuencia señal', 'Direccionamiento al receptor de SRP', 'Liberación: el ribosoma pasa al translocador', 'Reciclaje de la SRP'] },
      { t: 'Viaje de una enzima lisosomal', i: ['Ribosoma citosólico', 'RE rugoso', 'Golgi: recibe la manosa-6-fosfato', 'Red trans: la reconoce el receptor de M6P', 'Endosoma', 'Lisosoma'] },
    ],
    match: [
      { t: 'Parte del nucléolo y función', p: [['Centro fibrilar', 'Genes del ARNr (NOR)'], ['Componente fibrilar denso', 'Transcripción del pre-ARNr 45S'], ['Componente granular', 'Procesamiento y ensamblaje']] },
      { t: 'Función del RE liso y dónde destaca', p: [['Triacilglicéridos', 'Adipocitos'], ['Hormonas esteroideas', 'Corteza adrenal'], ['Glucogenolisis', 'Hepatocitos (glucosa-6-fosfatasa)'], ['Almacén de Ca²⁺', 'Células musculares'], ['Detoxificación', 'Citocromo P450']] },
      { t: 'Molécula y papel', p: [['NLS', 'Billete de entrada al núcleo'], ['Ran', 'Energía (GTP) para el poro'], ['SRP', 'Reconoce la señal del RE'], ['Oligosacaril transferasa', 'Azúcar en la asparagina'], ['Manosa-6-fosfato', 'Etiqueta lisosomal'], ['Clatrina', 'Cubierta de vesículas de endocitosis']] },
    ],
    prac: ['destino', 'datos3', 'vf3', 'organulo'],
    links: [
      { t: 'Atlas de Histología Vegetal y Animal · Núcleo', u: 'https://mmegias.webs.uvigo.es/5-celulas/4-nucleo.php', d: 'Envoltura, poros, lámina y cromatina con dibujos y micrografías.' },
      { t: 'Atlas de Histología Vegetal y Animal · Nucléolo', u: 'https://mmegias.webs.uvigo.es/5-celulas/4-nucleolo.php', d: 'La página que enlazan las diapositivas: partes del nucléolo y fabricación de ribosomas.' },
      { t: 'Atlas de Histología Vegetal y Animal · Retículo endoplasmático', u: 'https://mmegias.webs.uvigo.es/5-celulas/5-reticulo.php', d: 'RE rugoso y liso: síntesis de proteínas y de lípidos.' },
      { t: 'Atlas de Histología Vegetal y Animal · Aparato de Golgi', u: 'https://mmegias.webs.uvigo.es/5-celulas/5-golgi.php', d: 'Cis, trans, glucosilación y clasificación.' },
      { t: 'Atlas de Histología Vegetal y Animal · Lisosomas', u: 'https://mmegias.webs.uvigo.es/5-celulas/5-lisosomas.php', d: 'Enzimas, pH y las vías de digestión.' },
      { t: 'Khan Academy · Estructura de la célula (español)', u: 'https://es.khanacademy.org/science/biology/structure-of-a-cell', d: 'Incluye el sistema de endomembranas con vídeos cortos.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 4 · ORGÁNULOS Y ENERGÍA                                          */
  /* ===================================================================== */
  T.push({
    id: 'energia', group: 'temas', title: 'Tema 4 · Orgánulos y energía', short: 'Tema 4 · Energía',
    sheet: R`
# Energía y ATP
- Autótrofos (foto- o quimiosintéticos) · heterótrofos · la energía está en los **electrones**
- Glucólisis (citosol): **2 ATP** · respiración aerobia: ≈ 15 veces más · fermentación: regenera NAD⁺
- **ATP** = moneda, no reserva (reservas: glucógeno, grasas, almidón); hidrólisis ≈ −50 kJ/mol; acoplamiento
| Transportador | Lleva | Para |
|---|---|---|
| NADH, FADH₂ | electrones | cadena respiratoria → ATP |
| NADPH | electrones | biosíntesis (Calvin, ácidos grasos) |
| Acetil-CoA | acetilo (2 C) | ciclo del ácido cítrico |
? La P de NADPH es de **P**roducir
- **GTP**: energía puntual e **interruptor** (GTPasas: Ras, proteínas G, Rab, Ran, tubulina β)
# Quimiosmosis
> Electrones a través de una membrana → gradiente de H⁺ → **ATP sintasa**
? Central hidroeléctrica: embalse de H⁺ y turbina
| | Mitocondria | Cloroplasto |
|---|---|---|
| Cadena y ATP sintasa | membrana interna (crestas) | membrana tilacoidal |
| H⁺ hacia | espacio intermembrana | lumen tilacoidal |
| ATP en | matriz | estroma |
| Electrones de | alimentos | luz (y agua) |
# Mitocondria
- Piruvato y ácidos grasos → acetil-CoA → ciclo del ácido cítrico (CO₂, NADH) → cadena → O₂ → H₂O
- **≈ 26 ATP por glucosa** en la fosforilación oxidativa · membrana externa con porinas
- Además: β-oxidación, Ca²⁺, hemo, apoptosis, calor (grasa parda)
# Fotosíntesis
- Fase luminosa (tilacoide): **PSII** rompe el agua (O₂) y bombea H⁺ → ATP · **PSI** → NADPH
! El PSII actúa antes que el I (se numeraron por orden de descubrimiento)
- **Calvin** (estroma): carboxilación (**Rubisco** + RuBP) → reducción (G3P) → regeneración
- Balance **3-1-9-6**: 3 CO₂ → 1 G3P con 9 ATP y 6 NADPH
- Rubisco: lenta, hasta el 50 % de la proteína del cloroplasto, la más abundante de la Tierra
# Genoma y origen
- ADN propio con pocos genes (mitocondria humana: 13 proteínas); > 95 % de sus proteínas vienen del núcleo
- Se dividen, no se forman de cero · plastos: del proplasto
- **Endosimbiosis**: mitocondria ← α-proteobacteria · cloroplasto ← cianobacteria
? Pruebas: «Te Mando A Revisar Fotos Pasadas» (tamaño, membrana doble, ADN circular, ribosomas, fisión, parentesco)
# Peroxisoma
- 1 membrana, **sin ADN ni ribosomas** · oxidasas (O₂ → H₂O₂) + **catalasa**
- Detoxificación, β-oxidación de ácidos grasos muy largos, plasmalógenos, ácidos biliares; en plantas, glioxisomas y fotorrespiración
- Nace del RE o se divide · proteínas con señal de 3 aa, entran **plegadas** (peroxinas) · no endosimbiótico
`,
    src: 'Diapositivas del Tema 4 (partes I–IV)',
    intro: R`De dónde sacan la energía las células, el ATP y los demás transportadores, el GTP como interruptor, mitocondrias y cloroplastos (quimiosmosis, fotosíntesis, ciclo de Calvin, genoma y origen endosimbiótico) y los peroxisomas como orgánulos de detoxificación y biomarcadores.`,
    theory: [
      { t: 'Fuentes de energía', h: R`
<ul>
<li>Las células necesitan un <strong>aporte continuo de energía</strong> para mantener su organización.</li>
<li><strong>Autótrofos:</strong> fabrican materia orgánica a partir de CO₂. <strong>Fotosintéticos</strong> (con luz): plantas, algas y cianobacterias. <strong>Quimiosintéticos</strong> (oxidando compuestos inorgánicos): algunas bacterias y arqueas.</li>
<li><strong>Heterótrofos:</strong> obtienen energía y carbono de la materia orgánica: animales, hongos y la mayoría de las bacterias.</li>
<li>La energía de los alimentos está en sus <strong>electrones</strong>: la célula los oxida paso a paso y guarda la energía en ATP.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Proceso</th><th>Dónde</th><th>Reacción</th></tr></thead><tbody>
<tr><td>Fotosíntesis</td><td>Cloroplastos (autótrofos)</td><td>CO₂ + H₂O + luz → azúcares + O₂</td></tr>
<tr><td>Respiración celular</td><td>Mitocondrias (heterótrofos y autótrofos)</td><td>azúcares + O₂ → CO₂ + H₂O + ATP</td></tr>
<tr><td>Trabajo celular</td><td>Toda la célula</td><td>ATP → trabajo (+ calor)</td></tr>
</tbody></table></div>
<div class="key"><p>La fotosíntesis capta la energía del Sol y la respiración la libera para fabricar ATP: entre ambas se cierra el <strong>ciclo del carbono y del oxígeno</strong> de la biosfera.</p></div>
<div class="eco"><p>Las <strong>bacterias nitrificantes</strong> son quimioautótrofas: oxidan amonio a nitrato. Son clave en el ciclo del nitrógeno del suelo y en la eliminación del nitrógeno de las aguas residuales en las depuradoras.</p></div>
<h3>De los alimentos al ATP</h3>
<ol class="steps-list">
<li><strong>Digestión</strong> de las macromoléculas en sus monómeros.</li>
<li><strong>Glucólisis</strong> (citosol): ruta muy antigua y casi universal, pero rinde poco: <strong>2 ATP por glucosa</strong>.</li>
<li><strong>Respiración aerobia</strong> (mitocondria): oxidación completa con O₂; unas <strong>15 veces más ATP</strong>.</li>
</ol>
<ul>
<li>Sin O₂, la <strong>fermentación</strong> regenera el NAD⁺ para que la glucólisis pueda continuar.</li>
<li>Reservas: <strong>glucógeno y grasas</strong> en animales; <strong>almidón y aceites</strong> en plantas.</li>
</ul>
<div class="mnemo"><p>La glucólisis da «2 y gracias»; la mitocondria multiplica por 15. Casi toda la energía de la glucosa se obtiene en la mitocondria y necesita oxígeno.</p></div>` },
      { t: 'El ATP y otros transportadores activados', h: R`
<p>El <strong>ATP</strong> (adenosín trifosfato: adenina + ribosa + 3 fosfatos) es la moneda energética de la célula y se recicla sin parar:</p>
$$\text{ATP}+\text{H}_2\text{O}\;\rightleftharpoons\;\text{ADP}+\text{P}_i\qquad \Delta G\approx-50\ \text{kJ/mol}$$
<ul>
<li>La <strong>hidrólisis</strong> da energía para el trabajo celular; la <strong>síntesis</strong> usa la energía de los alimentos o de la luz. El valor de −50 kJ/mol es el de las condiciones de la célula.</li>
<li>Libera mucha energía porque los productos son <strong>más estables</strong>: los fosfatos, con carga negativa, se repelen.</li>
<li><strong>Acoplamiento:</strong> una reacción desfavorable se hace posible si se une a la hidrólisis del ATP.</li>
<li>Se gasta en <strong>biosíntesis</strong> (proteínas, ácidos nucleicos, azúcares, lípidos), <strong>transporte activo</strong> (bomba de Na⁺/K⁺), <strong>movimiento</strong> (músculo, cilios, proteínas motoras) y <strong>señalización</strong> (quinasas que fosforilan proteínas).</li>
</ul>
<div class="key"><p>El ATP <strong>no es una reserva</strong> de energía (para eso están las grasas, el glucógeno y el almidón): es una <strong>moneda de intercambio</strong>. Una persona hidroliza cada día del orden de su propio peso en ATP.</p></div>
<h3>NADH, FADH₂, NADPH y acetil-CoA</h3>
<div class="tw"><table class="t"><thead><tr><th>Transportador</th><th>Lleva</th><th>Se forma en</th><th>Se usa en</th></tr></thead><tbody>
<tr><td>NADH</td><td>Electrones de alta energía</td><td>Glucólisis y ciclo del ácido cítrico</td><td>Cadena respiratoria → ATP</td></tr>
<tr><td>FADH₂</td><td>Electrones de alta energía</td><td>Ciclo del ácido cítrico</td><td>Cadena respiratoria → ATP</td></tr>
<tr><td>NADPH</td><td>Electrones para la biosíntesis</td><td>Fotosíntesis</td><td>Ciclo de Calvin, síntesis de ácidos grasos</td></tr>
<tr><td>Acetil-CoA</td><td>Un grupo acetilo (2 C)</td><td>Piruvato y ácidos grasos</td><td>Ciclo del ácido cítrico; síntesis de lípidos</td></tr>
</tbody></table></div>
<div class="mnemo"><p>NADH y NADPH son casi idénticos: el fosfato extra funciona como una etiqueta. La <strong>P</strong> de NAD<strong>P</strong>H es de <strong>P</strong>roducir (biosíntesis); el NADH va a la cadena respiratoria a fabricar ATP (catabolismo).</p></div>` },
      { t: 'El GTP: energía y control', h: R`
<ul>
<li><strong>GTP</strong> (guanosín trifosfato): como el ATP, pero con guanina; su hidrólisis libera una energía similar.</li>
<li>Se forma en el <strong>ciclo del ácido cítrico</strong> y se interconvierte con el ATP: GTP + ADP ⇄ GDP + ATP.</li>
<li>Da energía a procesos concretos: la <strong>síntesis de proteínas</strong> en el ribosoma, la <strong>polimerización de los microtúbulos</strong> y las <strong>dinaminas</strong> (cierran las vesículas de endocitosis y dividen las mitocondrias).</li>
<li><strong>Interruptor molecular:</strong> las proteínas de unión a GTP (<strong>GTPasas</strong>) están activas con GTP y se apagan al hidrolizarlo.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 560 170" role="img" aria-label="Interruptor GTPasa: la proteína unida a GDP está inactiva; al cambiar el GDP por GTP se activa, y al hidrolizar el GTP vuelve a quedar inactiva">${ARW}
<rect x="20" y="62" width="170" height="46" rx="10" class="flsurf2 stl" stroke-width="1.2"/>
<rect x="370" y="62" width="170" height="46" rx="10" class="flsoft stac" stroke-width="1.5"/>
<g font-size="12.5" fill="currentColor" text-anchor="middle">
<text x="105" y="82" font-weight="600">Proteína–GDP</text><text x="105" y="99" font-size="11.5" class="fmut">INACTIVA</text>
<text x="455" y="82" font-weight="600">Proteína–GTP</text><text x="455" y="99" font-size="11.5" class="flac" font-weight="600">ACTIVA</text>
<text x="280" y="50">cambia GDP por GTP</text><text x="280" y="66" font-size="11" class="fmut">(señal de activación)</text>
<text x="280" y="114">hidrólisis del GTP</text><text x="280" y="130" font-size="11" class="fmut">(actúa como reloj; sale fosfato)</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#ah)"><path d="M120,60 C180,12 380,12 440,60"/><path d="M440,110 C380,158 180,158 120,110"/></g>
</svg><figcaption>La proteína se enciende al cargar GTP y se apaga sola cuando lo hidroliza.</figcaption></figure>
<div class="tw"><table class="t"><thead><tr><th>GTPasa</th><th>Qué controla</th></tr></thead><tbody>
<tr><td>Ras</td><td>Señales de proliferación (mutada en muchos cánceres)</td></tr>
<tr><td>Proteínas G</td><td>Transmiten las señales de hormonas</td></tr>
<tr><td>Rab</td><td>Dirigen las vesículas (Tema 3)</td></tr>
<tr><td>Ran</td><td>Transporte a través del poro nuclear (Tema 3)</td></tr>
<tr><td>Tubulina β</td><td>Con GTP polimeriza en microtúbulos; al hidrolizarlo, el microtúbulo se desestabiliza (Tema 5)</td></tr>
</tbody></table></div>
<div class="key"><p>El ATP es la moneda energética general. El GTP aporta energía a procesos concretos y, sobre todo, funciona como <strong>señal de control</strong>: su hidrólisis indica <em>cuándo</em>, más que aportar mucha energía.</p></div>
<div class="mnemo"><p>Una GTPasa es como el <strong>temporizador de la luz de la escalera</strong>: al pulsar (cambiar GDP por GTP) se enciende, y se apaga sola cuando gasta el GTP.</p></div>` },
      { t: 'Quimiosmosis: la central hidroeléctrica', h: R`
<p>Las <strong>mitocondrias</strong> (en prácticamente todas las células eucariotas) y los <strong>cloroplastos</strong> (en plantas y algas verdes) tienen un sistema de membranas internas muy desarrollado, con complejos proteicos y <strong>ATP sintasa</strong>.</p>
<div class="tw"><table class="t"><thead><tr><th></th><th>Mitocondria</th><th>Cloroplasto</th></tr></thead><tbody>
<tr><td>Proceso</td><td>Fosforilación oxidativa: ATP «quemando» los alimentos</td><td>Fotosíntesis: ATP y NADPH con la luz y fijación del CO₂ en azúcares</td></tr>
<tr><td>Los electrones vienen de</td><td>Los alimentos</td><td>La luz (y el agua)</td></tr>
</tbody></table></div>
<div class="key"><p>En los dos casos, un <strong>flujo de electrones</strong> a través de una membrana genera un <strong>gradiente de protones</strong> (H⁺) que se usa para fabricar ATP: es el <strong>acoplamiento quimiosmótico</strong>.</p></div>
<figure class="fig"><svg class="wide" viewBox="0 0 680 300" role="img" aria-label="Quimiosmosis en la mitocondria: la cadena de transporte de electrones de la membrana interna bombea H⁺ al espacio intermembrana y los H⁺ vuelven a la matriz por la ATP sintasa, que fabrica ATP">${ARW}
<rect x="0" y="0" width="680" height="118" class="flsoft"/>
<rect x="0" y="118" width="680" height="44" class="flsurf2"/>
<line x1="0" y1="118" x2="680" y2="118" stroke="currentColor"/><line x1="0" y1="162" x2="680" y2="162" stroke="currentColor"/>
<g font-size="12.5" fill="currentColor">
<text x="14" y="24" font-weight="600">Espacio intermembrana</text>
<text x="14" y="41" font-size="11.5" class="fmut">el embalse: muchos H⁺</text>
<text x="14" y="145" font-size="11.5" class="fmut">membrana interna</text>
<text x="14" y="274" font-weight="600">Matriz</text>
<text x="14" y="291" font-size="11.5" class="fmut">pocos H⁺; aquí se fabrica el ATP</text>
</g>
<g class="fl1" fill-opacity=".85"><rect x="150" y="106" width="52" height="68" rx="12"/><rect x="240" y="106" width="52" height="68" rx="12"/><rect x="330" y="106" width="52" height="68" rx="12"/></g>
<g class="fl2"><rect x="500" y="110" width="56" height="60" rx="10"/><rect x="522" y="170" width="12" height="24"/><circle cx="528" cy="218" r="25"/></g>
<polyline points="118,206 160,150 372,150 412,206" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#ah)"/>
<g stroke="currentColor" stroke-width="1.6" marker-end="url(#ah)"><line x1="176" y1="196" x2="176" y2="86"/><line x1="266" y1="196" x2="266" y2="86"/><line x1="356" y1="196" x2="356" y2="86"/><line x1="528" y1="62" x2="528" y2="150"/></g>
<g font-size="12" fill="currentColor" text-anchor="middle">
<text x="176" y="212">H⁺</text><text x="266" y="212">H⁺</text><text x="356" y="212">H⁺</text>
<text x="176" y="78">H⁺</text><text x="266" y="78">H⁺</text><text x="356" y="78">H⁺</text>
<text x="222" y="52">H⁺</text><text x="312" y="40">H⁺</text><text x="420" y="60">H⁺</text><text x="460" y="96">H⁺</text><text x="610" y="40">H⁺</text><text x="640" y="92">H⁺</text><text x="528" y="56">H⁺</text>
<text x="300" y="282">H⁺</text><text x="450" y="280">H⁺</text>
<text x="110" y="222" font-weight="600">NADH</text>
<text x="420" y="222">O₂ → H₂O</text>
<text x="311" y="144" font-size="11">e⁻</text>
<text x="266" y="250" font-size="11.5" class="fmut">cadena de transporte de electrones (bombea H⁺)</text>
<text x="528" y="262">ADP + P<tspan font-size="9" dy="3">i</tspan><tspan dy="-3"> → </tspan><tspan font-weight="600">ATP</tspan></text>
</g>
<g font-size="12.5" fill="currentColor"><text x="566" y="137">ATP sintasa</text><text x="566" y="153" font-size="11" class="fmut">(la turbina)</text></g>
</svg><figcaption>Los electrones (línea discontinua) pasan del NADH al O₂; con su energía, la cadena bombea H⁺ al espacio intermembrana. Los H⁺ solo pueden volver a la matriz atravesando la ATP sintasa, que gira y fabrica ATP.</figcaption></figure>
<div class="mnemo"><p>Una <strong>central hidroeléctrica</strong>: la cadena de transporte de electrones bombea protones a un embalse (el espacio intermembrana) y la ATP sintasa es la turbina que genera energía (ATP) cuando vuelven a bajar.</p></div>` },
      { t: 'La mitocondria', h: R`
<ul>
<li>Ocupa ≈ <strong>20 %</strong> del volumen del citoplasma; mide <strong>0,5–1 µm</strong> de diámetro.</li>
<li><strong>Membrana externa:</strong> llena de <strong>porinas</strong>, permeable a moléculas pequeñas (hasta ≈ 5000 Da).</li>
<li><strong>Membrana interna:</strong> selectiva (iones y moléculas pequeñas) y plegada en <strong>crestas</strong>, que llevan las proteínas de la cadena de electrones.</li>
<li><strong>Matriz:</strong> el compartimento interno.</li>
<li>Se colocan donde más energía se gasta, guiadas por los microtúbulos (<strong>plasticidad mitocondrial</strong>). Los músculos de vuelo de insectos y aves migratorias están repletos: la densidad de mitocondrias indica la actividad metabólica de un tejido.</li>
</ul>
<h3>De los alimentos al ATP</h3>
<ol class="steps-list">
<li>El <strong>piruvato</strong> (de la glucólisis) y los <strong>ácidos grasos</strong> entran en la mitocondria y dan <strong>acetil-CoA</strong>.</li>
<li>El acetil-CoA se oxida en el <strong>ciclo del ácido cítrico</strong>: sale CO₂ y se forma NADH.</li>
<li>El NADH cede sus electrones a la <strong>cadena de transporte de electrones</strong>; los electrones llegan al O₂ y se genera un gradiente de H⁺. Es la <strong>fosforilación oxidativa</strong>: la síntesis de ATP depende del consumo de O₂.</li>
<li>El gradiente impulsa la <strong>ATP sintasa</strong>: ≈ <strong>26 ATP por glucosa</strong>.</li>
</ol>
<div class="mnemo"><p>El <strong>CO₂</strong> que espiramos sale del <strong>ciclo del ácido cítrico</strong>; el <strong>O₂</strong> que respiramos se gasta al <strong>final de la cadena</strong> y se convierte en agua.</p></div>
<h3>ATP sintasa</h3>
<ul>
<li>Complejo de <strong>más de 23 subunidades</strong> que fabrica ATP a partir de ADP y P<sub>i</sub> gracias al gradiente electroquímico.</li>
<li>Partes: <strong>anillo rotor</strong> en la membrana (por donde fluyen los H⁺), <strong>tallo central</strong>, <strong>tallo periférico</strong> y <strong>cabeza catalítica</strong> (donde se sintetiza el ATP).</li>
<li>El gradiente de H⁺ también impulsa otros transportadores de la membrana interna: mete en la matriz ADP, fosfato y piruvato.</li>
</ul>` },
      { t: 'El cloroplasto y la fase luminosa', h: R`
<p>De la hoja al cloroplasto: las células del <strong>mesófilo</strong> de la hoja están llenas de cloroplastos.</p>
<ul>
<li><strong>Membrana externa, membrana interna y espacio intermembrana</strong>, como en la mitocondria.</li>
<li><strong>Estroma:</strong> el compartimento interno; aquí se fija el carbono y se fabrica el ATP.</li>
<li><strong>Membrana tilacoidal:</strong> un tercer sistema de membranas, con el sistema fotosintético. Encierra el <strong>lumen tilacoidal</strong>, un tercer compartimento.</li>
<li>Los tilacoides apilados forman los <strong>grana</strong>.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th></th><th>Mitocondria</th><th>Cloroplasto</th></tr></thead><tbody>
<tr><td>Cadena de electrones y ATP sintasa</td><td>Membrana interna (crestas)</td><td>Membrana tilacoidal</td></tr>
<tr><td>Los H⁺ se bombean hacia…</td><td>El espacio intermembrana</td><td>El lumen tilacoidal</td></tr>
<tr><td>El ATP se fabrica en…</td><td>La matriz</td><td>El estroma</td></tr>
<tr><td>Los electrones vienen de…</td><td>Los alimentos</td><td>La luz (y el agua)</td></tr>
</tbody></table></div>
<h3>Fotosíntesis: dos etapas</h3>
<ul>
<li><strong>Fase dependiente de la luz</strong> (membrana tilacoidal): necesita luz y H₂O; produce ATP, NADPH y O₂.</li>
<li><strong>Fijación del carbono</strong> (estroma): usa ese ATP y ese NADPH para convertir el CO₂ en materia orgánica (ciclo de Calvin).</li>
</ul>
$$\text{H}_2\text{O}+\text{NADP}^+ +\text{ADP}+\text{P}_i+\text{luz}\;\longrightarrow\;\text{NADPH}+\text{ATP}+\text{O}_2$$
<ul>
<li><strong>Fotosistema II:</strong> rompe el agua (<strong>fotólisis</strong>: se libera O₂) y aporta electrones a la bomba de protones; el gradiente mueve la ATP sintasa: <strong>fotofosforilación</strong>.</li>
<li><strong>Fotosistema I:</strong> transfiere electrones de alta energía a una enzima que produce <strong>NADPH</strong>.</li>
<li>Los electrones van del fotosistema II al I: juntos los elevan al nivel de energía necesario para producir tanto ATP como NADPH.</li>
</ul>
<div class="ojo"><p>El fotosistema II actúa <strong>antes</strong> que el I: se numeraron por orden de descubrimiento, no por el orden en que trabajan.</p></div>
<div class="eco"><p>El O₂ de la atmósfera procede de la <strong>fotólisis del agua</strong>. Hace unos <strong>2400 millones de años</strong>, las cianobacterias provocaron la <strong>Gran Oxidación</strong>: el O₂ se acumuló, se formó la capa de ozono y aparecieron los organismos que respiran oxígeno.</p></div>` },
      { t: 'Ciclo de Calvin y Rubisco', h: R`
$$\text{NADPH}+\text{ATP}+\text{CO}_2\;\longrightarrow\;\text{C}_6\text{H}_{12}\text{O}_6$$
<p>La fijación del carbono usa el ATP y el NADPH de la fase luminosa para convertir el CO₂ en azúcares. Tiene tres fases:</p>
<ol class="steps-list">
<li><strong>Carboxilación:</strong> la <strong>Rubisco</strong> (ribulosa bifosfato carboxilasa) une una molécula de CO₂ a la <strong>ribulosa-1,5-bifosfato</strong> (RuBP).</li>
<li><strong>Reducción:</strong> se gastan ATP y NADPH para producir <strong>gliceraldehído-3-fosfato</strong> (G3P).</li>
<li><strong>Regeneración:</strong> parte del G3P se usa para reponer la ribulosa-1,5-bifosfato.</li>
</ol>
<figure class="fig"><svg class="wide" viewBox="0 0 600 320" role="img" aria-label="Ciclo de Calvin: la Rubisco fija 3 CO₂ en la carboxilación; la reducción gasta 6 ATP y 6 NADPH y produce 6 G3P, de los que sale 1; la regeneración gasta 3 ATP y repone 3 RuBP">${ARW}
<g class="flsoft stac" stroke-width="1.5"><rect x="230" y="48" width="140" height="34" rx="9"/><rect x="335" y="208" width="130" height="34" rx="9"/><rect x="135" y="208" width="130" height="34" rx="9"/></g>
<g font-size="12.5" fill="currentColor" text-anchor="middle">
<text x="300" y="70" font-weight="600">Carboxilación</text>
<text x="400" y="230" font-weight="600">Reducción</text>
<text x="200" y="230" font-weight="600">Regeneración</text>
<text x="300" y="158" font-size="14" font-weight="600">Ciclo de Calvin</text>
<text x="300" y="176" font-size="11.5" class="fmut">en el estroma</text>
<text x="300" y="18">3 CO₂</text>
<text x="532" y="212">6 ATP + 6 NADPH</text>
<text x="70" y="214">3 ATP</text>
<text x="300" y="284" font-size="12">5 G3P</text>
<text x="400" y="310">1 G3P → azúcares, lípidos, aminoácidos</text>
</g>
<text x="380" y="71" font-size="12" class="flac" font-weight="600">Rubisco</text>
<g font-size="12" fill="currentColor"><text x="452" y="132">6 moléculas de 3 C</text><text x="150" y="133" text-anchor="end">3 RuBP (5 C)</text></g>
<g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#ah)">
<path d="M370,74 C440,90 458,160 428,204"/><path d="M345,244 C320,272 280,272 255,244"/><path d="M172,206 C142,160 160,92 228,72"/>
<line x1="300" y1="24" x2="300" y2="46"/><line x1="594" y1="225" x2="469" y2="225"/><line x1="25" y1="225" x2="131" y2="225"/><line x1="400" y1="244" x2="400" y2="292"/>
</g>
</svg><figcaption>Por cada vuelta de 3 CO₂: la reducción gasta 6 ATP y 6 NADPH y la regeneración 3 ATP. Sale 1 G3P neto; los otros 5 reponen las 3 RuBP.</figcaption></figure>
<div class="key"><p><strong>Balance:</strong> por cada <strong>3 CO₂</strong> que entran se obtiene <strong>1 G3P neto</strong> y se consumen <strong>9 ATP y 6 NADPH</strong>. El G3P es el punto de partida de casi toda la materia orgánica de la planta: azúcares, lípidos y, junto con el nitrógeno del suelo, aminoácidos.</p></div>
<div class="mnemo"><p>«<strong>3-1-9-6</strong>»: 3 CO₂ → 1 G3P con 9 ATP y 6 NADPH. Una glucosa (6 C) son 2 G3P: 6 CO₂, 18 ATP y 12 NADPH.</p></div>
<ul>
<li>La Rubisco es <strong>muy lenta</strong> (≈ 3 moléculas por segundo), así que la planta fabrica muchísima: hasta el <strong>50 % de la proteína del cloroplasto</strong>. Es la proteína más abundante de la Tierra.</li>
<li>Casi todo el carbono orgánico de los ecosistemas ha pasado por la Rubisco.</li>
<li>En las plantas, cloroplastos y mitocondrias <strong>colaboran</strong> para suministrar metabolitos y ATP a las células.</li>
</ul>
<div class="eco"><p>La fijación de CO₂ por las plantas y el fitoplancton retira CO₂ de la atmósfera: por eso <strong>bosques, praderas marinas y océanos son sumideros de carbono</strong>.</p></div>` },
      { t: 'Genoma, biogénesis y plastos', h: R`
<ul>
<li>Mitocondrias y cloroplastos tienen <strong>ADN propio</strong>, pero con muy pocos genes: la mitocondria humana fabrica solo <strong>13 proteínas</strong> de las más de mil que contiene (de la cadena de transporte de electrones y de la ATP sintasa). El cloroplasto fabrica, por ejemplo, parte de la Rubisco y del fotosistema II.</li>
<li>El resto se fabrica en el citosol y se <strong>importa</strong> gastando ATP/GTP: <strong>más del 95 %</strong> de sus proteínas están codificadas en el <strong>núcleo</strong>.</li>
<li>Para formar cada orgánulo cooperan <strong>dos genomas</strong>: el nuclear y el del propio orgánulo.</li>
</ul>
<div class="eco"><p>Un gen del ADN mitocondrial presente en el agua o el suelo (<strong>ADN ambiental</strong>) sirve de marcador genético para saber qué especies hay sin capturarlas: útil para detectar especies invasoras o amenazadas.</p></div>
<h3>Biogénesis</h3>
<ul>
<li>Las mitocondrias <strong>no se forman de cero</strong>: proceden de otras mitocondrias (según las necesidades de energía de la célula), incorporan proteínas y lípidos importados y se dividen.</li>
<li>Los cloroplastos proceden de otros plastos. El <strong>proplasto</strong> (sin diferenciar, en los meristemos) da lugar a cloroplastos, etioplastos, cromoplastos y amiloplastos.</li>
<li>Todos los plastos de una planta tienen el <strong>mismo ADN</strong>, son <strong>interconvertibles</strong> y se multiplican por <strong>fisión</strong>.</li>
</ul>
<figure class="fig"><svg class="wide" viewBox="0 0 680 232" role="img" aria-label="El proplasto da cloroplastos con luz, etioplastos en oscuridad y amiloplastos; el etioplasto pasa a cloroplasto con luz y el cloroplasto a cromoplasto cuando madura el fruto">${ARW}
<g class="flsurf2 stl" stroke-width="1.2"><rect x="10" y="92" width="130" height="46" rx="9"/><rect x="230" y="10" width="180" height="46" rx="9"/><rect x="230" y="174" width="180" height="46" rx="9"/><rect x="495" y="92" width="175" height="46" rx="9"/></g>
<rect x="245" y="92" width="150" height="46" rx="9" class="flsoft stac" stroke-width="1.5"/>
<g font-size="12.5" fill="currentColor" text-anchor="middle">
<text x="75" y="112" font-weight="600">Proplasto</text><text x="75" y="129" font-size="11" class="fmut">(meristemos)</text>
<text x="320" y="30" font-weight="600">Etioplasto</text><text x="320" y="47" font-size="11" class="fmut">sin clorofila: plántula pálida</text>
<text x="320" y="112" font-weight="600">Cloroplasto</text><text x="320" y="129" font-size="11" class="fmut">fotosíntesis</text>
<text x="320" y="194" font-weight="600">Amiloplasto</text><text x="320" y="211" font-size="11" class="fmut">almidón: patata, raíz</text>
<text x="582" y="112" font-weight="600">Cromoplasto</text><text x="582" y="129" font-size="10.5" class="fmut">carotenoides: flores y frutos</text>
</g>
<g stroke="currentColor" stroke-width="1.5" fill="none" marker-end="url(#ah)"><line x1="112" y1="90" x2="228" y2="42"/><line x1="320" y1="58" x2="320" y2="90"/><line x1="142" y1="115" x2="243" y2="115"/><line x1="112" y1="140" x2="228" y2="188"/><line x1="397" y1="115" x2="493" y2="115"/></g>
<g font-size="11.5" class="fmut" text-anchor="middle"><text x="152" y="56">oscuridad</text><text x="336" y="78" text-anchor="start">luz</text><text x="192" y="108">luz</text><text x="445" y="106">maduración</text><text x="445" y="132">(tomate)</text></g>
</svg><figcaption>Todos los plastos parten del proplasto y pueden convertirse unos en otros: la plántula que crece a oscuras es pálida (etioplastos) y se vuelve verde al recibir luz.</figcaption></figure>` },
      { t: 'Origen endosimbiótico', h: R`
<p>Mitocondrias y cloroplastos descienden de bacterias englobadas por una célula ancestral: la mitocondria, de una <strong>α-proteobacteria</strong> (primeras células eucariotas); el cloroplasto, de una <strong>cianobacteria</strong> (primeras células eucariotas vegetales, que ya tenían mitocondrias).</p>
<div class="tw"><table class="t"><thead><tr><th>Prueba</th><th>Por qué apunta a una bacteria</th></tr></thead><tbody>
<tr><td>Tamaño</td><td>Similar al de una bacteria</td></tr>
<tr><td>Doble membrana</td><td>La interna tiene lípidos típicos de bacterias: cardiolipina (mitocondria), galactolípidos (cloroplasto)</td></tr>
<tr><td>ADN propio</td><td>Circular y sin histonas, como el bacteriano</td></tr>
<tr><td>Ribosomas propios</td><td>De tipo bacteriano y sensibles a antibióticos</td></tr>
<tr><td>División por fisión</td><td>Nunca se forman de nuevo: se dividen como bacterias</td></tr>
<tr><td>Parentesco genético</td><td>Sus genes se parecen a los de α-proteobacterias y cianobacterias</td></tr>
</tbody></table></div>
<div class="mnemo"><p>«<strong>T</strong>e <strong>M</strong>ando <strong>A</strong> <strong>R</strong>evisar <strong>F</strong>otos <strong>P</strong>asadas»: Tamaño, Membrana doble, ADN, Ribosomas, Fisión y Parentesco.</p></div>
<p>Pero hoy <strong>no pueden vivir fuera de la célula</strong>: durante la evolución, la mayoría de sus genes pasaron al núcleo.</p>
<h3>Endosimbiosis que vemos hoy</h3>
<ul>
<li><strong>Paramecio con Chlorella:</strong> un protozoo que lleva algas verdes en su interior.</li>
<li><strong>Corales con zooxantelas:</strong> las algas les aportan alimento por fotosíntesis.</li>
</ul>
<div class="eco"><p>Si el agua se calienta demasiado, el coral expulsa sus zooxantelas y pierde el color (<strong>blanqueamiento</strong>); si dura, muere. Es una de las grandes amenazas del calentamiento de los océanos.</p></div>` },
      { t: 'Más que energía: otras funciones', h: R`
<p>Además de transformar energía, mitocondrias y cloroplastos son <strong>centros metabólicos</strong>: fabrican, almacenan y regulan moléculas esenciales para toda la célula.</p>
<h3>Mitocondria</h3>
<ul>
<li>Oxidación de ácidos grasos (β-oxidación).</li>
<li>Ciclo del ácido cítrico: también aporta piezas para fabricar aminoácidos.</li>
<li>Almacén y regulador del calcio (Ca²⁺).</li>
<li>Síntesis del grupo hemo y de algunos lípidos.</li>
<li>Control de la muerte celular programada (<strong>apoptosis</strong>).</li>
<li>Producción de calor (<strong>grasa parda</strong>).</li>
</ul>
<h3>Cloroplasto</h3>
<ul>
<li>Almacén de almidón.</li>
<li>Síntesis de ácidos grasos.</li>
<li>Síntesis de aminoácidos, incluidos los aromáticos.</li>
<li>Asimilación del nitrógeno y del azufre del suelo.</li>
<li>Síntesis de pigmentos (clorofilas, carotenoides).</li>
<li><strong>Fotorrespiración</strong>, junto con el peroxisoma y la mitocondria.</li>
</ul>` },
      { t: 'Peroxisomas', h: R`
<ul>
<li>En <strong>todas</strong> las células eucariotas (abundantes en hígado y riñón); <strong>una sola membrana</strong>; 0,1–1 µm.</li>
<li><strong>Sin ADN ni ribosomas</strong>: todas sus proteínas vienen del núcleo.</li>
<li>Pueden tener inclusiones o cristales de enzimas (catalasa, urato oxidasa). Su número y sus enzimas varían según la célula y sus necesidades (en el hígado de rata, núcleo cristalino de urato oxidasa; en la hoja, junto a cloroplastos y mitocondrias; en semillas, glioxisomas junto a gotas de lípidos).</li>
<li>Enzimas clave: <strong>oxidasas</strong> (usan O₂ para oxidar moléculas y producen H₂O₂) y <strong>catalasa</strong> (elimina el H₂O₂).</li>
</ul>
<div class="key"><p>Junto con las mitocondrias, son los principales consumidores de O₂ de la célula, pero <strong>no lo usan para obtener energía</strong>, sino para oxidar moléculas.</p></div>
<h3>Funciones</h3>
<ol class="steps-list">
<li><strong>Oxidación y detoxificación.</strong> Oxidasas: $\text{RH}_2+\text{O}_2\to\text{R}+\text{H}_2\text{O}_2$. La catalasa usa ese H₂O₂ para oxidar tóxicos (etanol, formaldehído, fenoles) o lo descompone: $2\,\text{H}_2\text{O}_2\to2\,\text{H}_2\text{O}+\text{O}_2$.</li>
<li><strong>Degradación de ácidos grasos:</strong> β-oxidación de los de cadena muy larga o ramificados, que se acortan y pasan a la mitocondria. En plantas y levaduras, toda la β-oxidación ocurre aquí.</li>
<li><strong>Síntesis de lípidos:</strong> inicio de los <strong>plasmalógenos</strong> (fosfolípidos de la mielina) y, en el hígado, de los <strong>ácidos biliares</strong>.</li>
<li><strong>En plantas:</strong> los <strong>glioxisomas</strong> (ciclo del glioxilato) convierten las grasas de las semillas en azúcares —los animales no pueden— y participan en la <strong>fotorrespiración</strong>, con cloroplasto y mitocondria.</li>
</ol>
<div class="eco"><p><strong>Biomarcador de contaminación:</strong> ante hidrocarburos, fármacos u otros tóxicos aparecen <strong>más peroxisomas, más grandes y con más enzimas</strong>.</p></div>
<h3>Formación y origen</h3>
<ul>
<li><strong>Vía 1, nacen del RE:</strong> brotan vesículas precursoras que se fusionan y crecen.</li>
<li><strong>Vía 2, crecen y se dividen:</strong> incorporan proteínas peroxisomales y lípidos del citosol y se dividen por fisión.</li>
<li>La mayoría de sus proteínas transmembrana vienen del RE; las internas se importan del citosol (ribosomas libres) con proteínas importadoras, las <strong>peroxinas</strong> (Pex).</li>
<li>Las proteínas importadas llevan una <strong>señal corta de 3 aminoácidos</strong> en su extremo final y entran <strong>ya plegadas</strong>, a diferencia de lo que ocurre en mitocondrias y cloroplastos.</li>
<li>Si una célula los pierde todos, se vuelven a formar desde el RE; las mitocondrias y los cloroplastos, nunca.</li>
</ul>
<div class="key"><p><strong>Origen no endosimbiótico:</strong> no tienen ADN ni ribosomas, sus proteínas son de tipo eucariota y su membrana procede del RE.</p></div>
<div class="mnemo"><p>El peroxisoma es la <strong>depuradora</strong> de la célula: usa O₂ para oxidar tóxicos, y la catalasa limpia el agua oxigenada (H₂O₂) que se forma.</p></div>` },
      { t: 'Tres orgánulos comparados', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Mitocondria</th><th>Cloroplasto</th><th>Peroxisoma</th></tr></thead><tbody>
<tr><td>Membranas</td><td>2 (interna con crestas)</td><td>2 + tilacoides</td><td>1</td></tr>
<tr><td>ADN y ribosomas propios</td><td>Sí</td><td>Sí</td><td>No</td></tr>
<tr><td>Relación con el O₂</td><td>Lo consume (→ H₂O)</td><td>Lo produce (desde el H₂O)</td><td>Lo consume (→ H₂O₂)</td></tr>
<tr><td>Función principal</td><td>ATP (fosforilación oxidativa)</td><td>Fotosíntesis</td><td>Oxidaciones y detoxificación</td></tr>
<tr><td>Presencia</td><td>Casi todos los eucariotas</td><td>Plantas y algas</td><td>Todos los eucariotas</td></tr>
<tr><td>Formación</td><td>Crecimiento y fisión</td><td>Crecimiento y fisión</td><td>Desde el RE y por fisión</td></tr>
<tr><td>Origen</td><td>Endosimbiosis (α-proteobacteria)</td><td>Endosimbiosis (cianobacteria)</td><td>No endosimbiótico (RE)</td></tr>
<tr><td>Interés ambiental</td><td>Diana de plaguicidas</td><td>Diana de herbicidas; sumidero de CO₂</td><td>Biomarcador de contaminación</td></tr>
</tbody></table></div>
<div class="key"><p>La energía del Sol entra por los <strong>cloroplastos</strong>, las <strong>mitocondrias</strong> la convierten en ATP y los <strong>peroxisomas</strong> usan el O₂ para oxidar y proteger a la célula frente a moléculas tóxicas.</p></div>` },
    ],
    map: { t: 'Orgánulos y energía', c: [
      { t: 'Fuentes de energía', c: [
        { t: 'Autótrofos: foto- y quimiosintéticos', n: 'Las bacterias nitrificantes oxidan amonio a nitrato.' }, { t: 'Heterótrofos' },
        { t: 'Glucólisis: 2 ATP; respiración: ×15' }, { t: 'Fermentación: regenera NAD⁺' }] },
      { t: 'Transportadores activados', c: [
        { t: 'ATP: moneda, no reserva', n: 'Hidrólisis ≈ −50 kJ/mol; acoplamiento.' }, { t: 'NADH y FADH₂ → cadena → ATP' }, { t: 'NADPH → biosíntesis' }, { t: 'Acetil-CoA: grupo acetilo' },
        { t: 'GTP: energía y control', n: 'GTPasas: Ras, proteínas G, Rab, Ran, tubulina β.' }] },
      { t: 'Quimiosmosis', n: 'Flujo de electrones → gradiente de H⁺ → ATP sintasa (la turbina).', c: [
        { t: 'Mitocondria', n: '20 % del volumen; crestas; porinas (5000 Da).', c: [{ t: 'Acetil-CoA → ciclo del ácido cítrico (CO₂)' }, { t: 'Cadena → O₂ → H₂O' }, { t: 'ATP sintasa: ≈ 26 ATP/glucosa' }] },
        { t: 'Cloroplasto', n: 'Estroma, tilacoides, lumen y grana.', c: [{ t: 'PSII: fotólisis del agua → O₂' }, { t: 'PSI → NADPH' }, { t: 'Calvin: 3 CO₂ → 1 G3P', n: '9 ATP y 6 NADPH. Rubisco: lenta pero abundantísima; sumideros de carbono.' }] }] },
      { t: 'Genoma y origen', c: [
        { t: '13 proteínas propias; más del 95 % vienen del núcleo' }, { t: 'No se forman de cero: fisión' }, { t: 'Plastos interconvertibles' },
        { t: 'Endosimbiosis', n: 'Tamaño, Membrana doble, ADN circular, Ribosomas bacterianos, Fisión y Parentesco.' }] },
      { t: 'Peroxisoma', n: '1 membrana, sin ADN; nace del RE.', c: [
        { t: 'Oxidasas → H₂O₂; catalasa' }, { t: 'β-oxidación de cadenas muy largas' }, { t: 'Plasmalógenos, ácidos biliares' }, { t: 'Glioxisomas, fotorrespiración' }, { t: 'Biomarcador de contaminación' }] },
    ] },
    cards: [
      { f: 'Autótrofo y heterótrofo', b: 'Autótrofo: fabrica materia orgánica a partir de CO₂ (con luz o con compuestos inorgánicos). Heterótrofo: toma energía y carbono de la materia orgánica.' },
      { f: 'Quimiosintéticos', b: 'Autótrofos que obtienen energía oxidando compuestos inorgánicos: algunas bacterias y arqueas.' },
      { f: 'Bacterias nitrificantes', b: 'Quimioautótrofas que oxidan amonio a nitrato: ciclo del nitrógeno del suelo y depuración de aguas residuales.' },
      { f: '¿Dónde está la energía de los alimentos?', b: 'En sus electrones: la célula los oxida paso a paso y guarda la energía en ATP.' },
      { f: 'Rendimiento de la glucólisis', b: '2 ATP por glucosa. La respiración aerobia da unas 15 veces más.', m: '«2 y gracias».' },
      { f: '¿Para qué sirve la fermentación?', b: 'Regenera el NAD⁺ para que la glucólisis continúe sin O₂.' },
      { f: 'Reservas de energía', b: 'Glucógeno y grasas en animales; almidón y aceites en plantas. El ATP no es una reserva.' },
      { f: 'Hidrólisis del ATP', b: 'ATP + H₂O → ADP + Pi, ≈ −50 kJ/mol en la célula. Libera energía porque los productos son más estables (los fosfatos se repelen).' },
      { f: 'Acoplamiento energético', b: 'Una reacción desfavorable se hace posible si se une a la hidrólisis del ATP.' },
      { f: '¿En qué se gasta el ATP?', b: 'Biosíntesis, transporte activo (bomba de Na⁺/K⁺), movimiento y señalización (quinasas).' },
      { f: 'NADH frente a NADPH', b: 'NADH: electrones para fabricar ATP (catabolismo). NADPH: electrones para la biosíntesis.', m: 'La P de NADPH es de Producir.' },
      { f: 'Acetil-CoA', b: 'Lleva un grupo acetilo (2 C). Se forma a partir de piruvato y ácidos grasos y entra en el ciclo del ácido cítrico.' },
      { f: 'GTP', b: 'Como el ATP pero con guanina. Se forma en el ciclo del ácido cítrico; da energía a la síntesis de proteínas, los microtúbulos y las dinaminas.' },
      { f: 'GTPasa como interruptor', b: 'Activa con GTP; al hidrolizarlo a GDP se apaga (la hidrólisis actúa como reloj).', m: 'Temporizador de la luz de la escalera.' },
      { f: 'Cinco GTPasas', b: 'Ras (proliferación), proteínas G (hormonas), Rab (vesículas), Ran (poro nuclear) y tubulina β (microtúbulos).' },
      { f: 'Acoplamiento quimiosmótico', b: 'Un flujo de electrones a través de una membrana crea un gradiente de H⁺ que la ATP sintasa usa para fabricar ATP.', m: 'Central hidroeléctrica: embalse de H⁺ y turbina.' },
      { f: 'Datos de la mitocondria', b: '≈ 20 % del volumen del citoplasma, 0,5–1 µm; membrana externa con porinas (≈ 5000 Da) e interna plegada en crestas.' },
      { f: '¿Dónde se acumulan las mitocondrias?', b: 'Donde más energía se gasta (p. ej. músculos de vuelo): su densidad indica la actividad metabólica del tejido.' },
      { f: '¿De dónde sale el CO₂ que espiramos?', b: 'Del ciclo del ácido cítrico. El O₂ se gasta al final de la cadena y forma agua.' },
      { f: 'Fosforilación oxidativa', b: 'Síntesis de ATP que depende del consumo de O₂: los electrones bajan por la cadena hasta el O₂ y generan el gradiente de H⁺.' },
      { f: 'ATP sintasa', b: 'Más de 23 subunidades: anillo rotor (pasan los H⁺), tallos central y periférico y cabeza catalítica. ≈ 26 ATP por glucosa.' },
      { f: 'Compartimentos del cloroplasto', b: 'Membrana externa, interna, espacio intermembrana, estroma, membrana tilacoidal y lumen tilacoidal. Tilacoides apilados = grana.' },
      { f: '¿Hacia dónde se bombean los H⁺ en el cloroplasto?', b: 'Hacia el lumen tilacoidal; el ATP se fabrica en el estroma.' },
      { f: 'Fotosistema II', b: 'Rompe el agua (fotólisis, sale O₂) y alimenta la bomba de protones: fotofosforilación.' },
      { f: 'Fotosistema I', b: 'Pasa electrones de alta energía a una enzima que fabrica NADPH.' },
      { f: 'Gran Oxidación', b: 'Hace ≈ 2400 millones de años, las cianobacterias acumularon O₂: capa de ozono y organismos aerobios.' },
      { f: 'Fases del ciclo de Calvin', b: 'Carboxilación (Rubisco + CO₂ + RuBP), reducción (ATP y NADPH → G3P) y regeneración de la RuBP.' },
      { f: 'Balance del ciclo de Calvin', b: '3 CO₂ → 1 G3P neto, con 9 ATP y 6 NADPH.', m: '3-1-9-6.' },
      { f: 'Rubisco', b: 'Muy lenta (≈ 3 moléculas/s) pero hasta el 50 % de la proteína del cloroplasto: la proteína más abundante de la Tierra.' },
      { f: '¿Por qué los bosques y océanos son sumideros de carbono?', b: 'Porque plantas y fitoplancton fijan el CO₂ atmosférico mediante la Rubisco.' },
      { f: '¿Cuántas proteínas fabrica la mitocondria humana?', b: 'Solo 13 de más de mil; más del 95 % de sus proteínas están codificadas en el núcleo.' },
      { f: 'ADN ambiental mitocondrial', b: 'Genes mitocondriales en agua o suelo que identifican especies sin capturarlas (invasoras o amenazadas).' },
      { f: 'Tipos de plastos', b: 'Proplasto → cloroplasto (luz), etioplasto (oscuridad), cromoplasto (carotenoides) y amiloplasto (almidón).' },
      { f: 'Pruebas de la endosimbiosis', b: 'Tamaño, doble membrana, ADN circular sin histonas, ribosomas bacterianos, fisión y parentesco genético.', m: 'Te Mando A Revisar Fotos Pasadas.' },
      { f: 'Antepasados de mitocondrias y cloroplastos', b: 'Mitocondria: α-proteobacteria. Cloroplasto: cianobacteria.' },
      { f: 'Blanqueamiento del coral', b: 'Con el agua demasiado caliente, el coral expulsa sus zooxantelas, pierde el color y puede morir.' },
      { f: 'Otras funciones de la mitocondria', b: 'β-oxidación, Ca²⁺, grupo hemo, apoptosis y calor (grasa parda).' },
      { f: 'Otras funciones del cloroplasto', b: 'Almidón, ácidos grasos, aminoácidos (incluidos aromáticos), asimilación de N y S, pigmentos y fotorrespiración.' },
      { f: 'Peroxisoma: estructura', b: 'Una membrana, 0,1–1 µm, sin ADN ni ribosomas; en todas las células eucariotas (abundantes en hígado y riñón).' },
      { f: 'Oxidasas y catalasa', b: 'Las oxidasas usan O₂ y producen H₂O₂; la catalasa lo usa para oxidar tóxicos o lo descompone en agua y O₂.' },
      { f: 'Funciones del peroxisoma', b: 'Detoxificación, β-oxidación de ácidos grasos muy largos, plasmalógenos y ácidos biliares; en plantas, glioxisomas y fotorrespiración.' },
      { f: 'Peroxisomas como biomarcadores', b: 'Ante hidrocarburos, fármacos u otros tóxicos: más peroxisomas, más grandes y con más enzimas.' },
      { f: 'Importación de proteínas al peroxisoma', b: 'Señal de 3 aminoácidos en el extremo final; entran ya plegadas, con ayuda de las peroxinas (Pex).' },
      { f: '¿Por qué el peroxisoma no es endosimbiótico?', b: 'No tiene ADN ni ribosomas, sus proteínas son de tipo eucariota y su membrana viene del RE.' },
    ],
    quiz: [
      { q: 'Las bacterias nitrificantes son…', o: ['fotoautótrofas', 'quimioautótrofas', 'heterótrofas', 'parásitas obligadas'], a: 1 },
      { q: '¿Cuántos ATP rinde la glucólisis por glucosa?', o: ['2', '26', '36', '0'], a: 0 },
      { q: 'La fermentación sirve para…', o: ['fabricar mucho ATP', 'regenerar el NAD⁺', 'fijar CO₂', 'producir O₂'], a: 1 },
      { q: 'El ATP es…', o: ['la principal reserva de energía', 'una moneda energética que se recicla', 'un lípido', 'un transportador de electrones'], a: 1 },
      { q: '¿Qué transportador lleva electrones para la biosíntesis?', o: ['NADH', 'FADH₂', 'NADPH', 'Acetil-CoA'], a: 2 },
      { q: 'Una GTPasa está activa cuando…', o: ['tiene GDP unido', 'tiene GTP unido', 'está fosforilada siempre', 'no tiene nucleótido'], a: 1 },
      { q: '¿Qué GTPasa interviene en el transporte por el poro nuclear?', o: ['Ras', 'Rab', 'Ran', 'Proteína G'], a: 2 },
      { q: 'En la mitocondria, los H⁺ se bombean hacia…', o: ['la matriz', 'el espacio intermembrana', 'el citosol', 'el lumen tilacoidal'], a: 1 },
      { q: 'El CO₂ que espiramos procede de…', o: ['la cadena de transporte de electrones', 'el ciclo del ácido cítrico', 'la glucólisis', 'la ATP sintasa'], a: 1 },
      { q: '¿Cuántos ATP fabrica la ATP sintasa por glucosa, aproximadamente?', o: ['2', '≈ 26', '≈ 100', '≈ 6'], a: 1 },
      { q: 'En el cloroplasto, el ATP se fabrica en…', o: ['el lumen tilacoidal', 'el estroma', 'el espacio intermembrana', 'el citosol'], a: 1 },
      { q: 'El O₂ que liberan las plantas procede de…', o: ['el CO₂', 'el agua', 'la glucosa', 'la Rubisco'], a: 1 },
      { q: 'Por cada 3 CO₂ fijados en el ciclo de Calvin se consumen…', o: ['9 ATP y 6 NADPH', '6 ATP y 9 NADPH', '3 ATP y 3 NADPH', '2 ATP'], a: 0 },
      { q: 'La Rubisco…', o: ['es muy rápida y escasa', 'es lenta pero muy abundante', 'está en la mitocondria', 'fabrica O₂'], a: 1 },
      { q: '¿Qué porcentaje de las proteínas mitocondriales se codifica en el núcleo?', o: ['Menos del 5 %', 'La mitad', 'Más del 95 %', 'Ninguna'], a: 2 },
      { q: 'El plasto sin clorofila de una plántula crecida a oscuras es el…', o: ['amiloplasto', 'cromoplasto', 'etioplasto', 'cloroplasto'], a: 2 },
      { q: '¿Cuál NO es una prueba del origen endosimbiótico?', o: ['ADN circular sin histonas', 'Ribosomas de tipo bacteriano', 'Membrana procedente del RE', 'División por fisión'], a: 2 },
      { q: 'La mitocondria desciende de una…', o: ['cianobacteria', 'α-proteobacteria', 'arquea', 'levadura'], a: 1 },
      { q: '¿Qué enzima elimina el H₂O₂ en los peroxisomas?', o: ['Oxidasa', 'Catalasa', 'Rubisco', 'Escramblasa'], a: 1 },
      { q: 'Los glioxisomas…', o: ['convierten grasas en azúcares en semillas', 'fabrican ATP', 'están en los animales', 'digieren bacterias'], a: 0 },
      { q: 'Las proteínas que entran en el peroxisoma…', o: ['entran desplegadas', 'entran ya plegadas', 'se fabrican dentro', 'llevan manosa-6-fosfato'], a: 1 },
    ],
    order: [
      { t: 'De la glucosa al ATP', i: ['Glucólisis en el citosol (2 ATP)', 'Piruvato → acetil-CoA en la mitocondria', 'Ciclo del ácido cítrico: CO₂ y NADH', 'Cadena de transporte de electrones: gradiente de H⁺', 'ATP sintasa: ≈ 26 ATP'] },
      { t: 'Fases del ciclo de Calvin', i: ['Carboxilación: la Rubisco fija el CO₂', 'Reducción: ATP + NADPH → G3P', 'Regeneración de la ribulosa-1,5-bifosfato'] },
      { t: 'Recorrido de los electrones en la fase luminosa', i: ['Fotólisis del agua (sale O₂)', 'Fotosistema II', 'Bomba de protones: gradiente en el lumen', 'Fotosistema I', 'Formación de NADPH'] },
    ],
    match: [
      { t: 'Transportador y qué lleva', p: [['ATP', 'Energía en sus fosfatos'], ['NADH', 'Electrones para fabricar ATP'], ['NADPH', 'Electrones para la biosíntesis'], ['FADH₂', 'Electrones del ciclo de Krebs'], ['Acetil-CoA', 'Grupo acetilo (2 C)']] },
      { t: 'GTPasa y función', p: [['Ras', 'Señales de proliferación'], ['Proteínas G', 'Señales de hormonas'], ['Rab', 'Dirigen las vesículas'], ['Ran', 'Poro nuclear'], ['Tubulina β', 'Microtúbulos']] },
      { t: 'Plasto y característica', p: [['Proplasto', 'Sin diferenciar, en meristemos'], ['Cloroplasto', 'Fotosíntesis'], ['Etioplasto', 'Sin clorofila, en oscuridad'], ['Cromoplasto', 'Carotenoides de flores y frutos'], ['Amiloplasto', 'Almidón (patata, raíz)']] },
    ],
    prac: ['balance', 'datos4', 'vf4', 'organulo'],
    links: [
      { t: 'Atlas de Histología Vegetal y Animal · Mitocondrias', u: 'https://mmegias.webs.uvigo.es/5-celulas/6-mitocondrias.php', d: 'Estructura, ATP sintasa y origen, en español.' },
      { t: 'Atlas de Histología Vegetal y Animal · Cloroplastos', u: 'https://mmegias.webs.uvigo.es/5-celulas/6-cloroplastos.php', d: 'Tilacoides, grana y fotosíntesis.' },
      { t: 'Atlas de Histología Vegetal y Animal · Plastos', u: 'https://mmegias.webs.uvigo.es/5-celulas/6-plastos.php', d: 'Proplastos, etioplastos, cromoplastos y amiloplastos.' },
      { t: 'Atlas de Histología Vegetal y Animal · Peroxisomas', u: 'https://mmegias.webs.uvigo.es/5-celulas/6-peroxisomas.php', d: 'Oxidasas, catalasa, glioxisomas y formación.' },
      { t: 'Khan Academy · Respiración celular y fermentación (español)', u: 'https://es.khanacademy.org/science/biology/cellular-respiration-and-fermentation', d: 'Glucólisis, ciclo del ácido cítrico, fosforilación oxidativa y fermentación, paso a paso.' },
      { t: 'Khan Academy · Fotosíntesis (español)', u: 'https://es.khanacademy.org/science/biology/photosynthesis-in-plants', d: 'Fase luminosa, fotosistemas y ciclo de Calvin.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 5 · CITOESQUELETO Y MOVILIDAD CELULAR                            */
  /* ===================================================================== */
  T.push({
    id: 'citoesqueleto', group: 'temas', title: 'Tema 5 · Citoesqueleto y movilidad celular', short: 'Tema 5 · Citoesqueleto',
    src: 'Diapositivas del Tema 5 «Microtúbulos» y «Filamentos de actina e intermedios» (2026-27)',
    intro: R`Los tres sistemas de filamentos (<strong>microtúbulos, actina e intermedios</strong>): cómo están hechos, su dinámica, sus proteínas asociadas y motoras, y para qué sirven: división, transporte, forma y movimiento (cilios, reptación, contracción muscular, ciclosis).`,
    sheet: R`
# Tres filamentos
| | Microtúbulos | Actina (microfilamentos) | Intermedios |
|---|---|---|---|
| Diámetro | **25 nm**, cilindro hueco | **8 nm**, hélice de 2 protofilamentos | **10 nm**, «cuerdas» |
| Subunidad | Heterodímero **α/β-tubulina** + **GTP** | **Actina** + **ATP** | Queratina, vimentina, neurofilamentos, **láminas** |
| Polaridad | Sí (+ / −) | Sí (+ / −) | **No** |
| Motores | **Cinesinas** (→ +), **dineínas** (→ −) | **Miosinas** (→ +) | **Ninguno** |
| Función | Orgánulos, transporte, **huso**, cilios | Superficie, microvellosidades, **reptación**, **citocinesis**, músculo | **Resistencia mecánica**, lámina nuclear |
# Microtúbulos
- **13 protofilamentos**; el GTP se hidroliza en la **β-tubulina**
- **Inestabilidad dinámica**: crecen con **caperuza de GTP** en el extremo +; si se pierde → **catástrofe**; si se recupera → **rescate**
- **Centrosoma** (MTOC): **centriolos** + material pericentriolar; nuclea el **anillo de γ-tubulina**; extremo − anclado
- MAPs: estabilizan, forman haces, unen a membranas · **catastrofina (cinesina-13)**: más catástrofes · otras cortan o secuestran subunidades
- **Cinesinas** = anterógradas (hacia +) · **dineínas** = retrógradas (hacia −) · cabezas que hidrolizan ATP
- **Cilios y flagelos**: axonema **9 × 2 + 2** + dineína ciliar · cilio = látigo; flagelo = ondulante
# Actina
- 5–10 % de la proteína celular; la mitad libre como reserva
- Entra **actina-ATP**, se suelta **actina-ADP** · **treadmilling**: gana por + lo que pierde por − · dura minutos
- Funciones: **microvellosidades**, uniones adherentes, forma, **reptación**, **citocinesis** (anillo contráctil), contracción, transporte en plantas
- **Reptación**: empuja (polimeriza actina) → se agarra (**integrinas**, adhesiones focales) → se contrae detrás (actina-miosina)
# Músculo: sarcómero
- De **disco Z** a disco Z · banda **A** (miosina, oscura) · banda **I** (solo actina, clara) · banda H y línea M en el centro
- Contracción: los filamentos **se deslizan**, no se acortan → **la banda I se acorta, la A no cambia**
- **Miosina II**: 2 cabezas, filamentos **bipolares** (gruesos)
# Miosinas
- **I** (1 cabeza): membranas, endocitosis · **II**: contracción y anillo contráctil · **V**: transporte de vesículas
- **Ciclosis** (plantas): miosina sobre actina · se frena con **metales pesados (Cd)** → indicador de toxicidad
# Intermedios
- Monómero (hélice α) → **dímero sobreenrollado** → **tetrámero escalonado** (antiparalelo: **sin polaridad**) → 8 tetrámeros por sección (32 hélices)
- **Queratina** (epitelios) · **vimentina** (conjuntivo, músculo, glía) · **neurofilamentos** (neuronas) · **láminas nucleares** (todas)
- Sin nucleótido (se regulan por **fosforilación**), sin motores · **solo en animales**
`,
    theory: [
      { t: 'Los tres sistemas de filamentos', h: R`
<p>El citoesqueleto organiza la célula: posiciona orgánulos, transporta, mantiene la forma, divide y mueve. Está formado por <strong>tres sistemas de filamentos</strong> que cooperan.</p>
<figure class="fig"><svg class="wide" viewBox="0 0 660 180" role="img" aria-label="Los tres filamentos a escala: microtúbulo, cilindro hueco de 25 nm; filamento intermedio, cuerda de 10 nm; filamento de actina, hélice de 8 nm">
<g fill="currentColor" font-size="14" text-anchor="middle">
<rect x="40" y="40" width="160" height="50" rx="8" class="fl2" fill-opacity=".35"/><rect x="40" y="58" width="160" height="14" class="flsurf"/>
<text x="120" y="120" font-weight="700">Microtúbulo · 25 nm</text><text x="120" y="140" font-size="12">tubo hueco de tubulina</text>
<g stroke="currentColor" stroke-width="5" fill="none" class="st3"><path d="M260 58 q20 -10 40 0 t40 0 t40 0 t40 0"/><path d="M260 70 q20 10 40 0 t40 0 t40 0 t40 0"/></g>
<text x="340" y="120" font-weight="700">Intermedio · 10 nm</text><text x="340" y="140" font-size="12">cuerda de proteínas fibrosas</text>
<g fill="none" stroke="currentColor" stroke-width="3" class="st1"><path d="M480 60 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/><path d="M480 66 q10 8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/></g>
<text x="550" y="120" font-weight="700">Actina · 8 nm</text><text x="550" y="140" font-size="12">hélice de dos protofilamentos</text>
</g></svg><figcaption>Los tres filamentos del citoesqueleto, de más grueso a más fino.</figcaption></figure>
<div class="tw"><table class="t"><thead><tr><th></th><th>Microtúbulos</th><th>Filamentos de actina</th><th>Filamentos intermedios</th></tr></thead><tbody>
<tr><td>Estructura</td><td>Cilindros huecos, rectos, <strong>25 nm</strong>, de tubulina; un extremo unido a un MTOC (centrosoma)</td><td>Polímeros helicoidales flexibles de <strong>8 nm</strong>; haces, redes y geles bajo la membrana</td><td>Fibras tipo cuerda de <strong>10 nm</strong>; familia muy heterogénea; en la envoltura nuclear y el citoplasma</td></tr>
<tr><td>División celular</td><td>Huso mitótico: separa los cromosomas</td><td>Anillo contráctil: citocinesis animal</td><td>La lámina nuclear se desmonta y remonta</td></tr>
<tr><td>Transporte</td><td>Raíles para cinesinas y dineínas; larga distancia (axones)</td><td>Raíles para miosinas; corta distancia y ciclosis</td><td>No (sin motores)</td></tr>
<tr><td>Forma</td><td>Posición de orgánulos y polaridad; orientan la celulosa en plantas</td><td>Corteza celular; microvellosidades</td><td>Resistencia a la tensión; desmosomas; refuerzo del núcleo</td></tr>
<tr><td>Movimiento</td><td>Cilios y flagelos</td><td>Reptación y contracción muscular</td><td>No directamente</td></tr>
</tbody></table></div>
<div class="ej"><p><strong>Epitelio intestinal:</strong> la actina forma las microvellosidades y ancla las células; los intermedios anclan cada célula a sus vecinas y a la lámina basal; los microtúbulos son el «sistema de coordenadas» que lleva cada componente a su sitio.</p></div>` },
      { t: 'Microtúbulos', h: R`
<h3>Estructura</h3>
<p>Un microtúbulo tiene <strong>13 protofilamentos</strong> en paralelo. Cada protofilamento es una fila de <strong>heterodímeros de tubulina α/β</strong>; cada subunidad une un GTP. Tiene polaridad: extremo <strong>+</strong> (crece rápido, β-tubulina expuesta) y extremo <strong>−</strong> (anclado al centrosoma).</p>
<h3>Inestabilidad dinámica</h3>
<p>Los microtúbulos alternan crecimiento y acortamiento rápido según el GTP. La hidrólisis ocurre en la <strong>β-tubulina</strong> después de incorporarse:</p>
<ul>
<li>Si la polimerización va más rápida que la hidrólisis, el extremo + tiene una <strong>caperuza de GTP</strong> estable y el microtúbulo crece.</li>
<li>Si se pierde la caperuza (queda tubulina-GDP en el extremo), los protofilamentos se curvan y se despolimeriza de golpe: <strong>catástrofe</strong>.</li>
<li>Si recupera la caperuza: <strong>rescate</strong>.</li>
</ul>
<div class="key"><p>La inestabilidad dinámica deja a la célula «explorar» el espacio y reorganizar los microtúbulos en minutos (p. ej., para formar el huso).</p></div>
<h3>Centrosoma (MTOC)</h3>
<p>El <strong>centro organizador de microtúbulos</strong>. Contiene dos <strong>centriolos</strong> que organizan el material pericentriolar, donde están los <strong>complejos en anillo de γ-tubulina</strong> (γ-tubulina + proteínas accesorias) que nuclean los microtúbulos y sujetan su extremo −.</p>
<h3>Proteínas asociadas (MAPs)</h3>
<ul>
<li>Nucleadoras en el extremo − (anillo de γ-tubulina).</li>
<li>Proteínas del extremo +: lo estabilizan, aceleran su crecimiento o lo unen a membranas.</li>
<li>Secuestradoras de subunidades (impiden el ensamblaje) y <strong>catastrofinas</strong> (<strong>cinesina-13</strong>: aumentan las catástrofes).</li>
<li>Cortadoras de microtúbulos.</li>
<li>MAPs laterales que <strong>estabilizan</strong> y forman <strong>haces</strong> o los unen a filamentos intermedios.</li>
</ul>
<h3>Proteínas motoras</h3>
<p><strong>Cinesinas</strong> (casi todas hacia el extremo +: transporte <strong>anterógrado</strong>, del centro a la periferia) y <strong>dineínas</strong> (hacia el extremo −: <strong>retrógrado</strong>). Caminan con cabezas globulares que unen e hidrolizan ATP, y cada tipo lleva su carga (vesículas, orgánulos).</p>
<div class="mnemo"><p><strong>Ci</strong>nesina va hacia fuera (al «+», la <strong>ci</strong>udad); <strong>D</strong>ineína vuelve a <strong>D</strong>entro (al «−», el centrosoma).</p></div>
<h3>Cilios y flagelos</h3>
<p>Estructuras móviles con un <strong>axonema 9 × 2 + 2</strong>: nueve dobletes periféricos y dos microtúbulos centrales, unidos por <strong>dineína ciliar</strong>, que hace deslizar los dobletes y curva el axonema. <strong>Flagelos:</strong> movimiento ondulante (espermatozoides, protozoos). <strong>Cilios:</strong> movimiento en látigo (paramecio, epitelio respiratorio).</p>` },
      { t: 'Filamentos de actina', h: R`
<p>La actina es una de las proteínas más abundantes (<strong>5–10 %</strong> del total): la mitad en filamentos y la otra mitad libre como reserva. Cada filamento son <strong>dos protofilamentos entrelazados</strong> (hélice de 8 nm, más fino y flexible que un microtúbulo), con extremos + y −; cada monómero lleva ATP o ADP.</p>
<ul>
<li><strong>Entra actina-ATP, sale actina-ADP:</strong> el monómero hidroliza el ATP ya dentro del filamento y así se desprende con más facilidad (como la tubulina-GTP).</li>
<li><strong>Treadmilling</strong> («cinta de correr»): el filamento gana monómeros por el extremo + al mismo ritmo que los pierde por el −: su longitud no cambia, pero sus subunidades avanzan.</li>
<li><strong>Recambio continuo:</strong> muchos filamentos duran minutos.</li>
</ul>
<p>Las <strong>proteínas de unión a actina</strong> (secuestradoras como la <strong>timosina</strong>, nucleadoras, entrecruzadoras, cortadoras, motoras…) organizan la actina en haces paralelos, redes o geles.</p>
<h3>Funciones</h3>
<ul>
<li>Eje de las <strong>microvellosidades</strong>.</li>
<li>Anclaje en las <strong>uniones adherentes</strong> (Tema 6).</li>
<li>Forma celular y resistencia (corteza).</li>
<li><strong>Reptación</strong> o movimiento ameboide.</li>
<li><strong>Citocinesis</strong> en células animales (anillo contráctil).</li>
<li>Transporte en células vegetales (ciclosis).</li>
<li><strong>Contracción muscular.</strong></li>
</ul>
<h3>Reptación</h3>
<p>Amebas, macrófagos, fibroblastos y células tumorales se arrastran por una superficie en tres pasos: <strong>empuja</strong> por delante (la actina polimeriza en el lamelipodio), <strong>se agarra</strong> (integrinas y adhesiones focales a la matriz) y <strong>se contrae</strong> por detrás (miosina sobre actina). Si la actina no está acoplada a las adhesiones, solo hay flujo retrógrado; acoplada, hay tracción.</p>` },
      { t: 'Contracción muscular y miosinas', h: R`
<p>El <strong>sarcómero</strong> es la unidad estructural y funcional del músculo, la mínima capaz de contraerse: va de un <strong>disco Z</strong> al siguiente. La repetición de sarcómeros da el aspecto <strong>estriado</strong>.</p>
<figure class="fig"><svg class="wide" viewBox="0 0 660 190" role="img" aria-label="Sarcómero: entre dos discos Z, filamentos finos de actina anclados en los Z y filamentos gruesos de miosina en el centro; la banda A ocupa la longitud de la miosina, la banda I solo tiene actina, y la zona H y la línea M están en el centro">
<g stroke="currentColor"><line x1="60" y1="30" x2="60" y2="150" stroke-width="4"/><line x1="600" y1="30" x2="600" y2="150" stroke-width="4"/><line x1="330" y1="40" x2="330" y2="140" stroke-dasharray="4 3"/></g>
<g stroke-width="3" class="st1">${[50, 80, 110, 140].map(y => '<line x1="60" y1="' + y + '" x2="280" y2="' + y + '" stroke="currentColor"/><line x1="380" y1="' + y + '" x2="600" y2="' + y + '" stroke="currentColor"/>').join('')}</g>
<g stroke-width="7" class="st3">${[65, 95, 125].map(y => '<line x1="170" y1="' + y + '" x2="490" y2="' + y + '" stroke="currentColor"/>').join('')}</g>
<g font-size="13" fill="currentColor" text-anchor="middle">
<text x="60" y="22">Z</text><text x="600" y="22">Z</text><text x="330" y="22">M</text>
<line x1="170" y1="165" x2="490" y2="165" stroke="currentColor"/><text x="330" y="182">banda A (miosina): no cambia</text>
<text x="115" y="182">banda I</text><text x="545" y="182">banda I</text>
<text x="330" y="160" font-size="11">zona H</text>
</g></svg><figcaption>Actina (finos, anclados al disco Z) y miosina (gruesos, en el centro). Al contraerse, los discos Z se acercan.</figcaption></figure>
<ul>
<li><strong>Banda A</strong> (oscura): toda la longitud de los filamentos gruesos de miosina. <strong>Banda I</strong> (clara): solo actina, a ambos lados del disco Z. <strong>Zona H</strong> y <strong>línea M</strong>: el centro, solo miosina.</li>
<li><strong>Miosina II:</strong> dos cabezas globulares y una cola larga; muchas se unen por las colas formando un <strong>filamento bipolar</strong> (grueso) con las cabezas en sentidos opuestos. CapZ y tropomodulina tapan los extremos de la actina.</li>
<li><strong>Contracción:</strong> los filamentos <strong>no se acortan, se deslizan</strong>: la miosina tira de la actina hacia el centro, los discos Z se acercan y el sarcómero se acorta. <strong>La banda A no cambia; la banda I (y la H) se reducen.</strong></li>
</ul>
<div class="mnemo"><p>«La <strong>A</strong> <strong>A</strong>guanta, la <strong>I</strong> se <strong>I</strong>nclina (se acorta)».</p></div>
<h3>Las miosinas</h3>
<p>Proteínas motoras de la actina: su cabeza es una ATPasa que avanza hacia el extremo +.</p>
<div class="tw"><table class="t"><thead><tr><th>Miosina</th><th>Forma</th><th>Función</th></tr></thead><tbody>
<tr><td>I</td><td>1 cabeza</td><td>Se une a membranas; endocitosis</td></tr>
<tr><td>II</td><td>2 cabezas, filamentos bipolares</td><td>Desliza filamentos: contracción muscular y anillo contráctil</td></tr>
<tr><td>V</td><td>2 cabezas</td><td>Transporta vesículas y orgánulos a corta distancia bajo la membrana</td></tr>
</tbody></table></div>
<div class="eco"><p><strong>Ciclosis</strong> (corriente citoplasmática) en células vegetales: la miosina arrastra orgánulos sobre haces de actina alrededor de la vacuola central. Es un <strong>indicador rápido de toxicidad</strong>: metales pesados como el <strong>cadmio</strong> la frenan o la paran, y se ve en vivo al microscopio.</p></div>
<div class="key"><p>Cinesinas y dineínas caminan sobre microtúbulos; las miosinas sobre actina. Todas son <strong>ATPasas</strong> que convierten la energía del ATP en movimiento.</p></div>` },
      { t: 'Filamentos intermedios', h: R`
<p>Proteínas alargadas con un dominio central en <strong>hélice α</strong> conservado (unos 40 motivos repetidos de 7 aminoácidos). Se ensamblan así:</p>
<ol>
<li>Dos monómeros forman un <strong>dímero sobreenrollado</strong>.</li>
<li>Dos dímeros, antiparalelos y desplazados, forman un <strong>tetrámero escalonado</strong> (por eso el filamento <strong>no tiene polaridad</strong>).</li>
<li>Ocho tetrámeros se asocian lateralmente; en un corte transversal hay <strong>32 hélices α</strong>.</li>
<li>El filamento crece añadiendo tetrámeros.</li>
</ol>
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Dónde</th></tr></thead><tbody>
<tr><td><strong>Queratinas</strong></td><td>Células epiteliales</td></tr>
<tr><td><strong>Vimentina</strong> y relacionadas</td><td>Tejido conjuntivo, músculo, glía</td></tr>
<tr><td><strong>Neurofilamentos</strong></td><td>Neuronas (axones)</td></tr>
<tr><td><strong>Láminas nucleares</strong> (nucleares)</td><td>Todas las células animales</td></tr>
</tbody></table></div>
<div class="key"><p><strong>Diferencias con microtúbulos y actina:</strong> sin polaridad; sin nucleótido (se regulan por <strong>fosforilación</strong>, como las láminas en la mitosis); sin proteínas motoras (solo función estructural); <strong>solo en animales</strong>, sobre todo en células con esfuerzo mecánico (piel, músculo, axones).</p></div>` },
    ],
    map: { t: 'Citoesqueleto', c: [
      { t: 'Microtúbulos 25 nm', c: [{ t: 'α/β-tubulina + GTP, 13 protofilamentos' }, { t: 'Inestabilidad dinámica' }, { t: 'Centrosoma, γ-tubulina' }, { t: 'Cinesinas (+), dineínas (−)' }, { t: 'Cilios 9×2+2' }] },
      { t: 'Actina 8 nm', c: [{ t: 'Actina-ATP, treadmilling' }, { t: 'Reptación' }, { t: 'Sarcómero' }, { t: 'Miosinas I, II, V' }, { t: 'Ciclosis' }] },
      { t: 'Intermedios 10 nm', c: [{ t: 'Sin polaridad ni motores' }, { t: 'Queratina, vimentina, neurofilamentos, láminas' }] },
    ] },
    cards: [
      { f: 'Diámetro de los tres filamentos', b: 'Microtúbulos 25 nm; intermedios 10 nm; actina 8 nm.' },
      { f: 'Subunidad de los microtúbulos', b: 'Heterodímero de α- y β-tubulina, cada una con GTP. 13 protofilamentos por microtúbulo.' },
      { f: 'Inestabilidad dinámica', b: 'Alternancia de crecimiento y acortamiento: con caperuza de GTP en el extremo + crece; si la pierde, catástrofe; si la recupera, rescate.' },
      { f: '¿Dónde se hidroliza el GTP de la tubulina?', b: 'En la β-tubulina, después de incorporarse al microtúbulo.' },
      { f: 'Centrosoma', b: 'Centro organizador de microtúbulos: dos centriolos y material pericentriolar con anillos de γ-tubulina que nuclean los microtúbulos (extremo −).' },
      { f: 'Cinesina-13', b: 'Factor de catástrofe: aumenta la frecuencia de despolimerización.' },
      { f: 'Cinesinas y dineínas', b: 'Motores de los microtúbulos. Cinesinas hacia el extremo + (anterógrado); dineínas hacia el − (retrógrado).' },
      { f: 'Axonema', b: 'Estructura 9 × 2 + 2 de cilios y flagelos, movida por la dineína ciliar.' },
      { f: 'Cilio frente a flagelo', b: 'Cilio: látigo (paramecio, epitelios). Flagelo: ondulante (espermatozoide).' },
      { f: 'Treadmilling', b: 'El filamento de actina gana monómeros por el extremo + al mismo ritmo que los pierde por el −: longitud constante.' },
      { f: 'Funciones de la actina', b: 'Microvellosidades, uniones adherentes, forma, reptación, citocinesis, ciclosis y contracción muscular.' },
      { f: 'Tres pasos de la reptación', b: 'Empuja (polimeriza actina), se agarra (integrinas y adhesiones focales) y se contrae detrás (actina-miosina).' },
      { f: 'Sarcómero', b: 'Unidad contráctil del músculo, de disco Z a disco Z.' },
      { f: '¿Qué banda cambia al contraerse el músculo?', b: 'La I (y la H) se acortan; la A no cambia. Los filamentos se deslizan, no se acortan.', m: 'La A aguanta.' },
      { f: 'Miosina II', b: 'Dos cabezas y cola larga; forma filamentos bipolares: contracción muscular y anillo contráctil.' },
      { f: 'Miosina I y miosina V', b: 'I: una cabeza, membranas y endocitosis. V: dos cabezas, transporte de vesículas.' },
      { f: 'Ciclosis como bioindicador', b: 'La corriente citoplasmática de células vegetales se frena con metales pesados como el cadmio.' },
      { f: 'Ensamblaje de un filamento intermedio', b: 'Monómero → dímero sobreenrollado → tetrámero escalonado antiparalelo → 8 tetrámeros (32 hélices) por sección.' },
      { f: 'Tipos de filamentos intermedios', b: 'Queratinas (epitelio), vimentina (conjuntivo, músculo, glía), neurofilamentos (neuronas), láminas nucleares (todas).' },
      { f: 'Cuatro rasgos de los filamentos intermedios', b: 'Sin polaridad, sin nucleótido (se regulan por fosforilación), sin motores y solo en animales.' },
    ],
    quiz: [
      { q: 'El filamento de 25 nm, hueco, hecho de tubulina es…', o: ['actina', 'microtúbulo', 'intermedio', 'lámina'], a: 1 },
      { q: 'La catástrofe de un microtúbulo ocurre cuando…', o: ['gana caperuza de GTP', 'pierde la caperuza de GTP', 'se une a la dineína', 'se fosforila'], a: 1 },
      { q: 'El transporte retrógrado (hacia el extremo −) lo hacen…', o: ['cinesinas', 'dineínas', 'miosinas V', 'láminas'], a: 1 },
      { q: 'El axonema tiene la estructura…', o: ['9 × 3', '9 × 2 + 2', '13 protofilamentos', '2 protofilamentos'], a: 1 },
      { q: 'En la contracción muscular, ¿qué banda no cambia?', o: ['I', 'H', 'A', 'Ninguna'], a: 2 },
      { q: 'La citocinesis animal la hace…', o: ['el huso de microtúbulos', 'el anillo contráctil de actina y miosina', 'la lámina nuclear', 'el fragmoplasto'], a: 1 },
      { q: '¿Qué filamento no tiene polaridad?', o: ['Microtúbulo', 'Actina', 'Intermedio', 'Todos la tienen'], a: 2 },
      { q: 'Las queratinas son filamentos intermedios de…', o: ['neuronas', 'células epiteliales', 'músculo', 'células vegetales'], a: 1 },
      { q: 'La ciclosis vegetal depende de…', o: ['dineína y microtúbulos', 'miosina y actina', 'filamentos intermedios', 'cilios'], a: 1 },
      { q: 'El treadmilling es típico de…', o: ['filamentos de actina', 'filamentos intermedios', 'láminas', 'centriolos'], a: 0 },
    ],
    order: [{ t: 'Ensamblaje de un filamento intermedio', i: ['Monómero en hélice α', 'Dímero sobreenrollado', 'Tetrámero escalonado', 'Asociación lateral de 8 tetrámeros', 'Filamento'] },
      { t: 'Reptación', i: ['Polimeriza actina delante (lamelipodio)', 'Se agarra con integrinas a la matriz', 'Se contrae detrás (actina-miosina)'] }],
    match: [{ t: 'Motor y raíl', p: [['Cinesina', 'Microtúbulo, hacia +'], ['Dineína', 'Microtúbulo, hacia −'], ['Miosina II', 'Actina, contracción'], ['Miosina V', 'Actina, vesículas']] },
      { t: 'Filamento intermedio y célula', p: [['Queratina', 'Epitelio'], ['Vimentina', 'Conjuntivo y glía'], ['Neurofilamento', 'Neurona'], ['Lámina nuclear', 'Todas las animales']] }],
    prac: ['filamento', 'vf5'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 6 · UNIONES CELULARES Y COMUNICACIÓN                             */
  /* ===================================================================== */
  T.push({
    id: 'uniones', group: 'temas', title: 'Tema 6 · Uniones celulares y comunicación celular', short: 'Tema 6 · Uniones y señales',
    src: 'Diapositivas del Tema 6 «Uniones celulares», partes I y II (2026-27)',
    intro: R`Cómo se unen las células: uniones <strong>herméticas</strong>, de <strong>anclaje</strong> (banda de adhesión, desmosomas, contactos focales, hemidesmosomas) y de <strong>comunicación</strong> (gap y plasmodesmos), cadherinas e integrinas, la <strong>matriz extracelular</strong>, y la <strong>comunicación celular</strong>: tipos de señal, receptores, interruptores moleculares y segundos mensajeros.`,
    sheet: R`
# Epitelio frente a conectivo
- **Epitelio**: células unidas directamente; las tensiones pasan por el citoesqueleto anclado a las uniones
- **Conectivo**: células dispersas en la **matriz extracelular**, que soporta tracción y compresión
# Clasificación
| Tipo | Unión | Proteína | Se ancla a |
|---|---|---|---|
| **Oclusión** (sellar) | **Hermética** (estrecha) | **Claudinas y ocludina** | — |
| **Anclaje** célula-célula | **Banda de adhesión** | **Cadherinas** | **Actina** |
| | **Desmosoma** | Cadherinas (desmogleína, desmocolina) | **Intermedios** |
| **Anclaje** célula-matriz | **Contacto focal** | **Integrinas** | **Actina** |
| | **Hemidesmosoma** | Integrinas | **Intermedios** (queratina) |
| **Comunicación** | **Gap** | **Conexinas** | — |
| | **Plasmodesmo** (plantas) | — | — |
| Transmisora de señales | Sinapsis química | — | — |
? Cadherinas → célula-**c**élula · **I**ntegrinas → célula-matr**i**z · actina = «banda» y «focal»; intermedios = «desmo»
# Herméticas
- Cinturón **más apical**; epitelios, hepatocitos, capilares cerebrales (**barrera hematoencefálica**)
- **Sello**: un trazador no pasa · **valla**: separan dominios apical/basolateral → transporte **vectorial** de glucosa (simporte Na⁺ arriba, pasivo abajo)
- Hipótesis de la **barrera epitelial**: detergentes, ozono, microplásticos las dañan → alergias
# Anclaje
- **Cadherinas**: **dependientes de Ca²⁺**, unión **homofílica** (N-terminal: protuberancia en bolsillo) · principio del **velcro**
- **Banda de adhesión**: cinturón bajo la hermética; actina + miosina → plegar epitelios (**tubo neural**)
- **Desmosoma**: puntual; placa (desmoplaquina, placoglobina, placofilina) → intermedios · **pénfigo** (anticuerpos contra desmogleínas → ampollas)
- **Integrinas**: unen **fibronectina/laminina** y el citoesqueleto; **envían señales** dentro
- **Hemidesmosoma**: base del epitelio a la **lámina basal** (laminina) → queratina; parece medio desmosoma pero usa integrinas
# Matriz extracelular
- **GAG y proteoglucanos**: gel → **compresión** · **colágeno** → **tracción** · elastina · fibronectina y laminina · **lámina basal**
- Plantas: **pared celular** = mayor reservorio de C orgánico terrestre
# Comunicación
- **Gap**: 6 **conexinas** = **conexón**; 2 conexones = canal (~1,4 nm, hasta **~1 kDa**) · acoplamiento eléctrico: corazón, intestino, sinapsis eléctricas
- **Plasmodesmos**: 20–40 nm, con **desmotúbulo** (RE) · pasan también proteínas y ARN · **virus vegetales**
# Señalización
| Tipo | Alcance | Ej. |
|---|---|---|
| **Endocrina** | Sangre, todo el cuerpo (lenta) | Insulina, adrenalina |
| **Paracrina** | Vecinas | Factores de crecimiento, histamina |
| **Sináptica** | Neurona-diana (muy rápida) | Acetilcolina |
| **Por contacto** | Anclada en membrana | Desarrollo embrionario |
- Solo responde quien tiene **receptor**; la misma señal da respuestas distintas (ACh: contrae músculo, baja el ritmo cardíaco, secreción salival) · sin señales → **apoptosis**
- **Hidrofílicas** (receptor en superficie) · **hidrofóbicas** pequeñas (esteroides, tiroideas: receptor interno, regulan genes, lentas)
- Receptores: **canal iónico** (ms) · **GPCR** (s) · **enzimático** (min–h: insulina) · **agonista** activa / **antagonista** bloquea
- Interruptores: **fosforilación** (quinasa ON / fosfatasa OFF) · **GTP** (GEF ON / GAP OFF)
- Segundos mensajeros: **AMPc** (adenilato ciclasa → PKA) · **Ca²⁺** · **IP₃** (libera Ca²⁺) y **DAG** (PKC) → **amplifican**
- Adrenalina → GPCR → G (GDP→GTP) → adenilato ciclasa → AMPc → PKA → degradar glucógeno
- Plantas: **etileno** (maduración), **ácido abscísico** (cierra estomas en sequía), **fitocromos** (luz)
`,
    theory: [
      { t: 'Uniones celulares: clasificación', h: R`
<p>Las células se mantienen juntas por interacciones directas (<strong>epitelios</strong>: las tensiones pasan de célula a célula por el citoesqueleto anclado a las uniones) o dentro de la <strong>matriz extracelular</strong> que secretan (<strong>tejido conectivo</strong>: la matriz soporta la tracción y la compresión).</p>
<figure class="fig"><svg class="wide" viewBox="0 0 680 300" role="img" aria-label="Dos células epiteliales vecinas de arriba abajo: unión hermética en la zona más apical, banda de adhesión justo debajo con actina, desmosoma con filamentos intermedios, unión gap; en la base, contacto focal y hemidesmosoma sobre la lámina basal">
<rect x="40" y="20" width="200" height="230" rx="10" class="flsurf2" stroke="currentColor"/><rect x="250" y="20" width="200" height="230" rx="10" class="flsurf2" stroke="currentColor"/>
<rect x="30" y="252" width="430" height="10" class="fl2" fill-opacity=".5"/>
<g fill="currentColor"><rect x="236" y="34" width="18" height="12" class="flac"/><rect x="236" y="62" width="18" height="10" class="fl1"/><rect x="236" y="110" width="18" height="18" class="fl3"/><rect x="238" y="160" width="14" height="22" class="fl2"/><rect x="95" y="244" width="30" height="8" class="fl1"/><rect x="330" y="244" width="30" height="8" class="fl3"/></g>
<g font-size="13" fill="currentColor"><text x="470" y="44">unión hermética</text><text x="470" y="71">banda de adhesión (actina)</text><text x="470" y="123">desmosoma (intermedios)</text><text x="470" y="175">unión gap</text><text x="60" y="285">contacto focal (actina)</text><text x="300" y="285">hemidesmosoma</text><text x="40" y="12" font-size="11">lado apical</text></g>
<g stroke="currentColor" stroke-dasharray="3 3"><line x1="254" y1="40" x2="466" y2="40"/><line x1="254" y1="67" x2="466" y2="67"/><line x1="254" y1="119" x2="466" y2="119"/><line x1="252" y1="171" x2="466" y2="171"/></g>
</svg><figcaption>Las uniones de una célula epitelial, de la zona apical a la lámina basal.</figcaption></figure>
<ol>
<li><strong>De oclusión:</strong> unión hermética (estrecha).</li>
<li><strong>De anclaje (adherentes):</strong> célula-célula (banda de adhesión → actina; desmosoma → filamentos intermedios) y célula-matriz (contacto focal → actina; hemidesmosoma → filamentos intermedios).</li>
<li><strong>De comunicación:</strong> uniones gap (en neuronas, sinapsis eléctricas) y plasmodesmos (plantas).</li>
<li><strong>Transmisoras de señales:</strong> sinapsis química (comunicación celular).</li>
</ol>
<div class="mnemo"><p><strong>C</strong>adherinas = <strong>C</strong>élula-<strong>C</strong>élula. <strong>I</strong>ntegrinas = matr<strong>I</strong>z. Las uniones con «<strong>desmo</strong>» (desmosoma, hemidesmosoma) agarran <strong>intermedios</strong>; las otras de anclaje (banda, focal) agarran <strong>actina</strong>.</p></div>` },
      { t: 'Uniones herméticas', h: R`
<p>También llamadas estrechas, oclusivas o <em>tight junctions</em>: un <strong>cinturón continuo</strong> en la zona <strong>más apical</strong> de las células epiteliales. Están en epitelios, hepatocitos y en el endotelio de los capilares cerebrales (<strong>barrera hematoencefálica</strong>).</p>
<p>Sus proteínas transmembrana son las <strong>claudinas y la ocludina</strong>: sus dominios extracelulares se unen entre sí y forman <strong>cordones selladores</strong> (se ven en criofractura).</p>
<ul>
<li><strong>Función de sello:</strong> un trazador añadido a un lado del epitelio no lo atraviesa, ni desde el lado apical ni desde el basolateral.</li>
<li><strong>Función de valla:</strong> impiden que las proteínas de membrana pasen de un dominio a otro, manteniendo la <strong>polaridad</strong>. Ejemplo: en el intestino, el <strong>simportador Na⁺-glucosa</strong> (activo) está en la membrana apical y el <strong>transportador pasivo de glucosa</strong> en la basolateral; la unión hermética los mantiene separados y bloquea el retorno de la glucosa a la luz: <strong>transporte vectorial</strong> de la luz a la sangre.</li>
</ul>
<div class="eco"><p><strong>Hipótesis de la barrera epitelial:</strong> detergentes, partículas en suspensión, ozono y microplásticos alteran las uniones herméticas de la piel, las vías respiratorias y el intestino, y se relacionan con alergias y enfermedades inflamatorias.</p></div>` },
      { t: 'Uniones de anclaje: cadherinas e integrinas', h: R`
<p>Resisten las fuerzas que podrían separar las células (piel, corazón, intestino). Hay cuatro familias de moléculas de adhesión: cadherinas, inmunoglobulinas, selectinas e integrinas.</p>
<h3>Cadherinas (célula-célula)</h3>
<ul>
<li><strong>Dependientes de Ca²⁺</strong> y de unión <strong>homofílica</strong> (una cadherina con otra igual).</li>
<li>La unión ocurre en los extremos N-terminales: la protuberancia de una encaja en el bolsillo de la otra.</li>
<li>El Ca²⁺ se une a las bisagras entre dominios y vuelve rígida la molécula: <strong>sin Ca²⁺ no hay adhesión</strong>.</li>
<li><strong>Principio del velcro:</strong> muchas uniones débiles en paralelo dan una adhesión fuerte y reversible.</li>
</ul>
<h3>Banda de adhesión</h3>
<p>Cinturón continuo justo <strong>por debajo de la unión hermética</strong>. Las cadherinas se unen, mediante otras proteínas, a un haz contráctil de <strong>actina y miosina</strong>; su contracción pliega láminas epiteliales en la morfogénesis (p. ej., el <strong>tubo neural</strong>).</p>
<h3>Desmosomas</h3>
<p>Como la banda de adhesión pero <strong>puntuales</strong> y unidos a <strong>filamentos intermedios</strong>. Cadherinas no clásicas (<strong>desmogleína y desmocolina</strong>) y una <strong>placa densa</strong> de proteínas adaptadoras (desmoplaquina, placoglobina, placofilina). Dan resistencia mecánica (epidermis, músculo cardíaco).</p>
<div class="ojo"><p><strong>Pénfigo:</strong> el cuerpo fabrica anticuerpos contra las desmogleínas → los desmosomas se rompen → <strong>ampollas</strong> en la piel.</p></div>
<h3>Integrinas (célula-matriz)</h3>
<p>Proteínas transmembrana que se unen por fuera a la <strong>fibronectina o la laminina</strong> de la matriz y por dentro al citoesqueleto. Además de anclar, <strong>envían señales</strong> al interior: informan a la célula de la matriz que la rodea.</p>
<ul>
<li><strong>Contactos focales:</strong> integrinas unidas a <strong>actina</strong>; abundan en fibroblastos y células que migran (reptación, Tema 5).</li>
<li><strong>Hemidesmosomas:</strong> unen la base del epitelio a la <strong>lámina basal</strong>: integrina con laminina por fuera y filamentos de <strong>queratina</strong> por dentro. Al MET parecen medio desmosoma, pero usan integrinas, no cadherinas.</li>
</ul>
<h3>La matriz extracelular</h3>
<ul>
<li><strong>Polisacáridos</strong> (glucosaminoglucanos y proteoglucanos): gel hidratado que <strong>resiste la compresión</strong>.</li>
<li><strong>Proteínas fibrosas:</strong> <strong>colágeno</strong> (resiste la <strong>tracción</strong>) y elastina (elasticidad).</li>
<li><strong>Proteínas de adhesión:</strong> fibronectina y laminina conectan la matriz con las células.</li>
<li><strong>Lámina basal:</strong> capa fina de matriz sobre la que se apoyan todos los epitelios.</li>
</ul>
<div class="eco"><p>En las plantas la matriz extracelular es la <strong>pared celular</strong> (celulosa, hemicelulosas, pectinas, lignina): el <strong>mayor reservorio de carbono orgánico</strong> de la biosfera terrestre.</p></div>` },
      { t: 'Uniones de comunicación', h: R`
<h3>Uniones gap</h3>
<p>Canales entre células vecinas que ponen en contacto directo sus citoplasmas. <strong>6 conexinas</strong> forman un <strong>conexón</strong>; los conexones de dos células se alinean y forman un canal (poro de ~1,4 nm) por el que pasan iones y moléculas hidrosolubles pequeñas (hasta <strong>~1 kDa</strong>): <strong>acoplamiento eléctrico y metabólico</strong>. Sincronizan la contracción cardíaca, los movimientos intestinales y las sinapsis eléctricas.</p>
<h3>Plasmodesmos</h3>
<p>Uniones de comunicación de las células vegetales: canales de <strong>20–40 nm</strong> que atraviesan la pared, revestidos de membrana plasmática, con un <strong>desmotúbulo</strong> central continuo con el retículo endoplasmático. Pasan iones y moléculas pequeñas (~1 kDa) y, con transporte regulado, algunas proteínas y ARN. Los <strong>virus vegetales</strong> se extienden por ellos.</p>
<div class="key"><p>Las células se anclan con uniones de anclaje, sellan con herméticas y comunican sus citoplasmas con gap o plasmodesmos. Pero la mayor parte de la comunicación usa <strong>señales que viajan por el medio extracelular</strong>.</p></div>` },
      { t: 'Comunicación celular y transducción de señales', h: R`
<p>Una <strong>molécula señal</strong> (o un estímulo físico o luminoso) la reconoce un <strong>receptor</strong> de la célula diana; la <strong>transducción de señales</strong> la convierte en señales intracelulares mediante una <strong>cascada</strong>. Las proteínas de señalización transmiten, amplifican, integran y distribuyen la señal hasta los <strong>efectores</strong>: enzimas (metabolismo), factores de transcripción (expresión génica) o citoesqueleto (forma, movimiento).</p>
<h3>Según la distancia</h3>
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Cómo</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><strong>Endocrina</strong></td><td>Hormonas por la sangre a todo el cuerpo; lenta</td><td>Insulina, adrenalina</td></tr>
<tr><td><strong>Paracrina</strong></td><td>Señales locales a células vecinas</td><td>Factores de crecimiento, histamina</td></tr>
<tr><td><strong>Sináptica</strong></td><td>Neurotransmisor en la sinapsis química; muy rápida</td><td>Acetilcolina</td></tr>
<tr><td><strong>Dependiente de contacto</strong></td><td>Señal anclada en la membrana de la vecina</td><td>Desarrollo embrionario</td></tr>
</tbody></table></div>
<h3>Cómo responde la célula</h3>
<ul>
<li>Solo responde a las señales para las que tiene <strong>receptor</strong>.</li>
<li>La <strong>misma señal</strong> puede dar respuestas distintas: la acetilcolina contrae el músculo esquelético (receptor canal), baja la frecuencia cardíaca y provoca secreción salival (receptores GPCR).</li>
<li>Cada célula responde a la <strong>combinación</strong> de señales; necesita señales continuas para sobrevivir (sin ellas, <strong>apoptosis</strong>) y otras para crecer, dividirse o diferenciarse.</li>
<li>Respuestas <strong>rápidas</strong> (segundos: modifican proteínas existentes → contracción, secreción) y <strong>lentas</strong> (horas: cambian la expresión génica → división, diferenciación).</li>
</ul>
<h3>Tipos de señal y receptores</h3>
<ul>
<li><strong>Hidrofílicas</strong> (la mayoría: proteínas, péptidos, aminas, neurotransmisores; insulina, adrenalina, acetilcolina): no atraviesan la membrana → receptores de superficie.</li>
<li><strong>Hidrofóbicas pequeñas</strong> (hormonas esteroideas como cortisol, estradiol, testosterona, y tiroideas): atraviesan la membrana; su receptor interno regula genes → respuesta lenta.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Receptor de superficie</th><th>Cómo actúa</th><th>Rapidez</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Acoplado a <strong>canal iónico</strong></td><td>Se abre y deja pasar iones</td><td>Milisegundos</td><td>Receptor de acetilcolina del músculo</td></tr>
<tr><td>Acoplado a <strong>proteína G (GPCR)</strong></td><td>Activa una proteína G, que activa una enzima o un canal</td><td>Segundos</td><td>Adrenalina, muchos fármacos</td></tr>
<tr><td>Acoplado a <strong>enzima</strong></td><td>El receptor es una enzima que fosforila proteínas</td><td>Minutos a horas</td><td>Insulina, factores de crecimiento</td></tr>
</tbody></table></div>
<p><strong>Agonista:</strong> activa el receptor como la señal natural. <strong>Antagonista:</strong> lo bloquea.</p>
<h3>Interruptores moleculares</h3>
<ul>
<li><strong>Fosforilación:</strong> una <strong>quinasa</strong> (con ATP) fosforila y enciende; una <strong>fosfatasa</strong> apaga. Muchas vías son <strong>cascadas de quinasas</strong>.</li>
<li><strong>Unión a GTP:</strong> con GTP la proteína está ON, con GDP OFF. Los <strong>GEF</strong> cambian GDP por GTP (encienden) y los <strong>GAP</strong> estimulan la hidrólisis (apagan).</li>
</ul>
<h3>Segundos mensajeros</h3>
<p>Moléculas pequeñas que la célula produce en gran cantidad al activarse el receptor (el primer mensajero es la señal externa). <strong>Amplifican</strong> la señal.</p>
<ul>
<li><strong>AMPc:</strong> lo fabrica la <strong>adenilato ciclasa</strong> a partir de ATP → activa la <strong>PKA</strong>.</li>
<li><strong>Ca²⁺:</strong> sale del RE o entra de fuera → contracción, secreción.</li>
<li><strong>IP₃ y DAG:</strong> salen de un fosfolípido de membrana; el IP₃ libera Ca²⁺; el DAG activa la <strong>PKC</strong>.</li>
</ul>
<figure class="fig"><svg class="wide" viewBox="0 0 680 120" role="img" aria-label="Cascada de la adrenalina: adrenalina, receptor acoplado a proteína G, proteína G con GTP, adenilato ciclasa, AMPc, PKA y degradación del glucógeno">
${ARW}<g font-size="12" fill="currentColor" text-anchor="middle">
${[['Adrenalina'], ['GPCR'], ['Proteína G', '(GTP)'], ['Adenilato', 'ciclasa'], ['AMPc'], ['PKA'], ['Glucógeno', '→ glucosa']].map((s, i) => '<rect x="' + (5 + i * 96) + '" y="35" width="86" height="44" rx="8" class="' + (i === 4 ? 'fl3' : 'fl2') + '" fill-opacity=".3"/>' + (s.length === 1 ? '<text x="' + (48 + i * 96) + '" y="62">' + s[0] + '</text>' : '<text x="' + (48 + i * 96) + '" y="54">' + s[0] + '</text><text x="' + (48 + i * 96) + '" y="70">' + s[1] + '</text>')).join('')}
</g><g stroke="currentColor" stroke-width="2">${[0, 1, 2, 3, 4, 5].map(i => '<line x1="' + (91 + i * 96) + '" y1="57" x2="' + (100 + i * 96) + '" y2="57" marker-end="url(#ah)"/>').join('')}</g>
<text x="340" y="105" font-size="12" text-anchor="middle" fill="currentColor">cada paso activa muchas moléculas del siguiente: amplificación («lucha o huida»)</text>
</svg><figcaption>Respuesta rápida a la adrenalina.</figcaption></figure>
<h3>Las plantas también se comunican</h3>
<p>Usan receptores, quinasas y Ca²⁺ como los animales, pero sus receptores son distintos (casi no tienen GPCR ni receptores tirosina quinasa):</p>
<ul>
<li><strong>Etileno:</strong> gas que regula la maduración de los frutos y la caída de las hojas.</li>
<li><strong>Ácido abscísico:</strong> hormona del estrés hídrico; cierra los estomas en la sequía (vía Ca²⁺).</li>
<li><strong>Fitocromos:</strong> receptores de luz: germinación, floración, crecimiento.</li>
</ul>` },
    ],
    map: { t: 'Uniones y comunicación', c: [
      { t: 'Oclusión', c: [{ t: 'Hermética: claudinas, ocludina' }, { t: 'Sello y valla' }] },
      { t: 'Anclaje', c: [{ t: 'Banda de adhesión: cadherinas-actina' }, { t: 'Desmosoma: cadherinas-intermedios' }, { t: 'Contacto focal: integrinas-actina' }, { t: 'Hemidesmosoma: integrinas-queratina' }] },
      { t: 'Comunicación', c: [{ t: 'Gap: conexinas' }, { t: 'Plasmodesmos' }] },
      { t: 'Matriz', c: [{ t: 'GAG: compresión' }, { t: 'Colágeno: tracción' }, { t: 'Lámina basal' }] },
      { t: 'Señales', c: [{ t: 'Endocrina, paracrina, sináptica, contacto' }, { t: 'Canal, GPCR, enzima' }, { t: 'AMPc, Ca²⁺, IP₃, DAG' }] },
    ] },
    cards: [
      { f: 'Proteínas de la unión hermética', b: 'Claudinas y ocludina: forman los cordones selladores.' },
      { f: 'Dos funciones de la unión hermética', b: 'Sello (nada pasa entre células) y valla (mantiene separados los dominios apical y basolateral: polaridad).' },
      { f: 'Transporte vectorial de glucosa', b: 'Simportador Na⁺-glucosa en la membrana apical, transportador pasivo en la basolateral; la unión hermética los separa e impide el retorno.' },
      { f: 'Barrera hematoencefálica', b: 'Uniones herméticas del endotelio de los capilares cerebrales.' },
      { f: 'Cadherinas', b: 'Moléculas de adhesión célula-célula, dependientes de Ca²⁺ y de unión homofílica.' },
      { f: 'Principio del velcro', b: 'Muchas uniones débiles en paralelo dan una adhesión fuerte y reversible.' },
      { f: 'Banda de adhesión', b: 'Cinturón bajo la unión hermética: cadherinas unidas a actina y miosina; su contracción pliega epitelios (tubo neural).' },
      { f: 'Desmosoma', b: 'Unión puntual célula-célula: desmogleína y desmocolina + placa densa → filamentos intermedios.' },
      { f: 'Pénfigo', b: 'Anticuerpos contra las desmogleínas: los desmosomas se rompen y aparecen ampollas.' },
      { f: 'Integrinas', b: 'Proteínas de unión célula-matriz: fibronectina o laminina fuera, citoesqueleto dentro; también envían señales.' },
      { f: 'Contacto focal frente a hemidesmosoma', b: 'Ambos célula-matriz con integrinas. Contacto focal → actina. Hemidesmosoma → queratina, a la lámina basal.' },
      { f: 'Qué resiste la compresión y qué la tracción en la matriz', b: 'Compresión: glucosaminoglucanos y proteoglucanos. Tracción: colágeno.' },
      { f: 'Unión gap', b: '6 conexinas = conexón; dos conexones forman un canal de ~1,4 nm por el que pasan moléculas de hasta ~1 kDa.' },
      { f: 'Plasmodesmo', b: 'Canal de 20–40 nm a través de la pared vegetal, con desmotúbulo de RE; pasan iones, moléculas y algunas proteínas y ARN (y virus).' },
      { f: 'Cuatro tipos de señalización por distancia', b: 'Endocrina (sangre), paracrina (vecinas), sináptica (neurotransmisor) y dependiente de contacto.' },
      { f: 'Señales hidrofóbicas', b: 'Hormonas esteroideas y tiroideas: atraviesan la membrana y su receptor interno regula genes (respuesta lenta).' },
      { f: 'Tres receptores de superficie', b: 'Canal iónico (ms), acoplado a proteína G (s) y acoplado a enzima (min–h).' },
      { f: 'Agonista y antagonista', b: 'Agonista: activa el receptor como la señal. Antagonista: lo bloquea.' },
      { f: 'Interruptores moleculares', b: 'Fosforilación (quinasa ON, fosfatasa OFF) y unión a GTP (GEF ON, GAP OFF).' },
      { f: 'Segundos mensajeros', b: 'AMPc (adenilato ciclasa → PKA), Ca²⁺, IP₃ (libera Ca²⁺) y DAG (activa PKC). Amplifican la señal.' },
      { f: 'Vía de la adrenalina', b: 'GPCR → proteína G (GTP) → adenilato ciclasa → AMPc → PKA → degradación del glucógeno.' },
      { f: 'Ácido abscísico', b: 'Hormona vegetal del estrés hídrico: cierra los estomas en la sequía.' },
    ],
    quiz: [
      { q: 'La unión más apical de una célula epitelial es…', o: ['el desmosoma', 'la unión hermética', 'la banda de adhesión', 'el hemidesmosoma'], a: 1 },
      { q: 'Los desmosomas se anclan a…', o: ['actina', 'microtúbulos', 'filamentos intermedios', 'colágeno'], a: 2 },
      { q: 'Las cadherinas necesitan…', o: ['Mg²⁺', 'Ca²⁺', 'GTP', 'ATP'], a: 1 },
      { q: 'El hemidesmosoma usa…', o: ['cadherinas', 'integrinas', 'conexinas', 'claudinas'], a: 1 },
      { q: 'Las uniones gap están formadas por…', o: ['claudinas', 'conexinas', 'integrinas', 'desmogleínas'], a: 1 },
      { q: 'El colágeno resiste sobre todo…', o: ['la compresión', 'la tracción', 'el calor', 'la desecación'], a: 1 },
      { q: 'La insulina en sangre es una señalización…', o: ['paracrina', 'endocrina', 'sináptica', 'por contacto'], a: 1 },
      { q: 'El cortisol tiene su receptor…', o: ['en la membrana (GPCR)', 'dentro de la célula', 'en la matriz', 'en las uniones gap'], a: 1 },
      { q: 'El AMPc lo fabrica…', o: ['la PKA', 'la adenilato ciclasa', 'la fosfolipasa', 'la PKC'], a: 1 },
      { q: 'Un GAP…', o: ['enciende una proteína G cambiando GDP por GTP', 'la apaga estimulando la hidrólisis del GTP', 'fosforila proteínas', 'abre canales'], a: 1 },
      { q: 'El pénfigo afecta a…', o: ['uniones herméticas', 'desmosomas', 'uniones gap', 'plasmodesmos'], a: 1 },
    ],
    order: [{ t: 'Uniones de una célula epitelial, de arriba abajo', i: ['Unión hermética', 'Banda de adhesión', 'Desmosomas', 'Hemidesmosomas (sobre la lámina basal)'] },
      { t: 'Cascada de la adrenalina', i: ['Adrenalina se une al GPCR', 'La proteína G cambia GDP por GTP', 'Se activa la adenilato ciclasa', 'Se produce AMPc', 'Se activa la PKA', 'Se degrada el glucógeno'] }],
    match: [{ t: 'Unión y proteína', p: [['Hermética', 'Claudinas y ocludina'], ['Banda de adhesión', 'Cadherinas + actina'], ['Desmosoma', 'Desmogleína + intermedios'], ['Contacto focal', 'Integrinas + actina'], ['Hemidesmosoma', 'Integrinas + queratina'], ['Gap', 'Conexinas']] }],
    prac: ['unionGen', 'vf6'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 7 · CICLO CELULAR                                                */
  /* ===================================================================== */
  T.push({
    id: 'ciclo', group: 'temas', title: 'Tema 7 · Ciclo celular', short: 'Tema 7 · Ciclo celular',
    src: 'Diapositivas del Tema 7 «Ciclo celular» (2026-27)',
    intro: R`La secuencia ordenada en la que una célula duplica su contenido y se divide: <strong>interfase</strong> (G1, S, G2), los <strong>puntos de control</strong> y los complejos <strong>ciclina-Cdk</strong>, las fases de la <strong>mitosis</strong>, el huso y los cinetocoros, la <strong>citocinesis</strong> animal y vegetal, y la <strong>meiosis</strong>.`,
    sheet: R`
# Ciclo celular
- Toda célula viene de otra · el ADN se replica fielmente (**S**) y se reparte (**M**) · también se duplican orgánulos
- **Interfase = G1 + S + G2** (no es reposo: crece, replica y comprueba)
# Control
| Punto | Pregunta |
|---|---|
| **Inicio** (G1 → S) | ¿Es el entorno favorable? → queda comprometida a dividirse |
| **G2/M** | ¿Se ha replicado todo el ADN? ¿Entorno favorable? |
| **Metafase → anafase** | ¿Están todos los cromosomas unidos al huso? |
- Controlador: **ciclina-Cdk** (quinasas dependientes de ciclinas) que **fosforilan** proteínas diana
# Mitosis
1. **Profase**: cromosomas se condensan (2 cromátidas); se forma el huso; envoltura intacta
2. **Prometafase**: la envoltura se fragmenta; los **cinetocoros** se unen a microtúbulos
3. **Metafase**: cromosomas en el ecuador (placa metafásica)
4. **Anafase**: se separan las **cromátidas hermanas** hacia los polos
5. **Telofase**: se rehace la envoltura; cromosomas se descondensan
6. **Citocinesis**: se divide el citoplasma
# Huso
- **Cinetocóricos**: unidos a las cromátidas por el **cinetocoro** (complejo **Ndc80**)
- **Interpolares**: se solapan en el centro con los del otro polo
- **Astrales**: irradian hacia fuera y posicionan el huso
# Citocinesis
- **Animal**: **anillo contráctil de actina y miosina** → **surco de segmentación**
- **Vegetal**: **banda preprofásica** marca el plano · **fragmoplasto** (microtúbulos) guía **vesículas del Golgi** → **placa celular** → nueva pared
# Meiosis
- Dos divisiones con **una sola replicación** → 4 células haploides
- **Meiosis I** (reduccional): homólogos se aparean y **recombinan** (profase I) → se separan **homólogos**
- **Meiosis II** (sin replicación): se separan **cromátidas hermanas**
- 2n4c → (MI) n2c → (MII) nc
`,
    theory: [
      { t: 'El ciclo celular y la interfase', h: R`
<p><strong>Ciclo celular:</strong> secuencia ordenada en la que la célula <strong>duplica su contenido y se divide en dos</strong>. Una célula nueva viene siempre de una preexistente; el ADN de cada cromosoma se replica fielmente en la <strong>fase S</strong> (dos copias idénticas) y se reparte en la <strong>fase M</strong>; también se duplican orgánulos y macromoléculas.</p>
<figure class="fig"><svg viewBox="-110 0 640 300" role="img" aria-label="Ciclo celular circular: G1, S, G2 forman la interfase y M la mitosis; puntos de control en el inicio (final de G1), en G2/M y en la transición de metafase a anafase">
${ARW}
<g fill="none" stroke-width="34">
<path d="M210 60 A90 90 0 0 1 300 150" stroke="currentColor" class="st2" opacity=".55"/>
<path d="M300 150 A90 90 0 0 1 160 228" stroke="currentColor" class="st3" opacity=".55"/>
<path d="M160 228 A90 90 0 0 1 128 108" stroke="currentColor" class="st1" opacity=".45"/>
<path d="M128 108 A90 90 0 0 1 210 60" stroke="currentColor" class="stac" opacity=".7"/>
</g>
<g font-size="15" font-weight="700" fill="currentColor" text-anchor="middle"><text x="285" y="90">G1</text><text x="255" y="230">S</text><text x="120" y="185">G2</text><text x="150" y="70">M</text></g>
<g font-size="12" fill="currentColor"><text x="315" y="205">Inicio: ¿entorno favorable?</text><text x="-105" y="125">G2/M: ¿ADN replicado?</text><text x="210" y="24" text-anchor="middle">metafase→anafase: ¿todo unido al huso?</text></g>
<text x="210" y="155" text-anchor="middle" font-size="13" fill="currentColor">interfase = G1 + S + G2</text>
</svg><figcaption>Las fases del ciclo y los tres puntos de control.</figcaption></figure>
<p>La <strong>interfase</strong> (G1 + S + G2) no es un periodo de inactividad: la célula crece, replica su ADN y comprueba que todo está listo antes de dividirse.</p>` },
      { t: 'Control del ciclo celular', h: R`
<div class="tw"><table class="t"><thead><tr><th>Transición</th><th>Qué comprueba</th><th>Qué desencadena</th></tr></thead><tbody>
<tr><td><strong>Inicio</strong> (final de G1)</td><td>¿Es el entorno favorable?</td><td>La célula queda <strong>determinada</strong> a entrar en el ciclo y duplicar sus cromosomas (fase S)</td></tr>
<tr><td><strong>G2/M</strong></td><td>¿Se ha replicado todo el ADN? ¿Entorno favorable?</td><td>Los acontecimientos mitóticos hasta alinear los cromosomas en metafase</td></tr>
<tr><td><strong>Metafase → anafase</strong></td><td>¿Están todos los cromosomas unidos al huso?</td><td>Separación de las cromátidas hermanas, fin de la mitosis y citocinesis</td></tr>
</tbody></table></div>
<div class="key"><p>El sistema de control son los complejos <strong>ciclina-Cdk</strong> (quinasas dependientes de ciclinas): <strong>fosforilan</strong> proteínas diana y ponen en marcha cada etapa. La célula solo se divide si el entorno es favorable y su ADN está intacto.</p></div>` },
      { t: 'Mitosis', h: R`
<div class="tw"><table class="t"><thead><tr><th>Fase</th><th>Qué ocurre</th></tr></thead><tbody>
<tr><td><strong>Profase</strong></td><td>Los cromosomas replicados (dos <strong>cromátidas hermanas</strong>) se condensan; los centrosomas se separan y se forma el huso; la envoltura sigue intacta</td></tr>
<tr><td><strong>Prometafase</strong></td><td>La envoltura nuclear se fragmenta; los <strong>cinetocoros</strong> se unen a los microtúbulos y los cromosomas empiezan a moverse</td></tr>
<tr><td><strong>Metafase</strong></td><td>Los cromosomas se alinean en el ecuador del huso; cada cromátida unida a un polo</td></tr>
<tr><td><strong>Anafase</strong></td><td>Se separan las cromátidas hermanas: los microtúbulos cinetocóricos se acortan y los polos se alejan</td></tr>
<tr><td><strong>Telofase</strong></td><td>Los cromosomas llegan a los polos y se descondensan; se rehace la envoltura nuclear; empieza a contraerse el anillo</td></tr>
<tr><td><strong>Citocinesis</strong></td><td>El anillo contráctil forma el surco de segmentación y divide el citoplasma; se reorganizan los microtúbulos de interfase</td></tr>
</tbody></table></div>
<div class="mnemo"><p>«<strong>P</strong>ara <strong>P</strong>oder <strong>M</strong>irar <strong>A</strong> <strong>T</strong>odos»: <strong>P</strong>rofase, <strong>P</strong>rometafase, <strong>M</strong>etafase, <strong>A</strong>nafase, <strong>T</strong>elofase (y luego citocinesis).</p></div>
<h3>El huso mitótico</h3>
<p>Conjunto <strong>bipolar</strong> de microtúbulos que separa las cromátidas hermanas:</p>
<ul>
<li><strong>Cinetocóricos:</strong> unidos a las cromátidas a través de los <strong>cinetocoros</strong>.</li>
<li><strong>Interpolares:</strong> se solapan por sus extremos + con los del otro polo.</li>
<li><strong>Astrales:</strong> irradian hacia fuera desde los polos y ayudan a posicionar el huso.</li>
</ul>
<p><strong>Cinetocoro:</strong> estructura proteica de varias capas en la región centromérica de cada cromátida. Se une a los microtúbulos mediante el <strong>complejo Ndc80</strong>, que permite que el microtúbulo siga polimerizando o despolimerizando sin soltarse.</p>
<h3>Citocinesis</h3>
<div class="two">
<div class="note"><p><strong>Animal:</strong> un <strong>anillo contráctil de actina y miosina</strong> estrangula la célula y forma el <strong>surco de segmentación</strong>.</p></div>
<div class="note"><p><strong>Vegetal:</strong> la <strong>banda preprofásica</strong> (microtúbulos y actina) marca el plano; tras la mitosis, el <strong>fragmoplasto</strong> (restos del huso) guía <strong>vesículas del Golgi</strong> que se fusionan en la placa celular y forman la <strong>nueva pared</strong>.</p></div>
</div>` },
      { t: 'Meiosis', h: R`
<p>La meiosis <strong>reduce el número de cromosomas a la mitad</strong> mediante dos rondas de segregación tras una sola replicación. Los homólogos paterno y materno duplicados se unen físicamente por <strong>recombinación</strong> genética.</p>
<ol>
<li>Célula diploide (2n2c) → replicación → 2n4c.</li>
<li><strong>Profase I:</strong> apareamiento y entrecruzamiento de homólogos duplicados.</li>
<li><strong>Metafase I:</strong> los pares de homólogos se alinean en el huso.</li>
<li><strong>Anafase I:</strong> se separan los <strong>homólogos</strong> → dos células n2c.</li>
<li><strong>Meiosis II</strong> (sin replicación): se separan las <strong>cromátidas hermanas</strong> → cuatro células haploides (nc).</li>
</ol>
<div class="key"><p>Mitosis: los cromosomas duplicados se alinean <strong>individualmente</strong> y se separan cromátidas → dos células 2n idénticas. Meiosis I: se alinean <strong>en pares</strong> y se separan homólogos. Meiosis II: como una mitosis, pero en células haploides. El sentido genético de cada una está en el <a href="#bio.cromosomas">Tema 8</a>.</p></div>` },
    ],
    map: { t: 'Ciclo celular', c: [
      { t: 'Interfase', c: [{ t: 'G1' }, { t: 'S: replicación' }, { t: 'G2' }] },
      { t: 'Control', c: [{ t: 'Inicio' }, { t: 'G2/M' }, { t: 'Metafase→anafase' }, { t: 'Ciclina-Cdk' }] },
      { t: 'Mitosis', c: [{ t: 'Profase, prometafase' }, { t: 'Metafase, anafase' }, { t: 'Telofase, citocinesis' }] },
      { t: 'Huso', c: [{ t: 'Cinetocóricos (Ndc80)' }, { t: 'Interpolares' }, { t: 'Astrales' }] },
      { t: 'Meiosis', c: [{ t: 'I: homólogos' }, { t: 'II: cromátidas' }] },
    ] },
    cards: [
      { f: 'Ciclo celular', b: 'Secuencia ordenada en la que la célula duplica su contenido y se divide en dos.' },
      { f: 'Fases de la interfase', b: 'G1, S (replicación del ADN) y G2.' },
      { f: 'Punto de control de inicio', b: 'Final de G1: si el entorno es favorable, la célula queda determinada a entrar en el ciclo y replicar.' },
      { f: 'Punto de control G2/M', b: 'Comprueba que todo el ADN está replicado antes de entrar en mitosis.' },
      { f: 'Punto de control metafase-anafase', b: 'Comprueba que todos los cromosomas están unidos al huso antes de separar las cromátidas.' },
      { f: 'Ciclina-Cdk', b: 'Complejos de quinasas dependientes de ciclinas que fosforilan proteínas diana y ponen en marcha cada etapa.' },
      { f: '¿Qué pasa en la prometafase?', b: 'Se fragmenta la envoltura nuclear y los cinetocoros se unen a los microtúbulos.' },
      { f: '¿Qué pasa en la anafase?', b: 'Se separan las cromátidas hermanas hacia los polos.' },
      { f: 'Tres tipos de microtúbulos del huso', b: 'Cinetocóricos (unidos a cromátidas), interpolares (se solapan en el centro) y astrales (posicionan el huso).' },
      { f: 'Cinetocoro', b: 'Estructura proteica del centrómero que une la cromátida a los microtúbulos mediante el complejo Ndc80.' },
      { f: 'Citocinesis animal frente a vegetal', b: 'Animal: anillo contráctil de actina y miosina (surco). Vegetal: fragmoplasto y vesículas del Golgi forman una nueva pared.' },
      { f: 'Banda preprofásica', b: 'Anillo de microtúbulos y actina que marca en las células vegetales el plano de división.' },
      { f: 'Meiosis I frente a meiosis II', b: 'I: se aparean y recombinan los homólogos y se separan (reduccional). II: sin replicación, se separan cromátidas hermanas.' },
    ],
    quiz: [
      { q: 'La replicación del ADN ocurre en…', o: ['G1', 'S', 'G2', 'M'], a: 1 },
      { q: 'El punto de control de inicio pregunta…', o: ['¿ADN replicado?', '¿Entorno favorable?', '¿Cromosomas unidos al huso?', '¿Envoltura rota?'], a: 1 },
      { q: 'Las cromátidas hermanas se separan en…', o: ['metafase', 'anafase', 'telofase', 'profase'], a: 1 },
      { q: 'La envoltura nuclear se fragmenta en…', o: ['profase', 'prometafase', 'anafase', 'telofase'], a: 1 },
      { q: 'Los microtúbulos que posicionan el huso son los…', o: ['cinetocóricos', 'interpolares', 'astrales', 'corticales'], a: 2 },
      { q: 'En plantas, la citocinesis la dirige…', o: ['el anillo contráctil', 'el fragmoplasto', 'el centrosoma', 'el cinetocoro'], a: 1 },
      { q: 'En la meiosis I se separan…', o: ['cromátidas hermanas', 'cromosomas homólogos', 'centriolos', 'nucléolos'], a: 1 },
      { q: 'El sistema de control del ciclo son…', o: ['las cinesinas', 'los complejos ciclina-Cdk', 'las integrinas', 'las histonas'], a: 1 },
    ],
    order: [{ t: 'Fases de la mitosis', i: ['Profase', 'Prometafase', 'Metafase', 'Anafase', 'Telofase', 'Citocinesis'] },
      { t: 'Ciclo celular', i: ['G1', 'S', 'G2', 'M'] }],
    match: [{ t: 'Fase y acontecimiento', p: [['Profase', 'Condensación de cromosomas'], ['Prometafase', 'Se rompe la envoltura'], ['Metafase', 'Cromosomas en el ecuador'], ['Anafase', 'Separación de cromátidas'], ['Telofase', 'Se rehace la envoltura']] }],
    prac: ['faseGen', 'vf7'],
    links: [],
  });
  /* ===================================================================== */
  /*  TEMA 8 · DE LA BIOLOGÍA CELULAR A LA GENÉTICA                         */
  /* ===================================================================== */
  T.push({
    id: 'cromosomas', group: 'gen', title: 'Tema 8 · De la Biología Celular a la Genética', short: 'Tema 8 · Cromosomas y ploidía',
    src: 'Diapositivas del Tema 8 «De la Biología Celular a la Genética» (2026-27)',
    intro: R`El puente entre los dos bloques: el vocabulario básico (<strong>gen, alelo, locus, genotipo, fenotipo</strong>), la <strong>ploidía</strong> y el número de cromosomas, por qué la <strong>meiosis</strong> genera variabilidad (2ⁿ combinaciones), la reproducción sexual y asexual y el <strong>cariotipo</strong>.`,
    sheet: R`
# Vocabulario
- **Gen**: fragmento de ADN que codifica un producto funcional (ARN o proteína)
- **Locus**: posición del gen en el cromosoma · **alelo**: cada variante de un gen
- **Genotipo**: los alelos que tiene (AA, Aa, aa) · **fenotipo**: el rasgo observable (genotipo + ambiente)
- **Homocigoto**: dos alelos iguales (AA, aa) · **heterocigoto**: distintos (Aa) · Ej.: AABbcCdd → homo en A y D, hetero en B y C
- **Homólogos**: cromosomas con los mismos loci, uno del padre y otro de la madre
# Ploidía
- **n** = número de cromosomas de una serie · haploide **n**, diploide **2n**, poliploide **3n, 4n, 6n…**
- Plantas: **> 70 %** con poliploidía en su historia · trigo harinero **6n = 42**, trigo duro **4n = 28**, patata **4n = 48**, fresa 8n
- Animales: zánganos **n** (haploides), *Xenopus laevis* 4n · levadura alterna n/2n
- Nº de cromosomas ≠ complejidad: humano 46, perro y gallina 78, gorila 48, *Muntiacus* 6/7, *Equisetum* 216, *Ophioglossum* ~1260
# Meiosis y variabilidad
- Segregación independiente de los homólogos: **2ⁿ gametos distintos** (sin contar recombinación)
- n = 4 → 16 · n = 8 → 256 · humano n = 23 → **2²³ = 8 388 608**
- + **recombinación** (profase I) + **fecundación** al azar → variabilidad enorme
| | Mitosis | Meiosis |
|---|---|---|
| Divisiones | 1 | 2 |
| Resultado | 2 células **idénticas** | 4 células **distintas** |
| Ploidía | Se mantiene (2n → 2n) | Se reduce (2n → n) |
| Homólogos | No se aparean | Se aparean y **recombinan** |
| Para | Crecimiento, reparación, reproducción asexual | Gametos o esporas |
# Reproducción
- **Asexual**: mitosis → clones · rápida, sin pareja · poca variabilidad (jacinto de agua invasor)
- **Sexual**: meiosis + fecundación → variabilidad · más lenta y costosa · adaptación al cambio
# Cariotipo
- Conjunto de cromosomas ordenado por tamaño y centrómero · humano **2n = 46 = 22 pares de autosomas + XX/XY**
- **Aneuploidía**: un cromosoma de más o de menos (trisomía 21: 2n + 1 = 47) · **euploidía** = series completas
`,
    theory: [
      { t: 'El bloque de Genética', h: R`
<p>Con este tema empieza el segundo bloque de la asignatura. Lo aprendido de la célula (núcleo, cromosomas, ciclo, meiosis) es la base física de la herencia.</p>
<div class="tw"><table class="t"><thead><tr><th>Tema</th><th>Contenido</th></tr></thead><tbody>
<tr><td>8</td><td>De la Biología Celular a la Genética</td></tr>
<tr><td>9</td><td>Ácidos nucleicos, replicación, transcripción, traducción y regulación</td></tr>
<tr><td>10</td><td>Mutaciones</td></tr>
<tr><td>11</td><td>Ingeniería genética</td></tr>
<tr><td>12</td><td>Mendel y pedigrí</td></tr>
<tr><td>13–17</td><td>Ampliaciones de Mendel, ligamiento, poblaciones, cuantitativa y evolución (más adelante)</td></tr>
</tbody></table></div>
<h3>Vocabulario básico</h3>
<ul>
<li><strong>Gen:</strong> fragmento de ADN que lleva la información para un producto funcional (proteína o ARN).</li>
<li><strong>Locus</strong> (plural <em>loci</em>): posición fija de un gen en un cromosoma.</li>
<li><strong>Alelo:</strong> cada una de las variantes de un gen (A y a).</li>
<li><strong>Genotipo:</strong> la combinación de alelos de un individuo (AA, Aa, aa). <strong>Fenotipo:</strong> lo que se observa, resultado del genotipo y el ambiente.</li>
<li><strong>Homocigoto:</strong> dos alelos iguales; <strong>heterocigoto:</strong> distintos.</li>
<li><strong>Cromosomas homólogos:</strong> el par con los mismos loci, uno de origen paterno y otro materno; pueden llevar alelos distintos.</li>
</ul>
<div class="ej"><p>Un individuo <strong>AABbcCdd</strong> es homocigoto para los genes A (dominante) y D (recesivo) y heterocigoto para B y C.</p></div>` },
      { t: 'Ploidía y número de cromosomas', h: R`
<p><strong>n</strong> es el número de cromosomas de una serie completa. Una célula <strong>haploide</strong> tiene una serie (n); una <strong>diploide</strong>, dos (2n), una de cada progenitor; una <strong>poliploide</strong>, más de dos (3n, 4n, 6n…).</p>
<div class="tw"><table class="t"><thead><tr><th>Organismo</th><th>Ploidía</th><th>Cromosomas</th></tr></thead><tbody>
<tr><td>Humano</td><td>2n</td><td>46</td></tr>
<tr><td>Trigo harinero</td><td>6n (hexaploide)</td><td>42 (n = 7)</td></tr>
<tr><td>Trigo duro</td><td>4n (tetraploide)</td><td>28 (n = 7)</td></tr>
<tr><td>Patata</td><td>4n</td><td>48</td></tr>
<tr><td>Rana <em>Xenopus laevis</em></td><td>4n</td><td>36</td></tr>
<tr><td>Abeja: zánganos / reinas y obreras</td><td>n / 2n</td><td>16 / 32</td></tr>
<tr><td>Levadura</td><td>n o 2n</td><td>Alterna</td></tr>
<tr><td><em>Tetrahymena</em> (macronúcleo)</td><td>~45n</td><td>—</td></tr>
</tbody></table></div>
<p>La poliploidía es muy común en las plantas (más del <strong>70 %</strong> de las especies la han tenido en su historia evolutiva) y rara en animales.</p>
<h3>El número de cromosomas no mide la complejidad</h3>
<p>Humano 2n = 46; gorila 48; <em>Macaca nigra</em> 42; perro y gallina 78; el ciervo <em>Muntiacus muntjak</em> solo 6 (hembra) o 7 (macho); la cola de caballo <em>Equisetum</em> 216; el helecho <em>Ophioglossum reticulatum</em> unos 1260, el récord.</p>` },
      { t: 'Meiosis, variabilidad y reproducción', h: R`
<p>En la metafase I cada par de homólogos se orienta al azar: cada gameto recibe, para cada par, el cromosoma paterno o el materno. Con n pares hay <strong>2ⁿ combinaciones</strong> de gametos distintas, sin contar la recombinación.</p>
<div class="tw"><table class="t"><thead><tr><th>n (pares)</th><th>Gametos distintos (2ⁿ)</th></tr></thead><tbody>
<tr><td>1</td><td>2</td></tr><tr><td>2</td><td>4</td></tr><tr><td>3</td><td>8</td></tr><tr><td>4</td><td>16</td></tr><tr><td>8</td><td>256</td></tr><tr><td>23 (humano)</td><td><strong>8 388 608</strong></td></tr>
</tbody></table></div>
<p>Sumando el <strong>entrecruzamiento</strong> (profase I) y la <strong>fecundación al azar</strong> (8,4 millones × 8,4 millones de combinaciones posibles por pareja), cada individuo es genéticamente único.</p>
<div class="tw"><table class="t"><thead><tr><th></th><th>Mitosis</th><th>Meiosis</th></tr></thead><tbody>
<tr><td>Divisiones</td><td>Una</td><td>Dos (una sola replicación)</td></tr>
<tr><td>Células hijas</td><td>2, genéticamente <strong>idénticas</strong></td><td>4, genéticamente <strong>distintas</strong></td></tr>
<tr><td>Ploidía</td><td>Se mantiene</td><td>Se reduce a la mitad</td></tr>
<tr><td>Homólogos</td><td>No se aparean</td><td>Se aparean y recombinan</td></tr>
<tr><td>Función</td><td>Crecimiento, reparación, reproducción asexual</td><td>Formar gametos (animales) o esporas (plantas, hongos)</td></tr>
</tbody></table></div>
<h3>Reproducción asexual frente a sexual</h3>
<div class="two">
<div class="note"><p><strong>Asexual</strong> (mitosis): un solo progenitor; descendientes clónicos; rápida y barata. Coloniza muy deprisa, pero con poca variabilidad. Ej.: el <strong>jacinto de agua</strong>, planta invasora que cubre ríos enteros por reproducción vegetativa.</p></div>
<div class="note"><p><strong>Sexual</strong> (meiosis + fecundación): dos progenitores; descendientes distintos; más lenta y costosa. Su gran ventaja es la <strong>variabilidad</strong>, que permite adaptarse a ambientes cambiantes.</p></div>
</div>` },
      { t: 'Cariotipo', h: R`
<p>El <strong>cariotipo</strong> es el conjunto de cromosomas de una célula, fotografiados en metafase y ordenados por tamaño y posición del centrómero. El humano tiene <strong>2n = 46</strong>: 22 pares de <strong>autosomas</strong> y un par de <strong>cromosomas sexuales</strong> (XX en mujeres, XY en hombres). El del trigo harinero, <strong>6n = 42</strong>: seis series de 7.</p>
<ul>
<li><strong>Euploidía:</strong> número de series completas (n, 2n, 3n…).</li>
<li><strong>Aneuploidía:</strong> un cromosoma de más o de menos: trisomía (2n + 1, como la del 21 en el síndrome de Down: 47 cromosomas) o monosomía (2n − 1, como el síndrome de Turner X0: 45). Suele deberse a una no disyunción en la meiosis.</li>
</ul>
<div class="ojo"><p>No confundas <strong>c</strong> (cantidad de ADN) con <strong>n</strong> (series de cromosomas): tras la fase S una célula 2n pasa de 2c a 4c, pero sigue siendo 2n.</p></div>` },
    ],
    map: { t: 'Biología Celular → Genética', c: [
      { t: 'Vocabulario', c: [{ t: 'Gen, locus, alelo' }, { t: 'Genotipo, fenotipo' }, { t: 'Homo/heterocigoto' }] },
      { t: 'Ploidía', c: [{ t: 'n, 2n, poliploides' }, { t: 'Trigo 6n = 42' }] },
      { t: 'Meiosis', c: [{ t: '2ⁿ gametos' }, { t: 'Recombinación' }] },
      { t: 'Reproducción', c: [{ t: 'Asexual: clones' }, { t: 'Sexual: variabilidad' }] },
      { t: 'Cariotipo', c: [{ t: '22 pares + XX/XY' }, { t: 'Aneuploidías' }] },
    ] },
    cards: [
      { f: 'Gen', b: 'Fragmento de ADN con la información para un producto funcional (proteína o ARN).' },
      { f: 'Locus', b: 'Posición fija de un gen en un cromosoma.' },
      { f: 'Alelo', b: 'Cada una de las variantes de un gen.' },
      { f: 'Genotipo y fenotipo', b: 'Genotipo: los alelos que tiene (AA, Aa, aa). Fenotipo: el rasgo observable (genotipo + ambiente).' },
      { f: 'AABbcCdd: ¿homocigoto o heterocigoto?', b: 'Homocigoto para A y D; heterocigoto para B y C.' },
      { f: 'Ploidía del trigo harinero', b: '6n = 42 (n = 7).' },
      { f: 'Organismo animal haploide del temario', b: 'Los zánganos (machos de abeja), que salen de óvulos sin fecundar.' },
      { f: 'Gametos distintos con n pares de cromosomas', b: '2ⁿ (sin contar la recombinación). Humano: 2²³ = 8 388 608.' },
      { f: '¿Más cromosomas = más complejo?', b: 'No: perro y gallina 78, humano 46, Ophioglossum ~1260.' },
      { f: 'Mitosis frente a meiosis (resultado)', b: 'Mitosis: 2 células idénticas con la misma ploidía. Meiosis: 4 células distintas con la mitad.' },
      { f: 'Ventaja de la reproducción sexual', b: 'Genera variabilidad, que permite adaptarse a ambientes cambiantes.' },
      { f: 'Cariotipo humano', b: '2n = 46: 22 pares de autosomas + XX o XY.' },
      { f: 'Aneuploidía', b: 'Un cromosoma de más o de menos (trisomía 21: 47 cromosomas).' },
    ],
    quiz: [
      { q: 'La posición de un gen en el cromosoma es su…', o: ['alelo', 'locus', 'genotipo', 'centrómero'], a: 1 },
      { q: 'Un individuo Aa es…', o: ['homocigoto dominante', 'heterocigoto', 'homocigoto recesivo', 'haploide'], a: 1 },
      { q: '¿Cuántos gametos distintos puede formar un organismo con n = 3 (sin recombinación)?', o: ['3', '6', '8', '9'], a: 2 },
      { q: 'El trigo harinero es…', o: ['diploide', 'tetraploide', 'hexaploide', 'haploide'], a: 2 },
      { q: 'La meiosis produce…', o: ['2 células idénticas', '4 células distintas', '2 células haploides idénticas', '4 células diploides'], a: 1 },
      { q: 'Una trisomía es un caso de…', o: ['euploidía', 'aneuploidía', 'poliploidía', 'haploidía'], a: 1 },
      { q: 'El número de cromosomas del perro (78) comparado con el humano (46) indica que…', o: ['el perro es más complejo', 'el número no se relaciona con la complejidad', 'el perro es poliploide', 'el perro tiene más genes'], a: 1 },
    ],
    match: [{ t: 'Organismo y ploidía', p: [['Humano', '2n = 46'], ['Trigo harinero', '6n = 42'], ['Trigo duro', '4n = 28'], ['Patata', '4n = 48'], ['Zángano', 'n']] }],
    ex: [
      { id: 'c1', set: 'Problemas del Tema 8', n: '1', t: 'Trigo duro', lvl: 1,
        q: R`El trigo duro (<em>Triticum durum</em>) es <strong>tetraploide</strong> con <strong>n = 7</strong>. a) ¿Cuántos cromosomas tienen sus células somáticas? b) ¿Cuántas series cromosómicas? c) ¿Cuántos cromosomas tienen sus gametos? d) Si se comportara como un diploide con 14 pares, ¿cuántas combinaciones de gametos podría formar por segregación independiente?`,
        hint: 'Tetraploide = 4 series de n. Los gametos llevan la mitad. Combinaciones = 2^(número de pares).',
        s: ['a) 4n = 4 × 7 = <strong>28 cromosomas</strong>.', 'b) <strong>4 series</strong> de 7.', 'c) Los gametos llevan la mitad: <strong>2n = 14</strong> cromosomas.', 'd) Con 14 pares que segregan de forma independiente: 2¹⁴ = <strong>16 384</strong> combinaciones (si solo contamos las 7 de una serie, 2⁷ = 128).'],
        a: '28 cromosomas, 4 series, gametos con 14, 2¹⁴ = 16 384 combinaciones.' },
      { id: 'c2', set: 'Problemas del Tema 8', n: '2', t: 'Gametos posibles', lvl: 1,
        q: R`¿Cuántos tipos de gametos distintos (sin recombinación) puede formar: a) una mosca <em>Drosophila</em> (2n = 8); b) un perro (2n = 78); c) un humano (2n = 46)?`,
        hint: 'Primero n = 2n / 2; luego 2ⁿ.',
        s: ['a) n = 4 → 2⁴ = <strong>16</strong>.', 'b) n = 39 → 2³⁹ ≈ <strong>5,5 × 10¹¹</strong>.', 'c) n = 23 → 2²³ = <strong>8 388 608</strong>.'],
        a: '16; 2³⁹ ≈ 5,5 × 10¹¹; 8 388 608.' },
      { id: 'c3', set: 'Problemas del Tema 8', n: '3', t: 'Homocigoto o heterocigoto', lvl: 1,
        q: R`Para el genotipo <strong>AaBBccDdEE</strong>, indica para qué genes es homocigoto y para cuáles heterocigoto. ¿Cuántos tipos de gametos distintos puede formar si los genes están en cromosomas distintos?`,
        hint: 'Solo los genes heterocigotos aportan dos opciones al gameto.',
        s: ['Homocigoto: B (BB), C (cc) y E (EE). Heterocigoto: A (Aa) y D (Dd).', 'Cada gen heterocigoto da 2 opciones; cada homocigoto, 1: 2 × 1 × 1 × 2 × 1 = <strong>4 gametos</strong> (ABcDE, ABcdE, aBcDE, aBcdE).'],
        a: 'Hetero en A y D; 4 tipos de gametos.' },
    ],
    prac: ['gametosGen', 'vf8'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 9.0 · NATURALEZA DE LOS ÁCIDOS NUCLEICOS                         */
  /* ===================================================================== */
  T.push({
    id: 'adn', group: 'gen', title: 'Tema 9.0 · Naturaleza de los ácidos nucleicos', short: 'Tema 9.0 · ADN y ARN',
    src: 'Diapositivas del Tema 9.0 «Naturaleza de los ácidos nucleicos» (2026-27)',
    intro: R`Cómo se descubrió que el ADN es el material genético (<strong>Griffith, Avery, Hershey y Chase</strong>), la estructura de los nucleótidos, las <strong>reglas de Chargaff</strong>, la foto 51 de <strong>Rosalind Franklin</strong> y la doble hélice de <strong>Watson y Crick</strong>.`,
    sheet: R`
# El material genético debe…
- **Almacenar** información · **copiarse** fielmente · **expresarse** · **variar** (mutación)
# Experimentos clave
| Año | Quién | Qué demostró |
|---|---|---|
| 1928 | **Griffith** | Neumococo **S** (cápsula, letal) muerto por calor + **R** vivo → ratón muere: **principio transformante** |
| 1944 | **Avery, MacLeod y McCarty** | Solo la **ADNasa** elimina la transformación (proteasas y ARNasa no) → **es el ADN** |
| 1952 | **Hershey y Chase** | Fago T2: **³⁵S** (proteína) queda **fuera**; **³²P** (ADN) **entra** → el ADN es el material genético |
# Nucleótido
- **Base nitrogenada + pentosa + fosfato** · enlace **fosfodiéster** 5′→3′ · esqueleto azúcar-fosfato fuera
- **Purinas** (2 anillos): **A, G** · **pirimidinas** (1 anillo): **C, T, U**
- **T = U + metilo** → la desaminación de C da U, que en el ADN se detecta como error
| | ADN | ARN |
|---|---|---|
| Azúcar | **Desoxirribosa** | **Ribosa** (2'-OH) |
| Bases | A, G, C, **T** | A, G, C, **U** |
| Estructura | Doble hélice | Cadena sencilla (se pliega) |
| Estabilidad | Muy estable | Menos estable |
# Reglas de Chargaff (1950)
- **A = T**, **G = C** → **purinas = pirimidinas** (A + G = T + C)
- El **%GC varía entre especies** (*M. tuberculosis* 70 % GC) pero no entre tejidos
- Si A = 30 % → T = 30 %, G = C = (100 − 60)/2 = **20 %**
- Si no se cumple (A ≠ T) → **cadena sencilla** (virus de ADN monocatenario, ARN)
# Franklin y Watson-Crick
- **Foto 51** (Franklin y Gosling, 1952): difracción de rayos X → hélice, **2 nm** de diámetro, **3,4 nm** por vuelta, **0,34 nm** entre bases → **10 pb/vuelta**, fosfatos fuera
- **Watson y Crick (25 abril 1953)**: doble hélice **dextrógira**, **antiparalela** (5′→3′ / 3′→5′), **complementaria**
- **A=T: 2 puentes de H** · **G≡C: 3 puentes** → más GC = más estable
? Complementaria de 5′-GATTACA-3′ → 3′-CTAATGT-5′ = **5′-TGTAATC-3′** (escribe siempre 5′→3′)
`,
    theory: [
      { t: '¿Qué es el material genético?', h: R`
<p>El material genético tiene que cumplir cuatro requisitos: <strong>almacenar</strong> información, <strong>copiarse</strong> con fidelidad (replicación), <strong>expresarse</strong> (dirigir la síntesis de proteínas) y poder <strong>variar</strong> (mutación). A principios del siglo XX se pensaba que eran las proteínas, porque tienen 20 «letras» y el ADN solo 4.</p>
<h3>Griffith (1928): el principio transformante</h3>
<p>Trabajó con <em>Streptococcus pneumoniae</em>: la cepa <strong>S</strong> (lisa, con cápsula) es virulenta y la <strong>R</strong> (rugosa, sin cápsula) no.</p>
<ol>
<li>S vivas → el ratón muere.</li>
<li>R vivas → el ratón vive.</li>
<li>S muertas por calor → el ratón vive.</li>
<li><strong>S muertas + R vivas → el ratón muere</strong>, y en su sangre hay bacterias S vivas.</li>
</ol>
<p>Algo de las S muertas «transformó» a las R: el <strong>principio transformante</strong>.</p>
<h3>Avery, MacLeod y McCarty (1944)</h3>
<p>Trataron el extracto de S con enzimas que destruyen cada tipo de molécula. Con <strong>proteasas</strong> o <strong>ARNasa</strong> seguía habiendo transformación; solo con <strong>ADNasa</strong> desaparecía. <strong>El principio transformante es el ADN.</strong></p>
<h3>Hershey y Chase (1952)</h3>
<p>Usaron el <strong>bacteriófago T2</strong>, que solo tiene ADN y proteína. Marcaron la proteína con <strong>³⁵S</strong> (el azufre está en la proteína, no en el ADN) y el ADN con <strong>³²P</strong> (el fósforo está en el ADN). Tras infectar <em>E. coli</em>, agitar y centrifugar: el <strong>³⁵S quedaba fuera</strong> (en las cápsidas vacías) y el <strong>³²P entraba</strong> en las bacterias y pasaba a los nuevos fagos. Lo que entra y dirige la formación de nuevos virus es el ADN. (Martha Chase tenía 24 años.)</p>
<div class="mnemo"><p><strong>S</strong> de <strong>S</strong>e queda fuera (proteína). <strong>P</strong> de <strong>P</strong>asa dentro (ADN).</p></div>` },
      { t: 'Nucleótidos', h: R`
<p>Los ácidos nucleicos son <strong>heteropolímeros</strong> de nucleótidos. Cada nucleótido tiene:</p>
<ul>
<li>Una <strong>base nitrogenada</strong>: <strong>purinas</strong> (dos anillos: adenina, guanina; unidas al azúcar por el N9) o <strong>pirimidinas</strong> (un anillo: citosina, timina, uracilo; por el N1).</li>
<li>Una <strong>pentosa</strong>: desoxirribosa (ADN) o ribosa (ARN, con un OH en el C2').</li>
<li>Uno o más <strong>grupos fosfato</strong>, en el C5′.</li>
</ul>
<p>Los nucleótidos se unen por <strong>enlaces fosfodiéster</strong> entre el fosfato del C5′ de uno y el OH del C3′ del siguiente. Por eso cada cadena tiene polaridad: un extremo <strong>5′</strong> (fosfato libre) y otro <strong>3′</strong> (OH libre). Se escriben siempre 5′→3′.</p>
<div class="mnemo"><p>«<strong>Pur</strong>o <strong>A</strong>gua <strong>G</strong>allega»: las <strong>pur</strong>inas son <strong>A</strong> y <strong>G</strong>. «<strong>CUT</strong>»: las pirimidinas son <strong>C</strong>, <strong>U</strong>, <strong>T</strong> (cortan: un solo anillo).</p></div>
<div class="tw"><table class="t"><thead><tr><th></th><th>ADN</th><th>ARN</th></tr></thead><tbody>
<tr><td>Azúcar</td><td>Desoxirribosa</td><td>Ribosa</td></tr>
<tr><td>Bases</td><td>A, G, C, T</td><td>A, G, C, U</td></tr>
<tr><td>Estructura</td><td>Doble hélice</td><td>Monocatenario, se pliega sobre sí mismo (horquillas)</td></tr>
<tr><td>Estabilidad</td><td>Alta: almacén</td><td>Menor: mensajero, transitorio</td></tr>
<tr><td>Dónde</td><td>Núcleo (también mitocondria y cloroplasto)</td><td>Núcleo y citoplasma</td></tr>
</tbody></table></div>
<div class="key"><p>¿Por qué el ADN usa <strong>T</strong> y no U? La timina es un uracilo con un metilo. La citosina puede perder su grupo amino espontáneamente (<strong>desaminación</strong>) y convertirse en U. Si el ADN usara U, la célula no sabría si una U es legítima o un error; con T, cualquier U en el ADN es un daño que se repara.</p></div>` },
      { t: 'Reglas de Chargaff', h: R`
<p>Erwin <strong>Chargaff</strong> (1950) analizó la composición de bases del ADN de muchas especies y encontró:</p>
<ol>
<li><strong>A = T</strong> y <strong>G = C</strong>.</li>
<li>Por tanto, <strong>purinas = pirimidinas</strong>: A + G = T + C.</li>
<li>La proporción <strong>(G + C)</strong> varía mucho entre especies (en <em>Mycobacterium tuberculosis</em>, el 70 %; en humanos, ~40 %), pero es igual en todos los tejidos de una especie.</li>
</ol>
<div class="ej"><p><strong>Problema:</strong> un ADN bicatenario tiene un 30 % de A. Entonces T = 30 %; A + T = 60 %; G + C = 40 %, así que G = 20 % y C = 20 %.</p><p>Si un ADN tiene A = 25 %, T = 33 %, G = 24 %, C = 18 %, <strong>no cumple Chargaff</strong>: es <strong>monocatenario</strong> (como el de algunos virus).</p></div>
<div class="ojo"><p>Las reglas solo valen para el ADN de <strong>doble cadena</strong>. El ARN es monocatenario: no tiene por qué cumplirlas (aunque al plegarse se aparee A-U y G-C en tramos).</p></div>` },
      { t: 'La doble hélice', h: R`
<h3>Rosalind Franklin y la foto 51</h3>
<p>En mayo de 1952, Franklin y su estudiante Raymond Gosling obtuvieron por <strong>difracción de rayos X</strong> la <strong>foto 51</strong> del ADN. El patrón en «X» indicaba una <strong>hélice</strong>, y las medidas daban: <strong>2 nm</strong> de diámetro, <strong>3,4 nm</strong> por vuelta y <strong>0,34 nm</strong> entre bases, es decir, <strong>10 pares de bases por vuelta</strong>. Franklin dedujo además que los fosfatos estaban <strong>fuera</strong>. Wilkins enseñó la foto a Watson sin que ella lo supiera. Pauling había propuesto una triple hélice con los fosfatos dentro, que era errónea; Jerry Donohue corrigió a Watson la forma tautomérica correcta de las bases.</p>
<h3>Watson y Crick (25 de abril de 1953)</h3>
<figure class="fig"><svg viewBox="0 0 480 260" role="img" aria-label="Doble hélice: dos cadenas antiparalelas, una de 5′ a 3′ y otra de 3′ a 5′, unidas por pares de bases A-T con dos puentes de hidrógeno y G-C con tres">
<g font-size="15" font-family="monospace" fill="currentColor" text-anchor="middle">
<text x="90" y="30">5′</text><text x="390" y="30">3′</text><text x="90" y="250">3′</text><text x="390" y="250">5′</text>
</g>
<g stroke="currentColor" stroke-width="5" class="st2"><line x1="120" y1="25" x2="120" y2="245"/><line x1="360" y1="25" x2="360" y2="245"/></g>
<g font-size="16" font-weight="700" fill="currentColor" text-anchor="middle">
${[['G', 'C', 3], ['A', 'T', 2], ['T', 'A', 2], ['C', 'G', 3], ['A', 'T', 2]].map((p, i) => { const y = 55 + i * 42; return '<rect x="125" y="' + (y - 14) + '" width="85" height="24" rx="5" class="' + (p[0] === 'A' || p[0] === 'G' ? 'fl1' : 'fl3') + '" fill-opacity=".35"/><text x="168" y="' + (y + 4) + '">' + p[0] + '</text><rect x="270" y="' + (y - 14) + '" width="85" height="24" rx="5" class="' + (p[1] === 'A' || p[1] === 'G' ? 'fl1' : 'fl3') + '" fill-opacity=".35"/><text x="312" y="' + (y + 4) + '">' + p[1] + '</text>' + Array.from({ length: p[2] }, (_, k) => '<line x1="214" y1="' + (y - 6 + k * 6) + '" x2="266" y2="' + (y - 6 + k * 6) + '" stroke="currentColor" stroke-dasharray="3 3" stroke-width="1.5"/>').join(''); }).join('')}
</g>
<g stroke="currentColor" stroke-width="2">${ARW}<line x1="100" y1="60" x2="100" y2="210" marker-end="url(#ah)"/><line x1="380" y1="210" x2="380" y2="60" marker-end="url(#ah)"/></g>
</svg><figcaption>Cadenas antiparalelas; purinas (tono 1) frente a pirimidinas (tono 3). A=T con 2 puentes de H; G≡C con 3.</figcaption></figure>
<ul>
<li>Dos cadenas enrolladas en una <strong>doble hélice dextrógira</strong> (gira a la derecha).</li>
<li><strong>Antiparalelas:</strong> una va 5′→3′ y la otra 3′→5′.</li>
<li><strong>Complementarias:</strong> A siempre con T (<strong>2 puentes de hidrógeno</strong>) y G con C (<strong>3 puentes</strong>). Una purina frente a una pirimidina: anchura constante de 2 nm. Explica las reglas de Chargaff.</li>
<li>Esqueleto azúcar-fosfato <strong>fuera</strong>; bases <strong>dentro</strong>, apiladas.</li>
</ul>
<div class="key"><p>Su artículo terminaba diciendo que el apareamiento específico «sugiere inmediatamente un posible mecanismo de copia del material genético»: cada cadena sirve de molde para la otra (Tema 9.1). Más pares G-C = más puentes = ADN más estable al calor.</p></div>
<h3>Escribir la cadena complementaria</h3>
<p>Para 5′-GATTACA-3′: complementaria base a base → 3′-CTAATGT-5′; escrita 5′→3′ (como se escribe siempre): <strong>5′-TGTAATC-3′</strong>.</p>` },
    ],
    map: { t: 'Ácidos nucleicos', c: [
      { t: 'El ADN es el material genético', c: [{ t: 'Griffith 1928' }, { t: 'Avery 1944' }, { t: 'Hershey-Chase 1952' }] },
      { t: 'Nucleótido', c: [{ t: 'Base + azúcar + fosfato' }, { t: 'Purinas A G; pirimidinas C T U' }, { t: 'Fosfodiéster 5′→3′' }] },
      { t: 'Chargaff', c: [{ t: 'A = T, G = C' }, { t: '%GC por especie' }] },
      { t: 'Doble hélice', c: [{ t: 'Foto 51, Franklin' }, { t: 'Antiparalela, complementaria' }, { t: 'A=T 2 H, G≡C 3 H' }] },
    ] },
    cards: [
      { f: 'Cuatro requisitos del material genético', b: 'Almacenar información, copiarse, expresarse y variar.' },
      { f: 'Experimento de Griffith (1928)', b: 'Neumococos S muertos + R vivos matan al ratón: las R se transforman. Principio transformante.' },
      { f: 'Avery, MacLeod y McCarty (1944)', b: 'Solo la ADNasa elimina la transformación: el principio transformante es el ADN.' },
      { f: 'Hershey y Chase (1952)', b: 'Fago T2: el ³⁵S (proteína) queda fuera y el ³²P (ADN) entra en la bacteria: el material genético es el ADN.' },
      { f: '¿Por qué ³⁵S para la proteína y ³²P para el ADN?', b: 'Las proteínas tienen azufre (Cys, Met) y no fósforo; el ADN tiene fósforo y no azufre.' },
      { f: 'Partes de un nucleótido', b: 'Base nitrogenada, pentosa y fosfato.' },
      { f: 'Purinas y pirimidinas', b: 'Purinas (2 anillos): A y G. Pirimidinas (1 anillo): C, T y U.' },
      { f: 'Enlace entre nucleótidos', b: 'Fosfodiéster, entre el C5′ de uno y el C3′ del siguiente.' },
      { f: '¿Por qué el ADN tiene T y no U?', b: 'La desaminación de C produce U; con T en el ADN, cualquier U es un error detectable.' },
      { f: 'Reglas de Chargaff', b: 'A = T, G = C, purinas = pirimidinas; el %GC varía entre especies.' },
      { f: 'ADN con 30 % de A', b: 'T 30 %, G 20 %, C 20 %.' },
      { f: 'Datos de la foto 51', b: 'Hélice de 2 nm de diámetro, 3,4 nm por vuelta, 0,34 nm entre bases: 10 pb por vuelta; fosfatos fuera.' },
      { f: 'Modelo de Watson y Crick (1953)', b: 'Doble hélice dextrógira, cadenas antiparalelas y complementarias, bases dentro.' },
      { f: 'Puentes de hidrógeno de cada par', b: 'A=T: 2. G≡C: 3.' },
      { f: 'Complementaria de 5′-GATTACA-3′', b: '5′-TGTAATC-3′.' },
    ],
    quiz: [
      { q: 'En el experimento de Griffith, ¿qué mataba al ratón?', o: ['R vivas', 'S muertas por calor', 'S muertas + R vivas', 'R muertas'], a: 2 },
      { q: 'Avery demostró que la transformación desaparece con…', o: ['proteasa', 'ARNasa', 'ADNasa', 'lipasa'], a: 2 },
      { q: 'En el experimento de Hershey y Chase, lo que entró en la bacteria fue…', o: ['el ³⁵S', 'el ³²P', 'ambos', 'ninguno'], a: 1 },
      { q: 'Una pirimidina del ADN es…', o: ['adenina', 'guanina', 'timina', 'uracilo'], a: 2 },
      { q: 'Si un ADN bicatenario tiene 18 % de G, ¿cuánta A tiene?', o: ['18 %', '32 %', '36 %', '64 %'], a: 1 },
      { q: 'Un ADN con A = 20 %, T = 35 %, G = 25 %, C = 20 % es…', o: ['bicatenario', 'monocatenario', 'ARN', 'imposible'], a: 1 },
      { q: 'El par G-C tiene…', o: ['1 puente de H', '2 puentes', '3 puentes', '4 puentes'], a: 2 },
      { q: 'La foto 51 la obtuvieron…', o: ['Watson y Crick', 'Franklin y Gosling', 'Pauling', 'Chargaff'], a: 1 },
      { q: 'La complementaria de 5′-AACG-3′ escrita 5′→3′ es…', o: ['5′-TTGC-3′', '5′-CGTT-3′', '5′-GCAA-3′', '5′-UUGC-3′'], a: 1 },
      { q: 'El ARN se diferencia del ADN en que tiene…', o: ['desoxirribosa y T', 'ribosa y U', 'ribosa y T', 'desoxirribosa y U'], a: 1 },
    ],
    order: [{ t: 'Historia del ADN', i: ['Griffith: principio transformante (1928)', 'Avery, MacLeod y McCarty (1944)', 'Reglas de Chargaff (1950)', 'Hershey y Chase (1952)', 'Foto 51 (1952)', 'Watson y Crick (1953)'] }],
    match: [{ t: 'Científico y aportación', p: [['Griffith', 'Principio transformante'], ['Avery', 'Es el ADN (ADNasa)'], ['Hershey y Chase', 'Fagos con ³⁵S y ³²P'], ['Chargaff', 'A = T, G = C'], ['Franklin', 'Foto 51'], ['Watson y Crick', 'Doble hélice']] }],
    ex: [
      { id: 'n1', set: 'Problemas del Tema 9.0', n: '1', t: 'Chargaff: composición de bases', lvl: 1,
        q: R`Un ADN de doble cadena tiene un <strong>30 % de adenina</strong>. Calcula el porcentaje de T, G y C. ¿Cuál será la proporción (A + G)/(T + C)?`,
        hint: 'A = T y G = C; las cuatro suman 100 %.',
        s: ['T = A = <strong>30 %</strong>.', 'A + T = 60 %, así que G + C = 40 % y G = C = <strong>20 %</strong>.', '(A + G)/(T + C) = (30 + 20)/(30 + 20) = <strong>1</strong>: purinas = pirimidinas.'],
        a: 'T 30 %, G 20 %, C 20 %; cociente 1.' },
      { id: 'n2', set: 'Problemas del Tema 9.0', n: '2', t: '¿Bicatenario o monocatenario?', lvl: 1,
        q: R`Se analizan tres ácidos nucleicos: <br>X: A 25 %, T 25 %, G 25 %, C 25 %<br>Y: A 33 %, T 18 %, G 24 %, C 25 %<br>Z: A 20 %, U 30 %, G 22 %, C 28 %<br>¿Qué tipo es cada uno?`,
        hint: 'Mira si hay T o U, y si se cumple A = T y G = C.',
        s: ['X: tiene T y cumple A = T y G = C → <strong>ADN bicatenario</strong>.', 'Y: tiene T, pero A ≠ T → <strong>ADN monocatenario</strong> (como el de algunos virus).', 'Z: tiene U → <strong>ARN</strong> (monocatenario; no tiene por qué cumplir Chargaff).'],
        a: 'X ADN doble; Y ADN sencillo; Z ARN.' },
      { id: 'n3', set: 'Problemas del Tema 9.0', n: '3', t: 'Cadena complementaria', lvl: 1,
        q: R`Escribe la cadena complementaria de <strong>5′-GATTACA-3′</strong> y de <strong>5′-ATGCCGTA-3′</strong>, en ambos casos en sentido 5′→3′. ¿Cuál de las dos dobles hélices se desnaturaliza a mayor temperatura?`,
        hint: 'Complementa base a base, pon 3′…5′ y luego dale la vuelta.',
        s: ['GATTACA → complementaria 3′-CTAATGT-5′ → <strong>5′-TGTAATC-3′</strong>.', 'ATGCCGTA → 3′-TACGGCAT-5′ → <strong>5′-TACGGCAT-3′</strong>.', 'GATTACA tiene 2 GC de 7 (29 %); ATGCCGTA, 4 de 8 (50 %). Más G-C = más puentes de H: la segunda es <strong>más estable</strong>.'],
        a: '5′-TGTAATC-3′ y 5′-TACGGCAT-3′; la segunda es más estable.' },
      { id: 'n4', set: 'Problemas del Tema 9.0', n: '4', t: 'Diseña Hershey y Chase', lvl: 2,
        q: R`Si Hershey y Chase hubieran marcado los fagos con <strong>¹⁵N</strong> en vez de ³⁵S y ³²P, ¿habrían podido concluir lo mismo? ¿Y con ¹⁴C?`,
        hint: '¿Qué moléculas tienen N o C?',
        s: ['El nitrógeno y el carbono están tanto en las proteínas como en el ADN.', 'La marca aparecería dentro y fuera de la bacteria: <strong>no permitiría distinguir</strong> cuál de las dos moléculas entra.', 'Por eso eligieron el S (solo proteína) y el P (solo ADN).'],
        a: 'No: N y C están en las dos moléculas.' },
    ],
    prac: ['chargaffGen', 'complGen', 'vf9a'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 9.1 · REPLICACIÓN                                                */
  /* ===================================================================== */
  T.push({
    id: 'replicacion', group: 'gen', title: 'Tema 9.1 · Replicación del ADN', short: 'Tema 9.1 · Replicación',
    src: 'Diapositivas del Tema 9.1 «Replicación» (2026-27)',
    intro: R`Cómo se copia el ADN: el experimento de <strong>Meselson y Stahl</strong>, las cinco características de la replicación (semiconservativa, origen, bidireccional, ADN polimerasas, semidiscontinua), las <strong>enzimas</strong> de la horquilla, la fidelidad, los <strong>telómeros</strong>, las diferencias entre procariotas y eucariotas, y la <strong>PCR</strong>.`,
    sheet: R`
# Meselson y Stahl (1958)
- *E. coli* en **¹⁵N** → pasa a **¹⁴N** → gradiente de **CsCl**
- Gen 0: banda pesada · **gen 1: una banda intermedia** (descarta el conservativo) · **gen 2: intermedia + ligera** (descarta el dispersivo) → **semiconservativa**
# Cinco características
1. **Semiconservativa**: cada doble hélice = 1 cadena vieja + 1 nueva
2. Empieza en un **origen (ori)** rico en **A-T** (2 puentes: fácil de abrir), reconocido por **DnaA** · bacterias **1 origen**; humanos **miles** (replicones)
3. **Bidireccional**: dos horquillas que se alejan; en bacterias terminan en **Ter** (proteína Tus)
4. La hacen **ADN polimerasas**
5. **Semidiscontinua**: cadena **conductora** continua; **retrasada** en **fragmentos de Okazaki** (1000–2000 nt bacterias; 100–200 eucariotas)
# Reglas de la ADN polimerasa
- Solo sintetiza **5′→3′** (lee el molde 3′→5′) · añade dNTP al **3′-OH**
- Necesita **molde** + **cebador** (no empieza de cero) + dNTP + Mg²⁺
- **Corrige**: exonucleasa **3′→5′** (proofreading)
- Kornberg 1956 (Pol I) · Nobel 1959 con **Severo Ochoa**
# Enzimas de la horquilla
| Enzima | Función |
|---|---|
| **Helicasa** | Abre la doble hélice (rompe puentes de H) |
| **SSB** | Mantienen separadas las cadenas sencillas |
| **Topoisomerasa** (girasa) | Alivia la tensión de superenrollamiento por delante |
| **Primasa** | Fabrica el **cebador de ARN** (~10 nt) |
| **ADN pol III** | Sintetiza (~1000 nt/s), con **pinza deslizante** |
| **ADN pol I** | Quita los cebadores (exo 5′→3′) y rellena con ADN |
| **Ligasa** | Une los fragmentos (enlace fosfodiéster) |
# Fidelidad
- Pol sola **1/10⁵** → con corrección **1/10⁷** → con reparación **1/10⁹**
# Telómeros
- La retrasada no puede terminar el extremo (sin sitio para cebador) → los cromosomas lineales se acortan
- **Telomerasa** (con su propio molde de ARN) los alarga: células germinales, madre, **cáncer**
# Procariotas frente a eucariotas
| | Procariotas | Eucariotas |
|---|---|---|
| Orígenes | **1** | **Muchos** |
| Polimerasas | **I–V** (III replica) | **α** (cebador), **δ** (retrasada), **ε** (conductora), γ (mitocondria), β (reparación) |
| Velocidad | ~**500–1000** nt/s | ~**50** nt/s |
| Okazaki | 1000–2000 nt | 100–200 nt |
| Cuándo | Todo el ciclo | Solo **fase S** |
| Telómeros | No (circular) | Sí |
# PCR
- **Desnaturalizar 95 °C** → **hibridar cebadores** (50–65 °C) → **extender 72 °C** · 2ⁿ copias
- Cebadores de **ADN**, polimerasa **Taq** (termoestable, **sin corrección**), sin helicasa ni ligasa
`,
    theory: [
      { t: 'Replicación semiconservativa: Meselson y Stahl', h: R`
<p>Watson y Crick sugirieron que cada cadena sirve de molde para una nueva. Había tres modelos posibles: <strong>conservativo</strong> (la doble hélice original intacta + una nueva entera), <strong>semiconservativo</strong> (cada hélice hija tiene una cadena vieja y una nueva) y <strong>dispersivo</strong> (trozos viejos y nuevos mezclados en ambas cadenas).</p>
<p><strong>Meselson y Stahl (1958)</strong> cultivaron <em>E. coli</em> varias generaciones en <strong>¹⁵N</strong> (ADN pesado) y lo pasaron a <strong>¹⁴N</strong>. Separaron el ADN por densidad en un gradiente de <strong>cloruro de cesio</strong>:</p>
<figure class="fig"><svg viewBox="0 0 520 220" role="img" aria-label="Tubos de centrifugación de Meselson y Stahl: generación 0, una banda pesada; generación 1, una banda intermedia; generación 2, una banda intermedia y una ligera">
<g fill="currentColor" font-size="13" text-anchor="middle">
${[['Gen. 0', [150]], ['Gen. 1', [115]], ['Gen. 2', [115, 80]]].map((g, i) => { const x = 100 + i * 150; return '<rect x="' + (x - 22) + '" y="40" width="44" height="140" rx="20" fill="none" stroke="currentColor"/>' + g[1].map(y => '<rect x="' + (x - 20) + '" y="' + (y - 4) + '" width="40" height="8" class="' + (y === 150 ? 'fl3' : y === 115 ? 'fl2' : 'fl1') + '"/>').join('') + '<text x="' + x + '" y="205">' + g[0] + '</text>'; }).join('')}
</g>
<g font-size="12" fill="currentColor"><text x="10" y="84">ligera ¹⁴N</text><text x="10" y="119">híbrida</text><text x="10" y="154">pesada ¹⁵N</text></g>
</svg><figcaption>Tras una generación en ¹⁴N, todo el ADN es híbrido; tras dos, mitad híbrido y mitad ligero.</figcaption></figure>
<ul>
<li><strong>Generación 1:</strong> una sola banda <strong>intermedia</strong>. Descarta el modelo conservativo (que daría una pesada y una ligera).</li>
<li><strong>Generación 2:</strong> una banda intermedia y otra <strong>ligera</strong>. Descarta el dispersivo (que daría una sola banda, cada vez más ligera).</li>
</ul>
<div class="key"><p>Conclusión: la replicación es <strong>semiconservativa</strong>. Tras n generaciones en ¹⁴N, siguen existiendo exactamente 2 moléculas híbridas (las que llevan las dos cadenas originales); todas las demás son ligeras.</p></div>` },
      { t: 'Las cinco características de la replicación', h: R`
<ol>
<li><strong>Semiconservativa.</strong></li>
<li><strong>Empieza en un origen de replicación (ori)</strong>: secuencias concretas ricas en <strong>A-T</strong> (solo dos puentes de H: se abren más fácilmente), reconocidas por la proteína iniciadora (DnaA en bacterias). La región que se replica desde un origen es un <strong>replicón</strong>. El cromosoma bacteriano tiene <strong>un</strong> origen; un cromosoma humano, cientos, y el genoma humano unos <strong>30 000–50 000</strong>: si solo tuviera uno, tardaría semanas.</li>
<li><strong>Bidireccional:</strong> desde el origen salen dos <strong>horquillas</strong> en sentidos opuestos. En bacterias se encuentran en la región <strong>Ter</strong> (frenadas por la proteína Tus).</li>
<li><strong>La realizan ADN polimerasas.</strong> Kornberg aisló la ADN polimerasa I de <em>E. coli</em> en 1956 (Nobel en 1959, compartido con <strong>Severo Ochoa</strong>, que había sintetizado ARN).</li>
<li><strong>Semidiscontinua:</strong> como la polimerasa solo trabaja 5′→3′ y las cadenas son antiparalelas, una cadena (<strong>conductora</strong> o adelantada) se sintetiza de forma continua en el sentido de avance de la horquilla, y la otra (<strong>retrasada</strong>) en fragmentos cortos, los <strong>fragmentos de Okazaki</strong>, en sentido contrario.</li>
</ol>
<h3>Las tres reglas de la ADN polimerasa</h3>
<div class="key"><ul>
<li>Sintetiza <strong>solo en sentido 5′→3′</strong>: añade cada nucleótido (dNTP) al <strong>3′-OH</strong> libre; por tanto lee el molde 3′→5′.</li>
<li>Necesita un <strong>molde</strong> y un <strong>cebador</strong> con un 3′-OH: no puede empezar de cero. También necesita dNTP y Mg²⁺.</li>
<li>Tiene actividad <strong>exonucleasa 3′→5′</strong> de <strong>corrección de pruebas</strong>: si pone una base equivocada, retrocede y la quita.</li>
</ul></div>` },
      { t: 'La horquilla de replicación', h: R`
<figure class="fig"><svg class="wide" viewBox="0 0 680 260" role="img" aria-label="Horquilla de replicación: la helicasa abre la doble hélice, la topoisomerasa alivia la tensión por delante, las SSB cubren las cadenas sencillas; la cadena conductora crece de forma continua hacia la horquilla y la retrasada en fragmentos de Okazaki con cebadores de ARN que pone la primasa, y la ligasa los une">
${ARW}
<g stroke="currentColor" stroke-width="5" class="st2"><line x1="560" y1="118" x2="660" y2="118"/><line x1="560" y1="132" x2="660" y2="132"/></g>
<path d="M560 118 L420 50 L60 50" fill="none" stroke="currentColor" stroke-width="5" class="st2"/>
<path d="M560 132 L420 200 L60 200" fill="none" stroke="currentColor" stroke-width="5" class="st2"/>
<line x1="60" y1="66" x2="400" y2="66" stroke="currentColor" stroke-width="3" class="st3" marker-end="url(#ah)"/>
<g stroke="currentColor" stroke-width="3" class="st1">
<line x1="380" y1="184" x2="290" y2="184" marker-end="url(#ah)"/><line x1="260" y1="184" x2="170" y2="184" marker-end="url(#ah)"/><line x1="140" y1="184" x2="60" y2="184"/></g>
<g class="flac"><rect x="380" y="179" width="24" height="10"/><rect x="260" y="179" width="20" height="10"/></g>
<circle cx="555" cy="125" r="16" class="fl3" fill-opacity=".6"/><circle cx="610" cy="125" r="12" class="fl1" fill-opacity=".6"/>
<g font-size="12" fill="currentColor">
<text x="10" y="44">3′</text><text x="10" y="214">5′</text><text x="420" y="70">5′→3′ cadena conductora (continua)</text>
<text x="70" y="235">cadena retrasada: fragmentos de Okazaki</text><text x="400" y="235">cebador de ARN (primasa)</text>
<text x="520" y="100">helicasa</text><text x="590" y="160">topoisomerasa</text><text x="160" y="160">ligasa une los fragmentos</text>
</g></svg><figcaption>La horquilla avanza hacia la derecha. Las dos cadenas nuevas crecen 5′→3′, pero en sentidos opuestos.</figcaption></figure>
<h3>Iniciación</h3>
<ul>
<li>Las proteínas iniciadoras reconocen el <strong>ori</strong> y abren la hélice.</li>
<li>La <strong>helicasa</strong> separa las cadenas rompiendo los puentes de hidrógeno (gasta ATP).</li>
<li>Las <strong>proteínas SSB</strong> se unen a las cadenas sencillas para que no vuelvan a aparearse.</li>
<li>Las <strong>topoisomerasas</strong> (girasa en bacterias) cortan y vuelven a unir el ADN por delante de la horquilla para aliviar el superenrollamiento.</li>
<li>La <strong>primasa</strong> (una ARN polimerasa) fabrica un <strong>cebador de ARN</strong> de unos 10 nucleótidos.</li>
</ul>
<h3>Elongación</h3>
<p>La <strong>ADN polimerasa III</strong> alarga el cebador a ~1000 nt/s, sujeta al ADN por una <strong>pinza deslizante</strong> que impide que se suelte. En la cadena conductora basta un cebador; en la retrasada hace falta uno por cada fragmento de Okazaki.</p>
<h3>Terminación</h3>
<ul>
<li>La <strong>ADN polimerasa I</strong> (y la RNasa H) eliminan los cebadores de ARN y rellenan el hueco con ADN.</li>
<li>La <strong>ligasa</strong> une los fragmentos sellando el último enlace fosfodiéster.</li>
<li>En el cromosoma circular bacteriano, la <strong>topoisomerasa IV</strong> separa los dos círculos hijos encadenados.</li>
</ul>
<h3>Fidelidad</h3>
<p>La polimerasa sola se equivoca 1 vez cada <strong>10⁵</strong> nucleótidos; con su corrección de pruebas, 1 de cada <strong>10⁷</strong>; con los sistemas de reparación (Tema 10), 1 de cada <strong>10⁹</strong>.</p>
<h3>Telómeros</h3>
<p>En los cromosomas lineales, al quitar el último cebador de la cadena retrasada no hay un 3′-OH desde el que rellenar: el extremo se <strong>acorta</strong> en cada división. Los <strong>telómeros</strong> son repeticiones no codificantes (TTAGGG en humanos) que protegen los extremos. La <strong>telomerasa</strong>, que lleva su propio molde de ARN, los alarga; está activa en células germinales, células madre y la mayoría de <strong>células cancerosas</strong>.</p>` },
      { t: 'Procariotas, eucariotas y PCR', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Procariotas</th><th>Eucariotas</th></tr></thead><tbody>
<tr><td>Cromosoma</td><td>Circular, sin histonas</td><td>Lineales, con histonas (nucleosomas que hay que desmontar y rehacer)</td></tr>
<tr><td>Orígenes</td><td>Uno</td><td>Muchos por cromosoma</td></tr>
<tr><td>Polimerasas</td><td>I a V; la III replica y la I quita cebadores</td><td>α (con la primasa), δ (retrasada), ε (conductora), γ (mitocondria), β (reparación)…</td></tr>
<tr><td>Velocidad</td><td>~500–1000 nt/s</td><td>~50 nt/s</td></tr>
<tr><td>Fragmentos de Okazaki</td><td>1000–2000 nt</td><td>100–200 nt</td></tr>
<tr><td>Cuándo</td><td>Puede solaparse con la división</td><td>Solo en la fase S, una vez por ciclo</td></tr>
<tr><td>Extremos</td><td>No hay (circular)</td><td>Telómeros y telomerasa</td></tr>
</tbody></table></div>
<h3>La PCR: replicación en un tubo</h3>
<p>La reacción en cadena de la polimerasa (Mullis, 1983) copia un fragmento concreto de ADN millones de veces. Cada ciclo duplica el número de copias (2ⁿ):</p>
<ol>
<li><strong>Desnaturalización</strong> (~95 °C): el calor separa las cadenas (sustituye a la helicasa).</li>
<li><strong>Hibridación</strong> (~50–65 °C): dos <strong>cebadores de ADN</strong> sintéticos se unen a los extremos del fragmento.</li>
<li><strong>Extensión</strong> (~72 °C): la <strong>Taq polimerasa</strong> (de la bacteria termófila <em>Thermus aquaticus</em>) alarga los cebadores.</li>
</ol>
<div class="tw"><table class="t"><thead><tr><th></th><th>Célula</th><th>PCR</th></tr></thead><tbody>
<tr><td>Separar cadenas</td><td>Helicasa</td><td>Calor (95 °C)</td></tr>
<tr><td>Cebador</td><td>ARN (primasa)</td><td>ADN sintético</td></tr>
<tr><td>Polimerasa</td><td>Pol III / δ, ε (con corrección)</td><td>Taq (termoestable, <strong>sin corrección</strong>: más errores)</td></tr>
<tr><td>Qué copia</td><td>Todo el genoma</td><td>Solo el fragmento entre los cebadores</td></tr>
<tr><td>Ligasa, Okazaki</td><td>Sí</td><td>No hacen falta</td></tr>
</tbody></table></div>` },
    ],
    map: { t: 'Replicación', c: [
      { t: 'Semiconservativa', c: [{ t: 'Meselson-Stahl, ¹⁵N/¹⁴N' }] },
      { t: 'Características', c: [{ t: 'Ori A-T, bidireccional' }, { t: 'Semidiscontinua, Okazaki' }] },
      { t: 'ADN polimerasa', c: [{ t: '5′→3′' }, { t: 'Molde + cebador' }, { t: 'Exo 3′→5′' }] },
      { t: 'Enzimas', c: [{ t: 'Helicasa, SSB, topoisomerasa' }, { t: 'Primasa, Pol III, Pol I, ligasa' }] },
      { t: 'Extras', c: [{ t: 'Telomerasa' }, { t: 'PCR' }] },
    ] },
    cards: [
      { f: 'Tres modelos de replicación', b: 'Conservativo, semiconservativo y dispersivo. Es semiconservativa.' },
      { f: 'Meselson y Stahl: generación 1', b: 'Una sola banda intermedia: descarta el modelo conservativo.' },
      { f: 'Meselson y Stahl: generación 2', b: 'Una banda intermedia y otra ligera: descarta el dispersivo.' },
      { f: '¿Por qué los orígenes son ricos en A-T?', b: 'El par A-T tiene 2 puentes de H (G-C tiene 3): se abre más fácilmente.' },
      { f: 'Replicón', b: 'Región de ADN que se replica a partir de un origen.' },
      { f: 'Sentido de síntesis de la ADN polimerasa', b: '5′→3′ (añade al 3′-OH), leyendo el molde 3′→5′.' },
      { f: '¿Qué necesita una ADN polimerasa?', b: 'Molde, cebador con 3′-OH, dNTP y Mg²⁺.' },
      { f: 'Corrección de pruebas', b: 'Actividad exonucleasa 3′→5′ que quita el nucleótido mal puesto.' },
      { f: 'Cadena conductora y retrasada', b: 'Conductora: continua, hacia la horquilla. Retrasada: en fragmentos de Okazaki, en sentido contrario.' },
      { f: 'Helicasa', b: 'Abre la doble hélice rompiendo los puentes de hidrógeno.' },
      { f: 'Proteínas SSB', b: 'Mantienen separadas las cadenas sencillas.' },
      { f: 'Topoisomerasa (girasa)', b: 'Alivia la tensión de superenrollamiento por delante de la horquilla.' },
      { f: 'Primasa', b: 'ARN polimerasa que fabrica el cebador de ARN (~10 nt).' },
      { f: 'ADN polimerasa III frente a I (bacterias)', b: 'III: sintetiza la mayor parte (~1000 nt/s). I: quita los cebadores de ARN y rellena con ADN.' },
      { f: 'Ligasa', b: 'Une los fragmentos de Okazaki formando el último enlace fosfodiéster.' },
      { f: 'Tasa de error de la replicación', b: '1/10⁵ sin corrección, 1/10⁷ con corrección, 1/10⁹ con reparación.' },
      { f: 'Telomerasa', b: 'Enzima con molde de ARN propio que alarga los telómeros; activa en germinales, madre y cáncer.' },
      { f: 'Polimerasas eucariotas', b: 'α (cebador), δ (retrasada), ε (conductora), γ (mitocondria), β (reparación).' },
      { f: 'Pasos de la PCR', b: 'Desnaturalizar a 95 °C, hibridar cebadores a 50–65 °C, extender a 72 °C con Taq.' },
      { f: 'PCR frente a la célula', b: 'Calor en vez de helicasa, cebadores de ADN en vez de ARN, Taq sin corrección.' },
    ],
    quiz: [
      { q: 'Tras una generación en ¹⁴N, Meselson y Stahl vieron…', o: ['una banda pesada y una ligera', 'una banda intermedia', 'una banda ligera', 'tres bandas'], a: 1 },
      { q: 'La ADN polimerasa sintetiza…', o: ['3′→5′', '5′→3′', 'en ambos sentidos', 'según la cadena'], a: 1 },
      { q: 'La enzima que fabrica el cebador es…', o: ['la helicasa', 'la primasa', 'la ligasa', 'la topoisomerasa'], a: 1 },
      { q: 'El cebador celular es de…', o: ['ADN', 'ARN', 'proteína', 'lípido'], a: 1 },
      { q: 'Los fragmentos de Okazaki los une…', o: ['la ADN pol III', 'la ligasa', 'la primasa', 'la helicasa'], a: 1 },
      { q: 'Los orígenes de replicación son ricos en…', o: ['G-C', 'A-T', 'U', 'metilaciones'], a: 1 },
      { q: 'La actividad de corrección de pruebas es una…', o: ['exonucleasa 5′→3′', 'exonucleasa 3′→5′', 'endonucleasa', 'ligasa'], a: 1 },
      { q: 'La telomerasa está activa en…', o: ['neuronas adultas', 'células cancerosas', 'eritrocitos', 'bacterias'], a: 1 },
      { q: 'En la PCR la helicasa se sustituye por…', o: ['la Taq', 'el calor', 'el Mg²⁺', 'los cebadores'], a: 1 },
      { q: 'La polimerasa eucariota de la cadena retrasada es…', o: ['α', 'γ', 'δ', 'β'], a: 2 },
    ],
    order: [{ t: 'Replicación, paso a paso', i: ['Proteínas iniciadoras reconocen el ori', 'La helicasa abre la hélice', 'Las SSB estabilizan las cadenas sencillas', 'La primasa pone el cebador de ARN', 'La ADN pol III alarga', 'La ADN pol I quita cebadores y rellena', 'La ligasa une los fragmentos'] },
      { t: 'Un ciclo de PCR', i: ['Desnaturalización a 95 °C', 'Hibridación de cebadores', 'Extensión a 72 °C'] }],
    match: [{ t: 'Enzima y función', p: [['Helicasa', 'Abre la doble hélice'], ['Topoisomerasa', 'Alivia la tensión'], ['Primasa', 'Cebador de ARN'], ['ADN pol III', 'Sintetiza ADN'], ['Ligasa', 'Une fragmentos'], ['Telomerasa', 'Alarga telómeros']] }],
    ex: [
      { id: 'r1', set: 'Problemas del Tema 9.1', n: '1', t: 'Chargaff y cadena nueva', lvl: 1,
        q: R`Un ADN tiene un <strong>22 % de A</strong>. a) ¿Qué porcentaje de C tiene? b) Una de sus cadenas, que sirve de molde, es <strong>3′-TACCGGAATTGCAT-5′</strong>. Escribe la cadena nueva que se sintetiza e indica sus extremos. c) Si la horquilla avanza en el sentido en que se lee este molde, ¿la cadena nueva es conductora o retrasada?`,
        hint: 'La nueva es complementaria y antiparalela: si el molde va 3′→5′, la nueva va 5′→3′.',
        s: ['a) T = 22 %; A + T = 44 %; G + C = 56 %; <strong>C = 28 %</strong>.', 'b) Complementaria base a base: <strong>5′-ATGGCCTTAACGTA-3′</strong>.', 'c) La polimerasa lee el molde 3′→5′ y sintetiza 5′→3′. Si la horquilla abre en ese mismo sentido, la síntesis es continua: <strong>cadena conductora</strong>.'],
        a: 'C 28 %; 5′-ATGGCCTTAACGTA-3′; conductora.' },
      { id: 'r2', set: 'Problemas del Tema 9.1', n: '2', t: 'Meselson y Stahl en cifras', lvl: 2,
        q: R`Se cultiva <em>E. coli</em> en ¹⁵N y se pasa a ¹⁴N. Partiendo de una sola molécula de ADN, ¿cuántas moléculas habrá tras <strong>3 generaciones</strong> y qué proporción será híbrida (¹⁵N/¹⁴N) y ligera (¹⁴N/¹⁴N)? ¿Qué se vería si la replicación fuera conservativa?`,
        hint: 'Las dos cadenas pesadas originales nunca se pierden; cada una queda en una molécula híbrida.',
        s: ['Moléculas: 2³ = <strong>8</strong>.', 'Las 2 cadenas ¹⁵N originales están en 2 moléculas híbridas: <strong>2 híbridas (25 %) y 6 ligeras (75 %)</strong>.', 'Si fuera conservativa: 1 molécula pesada (¹⁵N/¹⁵N) y 7 ligeras: nunca habría banda intermedia.'],
        a: '8 moléculas: 2 híbridas y 6 ligeras.' },
      { id: 'r3', set: 'Problemas del Tema 9.1', n: '3', t: 'Mutante sin corrección', lvl: 2,
        q: R`Se aísla una cepa bacteriana cuya ADN polimerasa III ha perdido la actividad <strong>exonucleasa 3′→5′</strong>. a) ¿Qué consecuencia tiene? b) ¿Cuántas veces aumentaría la tasa de error en la replicación? c) ¿Y si lo que falla es la ligasa?`,
        hint: 'La exonucleasa 3′→5′ es la corrección de pruebas: pasa de 1/10⁵ a 1/10⁷.',
        s: ['a) No corrige sus errores: se acumulan <strong>más mutaciones</strong> (cepa «mutadora»).', 'b) Sin corrección, la tasa pasa de ~1/10⁷ a ~1/10⁵: unas <strong>100 veces más</strong> errores (la reparación posterior atenúa algo el efecto).', 'c) Sin ligasa los fragmentos de Okazaki no se unen: la cadena retrasada queda fragmentada y la célula <strong>no puede completar la replicación</strong> (letal).'],
        a: 'Más mutaciones (~100 ×); sin ligasa, cadena retrasada rota.' },
      { id: 'r4', set: 'Problemas del Tema 9.1', n: '4', t: 'Ciclos de PCR', lvl: 1,
        q: R`Se parte de <strong>10 copias</strong> de un fragmento de ADN. ¿Cuántas habrá, idealmente, tras <strong>20 ciclos</strong> de PCR? ¿Por qué la Taq no sirve para copiar un gen que se quiere clonar sin errores?`,
        hint: 'Cada ciclo duplica: N = N₀ × 2ⁿ.',
        s: ['N = 10 × 2²⁰ = 10 × 1 048 576 ≈ <strong>1,05 × 10⁷ copias</strong>.', 'La Taq <strong>no tiene corrección de pruebas</strong> (exonucleasa 3′→5′): introduce errores. Para clonar se usan polimerasas termoestables con corrección (p. ej., Pfu).'],
        a: '≈ 10⁷ copias; la Taq no corrige.' },
    ],
    prac: ['replGen', 'complGen', 'vf9b'],
    links: [],
  });
  /* ===================================================================== */
  /*  TEMA 9.2 · TRANSCRIPCIÓN                                              */
  /* ===================================================================== */
  T.push({
    id: 'transcripcion', group: 'gen', title: 'Tema 9.2 · Transcripción', short: 'Tema 9.2 · Transcripción',
    src: 'Diapositivas del Tema 9.2 «Transcripción» (2026-27)',
    intro: R`Del ADN al ARN: el <strong>dogma central</strong>, los tipos de ARN, la <strong>cadena molde y la codificante</strong>, el <strong>promotor</strong> y las etapas de la transcripción, las tres ARN polimerasas eucariotas y el <strong>procesamiento</strong> del ARNm (caperuza, <em>splicing</em> y cola poli-A).`,
    sheet: R`
# Dogma central (Crick)
- **ADN → (replicación) ADN → (transcripción) ARN → (traducción) proteína**
- Excepciones: **transcripción inversa** (ARN → ADN: retrovirus, VIH) y **replicación de ARN** (virus de ARN)
# Tipos de ARN
| ARN | Función |
|---|---|
| **ARNm** | Lleva el mensaje a los ribosomas |
| **ARNr** | Forma los ribosomas (cataliza el enlace peptídico) |
| **ARNt** | Trae los aminoácidos (anticodón) |
| snARN | *Splicing* (espliceosoma) |
| miARN, siARN | Regulan (silencian ARNm) |
# Cadenas
- **Molde** (antisentido): la que lee la ARN polimerasa, **3′→5′**
- **Codificante** (sentido): igual que el ARNm **cambiando T por U**
- El ARN se sintetiza **5′→3′**, con **rNTP**, **sin cebador** · sin corrección (más errores que la replicación, pero no se heredan)
# Etapas (bacterias)
1. **Iniciación**: el **factor σ** reconoce el **promotor** (**−35** TTGACA y **−10** TATAAT, caja de Pribnow); se abre la burbuja en **+1**
2. **Elongación**: la burbuja (~14 pb) avanza; ~40–80 nt/s; el ADN se vuelve a cerrar detrás
3. **Terminación**: **independiente de Rho** (horquilla rica en GC + cola de U) o **dependiente de Rho** (helicasa que suelta el ARN)
# Eucariotas
| ARN pol | Dónde | Qué transcribe |
|---|---|---|
| **I** | Nucléolo | ARNr 28S, 18S, 5,8S |
| **II** | Nucleoplasma | **ARNm**, snARN, miARN |
| **III** | Nucleoplasma | **ARNt**, ARNr 5S |
- Promotor con **caja TATA** (~−25/−30) + **factores generales TFII** (TFIID se une a TATA)
- Terminación ligada a la señal de poliadenilación **AAUAAA**
? **I**, **II**, **III** → **r**, **m**, **t** («**R**osa **M**ira la **T**ele»)
# Procesamiento (solo eucariotas)
- **Caperuza 5′**: **7-metilguanosina** unida **5′-5′** → protege y ayuda al ribosoma
- **Splicing**: el **espliceosoma** (snRNP) quita **intrones** (empiezan por **GU**, acaban en **AG**; forma de **lazo**) y une **exones**
- **Cola poli-A 3′**: ~**200 A** tras cortar ~20 nt después de **AAUAAA** → estabilidad y exportación
- **Splicing alternativo**: un gen → varias proteínas (arroz: variantes según la sequía)
# Procariotas frente a eucariotas
| | Procariotas | Eucariotas |
|---|---|---|
| Lugar | Citoplasma: **acoplada a la traducción** (polirribosomas) | Núcleo; traducción en el citoplasma |
| ARN pol | **Una** (+ σ) | **Tres** (I, II, III) |
| Genes | **Operones**: ARNm **policistrónico** | **Monocistrónico** |
| Procesamiento | Casi ninguno | Caperuza, *splicing*, poli-A |
- **Gen** ≠ unidad transcripcional: ARNm maduro = **5′ UTR + secuencia codificante (CDS) + 3′ UTR**
`,
    theory: [
      { t: 'Dogma central y tipos de ARN', h: R`
<p>Cuando una planta sufre <strong>sequía</strong>, en pocas horas fabrica proteínas que antes no fabricaba (para cerrar estomas o proteger sus células). Su ADN no ha cambiado: lo que cambia es <strong>qué genes se transcriben</strong>. La transcripción es el primer paso de la expresión génica.</p>
<p>El <strong>dogma central</strong> (Crick, 1958 y 1970): la información fluye del <strong>ADN</strong> (que se replica) al <strong>ARN</strong> (transcripción) y de este a la <strong>proteína</strong> (traducción). Excepciones: la <strong>transcripción inversa</strong> (los retrovirus como el VIH copian su ARN a ADN) y la replicación de ARN de algunos virus.</p>
<figure class="fig"><svg viewBox="0 0 560 130" role="img" aria-label="Dogma central: el ADN se replica, se transcribe a ARN y el ARN se traduce a proteína; la transcripción inversa va del ARN al ADN">${ARW}
<g font-size="16" font-weight="700" fill="currentColor" text-anchor="middle">
<rect x="20" y="45" width="110" height="44" rx="10" class="fl2" fill-opacity=".35"/><text x="75" y="73">ADN</text>
<rect x="225" y="45" width="110" height="44" rx="10" class="fl1" fill-opacity=".35"/><text x="280" y="73">ARN</text>
<rect x="430" y="45" width="110" height="44" rx="10" class="fl3" fill-opacity=".35"/><text x="485" y="73">Proteína</text></g>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="132" y1="60" x2="222" y2="60" marker-end="url(#ah)"/><line x1="222" y1="78" x2="132" y2="78" marker-end="url(#ah)" stroke-dasharray="5 4"/><line x1="337" y1="67" x2="427" y2="67" marker-end="url(#ah)"/><path d="M55 45 C45 5 105 5 95 45" marker-end="url(#ah)"/></g>
<g font-size="12" fill="currentColor" text-anchor="middle"><text x="75" y="14">replicación</text><text x="177" y="50">transcripción</text><text x="177" y="100">transcripción inversa</text><text x="382" y="56">traducción</text></g>
</svg><figcaption>El flujo de la información genética.</figcaption></figure>
<p>El ARN es monocatenario, con ribosa y uracilo, y se pliega sobre sí mismo formando estructuras con función propia. Hay varios tipos:</p>
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Función</th></tr></thead><tbody>
<tr><td><strong>ARNm</strong> (mensajero)</td><td>Copia de un gen que lleva la información a los ribosomas</td></tr>
<tr><td><strong>ARNr</strong> (ribosómico)</td><td>Forma los ribosomas y cataliza el enlace peptídico</td></tr>
<tr><td><strong>ARNt</strong> (transferente)</td><td>Lleva los aminoácidos y reconoce el codón con su anticodón</td></tr>
<tr><td><strong>snARN</strong> (nuclear pequeño)</td><td>Forma el espliceosoma</td></tr>
<tr><td><strong>miARN, siARN</strong></td><td>Regulan la expresión silenciando ARNm</td></tr>
</tbody></table></div>` },
      { t: 'Cadena molde, cadena codificante y promotor', h: R`
<p>Solo una de las dos cadenas del gen se transcribe: la <strong>cadena molde</strong> (o antisentido). La ARN polimerasa la lee <strong>3′→5′</strong> y sintetiza el ARN <strong>5′→3′</strong>, complementario y antiparalelo. La otra, la <strong>cadena codificante</strong> (o sentido), tiene la misma secuencia que el ARN, <strong>con T en vez de U</strong>; por eso las secuencias de los genes se dan siempre como cadena codificante.</p>
<figure class="fig"><svg class="wide" viewBox="0 0 660 170" role="img" aria-label="Cadena codificante 5′-ATG CCA TTT GCA-3′, cadena molde 3′-TAC GGT AAA CGT-5′ y ARNm 5′-AUG CCA UUU GCA-3′, igual que la codificante con U">
<g font-size="15" fill="currentColor">
${[['Codificante', '5′', 'ATGCCATTTGCA', '3′', 40, ''], ['Molde', '3′', 'TACGGTAAACGT', '5′', 80, ''], ['ARNm', '5′', 'AUGCCAUUUGCA', '3′', 140, ' font-weight="700"']].map(r => '<text x="10" y="' + r[4] + '"' + r[5] + '>' + r[0] + '</text><text x="130" y="' + r[4] + '">' + r[1] + '</text>' + r[2].split('').map((c, i) => '<text x="' + (165 + i * 26 + Math.floor(i / 3) * 10) + '" y="' + r[4] + '" text-anchor="middle"' + r[5] + '>' + c + '</text>').join('') + '<text x="490" y="' + r[4] + '">' + r[3] + '</text>').join('')}
</g>
<g font-size="12" fill="currentColor"><text x="525" y="80">la lee la</text><text x="525" y="95">polimerasa</text><text x="525" y="140">= codificante</text><text x="525" y="155">con U</text></g>
</svg><figcaption>El ARNm se copia de la molde, pero se parece a la codificante.</figcaption></figure>
<ul>
<li>La ARN polimerasa usa <strong>ribonucleótidos</strong> (rNTP: ATP, GTP, CTP, UTP).</li>
<li><strong>No necesita cebador</strong>: puede empezar de cero.</li>
<li>No corrige sus errores tan bien como la ADN polimerasa (1 error cada ~10⁴ nt), pero importa menos: el ARN no se hereda y se fabrican muchas copias.</li>
</ul>
<h3>El promotor</h3>
<p>Secuencia de ADN, <strong>delante</strong> del gen (aguas arriba), donde se une la ARN polimerasa. Las posiciones se numeran desde el <strong>+1</strong> (primer nucleótido transcrito); lo anterior es negativo y no hay posición 0.</p>
<ul>
<li><strong>Bacterias:</strong> dos secuencias consenso, <strong>−35</strong> (TTGACA) y <strong>−10</strong> (TATAAT, caja de Pribnow), reconocidas por el <strong>factor σ</strong> de la ARN polimerasa.</li>
<li><strong>Eucariotas:</strong> la <strong>caja TATA</strong> (~−25/−30), reconocida por los <strong>factores generales de transcripción</strong> (TFIID primero); además, potenciadores que pueden estar lejos.</li>
</ul>` },
      { t: 'Etapas de la transcripción', h: R`
<ol>
<li><strong>Iniciación:</strong> la ARN polimerasa (con σ en bacterias, con los TFII en eucariotas) se une al promotor, abre unos 14 pb (la <strong>burbuja de transcripción</strong>) y empieza a unir ribonucleótidos en el +1. Tras unos 10 nt, σ se suelta.</li>
<li><strong>Elongación:</strong> la polimerasa avanza (~40–80 nt/s), abriendo el ADN por delante y cerrándolo por detrás; el ARN se separa del molde salvo unos 8 nt de híbrido ARN-ADN.</li>
<li><strong>Terminación:</strong>
<ul>
<li>Bacterias, <strong>independiente de Rho</strong>: el ARN forma una <strong>horquilla</strong> rica en G-C seguida de una serie de U; la polimerasa se frena y el híbrido A-U, débil, se suelta.</li>
<li>Bacterias, <strong>dependiente de Rho</strong>: la proteína Rho, una helicasa, persigue a la polimerasa por el ARN y lo separa del molde.</li>
<li>Eucariotas: ligada a la señal de poliadenilación <strong>AAUAAA</strong>; el ARN se corta ~20 nt después y la polimerasa sigue un poco antes de soltarse.</li>
</ul></li>
</ol>
<h3>Las ARN polimerasas eucariotas</h3>
<div class="tw"><table class="t"><thead><tr><th>Polimerasa</th><th>Dónde</th><th>Qué transcribe</th></tr></thead><tbody>
<tr><td><strong>ARN pol I</strong></td><td>Nucléolo</td><td>Precursor de los ARNr 28S, 18S y 5,8S</td></tr>
<tr><td><strong>ARN pol II</strong></td><td>Nucleoplasma</td><td><strong>ARNm</strong> (todos los genes que codifican proteínas), snARN, miARN</td></tr>
<tr><td><strong>ARN pol III</strong></td><td>Nucleoplasma</td><td><strong>ARNt</strong>, ARNr 5S y otros ARN pequeños</td></tr>
</tbody></table></div>
<div class="mnemo"><p>I, II, III = <strong>r</strong>, <strong>m</strong>, <strong>t</strong>: «<strong>R</strong>osa <strong>M</strong>ira la <strong>T</strong>ele».</p></div>
<p>Roger Kornberg (hijo de Arthur, el de la ADN pol I) recibió el Nobel de Química de 2006 por la estructura de la ARN polimerasa II.</p>` },
      { t: 'Procesamiento del ARNm eucariota', h: R`
<p>En eucariotas, el transcrito primario (pre-ARNm) se modifica en el núcleo antes de salir al citoplasma:</p>
<figure class="fig"><svg class="wide" viewBox="0 0 680 210" role="img" aria-label="Pre-ARNm con exones e intrones; se añade la caperuza de 7-metilguanosina en el extremo 5′ y la cola poli-A en el 3′, y el splicing quita los intrones y une los exones; ARNm maduro con 5′ UTR, secuencia codificante y 3′ UTR">${ARW}
<g font-size="12" fill="currentColor" text-anchor="middle">
${[[40, 150, 'exón 1', 'fl2'], [150, 230, 'intrón', 'flsoft'], [230, 330, 'exón 2', 'fl2'], [330, 440, 'intrón', 'flsoft'], [440, 560, 'exón 3', 'fl2']].map(e => '<rect x="' + e[0] + '" y="30" width="' + (e[1] - e[0]) + '" height="28" class="' + e[3] + '" fill-opacity=".45" stroke="currentColor"/><text x="' + (e[0] + e[1]) / 2 + '" y="49">' + e[2] + '</text>').join('')}
<text x="20" y="49">5′</text><text x="580" y="49">3′</text>
<rect x="160" y="140" width="40" height="28" class="flac"/><text x="180" y="185">caperuza m⁷G</text>
<rect x="200" y="140" width="110" height="28" class="fl2" fill-opacity=".45" stroke="currentColor"/><text x="255" y="159">exón 1</text>
<rect x="310" y="140" width="100" height="28" class="fl2" fill-opacity=".45" stroke="currentColor"/><text x="360" y="159">exón 2</text>
<rect x="410" y="140" width="120" height="28" class="fl2" fill-opacity=".45" stroke="currentColor"/><text x="470" y="159">exón 3</text>
<text x="575" y="159">AAAA…(~200)</text><text x="575" y="185">cola poli-A</text>
</g>
<line x1="300" y1="65" x2="330" y2="132" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/>
<text x="330" y="100" font-size="12" fill="currentColor">caperuza + splicing + poli-A</text>
</svg><figcaption>Pre-ARNm (arriba) y ARNm maduro (abajo).</figcaption></figure>
<ol>
<li><strong>Caperuza 5′:</strong> se añade una <strong>7-metilguanosina</strong> unida por un enlace <strong>5′-5′</strong> (al revés de lo normal). Protege el ARNm de las exonucleasas y el ribosoma la usa para reconocerlo.</li>
<li><strong>Splicing (corte y empalme):</strong> el <strong>espliceosoma</strong> (snARN + proteínas = snRNP) elimina los <strong>intrones</strong> (que casi siempre empiezan por <strong>GU</strong> y terminan en <strong>AG</strong>) en forma de <strong>lazo</strong> (lariat) y une los <strong>exones</strong>.</li>
<li><strong>Cola poli-A 3′:</strong> el ARN se corta unos 20 nt después de la señal <strong>AAUAAA</strong> y la poli-A polimerasa añade unas <strong>200 adeninas</strong> (sin molde). Da estabilidad y ayuda a exportar y traducir.</li>
</ol>
<div class="eco"><p><strong>Splicing alternativo:</strong> combinando los exones de distintas maneras, un mismo gen da varias proteínas. En el arroz, genes de respuesta a la <strong>sequía</strong> producen variantes distintas según el estrés hídrico. Así ~20 000 genes humanos dan muchas más proteínas.</p></div>
<h3>Procariotas frente a eucariotas</h3>
<div class="tw"><table class="t"><thead><tr><th></th><th>Procariotas</th><th>Eucariotas</th></tr></thead><tbody>
<tr><td>Compartimentos</td><td>Sin núcleo: la traducción empieza antes de acabar la transcripción (<strong>acopladas</strong>; polirribosomas sobre el ARNm naciente)</td><td>Transcripción en el núcleo, traducción en el citoplasma</td></tr>
<tr><td>ARN polimerasa</td><td>Una, con factor σ</td><td>Tres (I, II, III), con factores TFII</td></tr>
<tr><td>Promotor</td><td>−35 y −10</td><td>Caja TATA y otros elementos</td></tr>
<tr><td>Organización</td><td><strong>Operones</strong>: un ARNm <strong>policistrónico</strong> con varios genes</td><td>Un ARNm <strong>monocistrónico</strong> por gen</td></tr>
<tr><td>Procesamiento</td><td>Casi no hay</td><td>Caperuza, splicing, poli-A</td></tr>
</tbody></table></div>
<div class="key"><p>Un <strong>gen</strong> no es solo lo que se traduce. El ARNm maduro tiene una <strong>5′ UTR</strong> (región no traducida, antes del AUG), la <strong>secuencia codificante (CDS)</strong> y una <strong>3′ UTR</strong> (después del codón de parada), además de caperuza y cola.</p></div>` },
    ],
    map: { t: 'Transcripción', c: [
      { t: 'Dogma central', c: [{ t: 'ADN → ARN → proteína' }, { t: 'Transcripción inversa' }] },
      { t: 'Cadenas', c: [{ t: 'Molde 3′→5′' }, { t: 'Codificante = ARN con T' }] },
      { t: 'Etapas', c: [{ t: 'Promotor −35/−10, TATA' }, { t: 'Burbuja' }, { t: 'Rho / horquilla, AAUAAA' }] },
      { t: 'ARN pol eucariotas', c: [{ t: 'I: ARNr' }, { t: 'II: ARNm' }, { t: 'III: ARNt' }] },
      { t: 'Procesamiento', c: [{ t: 'Caperuza m⁷G' }, { t: 'Splicing' }, { t: 'Poli-A' }] },
    ] },
    cards: [
      { f: 'Dogma central', b: 'ADN → ADN (replicación) → ARN (transcripción) → proteína (traducción).' },
      { f: 'Excepciones al dogma', b: 'Transcripción inversa (retrovirus como el VIH) y replicación del ARN (virus de ARN).' },
      { f: 'Cadena molde', b: 'La que lee la ARN polimerasa (3′→5′); el ARN es complementario a ella.' },
      { f: 'Cadena codificante', b: 'Igual que el ARNm, con T en lugar de U.' },
      { f: 'Diferencias de la ARN polimerasa con la ADN polimerasa', b: 'Usa rNTP, no necesita cebador y corrige peor.' },
      { f: 'Promotor bacteriano', b: 'Secuencias −35 (TTGACA) y −10 (TATAAT), reconocidas por el factor σ.' },
      { f: 'Caja TATA', b: 'Elemento del promotor eucariota a ~−25/−30; lo reconoce el factor TFIID.' },
      { f: 'Terminación independiente de Rho', b: 'Horquilla rica en GC seguida de una serie de U en el ARN.' },
      { f: 'Terminación dependiente de Rho', b: 'La helicasa Rho alcanza a la polimerasa y separa el ARN.' },
      { f: 'ARN polimerasas eucariotas', b: 'I: ARNr (nucléolo). II: ARNm. III: ARNt y ARNr 5S.' },
      { f: 'Caperuza 5′', b: '7-metilguanosina unida 5′-5′: protege y permite que el ribosoma reconozca el ARNm.' },
      { f: 'Splicing', b: 'El espliceosoma quita los intrones (GU…AG, en lazo) y une los exones.' },
      { f: 'Cola poli-A', b: '~200 A añadidas tras cortar después de la señal AAUAAA: estabilidad y exportación.' },
      { f: 'Splicing alternativo', b: 'Distintas combinaciones de exones: un gen da varias proteínas.' },
      { f: 'ARNm policistrónico', b: 'ARNm de un operón bacteriano con varios genes seguidos.' },
      { f: 'Partes del ARNm maduro', b: 'Caperuza, 5′ UTR, secuencia codificante, 3′ UTR y cola poli-A.' },
    ],
    quiz: [
      { q: 'La ARN polimerasa lee la cadena molde en sentido…', o: ['5′→3′', '3′→5′', 'en los dos', 'depende del gen'], a: 1 },
      { q: 'Si la codificante es 5′-ATGC-3′, el ARNm es…', o: ['5′-UACG-3′', '5′-AUGC-3′', '5′-GCAU-3′', '3′-AUGC-5′'], a: 1 },
      { q: 'En bacterias, el promotor lo reconoce…', o: ['TFIID', 'el factor σ', 'Rho', 'la primasa'], a: 1 },
      { q: 'El ARNm eucariota lo fabrica la…', o: ['ARN pol I', 'ARN pol II', 'ARN pol III', 'primasa'], a: 1 },
      { q: 'Los ARNt los fabrica la…', o: ['ARN pol I', 'ARN pol II', 'ARN pol III', 'telomerasa'], a: 2 },
      { q: 'La caperuza 5′ es…', o: ['una cola de A', 'una 7-metilguanosina', 'un intrón', 'una horquilla'], a: 1 },
      { q: 'Los intrones suelen empezar por… y acabar en…', o: ['AG / GU', 'GU / AG', 'AUG / UAA', 'TATA / AAUAAA'], a: 1 },
      { q: 'Transcripción y traducción están acopladas en…', o: ['eucariotas', 'procariotas', 'ambos', 'ninguno'], a: 1 },
      { q: 'La señal de poliadenilación es…', o: ['TATAAT', 'AAUAAA', 'TTGACA', 'AUG'], a: 1 },
    ],
    order: [{ t: 'Del gen al ARNm maduro (eucariota)', i: ['Los TFII y la ARN pol II se unen a la caja TATA', 'Se abre la burbuja y empieza la síntesis en +1', 'Se añade la caperuza 5′', 'Elongación', 'Corte tras AAUAAA y cola poli-A', 'Splicing de intrones', 'Exportación al citoplasma'] }],
    match: [{ t: 'Elemento y función', p: [['Factor σ', 'Reconoce el promotor bacteriano'], ['TFIID', 'Se une a la caja TATA'], ['Rho', 'Terminación bacteriana'], ['Espliceosoma', 'Quita intrones'], ['AAUAAA', 'Señal de poli-A'], ['m⁷G', 'Caperuza 5′']] }],
    ex: [
      { id: 'x1', set: 'Problemas del Tema 9.2', n: '1', t: 'Molde y codificante', lvl: 1,
        q: R`De un gen se conocen sus dos cadenas:<br><code>cadena 1: 5′-ATG CCA TTT GCA-3′</code><br><code>cadena 2: 3′-TAC GGT AAA CGT-5′</code><br>El ARNm obtenido es <code>5′-AUG CCA UUU GCA-3′</code>. a) ¿Cuál es la cadena molde y cuál la codificante? b) En qué sentido lee la polimerasa. c) En una planta en sequía hay mucho más ARNm de este gen que en una regada. ¿Ha cambiado su ADN?`,
        hint: 'El ARNm es igual que la codificante (con U) y complementario a la molde.',
        s: ['a) El ARNm coincide con la cadena 1 cambiando T por U: la cadena 1 es la <strong>codificante</strong> y la 2 la <strong>molde</strong>.', 'b) La polimerasa lee la molde <strong>3′→5′</strong> (de izquierda a derecha en la cadena 2) y fabrica el ARN 5′→3′.', 'c) <strong>No</strong>: el ADN es el mismo. Lo que cambia es la <strong>regulación</strong> (cuánto se transcribe el gen): la sequía activa su transcripción.'],
        a: 'Cadena 1 codificante, cadena 2 molde; el ADN no cambia, cambia la expresión.' },
      { id: 'x2', set: 'Problemas del Tema 9.2', n: '2', t: 'Transcribir un molde', lvl: 1,
        q: R`La cadena molde de un fragmento es <code>ATTGCCAGATCATCCCAATAGAT</code>, y se lee de izquierda a derecha. a) ¿Dónde está su extremo 3′? b) Escribe el ARN indicando sus extremos. c) Escribe la cadena codificante.`,
        hint: 'La polimerasa lee el molde 3′→5′: si lo lee de izquierda a derecha, el 3′ está a la izquierda.',
        s: ['a) El molde se lee 3′→5′, así que el <strong>extremo 3′ está a la izquierda</strong>: 3′-ATTGCCAGATCATCCCAATAGAT-5′.', 'b) ARN complementario, con U: <strong>5′-UAACGGUCUAGUAGGGUUAUCUA-3′</strong>.', 'c) Codificante = ARN con T: <strong>5′-TAACGGTCTAGTAGGGTTATCTA-3′</strong>.'],
        a: '5′-UAACGGUCUAGUAGGGUUAUCUA-3′.' },
      { id: 'x3', set: 'Problemas del Tema 9.2', n: '3', t: 'Exones e intrones', lvl: 2,
        q: R`Un gen eucariota tiene <strong>4 exones</strong> de 150, 90, 120 y 240 nt y <strong>3 intrones</strong> de 800, 1500 y 400 nt. La 5′ UTR (dentro del exón 1) mide 60 nt y la 3′ UTR (dentro del exón 4) 90 nt. a) ¿Cuánto mide el transcrito primario? b) ¿Y el ARNm maduro sin la cola poli-A? c) ¿Cuántos aminoácidos tiene la proteína (el codón de parada está dentro de la secuencia codificante)?`,
        hint: 'Primario = exones + intrones. Maduro = solo exones. CDS = exones − UTR; aminoácidos = CDS/3 − 1 (parada).',
        s: ['a) 150 + 90 + 120 + 240 + 800 + 1500 + 400 = <strong>3300 nt</strong>.', 'b) Solo exones: 150 + 90 + 120 + 240 = <strong>600 nt</strong> (más la caperuza y unas 200 A).', 'c) CDS = 600 − 60 − 90 = 450 nt = 150 codones, uno de ellos de parada: <strong>149 aminoácidos</strong>.'],
        a: '3300 nt; 600 nt; 149 aminoácidos.' },
    ],
    prac: ['transcGen', 'vf9c'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 9.3 · TRADUCCIÓN Y REGULACIÓN                                    */
  /* ===================================================================== */
  T.push({
    id: 'traduccion', group: 'gen', title: 'Tema 9.3 · Traducción y regulación de la expresión génica', short: 'Tema 9.3 · Traducción',
    src: 'Diapositivas del Tema 9.3 «Traducción y regulación» (2026-27)',
    intro: R`Del ARNm a la proteína: el <strong>código genético</strong> y sus propiedades, los <strong>ribosomas</strong> y los <strong>ARNt</strong>, las etapas de la traducción, los <strong>antibióticos</strong> que la bloquean y los niveles a los que se regula la expresión de un gen.`,
    sheet: R`
# Proteínas
- **20 aminoácidos** unidos por **enlace peptídico** · se sintetizan de **N-terminal a C-terminal**
- Estructura **primaria** (secuencia) → **secundaria** (hélice α, lámina β) → **terciaria** (plegamiento 3D) → **cuaternaria** (varias cadenas)
# Código genético (Crick, 1961; Nirenberg descifró el primero, UUU = Phe)
- **Tripletes** (codones): 4³ = **64** · **61** con sentido + **3 de parada**
- **No solapado** · **sin comas** (se lee seguido desde el AUG) · **no ambiguo** (un codón = un aminoácido)
- **Degenerado**: varios codones por aminoácido (**solo Met y Trp tienen uno**) · la variación suele estar en la **3.ª base**
- **Casi universal** (excepciones en mitocondrias)
- **Inicio: AUG** (Met) · **parada: UAA, UAG, UGA**
? Paradas: «**U A**rgo, **U A**l **G**ato, **U G**olpe **A**l»: UAA, UAG, UGA
# Componentes
- **Ribosomas**: procariotas **70S** (**30S + 50S**) · eucariotas **80S** (**40S + 60S**) · sitios **A** (entra el aa-ARNt), **P** (cadena creciente), **E** (sale)
- **ARNt**: forma de trébol (L en 3D) · **anticodón** (antiparalelo al codón) · aminoácido en el **3′ (CCA)** · brazos D y TψC
- **Aminoacil-ARNt sintetasas**: una por aminoácido; unen cada aa a su ARNt (gastan ATP) → **el «diccionario» real**
# Etapas
1. **Iniciación**: subunidad pequeña + ARNm (secuencia de Shine-Dalgarno en bacterias; caperuza en eucariotas) → busca el **AUG** → **ARNt iniciador (Met)** en P → subunidad grande
2. **Elongación**: aa-ARNt entra en **A** → **enlace peptídico** (lo cataliza el **ARNr**: ribozima) → **translocación** 1 codón **5′→3′**
3. **Terminación**: codón de parada en A → **factor de liberación** → se suelta la proteína y se separa el ribosoma
- **Polirribosoma**: varios ribosomas sobre el mismo ARNm
# Leer un gen
- Codificante → ARNm (T→U) → buscar **AUG** → leer de 3 en 3 hasta la parada
- Anticodón = complementario y antiparalelo: codón 5′-AUG-3′ → anticodón **3′-UAC-5′** (= 5′-CAU-3′)
# Antibióticos (ribosoma 70S ≠ 80S)
| Subunidad | Antibióticos |
|---|---|
| **30S** | **Aminoglucósidos** (estreptomicina), **tetraciclinas** |
| **50S** | **Macrólidos** (eritromicina), **lincosamidas**, **cloranfenicol**, **oxazolidinonas** |
# Regulación (6 niveles)
1. **Cromatina**: metilación del ADN, modificación de histonas (epigenética)
2. **Transcripción**: factores de transcripción, operones (*lac*)
3. **Procesamiento**: splicing alternativo
4. **Estabilidad del ARNm**: miARN, longitud de la poli-A
5. **Traducción**: iniciación
6. **Postraduccional**: fosforilación, degradación (ubiquitina-proteasoma)
`,
    theory: [
      { t: 'Proteínas y código genético', h: R`
<p>Las proteínas son polímeros de <strong>20 aminoácidos</strong> unidos por <strong>enlaces peptídicos</strong> (entre el grupo carboxilo de uno y el amino del siguiente). Se sintetizan del extremo <strong>N-terminal</strong> al <strong>C-terminal</strong>. Su secuencia (estructura <strong>primaria</strong>) determina cómo se pliegan: hélices α y láminas β (<strong>secundaria</strong>), forma tridimensional (<strong>terciaria</strong>) y asociación de varias cadenas (<strong>cuaternaria</strong>).</p>
<h3>El código genético</h3>
<p>Con 4 bases y 20 aminoácidos, las «palabras» deben tener al menos 3 letras (4² = 16 se queda corto; 4³ = 64 sobra). Crick y Brenner (1961) demostraron que el código se lee en <strong>tripletes</strong> o <strong>codones</strong>; Nirenberg descifró el primero (UUU = fenilalanina).</p>
<ul>
<li><strong>Tripletes:</strong> 64 codones, 61 con sentido y 3 de parada.</li>
<li><strong>No solapado y sin comas:</strong> se lee de 3 en 3, seguido, desde el codón de inicio. Esto define la <strong>pauta de lectura</strong>.</li>
<li><strong>No ambiguo:</strong> cada codón significa un solo aminoácido.</li>
<li><strong>Degenerado</strong> (redundante): casi todos los aminoácidos tienen de 2 a 6 codones; solo <strong>Met (AUG)</strong> y <strong>Trp (UGG)</strong> tienen uno. Los sinónimos suelen diferir en la <strong>tercera base</strong>.</li>
<li><strong>Ordenado:</strong> codones parecidos dan aminoácidos de propiedades parecidas (amortigua las mutaciones).</li>
<li><strong>Casi universal:</strong> el mismo en bacterias, plantas y humanos (pequeñas excepciones en mitocondrias). Por eso la ingeniería genética funciona.</li>
<li><strong>Inicio:</strong> AUG (metionina). <strong>Parada:</strong> UAA, UAG, UGA.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>1.ª \ 2.ª</th><th>U</th><th>C</th><th>A</th><th>G</th></tr></thead><tbody>
<tr><th>U</th><td>UUU UUC Phe<br>UUA UUG Leu</td><td>UCx Ser</td><td>UAU UAC Tyr<br>UAA UAG <strong>STOP</strong></td><td>UGU UGC Cys<br>UGA <strong>STOP</strong> · UGG Trp</td></tr>
<tr><th>C</th><td>CUx Leu</td><td>CCx Pro</td><td>CAU CAC His<br>CAA CAG Gln</td><td>CGx Arg</td></tr>
<tr><th>A</th><td>AUU AUC AUA Ile<br><strong>AUG Met</strong></td><td>ACx Thr</td><td>AAU AAC Asn<br>AAA AAG Lys</td><td>AGU AGC Ser<br>AGA AGG Arg</td></tr>
<tr><th>G</th><td>GUx Val</td><td>GCx Ala</td><td>GAU GAC Asp<br>GAA GAG Glu</td><td>GGx Gly</td></tr>
</tbody></table></div>
<p class="note">x = cualquier base (los cuatro codones dan el mismo aminoácido).</p>` },
      { t: 'Ribosomas y ARNt', h: R`
<h3>Ribosomas</h3>
<p>Formados por ARNr y proteínas, con dos subunidades. El ARNr es el que cataliza el enlace peptídico: el ribosoma es una <strong>ribozima</strong> (Nobel de Química 2009: Yonath, Ramakrishnan y Steitz, por su estructura).</p>
<div class="tw"><table class="t"><thead><tr><th></th><th>Procariotas</th><th>Eucariotas</th></tr></thead><tbody>
<tr><td>Ribosoma</td><td><strong>70S</strong></td><td><strong>80S</strong></td></tr>
<tr><td>Subunidad pequeña</td><td>30S (ARNr 16S)</td><td>40S (ARNr 18S)</td></tr>
<tr><td>Subunidad grande</td><td>50S (ARNr 23S y 5S)</td><td>60S (ARNr 28S, 5,8S y 5S)</td></tr>
</tbody></table></div>
<p>Los valores S (Svedberg) no se suman: miden la velocidad de sedimentación, que depende de la forma.</p>
<p>Tiene tres sitios para el ARNt: <strong>A</strong> (aminoacil: entra el nuevo), <strong>P</strong> (peptidil: lleva la cadena creciente) y <strong>E</strong> (<em>exit</em>: sale el ARNt vacío).</p>
<h3>ARNt</h3>
<p>Moléculas de ~75–90 nt plegadas en forma de <strong>hoja de trébol</strong> (en L en 3D), con:</p>
<ul>
<li>El <strong>anticodón</strong>, tres bases que se aparean de forma complementaria y antiparalela con el codón del ARNm.</li>
<li>El extremo <strong>3′ (CCA)</strong>, donde se une el aminoácido.</li>
<li>Los brazos D (dihidrouridina) y TψC, con bases modificadas.</li>
</ul>
<p>Las <strong>aminoacil-ARNt sintetasas</strong> (una por aminoácido) unen cada aminoácido a sus ARNt, gastando ATP. Son el verdadero «traductor»: si una se equivoca, el ribosoma no lo nota.</p>
<div class="ej"><p>Codón 5′-AUG-3′ → anticodón <strong>3′-UAC-5′</strong>, que escrito 5′→3′ es 5′-CAU-3′.</p></div>` },
      { t: 'Etapas de la traducción', h: R`
<figure class="fig"><svg class="wide" viewBox="0 0 660 230" role="img" aria-label="Ribosoma sobre el ARNm con los sitios E, P y A: en el P está el ARNt con la cadena creciente de aminoácidos y en el A entra un nuevo aminoacil-ARNt; el ribosoma avanza un codón hacia el extremo 3′">${ARW}
<rect x="160" y="40" width="330" height="90" rx="40" class="flsurf2" stroke="currentColor"/>
<rect x="160" y="130" width="330" height="55" rx="25" class="flsurf" stroke="currentColor"/>
<line x1="40" y1="150" x2="620" y2="150" stroke="currentColor" stroke-width="3"/>
<g font-family="monospace" font-size="15" fill="currentColor" text-anchor="middle"><text x="215" y="170">GAA</text><text x="325" y="170">AUG</text><text x="435" y="170">UUC</text></g>
<g font-size="13" fill="currentColor" text-anchor="middle" font-weight="700"><text x="215" y="62">E</text><text x="325" y="62">P</text><text x="435" y="62">A</text></g>
<g class="fl2" fill-opacity=".5"><rect x="305" y="85" width="40" height="45" rx="6"/><rect x="415" y="85" width="40" height="45" rx="6"/></g>
<g class="fl3"><circle cx="325" cy="75" r="9"/><circle cx="305" cy="55" r="9"/><circle cx="285" cy="35" r="9"/><circle cx="435" cy="75" r="9"/></g>
<g font-size="12" fill="currentColor"><text x="40" y="140">5′</text><text x="610" y="140">3′</text><text x="40" y="215">ARNm</text><text x="510" y="80">aa-ARNt entra en A</text><text x="200" y="22">cadena (N-terminal)</text></g>
<line x1="500" y1="205" x2="600" y2="205" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/><text x="500" y="225" font-size="12" fill="currentColor">avanza 5′→3′</text>
</svg><figcaption>El ribosoma lee el ARNm 5′→3′; la proteína crece desde el N-terminal.</figcaption></figure>
<ol>
<li><strong>Iniciación:</strong> la subunidad pequeña se une al ARNm (en bacterias, a la secuencia de Shine-Dalgarno; en eucariotas, a la caperuza, y recorre el ARNm) y localiza el <strong>AUG</strong>. El <strong>ARNt iniciador</strong> (con metionina; formilmetionina en bacterias) se coloca en el sitio P. Se une la subunidad grande. Intervienen factores de iniciación y GTP.</li>
<li><strong>Elongación</strong> (ciclo que se repite): entra en el sitio A el aminoacil-ARNt cuyo anticodón encaja con el codón; el ARNr cataliza el <strong>enlace peptídico</strong>, que pasa la cadena al aminoácido del sitio A; el ribosoma se <strong>trasloca</strong> un codón hacia el 3′ (el ARNt vacío pasa a E y sale).</li>
<li><strong>Terminación:</strong> al llegar un codón de parada al sitio A no entra ningún ARNt, sino un <strong>factor de liberación</strong>: se hidroliza el enlace entre la cadena y el último ARNt, se libera la proteína y se separan las subunidades.</li>
</ol>
<p>Varios ribosomas pueden traducir a la vez el mismo ARNm: <strong>polirribosoma</strong>.</p>
<h3>Antibióticos que bloquean la traducción</h3>
<p>Como el ribosoma bacteriano (70S) es distinto del eucariota (80S), hay antibióticos que paran la traducción de la bacteria sin afectar a la del paciente (aunque algunos afectan a los ribosomas mitocondriales, que son de tipo bacteriano).</p>
<div class="tw"><table class="t"><thead><tr><th>Diana</th><th>Antibióticos</th><th>Efecto</th></tr></thead><tbody>
<tr><td>Subunidad <strong>30S</strong></td><td><strong>Aminoglucósidos</strong> (estreptomicina, gentamicina)</td><td>Errores de lectura; bactericidas</td></tr>
<tr><td></td><td><strong>Tetraciclinas</strong></td><td>Impiden la entrada del aa-ARNt en el sitio A</td></tr>
<tr><td>Subunidad <strong>50S</strong></td><td><strong>Macrólidos</strong> (eritromicina, azitromicina), <strong>lincosamidas</strong> (clindamicina)</td><td>Bloquean el túnel de salida y la translocación</td></tr>
<tr><td></td><td><strong>Cloranfenicol</strong></td><td>Inhibe la formación del enlace peptídico</td></tr>
<tr><td></td><td><strong>Oxazolidinonas</strong> (linezolid)</td><td>Impiden la iniciación</td></tr>
</tbody></table></div>` },
      { t: 'Regulación de la expresión génica', h: R`
<p>Todas las células de un organismo tienen el mismo ADN, pero una neurona y un hepatocito expresan genes distintos; y una misma célula cambia lo que expresa según las señales (sequía, hormonas, nutrientes). La expresión se regula en <strong>seis niveles</strong>:</p>
<div class="tw"><table class="t"><thead><tr><th>Nivel</th><th>Mecanismos</th></tr></thead><tbody>
<tr><td>1. <strong>Cromatina</strong></td><td>Metilación del ADN (silencia); acetilación de histonas (abre la cromatina). Cambios <strong>epigenéticos</strong>: heredables sin cambiar la secuencia</td></tr>
<tr><td>2. <strong>Transcripción</strong></td><td>El más importante: factores de transcripción activadores y represores, potenciadores; en bacterias, <strong>operones</strong> como el <em>lac</em></td></tr>
<tr><td>3. <strong>Procesamiento</strong></td><td>Splicing alternativo</td></tr>
<tr><td>4. <strong>Estabilidad del ARNm</strong></td><td>miARN y siARN que lo degradan o bloquean; longitud de la cola poli-A</td></tr>
<tr><td>5. <strong>Traducción</strong></td><td>Control de la iniciación (p. ej., factores de iniciación fosforilados)</td></tr>
<tr><td>6. <strong>Postraduccional</strong></td><td>Fosforilación y otras modificaciones; degradación por ubiquitina y proteasoma</td></tr>
</tbody></table></div>
<div class="key"><p>El <strong>operón <em>lac</em></strong> de <em>E. coli</em> es el ejemplo clásico: sin lactosa, un <strong>represor</strong> se une al operador e impide la transcripción; con lactosa, esta se une al represor, lo suelta y se transcriben los genes para usarla. La célula solo fabrica las enzimas cuando las necesita.</p></div>` },
    ],
    map: { t: 'Traducción', c: [
      { t: 'Código', c: [{ t: 'Tripletes, 64' }, { t: 'Degenerado, no ambiguo' }, { t: 'AUG; UAA UAG UGA' }] },
      { t: 'Componentes', c: [{ t: 'Ribosoma 70S/80S, sitios A P E' }, { t: 'ARNt, anticodón' }, { t: 'Sintetasas' }] },
      { t: 'Etapas', c: [{ t: 'Iniciación' }, { t: 'Elongación' }, { t: 'Terminación' }] },
      { t: 'Antibióticos', c: [{ t: '30S' }, { t: '50S' }] },
      { t: 'Regulación', c: [{ t: '6 niveles' }, { t: 'Operón lac' }] },
    ] },
    cards: [
      { f: 'Sentido de síntesis de una proteína', b: 'Del extremo N-terminal al C-terminal; el ribosoma lee el ARNm 5′→3′.' },
      { f: 'Codón', b: 'Triplete de bases del ARNm que codifica un aminoácido o una parada.' },
      { f: 'Codón de inicio', b: 'AUG (metionina).' },
      { f: 'Codones de parada', b: 'UAA, UAG, UGA.' },
      { f: 'Código degenerado', b: 'Varios codones para un mismo aminoácido; solo Met y Trp tienen uno.' },
      { f: 'Código no ambiguo', b: 'Cada codón corresponde a un único aminoácido.' },
      { f: 'Pauta de lectura', b: 'La forma de agrupar las bases de 3 en 3, fijada por el codón de inicio.' },
      { f: 'Ribosomas pro- y eucariotas', b: '70S (30S + 50S) frente a 80S (40S + 60S).' },
      { f: 'Sitios del ribosoma', b: 'A (entra el aminoacil-ARNt), P (cadena creciente), E (sale el ARNt).' },
      { f: '¿Qué cataliza el enlace peptídico?', b: 'El ARNr de la subunidad grande: el ribosoma es una ribozima.' },
      { f: 'Aminoacil-ARNt sintetasa', b: 'Enzima que une cada aminoácido a su ARNt (con ATP).' },
      { f: 'Anticodón de 5′-AUG-3′', b: '3′-UAC-5′ (5′-CAU-3′).' },
      { f: 'Factor de liberación', b: 'Proteína que reconoce el codón de parada en el sitio A y libera la proteína.' },
      { f: 'Polirribosoma', b: 'Varios ribosomas traduciendo a la vez el mismo ARNm.' },
      { f: 'Antibióticos de la subunidad 30S', b: 'Aminoglucósidos y tetraciclinas.' },
      { f: 'Antibióticos de la subunidad 50S', b: 'Macrólidos, lincosamidas, cloranfenicol y oxazolidinonas.' },
      { f: 'Seis niveles de regulación', b: 'Cromatina, transcripción, procesamiento, estabilidad del ARNm, traducción y postraduccional.' },
      { f: 'Operón lac', b: 'Sin lactosa, el represor bloquea el operador; con lactosa, se suelta y se transcriben los genes.' },
    ],
    quiz: [
      { q: '¿Cuántos codones hay en total?', o: ['20', '61', '64', '3'], a: 2 },
      { q: '¿Qué aminoácidos tienen un solo codón?', o: ['Met y Trp', 'Leu y Ser', 'Gly y Ala', 'Cys y Tyr'], a: 0 },
      { q: 'Un codón de parada es…', o: ['AUG', 'UGG', 'UGA', 'GAU'], a: 2 },
      { q: 'El ribosoma eucariota es…', o: ['70S (30S + 50S)', '80S (40S + 60S)', '80S (30S + 50S)', '70S (40S + 60S)'], a: 1 },
      { q: 'El aminoacil-ARNt entrante ocupa el sitio…', o: ['A', 'P', 'E', 'ninguno'], a: 0 },
      { q: 'El anticodón de 5′-GCA-3′ es…', o: ['3′-CGU-5′', '5′-CGU-3′', '3′-GCA-5′', '3′-CGT-5′'], a: 0 },
      { q: 'Las tetraciclinas actúan sobre…', o: ['la subunidad 50S', 'la subunidad 30S', 'la pared celular', 'el ADN'], a: 1 },
      { q: 'El cloranfenicol inhibe…', o: ['la entrada del ARNt', 'la formación del enlace peptídico', 'la transcripción', 'la replicación'], a: 1 },
      { q: 'La metilación del ADN regula la expresión a nivel de…', o: ['traducción', 'cromatina', 'procesamiento', 'proteína'], a: 1 },
      { q: 'La secuencia 5′-AUG UUU UAA-3′ da…', o: ['Met-Phe', 'Met-Phe-Stop-Leu', 'Phe-Met', 'Met-Leu'], a: 0 },
    ],
    order: [{ t: 'Un ciclo de elongación', i: ['Entra el aminoacil-ARNt en el sitio A', 'Se forma el enlace peptídico', 'El ribosoma se trasloca un codón', 'El ARNt vacío sale por el sitio E'] },
      { t: 'Niveles de regulación', i: ['Cromatina', 'Transcripción', 'Procesamiento', 'Estabilidad del ARNm', 'Traducción', 'Postraduccional'] }],
    match: [{ t: 'Antibiótico y diana', p: [['Estreptomicina', '30S: errores de lectura'], ['Tetraciclina', '30S: sitio A'], ['Eritromicina', '50S: túnel de salida'], ['Cloranfenicol', '50S: enlace peptídico'], ['Linezolid', '50S: iniciación']] }],
    ex: [
      { id: 't1', set: 'Problemas del Tema 9.3', n: '1', t: 'Del gen a la proteína', lvl: 1,
        q: R`La cadena codificante de un gen es <code>5′-ATG ATA CTA AGG CCC-3′</code>. a) Escribe la cadena molde. b) Escribe el ARNm. c) ¿Qué péptido codifica? d) Escribe el anticodón del ARNt que lleva el segundo aminoácido.`,
        hint: 'ARNm = codificante con U. Usa la tabla del código. Anticodón: complementario y antiparalelo al codón.',
        s: ['a) Molde: <strong>3′-TAC TAT GAT TCC GGG-5′</strong>.', 'b) ARNm: <strong>5′-AUG AUA CUA AGG CCC-3′</strong>.', 'c) AUG Met · AUA Ile · CUA Leu · AGG Arg · CCC Pro → <strong>Met-Ile-Leu-Arg-Pro</strong>.', 'd) Codón 5′-AUA-3′ → anticodón <strong>3′-UAU-5′</strong> (5′-UAU-3′).'],
        a: 'Met-Ile-Leu-Arg-Pro.' },
      { id: 't2', set: 'Problemas del Tema 9.3', n: '2', t: 'Buscar el AUG', lvl: 2,
        q: R`Una cadena codificante tiene la secuencia <code>5′…CCGATGAGGCTGCTGAACGTTGATCCAGTACGATTTTAA…3′</code>. a) Escribe el ARNm. b) Localiza el codón de inicio y traduce hasta la parada. c) ¿Cuántos aminoácidos tiene el péptido?`,
        hint: 'Busca la primera AUG y lee de 3 en 3 desde ella.',
        s: ['a) 5′-CCGAUGAGGCUGCUGAACGUUGAUCCAGUACGAUUUUAA-3′.', 'b) El primer AUG está en la posición 4: AUG AGG CUG CUG AAC GUU GAU CCA GUA CGA UUU UAA.', 'Met · Arg · Leu · Leu · Asn · Val · Asp · Pro · Val · Arg · Phe · <strong>STOP</strong>.', 'c) <strong>11 aminoácidos</strong>: Met-Arg-Leu-Leu-Asn-Val-Asp-Pro-Val-Arg-Phe.'],
        a: 'Met-Arg-Leu-Leu-Asn-Val-Asp-Pro-Val-Arg-Phe (11 aa).' },
      { id: 't3', set: 'Problemas del Tema 9.3', n: '3', t: 'Anticodones', lvl: 1,
        q: R`Escribe un posible anticodón (en sentido 3′→5′) para los ARNt de <strong>Ser</strong>, <strong>Phe</strong> y <strong>Met</strong>. ¿Por qué Ser puede tener varios ARNt distintos y Met no?`,
        hint: 'Busca un codón de cada uno en la tabla y escribe su complementario debajo.',
        s: ['Ser (p. ej., UCU) → <strong>3′-AGA-5′</strong>.', 'Phe (UUU) → <strong>3′-AAA-5′</strong> (o UUC → 3′-AAG-5′).', 'Met (AUG) → <strong>3′-UAC-5′</strong>.', 'Ser tiene <strong>6 codones</strong> (el código es degenerado) y puede tener varios ARNt; Met tiene un solo codón.'],
        a: 'Ser 3′-AGA-5′; Phe 3′-AAA-5′; Met 3′-UAC-5′.' },
      { id: 't4', set: 'Problemas del Tema 9.3', n: '4', t: 'Antibióticos y ribosomas', lvl: 2,
        q: R`Un paciente toma <strong>tetraciclina</strong> para una infección bacteriana. a) ¿Sobre qué actúa y por qué no daña sus propios ribosomas citoplasmáticos? b) ¿Por qué algunos de estos antibióticos tienen efectos secundarios en tejidos con mucha actividad mitocondrial?`,
        hint: 'Piensa en 70S frente a 80S y en el origen endosimbiótico de la mitocondria.',
        s: ['a) Actúa sobre la <strong>subunidad 30S</strong> del ribosoma bacteriano (70S) e impide la entrada del aminoacil-ARNt en el sitio A. El ribosoma citoplasmático humano es <strong>80S</strong> (40S + 60S), distinto.', 'b) Las mitocondrias tienen <strong>ribosomas de tipo bacteriano</strong> (proceden de una bacteria endosimbionte): algunos antibióticos también los inhiben.'],
        a: 'Subunidad 30S bacteriana; las mitocondrias tienen ribosomas de tipo 70S.' },
    ],
    prac: ['tradGen', 'codonGen', 'vf9d'],
    links: [],
  });
  /* ===================================================================== */
  /*  TEMA 10 · MUTACIONES                                                  */
  /* ===================================================================== */
  T.push({
    id: 'mutaciones', group: 'gen', title: 'Tema 10 · Mutaciones', short: 'Tema 10 · Mutaciones',
    src: 'Diapositivas del Tema 10 «Mutaciones» (2026-27)',
    intro: R`Los cambios heredables en el ADN: cómo se clasifican (somáticas y germinales; cromosómicas y génicas), qué efecto tienen en la proteína las <strong>mutaciones puntuales</strong> y los <strong>indels</strong>, sus causas espontáneas e inducidas (<strong>UV, radiaciones, agentes químicos, transposones</strong>), la <strong>reparación</strong> y su efecto en el fenotipo.`,
    sheet: R`
# Mutación
- Cambio **heredable** en la secuencia del ADN · fuente última de **variabilidad** (sin ella no hay evolución)
- **Somática**: en células del cuerpo → no pasa a la descendencia (cáncer) · **germinal**: en gametos → se hereda
# Clasificación
- **Cromosómicas**: **estructurales** (deleción, duplicación, inversión, translocación) o **numéricas** (aneuploidías, poliploidías)
- **Génicas**: **puntuales** (sustitución de una base), **indels** (inserciones y deleciones), **expansiones** de repeticiones
- Sustitución: **transición** (purina↔purina o pirimidina↔pirimidina) · **transversión** (purina↔pirimidina)
# Efecto en la proteína
| Tipo | Qué pasa | Ej. |
|---|---|---|
| **Sinónima** (silenciosa) | Mismo aminoácido | GGU → GGC (Gly → Gly) |
| **No sinónima** (de sentido erróneo) | Otro aminoácido | AUA → UUA (Ile → Leu) |
| **Sin sentido** | Aparece un **STOP** → proteína corta | UAC → UAA (Tyr → STOP) |
| **Pérdida de parada** | El STOP pasa a aminoácido → proteína larga | UGA → UGU (STOP → Cys) |
| **Indel ±1 o ±2** | **Cambio de pauta** (frameshift): todo cambia desde ahí | — |
| **Indel ±3** | Se gana o pierde **un aminoácido**, sin cambio de pauta | — |
- **Expansiones**: **Huntington**: CAG repetido · normal **< 36**, enfermedad **≥ 37** (más grave cuanto más largo)
# Causas espontáneas
- **Errores de replicación**: tautomería (bases en forma rara que aparean mal), deslizamiento en repeticiones
- **Desaminación**: **C → U** (se aparea con A)
- **Depurinación**: pérdida de A o G · **> 10 000 al día** por célula de mamífero
- **Daño oxidativo** (ROS): **8-oxoguanina** (aparea con A)
- **Transposones**: «genes saltarines» (**McClintock**, maíz, años 40; Nobel 1983)
# Causas inducidas (mutágenos)
- **UV**: **dímeros de timina** (T-T vecinas unidas) → deforman la hélice
- **Ionizantes** (rayos X, γ, **radón**): **roturas de doble cadena**
- **Químicos**: **alquilantes** (gas mostaza: Ypres 1917; alquilan la G → mal apareamiento; cancerígenos) · **intercalantes** (se meten entre bases → indels) · análogos de bases
# Reparación
- Menos de **1 de cada 1000 lesiones** acaba en mutación
- Error de la polimerasa 1/10⁴–10⁵ → corrección → **> 100 proteínas de reparación** (escisión de nucleótidos **NER** para dímeros; reparación de apareamientos erróneos; respuesta **SOS**) → **1/10⁹**
# Efecto en el fenotipo
- **Perjudiciales** (o letales) · **neutras** (la mayoría) · **condicionales** (dependen del ambiente: temperatura) · **beneficiosas** (resistencia a herbicidas, a antibióticos)
`,
    theory: [
      { t: 'Qué es una mutación y cómo se clasifica', h: R`
<p>Una <strong>mutación</strong> es un cambio heredable en la secuencia del ADN. Es la <strong>fuente última de variabilidad genética</strong>: la recombinación reorganiza alelos que ya existen, pero solo la mutación crea alelos nuevos. La mayoría son neutras o perjudiciales, pero sin ellas no habría evolución.</p>
<ul>
<li><strong>Somáticas:</strong> en células del cuerpo. Afectan solo al individuo (y a las células que derivan de la mutada: un tumor). No se heredan.</li>
<li><strong>Germinales:</strong> en las células que forman los gametos. Pasan a la descendencia.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Escala</th><th>Tipos</th></tr></thead><tbody>
<tr><td><strong>Cromosómicas</strong></td><td><strong>Estructurales</strong>: deleción, duplicación, inversión, translocación de fragmentos.<br><strong>Numéricas</strong>: aneuploidías (trisomía 21) y poliploidías (Tema 8)</td></tr>
<tr><td><strong>Génicas</strong></td><td><strong>Puntuales</strong>: sustitución de una base (transición o transversión).<br><strong>Indels</strong>: inserción o deleción de uno o más nucleótidos.<br><strong>Expansiones</strong> de repeticiones de tripletes</td></tr>
</tbody></table></div>
<p><strong>Transición:</strong> una purina por otra (A↔G) o una pirimidina por otra (C↔T). <strong>Transversión:</strong> purina por pirimidina o al revés.</p>` },
      { t: 'Efecto de las mutaciones génicas en la proteína', h: R`
<div class="tw"><table class="t"><thead><tr><th>Mutación</th><th>Efecto</th><th>Ejemplo (ARNm)</th></tr></thead><tbody>
<tr><td><strong>Sinónima</strong> (silenciosa)</td><td>Cambia el codón pero no el aminoácido (código degenerado: suele ser la 3.ª base)</td><td>GGU → GGC: Gly → Gly</td></tr>
<tr><td><strong>No sinónima</strong> (de sentido erróneo, <em>missense</em>)</td><td>Cambia un aminoácido. Su efecto depende de cuál y dónde (anemia falciforme: Glu → Val)</td><td>AUA → UUA: Ile → Leu</td></tr>
<tr><td><strong>Sin sentido</strong> (<em>nonsense</em>)</td><td>Un codón pasa a ser de <strong>parada</strong>: proteína truncada, casi siempre no funcional</td><td>UAU → UAA: Tyr → STOP</td></tr>
<tr><td><strong>Pérdida de parada</strong></td><td>El codón de parada pasa a codificar un aminoácido: la proteína se alarga hasta el siguiente STOP</td><td>UGA → UGU: STOP → Cys</td></tr>
<tr><td><strong>Indel de 1 o 2 nt</strong></td><td><strong>Cambio de pauta de lectura</strong>: todos los codones siguientes cambian y suele aparecer pronto un STOP</td><td>—</td></tr>
<tr><td><strong>Indel de 3 nt</strong> (o múltiplo)</td><td>Se gana o se pierde <strong>un aminoácido</strong>; el resto queda igual (fibrosis quística: ΔF508)</td><td>—</td></tr>
</tbody></table></div>
<div class="key"><p>Ante un problema: 1) escribe el ARNm normal y su proteína; 2) aplica el cambio en el ADN (¡cuidado con si te dan la molde o la codificante!); 3) vuelve a escribir el ARNm y tradúcelo desde el AUG; 4) compara.</p></div>
<h3>Expansiones de tripletes</h3>
<p>Algunas enfermedades se deben a que una repetición de tres bases se alarga de generación en generación. En la <strong>enfermedad de Huntington</strong>, el gen <em>HTT</em> tiene repeticiones <strong>CAG</strong> (glutamina): con menos de 36 la persona está sana; con <strong>37 o más</strong> desarrolla la enfermedad, y cuantas más repeticiones, antes aparece.</p>` },
      { t: 'Causas de las mutaciones', h: R`
<h3>Espontáneas</h3>
<ul>
<li><strong>Errores de replicación:</strong> las bases pueden adoptar raramente una forma <strong>tautomérica</strong> que aparea mal (p. ej., T con G); en zonas repetitivas, la polimerasa puede <strong>deslizarse</strong> y añadir o saltar repeticiones.</li>
<li><strong>Desaminación:</strong> la <strong>C pierde su grupo amino y se convierte en U</strong>, que aparea con A. Si no se repara, el par G-C acaba siendo A-T.</li>
<li><strong>Depurinación:</strong> se rompe el enlace entre una purina y el azúcar y queda un hueco sin base. Ocurre <strong>más de 10 000 veces al día</strong> en cada célula de mamífero.</li>
<li><strong>Daño oxidativo:</strong> las especies reactivas de oxígeno (ROS) del metabolismo modifican bases, como la <strong>8-oxoguanina</strong>, que aparea con A.</li>
<li><strong>Transposones:</strong> secuencias que «saltan» de un lugar a otro del genoma e interrumpen genes. Los descubrió <strong>Barbara McClintock</strong> en los colores del maíz en los años 40 (Nobel en 1983).</li>
</ul>
<h3>Inducidas por mutágenos</h3>
<div class="tw"><table class="t"><thead><tr><th>Mutágeno</th><th>Daño</th></tr></thead><tbody>
<tr><td><strong>Luz ultravioleta</strong></td><td><strong>Dímeros de timina</strong>: dos T vecinas quedan unidas covalentemente y deforman la hélice</td></tr>
<tr><td><strong>Radiaciones ionizantes</strong> (rayos X, γ, <strong>radón</strong>)</td><td><strong>Roturas de doble cadena</strong>, las lesiones más peligrosas</td></tr>
<tr><td><strong>Agentes alquilantes</strong> (gas mostaza)</td><td>Añaden grupos alquilo a la G, que entonces aparea mal; muy <strong>cancerígenos</strong>. El gas mostaza se sintetizó en 1822 y se usó como arma en Ypres (1917); derivados suyos se usan en quimioterapia</td></tr>
<tr><td><strong>Intercalantes</strong> (bromuro de etidio, acridinas)</td><td>Se meten entre bases apiladas y causan <strong>inserciones o deleciones</strong></td></tr>
<tr><td><strong>Análogos de bases</strong></td><td>Se incorporan en lugar de una base normal y aparean mal</td></tr>
</tbody></table></div>` },
      { t: 'Reparación y efecto en el fenotipo', h: R`
<p>El ADN sufre miles de lesiones al día, pero <strong>menos de 1 de cada 1000</strong> llega a convertirse en una mutación. Funciona como un <strong>embudo</strong>:</p>
<figure class="fig"><svg viewBox="0 0 520 220" role="img" aria-label="Embudo de la fidelidad: la polimerasa sola comete 1 error cada 10 000 a 100 000 bases, la corrección de pruebas lo reduce y más de cien proteínas de reparación lo dejan en 1 cada mil millones">
<path d="M20 20 L500 20 L385 205 L135 205 Z" class="flsurf2" stroke="currentColor"/>
<g font-size="12" fill="currentColor" text-anchor="middle"><text x="260" y="45">polimerasa: 1 error / 10⁴–10⁵ pb</text><text x="260" y="95">corrección de pruebas</text><text x="260" y="140">> 100 proteínas de reparación</text><text x="260" y="160">(NER, apareamientos erróneos, SOS)</text><text x="260" y="192" font-weight="700">1 / 10⁹</text></g>
</svg><figcaption>Cada filtro reduce los errores que quedan.</figcaption></figure>
<ul>
<li><strong>Reparación por escisión de nucleótidos (NER):</strong> corta un trozo de la cadena con la lesión (p. ej., un dímero de timina) y lo resintetiza usando la otra cadena de molde.</li>
<li><strong>Reparación de apareamientos erróneos:</strong> detecta bases mal emparejadas tras la replicación y corrige la cadena nueva.</li>
<li><strong>Respuesta SOS</strong> (bacterias): ante daño masivo, polimerasas que copian a través de la lesión aunque cometan errores: prefieren mutar a morir.</li>
</ul>
<h3>Efecto fenotípico</h3>
<ul>
<li><strong>Perjudiciales</strong> o incluso <strong>letales</strong>.</li>
<li><strong>Neutras:</strong> la mayoría (sinónimas, en ADN no codificante o sin efecto en la función).</li>
<li><strong>Condicionales:</strong> su efecto depende del ambiente (p. ej., una proteína que solo se desnaturaliza a alta temperatura: el color de los gatos siameses).</li>
<li><strong>Beneficiosas:</strong> dan ventaja en un ambiente concreto: <strong>resistencia a herbicidas</strong> en malas hierbas, a antibióticos en bacterias.</li>
</ul>` },
    ],
    map: { t: 'Mutaciones', c: [
      { t: 'Clasificación', c: [{ t: 'Somática / germinal' }, { t: 'Cromosómica / génica' }] },
      { t: 'Efecto', c: [{ t: 'Sinónima, no sinónima' }, { t: 'Sin sentido, pérdida de parada' }, { t: 'Cambio de pauta' }] },
      { t: 'Causas', c: [{ t: 'Espontáneas: desaminación, depurinación, ROS' }, { t: 'Inducidas: UV, ionizantes, químicos' }, { t: 'Transposones' }] },
      { t: 'Reparación', c: [{ t: 'NER, SOS' }, { t: '1/10⁹' }] },
    ] },
    cards: [
      { f: 'Mutación', b: 'Cambio heredable en la secuencia del ADN; fuente última de variabilidad.' },
      { f: 'Somática frente a germinal', b: 'Somática: en el cuerpo, no se hereda. Germinal: en los gametos, se hereda.' },
      { f: 'Transición y transversión', b: 'Transición: purina↔purina o pirimidina↔pirimidina. Transversión: purina↔pirimidina.' },
      { f: 'Mutación sinónima', b: 'Cambia el codón pero no el aminoácido (GGU → GGC, Gly).' },
      { f: 'Mutación no sinónima', b: 'Cambia un aminoácido por otro (AUA → UUA, Ile → Leu).' },
      { f: 'Mutación sin sentido', b: 'Un codón pasa a ser de parada: proteína truncada.' },
      { f: 'Cambio de pauta de lectura', b: 'Inserción o deleción de 1 o 2 nt: cambian todos los codones siguientes.' },
      { f: 'Indel de 3 nucleótidos', b: 'Se gana o se pierde un aminoácido sin cambiar la pauta.' },
      { f: 'Huntington', b: 'Expansión de CAG: sano por debajo de 36, enfermedad con 37 o más.' },
      { f: 'Desaminación de la citosina', b: 'C → U, que aparea con A: un par G-C pasa a A-T.' },
      { f: 'Depurinación', b: 'Pérdida de una purina; más de 10 000 al día por célula de mamífero.' },
      { f: '8-oxoguanina', b: 'Guanina oxidada por ROS; aparea con A.' },
      { f: 'Daño de la luz UV', b: 'Dímeros de timina.' },
      { f: 'Daño de las radiaciones ionizantes', b: 'Roturas de doble cadena (rayos X, γ, radón).' },
      { f: 'Agentes alquilantes', b: 'Alquilan la guanina, que aparea mal; cancerígenos (gas mostaza).' },
      { f: 'Agentes intercalantes', b: 'Se meten entre las bases y causan indels.' },
      { f: 'Barbara McClintock', b: 'Descubrió los transposones en el maíz (años 40; Nobel 1983).' },
      { f: 'Embudo de la fidelidad', b: 'Polimerasa 1/10⁴–10⁵ → corrección → reparación → 1/10⁹.' },
      { f: 'Mutación condicional', b: 'Su efecto depende del ambiente, como la temperatura.' },
    ],
    quiz: [
      { q: 'Una mutación en una célula de la piel…', o: ['se hereda', 'no se hereda', 'siempre es letal', 'es germinal'], a: 1 },
      { q: 'UAU → UAA es una mutación…', o: ['sinónima', 'no sinónima', 'sin sentido', 'de cambio de pauta'], a: 2 },
      { q: 'La deleción de 1 nucleótido en la secuencia codificante causa…', o: ['pérdida de un aminoácido', 'cambio de pauta', 'una mutación sinónima', 'nada'], a: 1 },
      { q: 'La deleción de 3 nucleótidos causa…', o: ['cambio de pauta', 'pérdida de un aminoácido', 'una parada', 'una duplicación'], a: 1 },
      { q: 'A → G es una…', o: ['transición', 'transversión', 'deleción', 'inversión'], a: 0 },
      { q: 'La luz UV produce sobre todo…', o: ['roturas de doble cadena', 'dímeros de timina', 'desaminaciones', 'depurinaciones'], a: 1 },
      { q: 'El radón es…', o: ['un alquilante', 'radiación ionizante', 'un intercalante', 'un análogo de bases'], a: 1 },
      { q: 'La C desaminada se convierte en…', o: ['T', 'U', 'A', 'G'], a: 1 },
      { q: 'La resistencia a un herbicida es una mutación…', o: ['neutra', 'beneficiosa en ese ambiente', 'letal', 'somática siempre'], a: 1 },
    ],
    match: [{ t: 'Mutágeno y lesión', p: [['UV', 'Dímeros de timina'], ['Rayos X', 'Roturas de doble cadena'], ['Gas mostaza', 'Alquila la guanina'], ['Bromuro de etidio', 'Intercalación: indels'], ['ROS', '8-oxoguanina']] },
      { t: 'Mutación y efecto', p: [['Sinónima', 'Mismo aminoácido'], ['No sinónima', 'Otro aminoácido'], ['Sin sentido', 'Aparece un STOP'], ['Indel de 1 nt', 'Cambio de pauta'], ['Indel de 3 nt', 'Un aminoácido más o menos']] }],
    ex: [
      { id: 'm1', set: 'Problema R7 (mutaciones)', n: '0', t: 'La secuencia normal', lvl: 1,
        q: R`Esta es la <strong>cadena molde</strong> de un gen:<br><code>3′-TAC TGG CCG TTA GTT GAT ATA ACT-5′</code><br>Escribe el ARNm y la proteína. (Numera los nucleótidos del molde del 1 al 24 de izquierda a derecha: los usarás en los siguientes apartados.)`,
        hint: 'ARNm complementario, 5′→3′, con U.',
        s: ['ARNm: <strong>5′-AUG ACC GGC AAU CAA CUA UAU UGA-3′</strong>.', 'Proteína: <strong>Met-Thr-Gly-Asn-Gln-Leu-Tyr</strong> (UGA = STOP).'],
        a: 'Met-Thr-Gly-Asn-Gln-Leu-Tyr.' },
      { id: 'm2', set: 'Problema R7 (mutaciones)', n: '1', t: 'Mutación 1: T → C en el nucleótido 11', lvl: 1,
        q: R`En el molde <code>3′-TAC TGG CCG TTA GTT GAT ATA ACT-5′</code>, el nucleótido 11 (T) cambia a C. ¿Qué ocurre en la proteína y qué tipo de mutación es?`,
        hint: 'El nt 11 está en el 4.º codón del molde (TTA).',
        s: ['Codón 4 del molde: TTA → <strong>TCA</strong>.', 'ARNm: AAU → <strong>AGU</strong>.', 'Asn → <strong>Ser</strong>: Met-Thr-Gly-<strong>Ser</strong>-Gln-Leu-Tyr. Mutación <strong>no sinónima</strong> (de sentido erróneo); es una transición.'],
        a: 'Asn → Ser: no sinónima.' },
      { id: 'm3', set: 'Problema R7 (mutaciones)', n: '2', t: 'Mutación 2: G → A en el nucleótido 13', lvl: 1,
        q: R`En el mismo molde, el nucleótido 13 (G) cambia a A. ¿Qué ocurre?`,
        hint: 'El nt 13 es la primera base del 5.º codón (GTT).',
        s: ['Codón 5 del molde: GTT → <strong>ATT</strong>.', 'ARNm: CAA → <strong>UAA</strong> = STOP.', 'Proteína: <strong>Met-Thr-Gly-Asn</strong> (truncada). Mutación <strong>sin sentido</strong>.'],
        a: 'Aparece un STOP: Met-Thr-Gly-Asn (sin sentido).' },
      { id: 'm4', set: 'Problema R7 (mutaciones)', n: '3', t: 'Mutación 3: deleción del nucleótido 7', lvl: 2,
        q: R`En el mismo molde se pierde el nucleótido 7 (C). ¿Qué ocurre?`,
        hint: 'Quita la base y vuelve a agrupar de 3 en 3 desde el principio.',
        s: ['Molde: TAC TGG CGT TAG TTG ATA TAA CT…', 'ARNm: AUG ACC GCA AUC AAC UAU AUU GA…', 'Proteína: Met-Thr-<strong>Ala-Ile-Asn-Tyr-Ile</strong>… Todo cambia desde el codón 3: <strong>cambio de pauta de lectura</strong>, y el STOP original desaparece de la pauta.'],
        a: 'Met-Thr-Ala-Ile-Asn-Tyr-Ile…: cambio de pauta.' },
      { id: 'm5', set: 'Problema R7 (mutaciones)', n: '4', t: 'Mutación 4: T → A en el nucleótido 15', lvl: 2,
        q: R`En el mismo molde, el nucleótido 15 (T) cambia a A. ¿Qué ocurre?`,
        hint: 'El nt 15 es la tercera base del 5.º codón (GTT).',
        s: ['Codón 5 del molde: GTT → <strong>GTA</strong>.', 'ARNm: CAA → <strong>CAU</strong>.', 'Gln → <strong>His</strong>: Met-Thr-Gly-Asn-<strong>His</strong>-Leu-Tyr. <strong>No sinónima</strong> (aunque cambie la 3.ª base, CAA y CAU no son sinónimos). Es una transversión.'],
        a: 'Gln → His: no sinónima.' },
      { id: 'm6', set: 'Problema R7 (mutaciones)', n: '5', t: 'Mutación 5: inserción de TGG tras el nucleótido 6', lvl: 2,
        q: R`En el mismo molde se insertan tres nucleótidos, <strong>TGG</strong>, después del nucleótido 6. ¿Qué ocurre?`,
        hint: 'Tres nucleótidos = un codón entero.',
        s: ['Molde: TAC TGG <strong>TGG</strong> CCG TTA GTT GAT ATA ACT.', 'ARNm: AUG ACC <strong>ACC</strong> GGC AAU CAA CUA UAU UGA.', 'Proteína: Met-Thr-<strong>Thr</strong>-Gly-Asn-Gln-Leu-Tyr. Se <strong>añade un aminoácido</strong> sin cambiar la pauta (inserción de 3 nt).'],
        a: 'Se añade una Thr; sin cambio de pauta.' },
      { id: 'm7', set: 'Problema R7 (mutaciones)', n: '6', t: 'Mutación 6: T → A en el nucleótido 24', lvl: 2,
        q: R`En el mismo molde, el nucleótido 24 (T, el último) cambia a A. ¿Qué ocurre?`,
        hint: 'El nt 24 está en el codón de parada.',
        s: ['Codón 8 del molde: ACT → <strong>ACA</strong>.', 'ARNm: UGA → <strong>UGU</strong> = Cys.', 'El STOP desaparece: Met-Thr-Gly-Asn-Gln-Leu-Tyr-<strong>Cys</strong>-… y la traducción sigue hasta el siguiente STOP. Mutación de <strong>pérdida de parada</strong>: proteína más larga.'],
        a: 'STOP → Cys: pérdida de parada.' },
    ],
    prac: ['mutGen', 'vf10'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 11 · INGENIERÍA GENÉTICA                                         */
  /* ===================================================================== */
  T.push({
    id: 'ingenieria', group: 'gen', title: 'Tema 11 · Ingeniería genética', short: 'Tema 11 · Ingeniería genética',
    src: 'Diapositivas del Tema 11 «Ingeniería genética» (2026-27)',
    intro: R`Las herramientas para cortar, pegar y copiar ADN (<strong>enzimas de restricción, ligasa, plásmidos, PCR, CRISPR-Cas9</strong>), el ADN recombinante, sus aplicaciones en medicina, biorremediación y agricultura (<strong><em>Agrobacterium</em>, cultivos Bt</strong>), la situación de los transgénicos en el mundo, Europa y España, y su <strong>regulación</strong>.`,
    sheet: R`
# Ingeniería genética
- **Añadir, eliminar o modificar genes** de forma dirigida (la mejora clásica usa la variación natural y cruces)
- **ADN recombinante**: 1) aislar el gen (PCR) → 2) cortar con **enzima de restricción** → 3) pegar en un **vector** con **ligasa** → 4) introducir en la célula huésped → 5) **seleccionar** las que lo tienen → 6) expresar
# Herramientas
- **Enzimas de restricción**: cortan secuencias **palindrómicas** de 4–8 pb · defensa bacteriana frente a **fagos**
| Enzima | Sitio | Extremos |
|---|---|---|
| **EcoRI** | G↓AATTC | **Cohesivos** (pegajosos) |
| **BamHI** | G↓GATCC | Cohesivos |
| **NaeI** | GCC↓GGC | **Romos** |
- Un sitio de 6 pb aparece ~cada **4⁶ = 4096 pb** · de 4 pb, cada 256
- **Ligasa**: une los fragmentos (enlace fosfodiéster)
- **Plásmido vector**: **ori** + **marcador de selección** (resistencia a antibiótico) + **sitio de clonación múltiple**
- **PCR**: copia millones de veces un fragmento · **CRISPR-Cas9**: un ARN guía lleva la Cas9 a cortar un punto exacto → editar
- **RFLP**: los alelos dan fragmentos de distinto tamaño al cortar → distinguirlos en un gel
# Medicina
- **Insulina** humana en *E. coli* (**1982**, primer fármaco recombinante) · vacuna de la **hepatitis B** en levadura · **EPO** · **factor VIII** (hemofilia)
# Biorremediación
- *Pseudomonas putida* con genes **pheBA**: degrada **fenol** (Estonia 1988: −50 %)
- *Cupriavidus metallidurans* CH34: inmoviliza **cadmio**
- Hoy (2026) **ningún microorganismo transgénico se comercializa** para biorremediación
# Plantas: *Agrobacterium tumefaciens*
- Causa la **agalla de corona** · su **plásmido Ti** transfiere el **T-DNA** al genoma de la planta (región **vir**)
- **Plásmidos desarmados**: se quitan los genes del tumor y se pone el gen de interés
# Cultivos y animales
- **Maíz y algodón Bt** (1996): **proteínas Cry** de *Bacillus thuringiensis* → resistentes a insectos (taladro)
- **Soja tolerante a herbicidas** · **papaya Rainbow** (Hawái 1998, resistente a virus) · **arroz dorado** (β-caroteno → vitamina A)
- **Salmón AquAdvantage** (crece más rápido) · **rBST** (hormona bovina, más leche)
# Cifras
- Mundo 2024: **~243 Mha** en **31 países** · EE. UU. 79,9 · **Brasil 68,5** · Argentina 25,7 · India 11,9 · Canadá 11,8
- **UE 2025**: solo **maíz Bt MON810** · **España ~70 000 ha (≈ 99 %)** · Portugal ~575 ha
- La UE **importa ~13,4 Mt** de soja (casi toda transgénica) para piensos
# Regulación
- UE: **Directiva 2009/41/CE** (uso **confinado**) y **2001/18/CE** (**liberación** al medio) · España: **Ley 9/2003** y **RD 178/2004**
- Pasos: uso confinado → liberación experimental → comercialización → **seguimiento**
- **Etiquetado** obligatorio si > **0,9 %** OMG · **no** se etiquetan carne, leche ni huevos de animales alimentados con piensos transgénicos
- **Impulsores génicos** (*gene drives*): mosquitos de la malaria
`,
    theory: [
      { t: 'Qué es la ingeniería genética y el ADN recombinante', h: R`
<p>La <strong>ingeniería genética</strong> modifica de forma dirigida el genoma de un organismo: <strong>añadir, eliminar o modificar genes</strong>, incluso de especies muy alejadas (posible porque el código genético es casi universal). La mejora clásica, en cambio, solo selecciona y cruza la variación natural.</p>
<p>Un <strong>organismo modificado genéticamente</strong> (OMG) es aquel cuyo material genético se ha alterado de una forma que no ocurre naturalmente por cruce o recombinación. Si lleva genes de otra especie, se llama <strong>transgénico</strong>.</p>
<h3>Pasos para obtener ADN recombinante</h3>
<figure class="fig"><svg class="wide" viewBox="0 0 680 140" role="img" aria-label="ADN recombinante: aislar el gen, cortarlo con una enzima de restricción, cortar el plásmido con la misma enzima, unirlos con ligasa, introducir en la bacteria y seleccionar con antibiótico">${ARW}
<g font-size="12" fill="currentColor" text-anchor="middle">
${[['Aislar el gen', '(PCR)'], ['Cortar gen y', 'plásmido'], ['Pegar con', 'ligasa'], ['Introducir en', 'la célula'], ['Seleccionar', '(antibiótico)'], ['Expresar la', 'proteína']].map((s, i) => '<rect x="' + (5 + i * 113) + '" y="30" width="100" height="62" rx="9" class="' + (i % 2 ? 'fl1' : 'fl2') + '" fill-opacity=".3"/><text x="' + (55 + i * 113) + '" y="57">' + s[0] + '</text><text x="' + (55 + i * 113) + '" y="74">' + s[1] + '</text>').join('')}
</g><g stroke="currentColor" stroke-width="2">${[0, 1, 2, 3, 4].map(i => '<line x1="' + (106 + i * 113) + '" y1="61" x2="' + (117 + i * 113) + '" y2="61" marker-end="url(#ah)"/>').join('')}</g>
</svg><figcaption>Cortar con la misma enzima deja extremos que encajan.</figcaption></figure>` },
      { t: 'Las herramientas', h: R`
<h3>Enzimas de restricción</h3>
<p>Las bacterias las usan para <strong>defenderse de los fagos</strong>: cortan el ADN vírico en secuencias concretas (su propio ADN está protegido por metilación). Reconocen secuencias <strong>palindrómicas</strong> de 4 a 8 pb (se leen igual 5′→3′ en las dos cadenas) y cortan siempre en el mismo punto.</p>
<div class="tw"><table class="t"><thead><tr><th>Enzima</th><th>Sitio de corte</th><th>Extremos</th></tr></thead><tbody>
<tr><td><strong>EcoRI</strong> (<em>E. coli</em>)</td><td><code>5′-G↓AATTC-3′</code></td><td><strong>Cohesivos</strong>: colas sencillas AATT que se aparean con cualquier otro extremo EcoRI</td></tr>
<tr><td><strong>BamHI</strong></td><td><code>5′-G↓GATCC-3′</code></td><td>Cohesivos (GATC)</td></tr>
<tr><td><strong>NaeI</strong></td><td><code>5′-GCC↓GGC-3′</code></td><td><strong>Romos</strong>: corte recto, sin colas</td></tr>
</tbody></table></div>
<div class="key"><p>Si el gen y el plásmido se cortan con la <strong>misma enzima</strong>, sus extremos cohesivos son complementarios y encajan. Una secuencia concreta de 6 pb aparece por azar una vez cada <strong>4⁶ = 4096 pb</strong>; una de 4 pb, cada 4⁴ = 256 pb.</p></div>
<h3>Otras herramientas</h3>
<ul>
<li><strong>ADN ligasa:</strong> sella los extremos formando enlaces fosfodiéster.</li>
<li><strong>Plásmidos:</strong> pequeños ADN circulares bacterianos que se usan como <strong>vectores</strong>. Necesitan un <strong>origen de replicación</strong> (ori), un <strong>marcador de selección</strong> (gen de resistencia a un antibiótico: solo sobreviven las bacterias que lo han captado) y un <strong>sitio de clonación múltiple</strong> con dianas de varias enzimas.</li>
<li><strong>PCR</strong> (Tema 9.1): amplifica el gen de interés.</li>
<li><strong>CRISPR-Cas9:</strong> sistema de defensa bacteriano adaptado como «tijeras» programables: un <strong>ARN guía</strong> complementario a la secuencia diana lleva a la nucleasa <strong>Cas9</strong>, que corta ahí; al repararse, se puede inactivar el gen o introducir un cambio exacto (Nobel de Química 2020: Charpentier y Doudna).</li>
<li><strong>RFLP</strong> (polimorfismos de longitud de fragmentos de restricción): si una mutación crea o destruye un sitio de corte, los alelos dan fragmentos de distinto tamaño en un gel. Sirve para distinguir alelos y en identificación.</li>
</ul>` },
      { t: 'Aplicaciones: medicina y biorremediación', h: R`
<h3>Medicina</h3>
<ul>
<li><strong>Insulina humana</strong> producida en <em>E. coli</em> (1982): el primer fármaco recombinante. Antes se extraía de páncreas de cerdo y vaca.</li>
<li><strong>Vacuna de la hepatitis B</strong>: una proteína del virus producida en <strong>levadura</strong>.</li>
<li><strong>Eritropoyetina (EPO)</strong> para la anemia y <strong>factor VIII</strong> para la hemofilia (sin riesgo de contagio por sangre).</li>
</ul>
<h3>Biorremediación</h3>
<div class="eco"><ul>
<li><strong><em>Pseudomonas putida</em></strong> con los genes <strong>pheBA</strong> (degradación de fenol): ensayada en Estonia en 1988 en aguas contaminadas por la industria del esquisto bituminoso; redujo el fenol en torno a un 50 %.</li>
<li><strong><em>Cupriavidus metallidurans</em> CH34</strong>: modificada para <strong>inmovilizar cadmio</strong> en suelos.</li>
<li>Pese a los ensayos, a fecha de 2026 <strong>no hay microorganismos transgénicos comercializados</strong> para biorremediación: su liberación al medio está muy regulada.</li>
</ul></div>` },
      { t: 'Plantas y animales transgénicos', h: R`
<h3><em>Agrobacterium tumefaciens</em>: el ingeniero genético natural</h3>
<p>Esta bacteria del suelo causa la <strong>agalla de corona</strong> (tumores en tallos). Su <strong>plásmido Ti</strong> (inductor de tumores) tiene una región, el <strong>T-DNA</strong>, que la bacteria transfiere e integra en el genoma de la planta gracias a los genes de la región <strong>vir</strong>. Los investigadores usan <strong>plásmidos desarmados</strong>: quitan del T-DNA los genes que causan el tumor y ponen el gen de interés. La planta incorpora el gen y lo transmite a su descendencia.</p>
<h3>Ejemplos</h3>
<div class="tw"><table class="t"><thead><tr><th>OMG</th><th>Modificación</th></tr></thead><tbody>
<tr><td><strong>Maíz y algodón Bt</strong> (1996)</td><td>Genes de las <strong>proteínas Cry</strong> de <em>Bacillus thuringiensis</em>, tóxicas para larvas de insectos (taladro del maíz) e inocuas para mamíferos</td></tr>
<tr><td><strong>Soja tolerante a herbicidas</strong></td><td>Resiste al glifosato: se fumiga y solo mueren las malas hierbas</td></tr>
<tr><td><strong>Papaya Rainbow</strong> (Hawái, 1998)</td><td>Resistente al virus de la mancha anular; salvó el cultivo de la isla</td></tr>
<tr><td><strong>Arroz dorado</strong></td><td>Produce <strong>β-caroteno</strong> (provitamina A) contra la ceguera por carencia de vitamina A</td></tr>
<tr><td><strong>Salmón AquAdvantage</strong></td><td>Gen de la hormona del crecimiento de otro salmón: crece mucho más rápido</td></tr>
<tr><td><strong>rBST</strong></td><td>Hormona de crecimiento bovina recombinante para aumentar la producción de leche (prohibida en la UE)</td></tr>
</tbody></table></div>` },
      { t: 'Transgénicos en el mundo, Europa y España; regulación', h: R`
<p>En <strong>2024</strong> se cultivaron unos <strong>243 millones de hectáreas</strong> de transgénicos en <strong>31 países</strong>:</p>
<div class="tw"><table class="t"><thead><tr><th>País</th><th>Millones de ha</th></tr></thead><tbody>
<tr><td>EE. UU.</td><td>79,9</td></tr><tr><td>Brasil</td><td>68,5</td></tr><tr><td>Argentina</td><td>25,7</td></tr><tr><td>India</td><td>11,9</td></tr><tr><td>Canadá</td><td>11,8</td></tr>
</tbody></table></div>
<p>En la <strong>Unión Europea</strong> (2025) solo se cultiva comercialmente un transgénico: el <strong>maíz Bt MON810</strong>. <strong>España</strong> concentra casi todo: unas <strong>70 000 ha</strong> (≈ 99 % del total de la UE), seguida de Portugal (~575 ha). Sin embargo, la UE <strong>importa unos 13,4 millones de toneladas de soja</strong> al año, mayoritariamente transgénica, para piensos.</p>
<h3>Regulación</h3>
<ul>
<li><strong>Directiva 2009/41/CE:</strong> uso <strong>confinado</strong> de microorganismos modificados (laboratorios, fermentadores).</li>
<li><strong>Directiva 2001/18/CE:</strong> <strong>liberación intencional</strong> al medio ambiente (ensayos de campo y comercialización).</li>
<li>En España: <strong>Ley 9/2003</strong> y su reglamento, el <strong>Real Decreto 178/2004</strong>.</li>
<li>Recorrido de un OMG: <strong>uso confinado → liberación experimental → autorización de comercialización → seguimiento</strong> (plan de vigilancia).</li>
</ul>
<div class="ojo"><p><strong>Etiquetado:</strong> obligatorio si un alimento contiene más de un <strong>0,9 %</strong> de OMG. Pero la carne, la leche y los huevos de animales alimentados con piensos transgénicos <strong>no</strong> se etiquetan.</p></div>
<div class="eco"><p><strong>Impulsores génicos</strong> (<em>gene drives</em>): construcciones CRISPR que se heredan en más del 50 % de los descendientes y se extienden por una población. Se investigan para reducir los mosquitos que transmiten la <strong>malaria</strong>; plantean dudas por su efecto sobre los ecosistemas.</p></div>` },
    ],
    map: { t: 'Ingeniería genética', c: [
      { t: 'Herramientas', c: [{ t: 'Enzimas de restricción' }, { t: 'Ligasa, plásmidos' }, { t: 'PCR, CRISPR' }] },
      { t: 'Medicina', c: [{ t: 'Insulina 1982' }, { t: 'Vacuna hepatitis B' }] },
      { t: 'Ambiente', c: [{ t: 'P. putida: fenol' }, { t: 'C. metallidurans: Cd' }] },
      { t: 'Plantas', c: [{ t: 'Agrobacterium, Ti, T-DNA' }, { t: 'Bt, arroz dorado' }] },
      { t: 'Regulación', c: [{ t: '2009/41 y 2001/18' }, { t: 'Ley 9/2003' }, { t: 'Etiquetado 0,9 %' }] },
    ] },
    cards: [
      { f: 'Ingeniería genética', b: 'Añadir, eliminar o modificar genes de forma dirigida.' },
      { f: 'Pasos del ADN recombinante', b: 'Aislar el gen, cortar gen y vector con la misma enzima, ligar, introducir en la célula, seleccionar y expresar.' },
      { f: 'Enzimas de restricción', b: 'Cortan secuencias palindrómicas de 4–8 pb; defensa bacteriana frente a fagos.' },
      { f: 'Sitio de EcoRI', b: 'G↓AATTC: extremos cohesivos.' },
      { f: 'Extremos cohesivos frente a romos', b: 'Cohesivos: colas sencillas que se aparean (EcoRI, BamHI). Romos: corte recto (NaeI).' },
      { f: 'Frecuencia de un sitio de 6 pb', b: 'Una vez cada 4⁶ = 4096 pb.' },
      { f: 'Partes de un plásmido vector', b: 'Origen de replicación, marcador de selección y sitio de clonación múltiple.' },
      { f: 'CRISPR-Cas9', b: 'Un ARN guía lleva la nucleasa Cas9 a cortar un punto exacto del genoma para editarlo.' },
      { f: 'RFLP', b: 'Fragmentos de restricción de distinta longitud según el alelo; se ven en un gel.' },
      { f: 'Primer fármaco recombinante', b: 'La insulina humana producida en E. coli (1982).' },
      { f: 'Vacuna de la hepatitis B', b: 'Proteína del virus producida en levadura.' },
      { f: 'Pseudomonas putida pheBA', b: 'Degrada fenol; ensayada en Estonia en 1988.' },
      { f: '¿Hay microorganismos transgénicos comercializados para biorremediación?', b: 'No, a fecha de 2026.' },
      { f: 'Plásmido Ti', b: 'Plásmido de Agrobacterium tumefaciens que transfiere el T-DNA al genoma de la planta (genes vir).' },
      { f: 'Plásmido desarmado', b: 'Plásmido Ti sin los genes del tumor, con el gen de interés en el T-DNA.' },
      { f: 'Maíz Bt', b: 'Lleva genes de las proteínas Cry de Bacillus thuringiensis, tóxicas para larvas de insectos.' },
      { f: 'Arroz dorado', b: 'Produce β-caroteno (provitamina A).' },
      { f: 'Transgénicos en el mundo (2024)', b: '~243 Mha en 31 países; EE. UU. y Brasil a la cabeza.' },
      { f: 'Transgénicos en la UE (2025)', b: 'Solo el maíz Bt MON810; España ~70 000 ha (≈ 99 %).' },
      { f: 'Directivas europeas de OMG', b: '2009/41/CE: uso confinado. 2001/18/CE: liberación al medio.' },
      { f: 'Normativa española de OMG', b: 'Ley 9/2003 y Real Decreto 178/2004.' },
      { f: 'Umbral de etiquetado', b: '0,9 % de OMG; no se etiquetan productos de animales alimentados con piensos transgénicos.' },
    ],
    quiz: [
      { q: 'Las enzimas de restricción sirven a la bacteria para…', o: ['replicar su ADN', 'defenderse de fagos', 'reparar mutaciones', 'conjugar'], a: 1 },
      { q: 'NaeI produce extremos…', o: ['cohesivos', 'romos', 'circulares', 'de ARN'], a: 1 },
      { q: 'El marcador de selección de un plásmido suele ser…', o: ['un origen de replicación', 'una resistencia a antibiótico', 'un promotor', 'un intrón'], a: 1 },
      { q: 'El primer fármaco recombinante fue…', o: ['la penicilina', 'la insulina', 'la EPO', 'la aspirina'], a: 1 },
      { q: 'Agrobacterium transfiere a la planta…', o: ['el plásmido entero', 'el T-DNA', 'la región vir', 'proteínas Cry'], a: 1 },
      { q: 'Las proteínas Cry proceden de…', o: ['Agrobacterium', 'Bacillus thuringiensis', 'E. coli', 'Pseudomonas'], a: 1 },
      { q: 'El único transgénico cultivado comercialmente en la UE es…', o: ['la soja RR', 'el maíz MON810', 'el arroz dorado', 'el algodón Bt'], a: 1 },
      { q: 'La liberación de OMG al medio la regula la Directiva…', o: ['2009/41/CE', '2001/18/CE', '2000/60/CE', '92/43/CEE'], a: 1 },
      { q: 'Un alimento debe etiquetarse como OMG si supera…', o: ['0,1 %', '0,9 %', '5 %', '10 %'], a: 1 },
      { q: 'El país con más superficie transgénica es…', o: ['Brasil', 'EE. UU.', 'España', 'India'], a: 1 },
    ],
    order: [{ t: 'Obtener una bacteria que fabrique insulina', i: ['Aislar el gen de la insulina', 'Cortar gen y plásmido con la misma enzima', 'Unirlos con ligasa', 'Introducir el plásmido en E. coli', 'Seleccionar con el antibiótico', 'Cultivar y purificar la insulina'] },
      { t: 'Recorrido regulatorio de un OMG', i: ['Uso confinado', 'Liberación experimental', 'Autorización de comercialización', 'Seguimiento'] }],
    match: [{ t: 'OMG y modificación', p: [['Maíz Bt', 'Proteínas Cry'], ['Arroz dorado', 'β-caroteno'], ['Papaya Rainbow', 'Resistencia a virus'], ['Salmón AquAdvantage', 'Crecimiento rápido'], ['P. putida pheBA', 'Degrada fenol']] }],
    ex: [
      { id: 'g1', set: 'Problemas del Tema 11', n: '1', t: 'Cortar con EcoRI', lvl: 1,
        q: R`Un fragmento <strong>lineal</strong> de ADN de 10 kb tiene <strong>2 sitios EcoRI</strong>, a 3 kb y a 7 kb de un extremo. a) ¿Cuántos fragmentos se obtienen y de qué tamaño? b) ¿Y si fuera un plásmido <strong>circular</strong> de 10 kb con los sitios en las mismas posiciones? c) ¿Cada cuántas pb aparece por azar el sitio de EcoRI?`,
        hint: 'En un ADN lineal, n cortes dan n + 1 fragmentos; en uno circular, n cortes dan n fragmentos.',
        s: ['a) Lineal: 2 cortes → <strong>3 fragmentos</strong>: 3, 4 y 3 kb.', 'b) Circular: 2 cortes → <strong>2 fragmentos</strong>: 4 kb (de 3 a 7) y 6 kb (de 7 a 10 y de 0 a 3).', 'c) GAATTC tiene 6 pb: 4⁶ = <strong>4096 pb</strong>.'],
        a: 'Lineal: 3, 4 y 3 kb; circular: 4 y 6 kb; 4096 pb.' },
      { id: 'g2', set: 'Problemas del Tema 11', n: '2', t: 'Diseñar el clonaje', lvl: 2,
        q: R`Quieres que <em>E. coli</em> produzca una enzima humana. El gen está flanqueado por sitios <strong>BamHI</strong> y no tiene ninguno dentro. Tu plásmido tiene un gen de resistencia a <strong>ampicilina</strong> y un sitio de clonación con dianas BamHI y EcoRI. a) ¿Con qué enzima cortas? b) ¿Cómo sabes qué bacterias tienen el plásmido? c) ¿Por qué conviene usar el ADNc (copia del ARNm maduro) y no el gen del genoma?`,
        hint: 'Las bacterias no hacen splicing.',
        s: ['a) Con <strong>BamHI</strong>, tanto el gen como el plásmido: los extremos cohesivos GATC encajan; luego se sellan con ligasa.', 'b) Se siembran en un medio con <strong>ampicilina</strong>: solo crecen las que tienen el plásmido.', 'c) El gen humano tiene <strong>intrones</strong> y las bacterias <strong>no tienen espliceosoma</strong>: no podrían quitarlos. El ADNc, hecho a partir del ARNm maduro con transcriptasa inversa, ya no los tiene.'],
        a: 'BamHI; selección con ampicilina; ADNc porque la bacteria no hace splicing.' },
      { id: 'g3', set: 'Problemas del Tema 11', n: '3', t: 'RFLP', lvl: 2,
        q: R`El alelo <em>A</em> de un gen tiene un sitio de restricción que en el alelo <em>a</em> ha desaparecido por una mutación puntual. Al cortar un fragmento de 1200 pb, el alelo <em>A</em> da dos bandas de 800 y 400 pb y el <em>a</em> una de 1200 pb. ¿Qué bandas tendrán un individuo AA, uno Aa y uno aa?`,
        hint: 'Cada individuo lleva dos alelos; un heterocigoto muestra las bandas de los dos.',
        s: ['<strong>AA:</strong> 800 y 400 pb.', '<strong>Aa:</strong> 1200, 800 y 400 pb.', '<strong>aa:</strong> solo 1200 pb.', 'Así se distinguen los heterocigotos sin mirar el fenotipo (marcadores codominantes).'],
        a: 'AA 800 + 400; Aa 1200 + 800 + 400; aa 1200.' },
    ],
    prac: ['ingGen', 'vf11'],
    links: [],
  });
  /* ===================================================================== */
  /*  TEMA 12 · MENDEL Y PEDIGRÍ                                            */
  /* ===================================================================== */
  T.push({
    id: 'mendel', group: 'gen', title: 'Tema 12 · Genética mendeliana y pedigrí', short: 'Tema 12 · Mendel y pedigrí',
    src: 'Diapositivas del Tema 12 «Mendel y pedigrí» (2026-27), con el apéndice de ratones y conejos',
    intro: R`Las <strong>tres leyes de Mendel</strong>, el <strong>cuadro de Punnett</strong>, el <strong>cruce de prueba</strong>, el <strong>contraste χ²</strong> para comprobar si unos datos se ajustan a una proporción, y cómo leer un <strong>pedigrí</strong> para decidir si un carácter es dominante o recesivo y calcular probabilidades.`,
    sheet: R`
# Vocabulario
- **P** (parentales) → **F1** (primera filial) → **F2** (cruzando F1 × F1)
- **Dominante** (A): se expresa con una copia · **recesivo** (a): solo en aa · **línea pura**: homocigota
- Fenotipo dominante = **A_** (AA o Aa)
# ¿Por qué el guisante?
- Fácil de cultivar, muchas semillas, generación corta, **autofecunda** pero se puede **cruzar a mano**, caracteres con **dos formas claras**
# Leyes de Mendel
| Ley | Enunciado | Cruce |
|---|---|---|
| **1.ª Uniformidad** | Dos líneas puras distintas → **F1 toda igual** (heterocigota) | AA × aa → **100 % Aa** |
| **2.ª Segregación** | Los dos alelos **se separan** en los gametos (½ A, ½ a) | Aa × Aa → **1 AA : 2 Aa : 1 aa** = **3 : 1** |
| **3.ª Transmisión independiente** | Genes distintos se reparten **independientemente** (si no están ligados) | AaBb × AaBb → **9 : 3 : 3 : 1** |
- AaBb da **4 gametos** (AB, Ab, aB, ab), ¼ cada uno · **regla del producto**: P(A_B_) = ¾ × ¾ = 9/16
- Nº de gametos = **2ⁿ** (n = genes heterocigotos)
# Cruce de prueba
- Individuo dominante **× aa** (homocigoto recesivo) → revela su genotipo
- Si todo sale dominante → era **AA** · si sale **1 : 1** → era **Aa**
- Dihíbrido AaBb × aabb → **1 : 1 : 1 : 1**
# Proporciones típicas
| Cruce | Fenotipos |
|---|---|
| Aa × Aa | 3 : 1 |
| Aa × aa | 1 : 1 |
| AaBb × AaBb | 9 : 3 : 3 : 1 |
| AaBb × aabb | 1 : 1 : 1 : 1 |
| AaBb × aaBb | 3 : 3 : 1 : 1 |
# χ² (bondad de ajuste)
- **H₀**: los datos se ajustan a la proporción esperada · **E** = total × proporción
- **χ² = Σ (O − E)² / E** · **gl = nº de clases − 1** · α = 0,05
| gl | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| χ² crítico | **3,841** | **5,991** | **7,815** | **9,488** |
- χ² **<** crítico → **no se rechaza H₀** (las diferencias son azar) · χ² **>** crítico → se rechaza
! «No rechazar» ≠ «demostrar» H₀ · usa **números, no porcentajes** · si una clase tiene **E = 0**, χ² no se aplica
- Mendel: 315 : 108 : 101 : 32 (556 semillas) frente a 9 : 3 : 3 : 1 → χ² = **0,47**, gl 3 → no se rechaza
# Pedigrí
- □ macho · ○ hembra · relleno = afectado · ═ consanguíneo · generaciones en romanos (I, II, III)
- **Dominante**: dos afectados tienen un hijo **sano** → los padres son **Aa × Aa** · no salta generaciones
- **Recesivo**: dos sanos tienen un hijo **afectado** → padres **Aa × Aa** (portadores) · salta generaciones
- Hermano **sano** de un afectado recesivo (padres Aa × Aa): P(Aa) = **2/3** (probabilidad condicionada: se descarta aa)
`,
    theory: [
      { t: 'Mendel y sus guisantes', h: R`
<p>Gregor <strong>Mendel</strong> (1822-1884), monje de Brno, cruzó guisantes durante ocho años y publicó en 1866 sus leyes, ignoradas hasta 1900. Su éxito vino del método: caracteres sencillos, <strong>líneas puras</strong>, muchos individuos y <strong>análisis estadístico</strong>.</p>
<p>¿Por qué el guisante? Se cultiva fácilmente, da muchas semillas, tiene una generación corta, se <strong>autofecunda</strong> (lo que da líneas puras) pero también se puede <strong>cruzar a mano</strong> quitando los estambres, y tiene caracteres con dos formas claras (semilla lisa o rugosa, amarilla o verde…).</p>
<div class="eco"><p><strong><em>Biston betularia</em></strong>: esta polilla tiene una forma clara y otra oscura (alelo dominante). Durante la Revolución Industrial, con los troncos ennegrecidos por el hollín, la forma oscura pasó de rara a dominante en los alrededores de Mánchester: la herencia mendeliana es la base de la evolución.</p></div>
<h3>Vocabulario</h3>
<ul>
<li><strong>P:</strong> generación parental. <strong>F1:</strong> su descendencia. <strong>F2:</strong> la descendencia de cruzar F1 × F1.</li>
<li><strong>Dominante:</strong> el alelo que se manifiesta en el heterocigoto (A). <strong>Recesivo:</strong> el que queda oculto (a); solo se ve en aa.</li>
<li><strong>A_</strong>: fenotipo dominante, sin saber si es AA o Aa.</li>
</ul>` },
      { t: 'Las tres leyes', h: R`
<h3>1.ª ley: uniformidad de la F1</h3>
<p>Al cruzar dos líneas puras que difieren en un carácter, toda la F1 es igual (heterocigota) y muestra el fenotipo dominante: <strong>AA × aa → 100 % Aa</strong>.</p>
<h3>2.ª ley: segregación</h3>
<p>Los dos alelos de un gen <strong>se separan</strong> al formarse los gametos: cada gameto lleva solo uno (½ A y ½ a en un heterocigoto). En la F2 reaparece el recesivo:</p>
<figure class="fig"><svg viewBox="-90 0 540 230" role="img" aria-label="Cuadro de Punnett de Aa por Aa: gametos A y a de cada progenitor; resultado AA, Aa, Aa y aa, proporción genotípica 1:2:1 y fenotípica 3:1">
<g font-size="18" fill="currentColor" text-anchor="middle" font-weight="700">
<text x="160" y="30">A</text><text x="260" y="30">a</text><text x="80" y="95">A</text><text x="80" y="185">a</text>
<rect x="110" y="50" width="100" height="80" class="fl1" fill-opacity=".35" stroke="currentColor"/><text x="160" y="97">AA</text>
<rect x="210" y="50" width="100" height="80" class="fl1" fill-opacity=".35" stroke="currentColor"/><text x="260" y="97">Aa</text>
<rect x="110" y="130" width="100" height="80" class="fl1" fill-opacity=".35" stroke="currentColor"/><text x="160" y="177">Aa</text>
<rect x="210" y="130" width="100" height="80" class="fl3" fill-opacity=".35" stroke="currentColor"/><text x="260" y="177">aa</text></g>
<g font-size="12" fill="currentColor"><text x="10" y="20">gametos</text><text x="10" y="225">1 AA : 2 Aa : 1 aa → 3 A_ : 1 aa</text></g>
</svg><figcaption>Cuadro de Punnett del monohíbrido Aa × Aa.</figcaption></figure>
<p>Proporción <strong>genotípica 1 : 2 : 1</strong> y <strong>fenotípica 3 : 1</strong>. La base física es la separación de los homólogos en la anafase I de la meiosis.</p>
<h3>Cruce de prueba</h3>
<p>Para saber si un individuo dominante es AA o Aa, se cruza con un <strong>homocigoto recesivo (aa)</strong>, que solo aporta gametos a y deja ver qué alelos da el otro: si toda la descendencia es dominante, era <strong>AA</strong>; si sale <strong>1 : 1</strong>, era <strong>Aa</strong>.</p>
<h3>3.ª ley: transmisión independiente</h3>
<p>Los alelos de genes distintos se reparten en los gametos <strong>independientemente</strong> unos de otros. Un dihíbrido AaBb forma <strong>4 gametos</strong> (AB, Ab, aB, ab) con la misma probabilidad (¼). En la F2 de AaBb × AaBb aparece la proporción <strong>9 : 3 : 3 : 1</strong>:</p>
<ul>
<li>A_B_: ¾ × ¾ = <strong>9/16</strong></li>
<li>A_bb: ¾ × ¼ = <strong>3/16</strong></li>
<li>aaB_: ¼ × ¾ = <strong>3/16</strong></li>
<li>aabb: ¼ × ¼ = <strong>1/16</strong></li>
</ul>
<div class="key"><p>Truco: trata cada gen por separado y <strong>multiplica</strong> las probabilidades (regla del producto). Un heterocigoto para n genes forma <strong>2ⁿ</strong> tipos de gametos. La 3.ª ley falla si los genes están <strong>ligados</strong> (cerca en el mismo cromosoma), lo que verás en temas posteriores.</p></div>
<p>Cruce de prueba del dihíbrido: <strong>RrYy × rryy → 1 : 1 : 1 : 1</strong> (de 80 descendientes, unos 20 de cada clase).</p>` },
      { t: 'El contraste χ²', h: R`
<p>Los datos reales nunca dan exactamente 3 : 1. ¿Las diferencias se deben al azar o a que el modelo es incorrecto? La prueba <strong>χ² de bondad de ajuste</strong> lo decide.</p>
<ol>
<li>Plantea la <strong>hipótesis nula (H₀)</strong>: los datos se ajustan a la proporción del modelo (p. ej., 3 : 1).</li>
<li>Calcula los <strong>esperados</strong>: E = total × proporción de cada clase.</li>
<li>Calcula <strong>χ² = Σ (O − E)² / E</strong>, con O los observados.</li>
<li><strong>Grados de libertad</strong>: gl = número de clases − 1.</li>
<li>Compara con el <strong>valor crítico</strong> (α = 0,05). Si χ² es <strong>menor</strong>, <strong>no se rechaza H₀</strong>: las diferencias pueden ser azar. Si es <strong>mayor</strong>, se rechaza: el modelo no explica los datos.</li>
</ol>
<div class="tw"><table class="t"><thead><tr><th>gl</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody>
<tr><td>χ² crítico (α = 0,05)</td><td>3,841</td><td>5,991</td><td>7,815</td><td>9,488</td></tr>
</tbody></table></div>
<div class="ej"><p><strong>Ejemplo:</strong> 120 plantas: 85 altas y 35 bajas. ¿Se ajustan a 3 : 1? E = 90 y 30. χ² = (85 − 90)²/90 + (35 − 30)²/30 = 0,278 + 0,833 = <strong>1,11</strong>; gl = 1; 1,11 &lt; 3,841 → <strong>no se rechaza</strong> el 3 : 1.</p>
<p><strong>Los datos de Mendel:</strong> 556 semillas de la F2 dihíbrida: 315 lisas amarillas, 108 lisas verdes, 101 rugosas amarillas y 32 rugosas verdes. Esperados 9 : 3 : 3 : 1 = 312,75 : 104,25 : 104,25 : 34,75. χ² = <strong>0,47</strong>; gl = 3; muy por debajo de 7,815 (p ≈ 0,93): ajuste excelente.</p></div>
<div class="ojo"><ul>
<li>«No rechazar H₀» <strong>no demuestra</strong> que sea cierta: solo que los datos no la contradicen.</li>
<li>Usa siempre <strong>números absolutos</strong>, nunca porcentajes.</li>
<li>Si una clase esperada vale <strong>0</strong> (p. ej., aa × aa no puede dar A_), el χ² no se puede calcular: basta con ver si aparece algún individuo imposible.</li>
</ul></div>` },
      { t: 'Pedigríes', h: R`
<p>En humanos (y en especies de cría) no se pueden hacer cruces: se analizan genealogías o <strong>pedigríes</strong>.</p>
<ul>
<li><strong>□</strong> macho, <strong>○</strong> hembra; <strong>relleno</strong> = presenta el carácter; línea horizontal = pareja (doble si son consanguíneos); línea vertical = descendencia.</li>
<li>Generaciones en números romanos (I, II, III) e individuos numerados de izquierda a derecha (II-3).</li>
</ul>
<div class="two">
<div class="note"><p><strong>Dominante:</strong> todo afectado tiene al menos un progenitor afectado; no salta generaciones. La clave: <strong>dos afectados con un hijo sano</strong> → los padres son <strong>Aa × Aa</strong> y el carácter es dominante.</p></div>
<div class="note"><p><strong>Recesivo:</strong> puede saltar generaciones; aparece en hijos de padres sanos, a menudo consanguíneos. La clave: <strong>dos sanos con un hijo afectado</strong> → los padres son <strong>portadores Aa × Aa</strong>.</p></div>
</div>
<h3>Probabilidad condicionada</h3>
<p>Si dos portadores Aa × Aa tienen un hijo <strong>sano</strong>, ¿qué probabilidad hay de que sea portador? De Aa × Aa salen ¼ AA, ½ Aa, ¼ aa; como sabemos que no es aa, solo quedan ¾: <strong>P(Aa) = (½)/(¾) = 2/3</strong> y P(AA) = 1/3.</p>
<h3>Caso: la percepción del PTC</h3>
<p>Percibir el amargor de la feniltiocarbamida (PTC) depende, en un modelo simplificado, de un alelo dominante <strong>T</strong>; los <strong>tt</strong> no lo perciben.</p>
<figure class="fig"><svg viewBox="0 0 560 300" role="img" aria-label="Pedigrí del PTC: generación I, I-1 y I-2 perciben y son Tt; generación II, II-1 no percibe (tt) y se une a II-2 (Tt), II-3 no percibe (tt), II-4 (Tt) se une a II-5 (Tt); generación III, III-1 Tt y III-2 tt hijos de II-1 y II-2, III-3 tt y III-4 TT o Tt hijos de II-4 y II-5">
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="250" y1="45" x2="310" y2="45"/><line x1="280" y1="45" x2="280" y2="85"/><line x1="140" y1="85" x2="400" y2="85"/>
<line x1="140" y1="85" x2="140" y2="125"/><line x1="280" y1="85" x2="280" y2="125"/><line x1="400" y1="85" x2="400" y2="125"/>
<line x1="70" y1="140" x2="125" y2="140"/><line x1="415" y1="140" x2="470" y2="140"/>
<line x1="100" y1="140" x2="100" y2="190"/><line x1="60" y1="190" x2="140" y2="190"/><line x1="60" y1="190" x2="60" y2="225"/><line x1="140" y1="190" x2="140" y2="225"/>
<line x1="442" y1="140" x2="442" y2="190"/><line x1="400" y1="190" x2="480" y2="190"/><line x1="400" y1="190" x2="400" y2="225"/><line x1="480" y1="190" x2="480" y2="225"/>
</g>
<g stroke="currentColor" stroke-width="2">
<rect x="220" y="30" width="30" height="30" class="fl2"/><circle cx="325" cy="45" r="15" class="fl2"/>
<circle cx="55" cy="140" r="15" fill="none"/><rect x="125" y="125" width="30" height="30" class="fl2"/><circle cx="280" cy="140" r="15" fill="none"/><rect x="385" y="125" width="30" height="30" class="fl2"/><circle cx="485" cy="140" r="15" class="fl2"/>
<rect x="45" y="225" width="30" height="30" class="fl2"/><circle cx="140" cy="240" r="15" fill="none"/><circle cx="400" cy="240" r="15" fill="none"/><rect x="465" y="225" width="30" height="30" class="fl2"/>
</g>
<g font-size="12" fill="currentColor" text-anchor="middle">
<text x="235" y="22">I-1 Tt</text><text x="325" y="22">I-2 Tt</text>
<text x="40" y="172">II-1 tt</text><text x="140" y="172">II-2 Tt</text><text x="280" y="172">II-3 tt</text><text x="390" y="172">II-4 Tt</text><text x="500" y="172">II-5 Tt</text>
<text x="60" y="275">III-1 Tt</text><text x="140" y="275">III-2 tt</text><text x="400" y="275">III-3 tt</text><text x="480" y="275">III-4 TT o Tt</text></g>
<g font-size="12" fill="currentColor"><text x="10" y="295">relleno = percibe el amargor · vacío = no lo percibe (tt)</text></g>
</svg><figcaption>Solución del pedigrí del PTC.</figcaption></figure>
<ol>
<li><strong>Empieza por los símbolos vacíos:</strong> son <strong>tt</strong> (recesivo: el genotipo es seguro).</li>
<li><strong>Sigue los alelos t:</strong> II-3 (tt) recibió una t de cada progenitor, así que I-1 e I-2, que perciben, son <strong>Tt</strong>. III-2 (tt) identifica a II-2 como Tt; III-3 identifica a II-4 y II-5 como Tt.</li>
<li><strong>III-1</strong> percibe y recibió una t de su madre II-1 (tt): es <strong>Tt</strong>.</li>
<li><strong>III-4</strong> viene de Tt × Tt y percibe: puede ser <strong>TT o Tt</strong> (2/3 de ser Tt). Para saberlo haría falta un cruce de prueba o un análisis de ADN.</li>
</ol>` },
    ],
    map: { t: 'Genética mendeliana', c: [
      { t: 'Leyes', c: [{ t: '1.ª Uniformidad' }, { t: '2.ª Segregación 3:1' }, { t: '3.ª Independencia 9:3:3:1' }] },
      { t: 'Cruce de prueba', c: [{ t: '× aa' }, { t: '1:1 si Aa' }] },
      { t: 'χ²', c: [{ t: 'Σ(O−E)²/E' }, { t: 'gl = clases − 1' }, { t: '3,84 / 5,99 / 7,81' }] },
      { t: 'Pedigrí', c: [{ t: 'Dominante: afectados con hijo sano' }, { t: 'Recesivo: sanos con hijo afectado' }, { t: 'P(Aa | sano) = 2/3' }] },
    ] },
    cards: [
      { f: 'Primera ley de Mendel', b: 'Uniformidad: AA × aa → toda la F1 es Aa (fenotipo dominante).' },
      { f: 'Segunda ley de Mendel', b: 'Segregación: los dos alelos se separan en los gametos. Aa × Aa → 1 AA : 2 Aa : 1 aa (3 : 1).' },
      { f: 'Tercera ley de Mendel', b: 'Transmisión independiente de genes no ligados. AaBb × AaBb → 9 : 3 : 3 : 1.' },
      { f: 'Cruce de prueba', b: 'Cruzar un individuo dominante con aa: si sale 1 : 1 era Aa; si todo dominante, AA.' },
      { f: 'Gametos de AaBb', b: 'AB, Ab, aB, ab (¼ cada uno).' },
      { f: 'Proporción de AaBb × aabb', b: '1 : 1 : 1 : 1.' },
      { f: 'Proporción de AaBb × aaBb', b: '3 : 3 : 1 : 1.' },
      { f: 'Fórmula del χ²', b: 'χ² = Σ (O − E)² / E, con gl = número de clases − 1.' },
      { f: 'Valores críticos de χ² (α = 0,05)', b: 'gl 1: 3,841; gl 2: 5,991; gl 3: 7,815; gl 4: 9,488.' },
      { f: '¿Qué significa χ² menor que el crítico?', b: 'No se rechaza H₀: las diferencias pueden deberse al azar (no la demuestra).' },
      { f: '¿Cuándo no se puede aplicar χ²?', b: 'Si alguna clase esperada vale 0; y siempre se usan números, no porcentajes.' },
      { f: 'Los datos de Mendel (556 semillas)', b: '315 : 108 : 101 : 32 frente a 9 : 3 : 3 : 1: χ² = 0,47 con gl 3, ajuste excelente.' },
      { f: 'Pista de un carácter dominante en un pedigrí', b: 'Dos afectados tienen un hijo sano: los padres son Aa × Aa.' },
      { f: 'Pista de un carácter recesivo en un pedigrí', b: 'Dos sanos tienen un hijo afectado: los padres son portadores Aa × Aa.' },
      { f: 'P(portador) de un hijo sano de Aa × Aa', b: '2/3 (se descarta aa: ½ ÷ ¾).' },
    ],
    quiz: [
      { q: 'AA × aa da en la F1…', o: ['3 : 1', '100 % Aa', '1 : 2 : 1', '1 : 1'], a: 1 },
      { q: 'La proporción fenotípica de Aa × Aa es…', o: ['1 : 1', '3 : 1', '9 : 3 : 3 : 1', '1 : 2 : 1'], a: 1 },
      { q: 'Aa × aa da…', o: ['3 : 1', '1 : 1', '100 % dominantes', '1 : 2 : 1'], a: 1 },
      { q: '¿Qué fracción de AaBb × AaBb es aabb?', o: ['1/4', '1/16', '3/16', '9/16'], a: 1 },
      { q: '¿Cuántos tipos de gametos forma AaBbCc?', o: ['3', '6', '8', '9'], a: 2 },
      { q: 'Un χ² con 4 clases fenotípicas tiene…', o: ['1 gl', '2 gl', '3 gl', '4 gl'], a: 2 },
      { q: 'χ² = 2,35 con 1 gl. ¿Se rechaza H₀?', o: ['Sí', 'No', 'Depende de n', 'No se puede saber'], a: 1 },
      { q: 'Dos padres sanos tienen un hijo afectado. El carácter es…', o: ['dominante', 'recesivo', 'ligado al Y', 'imposible'], a: 1 },
      { q: 'Probabilidad de que el hermano sano de un afectado recesivo (padres Aa × Aa) sea portador…', o: ['1/2', '1/4', '2/3', '3/4'], a: 2 },
    ],
    order: [{ t: 'Pasos del contraste χ²', i: ['Plantear H₀', 'Calcular los esperados', 'Calcular Σ (O − E)²/E', 'Grados de libertad = clases − 1', 'Comparar con el valor crítico', 'Concluir'] }],
    match: [{ t: 'Cruce y proporción', p: [['Aa × Aa', '3 : 1'], ['Aa × aa', '1 : 1'], ['AaBb × AaBb', '9 : 3 : 3 : 1'], ['AaBb × aabb', '1 : 1 : 1 : 1'], ['AaBb × aaBb', '3 : 3 : 1 : 1']] }],
    ex: [
      { id: 'd1', set: 'Problemas del Tema 12', n: '1', t: 'χ² de un monohíbrido', lvl: 1,
        q: R`En la F2 de un cruce de guisantes altos × enanos salen <strong>85 altas</strong> y <strong>35 enanas</strong>. ¿Se ajustan a la proporción 3 : 1?`,
        hint: 'E = 120 × ¾ y 120 × ¼; gl = 1.',
        s: ['H₀: proporción 3 : 1. Total 120 → E = <strong>90</strong> altas y <strong>30</strong> enanas.', 'χ² = (85 − 90)²/90 + (35 − 30)²/30 = 0,278 + 0,833 = <strong>1,11</strong>.', 'gl = 2 − 1 = 1; crítico 3,841. 1,11 &lt; 3,841 → <strong>no se rechaza H₀</strong>: los datos se ajustan al 3 : 1.'],
        a: 'χ² = 1,11 < 3,84: se ajustan.' },
      { id: 'd2', set: 'Problemas del Tema 12', n: '2', t: 'Ratones grises y blancos', lvl: 2,
        q: R`En ratones, <strong>A</strong> (pelaje gris) domina sobre <strong>a</strong> (blanco). Resultados:<br>Gris × blanco: 75 grises, 95 blancos.<br>Gris × gris: 130 grises, 38 blancos.<br>Blanco × blanco: 0 grises, 45 blancos.<br>a) Propón los genotipos de cada cruce y contrasta con χ² los dos primeros. b) ¿Qué predice el tercero?`,
        hint: 'Gris × blanco que da blancos: Aa × aa (1 : 1). Gris × gris que da blancos: Aa × Aa (3 : 1).',
        s: ['Cruce 1: <strong>Aa × aa</strong> (1 : 1). Total 170 → E = 85 y 85. χ² = (75 − 85)²/85 + (95 − 85)²/85 = 1,18 + 1,18 = <strong>2,35</strong> &lt; 3,841 (gl 1) → se ajusta.', 'Cruce 2: <strong>Aa × Aa</strong> (3 : 1). Total 168 → E = 126 y 42. χ² = (130 − 126)²/126 + (38 − 42)²/42 = 0,127 + 0,381 = <strong>0,51</strong> &lt; 3,841 → se ajusta.', 'Cruce 3: <strong>aa × aa</strong> → 100 % blancos. La clase gris tiene E = 0: <strong>el χ² no se aplica</strong>; basta ver que no aparece ningún gris (0 observados), coherente con el modelo.'],
        a: 'χ² = 2,35 y 0,51: ambos se ajustan; el tercero da 0 grises (E = 0).' },
      { id: 'd3', set: 'Problemas del Tema 12', n: '3', t: 'Conejos: dos genes', lvl: 2,
        q: R`En conejos, <strong>N</strong> (pelo negro) domina sobre n (marrón) y <strong>R</strong> (pelo corto) sobre r (largo). Se cruza <strong>NnRr × nnRr</strong> y salen 80 crías: <strong>26</strong> negras cortas, <strong>32</strong> marrones cortas, <strong>12</strong> negras largas y <strong>10</strong> marrones largas. a) ¿Qué proporción se espera? b) ¿Se ajustan los datos?`,
        hint: 'Gen N: Nn × nn → ½ : ½. Gen R: Rr × Rr → ¾ : ¼. Multiplica.',
        s: ['Negras cortas: ½ × ¾ = 3/8; marrones cortas: 3/8; negras largas: ½ × ¼ = 1/8; marrones largas: 1/8 → <strong>3 : 3 : 1 : 1</strong>.', 'E (80 crías) = 30, 30, 10, 10.', 'χ² = (26 − 30)²/30 + (32 − 30)²/30 + (12 − 10)²/10 + (10 − 10)²/10 = 0,533 + 0,133 + 0,4 + 0 = <strong>1,07</strong>.', 'gl = 4 − 1 = 3; crítico 7,815. 1,07 &lt; 7,815 → <strong>no se rechaza H₀</strong>.'],
        a: '3 : 3 : 1 : 1; χ² = 1,07 < 7,81: se ajustan.' },
      { id: 'd4', set: 'Problemas del Tema 12', n: '4', t: 'Los datos de Mendel', lvl: 2,
        q: R`Mendel obtuvo en la F2 de un dihíbrido (lisa amarilla × rugosa verde): <strong>315</strong> lisas amarillas, <strong>108</strong> lisas verdes, <strong>101</strong> rugosas amarillas y <strong>32</strong> rugosas verdes. Contrasta con 9 : 3 : 3 : 1.`,
        hint: 'Total 556; E = 556 × 9/16, 3/16, 3/16, 1/16.',
        s: ['E = 312,75; 104,25; 104,25; 34,75.', 'χ² = (315 − 312,75)²/312,75 + (108 − 104,25)²/104,25 + (101 − 104,25)²/104,25 + (32 − 34,75)²/34,75 = 0,016 + 0,135 + 0,101 + 0,218 = <strong>0,47</strong>.', 'gl = 3; crítico 7,815 → <strong>no se rechaza</strong> (p ≈ 0,93): un ajuste excelente, base de la 3.ª ley.'],
        a: 'χ² = 0,47 < 7,81.' },
      { id: 'd5', set: 'Problemas del Tema 12', n: '5', t: 'Pedigrí del cóndor', lvl: 2,
        q: R`En un programa de cría de cóndores, una pareja sana (I-1 × I-2) tiene una hija sana, <strong>II-1</strong>, que se cruza con un macho sano, <strong>II-2</strong>. Tienen cuatro crías: <strong>III-1 y III-3 afectadas</strong>, III-2 y III-4 sanas. Se sabe que la pareja I tuvo también otras crías afectadas y que en la familia de II-2 hay afectados. a) ¿Dominante o recesivo? b) ¿Quiénes son portadores obligados? c) Si II-1 se cruza con un macho sin historial (AA), ¿qué riesgo hay de crías afectadas? d) ¿Qué probabilidad hay de que III-2 sea heterocigota?`,
        hint: 'Padres sanos con crías afectadas.',
        s: ['a) II-1 × II-2, ambos sanos, tienen crías afectadas: <strong>recesivo</strong>.', 'b) II-1 y II-2 son <strong>Aa</strong> obligatoriamente (tienen hijos aa). I-1 e I-2, sanos con crías afectadas, también son <strong>Aa</strong>. Portadores obligados: <strong>I-1, I-2, II-1 y II-2</strong>.', 'c) Aa × AA → ½ AA, ½ Aa: <strong>probabilidad 0</strong> de crías afectadas (aunque la mitad serán portadoras).', 'd) III-2 es sana, hija de Aa × Aa: <strong>P(Aa) = 2/3</strong> (probabilidad condicionada).'],
        a: 'Recesivo; I-1, I-2, II-1, II-2 portadores; riesgo 0; P = 2/3.' },
      { id: 'd6', set: 'Problemas del Tema 12', n: '6', t: 'Cruce de prueba dihíbrido', lvl: 1,
        q: R`Se cruza un guisante liso amarillo de genotipo desconocido con uno rugoso verde (rryy) y se obtienen 80 semillas: 20 de cada uno de los cuatro fenotipos. ¿Cuál era su genotipo? ¿Qué habría salido si fuera RRYy?`,
        hint: 'rryy solo aporta ry; lo que se ve son los gametos del otro.',
        s: ['Cuatro clases 1 : 1 : 1 : 1 → el otro formó 4 gametos (RY, Ry, rY, ry) en igual proporción: era <strong>RrYy</strong>.', 'Si fuera RRYy: gametos RY y Ry → ½ lisas amarillas, ½ lisas verdes, <strong>ninguna rugosa</strong>.'],
        a: 'RrYy; con RRYy, 1 : 1 de lisas amarillas y lisas verdes.' },
    ],
    prac: ['mendelGen', 'chiGen', 'vf12'],
    links: [],
  });

  /* ===================================================================== */
  /*  GENERADORES (pestaña «Práctica»)                                      */
  /*  Para añadir preguntas basta con añadir filas a estas listas.          */
  /* ===================================================================== */
  const distinct = arr => arr.filter((x, i) => arr.indexOf(x) === i);
  const mc = (correct, wrongs) => {
    const w = U.shuffle(distinct(wrongs).filter(x => x !== correct)).slice(0, 3);
    const sh = U.shuffle([correct].concat(w));
    return { o: sh, a: sh.indexOf(correct) };
  };
  // Saca los elementos en orden aleatorio sin repetir hasta agotar la lista.
  const bag = list => { let q = []; return () => { if (!q.length) q = U.shuffle(list.slice()); return q.pop(); }; };

  /* ---------- Verdadero o falso: [afirmación, ¿es verdadera?, explicación] ---------- */
  const VF = {
    1: [
      ['La teoría celular la propusieron Schleiden (1838) y Schwann (1839).', true, 'Schleiden era botánico y Schwann zoólogo; Virchow añadió en 1855 que toda célula procede de otra.'],
      ['Robert Hooke propuso que toda célula procede de otra célula.', false, 'Eso lo dijo Virchow (1855). Hooke bautizó las «cells» al observar corcho en 1665.'],
      ['Una célula procariota mide típicamente 10–100 µm.', false, 'Una procariota mide ≈ 1 µm; las eucariotas, ≈ 10–100 µm.'],
      ['Las células procariotas no tienen núcleo, pero sí ribosomas.', true, 'Tienen membrana, pared, ribosomas y a veces flagelo; su ADN está en el citoplasma.'],
      ['El parénquima es un tejido animal.', false, 'Es un tejido vegetal. Los tejidos animales básicos son epitelial, conectivo, muscular y nervioso.'],
      ['El ARN tiene ribosa y uracilo.', true, 'El ADN tiene desoxirribosa y timina.'],
      ['Los lípidos son polímeros de aminoácidos.', false, 'Los polímeros de aminoácidos son las proteínas. Los lípidos se forman a partir de ácidos grasos y glicerol.'],
      ['Un nucleótido tiene un azúcar de 5 carbonos, un grupo fosfato y una base nitrogenada.', true, 'Es el monómero de los ácidos nucleicos.'],
      ['Con el microscopio óptico se ven bien moléculas de 2 nm.', false, 'El límite del microscopio óptico es ≈ 200 nm; las macromoléculas se ven con el electrónico.'],
      ['Ramón y Cajal demostró la individualidad de las neuronas.', true, 'En 1889 (Nobel en 1906): así la teoría celular se extendió a todos los tejidos.'],
      ['Un órgano está formado por un único tipo de tejido.', false, 'Un órgano tiene dos o más tejidos; la vejiga, por ejemplo, tiene epitelio, conectivo y músculo liso.'],
      ['En una bacteria, después del agua, lo más abundante son las proteínas.', true, 'Agua ≈ 70 %; del resto, lo más abundante son las proteínas (≈ 15 %) y el ARN (≈ 6 %).'],
      ['El ATP es un nucleótido.', true, 'Adenosina + tres fosfatos: el principal transportador de energía de la célula.'],
    ],
    2: [
      ['Una biomembrana mide unos 5 nm de grosor.', true, 'Es una lámina continua de lípidos y proteínas de ≈ 5 nm.'],
      ['El colesterol aumenta la fluidez y la permeabilidad de la membrana.', false, 'Hace lo contrario: rellena los huecos, endurece la bicapa y la hace menos permeable.'],
      ['Las colas más cortas y con más dobles enlaces cis hacen la membrana más fluida.', true, 'Empaquetan peor. Las 4 C: cortas, curvadas y calientes fluyen; el colesterol las calma.'],
      ['Los glucolípidos tienen un grupo fosfato.', false, 'Son ceramida + azúcar, sin fosfato.'],
      ['La mielina tiene más proporción de lípidos que la membrana mitocondrial interna.', true, '≈ 80 % frente a ≈ 25 %: la mielina aísla y la mitocondrial interna está llena de proteínas.'],
      ['Los lípidos de membrana se sintetizan en la cara del lumen del RE.', false, 'Se sintetizan en la cara citosólica; la escramblasa los reparte entre las dos hojas.'],
      ['La flipasa crea la asimetría de la membrana plasmática gastando energía.', true, 'Lleva fosfatidilserina y fosfatidiletanolamina a la cara citosólica.'],
      ['Las cadenas de azúcares de las glucoproteínas miran al citosol.', false, 'Siempre están en la cara no citosólica (el exterior o el lumen).'],
      ['El modelo del mosaico fluido es de Singer y Nicholson (1972).', true, 'Una bicapa fluida con proteínas que se desplazan lateralmente.'],
      ['Los peces de aguas polares aumentan los ácidos grasos saturados de sus membranas.', false, 'Aumentan los insaturados: sus dobles enlaces cis mantienen la membrana fluida con el frío.'],
      ['El glucocáliz interviene en el reconocimiento y la adhesión celular.', true, 'También en la lubricación, la hidratación y la protección.'],
      ['La escramblasa lleva fosfatidilserina a la cara citosólica gastando energía.', false, 'Eso lo hace la flipasa. La escramblasa (en el RE) mueve lípidos entre las hojas sin preferencia.'],
      ['Los puentes disulfuro de las proteínas de membrana están en la cara citosólica.', false, 'Están en la cara no citosólica: el citosol es reductor e impide que se formen.'],
    ],
    3: [
      ['La membrana nuclear externa se continúa con la del retículo endoplasmático.', true, 'Por eso el espacio entre las dos membranas nucleares es el mismo que el interior del RE.'],
      ['Por los poros nucleares pasan pasivamente proteínas de cualquier tamaño.', false, 'Solo hasta ≈ 40 kDa; las mayores necesitan transporte activo con importinas o exportinas.'],
      ['La energía del transporte activo por el poro nuclear la aporta el GTP, a través de Ran.', true, 'La hidrólisis de GTP mediada por Ran impulsa el transporte.'],
      ['La lámina nuclear está formada por microtúbulos.', false, 'Está formada por filamentos intermedios (láminas).'],
      ['En la mitosis, la fosforilación de las láminas desarma la envoltura nuclear.', true, 'Al desfosforilarse, las láminas se repolimerizan y la envoltura se reconstruye.'],
      ['La heterocromatina es la cromatina laxa y transcripcionalmente activa.', false, 'Esa es la eucromatina. La heterocromatina está compactada y silenciada (máxima en el espermatozoide).'],
      ['El nucléolo está rodeado por una membrana.', false, 'No tiene membrana: es una concentración de proteínas y cromatina.'],
      ['Del pre-ARNr 45S salen los ARNr 18S, 5,8S y 28S.', true, 'El 5S se fabrica aparte, fuera del nucléolo.'],
      ['La subunidad ribosómica menor (40S) contiene el ARNr 28S.', false, 'Contiene el 18S. El 28S, el 5,8S y el 5S están en la 60S.'],
      ['Todas las proteínas empiezan a sintetizarse en ribosomas citosólicos, salvo algunas de mitocondrias y cloroplastos.', true, 'Después, su señal de distribución decide adónde van.'],
      ['La secuencia señal del RE tiene 8 o más aminoácidos hidrófilos.', false, 'Son 8 o más aminoácidos hidrófobos.'],
      ['La N-glucosilación añade un oligosacárido a una asparagina.', true, 'La cataliza la oligosacaril transferasa mientras la proteína entra en el RE.'],
      ['La glucosa-6-fosfatasa del RE liso permite a los hepatocitos liberar glucosa del glucógeno.', true, 'Es la glucogenolisis, una de las funciones del RE liso.'],
      ['La red cis del Golgi es la salida, orientada hacia la membrana plasmática.', false, 'La cis es la entrada (hacia el RE); la trans es la salida.'],
      ['Las enzimas lisosomales reciben en el Golgi la etiqueta manosa-6-fosfato.', true, 'Un receptor de la red trans las reconoce y las envía a los endosomas y los lisosomas.'],
      ['Si un lisosoma se rompe, sus enzimas digieren rápidamente el citosol.', false, 'Sus hidrolasas trabajan a pH ≈ 5 y apenas actúan a pH ≈ 7,2: el pH ácido protege a la célula.'],
      ['La fagocitosis es propia de macrófagos y protozoos.', true, 'Captan bacterias o restos celulares en un fagosoma que se une al lisosoma.'],
      ['La vacuola vegetal puede ocupar hasta el 90 % del volumen celular.', true, 'Está rodeada por el tonoplasto y genera la presión de turgencia.'],
      ['Las vesículas invierten la orientación de la membrana al fusionarse.', false, 'La conservan siempre: lo que miraba al lumen acaba mirando al exterior.'],
    ],
    4: [
      ['Las bacterias nitrificantes son quimioautótrofas.', true, 'Obtienen energía oxidando amonio a nitrato.'],
      ['La glucólisis rinde unos 30 ATP por glucosa.', false, 'Solo 2. La respiración aerobia en la mitocondria da unas 15 veces más.'],
      ['La fermentación regenera el NAD⁺ para que la glucólisis continúe sin O₂.', true, 'No fabrica ATP extra: solo permite que la glucólisis siga.'],
      ['El ATP es la principal reserva de energía de la célula.', false, 'Es una moneda que se recicla sin parar. Las reservas son las grasas, el glucógeno y el almidón.'],
      ['El NADPH se usa sobre todo para la biosíntesis.', true, 'El NADH, en cambio, se usa para producir ATP.'],
      ['Una GTPasa está activa cuando tiene GDP unido.', false, 'Está activa con GTP; al hidrolizarlo a GDP se apaga.'],
      ['Las porinas de la membrana mitocondrial externa dejan pasar moléculas de hasta unos 5000 Da.', true, 'La membrana interna, en cambio, es muy selectiva.'],
      ['El CO₂ que espiramos procede de la cadena de transporte de electrones.', false, 'Procede del ciclo del ácido cítrico. El O₂ se consume al final de la cadena y forma agua.'],
      ['En el cloroplasto, los protones se bombean hacia el lumen tilacoidal.', true, 'Y el ATP se fabrica en el estroma.'],
      ['El O₂ que liberan las plantas procede del CO₂.', false, 'Procede de la fotólisis del agua en el fotosistema II.'],
      ['La Rubisco es una enzima muy rápida.', false, 'Es muy lenta (≈ 3 moléculas/s); por eso la planta fabrica muchísima (hasta el 50 % de la proteína del cloroplasto).'],
      ['Por cada 3 CO₂ fijados se obtiene 1 gliceraldehído-3-fosfato neto.', true, 'Gastando 9 ATP y 6 NADPH.'],
      ['Más del 95 % de las proteínas mitocondriales están codificadas en el núcleo.', true, 'La mitocondria humana solo fabrica 13 proteínas propias.'],
      ['Las mitocondrias pueden formarse de cero si la célula las pierde todas.', false, 'Solo proceden de otras mitocondrias. Los peroxisomas sí pueden volver a formarse desde el RE.'],
      ['El ADN de mitocondrias y cloroplastos es circular y sin histonas, como el bacteriano.', true, 'Es una de las pruebas del origen endosimbiótico.'],
      ['Los peroxisomas tienen ADN y ribosomas propios.', false, 'No los tienen: todas sus proteínas vienen del núcleo. Por eso no son de origen endosimbiótico.'],
      ['La catalasa elimina el H₂O₂ que producen las oxidasas.', true, 'Lo usa para oxidar tóxicos o lo descompone en agua y O₂.'],
      ['Los peroxisomas importan proteínas ya plegadas.', true, 'A diferencia de mitocondrias y cloroplastos.'],
      ['Los animales pueden convertir grasas en azúcares gracias a los glioxisomas.', false, 'Los glioxisomas son de las semillas de las plantas; los animales no pueden.'],
      ['El fotosistema I actúa antes que el II.', false, 'Los electrones van del II al I: se numeraron por orden de descubrimiento.'],
    ],
  };
  const mkVF = (list, t) => {
    const next = bag(list);
    return { t: t || 'Verdadero o falso', d: 'Al responder verás por qué.', make() {
      const [q, v, why] = next();
      return { q: q, kind: 'mc', vf: true, o: ['Verdadero', 'Falso'], a: v ? 0 : 1, s: [(v ? 'Verdadero. ' : 'Falso. ') + why] };
    } };
  };
  G.vf1 = mkVF(VF[1]); G.vf2 = mkVF(VF[2]); G.vf3 = mkVF(VF[3]); G.vf4 = mkVF(VF[4]);
  G.vf = mkVF([].concat(VF[1], VF[2], VF[3], VF[4]), 'Verdadero o falso (Temas 1–4)');

  /* ---------- ¿Qué orgánulo es? [descripción, respuesta, opciones posibles, pista] ---------- */
  const ORGS = ['Núcleo', 'Nucléolo', 'RE rugoso', 'RE liso', 'Aparato de Golgi', 'Lisosoma', 'Endosoma', 'Vacuola', 'Mitocondria', 'Cloroplasto', 'Peroxisoma', 'Citosol'];
  const PLAST = ['Proplasto', 'Cloroplasto', 'Etioplasto', 'Cromoplasto', 'Amiloplasto'];
  const ORG = [
    ['Rodeado por dos membranas con 3000–4000 poros; su membrana externa continúa con el RE.', 'Núcleo', null, 'La envoltura nuclear: dos membranas, poros de 120 nm y la lámina por dentro.'],
    ['Sin membrana; en él se transcribe el pre-ARNr 45S y se ensamblan las subunidades ribosómicas.', 'Nucléolo', null, 'Está dentro del núcleo, pero no tiene membrana propia.'],
    ['Membranas cubiertas de ribosomas que reciben proteínas con secuencia señal gracias a la SRP.', 'RE rugoso', null, 'Los ribosomas unidos le dan el aspecto rugoso.'],
    ['Fabrica lípidos y hormonas esteroideas, almacena Ca²⁺ y detoxifica con el citocromo P450.', 'RE liso', null, 'Los Tristes Hígados Guardan Calcio y Desintoxican.'],
    ['Cisternas apiladas con una cara cis y otra trans; añade la manosa-6-fosfato a las enzimas lisosomales.', 'Aparato de Golgi', null, 'Fábrica (modifica) y oficina de correos (clasifica).'],
    ['Unas 40 hidrolasas a pH ≈ 5, mantenido por una bomba de H⁺.', 'Lisosoma', null, 'El pH ácido también protege a la célula si el lisosoma se rompe.'],
    ['Recibe el material captado por endocitosis y lo pasa a los lisosomas.', 'Endosoma', null, 'Vía endocítica: membrana plasmática → endosomas → lisosomas.'],
    ['Rodeada por el tonoplasto; puede ocupar el 90 % de la célula vegetal y mantiene la turgencia.', 'Vacuola', null, 'Además de digerir como un lisosoma, almacena sustancias.'],
    ['Dos membranas, la interna plegada en crestas; fabrica ATP por fosforilación oxidativa.', 'Mitocondria', null, 'Ocupa ≈ 20 % del citoplasma y tiene ADN propio.'],
    ['Tres sistemas de membranas (externa, interna y tilacoidal) y la enzima Rubisco en el estroma.', 'Cloroplasto', null, 'Los tilacoides apilados forman los grana.'],
    ['Una sola membrana y sin ADN; sus oxidasas producen H₂O₂ y su catalasa lo elimina.', 'Peroxisoma', null, 'Origen no endosimbiótico: nace del RE.'],
    ['Aquí ocurre la glucólisis y empiezan a fabricarse todas las proteínas, en ribosomas libres.', 'Citosol', null, 'Es más de la mitad del volumen de un hepatocito.'],
    ['Plasto sin clorofila de las plántulas que crecen en oscuridad.', 'Etioplasto', PLAST, 'Con luz se convierte en cloroplasto.'],
    ['Plasto que almacena almidón, por ejemplo en la patata o en la raíz.', 'Amiloplasto', PLAST, 'Amilo- = almidón.'],
    ['Plasto con carotenoides que da color a flores y frutos, como el tomate maduro.', 'Cromoplasto', PLAST, 'Cromo- = color.'],
    ['Plasto sin diferenciar de los meristemos, del que derivan todos los demás.', 'Proplasto', PLAST, 'Pro- = antes: es el precursor.'],
    ['Peroxisoma de las semillas que convierte las grasas en azúcares (ciclo del glioxilato).', 'Glioxisoma', ['Glioxisoma', 'Lisosoma', 'Amiloplasto', 'Vacuola', 'Cromoplasto'], 'Los animales no tienen glioxisomas: no pueden convertir grasas en azúcares.'],
  ];
  const nextOrg = bag(ORG);
  G.organulo = { t: '¿Qué orgánulo es?', d: 'Una descripción y cuatro candidatos.', make() {
    const [d, ans, pool, why] = nextOrg();
    const m = mc(ans, (pool || ORGS).filter(n => n !== ans));
    return { q: d, kind: 'mc', o: m.o, a: m.a, s: [ans + '. ' + why] };
  } };

  /* ---------- ¿Adónde va esta proteína? [proteína, destino, explicación] ---------- */
  const DEST = ['Se queda en el citosol', 'Núcleo', 'Entra en el RE y sigue la vía secretora', 'Lisosoma', 'Queda en una membrana (transmembrana)', 'Peroxisoma', 'Mitocondria'];
  const PROT = [
    ['No tiene ninguna señal de distribución.', 0, 'Sin señal, termina de fabricarse en un ribosoma libre y se queda en el citosol.'],
    ['Es una enzima de la glucólisis.', 0, 'La glucólisis ocurre en el citosol: sus enzimas no llevan señal.'],
    ['Lleva una NLS (secuencia de localización nuclear).', 1, 'Las importinas reconocen la NLS y la llevan por el poro; Ran-GTP aporta la energía.'],
    ['Es una histona recién fabricada.', 1, 'Las histonas forman los nucleosomas, así que tienen que entrar en el núcleo por los poros.'],
    ['Es una proteína ribosómica que debe montarse con el ARNr.', 1, 'Las proteínas ribosómicas se fabrican en el citosol y entran al núcleo para ensamblarse en el nucléolo.'],
    ['Empieza con 8 o más aminoácidos hidrófobos y no tiene ninguna otra señal.', 2, 'La SRP la lleva al RE; sin más señales, viaja RE → Golgi → vesículas de secreción.'],
    ['Es un anticuerpo que una célula va a secretar.', 2, 'Las proteínas de secreción se fabrican en el RE rugoso y salen por la vía secretora.'],
    ['Entra en el RE y en el Golgi recibe manosa-6-fosfato.', 3, 'El receptor de M6P de la red trans la empaqueta en vesículas hacia los endosomas y el lisosoma.'],
    ['Es una hidrolasa ácida (enzima digestiva) que entra en el RE rugoso.', 3, 'Las hidrolasas ácidas se marcan con manosa-6-fosfato en el Golgi y acaban en los lisosomas.'],
    ['Tiene una señal de RE y, más adelante, una secuencia de detención de la transferencia.', 4, 'La secuencia de detención, hidrófoba, se queda en la bicapa: la proteína queda anclada en la membrana.'],
    ['Es un receptor que debe quedar en la membrana plasmática.', 4, 'Se inserta en la membrana del RE y llega a la superficie en vesículas, sin salir nunca de la bicapa.'],
    ['Ya plegada, lleva una señal de solo 3 aminoácidos en su extremo final.', 5, 'Los peroxisomas importan proteínas plegadas con una señal corta de 3 aminoácidos.'],
    ['Es la catalasa, la enzima que elimina el H₂O₂.', 5, 'Trabaja en los peroxisomas, adonde entra ya plegada gracias a su señal de 3 aminoácidos.'],
    ['Es una proteína de la cadena respiratoria codificada en el núcleo.', 6, 'Más del 95 % de las proteínas mitocondriales se fabrican en el citosol y entran por translocadores.'],
  ];
  const nextProt = bag(PROT);
  G.destino = { t: '¿Adónde va esta proteína?', d: 'Piensa en su señal de distribución.', make() {
    const [d, k, why] = nextProt();
    const m = mc(DEST[k], DEST.filter((_, i) => i !== k));
    return { q: 'Una proteína recién fabricada en el citosol: ' + d.charAt(0).toLowerCase() + d.slice(1), kind: 'mc', o: m.o, a: m.a, s: [DEST[k] + '. ' + why] };
  } };

  /* ---------- Datos numéricos: [pregunta, correcta, [incorrectas], comentario] ---------- */
  const mkDatos = (list, t) => {
    const next = bag(list);
    return { t: t, d: 'Los números que más se olvidan.', make() {
      const [q, c, w, why] = next();
      const m = mc(c, w);
      return { q: q, kind: 'mc', o: m.o, a: m.a, s: [why || ('Respuesta: ' + c + '.')] };
    } };
  };
  G.datos3 = mkDatos([
    ['¿Cuántos poros tiene un núcleo típico?', '3000–4000', ['30–40', '300 000', '10–20'], 'Unos 40–60 poros por µm² de envoltura.'],
    ['¿Qué diámetro tiene un poro nuclear?', '≈ 120 nm', ['≈ 1,2 nm', '≈ 12 µm', '≈ 5 nm'], 'Lo forman unas 30 nucleoporinas con simetría de 8.'],
    ['¿Hasta qué tamaño pasan las moléculas por el poro por transporte pasivo?', '≈ 40 kDa', ['≈ 4 kDa', '≈ 400 kDa', 'Cualquier tamaño'], 'Las mayores necesitan importinas o exportinas.'],
    ['¿Cuántas macromoléculas atraviesan un poro por segundo?', '≈ 1000', ['≈ 10', '≈ 1', '≈ 1 000 000'], 'En los dos sentidos.'],
    ['¿Cuántas nucleoporinas forman el complejo del poro?', '≈ 30', ['≈ 3', '≈ 300', '≈ 3000'], 'En una estructura octomérica.'],
    ['¿Cuántos aminoácidos tiene como mínimo la secuencia señal del RE?', '8, hidrófobos', ['3, en el extremo final', '8, hidrófilos', '80, cualesquiera'], 'La de 3 aminoácidos es la de los peroxisomas.'],
    ['¿Qué pH hay dentro de un lisosoma?', '≈ 5', ['≈ 7,2', '≈ 2', '≈ 9'], 'El citosol está a ≈ 7,2.'],
    ['¿Qué pH tiene el citosol?', '≈ 7,2', ['≈ 5', '≈ 2', '≈ 9'], 'Por eso las enzimas lisosomales apenas actúan si se escapan.'],
    ['¿Cuántas enzimas hidrolíticas contiene un lisosoma?', '≈ 40', ['≈ 4', '≈ 400', '≈ 4000'], 'Degradan proteínas, ácidos nucleicos, azúcares y lípidos.'],
    ['¿Qué parte del volumen celular puede ocupar la vacuola vegetal?', 'Hasta el 90 %', ['Hasta el 9 %', 'Hasta el 50 %', 'Hasta el 25 %'], 'Genera la presión de turgencia.'],
    ['¿Qué porcentaje del volumen de un hepatocito es citosol?', '≈ 54 %', ['≈ 22 %', '≈ 6 %', '≈ 90 %'], 'Las mitocondrias ocupan ≈ 22 %.'],
    ['¿Qué porcentaje del volumen de un hepatocito ocupan las mitocondrias?', '≈ 22 %', ['≈ 54 %', '≈ 1 %', '≈ 6 %'], 'Son unas 1700 por célula.'],
    ['¿Cuántas mitocondrias tiene un hepatocito?', '≈ 1700', ['≈ 17', '≈ 170 000', '1'], 'Frente a ≈ 400 peroxisomas y ≈ 300 lisosomas.'],
    ['¿Qué pre-ARNr da lugar a los ARNr 18S, 5,8S y 28S?', '45S', ['5S', '80S', '60S'], 'El 5S se fabrica aparte.'],
  ], 'Datos numéricos del Tema 3');
  G.datos4 = mkDatos([
    ['ATP netos de la glucólisis por glucosa', '2', ['26', '36', '0'], 'La respiración aerobia rinde unas 15 veces más.'],
    ['ATP que fabrica la ATP sintasa por glucosa, aproximadamente', '≈ 26', ['2', '≈ 260', '≈ 6'], 'Gracias al gradiente de H⁺ de la cadena respiratoria.'],
    ['Energía de la hidrólisis del ATP en la célula', '≈ −50 kJ/mol', ['≈ −5 kJ/mol', '≈ −500 kJ/mol', '≈ +50 kJ/mol'], 'Negativa: la reacción libera energía.'],
    ['Volumen del citoplasma ocupado por las mitocondrias', '≈ 20 %', ['≈ 2 %', '≈ 50 %', '≈ 80 %'], 'Más en los tejidos que gastan mucha energía.'],
    ['Diámetro de una mitocondria', '0,5–1 µm', ['5–10 µm', '0,5–1 nm', '50–100 µm'], 'Del tamaño de una bacteria: una pista de su origen.'],
    ['Tamaño máximo de lo que dejan pasar las porinas mitocondriales', '≈ 5000 Da', ['≈ 50 Da', '≈ 500 000 Da', 'Nada'], 'La membrana interna es mucho más selectiva.'],
    ['Subunidades de la ATP sintasa', 'Más de 23', ['2', '5', 'Más de 1000'], 'Rotor, tallos y cabeza catalítica.'],
    ['Proteínas que fabrica la propia mitocondria humana', '13', ['Más de 1000', 'Ninguna', 'La mitad de las que tiene'], 'Las demás (más del 95 %) vienen del núcleo.'],
    ['CO₂ que hay que fijar para obtener 1 G3P neto', '3', ['1', '6', '12'], 'Con 9 ATP y 6 NADPH.'],
    ['Gasto del ciclo de Calvin por cada 3 CO₂', '9 ATP y 6 NADPH', ['6 ATP y 9 NADPH', '3 ATP y 3 NADPH', '18 ATP y 12 NADPH'], '18 ATP y 12 NADPH es lo que cuesta una glucosa (6 CO₂).'],
    ['Velocidad de la Rubisco', '≈ 3 moléculas/s', ['≈ 3000 moléculas/s', '≈ 300 000 moléculas/s', '≈ 0,003 moléculas/s'], 'Por eso la planta fabrica tanta.'],
    ['Parte de la proteína del cloroplasto que puede ser Rubisco', 'Hasta el 50 %', ['≈ 5 %', '≈ 0,5 %', '≈ 95 %'], 'Es la proteína más abundante de la Tierra.'],
    ['¿Cuándo ocurrió la Gran Oxidación?', 'Hace ≈ 2400 millones de años', ['Hace ≈ 240 millones de años', 'Hace ≈ 24 000 años', 'Hace ≈ 4500 millones de años'], 'La provocaron las cianobacterias.'],
    ['Tamaño de un peroxisoma', '0,1–1 µm', ['1–10 µm', '10–100 µm', '1–10 nm'], 'Una sola membrana y sin ADN.'],
    ['Longitud de la señal de importación al peroxisoma', '3 aminoácidos', ['8 o más aminoácidos', '30 aminoácidos', 'No llevan señal'], 'En el extremo final de la proteína.'],
    ['Respiración aerobia frente a glucólisis', 'Unas 15 veces más ATP', ['El doble', 'Lo mismo', 'Unas 1000 veces más'], '2 ATP de la glucólisis frente a unos 30 en total.'],
    ['ATP que hidroliza una persona al día', 'Del orden de su propio peso', ['Unos gramos', 'Unos miligramos', 'El 1 % de su peso'], 'Se recicla sin parar: es una moneda, no una reserva.'],
  ], 'Datos numéricos del Tema 4');

  /* ---------- Balances (respuesta numérica) ---------- */
  G.balance = { t: 'Balances de energía', d: 'Responde con un número entero.', make() {
    const k = U.int(0, 5);
    if (k === 0) {
      const g = U.pick([1, 2, 3, 4, 5, 10]); const n = 3 * g;
      return { q: 'En el ciclo de Calvin se fijan ' + n + ' CO₂. ¿Cuántos gliceraldehído-3-fosfato (G3P) netos se obtienen?', kind: 'num', a: g, tol: 0, ad: g + ' G3P', s: ['Cada 3 CO₂ dan 1 G3P neto.', n + ' ÷ 3 = ' + g + ' G3P.'] };
    }
    if (k === 1) {
      const g = U.pick([1, 2, 3, 4, 5]); const atp = Math.random() < 0.5;
      return atp
        ? { q: '¿Cuántos ATP gasta el ciclo de Calvin para producir ' + g + ' G3P netos?', kind: 'num', a: 9 * g, tol: 0, ad: 9 * g + ' ATP', s: ['Cada G3P neto cuesta 3 CO₂, 9 ATP y 6 NADPH.', g + ' × 9 = ' + 9 * g + ' ATP.'] }
        : { q: '¿Cuántos NADPH gasta el ciclo de Calvin para producir ' + g + ' G3P netos?', kind: 'num', a: 6 * g, tol: 0, ad: 6 * g + ' NADPH', s: ['Cada G3P neto cuesta 3 CO₂, 9 ATP y 6 NADPH.', g + ' × 6 = ' + 6 * g + ' NADPH.'] };
    }
    if (k === 2) {
      const m = U.pick([1, 2, 3, 5]); const w = U.pick(['CO₂', 'ATP', 'NADPH']);
      const per = { 'CO₂': 6, 'ATP': 18, 'NADPH': 12 }[w];
      const gl = m === 1 ? 'una glucosa' : m + ' glucosas';
      return { q: '¿Cuántos ' + w + ' hacen falta en el ciclo de Calvin para fabricar ' + gl + '?', kind: 'num', a: per * m, tol: 0, ad: per * m + ' ' + w,
        s: ['Una glucosa tiene 6 C: son 2 G3P, es decir, 6 CO₂, 18 ATP y 12 NADPH.', m + ' × ' + per + ' = ' + per * m + ' ' + w + '.'] };
    }
    if (k === 3) {
      const m = U.pick([1, 2, 3, 4, 10]);
      return { q: '¿Cuántos ATP netos da la glucólisis de ' + (m === 1 ? 'una glucosa' : m + ' glucosas') + '?', kind: 'num', a: 2 * m, tol: 0, ad: 2 * m + ' ATP', s: ['La glucólisis rinde 2 ATP por glucosa.', m + ' × 2 = ' + 2 * m + ' ATP.'] };
    }
    if (k === 4) {
      const m = U.pick([1, 2, 3, 5]);
      return { q: 'Aproximadamente, ¿cuántos ATP fabrica la ATP sintasa con ' + (m === 1 ? 'una glucosa' : m + ' glucosas') + ' oxidadas en la mitocondria?', kind: 'num', a: 26 * m, tol: 0, ad: '≈ ' + 26 * m + ' ATP', s: ['La ATP sintasa fabrica ≈ 26 ATP por glucosa.', m + ' × 26 = ' + 26 * m + ' ATP.'] };
    }
    const m = U.pick([1, 2, 4, 10]);
    return { q: 'La respiración aerobia rinde unas 15 veces más ATP que la glucólisis sola. ¿Cuántos ATP se obtienen en total, aproximadamente, con ' + (m === 1 ? 'una glucosa' : m + ' glucosas') + '?', kind: 'num', a: 30 * m, tol: 0, ad: '≈ ' + 30 * m + ' ATP',
      s: ['Glucólisis: 2 ATP por glucosa; 15 veces más son ≈ 30 ATP por glucosa.', m + ' × 30 = ' + 30 * m + ' ATP.'] };
  } };


  /* ===================================================================== */
  /*  GENERADORES DE LOS TEMAS 5–12                                         */
  /* ===================================================================== */
  // Preguntas de opción múltiple a partir de [pregunta, correcta, [incorrectas], explicación].
  const mkPick = (list, t, d) => {
    const next = bag(list);
    return { t: t, d: d || 'Elige la opción correcta.', make() {
      const [q, c, w, why] = next();
      const m = mc(c, w);
      return { q: q, kind: 'mc', o: m.o, a: m.a, s: [c + '. ' + (why || '')] };
    } };
  };
  const sup = v => String(v).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  const fmtNum = x => String(Math.round(x * 1000) / 1000).replace('.', ',');

  VF[5] = [
    ['Los microtúbulos son los filamentos más gruesos del citoesqueleto (25 nm).', true, 'Microtúbulos 25 nm, intermedios 10 nm, actina 8 nm.'],
    ['El GTP de la tubulina se hidroliza en la α-tubulina.', false, 'Se hidroliza en la β-tubulina, ya dentro del microtúbulo.'],
    ['Si un microtúbulo pierde su caperuza de GTP, sufre una catástrofe.', true, 'La tubulina-GDP se curva y el microtúbulo se despolimeriza rápidamente.'],
    ['Las dineínas transportan cargas hacia el extremo + de los microtúbulos.', false, 'Las dineínas van hacia el extremo − (retrógrado); las cinesinas hacia el +.'],
    ['El axonema de cilios y flagelos tiene una estructura 9 × 2 + 2.', true, 'Nueve dobletes periféricos y dos microtúbulos centrales, movidos por dineína.'],
    ['Al contraerse el músculo se acorta la banda A.', false, 'La banda A (longitud de la miosina) no cambia; se acortan la I y la H.'],
    ['Los filamentos intermedios tienen polaridad, como la actina.', false, 'El tetrámero es antiparalelo: los intermedios no tienen polaridad.'],
    ['Los filamentos intermedios no tienen proteínas motoras.', true, 'Su función es estructural: resistencia mecánica.'],
    ['Las láminas nucleares son filamentos intermedios.', true, 'Forman la lámina nuclear de todas las células animales.'],
    ['La ciclosis de las células vegetales se frena con cadmio.', true, 'Por eso sirve como indicador rápido de toxicidad.'],
    ['La reptación de un fibroblasto depende de la polimerización de actina y de las integrinas.', true, 'Empuja con actina, se agarra con integrinas y se contrae con miosina.'],
    ['Las plantas tienen abundantes filamentos intermedios.', false, 'Los filamentos intermedios solo están en animales.'],
  ];
  VF[6] = [
    ['La unión hermética es la más apical de una célula epitelial.', true, 'Debajo están la banda de adhesión y los desmosomas.'],
    ['Las cadherinas dependen del Ca²⁺.', true, 'Sin Ca²⁺ pierden la rigidez y no se unen.'],
    ['Los desmosomas se anclan a filamentos de actina.', false, 'Se anclan a filamentos intermedios; la banda de adhesión es la que se une a actina.'],
    ['Los hemidesmosomas usan integrinas.', true, 'Unen la célula a la laminina de la lámina basal y por dentro a queratina.'],
    ['Las uniones gap dejan pasar proteínas grandes.', false, 'Solo pasan iones y moléculas de hasta ~1 kDa.'],
    ['Un conexón está formado por 6 conexinas.', true, 'Dos conexones alineados forman el canal.'],
    ['El colágeno resiste sobre todo la compresión.', false, 'El colágeno resiste la tracción; los GAG y proteoglucanos, la compresión.'],
    ['Las hormonas esteroideas tienen receptores intracelulares.', true, 'Atraviesan la membrana y regulan genes.'],
    ['Los receptores acoplados a canal iónico dan las respuestas más lentas.', false, 'Son los más rápidos (milisegundos).'],
    ['El AMPc activa la PKA.', true, 'Lo produce la adenilato ciclasa a partir de ATP.'],
    ['Un antagonista activa el receptor igual que la señal natural.', false, 'Eso es un agonista; el antagonista lo bloquea.'],
    ['El ácido abscísico cierra los estomas en la sequía.', true, 'Es la hormona vegetal del estrés hídrico.'],
    ['Los plasmodesmos tienen un desmotúbulo derivado del RE.', true, 'Conectan el RE de las células vegetales vecinas.'],
  ];
  VF[7] = [
    ['La interfase es un periodo de reposo celular.', false, 'En la interfase la célula crece, replica su ADN (S) y se prepara.'],
    ['El ADN se replica en la fase S.', true, 'G1 → S (replicación) → G2 → M.'],
    ['El punto de control G2/M comprueba que el ADN se ha replicado.', true, 'Y que el entorno es favorable.'],
    ['Las cromátidas hermanas se separan en la metafase.', false, 'Se alinean en la metafase y se separan en la anafase.'],
    ['La envoltura nuclear se rompe en la prometafase.', true, 'Así los microtúbulos alcanzan los cinetocoros.'],
    ['Los microtúbulos astrales se unen a los cinetocoros.', false, 'Los que se unen a los cinetocoros son los cinetocóricos; los astrales irradian hacia fuera.'],
    ['La citocinesis vegetal usa un anillo contráctil.', false, 'Usa el fragmoplasto y vesículas del Golgi que forman una nueva pared.'],
    ['En la meiosis I se separan los cromosomas homólogos.', true, 'En la meiosis II se separan las cromátidas hermanas.'],
    ['Los complejos ciclina-Cdk fosforilan proteínas diana.', true, 'Son el sistema de control del ciclo.'],
  ];
  VF[8] = [
    ['Un alelo es la posición de un gen en el cromosoma.', false, 'Esa es la definición de locus; un alelo es una variante de un gen.'],
    ['El trigo harinero es hexaploide.', true, '6n = 42, con n = 7.'],
    ['Los zánganos de las abejas son haploides.', true, 'Salen de óvulos sin fecundar.'],
    ['Cuantos más cromosomas, más complejo es el organismo.', false, 'El perro tiene 78 y el humano 46; un helecho llega a ~1260.'],
    ['Un humano puede formar 2²³ tipos de gametos sin contar la recombinación.', true, '2²³ = 8 388 608.'],
    ['La mitosis produce cuatro células distintas.', false, 'Esa es la meiosis; la mitosis da dos células idénticas.'],
    ['La reproducción asexual genera mucha variabilidad.', false, 'Produce clones; la variabilidad viene de la reproducción sexual.'],
    ['El cariotipo humano tiene 22 pares de autosomas y un par sexual.', true, '2n = 46.'],
    ['Una trisomía es un caso de aneuploidía.', true, 'Hay un cromosoma de más (2n + 1).'],
  ];
  VF['9a'] = [
    ['Griffith demostró que el principio transformante es el ADN.', false, 'Griffith descubrió el principio transformante; Avery, MacLeod y McCarty demostraron que era el ADN.'],
    ['En el experimento de Hershey y Chase, el ³²P entró en la bacteria.', true, 'El fósforo marca el ADN, que es lo que entra.'],
    ['Las purinas tienen un solo anillo.', false, 'Las purinas (A, G) tienen dos anillos; las pirimidinas (C, T, U), uno.'],
    ['El ARN tiene ribosa y uracilo.', true, 'El ADN tiene desoxirribosa y timina.'],
    ['En un ADN bicatenario A + G = T + C.', true, 'Purinas = pirimidinas (Chargaff).'],
    ['El %GC es igual en todas las especies.', false, 'Varía entre especies, aunque es constante dentro de una.'],
    ['El par G-C tiene dos puentes de hidrógeno.', false, 'G≡C tiene tres; A=T tiene dos.'],
    ['Las dos cadenas del ADN son antiparalelas.', true, 'Una va 5′→3′ y la otra 3′→5′.'],
    ['La foto 51 indicaba 10 pares de bases por vuelta.', true, '3,4 nm por vuelta ÷ 0,34 nm por base = 10.'],
    ['La doble hélice del ADN es levógira.', false, 'Es dextrógira.'],
  ];
  VF['9b'] = [
    ['Meselson y Stahl demostraron que la replicación es conservativa.', false, 'Es semiconservativa: tras una generación todo el ADN era híbrido.'],
    ['La ADN polimerasa puede empezar una cadena sin cebador.', false, 'Necesita un cebador con un 3′-OH libre (de ARN en la célula).'],
    ['La ADN polimerasa sintetiza en sentido 5′→3′.', true, 'Añade nucleótidos al extremo 3′-OH.'],
    ['Los orígenes de replicación son ricos en A-T.', true, 'A-T tiene solo dos puentes de H y se abre más fácilmente.'],
    ['La cadena retrasada se sintetiza en fragmentos de Okazaki.', true, 'Unos 1000–2000 nt en bacterias y 100–200 en eucariotas.'],
    ['La primasa fabrica cebadores de ADN.', false, 'Fabrica cebadores de ARN.'],
    ['La ligasa une los fragmentos de Okazaki.', true, 'Sella el último enlace fosfodiéster.'],
    ['La actividad de corrección de pruebas es una exonucleasa 5′→3′.', false, 'Es una exonucleasa 3′→5′.'],
    ['Las bacterias tienen muchos orígenes de replicación por cromosoma.', false, 'El cromosoma bacteriano tiene un único origen.'],
    ['La Taq polimerasa corrige sus errores.', false, 'No tiene actividad 3′→5′: comete más errores.'],
    ['La telomerasa lleva su propio molde de ARN.', true, 'Así alarga los telómeros.'],
  ];
  VF['9c'] = [
    ['El ARNm tiene la misma secuencia que la cadena molde, cambiando T por U.', false, 'Es igual a la cadena codificante; es complementario a la molde.'],
    ['La ARN polimerasa no necesita cebador.', true, 'Puede empezar de cero.'],
    ['El factor σ reconoce el promotor bacteriano.', true, 'Reconoce las cajas −35 y −10.'],
    ['La ARN polimerasa II fabrica los ARNt.', false, 'Los ARNt los fabrica la III; la II fabrica los ARNm.'],
    ['La caperuza 5′ es una 7-metilguanosina.', true, 'Unida por un enlace 5′-5′.'],
    ['Los intrones permanecen en el ARNm maduro.', false, 'Se eliminan en el splicing; quedan los exones.'],
    ['En procariotas la transcripción y la traducción están acopladas.', true, 'No hay núcleo que las separe.'],
    ['Los ARNm eucariotas suelen ser policistrónicos.', false, 'Son monocistrónicos; los policistrónicos son típicos de los operones bacterianos.'],
    ['La cola poli-A se añade tras la señal AAUAAA.', true, 'Unas 200 adeninas, sin molde.'],
    ['El splicing alternativo permite obtener varias proteínas de un gen.', true, 'Combinando los exones de formas distintas.'],
  ];
  VF['9d'] = [
    ['El código genético es degenerado.', true, 'Varios codones pueden codificar el mismo aminoácido.'],
    ['Un codón puede codificar dos aminoácidos distintos.', false, 'El código no es ambiguo.'],
    ['El triptófano tiene un solo codón.', true, 'UGG; también la metionina (AUG).'],
    ['UAG es un codón de inicio.', false, 'UAG es de parada; el de inicio es AUG.'],
    ['El ribosoma eucariota es 80S.', true, 'Subunidades 40S y 60S.'],
    ['El enlace peptídico lo cataliza una proteína del ribosoma.', false, 'Lo cataliza el ARNr: el ribosoma es una ribozima.'],
    ['El aminoacil-ARNt entra por el sitio A.', true, 'La cadena creciente está en el P y el ARNt vacío sale por el E.'],
    ['Las proteínas se sintetizan del extremo C-terminal al N-terminal.', false, 'Del N-terminal al C-terminal.'],
    ['Las tetraciclinas actúan sobre la subunidad 30S.', true, 'Impiden la entrada del aminoacil-ARNt.'],
    ['La metilación del ADN es una regulación a nivel de cromatina.', true, 'Suele silenciar genes.'],
  ];
  VF[10] = [
    ['Una mutación somática se transmite a la descendencia.', false, 'Solo las germinales se heredan.'],
    ['Una mutación sinónima no cambia el aminoácido.', true, 'Gracias a la degeneración del código.'],
    ['La deleción de tres nucleótidos cambia la pauta de lectura.', false, 'Quita un aminoácido; la pauta se mantiene.'],
    ['La inserción de un nucleótido cambia la pauta de lectura.', true, 'Todos los codones siguientes cambian.'],
    ['La luz UV produce dímeros de timina.', true, 'Dos T vecinas quedan unidas.'],
    ['Las radiaciones ionizantes causan roturas de doble cadena.', true, 'Son las lesiones más peligrosas.'],
    ['La desaminación de la citosina produce timina.', false, 'Produce uracilo.'],
    ['Los transposones los descubrió Barbara McClintock en el maíz.', true, 'Nobel en 1983.'],
    ['La mayoría de las lesiones del ADN acaban en mutación.', false, 'Menos de 1 de cada 1000: casi todas se reparan.'],
    ['A → G es una transversión.', false, 'Purina por purina: transición.'],
    ['La enfermedad de Huntington se debe a una expansión de CAG.', true, 'Con 37 o más repeticiones.'],
  ];
  VF[11] = [
    ['Las enzimas de restricción reconocen secuencias palindrómicas.', true, 'De 4 a 8 pb.'],
    ['EcoRI produce extremos romos.', false, 'Produce extremos cohesivos (G↓AATTC); NaeI los produce romos.'],
    ['Un plásmido vector necesita un marcador de selección.', true, 'Por ejemplo, un gen de resistencia a un antibiótico.'],
    ['La insulina fue el primer fármaco recombinante.', true, 'Producida en E. coli en 1982.'],
    ['Agrobacterium transfiere el plásmido Ti entero a la planta.', false, 'Solo transfiere el T-DNA.'],
    ['El maíz Bt lleva genes de Bacillus thuringiensis.', true, 'Las proteínas Cry, tóxicas para larvas.'],
    ['En la UE se cultivan comercialmente muchos transgénicos.', false, 'Solo el maíz MON810, sobre todo en España.'],
    ['La Directiva 2001/18/CE regula la liberación de OMG al medio.', true, 'La 2009/41/CE regula el uso confinado.'],
    ['La carne de animales alimentados con piensos transgénicos se etiqueta como OMG.', false, 'No hay obligación de etiquetarla.'],
    ['Hay microorganismos transgénicos comercializados para biorremediación.', false, 'A fecha de 2026, ninguno.'],
  ];
  VF[12] = [
    ['AA × aa da una F1 toda Aa.', true, 'Primera ley: uniformidad.'],
    ['Aa × Aa da una proporción fenotípica 1 : 2 : 1.', false, 'La genotípica es 1 : 2 : 1; la fenotípica, 3 : 1.'],
    ['El cruce de prueba se hace con un homocigoto recesivo.', true, 'Así se ve qué gametos forma el otro.'],
    ['AaBb forma 4 tipos de gametos.', true, 'AB, Ab, aB y ab.'],
    ['En el χ², los grados de libertad son el número de clases.', false, 'Son el número de clases menos 1.'],
    ['Un χ² menor que el valor crítico demuestra que la hipótesis es cierta.', false, 'Solo indica que no se rechaza.'],
    ['El χ² se puede calcular con porcentajes.', false, 'Siempre con números absolutos.'],
    ['Dos padres sanos con un hijo afectado indican herencia recesiva.', true, 'Los padres son portadores.'],
    ['En un carácter dominante, dos afectados pueden tener un hijo sano.', true, 'Si ambos son Aa, ¼ de los hijos son aa.'],
  ];
  G.vf5 = mkVF(VF[5]); G.vf6 = mkVF(VF[6]); G.vf7 = mkVF(VF[7]); G.vf8 = mkVF(VF[8]);
  G.vf9a = mkVF(VF['9a']); G.vf9b = mkVF(VF['9b']); G.vf9c = mkVF(VF['9c']); G.vf9d = mkVF(VF['9d']);
  G.vf10 = mkVF(VF[10]); G.vf11 = mkVF(VF[11]); G.vf12 = mkVF(VF[12]);
  G.vfgen = mkVF([].concat(VF[8], VF['9a'], VF['9b'], VF['9c'], VF['9d'], VF[10], VF[11], VF[12]), 'Verdadero o falso (bloque de Genética)');

  /* ---------- Tema 5: ¿qué filamento es? ---------- */
  const FIL = ['Microtúbulo', 'Filamento de actina', 'Filamento intermedio'];
  G.filamento = mkPick([
    ['Cilindro hueco de 25 nm con 13 protofilamentos.', 'Microtúbulo', FIL, 'De heterodímeros de α/β-tubulina.'],
    ['Hélice de 8 nm formada por dos protofilamentos.', 'Filamento de actina', FIL, 'Es el más fino.'],
    ['Fibra de 10 nm sin polaridad ni motores.', 'Filamento intermedio', FIL, 'Se ensambla a partir de tetrámeros escalonados.'],
    ['Forma el huso mitótico.', 'Microtúbulo', FIL, 'Microtúbulos cinetocóricos, interpolares y astrales.'],
    ['Forma el anillo contráctil de la citocinesis animal.', 'Filamento de actina', FIL, 'Junto a la miosina II.'],
    ['Forma la lámina nuclear.', 'Filamento intermedio', FIL, 'Láminas nucleares.'],
    ['Raíl para cinesinas y dineínas.', 'Microtúbulo', FIL, 'Transporte de larga distancia, por ejemplo en axones.'],
    ['Raíl para las miosinas.', 'Filamento de actina', FIL, 'Contracción y transporte de corta distancia.'],
    ['Forma el eje de las microvellosidades.', 'Filamento de actina', FIL, 'Haces paralelos de actina.'],
    ['Las queratinas de la piel son de este tipo.', 'Filamento intermedio', FIL, 'También vimentina y neurofilamentos.'],
    ['Forma el axonema 9 × 2 + 2.', 'Microtúbulo', FIL, 'Cilios y flagelos.'],
    ['Su subunidad une ATP.', 'Filamento de actina', FIL, 'Entra actina-ATP y sale actina-ADP.'],
    ['Su subunidad une GTP.', 'Microtúbulo', FIL, 'La β-tubulina hidroliza el GTP.'],
    ['Se regula por fosforilación y no une nucleótidos.', 'Filamento intermedio', FIL, 'Por ejemplo, las láminas en la mitosis.'],
    ['Solo existe en células animales.', 'Filamento intermedio', FIL, 'Las plantas no tienen filamentos intermedios.'],
    ['Lo nuclea el anillo de γ-tubulina del centrosoma.', 'Microtúbulo', FIL, 'Su extremo − queda anclado al centrosoma.'],
  ], '¿Qué filamento es?', 'Microtúbulo, actina o intermedio.');

  /* ---------- Tema 6: uniones y señales ---------- */
  const UNI = ['Unión hermética', 'Banda de adhesión', 'Desmosoma', 'Contacto focal', 'Hemidesmosoma', 'Unión gap', 'Plasmodesmo'];
  G.unionGen = mkPick([
    ['Claudinas y ocludina; impide el paso entre células.', 'Unión hermética', UNI, 'Funciones de sello y de valla.'],
    ['Cadherinas unidas a un haz de actina y miosina, en cinturón.', 'Banda de adhesión', UNI, 'Pliega epitelios (tubo neural).'],
    ['Unión puntual célula-célula con desmogleína y filamentos intermedios.', 'Desmosoma', UNI, 'Su destrucción causa el pénfigo.'],
    ['Integrinas unidas a actina; abunda en células que migran.', 'Contacto focal', UNI, 'Une la célula a la matriz.'],
    ['Une la base del epitelio a la lámina basal con integrinas y queratina.', 'Hemidesmosoma', UNI, 'Parece medio desmosoma pero usa integrinas.'],
    ['Conexones de 6 conexinas; acopla eléctricamente el corazón.', 'Unión gap', UNI, 'Pasan moléculas de hasta ~1 kDa.'],
    ['Canal a través de la pared vegetal con desmotúbulo.', 'Plasmodesmo', UNI, 'Mide 20–40 nm.'],
    ['Forma la barrera hematoencefálica.', 'Unión hermética', UNI, 'En el endotelio de los capilares cerebrales.'],
    ['Permite el transporte vectorial de glucosa en el intestino.', 'Unión hermética', UNI, 'Separa el simportador apical del transportador basal.'],
    ['Por ella se extienden los virus vegetales.', 'Plasmodesmo', UNI, 'Conecta los citoplasmas de células vecinas.'],
  ], '¿Qué unión es?', 'Una descripción y cuatro candidatas.');
  const SEN = ['Endocrina', 'Paracrina', 'Sináptica', 'Dependiente de contacto'];
  const unionPick = G.unionGen;
  const senalPick = mkPick([
    ['La insulina viaja por la sangre hasta el músculo.', 'Endocrina', SEN, 'Hormonas por la sangre a todo el cuerpo.'],
    ['Un factor de crecimiento actúa sobre células vecinas.', 'Paracrina', SEN, 'Señal local.'],
    ['La acetilcolina pasa de una neurona a un músculo.', 'Sináptica', SEN, 'Neurotransmisor en la sinapsis química.'],
    ['Una proteína anclada en la membrana de una célula activa a su vecina durante el desarrollo.', 'Dependiente de contacto', SEN, 'La señal no se libera.'],
    ['La histamina liberada en una herida dilata los vasos cercanos.', 'Paracrina', SEN, 'Mediador local.'],
    ['El cortisol de la glándula suprarrenal llega a todo el cuerpo.', 'Endocrina', SEN, 'Hormona esteroidea.'],
  ], '');
  const RECS = ['Canal iónico', 'Acoplado a proteína G', 'Acoplado a enzima', 'Receptor intracelular'];
  const recPick = mkPick([
    ['Responde en milisegundos abriéndose y dejando pasar iones.', 'Canal iónico', RECS, 'Como el receptor de acetilcolina del músculo.'],
    ['El receptor de la adrenalina, que activa la adenilato ciclasa.', 'Acoplado a proteína G', RECS, 'GPCR: respuesta en segundos.'],
    ['El receptor de la insulina, con actividad quinasa.', 'Acoplado a enzima', RECS, 'Respuesta en minutos u horas.'],
    ['El receptor del estradiol, que regula genes.', 'Receptor intracelular', RECS, 'Las hormonas esteroideas atraviesan la membrana.'],
  ], '');
  G.unionGen = { t: 'Uniones y señales', d: 'Uniones celulares, tipos de señal y receptores.', make() {
    const r = Math.random();
    return (r < 0.55 ? unionPick : r < 0.8 ? senalPick : recPick).make();
  } };

  /* ---------- Tema 7: fases ---------- */
  const FAS = ['G1', 'S', 'G2', 'Profase', 'Prometafase', 'Metafase', 'Anafase', 'Telofase', 'Citocinesis'];
  G.faseGen = mkPick([
    ['Se replica el ADN.', 'S', FAS, 'Fase S de la interfase.'],
    ['Al final de esta fase está el punto de control de inicio.', 'G1', FAS, '¿Es el entorno favorable?'],
    ['Al final de esta fase se comprueba que el ADN está replicado.', 'G2', FAS, 'Punto de control G2/M.'],
    ['Los cromosomas se condensan y se forma el huso, con la envoltura intacta.', 'Profase', FAS, 'Primera fase de la mitosis.'],
    ['Se fragmenta la envoltura y los cinetocoros se unen al huso.', 'Prometafase', FAS, 'Los cromosomas empiezan a moverse.'],
    ['Los cromosomas se alinean en el ecuador del huso.', 'Metafase', FAS, 'Placa metafásica.'],
    ['Se separan las cromátidas hermanas hacia los polos.', 'Anafase', FAS, 'Antes se comprueba que todos están unidos al huso.'],
    ['Se rehace la envoltura nuclear y los cromosomas se descondensan.', 'Telofase', FAS, 'Última fase de la mitosis.'],
    ['El anillo contráctil divide el citoplasma.', 'Citocinesis', FAS, 'En plantas, el fragmoplasto.'],
  ], '¿En qué fase ocurre?', 'Ciclo celular y mitosis.');

  /* ---------- Tema 8: gametos y ploidía (numérico) ---------- */
  const potencia = { 1: 2, 2: 4, 3: 8, 4: 16, 5: 32, 6: 64, 7: 128, 8: 256, 9: 512, 10: 1024 };
  G.gametosGen = { t: 'Gametos y ploidía', d: 'Responde con un número entero.', make() {
    const k = U.int(0, 2);
    if (k === 0) {
      const n = U.int(2, 10);
      return { q: 'Un organismo tiene 2n = ' + 2 * n + '. ¿Cuántos tipos de gametos distintos puede formar por segregación independiente (sin recombinación)?', kind: 'num', a: potencia[n], tol: 0, ad: '2' + sup(n) + ' = ' + potencia[n],
        s: ['n = ' + 2 * n + ' / 2 = ' + n + ' pares.', 'Gametos = 2ⁿ = 2' + sup(n) + ' = ' + potencia[n] + '.'] };
    }
    if (k === 1) {
      const genes = U.int(2, 6); const het = U.int(1, genes);
      const L = 'ABCDEF'.slice(0, genes).split('');
      const het0 = U.shuffle(L.slice()).slice(0, het);
      const gt = L.map(c => het0.includes(c) ? c + c.toLowerCase() : (Math.random() < 0.5 ? c + c : c.toLowerCase() + c.toLowerCase())).join('');
      return { q: '¿Cuántos tipos de gametos distintos forma un individuo ' + gt + ' (genes independientes)?', kind: 'num', a: potencia[het] || 1, tol: 0, ad: String(potencia[het]),
        s: ['Solo cuentan los genes heterocigotos: ' + het0.sort().map(c => c + c.toLowerCase()).join(', ') + ' (' + het + ').', 'Gametos = 2' + sup(het) + ' = ' + potencia[het] + '.'] };
    }
    const sp = U.pick([['trigo harinero', 6, 7], ['trigo duro', 4, 7], ['patata', 4, 12], ['una planta triploide', 3, 8], ['una planta octoploide', 8, 7]]);
    const ask = U.pick(['somáticas', 'series']);
    return ask === 'somáticas'
      ? { q: 'En ' + sp[0] + ' (' + sp[1] + 'n, con n = ' + sp[2] + '), ¿cuántos cromosomas tienen las células somáticas?', kind: 'num', a: sp[1] * sp[2], tol: 0, ad: String(sp[1] * sp[2]), s: [sp[1] + ' series × ' + sp[2] + ' = ' + sp[1] * sp[2] + ' cromosomas.'] }
      : { q: 'Una especie tiene ' + sp[1] * sp[2] + ' cromosomas en sus células somáticas y n = ' + sp[2] + '. ¿Cuántas series cromosómicas tiene (qué ploidía)?', kind: 'num', a: sp[1], tol: 0, ad: sp[1] + 'n', s: [sp[1] * sp[2] + ' ÷ ' + sp[2] + ' = ' + sp[1] + ' series: es ' + sp[1] + 'n.'] };
  } };

  /* ---------- Secuencias ---------- */
  const COMP = { A: 'T', T: 'A', G: 'C', C: 'G', U: 'A' };
  const COMPR = { A: 'U', T: 'A', G: 'C', C: 'G', U: 'A' };
  const randSeq = (n, abc) => Array.from({ length: n }, () => U.pick(abc.split(''))).join('');
  const comp = s => s.split('').map(b => COMP[b]).join('');
  const rev = s => s.split('').reverse().join('');
  const toRNA = s => s.replace(/T/g, 'U');
  const codonsOf = s => s.match(/.{1,3}/g).join(' ');
  const CODE = {};
  (() => {
    const b = 'UCAG', aa = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
    const name = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'STOP' };
    let i = 0;
    for (const x of b) for (const y of b) for (const z of b) CODE[x + y + z] = name[aa[i++]];
  })();
  const SENSE = Object.keys(CODE).filter(c => CODE[c] !== 'STOP' && c !== 'AUG');
  const STOPS = ['UAA', 'UAG', 'UGA'];

  // Cadena complementaria / ARN de una secuencia.
  G.complGen = { t: 'Cadenas complementarias', d: 'Recuerda: complementaria y antiparalela; se escribe 5′→3′.', make() {
    const n = U.int(6, 9);
    const s = randSeq(n, 'ACGT');
    const k = U.int(0, 2);
    if (k === 0) {
      const c = rev(comp(s));
      const m = mc('5′-' + c + '-3′', ['5′-' + comp(s) + '-3′', '5′-' + rev(s) + '-3′', '5′-' + toRNA(c) + '-3′', '5′-' + s + '-3′']);
      return { q: 'Escribe en sentido 5′→3′ la cadena complementaria de 5′-' + s + '-3′.', kind: 'mc', o: m.o, a: m.a,
        s: ['Complementaria base a base: 3′-' + comp(s) + '-5′.', 'Dada la vuelta (5′→3′): <strong>5′-' + c + '-3′</strong>.'] };
    }
    if (k === 1) {
      const mol = comp(s); // molde 3'→5'
      const m = mc('5′-' + toRNA(s) + '-3′', ['5′-' + toRNA(mol) + '-3′', '5′-' + s + '-3′', '5′-' + rev(toRNA(s)) + '-3′', '3′-' + toRNA(s) + '-5′']);
      return { q: 'La cadena molde de un gen es 3′-' + mol + '-5′. ¿Cuál es el ARN transcrito?', kind: 'mc', o: m.o, a: m.a,
        s: ['El ARN es complementario a la molde y lleva U en vez de T.', '<strong>5′-' + toRNA(s) + '-3′</strong> (igual que la cadena codificante, 5′-' + s + '-3′, con U).'] };
    }
    const m = mc('5′-' + toRNA(s) + '-3′', ['5′-' + toRNA(comp(s)) + '-3′', '5′-' + rev(toRNA(comp(s))) + '-3′', '5′-' + s + '-3′']);
    return { q: 'La cadena codificante de un gen es 5′-' + s + '-3′. ¿Cuál es el ARNm?', kind: 'mc', o: m.o, a: m.a,
      s: ['El ARNm es igual que la cadena codificante cambiando T por U: <strong>5′-' + toRNA(s) + '-3′</strong>.'] };
  } };

  // Chargaff (numérico)
  G.chargaffGen = { t: 'Reglas de Chargaff', d: 'ADN bicatenario. Responde con un número (porcentaje).', make() {
    const a = U.int(10, 40);
    const g = 50 - a;
    const giv = U.pick(['A', 'T', 'G', 'C']);
    const v = { A: a, T: a, G: g, C: g };
    const ask = U.pick(['A', 'T', 'G', 'C'].filter(x => x !== giv));
    const pair = { A: 'T', T: 'A', G: 'C', C: 'G' };
    const steps = [pair[giv] + ' = ' + giv + ' = ' + v[giv] + ' %.', giv + ' + ' + pair[giv] + ' = ' + 2 * v[giv] + ' %, así que las otras dos suman ' + (100 - 2 * v[giv]) + ' %, ' + (50 - v[giv]) + ' % cada una.'];
    if (Math.random() < 0.2) {
      return { q: 'Un ADN bicatenario tiene un ' + (2 * g) + ' % de G + C. ¿Qué porcentaje de A tiene?', kind: 'num', a: a, tol: 0, ad: a + ' %', fmt: 'Escribe solo el número, sin %.', s: ['A + T = 100 − ' + 2 * g + ' = ' + 2 * a + ' %.', 'A = T = ' + a + ' %.'] };
    }
    return { q: 'Un ADN bicatenario tiene un ' + v[giv] + ' % de ' + giv + '. ¿Qué porcentaje de ' + ask + ' tiene?', kind: 'num', a: v[ask], tol: 0, ad: v[ask] + ' %', fmt: 'Escribe solo el número, sin %.', s: steps.concat([ask + ' = <strong>' + v[ask] + ' %</strong>.']) };
  } };

  /* ---------- Tema 9.1 ---------- */
  const ENZ = ['Helicasa', 'SSB', 'Topoisomerasa', 'Primasa', 'ADN polimerasa III', 'ADN polimerasa I', 'Ligasa', 'Telomerasa'];
  const replPick = mkPick([
    ['Rompe los puentes de hidrógeno y abre la doble hélice.', 'Helicasa', ENZ, 'Gasta ATP.'],
    ['Impiden que las cadenas sencillas se vuelvan a aparear.', 'SSB', ENZ, 'Proteínas de unión a cadena sencilla.'],
    ['Alivia la tensión de superenrollamiento por delante de la horquilla.', 'Topoisomerasa', ENZ, 'La girasa en bacterias.'],
    ['Fabrica el cebador de ARN.', 'Primasa', ENZ, 'Unos 10 nucleótidos.'],
    ['Sintetiza la mayor parte del ADN nuevo en bacterias.', 'ADN polimerasa III', ENZ, '~1000 nt/s, con pinza deslizante.'],
    ['Quita los cebadores de ARN y rellena el hueco con ADN.', 'ADN polimerasa I', ENZ, 'La que aisló Kornberg.'],
    ['Une los fragmentos de Okazaki.', 'Ligasa', ENZ, 'Forma el último enlace fosfodiéster.'],
    ['Alarga los extremos de los cromosomas lineales.', 'Telomerasa', ENZ, 'Con su propio molde de ARN.'],
  ], '');
  G.replGen = { t: 'Replicación', d: 'Enzimas de la horquilla y Meselson-Stahl.', make() {
    if (Math.random() < 0.6) return replPick.make();
    const g = U.int(1, 5); const tot = Math.pow(2, g);
    const ask = U.pick(['híbridas', 'ligeras', 'pesadas']);
    const val = ask === 'híbridas' ? 2 : ask === 'ligeras' ? tot - 2 : 0;
    return { q: 'Meselson y Stahl: una molécula de ADN con ¹⁵N en sus dos cadenas se replica ' + g + (g === 1 ? ' vez' : ' veces') + ' en medio con ¹⁴N. ¿Cuántas de las ' + tot + ' moléculas son ' + ask + '?', kind: 'num', a: val, tol: 0, ad: String(val),
      s: ['Tras ' + g + ' replicaciones hay 2' + sup(g) + ' = ' + tot + ' moléculas.', 'Las dos cadenas ¹⁵N originales nunca se pierden: quedan en 2 moléculas híbridas; el resto (' + (tot - 2) + ') son ligeras; ninguna es pesada.', 'Respuesta: <strong>' + val + '</strong>.'] };
  } };

  /* ---------- Tema 9.2 ---------- */
  const POL = ['ARN polimerasa I', 'ARN polimerasa II', 'ARN polimerasa III'];
  const PROC = ['Caperuza 5′', 'Splicing', 'Cola poli-A'];
  G.transcGen = { t: 'Transcripción', d: 'Polimerasas, procesamiento y cadenas.', make() {
    const r = U.int(0, 2);
    if (r === 0) {
      const [q, c, why] = U.pick([['ARNm', 'ARN polimerasa II', 'En el nucleoplasma.'], ['ARNt', 'ARN polimerasa III', 'También el ARNr 5S.'], ['ARNr 28S, 18S y 5,8S', 'ARN polimerasa I', 'En el nucléolo.'], ['ARNr 5S', 'ARN polimerasa III', 'Fuera del nucléolo.'], ['snARN del espliceosoma', 'ARN polimerasa II', 'La mayoría de los snARN.']]);
      const m = mc(c, POL);
      return { q: '¿Qué polimerasa eucariota transcribe el ' + q + '?', kind: 'mc', o: m.o, a: m.a, s: [c + '. ' + why] };
    }
    if (r === 1) {
      const [q, c, why] = U.pick([['Se añade una 7-metilguanosina unida 5′-5′.', 'Caperuza 5′', 'Protege el ARNm y permite que el ribosoma lo reconozca.'], ['Se eliminan secuencias que empiezan por GU y acaban en AG.', 'Splicing', 'Lo hace el espliceosoma.'], ['Se añaden unas 200 A tras la señal AAUAAA.', 'Cola poli-A', 'Da estabilidad.'], ['Lo realiza el espliceosoma.', 'Splicing', 'snARN + proteínas.'], ['Permite obtener varias proteínas de un mismo gen.', 'Splicing', 'Splicing alternativo.']]);
      const m = mc(c, PROC);
      return { q: '¿Qué paso del procesamiento es? ' + q, kind: 'mc', o: m.o, a: m.a, s: [c + '. ' + why] };
    }
    return G.complGen.make();
  } };

  /* ---------- Tema 9.3: traducción ---------- */
  const buildORF = n => {
    const cods = ['AUG'].concat(Array.from({ length: n }, () => U.pick(SENSE)), [U.pick(STOPS)]);
    return cods;
  };
  G.tradGen = { t: 'Traducir un ARNm', d: 'Busca el AUG y lee de 3 en 3 con la tabla del código.', make() {
    const n = U.int(2, 4);
    const cods = buildORF(n);
    const lead = randSeq(U.int(0, 2), 'CGU').replace(/AUG/g, 'CUG');
    const rna = lead + cods.join('');
    const pep = cods.slice(0, -1).map(c => CODE[c]);
    const right = pep.join('-');
    const shifted = (lead + cods.join('')).slice(lead.length + 1).match(/.{3}/g).map(c => CODE[c]).filter(x => x !== 'STOP').slice(0, n + 1).join('-');
    const wr = [pep.slice(1).join('-'), pep.concat([CODE[U.pick(SENSE)]]).join('-'), pep.slice().reverse().join('-'), shifted, pep.slice(0, -1).join('-')];
    const m = mc(right, wr.filter(x => x && x !== right));
    return { q: '¿Qué péptido codifica el ARNm 5′-' + rna + '-3′?', kind: 'mc', o: m.o, a: m.a,
      s: ['Desde el AUG, en codones: ' + cods.join(' ') + '.', cods.map(c => c + ' = ' + CODE[c]).join(' · ') + '.', 'Péptido: <strong>' + right + '</strong>.'] };
  } };
  G.codonGen = { t: 'Codones y anticodones', d: 'Código genético y apareamiento codón-anticodón.', make() {
    const r = U.int(0, 2);
    const c = U.pick(SENSE.concat(['AUG']));
    if (r === 0) {
      const aas = Array.from(new Set(Object.values(CODE)));
      const m = mc(CODE[c], aas.filter(a => a !== CODE[c]).sort(() => Math.random() - 0.5).slice(0, 5));
      return { q: '¿Qué codifica el codón ' + c + '?', kind: 'mc', o: m.o, a: m.a, s: [c + ' = <strong>' + CODE[c] + '</strong>.'] };
    }
    if (r === 1) {
      const ac = c.split('').map(b => COMPR[b]).join('');
      const m = mc('3′-' + ac + '-5′', ['3′-' + c + '-5′'].concat(ac === rev(ac) ? [] : ['5′-' + ac + '-3′']).concat(['3′-' + ac.replace(/U/g, 'T') + '-5′', '3′-' + rev(ac) + '-5′']));
      return { q: '¿Cuál es el anticodón (escrito 3′→5′) del ARNt que reconoce el codón 5′-' + c + '-3′?', kind: 'mc', o: m.o, a: m.a,
        s: ['El anticodón es complementario y antiparalelo al codón: <strong>3′-' + ac + '-5′</strong> (escrito 5′→3′: 5′-' + rev(ac) + '-3′).'] };
    }
    const n = Object.keys(CODE).filter(k => CODE[k] === CODE[c]).length;
    return { q: '¿Cuántos codones codifican ' + CODE[c] + ' (aminoácido de ' + c + ')?', kind: 'num', a: n, tol: 0, ad: String(n),
      s: ['Codones de ' + CODE[c] + ': ' + Object.keys(CODE).filter(k => CODE[k] === CODE[c]).join(', ') + '.', 'Total: <strong>' + n + '</strong>. ' + (n === 1 ? 'Solo Met y Trp tienen un único codón.' : 'El código es degenerado.')] };
  } };

  /* ---------- Tema 10: tipo de mutación ---------- */
  G.mutGen = { t: '¿Qué tipo de mutación es?', d: 'Compara el ARNm normal y el mutado.', make() {
    const n = U.int(3, 4);
    const cods = buildORF(n);
    const type = U.pick(['sub', 'sub', 'sub', 'del1', 'ins1', 'del3']);
    const OPTS = ['Sinónima', 'No sinónima', 'Sin sentido', 'Pérdida de parada', 'Cambio de pauta', 'Pierde un aminoácido (sin cambio de pauta)'];
    let mut, ans, why;
    if (type === 'sub') {
      for (let tries = 0; tries < 50; tries++) {
        const i = U.int(1, n + 1), p = U.int(0, 2);
        const b = U.pick('ACGU'.split('').filter(x => x !== cods[i][p]));
        const nc = cods[i].slice(0, p) + b + cods[i].slice(p + 1);
        const o = CODE[cods[i]], nw = CODE[nc];
        if (nc === 'AUG' && i > 0 && o === nw) continue;
        mut = cods.slice(); mut[i] = nc;
        if (o === nw) { ans = 'Sinónima'; why = cods[i] + ' → ' + nc + ': los dos codifican ' + o + '.'; }
        else if (nw === 'STOP') { ans = 'Sin sentido'; why = cods[i] + ' (' + o + ') → ' + nc + ' (STOP): la proteína se acorta.'; }
        else if (o === 'STOP') { ans = 'Pérdida de parada'; why = cods[i] + ' (STOP) → ' + nc + ' (' + nw + '): la proteína se alarga.'; }
        else { ans = 'No sinónima'; why = cods[i] + ' (' + o + ') → ' + nc + ' (' + nw + ').'; }
        break;
      }
    } else if (type === 'del3') {
      const i = U.int(1, n); mut = cods.slice(0, i).concat(cods.slice(i + 1));
      ans = 'Pierde un aminoácido (sin cambio de pauta)'; why = 'Faltan 3 nucleótidos (' + cods[i] + ', ' + CODE[cods[i]] + '): el resto de codones no cambia.';
    } else {
      const flat = cods.join(''); const pos = U.int(4, flat.length - 4);
      const s2 = type === 'del1' ? flat.slice(0, pos) + flat.slice(pos + 1) : flat.slice(0, pos) + U.pick('ACGU'.split('')) + flat.slice(pos);
      mut = s2.match(/.{1,3}/g);
      ans = 'Cambio de pauta'; why = (type === 'del1' ? 'Se ha perdido' : 'Se ha insertado') + ' 1 nucleótido: cambian todos los codones a partir de ese punto.';
    }
    const m = mc(ans, OPTS.filter(o => o !== ans));
    const tr = cs => { const out = []; for (const c of cs) { if (c.length < 3) break; const a = CODE[c]; out.push(a); if (a === 'STOP') break; } return out.join('-'); };
    return { q: 'ARNm normal: 5′-' + cods.join(' ') + '-3′<br>ARNm mutado: 5′-' + mut.join(' ') + '-3′<br>¿Qué tipo de mutación es?', kind: 'mc', o: m.o, a: m.a,
      s: ['Normal: ' + tr(cods) + '. Mutado: ' + tr(mut) + '.', why, '<strong>' + ans + '</strong>.'] };
  } };

  /* ---------- Tema 11 ---------- */
  const TOOL = ['Enzima de restricción', 'Ligasa', 'Plásmido', 'PCR', 'CRISPR-Cas9', 'Agrobacterium tumefaciens'];
  const ingPick = mkPick([
    ['Corta el ADN en una secuencia palindrómica concreta.', 'Enzima de restricción', TOOL, 'Por ejemplo EcoRI: G↓AATTC.'],
    ['Une dos fragmentos de ADN con extremos compatibles.', 'Ligasa', TOOL, 'Forma enlaces fosfodiéster.'],
    ['Vector circular con origen, marcador de selección y sitio de clonación.', 'Plásmido', TOOL, 'Se replica dentro de la bacteria.'],
    ['Copia millones de veces un fragmento de ADN.', 'PCR', TOOL, 'Con cebadores y Taq polimerasa.'],
    ['Un ARN guía lleva una nucleasa a cortar un punto exacto del genoma.', 'CRISPR-Cas9', TOOL, 'Edición génica.'],
    ['Transfiere el T-DNA de su plásmido Ti a las plantas.', 'Agrobacterium tumefaciens', TOOL, 'Con plásmidos desarmados se usa para hacer plantas transgénicas.'],
  ], '');
  G.ingGen = { t: 'Ingeniería genética', d: 'Herramientas, frecuencias de corte y fragmentos.', make() {
    const r = U.int(0, 2);
    if (r === 0) return ingPick.make();
    if (r === 1) {
      const L = U.pick([4, 6, 8]); const v = Math.pow(4, L);
      return { q: '¿Cada cuántos pares de bases aparece, por azar, la diana de una enzima de restricción que reconoce ' + L + ' pb?', kind: 'num', a: v, tol: 0, ad: '4' + sup(L) + ' = ' + v + ' pb', s: ['Cada posición tiene 4 bases posibles: 4' + sup(L) + ' = <strong>' + v + ' pb</strong>.'] };
    }
    const k = U.int(1, 5); const circ = Math.random() < 0.5;
    return { q: 'Un ADN ' + (circ ? 'circular (plásmido)' : 'lineal') + ' tiene ' + k + (k === 1 ? ' diana' : ' dianas') + ' para EcoRI. ¿Cuántos fragmentos se obtienen al cortarlo por completo?', kind: 'num', a: circ ? k : k + 1, tol: 0, ad: String(circ ? k : k + 1),
      s: [circ ? 'En un ADN circular, n cortes dan n fragmentos.' : 'En un ADN lineal, n cortes dan n + 1 fragmentos.', 'Respuesta: <strong>' + (circ ? k : k + 1) + '</strong>.'] };
  } };

  /* ---------- Tema 12: Mendel ---------- */
  G.mendelGen = { t: 'Probabilidades mendelianas', d: 'Trata cada gen por separado y multiplica.', make() {
    const r = U.int(0, 2);
    if (r === 0) {
      const [cr, q, c, w, why] = U.pick([
        ['Aa × Aa', 'proporción fenotípica', '3 : 1', ['1 : 1', '1 : 2 : 1', '100 % dominante'], 'Segunda ley de Mendel.'],
        ['Aa × Aa', 'proporción genotípica', '1 : 2 : 1', ['3 : 1', '1 : 1', '9 : 3 : 3 : 1'], '1 AA : 2 Aa : 1 aa.'],
        ['Aa × aa', 'proporción fenotípica', '1 : 1', ['3 : 1', '100 % recesivo', '1 : 2 : 1'], 'Cruce de prueba de un heterocigoto.'],
        ['AA × aa', 'proporción fenotípica', '100 % dominante', ['3 : 1', '1 : 1', '100 % recesivo'], 'Primera ley: uniformidad.'],
        ['AaBb × AaBb', 'proporción fenotípica', '9 : 3 : 3 : 1', ['1 : 1 : 1 : 1', '3 : 3 : 1 : 1', '3 : 1'], '¾ × ¾, ¾ × ¼, ¼ × ¾, ¼ × ¼.'],
        ['AaBb × aabb', 'proporción fenotípica', '1 : 1 : 1 : 1', ['9 : 3 : 3 : 1', '3 : 3 : 1 : 1', '1 : 1'], 'Cruce de prueba del dihíbrido.'],
        ['AaBb × aaBb', 'proporción fenotípica', '3 : 3 : 1 : 1', ['9 : 3 : 3 : 1', '1 : 1 : 1 : 1', '3 : 1'], '(½ : ½) × (¾ : ¼).'],
        ['AaBb × Aabb', 'proporción fenotípica', '3 : 3 : 1 : 1', ['9 : 3 : 3 : 1', '1 : 1 : 1 : 1', '1 : 2 : 1'], '(¾ : ¼) × (½ : ½).'],
      ]);
      const m = mc(c, w);
      return { q: '¿Qué ' + q + ' da el cruce ' + cr + ' (dominancia completa, genes independientes)?', kind: 'mc', o: m.o, a: m.a, s: [c + '. ' + why] };
    }
    // Probabilidad de un genotipo concreto en un cruce de 2 o 3 genes.
    const g = U.int(2, 3);
    const P = { 'AA×AA': { AA: 1 }, 'AA×Aa': { AA: 0.5, Aa: 0.5 }, 'AA×aa': { Aa: 1 }, 'Aa×Aa': { AA: 0.25, Aa: 0.5, aa: 0.25 }, 'Aa×aa': { Aa: 0.5, aa: 0.5 }, 'aa×aa': { aa: 1 } };
    const FR = { 1: '1', 0.5: '1/2', 0.25: '1/4', 0.75: '3/4' };
    const types = ['AA×Aa', 'Aa×Aa', 'Aa×aa', 'Aa×Aa', 'AA×aa'];
    const L = 'ABC';
    let p1 = '', p2 = '', target = '', prob = 1; const st = [];
    for (let i = 0; i < g; i++) {
      const t = U.pick(types); const [x, y] = t.split('×');
      const up = L[i], lo = L[i].toLowerCase();
      const fix = s => s.replace(/A/g, up).replace(/a/g, lo);
      p1 += fix(x); p2 += fix(y);
      const opts = Object.keys(P[t]);
      const tg = U.pick(opts); target += fix(tg); prob *= P[t][tg];
      st.push(fix(x) + ' × ' + fix(y) + ' → P(' + fix(tg) + ') = ' + FR[P[t][tg]]);
    }
    const den = Math.round(1 / prob);
    return { q: 'En el cruce ' + p1 + ' × ' + p2 + ' (genes independientes), ¿qué probabilidad hay de un descendiente ' + target + '? Responde como fracción (p. ej., 1/8).', kind: 'num', a: prob, tol: 1e-9, ad: '1/' + den,
      s: st.concat(['Multiplicando: <strong>1/' + den + '</strong>.']) };
  } };

  // χ²: datos generados, decide si se ajustan.
  G.chiGen = { t: 'Contraste χ²', d: 'Calcula χ² y decide (α = 0,05).', make() {
    const M = U.pick([
      { n: '3 : 1', r: [3, 1], c: ['dominantes', 'recesivos'], crit: 3.841 },
      { n: '1 : 1', r: [1, 1], c: ['dominantes', 'recesivos'], crit: 3.841 },
      { n: '1 : 2 : 1', r: [1, 2, 1], c: ['AA', 'Aa', 'aa'], crit: 5.991 },
      { n: '9 : 3 : 3 : 1', r: [9, 3, 3, 1], c: ['A_B_', 'A_bb', 'aaB_', 'aabb'], crit: 7.815 },
      { n: '1 : 1 : 1 : 1', r: [1, 1, 1, 1], c: ['AB', 'Ab', 'aB', 'ab'], crit: 7.815 },
    ]);
    const S = M.r.reduce((x, y) => x + y, 0);
    const tot = S * U.int(8, 30);
    const E = M.r.map(x => tot * x / S);
    const big = Math.random() < 0.4;
    let O = E.map(e => Math.max(0, Math.round(e + (Math.random() - 0.5) * (big ? 0.6 : 0.18) * e)));
    const diff = tot - O.reduce((x, y) => x + y, 0); O[0] += diff;
    if (O[0] < 0) { O[1] += O[0]; O[0] = 0; }
    const chi = O.reduce((acc, o, i) => acc + (o - E[i]) * (o - E[i]) / E[i], 0);
    const gl = M.r.length - 1;
    const ok = chi < M.crit;
    const asked = Math.random() < 0.5;
    const steps = ['Total = ' + tot + '; esperados (' + M.n + '): ' + E.map(fmtNum).join(', ') + '.', 'χ² = ' + O.map((o, i) => '(' + o + ' − ' + fmtNum(E[i]) + ')²/' + fmtNum(E[i])).join(' + ') + ' = <strong>' + fmtNum(chi) + '</strong>.', 'gl = ' + M.r.length + ' − 1 = ' + gl + '; crítico ' + String(M.crit).replace('.', ',') + '.', ok ? 'χ² < crítico → <strong>no se rechaza H₀</strong>: se ajustan.' : 'χ² > crítico → <strong>se rechaza H₀</strong>: no se ajustan.'];
    const qq = 'Se obtienen ' + O.map((o, i) => o + ' ' + M.c[i]).join(', ') + '. ';
    if (asked) return { q: qq + '¿Cuánto vale χ² frente a la proporción ' + M.n + '? (dos decimales)', kind: 'num', a: chi, tol: 0.02, ad: fmtNum(chi), s: steps };
    const m = mc(ok ? 'Se ajustan: no se rechaza H₀' : 'No se ajustan: se rechaza H₀', ['Se ajustan: no se rechaza H₀', 'No se ajustan: se rechaza H₀', 'No se puede aplicar χ²']);
    return { q: qq + '¿Se ajustan a ' + M.n + '?', kind: 'mc', o: m.o, a: m.a, s: steps };
  } };

  /* ===================================================================== */
  Cuaderno.register({
    id: 'bio', title: 'Biología Celular y Genética',
    groups: { general: 'Visión de conjunto', temas: 'Biología Celular', gen: 'Genética' },
    pracHint: 'Preguntas generadas al azar: salen en distinto orden cada vez. Al responder verás la explicación.',
    topics: T, gens: G,
  });
})();
