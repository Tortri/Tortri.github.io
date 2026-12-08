/* =========================================================================
   MICROBIOLOGÍA · contenido (1.º Grado en Ciencias Ambientales, UMA)
   El esquema de cada tema está explicado al principio de subjects/mates.js.
   Fuentes: diapositivas de la asignatura, curso 2026-27 (Prof.ª Silvana T.
   Tapia Paniagua): Tema 1 (1.ª y 2.ª parte y dominios suplementario), Tema 2
   y Lección 3 (I a IV); Tema 5 (metabolismo y ciclos biogeoquímicos), Tema 6
   (Prof. Miguel Ángel Rodríguez González), Tema 7.1, Tema 8, Tema 9 y Temas
   10-11. Las erratas detectadas en las diapositivas se señalan con un aviso «Ojo».
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const U = Cuaderno.util;
  const T = [];
  const G = {};
  const ARW = '<defs><marker id="mah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  // Puntos pseudoaleatorios reproducibles (para dibujar colonias en los tubos)
  const rnd = seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };

  /* ===================================================================== */
  /*  VISTAZO GENERAL                                                       */
  /* ===================================================================== */
  T.push({
    id: 'vistazo', group: 'general', title: 'Los tres dominios de un vistazo', short: 'Los tres dominios',
    sheet: R`
# Los tres dominios
| | Bacteria | Archaea | Eukarya |
|---|---|---|---|
| Pared | peptidoglicano | sin peptidoglicano (capa S, pseudomureína) | celulosa o quitina |
| Lípidos | **éster**, ácidos grasos | **éter**, isoprenoides | éster, con esteroles |
| ADN | girasas | girasas + histonas | histonas |
| ARN polimerasas | 1 | 1 (tipo pol II) | 3 |
| Iniciador | formilmetionina | metionina | metionina |
| Ribosomas | 70S (16S) | 70S | 80S (18S) |
| Cloranfenicol, estreptomicina | inhiben | no | no |
| Toxina diftérica | no | inhibe | inhibe |
| Brazo del ARNt | ribotimidina | **pseudouridina** | ribotimidina |
| Ciclo de Calvin | puede | **nunca** | puede (algas) |
? Las arqueas parecen bacterias por fuera y eucariotas por dentro
# Entidades acelulares
- **Virus**: un solo ácido nucleico + cápside; parásito obligado · virión = partícula infectiva
- **Satélites**: ARNmc encapsidado (500–2000 nt), necesitan un virus auxiliar
- **Viroides**: ARNmc circular desnudo (200–400 nt), no codifican proteínas
- **Priones**: proteína mal plegada (PrPSc, 254 aa) que contagia su forma
? «Vamos Sin Ver Proteínas»
# La célula procariota, de fuera a dentro
- Glicocálix (cápsula firme o capa mucosa laxa) → capa S → apéndices (flagelo se mueve, fimbria se pega, pelo pasa ADN)
- Pared: peptidoglicano, 90 % en Gram + y 10 % en Gram −
- Membrana sin esteroles (algunas, hopanoides) · citoplasma con nucleoide, plásmidos, 70S, inclusiones
# Ambientales
- Winogradsky: quimioautotrofia · ciclos biogeoquímicos · extremófilos en biorremediación
- Hopanoides (petróleo) · PHA (bioplásticos) · nanocables (electricidad) · ARNr 16S (comunidades sin cultivar)
`,
    src: 'Síntesis de los Temas 1–3',
    intro: R`Bacteria, Archaea y Eukarya comparados en una sola tabla, más las entidades acelulares y lo que cada tema aporta a <strong>Ciencias Ambientales</strong>. Es la página para repasar la víspera del examen.`,
    theory: [
      { t: 'Bacteria, Archaea y Eukarya', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Bacteria</th><th>Archaea</th><th>Eukarya</th></tr></thead><tbody>
<tr><td>Tipo celular</td><td>Procariota</td><td>Procariota</td><td>Eucariota</td></tr>
<tr><td>Pared celular</td><td>Peptidoglicano (ácido murámico)</td><td>Sin peptidoglicano: capa S, pseudomureína, heteropolisacáridos; algunas sin pared</td><td>Celulosa (algas) o quitina (hongos); protozoos sin pared</td></tr>
<tr><td>Lípidos de membrana</td><td>Glicerol + ácidos grasos, enlace <strong>éster</strong>; bicapa</td><td>Glicerol + isoprenoides, enlace <strong>éter</strong>; monocapa o bicapa</td><td>Enlace éster; con esteroles</td></tr>
<tr><td>Empaquetamiento del ADN</td><td>ADN girasas</td><td>ADN girasas e histonas</td><td>Histonas</td></tr>
<tr><td>ARN polimerasas</td><td>1</td><td>1 (parecida a la ARN pol II)</td><td>3</td></tr>
<tr><td>Intrones</td><td>No</td><td>Raros (ARNt, ARNr)</td><td>Sí</td></tr>
<tr><td>ARNt iniciador</td><td>Formilmetionina</td><td colspan="2">Metionina</td></tr>
<tr><td>Ribosomas</td><td colspan="2">70S (30S con ARNr 16S + 50S)</td><td>80S (ARNr 18S en la subunidad menor)</td></tr>
<tr><td>Cloranfenicol, kanamicina, estreptomicina</td><td>Inhiben</td><td colspan="2">No inhiben</td></tr>
<tr><td>Toxina diftérica (ribosila el EF2)</td><td>No inhibe</td><td colspan="2">Inhibe</td></tr>
<tr><td>Brazo común del ARNt</td><td>Ribotimidina</td><td>Pseudouridina</td><td>Ribotimidina</td></tr>
<tr><td>Ciclo de Calvin</td><td>Puede estar</td><td>Nunca</td><td>Puede estar (algas)</td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>Las arqueas «se parecen a las bacterias por fuera y a nosotros por dentro»:</strong> forma y tamaño de procariota, pero histonas, metionina como iniciador y sensibilidad a la toxina diftérica como los eucariotas. Lo que es <em>solo suyo</em>: enlaces <strong>éter</strong>, isoprenoides, pseudouridina y nunca ciclo de Calvin.</p></div>` },
      { t: 'Entidades acelulares', h: R`
<div class="tw"><table class="t"><thead><tr><th>Entidad</th><th>Qué es</th><th>Tamaño o dato clave</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Virus</td><td>Un solo tipo de ácido nucleico (ADN o ARN) en una cápside; parásito intracelular obligado</td><td>Virión = partícula infectiva completa</td><td>Mosaico del tabaco, gripe, VIH</td></tr>
<tr><td>Satélites</td><td>ARNmc encapsidado que necesita un virus auxiliar</td><td>500–2000 nt</td><td>Asociados a virus ARN de plantas</td></tr>
<tr><td>Viroides</td><td>ARNmc circular desnudo que no codifica proteínas</td><td>200–400 nt</td><td>Patógenos de plantas</td></tr>
<tr><td>Priones</td><td>Proteína mal plegada que transmite su forma</td><td>PrP<sup>Sc</sup> de 254 aa</td><td>Scrapie, encefalopatías espongiformes, Creutzfeldt-Jakob</td></tr>
</tbody></table></div>
<div class="mnemo"><p>De más a menos «equipado»: <strong>Virus</strong> (ácido nucleico + cápside) → <strong>Satélite</strong> (cápside, pero depende de otro virus) → <strong>Viroide</strong> (solo ARN) → <strong>Prión</strong> (solo proteína). «<strong>V</strong>amos <strong>S</strong>in <strong>V</strong>er <strong>P</strong>roteínas».</p></div>` },
      { t: 'La célula procariota de fuera a dentro', h: R`
<div class="tw"><table class="t"><thead><tr><th>Capa o estructura</th><th>Qué es</th><th>Dato para recordar</th><th>Tema</th></tr></thead><tbody>
<tr><td>Glicocálix (cápsula o capa mucosa)</td><td>Polisacáridos (a veces proteínas) hidratados</td><td>Cápsula organizada y firme; capa mucosa laxa</td><td>3 (I)</td></tr>
<tr><td>Capa S</td><td>Malla cristalina de proteínas o glucoproteínas</td><td>Muy frecuente en arqueas</td><td>3 (I)</td></tr>
<tr><td>Flagelos, fimbrias, pelos</td><td>Apéndices filamentosos</td><td>Flagelo = moverse; fimbria = pegarse; pelo = pasar ADN</td><td>3 (I)</td></tr>
<tr><td>Pared celular</td><td>Peptidoglicano (NAG + NAM)</td><td>90 % de la pared en Gram +, 10 % en Gram −</td><td>3 (II)</td></tr>
<tr><td>Membrana plasmática</td><td>Fosfolípidos + proteínas (mosaico fluido)</td><td>Sin esteroles; algunas con hopanoides</td><td>3 (III)</td></tr>
<tr><td>Citoplasma</td><td>Agua, iones, nucleoide, plásmidos, ribosomas 70S, inclusiones</td><td>Sin orgánulos membranosos</td><td>3 (IV)</td></tr>
</tbody></table></div>` },
      { t: 'Conexiones ambientales del bloque', h: R`
<div class="tw"><table class="t"><thead><tr><th>Qué</th><th>Por qué importa en Ambientales</th><th>Tema</th></tr></thead><tbody>
<tr><td>Winogradsky y la quimioautotrofia</td><td>Nace la ecología microbiana: bacterias del azufre y del nitrógeno, primera fijadora de N₂ aislada</td><td>1</td></tr>
<tr><td>Microorganismos en los ciclos biogeoquímicos</td><td>Mayor sumidero biológico de carbono; controlan la fijación de N₂ y el metabolismo del metano; la mayoría de la fotosíntesis del planeta</td><td>2</td></tr>
<tr><td>Extremófilos</td><td>Biorremediación (<em>Deinococcus radiodurans</em> retira mercurio iónico de residuos nucleares), metalotolerantes en suelos contaminados</td><td>2</td></tr>
<tr><td>Hopanoides</td><td>Biomarcadores en geología y estudios ambientales; abundan en el petróleo</td><td>3 (III)</td></tr>
<tr><td>PHA (polihidroxialcanoatos)</td><td>Termoplásticos biodegradables (bioplásticos)</td><td>3 (IV)</td></tr>
<tr><td>Pili conductores («nanocables»)</td><td>Transfieren electrones: producción de corriente eléctrica</td><td>3 (I)</td></tr>
<tr><td>ARNr 16S</td><td>Analizar comunidades microbianas ambientales sin cultivarlas</td><td>1 y 3 (IV)</td></tr>
<tr><td>Vacuolas de gas y magnetosomas</td><td>Flotabilidad en el agua y orientación con el campo magnético</td><td>3 (IV)</td></tr>
</tbody></table></div>` },
    ],
    map: { t: 'Microbiología', c: [
      { t: 'Celulares', c: [
        { t: 'Procariotas', c: [{ t: 'Bacteria', n: 'Peptidoglicano, enlace éster, fMet.' }, { t: 'Archaea', n: 'Sin peptidoglicano, enlace éter, isoprenoides, histonas.' }] },
        { t: 'Eucariotas', c: [{ t: 'Protozoos' }, { t: 'Hongos' }, { t: 'Hongos mucosos' }, { t: 'Microalgas' }] }] },
      { t: 'Acelulares', c: [{ t: 'Virus' }, { t: 'Satélites' }, { t: 'Viroides' }, { t: 'Priones' }] },
      { t: 'Célula procariota', c: [{ t: 'Externas: glicocálix, capa S, apéndices' }, { t: 'Pared: Gram + / Gram −' }, { t: 'Membrana y transporte' }, { t: 'Citoplasma e inclusiones' }] },
      { t: 'Ambiente', c: [{ t: 'Ciclos biogeoquímicos' }, { t: 'Extremófilos' }, { t: 'Biorremediación' }] },
    ] },
    cards: [
      { f: '¿Qué enlace une los lípidos de membrana en arqueas? ¿Y en bacterias?', b: 'Arqueas: enlace éter (glicerol + isoprenoides). Bacterias y eucariotas: enlace éster (glicerol + ácidos grasos).', m: 'Arqueas = «étER» con isopreno; bacterias = «éSTER» con ácidos grasos.' },
      { f: 'ARNt iniciador en Bacteria, Archaea y Eukarya', b: 'Bacteria: formilmetionina. Archaea y Eukarya: metionina.' },
      { f: '¿Qué antibióticos inhiben a las bacterias pero no a arqueas ni eucariotas?', b: 'Cloranfenicol, kanamicina y estreptomicina.' },
      { f: '¿A quién inhibe la toxina diftérica?', b: 'A arqueas y eucariotas (ribosila el factor EF2). A las bacterias, no.' },
      { f: 'Número de ARN polimerasas en cada dominio', b: 'Bacteria 1, Archaea 1 (parecida a la ARN pol II eucariota), Eukarya 3.' },
      { f: '¿Qué dominio nunca tiene ciclo de Calvin?', b: 'Archaea. Las arqueas autótrofas fijan CO₂ por otras rutas.' },
      { f: 'Brazo común del ARNt: ¿qué base modificada lleva cada dominio?', b: 'Archaea: pseudouridina. Bacteria y Eukarya: ribotimidina.' },
    ],
    quiz: [
      { q: '¿Cuál de estas características comparten arqueas y eucariotas, pero NO las bacterias?', o: ['Ribosomas 70S', 'Metionina como ARNt iniciador', 'Peptidoglicano', 'Enlaces éster en la membrana'], a: 1, w: 'Las bacterias usan formilmetionina. Los ribosomas 70S son de bacterias y arqueas.' },
      { q: '¿Qué tienen en común bacterias y arqueas?', o: ['Peptidoglicano', 'Ribosomas 70S y ausencia de núcleo', 'Enlaces éter', 'Tres ARN polimerasas'], a: 1 },
      { q: 'La pseudomureína aparece en…', o: ['Bacterias Gram −', 'Algunas arqueas metanógenas', 'Hongos', 'Micoplasmas'], a: 1 },
      { q: '¿Qué entidad acelular está formada solo por proteína?', o: ['Viroide', 'Satélite', 'Prión', 'Bacteriófago'], a: 2 },
    ],
    match: [
      { t: 'Característica y dominio exclusivo', p: [['Enlaces éter en la membrana', 'Archaea'], ['Peptidoglicano con ácido murámico', 'Bacteria'], ['Tres ARN polimerasas', 'Eukarya'], ['Formilmetionina como iniciador', 'Bacteria'], ['Pseudouridina en el ARNt', 'Archaea']] },
    ],
    prac: ['dominio', 'datos', 'vf'],
    links: [
      { t: 'LPSN · Lista de nombres procariotas con validez nomenclatural', u: 'https://lpsn.dsmz.de/', d: 'Para comprobar cómo se escribe y clasifica cualquier bacteria o arquea.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 1 (a) · INTRODUCCIÓN E HISTORIA                                  */
  /* ===================================================================== */
  T.push({
    id: 'historia', group: 't1', title: 'Tema 1 · La microbiología y su historia', short: 'Historia',
    sheet: R`
# Etapas de Collard (1976)
1. **E**speculativa (teoría miasmática)
2. **A**cumulación de observaciones (desde 1675)
3. **C**ultivo (Pasteur y Koch, finales del XIX)
4. **C**omplejidad (siglo XX)
? «El Agrónomo Cultiva Complejidades»
- 1676 Leeuwenhoek ve microorganismos · 1892 Ivanovski y Beijerinck, virus
# Fin de la generación espontánea
- Redi: carne tapada · Spallanzani (1765): infusiones hervidas y cerradas (le objetan el «aire alterado»)
- **Pasteur (1860)**: cuello de cisne, en contacto con el aire y estéril
- Tyndall: formas de resistencia → esterilización
- Pasteur: cada fermentación, un microbio; **aerobio/anaerobio**; efecto Pasteur
# Cultivos puros
- Lister: dilución al límite (lenta, solo el más abundante)
- **Koch**: patata → gelatina, estrías, colonia = cultivo puro · Hesse: agar · Petri: placa
? Patata → Gelatina → Agar → Placa
# Teoría germinal
- Precursores: Fracastoro, Bassi (1835), Semmelweis (1847)
- Carbunco: Davaine → Koch (1876) cultiva el bacilo y reproduce la enfermedad
> **Postulados de Koch** (1882): 1) en todos los enfermos · 2) se aísla en cultivo puro · 3) reproduce la enfermedad en un sano · 4) se reaísla y es el mismo
# Control del crecimiento
- **L**ister: asepsia (fenol) · **E**hrlich: toxicidad selectiva, Salvarsán (1910) · **F**leming: penicilina (*Penicillium notatum*) · Florey y Chain la purifican
? L-E-F: Limpio, Elijo, Fármaco
# Etapa 4
- **Winogradsky**: quimioautotrofia; bacterias del S y del N; *Clostridium pasteurianum* (1890), primera fijadora de N₂
- **Jenner** (1796): viruela de la vaca → padre de la inmunología · Pasteur: cólera aviar atenuado, carbunco (1881), rabia (1885)
- Virología: Ivanovski 1892 (filtrable) · Beijerinck 1898 (*contagium vivum fluidum*) · Twort y d'Hérelle, fagos · Stanley 1935, cristaliza el VMT · Diener 1967, viroides · Prusiner 1981, priones
`,
    src: 'Diapositivas del Tema 1 (1.ª parte)',
    intro: R`Qué estudia la microbiología, las <strong>cuatro etapas de Collard</strong>, el fin de la generación espontánea, los cultivos puros, la teoría germinal (postulados de Koch), el control del crecimiento y el nacimiento de la ecología microbiana, la inmunología y la virología.`,
    theory: [
      { t: 'La microbiología como ciencia', h: R`
<p>La <strong>microbiología</strong> estudia los organismos de tamaño inferior al poder de resolución del ojo humano: los <strong>microorganismos</strong>. Tienen tres rasgos: complejidad, enorme diversidad taxonómica y pequeño tamaño.</p>
<div class="tw"><table class="t"><thead><tr><th colspan="2">Entidades celulares</th><th>Entidades acelulares</th></tr><tr><th>Procariotas</th><th>Eucariotas</th><th></th></tr></thead><tbody>
<tr><td>Arqueas<br>Bacterias</td><td>Hongos microscópicos<br>Hongos mucosos<br>Microalgas<br>Protozoos</td><td>Virus<br>Viroides<br>Priones</td></tr>
</tbody></table></div>
<p>Es a la vez <strong>ciencia biológica básica</strong> (morfología, fisiología, genética, metabolismo y crecimiento, ecología, taxonomía y evolución) y <strong>aplicada</strong> (clínica, veterinaria, farmacia, biotecnología, industrial, alimentos, fitopatología…), además de sistemática.</p>
<div class="tw"><table class="t"><thead><tr><th>Disciplina</th><th>Qué estudia</th></tr></thead><tbody>
<tr><td>Clínica</td><td>Infecciones (transmisión, patogénesis, tratamiento); endemias, epidemias y pandemias</td></tr>
<tr><td>Biotecnología</td><td>Fisiología y genética microbianas</td></tr>
<tr><td>Industrial</td><td>Elaboración, mejora y deterioro de alimentos; intoxicaciones alimentarias</td></tr>
<tr><td><strong>Ambiental</strong></td><td>Función y diversidad de los microbios en sus entornos naturales; <strong>biodeterioro y biorremediación</strong></td></tr>
</tbody></table></div>` },
      { t: 'Las cuatro etapas de Collard (1976)', h: R`
<ol class="steps-list">
<li><strong>Especulativa:</strong> de la Antigüedad a las primeras observaciones al microscopio. Ejemplo: la <strong>teoría miasmática</strong> (1624–1720), según la cual los «miasmas», emanaciones fétidas de suelos y aguas impuras, causaban las enfermedades.</li>
<li><strong>Acumulación de observaciones:</strong> desde 1675 (microscopio) hasta mediados del siglo XIX.</li>
<li><strong>Cultivo de microorganismos</strong> (finales del siglo XIX, Pasteur y Koch): abandono de la generación espontánea, origen microbiano de las fermentaciones, cultivos puros y teoría germinal de la enfermedad.</li>
<li><strong>Complejidad</strong> fisiológica, bioquímica, genética, ecológica y metabólica (siglo XX hasta hoy): aparecen las disciplinas especializadas y la microbiología se integra en las ciencias biológicas.</li>
</ol>
<div class="mnemo"><p>«<strong>E</strong>l <strong>A</strong>grónomo <strong>C</strong>ultiva <strong>C</strong>omplejidades»: <strong>E</strong>speculativa → <strong>A</strong>cumulación → <strong>C</strong>ultivo → <strong>C</strong>omplejidad.</p></div>
<h3>Etapa 2: las primeras observaciones</h3>
<div class="tw"><table class="t"><tbody>
<tr><td class="num">1609 / 1665</td><td>Primeros microscopios: simple (Galileo) y compuesto (Robert Hooke)</td></tr>
<tr><td class="num">1676</td><td>Antonie van Leeuwenhoek observa microorganismos con sus microscopios</td></tr>
<tr><td class="num">1788</td><td>Primera vinculación de las bacterias con las enfermedades</td></tr>
<tr><td class="num">1892</td><td>Ivanovski y Beijerinck descubren los virus</td></tr>
</tbody></table></div>` },
      { t: 'Adiós a la generación espontánea', h: R`
<div class="tw"><table class="t"><thead><tr><th>Quién</th><th>Experimento</th><th>Conclusión</th></tr></thead><tbody>
<tr><td>Francesco Redi</td><td>Carne tapada y destapada</td><td>Los organismos superiores no se originan espontáneamente… ¿y los microorganismos?</td></tr>
<tr><td>Lazzaro Spallanzani (1765)</td><td>Infusiones hervidas y cerradas</td><td>No aparecen «infusorios»; si se abren, vuelven. Le objetaron que había «alterado el aire»</td></tr>
<tr><td>Louis Pasteur (1860)</td><td>Matraces de cuello de cisne con infusiones en contacto con el aire</td><td>Siguen estériles: los microorganismos del aire quedan retenidos en el cuello</td></tr>
</tbody></table></div>
<div class="key"><p>Pasteur respondió a la objeción del «aire alterado»: su infusión <strong>sí</strong> estaba en contacto con el aire, pero el cuello curvo atrapaba los microbios. Junto con los estudios de <strong>Tyndall</strong> sobre las formas de resistencia, permitió desarrollar la <strong>esterilización</strong>.</p></div>
<h3>Origen microbiano de las fermentaciones (Pasteur)</h3>
<ul>
<li>Cada fermentación la realiza un microorganismo específico.</li>
<li>Estudiando la fermentación butírica vio que algunos microorganismos crecen sin O₂: acuñó los términos <strong>aerobio</strong> y <strong>anaerobio</strong>.</li>
<li><strong>Efecto Pasteur:</strong> sin O₂ el rendimiento energético es menor porque el sustrato no se degrada por completo.</li>
</ul>` },
      { t: 'Cultivos puros', h: R`
<div class="tw"><table class="t"><thead><tr><th>Quién</th><th>Aportación</th></tr></thead><tbody>
<tr><td>Joseph Lister</td><td>Primeros aislamientos por <strong>dilución al límite</strong>: técnica larga que solo aísla el tipo más abundante de la muestra</td></tr>
<tr><td>Robert Koch</td><td>Primeras colonias sobre <strong>rodajas de patata</strong>; introdujo la <strong>gelatina</strong> (funde a baja temperatura y muchos microbios la degradan); diseñó la <strong>siembra por estrías</strong> y dedujo que <strong>una colonia es un cultivo puro</strong></td></tr>
<tr><td>Walther Hesse</td><td>Usó el <strong>agar-agar</strong> como solidificante</td></tr>
<tr><td>Julius Richard Petri</td><td>Inventó la <strong>placa de Petri</strong></td></tr>
</tbody></table></div>
<div class="mnemo"><p>De la patata al agar: <strong>Patata → Gelatina → Agar → Placa</strong> (Koch, Koch, Hesse, Petri).</p></div>
<p>Estos avances, junto con las técnicas de tinción y esterilización, impulsaron la microbiología de forma extraordinaria.</p>` },
      { t: 'Teoría germinal y postulados de Koch', h: R`
<p>Precursores: <strong>Fracastoro</strong> (1478–1553, <em>De contagione</em>, los «seminaria contagionum»), <strong>Bassi</strong> (1835, enfermedad del gusano de seda causada por un hongo) y <strong>Semmelweis</strong> (1847, médicos y matronas transmitían la fiebre puerperal).</p>
<h3>El carbunco, paso a paso</h3>
<div class="tw"><table class="t"><tbody>
<tr><td class="num">1863–68</td><td>Davaine observa «bacteridios» en la sangre de vacas enfermas y transmite la enfermedad con esa sangre</td></tr>
<tr><td class="num">1872</td><td>Eberth aísla los bacteridios filtrando la sangre</td></tr>
<tr><td class="num">1876</td><td><strong>Koch</strong> aísla y cultiva el bacilo, lo fotografía y reproduce la enfermedad inoculando el cultivo puro</td></tr>
<tr><td class="num">1881</td><td>Pasteur inmuniza ovejas frente al carbunco</td></tr>
</tbody></table></div>
<div class="key"><p><strong>Postulados de Koch (1882)</strong>, para demostrar que un microorganismo causa una enfermedad:</p>
<ol><li>El microorganismo está en todos los individuos enfermos (y no en los sanos).</li><li>Se aísla y se obtiene en <strong>cultivo puro</strong>.</li><li>Inoculado en un individuo sano, reproduce la enfermedad.</li><li>Se vuelve a aislar del individuo inoculado y es el mismo.</li></ol></div>
<div class="note"><p>El enunciado de los cuatro postulados es el clásico de los libros de texto (la diapositiva solo los cita en una imagen).</p></div>
<p>En las décadas siguientes se identificaron muchos agentes: gonorrea (Neisser, 1879), fiebre tifoidea (Eberth, 1880), malaria (Laveran, 1880), tuberculosis (Koch, 1882), cólera (Koch, 1883), difteria (Loeffler y Klebs, 1884), tétanos (Nicolaier, 1885), neumonía (Fraenkel, 1886), meningitis (Weichselbaum, 1887), peste (Yersin y Kitasato, 1894), disentería (Shiga, 1898) y sífilis (Schaudinn y Hoffmann, 1905).</p>` },
      { t: 'Control del crecimiento', h: R`
<div class="tw"><table class="t"><thead><tr><th>Quién</th><th>Concepto</th><th>Qué hizo</th></tr></thead><tbody>
<tr><td>Joseph Lister</td><td><strong>Asepsia</strong></td><td>Desinfección en cirugía con fenol y bicloruro de mercurio (instrumental, manos y heridas). Empieza la búsqueda de sustancias letales para los microbios e inocuas para el ser humano</td></tr>
<tr><td>Paul Ehrlich</td><td><strong>Quimioterapia</strong></td><td>Padre de la quimioterapia; teoría de la <strong>toxicidad selectiva</strong>; en 1910 desarrolla el <strong>Salvarsán</strong> contra la sífilis</td></tr>
<tr><td>Alexander Fleming</td><td><strong>Antibioterapia</strong></td><td>Ve que <em>Penicillium notatum</em> inhibe a las bacterias en una placa contaminada; mide la potencia de los filtrados y comprueba que no todas las bacterias son igual de sensibles</td></tr>
<tr><td>Florey y Chain</td><td></td><td>Purifican y caracterizan la penicilina para uso clínico (la diapositiva da 1949)</td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>L-E-F</strong> como «<strong>L</strong>impio, <strong>E</strong>lijo, <strong>F</strong>ármaco»: <strong>L</strong>ister limpia (asepsia), <strong>E</strong>hrlich elige al microbio (toxicidad selectiva), <strong>F</strong>leming encuentra el fármaco natural (antibiótico).</p></div>` },
      { t: 'Etapa 4: disciplinas especializadas', h: R`
<h3>Ecología microbiana: Sergei Winogradsky (1856–1953)</h3>
<ul>
<li>Descubrió la <strong>quimioautotrofia</strong>: crecimiento autótrofo sin luz.</li>
<li>1887: estudió las bacterias del azufre y del nitrógeno.</li>
<li>1890: aisló la primera bacteria <strong>fijadora de nitrógeno</strong>, <em>Clostridium pasteurianum</em>.</li>
</ul>
<div class="eco"><p>Los microorganismos como <strong>agentes geoquímicos</strong>: aquí empieza la mirada ambiental de la microbiología (se amplía en el Tema 5, Metabolismo).</p></div>
<h3>Inmunología</h3>
<ul>
<li><strong>Edward Jenner (1796)</strong>, «padre de la inmunología»: inmunizó con fluido de pústulas de la viruela de la vaca (benigna en humanos) y protegió frente a la viruela humana. La falta de conocimientos retrasó casi un siglo su continuación.</li>
<li><strong>Pasteur:</strong> primera vacuna con bacterias atenuadas (cólera aviar, <em>Pasteurella aviseptica</em>, 1879–80: gallinas inoculadas con cultivos viejos quedaban protegidas); acuñó el término <strong>vacuna</strong> en honor a Jenner; vacunas frente al carbunco (1881) y la rabia (1885). Nace el Instituto Pasteur.</li>
</ul>
<h3>Virología</h3>
<div class="tw"><table class="t"><tbody>
<tr><td class="num">1892</td><td><strong>Ivanovski</strong>: una suspensión filtrada (por filtros que retienen bacterias) transmite la infección → «virus filtrable»</td></tr>
<tr><td class="num">1898</td><td><strong>Beijerinck</strong>: el agente es un elemento vivo (<em>contagium vivum fluidum</em>); acuña el término <strong>virus</strong></td></tr>
<tr><td class="num">1898</td><td>Loeffler y Frosch: primer virus animal (fiebre aftosa o glosopeda del ganado)</td></tr>
<tr><td class="num">1901</td><td>Reed: primer virus humano, el de la fiebre amarilla</td></tr>
<tr><td class="num">1915–17</td><td><strong>Twort y d'Hérelle</strong>: virus de bacterias → <strong>bacteriófagos</strong></td></tr>
<tr><td class="num">1935</td><td>Wendell Stanley purifica y cristaliza el virus del mosaico del tabaco</td></tr>
<tr><td class="num">1949</td><td>Enders, Weller y Robbins: cultivo de virus en tejidos animales</td></tr>
<tr><td class="num">1967</td><td>Diener: viroides</td></tr>
<tr><td class="num">1981</td><td>Prusiner: priones</td></tr>
<tr><td class="num">1984</td><td>Gallo y Montagnier: VIH</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Las entidades más pequeñas se descubren en orden de «tamaño» decreciente: <strong>virus 1892 → viroides 1967 → priones 1981</strong>.</p></div>` },
    ],
    map: { t: 'Historia de la microbiología', c: [
      { t: '1 · Especulativa', n: 'Antigüedad hasta las primeras observaciones.', c: [{ t: 'Teoría miasmática (1624–1720)' }] },
      { t: '2 · Observaciones', n: 'Desde 1675 hasta mediados del s. XIX.', c: [{ t: 'Hooke 1665, Leeuwenhoek 1676' }, { t: 'Virus: Ivanovski y Beijerinck 1892' }] },
      { t: '3 · Cultivo', n: 'Pasteur y Koch, finales del s. XIX.', c: [
        { t: 'Generación espontánea', c: [{ t: 'Redi' }, { t: 'Spallanzani 1765' }, { t: 'Pasteur 1860: cuello de cisne' }] },
        { t: 'Fermentaciones', n: 'Pasteur: aerobio/anaerobio, efecto Pasteur.' },
        { t: 'Cultivos puros', c: [{ t: 'Lister: dilución al límite' }, { t: 'Koch: patata, gelatina, estrías' }, { t: 'Hesse: agar' }, { t: 'Petri: placa' }] },
        { t: 'Teoría germinal', c: [{ t: 'Carbunco: Davaine → Koch 1876' }, { t: 'Postulados de Koch 1882' }] }] },
      { t: '4 · Complejidad', n: 'Siglo XX hasta hoy.', c: [
        { t: 'Control', c: [{ t: 'Lister: asepsia' }, { t: 'Ehrlich: Salvarsán 1910' }, { t: 'Fleming: penicilina' }] },
        { t: 'Ecología: Winogradsky', n: 'Quimioautotrofia; Clostridium pasteurianum fija N₂ (1890).' },
        { t: 'Inmunología', c: [{ t: 'Jenner 1796' }, { t: 'Pasteur: vacunas' }] },
        { t: 'Virología', c: [{ t: 'Fagos 1915–17' }, { t: 'Viroides 1967' }, { t: 'Priones 1981' }] }] },
    ] },
    cards: [
      { f: '¿Qué estudia la microbiología?', b: 'Los organismos de tamaño inferior al poder de resolución del ojo humano: los microorganismos.' },
      { f: 'Las cuatro etapas de Collard (1976)', b: '1) Especulativa; 2) acumulación de observaciones (desde 1675); 3) cultivo de microorganismos (Pasteur y Koch, finales del XIX); 4) estudio de su complejidad (siglo XX).', m: '«El Agrónomo Cultiva Complejidades».' },
      { f: 'Teoría miasmática', b: 'Las enfermedades las causaban los miasmas: emanaciones fétidas de suelos y aguas impuras (1624–1720).' },
      { f: '¿Qué demostró Spallanzani (1765)?', b: 'Que en infusiones hervidas y cerradas no aparecen «infusorios»; si se abren, vuelven. Le objetaron que había alterado el aire.' },
      { f: 'Experimento de Pasteur (1860)', b: 'Matraces de cuello de cisne: la infusión sigue estéril aunque esté en contacto con el aire, porque los microbios quedan retenidos en el cuello. Fin de la generación espontánea.' },
      { f: '¿Qué aportó Tyndall?', b: 'Estudió las formas de resistencia; con Pasteur, permitió desarrollar los métodos de esterilización.' },
      { f: 'Efecto Pasteur', b: 'Sin O₂ el rendimiento energético es menor porque los sustratos no se degradan por completo.' },
      { f: '¿Quién acuñó los términos aerobio y anaerobio?', b: 'Pasteur, estudiando la fermentación butírica.' },
      { f: 'Aportaciones de Koch a los cultivos puros', b: 'Colonias sobre rodajas de patata, gelatina como solidificante, siembra por estrías y la idea de que una colonia es un cultivo puro.' },
      { f: 'Inconvenientes de la gelatina', b: 'Tiene un punto de fusión bajo y muchos microorganismos la degradan.' },
      { f: '¿Quién introdujo el agar? ¿Y la placa?', b: 'Agar: Walther Hesse. Placa: Julius Richard Petri.' },
      { f: 'Dilución al límite: ¿quién y qué problema tiene?', b: 'Lister. Es larga y solo aísla el tipo bacteriano más abundante.' },
      { f: 'Postulados de Koch', b: '1) El microbio está en todos los enfermos; 2) se aísla en cultivo puro; 3) inoculado en un sano reproduce la enfermedad; 4) se reaísla del inoculado.' },
      { f: '¿Qué enfermedad usó Koch para sus postulados?', b: 'El carbunco (1876): aisló el bacilo, lo cultivó, lo fotografió y reprodujo la enfermedad.' },
      { f: 'Semmelweis (1847)', b: 'Médicos y matronas transmitían la fiebre puerperal.' },
      { f: 'Lister, Ehrlich y Fleming', b: 'Lister: asepsia (fenol). Ehrlich: quimioterapia y toxicidad selectiva (Salvarsán, 1910). Fleming: antibioterapia (penicilina, Penicillium notatum).' },
      { f: 'Toxicidad selectiva', b: 'Teoría de Ehrlich: buscar sustancias letales para el microorganismo e inocuas para el hospedador.' },
      { f: '¿Qué descubrió Winogradsky?', b: 'La quimioautotrofia; estudió bacterias del azufre y del nitrógeno y aisló la primera fijadora de N₂, Clostridium pasteurianum (1890).' },
      { f: 'Padre de la inmunología y su experimento', b: 'Edward Jenner (1796): inmunizó con pústulas de viruela de la vaca y protegió frente a la viruela humana.' },
      { f: 'Primera vacuna con bacterias atenuadas', b: 'Pasteur, frente al cólera aviar (Pasteurella aviseptica), con cultivos viejos poco virulentos.' },
      { f: '¿Qué vacunas desarrolló Pasteur?', b: 'Cólera aviar (atenuada), carbunco (1881) y rabia (1885).' },
      { f: 'Ivanovski frente a Beijerinck', b: 'Ivanovski (1892): «virus filtrable». Beijerinck (1898): contagium vivum fluidum y el término virus.' },
      { f: '¿Quiénes descubrieron los bacteriófagos?', b: 'Twort y d\'Hérelle (1915–1917).' },
      { f: 'Viroides y priones: ¿quién y cuándo?', b: 'Viroides: Diener, 1967. Priones: Prusiner, 1981.', m: 'Primero lo que tiene ácido nucleico (viroide), después lo que no (prión).' },
      { f: 'Qué estudia la microbiología ambiental', b: 'La función y diversidad de los microbios en sus entornos naturales; biodeterioro y biorremediación.' },
    ],
    quiz: [
      { q: 'La siembra por estrías y la idea de que una colonia es un cultivo puro se deben a…', o: ['Pasteur', 'Koch', 'Petri', 'Lister'], a: 1 },
      { q: 'El agar-agar como solidificante lo introdujo…', o: ['Koch', 'Petri', 'Hesse', 'Pasteur'], a: 2 },
      { q: '¿Qué experimento acabó con la generación espontánea de los microorganismos?', o: ['La carne tapada de Redi', 'Los matraces de cuello de cisne de Pasteur', 'Las rodajas de patata de Koch', 'La placa contaminada de Fleming'], a: 1 },
      { q: 'El «efecto Pasteur» dice que…', o: ['sin O₂ el rendimiento energético es menor', 'el calor esteriliza', 'cada fermentación la hace cualquier microbio', 'los virus atraviesan filtros'], a: 0 },
      { q: 'La teoría de la toxicidad selectiva es de…', o: ['Lister', 'Fleming', 'Ehrlich', 'Jenner'], a: 2, w: 'Ehrlich, padre de la quimioterapia (Salvarsán, 1910).' },
      { q: '¿Qué científico está en el origen de la ecología microbiana?', o: ['Winogradsky', 'Semmelweis', 'Beijerinck', 'Fracastoro'], a: 0 },
      { q: 'La primera bacteria fijadora de nitrógeno aislada fue…', o: ['Escherichia coli', 'Clostridium pasteurianum', 'Bacillus anthracis', 'Pasteurella aviseptica'], a: 1 },
      { q: 'El término «virus» lo acuñó…', o: ['Ivanovski', 'Beijerinck', 'D\'Hérelle', 'Stanley'], a: 1 },
      { q: 'Primera etapa de Collard', o: ['Cultivo', 'Especulativa', 'Acumulación de observaciones', 'Complejidad'], a: 1 },
      { q: '¿Qué hizo Davaine con el carbunco?', o: ['Aisló el bacilo en cultivo puro', 'Vio «bacteridios» en la sangre y transmitió la enfermedad', 'Inmunizó ovejas', 'Fotografió el bacilo'], a: 1, w: 'El cultivo puro y las fotos son de Koch (1876); la inmunización de ovejas, de Pasteur (1881).' },
      { q: 'La microbiología que estudia la biorremediación es la…', o: ['Clínica', 'Industrial', 'Ambiental', 'Veterinaria'], a: 2 },
    ],
    order: [
      { t: 'Etapas de Collard', i: ['Especulativa', 'Acumulación de observaciones', 'Cultivo de microorganismos', 'Estudio de su complejidad'] },
      { t: 'Contra la generación espontánea', i: ['Redi: organismos superiores', 'Spallanzani (1765): infusiones hervidas y cerradas', 'Pasteur (1860): cuello de cisne'] },
      { t: 'El carbunco', i: ['Davaine observa bacteridios (1863–68)', 'Eberth los aísla por filtración (1872)', 'Koch cultiva el bacilo (1876)', 'Pasteur inmuniza ovejas (1881)'] },
      { t: 'Virología', i: ['Ivanovski: virus filtrable (1892)', 'Beijerinck: término virus (1898)', 'Twort y d\'Hérelle: bacteriófagos (1915–17)', 'Stanley cristaliza el VMT (1935)', 'Diener: viroides (1967)', 'Prusiner: priones (1981)'] },
    ],
    match: [
      { t: 'Científico y aportación', p: [['Hesse', 'Agar'], ['Petri', 'Placa'], ['Lister', 'Asepsia con fenol'], ['Ehrlich', 'Salvarsán'], ['Fleming', 'Penicilina'], ['Jenner', 'Viruela de la vaca']] },
      { t: 'Científico y descubrimiento', p: [['Winogradsky', 'Quimioautotrofia'], ['Beijerinck', 'Contagium vivum fluidum'], ['Diener', 'Viroides'], ['Prusiner', 'Priones'], ['Semmelweis', 'Fiebre puerperal']] },
    ],
    prac: ['cientifico', 'vf1'],
    links: [
      { t: 'Institut Pasteur', u: 'https://www.pasteur.fr/en', d: 'El centro nacido de las vacunas de Pasteur (en inglés).' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 1 (b) · DIVERSIDAD MICROBIANA                                    */
  /* ===================================================================== */
  T.push({
    id: 'diversidad', group: 't1', title: 'Tema 1 · Diversidad de los microorganismos', short: 'Diversidad',
    sheet: R`
# Grupos
| Grupo | Célula | Rasgo clave |
|---|---|---|
| Bacterias | procariota | peptidoglicano |
| Arqueas | procariota | pared sin peptidoglicano |
| Hongos | eucariota | quitina, **absorben** |
| Hongos mucosos | eucariota | **fagocitan** y hacen esporas |
| Protozoos | eucariota | sin pared, **ingieren**, móviles |
| Microalgas | eucariota | fotosíntesis oxigénica |
| Virus | acelular | parásito obligado, ADN o ARN |
# De 2 a 5 reinos
- 3: Haeckel 1866 (Protista) · 4: Copeland 1956 (Monera) · 5: Whittaker 1969 y Margulis 1982 (Monera, Protoctista, Fungi, Animalia, Plantae)
! Basados en estructura, no en evolución → dominios de Woese
# Cronómetro: ARNr 16S
- Universal, misma función, zonas constantes y variables, ritmo de cambio adecuado
- 16S en procariotas (30S del 70S), 18S en eucariotas · cambia 1–2 % cada 50 Ma
- 70S = 50S (23S + 5S) + 30S (16S)
# Procariota frente a eucariota
- Levadura ≈ 8 µm · bacilo ≈ 1 × 1–5 µm
- Solo procariotas: vacuolas de gas, inclusiones, **endosporas** · solo eucariotas: esteroles, centriolo, citoesqueleto
# Protozoos y hongos
- Flagelados (*Trypanosoma*, *Giardia*) · amebas (*Entamoeba*) · ciliados (*Paramecium*) · esporozoos (*Plasmodium*)
| Hongo | Hifas | Espora sexual |
|---|---|---|
| Ascomicetos | septadas | ascospora |
| Basidiomicetos | septadas | basidiospora |
| Zigomicetos | **cenocíticas** | zigospora |
| Oomicetos | **cenocíticas** | oospora |
| Deuteromicetos | septadas | ninguna conocida |
- Hongos mucosos: celulares (*Dictyostelium*) y acelulares (*Physarum*)
# Microalgas
- Verdes y *Euglena*: clorofila **b** · rojas: **d** + ficobiliproteínas · diatomeas, dinoflagelados y pardas: **c**
- *Euglena* sin pared · diatomeas de sílice
# Virus y subvirales
- Nucleocápside = ácido nucleico + cápside · virus desnudo o con **envuelta** (gemación)
- Morfologías: isométricos, varilla, complejos, pleomórficos
- Satélite (necesita virus) · viroide (ARN circular desnudo) · prión: PrPC y PrPSc misma secuencia (gen *Prnp*), distinto plegamiento
`,
    src: 'Diapositivas del Tema 1 (1.ª parte)',
    intro: R`Los grupos microbianos (bacterias, arqueas, hongos, hongos mucosos, protozoos, microalgas y virus), cómo se han clasificado los seres vivos (de 2 reinos a 5), el ARNr 16S como cronómetro evolutivo, procariotas frente a eucariotas y los agentes subvirales.`,
    theory: [
      { t: 'Los grupos de microorganismos', h: R`
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Tipo celular</th><th>Características</th></tr></thead><tbody>
<tr><td>Bacterias</td><td>Procariota</td><td>Unicelulares; fisión binaria; heterótrofas o autótrofas; pared <strong>con peptidoglicano</strong></td></tr>
<tr><td>Arqueas</td><td>Procariota</td><td>Unicelulares; a menudo fisión binaria; heterótrofas o autótrofas; pared <strong>sin peptidoglicano</strong></td></tr>
<tr><td>Virus</td><td>Acelular</td><td>Parásitos intracelulares obligados sin metabolismo propio; ADN <strong>o</strong> ARN</td></tr>
<tr><td>Hongos (levaduras y mohos)</td><td>Eucariota</td><td>Uni o pluricelulares; pared de <strong>quitina</strong>; reproducción sexual y asexual; heterótrofos <strong>por absorción</strong></td></tr>
<tr><td>Hongos mucosos</td><td>Eucariota</td><td>No son hongos verdaderos; móviles en alguna fase; nutrición <strong>por fagocitosis</strong>; forman esporas; muchos son Amoebozoa</td></tr>
<tr><td>Protozoos</td><td>Eucariota</td><td>Generalmente unicelulares y móviles; heterótrofos <strong>por ingestión</strong> (fagocitosis)</td></tr>
<tr><td>Microalgas</td><td>Eucariota</td><td>Uni o pluricelulares; sobre todo <strong>autótrofas fotosintéticas</strong>; de linajes distintos</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Cómo come cada eucariota: el hongo <strong>absorbe</strong> (como una esponja), el protozoo <strong>ingiere</strong> (se lo traga), el alga <strong>fabrica</strong> (fotosíntesis) y el hongo mucoso <strong>fagocita</strong> como un protozoo pero hace <strong>esporas</strong> como un hongo.</p></div>` },
      { t: 'De 2 reinos a 5', h: R`
<div class="tw"><table class="t"><thead><tr><th>Sistema</th><th>Reinos</th></tr></thead><tbody>
<tr><td>2 reinos (hasta el s. XIX)</td><td>Vegetal (Plantae) y Animal (Animalia)</td></tr>
<tr><td>3 reinos (Haeckel, 1866)</td><td>Plantae, Animalia y <strong>Protista</strong> (microorganismos)</td></tr>
<tr><td>4 reinos (Copeland, 1956)</td><td><strong>Monera</strong> (procariotas, protistas inferiores), <strong>Protoctista</strong> (eucariotas sin tejidos, protistas superiores), Metaphyta (pluricelulares fotosintéticos), Metazoa (pluricelulares no fotosintéticos)</td></tr>
<tr><td>5 reinos (Whittaker, 1969; Margulis, 1982)</td><td>Monera o Procaryotae; Protoctista (microalgas, protozoos, hongos mucosos); <strong>Fungi</strong> (hongos filamentosos y levaduras); Animalia (pluricelulares heterótrofos por ingestión); Plantae (pluricelulares fotosintéticos)</td></tr>
</tbody></table></div>
<div class="ojo"><p>Estas clasificaciones se basan sobre todo en <strong>semejanzas estructurales</strong> y no reflejan necesariamente relaciones evolutivas. Las relaciones evolutivas llegan con los cronómetros moleculares (los tres dominios de Woese).</p></div>
<div class="mnemo"><p>Años de los reinos: <strong>Haeckel 66</strong> (3), <strong>Copeland 56</strong> (4), <strong>Whittaker 69</strong> (5). «3-4-5 con 66-56-69».</p></div>` },
      { t: 'Cronómetros evolutivos: el ARNr 16S', h: R`
<p>Un <strong>cronómetro evolutivo</strong> es una molécula (ADN o proteína) cuya secuencia sirve para medir la distancia evolutiva entre organismos. Debe tener:</p>
<ul>
<li>Distribución <strong>universal</strong>.</li>
<li>La <strong>misma función</strong> en todos los organismos (homología funcional).</li>
<li>Regiones <strong>constantes y variables</strong>.</li>
<li>Una tasa de cambio adecuada a la distancia filogenética que se quiere medir.</li>
</ul>
<div class="key"><p>Se usa el <strong>ARNr 16S</strong> en procariotas (subunidad 30S del ribosoma 70S) y el <strong>ARNr 18S</strong> en eucariotas. ¿Por qué? Cambia poco (1–2 % cada 50 millones de años), es fácil de aislar y caracterizar y hay grandes bases de datos para comparar y alinear secuencias.</p></div>
<p>El ribosoma procariota 70S tiene una subunidad <strong>50S</strong> (ARNr 23S y 5S) y una <strong>30S</strong> (ARNr 16S).</p>` },
      { t: 'Procariota frente a eucariota', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Eucariota (p. ej., <em>Saccharomyces cerevisiae</em>)</th><th>Procariota (p. ej., <em>Escherichia coli</em>)</th></tr></thead><tbody>
<tr><td>Tamaño</td><td>Mayor: levadura ≈ 8 µm de diámetro</td><td>Menor: bacilo típico ≈ 1 µm × 1–5 µm</td></tr>
<tr><td>Núcleo</td><td>Membrana nuclear y nucléolo</td><td>Sin membrana nuclear</td></tr>
<tr><td>Orgánulos con membrana</td><td>Sí</td><td>No</td></tr>
<tr><td>Ribosomas</td><td>80S</td><td>70S</td></tr>
<tr><td>Esteroles en la membrana</td><td>Sí</td><td>No</td></tr>
<tr><td>Estructuras exclusivas</td><td>Centriolo, citoesqueleto</td><td>Vacuolas de gas, inclusiones citoplasmáticas, endosporas</td></tr>
</tbody></table></div>` },
      { t: 'Protozoos, hongos y hongos mucosos', h: R`
<h3>Protozoos</h3>
<p>Eucariotas unicelulares, <strong>sin pared</strong>, heterótrofos, generalmente incoloros y móviles.</p>
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Nombre común</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>Mastigophora</td><td>Flagelados</td><td><em>Trypanosoma</em>, <em>Giardia</em></td></tr>
<tr><td>Sarcodina</td><td>Amebas</td><td><em>Amoeba</em>, <em>Entamoeba</em></td></tr>
<tr><td>Ciliophora</td><td>Ciliados</td><td><em>Balantidium</em>, <em>Paramecium</em></td></tr>
<tr><td>Apicomplexa</td><td>Esporozoos</td><td><em>Plasmodium</em>, <em>Toxoplasma</em></td></tr>
</tbody></table></div>
<div class="mnemo"><p>Por cómo se mueven: <strong>Mastig</strong>- = látigo (flagelo), <strong>Sarco</strong>- = carne (pseudópodos de ameba), <strong>Cilio</strong>- = cilios, <strong>Apicomplexa</strong> = complejo apical, sin órganos de movimiento (esporozoos parásitos: <em>Plasmodium</em> de la malaria).</p></div>
<h3>Hongos</h3>
<p>Eucariotas uni o pluricelulares, heterótrofos, <strong>con pared</strong> y esporas de diversos tipos: mohos (filamentosos), levaduras (unicelulares) y setas (macroscópicos).</p>
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Nombre común</th><th>Hifas</th><th>Espora sexual</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>Ascomicetos</td><td>Hongos</td><td>Septadas</td><td>Ascospora</td><td><em>Neurospora</em>, <em>Saccharomyces</em></td></tr>
<tr><td>Basidiomicetos</td><td>Setas</td><td>Septadas</td><td>Basidiospora</td><td><em>Amanita</em>, <em>Agaricus</em></td></tr>
<tr><td>Zigomicetos</td><td>Hongos del pan</td><td>Cenocíticas</td><td>Zigospora</td><td><em>Mucor</em>, <em>Rhizopus</em></td></tr>
<tr><td>Oomicetos</td><td>Hongos acuáticos</td><td>Cenocíticas</td><td>Oospora</td><td><em>Allomyces</em></td></tr>
<tr><td>Deuteromicetos</td><td>Hongos imperfectos</td><td>Septadas</td><td>No tienen</td><td><em>Penicillium</em>, <em>Aspergillus</em>, <em>Candida</em></td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>Cenocíticas (sin tabiques) solo en Zigo y Oo</strong>: «los de la <strong>Z</strong> y la <strong>O</strong> no tienen paredes». Los deuteromicetos son «imperfectos» porque no se conoce su fase sexual.</p></div>
<h3>Hongos mucosos</h3>
<p>Eucariotas parecidos a los hongos (producen esporas) y a los protozoos (se mueven sobre superficies y se alimentan por fagocitosis).</p>
<ul>
<li><strong>Celulares</strong> (parecidos a amebas): <em>Dictyostelium</em>.</li>
<li><strong>Acelulares</strong>: masas amorfas de protoplasma (plasmodios): <em>Physarum</em>.</li>
</ul>` },
      { t: 'Microalgas', h: R`
<p>Eucariotas muy diversos con clorofila que realizan la <strong>fotosíntesis oxigénica</strong>; unicelulares o coloniales.</p>
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Nombre común</th><th>Pigmentos</th><th>Pared</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Chlorophyta</td><td>Algas verdes</td><td>Cl <em>a</em> y <em>b</em></td><td>Celulosa</td><td><em>Chlamydomonas</em></td></tr>
<tr><td>Euglenophyta</td><td>Euglenoides (flagelados)</td><td>Cl <em>a</em> y <em>b</em></td><td><strong>No tiene</strong></td><td><em>Euglena</em></td></tr>
<tr><td>Dinoflagelados</td><td>Dinoflagelados (flagelados)</td><td>Cl <em>a</em> y <em>c</em></td><td>Celulosa</td><td><em>Pfiesteria</em>, <em>Gonyaulax</em></td></tr>
<tr><td>Chrysophyta</td><td>Diatomeas</td><td>Cl <em>a</em> y <em>c</em></td><td><strong>Sílice</strong> (+ proteínas y polisacáridos)</td><td><em>Nitzschia</em></td></tr>
<tr><td>Phaeophyta</td><td>Algas pardas</td><td>Cl <em>a</em> y <em>c</em>, xantofilas</td><td>Celulosa</td><td><em>Laminaria</em></td></tr>
<tr><td>Rhodophyta</td><td>Algas rojas</td><td>Cl <em>a</em> y <em>d</em>, ficobiliproteínas</td><td>Celulosa</td><td><em>Polysiphonia</em></td></tr>
</tbody></table></div>
<div class="mnemo"><p>Clorofilas: las <strong>verdes y Euglena</strong> llevan <strong>b</strong> como las plantas; las <strong>rojas</strong> llevan <strong>d</strong>; el resto (diatomeas, dinoflagelados, pardas) llevan <strong>c</strong>. Euglena es la «desnuda» (sin pared) y la diatomea la de «cristal» (sílice).</p></div>` },
      { t: 'Virus', h: R`
<ul>
<li>Agentes infecciosos <strong>acelulares</strong> con <strong>un solo tipo de ácido nucleico</strong> que se replican dentro de células vivas usando su maquinaria: parasitismo estricto a nivel genético.</li>
<li><strong>Virión:</strong> partícula infectiva completa (madura) capaz de llevar el genoma a otra célula: es la fase extracelular del virus.</li>
<li><strong>Nucleocápside</strong> = ácido nucleico + cápside proteica. Si el virión es solo eso, es un virus <strong>desnudo</strong>.</li>
<li><strong>Envuelta</strong> (o peplos): bicapa lipídica tomada de membranas celulares con proteínas virales. Se adquiere por <strong>gemación</strong> a través de la membrana (retrovirus, sarampión).</li>
</ul>
<h3>Morfologías</h3>
<p><strong>Isométricos</strong> (SV40, AAV), <strong>en varilla</strong> (virus del mosaico del tabaco, mosaico enano del maíz), <strong>complejos</strong> (fago T2) y <strong>pleomórficos</strong> (gripe A).</p>
<h3>Genomas y replicasas</h3>
<div class="two">
<div class="note"><p><strong>Genomas:</strong> ADNmc (lineal o circular), ADNbc (lineal o circular), ADN circular parcialmente mc, ARNmc (+) mono o multipartito, ARNmc (−) mono o segmentado, ARNmc de doble sentido (ambisentido), ARNbc fragmentado y ARNmc (+) diploide.</p></div>
<div class="note"><p><strong>Replicasas:</strong> ADN polimerasas, ARN polimerasa ARN-dependiente, ARN polimerasa ARNbc-dependiente y <strong>transcriptasa inversa</strong>.</p></div>
</div>
<p class="hint">mc = monocatenario (una hebra); bc = bicatenario (dos hebras).</p>` },
      { t: 'Agentes subvirales', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Satélites</th><th>Viroides</th><th>Priones</th></tr></thead><tbody>
<tr><td>Naturaleza</td><td>ARNmc encapsidado</td><td>ARNmc <strong>circular</strong>, sin cápside ni envuelta</td><td><strong>Proteína</strong> mal plegada</td></tr>
<tr><td>Tamaño</td><td>500–2000 nt</td><td>200–400 nt</td><td>PrP<sup>Sc</sup>: 254 aa</td></tr>
<tr><td>Replicación</td><td>Necesitan un <strong>virus auxiliar</strong></td><td><strong>Autónoma</strong>; no codifican proteínas</td><td>Transmite su mal plegamiento a la proteína normal</td></tr>
<tr><td>Hospedador típico</td><td>Plantas (virus ARN)</td><td>Plantas (en 2019 también hongos, algas, protozoos, bacterias y arqueas)</td><td>Mamíferos</td></tr>
<tr><td>Detalle</td><td>Parásitos o comensales de su virus auxiliar</td><td>Forma de bastón o varilla</td><td>Encefalopatías espongiformes (TSE), scrapie, Creutzfeldt-Jakob</td></tr>
</tbody></table></div>
<div class="key"><p>Todas las células de mamífero tienen el gen <em>Prnp</em>, que codifica la proteína normal <strong>PrP<sup>C</sup></strong>, idéntica en secuencia a la infecciosa <strong>PrP<sup>Sc</sup></strong>. La diferencia es el plegamiento: PrP<sup>Sc</sup> resiste parcialmente las proteasas y deja un fragmento de <strong>141 aa</strong> que se acumula en fibrillas.</p></div>` },
    ],
    map: { t: 'Diversidad microbiana', c: [
      { t: 'Procariotas', c: [{ t: 'Bacterias: con peptidoglicano' }, { t: 'Arqueas: sin peptidoglicano' }] },
      { t: 'Eucariotas', c: [
        { t: 'Protozoos', n: 'Sin pared, heterótrofos por ingestión.', c: [{ t: 'Flagelados' }, { t: 'Amebas' }, { t: 'Ciliados' }, { t: 'Esporozoos' }] },
        { t: 'Hongos', n: 'Pared de quitina; absorción.', c: [{ t: 'Asco-, Basidio-: septadas' }, { t: 'Zigo-, Oo-: cenocíticas' }, { t: 'Deutero-: sin fase sexual' }] },
        { t: 'Hongos mucosos', c: [{ t: 'Celulares: Dictyostelium' }, { t: 'Acelulares: Physarum' }] },
        { t: 'Microalgas', n: 'Fotosíntesis oxigénica.', c: [{ t: 'Verdes, Euglena: Cl a+b' }, { t: 'Diatomeas: sílice' }, { t: 'Rojas: Cl a+d' }] }] },
      { t: 'Acelulares', c: [{ t: 'Virus', c: [{ t: 'Desnudos o con envuelta' }, { t: 'ADN o ARN' }] }, { t: 'Satélites: virus auxiliar' }, { t: 'Viroides: ARN circular' }, { t: 'Priones: proteína' }] },
      { t: 'Clasificación', c: [{ t: '2 → 3 → 4 → 5 reinos' }, { t: 'ARNr 16S / 18S' }] },
    ] },
    cards: [
      { f: 'Diferencia entre la pared de bacterias y arqueas', b: 'Las bacterias tienen peptidoglicano; las arqueas, no.' },
      { f: '¿Cómo se nutren los hongos?', b: 'Son heterótrofos por absorción. Su pared es de quitina.' },
      { f: '¿Por qué los hongos mucosos no son hongos verdaderos?', b: 'Se mueven en alguna fase y se alimentan por fagocitosis, como los protozoos (aunque forman esporas como los hongos). Muchos son Amoebozoa.' },
      { f: 'Protozoos: definición', b: 'Eucariotas unicelulares sin pared, heterótrofos, generalmente incoloros y móviles.' },
      { f: 'Los 4 grupos de protozoos y un ejemplo', b: 'Flagelados (Trypanosoma, Giardia), amebas (Amoeba, Entamoeba), ciliados (Paramecium, Balantidium) y esporozoos (Plasmodium, Toxoplasma).' },
      { f: 'Grupos de hongos con hifas cenocíticas', b: 'Zigomicetos (Mucor, Rhizopus) y oomicetos (Allomyces).', m: 'Los de la Z y la O no tienen tabiques.' },
      { f: 'Espora sexual de ascomicetos y basidiomicetos', b: 'Ascospora y basidiospora.' },
      { f: 'Deuteromicetos', b: 'Hongos imperfectos: sin esporas sexuales conocidas. Penicillium, Aspergillus, Candida.' },
      { f: 'Ejemplos de hongo mucoso celular y acelular', b: 'Celular: Dictyostelium. Acelular (plasmodio): Physarum.' },
      { f: 'Microalga sin pared', b: 'Euglena (Euglenophyta).' },
      { f: 'Pared de las diatomeas', b: 'De sílice (con proteínas y polisacáridos).' },
      { f: 'Pigmentos de las algas rojas', b: 'Clorofilas a y d y ficobiliproteínas.' },
      { f: 'Sistema de 3 reinos', b: 'Haeckel, 1866: Plantae, Animalia y Protista.' },
      { f: 'Sistema de 5 reinos', b: 'Whittaker (1969) y Margulis (1982): Monera, Protoctista, Fungi, Animalia y Plantae.' },
      { f: '¿Qué critica el temario de los sistemas de reinos?', b: 'Se basan en semejanzas estructurales y no reflejan necesariamente relaciones evolutivas.' },
      { f: '¿Qué es un cronómetro evolutivo?', b: 'Una molécula de ADN o proteína cuya secuencia mide la distancia evolutiva entre organismos.' },
      { f: 'Requisitos de un cronómetro evolutivo', b: 'Distribución universal, misma función en todos, regiones constantes y variables, y tasa de cambio adecuada a la distancia que se mide.' },
      { f: '¿Qué ARNr se usa en procariotas y en eucariotas?', b: 'Procariotas: 16S. Eucariotas: 18S.' },
      { f: 'Tasa de cambio del ARNr 16S', b: '1–2 % cada 50 millones de años.' },
      { f: 'Composición del ribosoma 70S', b: 'Subunidad 50S (ARNr 23S y 5S) + subunidad 30S (ARNr 16S).' },
      { f: 'Tamaño de una levadura y de un bacilo típico', b: 'Levadura ≈ 8 µm de diámetro; bacilo ≈ 1 µm × 1–5 µm.' },
      { f: 'Estructuras exclusivas de procariotas', b: 'Vacuolas de gas, inclusiones citoplasmáticas y endosporas.' },
      { f: 'Virión', b: 'Partícula vírica infectiva completa (madura), capaz de transferir el genoma a otra célula: la fase extracelular del virus.' },
      { f: 'Nucleocápside y virus desnudo', b: 'Nucleocápside = ácido nucleico + cápside. Un virus desnudo es solo nucleocápside, sin envuelta.' },
      { f: 'Envuelta o peplos', b: 'Bicapa lipídica de origen celular con proteínas virales; se adquiere por gemación.' },
      { f: 'Viroides', b: 'ARNmc circular de 200–400 nt, sin cápside, que no codifica proteínas y se replica de forma autónoma. Patógenos de plantas.' },
      { f: 'Satélites', b: 'ARNmc de 500–2000 nt encapsidado que necesita un virus auxiliar para multiplicarse.' },
      { f: 'Priones', b: 'Proteínas mal plegadas que transmiten su forma a la proteína normal. Causan encefalopatías espongiformes (scrapie, Creutzfeldt-Jakob).' },
      { f: 'PrPᶜ frente a PrPˢᶜ', b: 'Misma secuencia (gen Prnp); PrPˢᶜ está mal plegada, resiste en parte las proteasas y deja un fragmento de 141 aa que forma fibrillas.' },
    ],
    quiz: [
      { q: '¿Qué grupo eucariota se nutre por absorción?', o: ['Protozoos', 'Hongos', 'Hongos mucosos', 'Microalgas'], a: 1 },
      { q: '¿Cuál de estos protozoos es un esporozoo?', o: ['Giardia', 'Paramecium', 'Plasmodium', 'Entamoeba'], a: 2 },
      { q: 'Los hongos del pan (Mucor, Rhizopus) son…', o: ['Ascomicetos', 'Basidiomicetos', 'Zigomicetos', 'Deuteromicetos'], a: 2 },
      { q: 'Penicillium y Aspergillus se clasifican como…', o: ['Deuteromicetos (imperfectos)', 'Oomicetos', 'Basidiomicetos', 'Hongos mucosos'], a: 0 },
      { q: 'La pared de las diatomeas es de…', o: ['Celulosa', 'Quitina', 'Sílice', 'Peptidoglicano'], a: 2 },
      { q: 'El reino Protista (3 reinos) lo propuso…', o: ['Whittaker', 'Copeland', 'Haeckel', 'Margulis'], a: 2 },
      { q: 'El cronómetro evolutivo de los procariotas es…', o: ['ARNr 18S', 'ARNr 16S', 'ARNr 5S', 'Citocromo c'], a: 1 },
      { q: '¿Cuál NO es requisito de un cronómetro evolutivo?', o: ['Distribución universal', 'Regiones constantes y variables', 'Función distinta en cada organismo', 'Tasa de cambio adecuada'], a: 2, w: 'Debe ser funcionalmente homólogo: la misma función en todos.' },
      { q: '¿Qué estructura es exclusiva de los eucariotas?', o: ['Vacuolas de gas', 'Endosporas', 'Centriolo', 'Ribosomas 70S'], a: 2 },
      { q: 'Un viroide es…', o: ['ARN circular desnudo que no codifica proteínas', 'Una proteína mal plegada', 'ARN que necesita un virus auxiliar', 'Un virus de bacterias'], a: 0 },
      { q: 'Los priones causan…', o: ['Mosaico del tabaco', 'Encefalopatías espongiformes', 'Malaria', 'Fiebre amarilla'], a: 1 },
      { q: 'Los virus con envuelta la obtienen por…', o: ['Fisión binaria', 'Gemación a través de una membrana celular', 'Síntesis propia de lípidos', 'Fagocitosis'], a: 1 },
      { q: 'Los ribosomas de los eucariotas son…', o: ['70S', '80S', '50S', '30S'], a: 1 },
    ],
    order: [
      { t: 'Clasificaciones (de la más antigua a la más reciente)', i: ['2 reinos: Plantae y Animalia', '3 reinos: Haeckel (1866)', '4 reinos: Copeland (1956)', '5 reinos: Whittaker (1969)'] },
      { t: 'Agentes subvirales de mayor a menor tamaño genómico', i: ['Satélites: 500–2000 nt', 'Viroides: 200–400 nt', 'Priones: sin ácido nucleico'] },
    ],
    match: [
      { t: 'Protozoo y grupo', p: [['Trypanosoma', 'Flagelados'], ['Entamoeba', 'Amebas'], ['Paramecium', 'Ciliados'], ['Toxoplasma', 'Esporozoos']] },
      { t: 'Hongo y grupo', p: [['Saccharomyces', 'Ascomicetos'], ['Agaricus', 'Basidiomicetos'], ['Rhizopus', 'Zigomicetos'], ['Allomyces', 'Oomicetos'], ['Candida', 'Deuteromicetos']] },
      { t: 'Microalga y rasgo', p: [['Euglena', 'Sin pared'], ['Nitzschia (diatomea)', 'Pared de sílice'], ['Polysiphonia (roja)', 'Clorofila d y ficobiliproteínas'], ['Chlamydomonas (verde)', 'Clorofila a y b'], ['Laminaria (parda)', 'Xantofilas']] },
    ],
    prac: ['grupo', 'vf1'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 1 (c) · TAXONOMÍA Y GRUPOS FILOGENÉTICOS                         */
  /* ===================================================================== */
  T.push({
    id: 'taxonomia', group: 't1', title: 'Tema 1 · Taxonomía y grupos filogenéticos', short: 'Taxonomía y dominios',
    sheet: R`
# Taxonomía
- **C**lasificación → **N**omenclatura → **I**dentificación
- Cultivo mixto → aislamiento → **cultivo puro** (axénico) → **cepa** → **especie** (con su **cepa tipo**)
- Dominio → reino → filo → clase → orden → familia → género → especie
? «De Repente Fui a Clase y Olvidé Firmar el Gran Examen»
- Binomial en latín y en cursiva: *Bacillus subtilis* · nombres no ambiguos y estables
# Caracteres
- **Fenotípicos**: morfología, fisiología, bioquímica, quimiotaxonomía, serología y fagotipia
- **Genotípicos**: % G+C y Tm, hibridación, secuenciación (ARNr)
- Molecular: uniforme, estable, sencilla y filogenética
> Genomoespecie: ADN-ADN ≥ **70 %** y ΔTm ≤ **5 °C** · especie polifásica: además ARNr 16S > **97 %**
- Sistemas artificiales (fenéticos) · naturales (filogenéticos)
# Archaea
- **Crenarchaeota**: calor y azufre; Thermoproteales, Desulfurococcales, Sulfolobales (termoacidófilos); nunca Calvin
- **Euryarchaeota**: metanógenos (anaerobios; Methanobacteriales con pseudomureína), halobacterias, termoplasmas (**sin pared**), Archaeoglobales (sulfato), termococos
# Bacteria
| Filo | Rasgo |
|---|---|
| Aquificae | termófilos, usan H₂ |
| Deinococcus-Thermus | resistentes a la radiación |
| Chloroflexi | verdes **no** del azufre |
| Chlorobi | verdes **del** azufre |
| Cyanobacteria | fotosíntesis oxigénica, heterocistos |
| Firmicutes (Gram +) | **bajo** G+C: *Bacillus*, *Clostridium* |
| Actinobacteria (Gram +) | **alto** G+C: *Streptomyces*, micobacterias |
| Tenericutes | micoplasmas, sin pared |
| Planctomycetes | gemación, sin peptidoglicano |
| Chlamydiae | parásitos intracelulares obligados |
# Proteobacteria
- **α**: *Nitrobacter*, rizobios, *Rickettsia* · **β**: *Nitrosomonas*, *Neisseria*
- **γ**: *Pseudomonas*, enterobacterias, *Vibrio*, *Azotobacter* · **δ**: *Bdellovibrio*, *Desulfovibrio*, mixobacterias · **ε**: *Campylobacter*, *Helicobacter*
? Nitroso**monas** (β) amonio → nitrito · Nitro**bacter** (α) nitrito → nitrato
`,
    src: 'Diapositivas del Tema 1 (2.ª parte) y documento suplementario de dominios',
    intro: R`Clasificación, nomenclatura e identificación; cultivo puro, cepa, cepa tipo y especie; los caracteres que se usan para clasificar (fenotípicos y genotípicos), la taxonomía polifásica y los principales grupos de arqueas y bacterias.`,
    theory: [
      { t: 'Taxonomía y sistemática', h: R`
<p><strong>Taxonomía:</strong> ciencia de los principios, métodos y fines de la clasificación; en biología, la ordenación jerarquizada y sistemática de los organismos. Tiene tres partes:</p>
<ul>
<li><strong>Clasificación:</strong> ordenar los organismos en grupos (taxones) según sus similitudes y relaciones.</li>
<li><strong>Nomenclatura:</strong> poner nombre a los grupos según normas internacionales.</li>
<li><strong>Identificación:</strong> incluir un organismo recién aislado en un taxón ya establecido.</li>
</ul>
<div class="mnemo"><p><strong>C-N-I</strong>: primero se <strong>C</strong>rean los cajones, luego se les pone <strong>N</strong>ombre y después se <strong>I</strong>dentifica qué va en cada uno.</p></div>
<h3>Del cultivo mixto a la especie</h3>
<p>Cultivo mixto → aislamiento → <strong>cultivo puro</strong> → <strong>cepa</strong> → <strong>especie</strong> (con su <strong>cepa tipo</strong>).</p>
<div class="tw"><table class="t"><thead><tr><th>Concepto</th><th>Definición</th></tr></thead><tbody>
<tr><td>Cultivo puro (axénico)</td><td>Una única clase de microorganismo, sea cual sea su número, sin otros organismos. En sentido estricto, procede de <strong>una sola célula</strong></td></tr>
<tr><td>Cepa</td><td>Bacterias que proceden de un cultivo puro, con los cultivos sucesivos desde el aislamiento inicial. Cada cepa tiene un origen e historia concretos</td></tr>
<tr><td>Cepa tipo</td><td>La cepa que sirve de modelo del nombre de la especie y ejemplo permanente de ella</td></tr>
<tr><td>Especie bacteriana</td><td>Conjunto de <strong>cepas</strong> con muchas propiedades en común y lo bastante distintas de otros conjuntos como para ser la unidad taxonómica básica. Consta de la cepa tipo y de las cepas suficientemente parecidas a ella</td></tr>
</tbody></table></div>` },
      { t: 'Jerarquía y nomenclatura', h: R`
<p><strong>Dominio → Reino → Filo → Clase → Orden → Familia → Género → Especie</strong>. La <strong>especie</strong> es la unidad taxonómica básica.</p>
<div class="mnemo"><p>«<strong>D</strong>e <strong>R</strong>epente <strong>F</strong>ui a <strong>C</strong>lase y <strong>O</strong>lvidé <strong>F</strong>irmar el <strong>G</strong>ran <strong>E</strong>xamen».</p></div>
<ul>
<li>Normas para Bacteria y Archaea: <em>International Code of Nomenclature of Bacteria</em> (1975) y <em>Bacteriological Code</em> (1992). Los nombres deben ser <strong>no ambiguos y estables</strong>.</li>
<li>Nombres <strong>informales</strong> (bacilo) y <strong>científicos</strong> (<em>Bacillus subtilis</em>): sistema <strong>binomial</strong> en latín, género + epíteto específico, <strong>siempre en cursiva</strong>.</li>
</ul>
<div class="ej"><p>Orden Legionellales → familia Legionellaceae → género <em>Legionella</em> → especie <em>Legionella pneumophila</em>.</p></div>
<div class="ojo"><p>La diapositiva pone la clase «Alphaproteobacteria» encima de Legionellales, pero <em>Legionella</em> es una <strong>Gammaproteobacteria</strong>. Si en el examen sale el ejemplo, fíjate en la jerarquía, no en la clase.</p></div>` },
      { t: 'Caracteres para clasificar', h: R`
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Carácter</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td rowspan="5">Fenotípicos<br><span class="hint">(taxonomía convencional)</span></td><td>Morfológicos</td><td>Forma, agrupación, tipo Gram, movilidad</td></tr>
<tr><td>Fisiológicos</td><td>Necesidad de oxígeno, temperatura de crecimiento</td></tr>
<tr><td>Bioquímicos</td><td>Fuente de carbono y energía, tipo metabólico, actividades enzimáticas</td></tr>
<tr><td>Quimiotaxonomía</td><td>Composición química: perfil de ácidos grasos, citocromo c</td></tr>
<tr><td>Serología, fagotipia</td><td>Categorías por debajo de especie</td></tr>
<tr><td rowspan="3">Genotípicos<br><span class="hint">(taxonomía molecular)</span></td><td>% G+C y Tm</td><td>Composición de bases</td></tr>
<tr><td>Hibridación</td><td>ADN/ADN, ADN/ARN, ARN/ARN</td></tr>
<tr><td>Secuenciación</td><td>ADN, ARNr: da relaciones filogenéticas</td></tr>
</tbody></table></div>
<div class="key"><p><strong>Genomoespecie:</strong> similitud ADN-ADN <strong>≥ 70 %</strong> y diferencia de Tm <strong>≤ 5 °C</strong>.</p></div>
<p><strong>Ventajas de la taxonomía molecular:</strong> uniformidad (concepto de especie más uniforme), estabilidad (no cambia a menudo), sencillez (menos caracteres) e información filogenética.</p>
<div class="mnemo"><p>«<strong>70 y 5</strong>»: setenta por ciento de hibridación, cinco grados de Tm.</p></div>` },
      { t: 'Sistemas de clasificación y taxonomía polifásica', h: R`
<div class="two">
<div class="note"><p><strong>Artificiales:</strong> agrupan por <strong>semejanzas fenéticas</strong> (lo que se observa).</p></div>
<div class="note"><p><strong>Naturales:</strong> agrupan por <strong>relaciones evolutivas o filogenéticas</strong>.</p></div>
</div>
<div class="key"><p><strong>Especie bacteriana polifásica:</strong> conjunto de cepas originadas de una población ancestral común, con cierta consistencia <strong>fenotípica</strong>, una homología <strong>ADN-ADN</strong> significativa y <strong>más de un 97 %</strong> de similitud en la secuencia del <strong>ARNr 16S</strong>.</p></div>
<div class="mnemo"><p>Los tres números de la especie: <strong>97</strong> (% ARNr 16S), <strong>70</strong> (% hibridación ADN-ADN) y <strong>5</strong> (°C de ΔTm).</p></div>` },
      { t: 'Principales grupos de Archaea', h: R`
<h3>Filo Crenarchaeota</h3>
<p>Termófilos o hipertermófilos obligados, casi siempre anaerobios estrictos y muchos acidófilos; de aguas y suelos calentados geotérmicamente y ricos en azufre. Quimiorganótrofos que respiran S⁰, o quimiolitótrofos (H₂/CO₂) que <strong>nunca</strong> tienen ciclo de Calvin.</p>
<div class="tw"><table class="t"><thead><tr><th>Orden (clase Thermoprotei)</th><th>Rasgos</th></tr></thead><tbody>
<tr><td>Thermoproteales</td><td>Bacilos hipertermófilos, generalmente acidófilos; pared glucoproteica; anaerobios estrictos o facultativos</td></tr>
<tr><td>Desulfurococcales</td><td>Cocos hipertermófilos a pH neutro; pared glucoproteica o proteica</td></tr>
<tr><td>Sulfolobales</td><td>Cocos <strong>termoacidófilos</strong>; pared con lipoproteínas y polisacáridos; generalmente aerobios</td></tr>
</tbody></table></div>
<h3>Filo Euryarchaeota</h3>
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Rasgos</th></tr></thead><tbody>
<tr><td><strong>Metanógenos</strong></td><td>Anaerobios estrictos que producen <strong>metano</strong>; autótrofos o heterótrofos (formiato, acetato). <em>Methanopyrales</em>: hipertermófilo. <em>Methanobacteriales</em>: pared de <strong>pseudomureína</strong>. <em>Methanococcales, Methanomicrobiales, Methanosarcinales</em>: paredes de proteínas, glucoproteínas o heteropolisacáridos; algunos halófilos</td></tr>
<tr><td><strong>Halobacterias</strong></td><td>Halófilas aerobias; quimiorganótrofas (pueden crecer sin O₂)</td></tr>
<tr><td><strong>Termoplasmas</strong></td><td>Pleomórficas <strong>sin pared</strong>; membrana con tetraéteres de glicerol; termoacidófilas</td></tr>
<tr><td>Reductoras de sulfato (<em>Archaeoglobales</em>)</td><td>Cocoides con pared glucoproteica; hipertermófilas</td></tr>
<tr><td>Termococos (<em>Thermococcales</em>)</td><td>Cocos hipertermófilos, anaerobios estrictos, metabolizan S⁰; quimiorganótrofos</td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>Crena</strong>rchaeota = «calor y azufre». <strong>Eury</strong>archaeota (de <em>eury</em>, amplio) = el filo «variado»: metano, sal, sin pared, sulfato.</p></div>
<div class="eco"><p>Los metanógenos producen metano en ambientes anóxicos (sedimentos, arrozales, rumen): relevantes para el ciclo del carbono y el efecto invernadero.</p></div>` },
      { t: 'Principales grupos de Bacteria', h: R`
<div class="tw"><table class="t"><thead><tr><th>Filo</th><th>Gram</th><th>Rasgos y ejemplos</th></tr></thead><tbody>
<tr><td>Aquificae</td><td>−</td><td>Termófilos (65–85 °C); quimiolitótrofos que usan H₂ (<em>Aquifex</em>, <em>Hydrogenobacter</em>)</td></tr>
<tr><td>Thermotogae</td><td>−</td><td>Hipertermófilos anaerobios estrictos; sin ácido meso-diaminopimélico en el peptidoglicano</td></tr>
<tr><td>Deinococcus-Thermus</td><td>+ / −</td><td><em>Deinococcales</em>: Gram + extraordinariamente <strong>resistentes a las radiaciones</strong>. <em>Thermales</em>: Gram − termófilos</td></tr>
<tr><td>Chloroflexi</td><td>−</td><td>Filamentosas con deslizamiento; «bacterias verdes no del azufre» (fotótrofas anoxigénicas)</td></tr>
<tr><td><strong>Cyanobacteria</strong></td><td>−</td><td>Fotótrofas <strong>oxigénicas</strong>; algunas fijan N₂ en <strong>heterocistos</strong>; también acinetos</td></tr>
<tr><td>Chlorobi</td><td>−</td><td>«Bacterias verdes del azufre»: anaerobias y fotótrofas obligadas</td></tr>
<tr><td><strong>Proteobacteria</strong></td><td>−</td><td>«Bacterias púrpuras»; cinco clases (abajo)</td></tr>
<tr><td>Firmicutes</td><td>+</td><td><strong>Bajo G+C</strong>: <em>Clostridia</em> (fermentadores; <em>Heliobacterium</em>, <em>Desulfotomaculum</em>) y <em>Bacilli</em> (<em>Bacillus</em>, <em>Staphylococcus</em>, <em>Streptococcus</em>, <em>Lactobacillus</em>)</td></tr>
<tr><td>Tenericutes (Mollicutes)</td><td>—</td><td><strong>Micoplasmas</strong> (sin pared)</td></tr>
<tr><td>Spirochaetes</td><td>−</td><td>Espiroquetas: <em>Treponema</em>, <em>Borrelia</em></td></tr>
<tr><td>Planctomycetes</td><td>−</td><td>Se dividen por <strong>gemación</strong> y <strong>no tienen peptidoglicano</strong></td></tr>
<tr><td>Chlamydiae</td><td>−</td><td>Parásitos intracelulares obligados; pared sin ácido murámico (o con trazas)</td></tr>
<tr><td>Bacteroidetes</td><td>−</td><td><em>Bacteroides</em>, <em>Flavobacterium</em>, citofagas deslizantes</td></tr>
<tr><td>Fusobacteria</td><td>−</td><td>Bacilos anaerobios quimiorganótrofos</td></tr>
<tr><td>Actinobacteria</td><td>+</td><td><strong>Alto G+C</strong>: actinomicetos (<em>Streptomyces</em>, <em>Nocardia</em>), corinebacterias, <strong>micobacterias</strong>, bifidobacterias</td></tr>
</tbody></table></div>
<h3>Las cinco clases de Proteobacteria</h3>
<div class="tw"><table class="t"><thead><tr><th>Clase</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>Alpha</td><td>Púrpuras no del azufre (<em>Rhodospirillum</em>), <em>Nitrobacter</em>, rizobios, <em>Rickettsia</em>, <em>Brucella</em></td></tr>
<tr><td>Beta</td><td><em>Rhodocyclus</em>, <em>Nitrosomonas</em>, <em>Thiobacillus</em>, <em>Burkholderia</em>, <em>Bordetella</em>, <em>Neisseria</em></td></tr>
<tr><td>Gamma</td><td>La mayoría quimiorganótrofos: <em>Pseudomonas</em>, enterobacterias, <em>Vibrio</em>, <em>Azotobacter</em>; púrpuras del azufre (Chromatiales); <em>Thiothrix</em></td></tr>
<tr><td>Delta</td><td>Depredadoras (<em>Bdellovibrio</em>), mixobacterias, reductoras de sulfato (<em>Desulfovibrio</em>)</td></tr>
<tr><td>Epsilon</td><td>Microaerófilas helicoidales o vibrioides: <em>Campylobacter</em>, <em>Helicobacter</em></td></tr>
</tbody></table></div>
<div class="mnemo"><p>Gram + con G+C: <strong>F</strong>irmicutes = «<strong>F</strong>lojo» (bajo) y <strong>A</strong>ctinobacteria = «<strong>A</strong>lto». Las nitrificantes: <em>Nitroso</em>monas en <strong>β</strong> (amonio → nitrito) y <em>Nitro</em>bacter en <strong>α</strong> (nitrito → nitrato).</p></div>
<div class="eco"><p>Ciclo del nitrógeno en depuradoras y suelos: <em>Nitrosomonas</em> y <em>Nitrobacter</em> (nitrificación), rizobios (fijación de N₂ en simbiosis con leguminosas) y cianobacterias con heterocistos (fijación en el agua).</p></div>` },
    ],
    map: { t: 'Taxonomía microbiana', c: [
      { t: 'Partes', c: [{ t: 'Clasificación' }, { t: 'Nomenclatura', n: 'Binomial, latín, cursiva.' }, { t: 'Identificación' }] },
      { t: 'Conceptos', c: [{ t: 'Cultivo puro (axénico)' }, { t: 'Cepa' }, { t: 'Cepa tipo' }, { t: 'Especie = conjunto de cepas' }] },
      { t: 'Caracteres', c: [
        { t: 'Fenotípicos', c: [{ t: 'Morfológicos' }, { t: 'Fisiológicos' }, { t: 'Bioquímicos' }, { t: 'Quimiotaxonomía' }, { t: 'Serología, fagotipia' }] },
        { t: 'Genotípicos', c: [{ t: '% G+C y Tm' }, { t: 'Hibridación ≥ 70 %, ΔTm ≤ 5 °C' }, { t: 'Secuenciación ARNr' }] }] },
      { t: 'Especie polifásica', n: 'Fenotipo + ADN-ADN + > 97 % ARNr 16S.' },
      { t: 'Archaea', c: [{ t: 'Crenarchaeota: calor y azufre' }, { t: 'Euryarchaeota', c: [{ t: 'Metanógenos' }, { t: 'Halobacterias' }, { t: 'Termoplasmas' }] }] },
      { t: 'Bacteria', c: [{ t: 'Proteobacteria (α β γ δ ε)' }, { t: 'Cyanobacteria' }, { t: 'Firmicutes: Gram +, bajo G+C' }, { t: 'Actinobacteria: Gram +, alto G+C' }] },
    ] },
    cards: [
      { f: 'Las tres partes de la taxonomía', b: 'Clasificación (agrupar), nomenclatura (nombrar) e identificación (asignar un aislado nuevo a un taxón existente).' },
      { f: 'Cultivo puro', b: 'Una sola clase de microorganismo, sin otros organismos (axénico). En sentido estricto, procede de una sola célula.' },
      { f: 'Cepa', b: 'Bacterias que proceden de un cultivo puro y sus cultivos sucesivos desde el aislamiento inicial; con origen e historia concretos.' },
      { f: 'Cepa tipo', b: 'La cepa que sirve de modelo del nombre de la especie y ejemplo permanente de ella.' },
      { f: 'Especie bacteriana', b: 'Conjunto de cepas con muchas propiedades en común, distinguible de otros conjuntos: la unidad taxonómica básica.' },
      { f: 'Jerarquía taxonómica', b: 'Dominio, reino, filo, clase, orden, familia, género y especie.', m: '«De Repente Fui a Clase y Olvidé Firmar el Gran Examen».' },
      { f: 'Cómo se escribe un nombre científico bacteriano', b: 'Sistema binomial en latín (género + epíteto), siempre en cursiva: Bacillus subtilis.' },
      { f: 'Caracteres fenotípicos', b: 'Morfológicos, fisiológicos, bioquímicos, quimiotaxonómicos, serología y fagotipia.' },
      { f: 'Caracteres genotípicos', b: '% G+C y Tm, hibridación de ácidos nucleicos y secuenciación (ADN, ARNr).' },
      { f: 'Genomoespecie', b: 'Similitud ADN-ADN ≥ 70 % y diferencia de Tm ≤ 5 °C.', m: '«70 y 5».' },
      { f: 'Ventajas de la taxonomía molecular', b: 'Uniformidad, estabilidad, sencillez e información filogenética.' },
      { f: 'Sistemas artificiales frente a naturales', b: 'Artificiales: semejanzas fenéticas. Naturales: relaciones evolutivas (filogenéticas).' },
      { f: 'Especie polifásica', b: 'Cepas de un ancestro común con consistencia fenotípica, homología ADN-ADN significativa y > 97 % de similitud en el ARNr 16S.' },
      { f: 'Crenarchaeota', b: 'Termófilos o hipertermófilos, casi siempre anaerobios, muchos acidófilos; ambientes geotérmicos ricos en azufre. Nunca ciclo de Calvin.' },
      { f: 'Metanógenos', b: 'Euryarchaeota anaerobias estrictas que producen metano. Methanobacteriales tienen pared de pseudomureína.' },
      { f: 'Arqueas sin pared', b: 'Termoplasmas (Thermoplasma; también Ferroplasma): pleomórficas, termoacidófilas, con tetraéteres de glicerol.' },
      { f: 'Halobacterias', b: 'Euryarchaeota halófilas aerobias y quimiorganótrofas.' },
      { f: 'Filo bacteriano resistente a la radiación', b: 'Deinococcus-Thermus (orden Deinococcales, Gram +).' },
      { f: 'Bacterias verdes del azufre y no del azufre', b: 'Del azufre: Chlorobi. No del azufre: Chloroflexi.' },
      { f: 'Bacterias que se dividen por gemación y no tienen peptidoglicano', b: 'Planctomycetes.' },
      { f: 'Firmicutes frente a Actinobacteria', b: 'Ambos Gram +. Firmicutes: bajo G+C (Bacillus, Clostridium). Actinobacteria: alto G+C (Streptomyces, micobacterias).' },
      { f: 'Clase de Nitrosomonas y de Nitrobacter', b: 'Nitrosomonas: Betaproteobacteria. Nitrobacter: Alphaproteobacteria.' },
      { f: 'Clase de Bdellovibrio y Desulfovibrio', b: 'Deltaproteobacteria (depredadoras y reductoras de sulfato).' },
      { f: 'Epsilonproteobacteria', b: 'Bacilos helicoidales o vibrioides, microaerófilos y móviles: Campylobacter y Helicobacter.' },
      { f: 'Chlamydiae', b: 'Parásitos intracelulares obligados de mamíferos y aves; pared tipo Gram − sin (o con trazas de) ácido murámico.' },
    ],
    quiz: [
      { q: 'Incluir un aislado nuevo en un taxón ya establecido es…', o: ['Clasificación', 'Nomenclatura', 'Identificación', 'Fagotipia'], a: 2 },
      { q: 'La unidad taxonómica básica es…', o: ['La cepa', 'La especie', 'El género', 'La cepa tipo'], a: 1 },
      { q: 'Criterio de genomoespecie', o: ['ADN-ADN ≥ 70 % y ΔTm ≤ 5 °C', 'ARNr 16S ≥ 70 %', 'ADN-ADN ≥ 97 %', 'G+C ≥ 50 %'], a: 0 },
      { q: 'Similitud de ARNr 16S en la especie polifásica', o: ['> 50 %', '> 70 %', '> 97 %', '100 %'], a: 2 },
      { q: 'El perfil de ácidos grasos es un carácter…', o: ['Genotípico', 'Quimiotaxonómico', 'Serológico', 'Morfológico'], a: 1 },
      { q: 'Los sistemas de clasificación naturales agrupan por…', o: ['Semejanzas fenéticas', 'Relaciones evolutivas', 'Utilidad práctica', 'Patogenicidad'], a: 1 },
      { q: 'Las arqueas con pared de pseudomureína son…', o: ['Halobacterias', 'Methanobacteriales', 'Sulfolobales', 'Termoplasmas'], a: 1 },
      { q: '¿Qué grupo de arqueas carece de pared?', o: ['Termoplasmas', 'Termococos', 'Metanógenos', 'Desulfurococcales'], a: 0 },
      { q: '¿Qué filo bacteriano realiza fotosíntesis oxigénica?', o: ['Chlorobi', 'Chloroflexi', 'Cyanobacteria', 'Aquificae'], a: 2 },
      { q: 'Bacterias Gram + con alto contenido en G+C', o: ['Firmicutes', 'Actinobacteria', 'Bacteroidetes', 'Proteobacteria'], a: 1 },
      { q: 'Helicobacter y Campylobacter pertenecen a…', o: ['Alphaproteobacteria', 'Gammaproteobacteria', 'Deltaproteobacteria', 'Epsilonproteobacteria'], a: 3 },
      { q: 'Los nombres científicos de las bacterias se escriben…', o: ['En mayúsculas', 'En cursiva, binomiales y en latín', 'Solo con el género', 'Entre comillas'], a: 1 },
    ],
    order: [
      { t: 'Jerarquía taxonómica (de mayor a menor)', i: ['Dominio', 'Reino', 'Filo', 'Clase', 'Orden', 'Familia', 'Género', 'Especie'] },
      { t: 'Del aislamiento a la especie', i: ['Cultivo mixto', 'Aislamiento', 'Cultivo puro', 'Cepa', 'Especie'] },
    ],
    match: [
      { t: 'Carácter y tipo', p: [['Forma y tinción de Gram', 'Morfológico'], ['Temperatura de crecimiento', 'Fisiológico'], ['Actividades enzimáticas', 'Bioquímico'], ['Perfil de ácidos grasos', 'Quimiotaxonomía'], ['Hibridación ADN-ADN', 'Genotípico']] },
      { t: 'Bacteria y grupo', p: [['Nitrosomonas', 'Betaproteobacteria'], ['Rhizobium', 'Alphaproteobacteria'], ['Pseudomonas', 'Gammaproteobacteria'], ['Desulfovibrio', 'Deltaproteobacteria'], ['Streptomyces', 'Actinobacteria'], ['Bacillus', 'Firmicutes']] },
    ],
    prac: ['dominio', 'vf1'],
    links: [
      { t: 'LPSN · List of Prokaryotic names with Standing in Nomenclature', u: 'https://lpsn.dsmz.de/', d: 'Base de datos oficial de nombres de bacterias y arqueas, con su cepa tipo y su clasificación.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 2 · MICROORGANISMOS Y AMBIENTE                                   */
  /* ===================================================================== */
  // Curva de crecimiento con temperaturas cardinales (modelo de Rosso): sube despacio y cae en picado
  const card = (tmin, topt, tmax) => T => {
    if (T <= tmin || T >= tmax) return 0;
    const num = (T - tmax) * (T - tmin) * (T - tmin);
    const den = (topt - tmin) * ((topt - tmin) * (T - topt) - (topt - tmax) * (topt + tmin - 2 * T));
    return Math.max(0, num / den);
  };
  const TUBES = (() => {
    // [nombre, función que da la densidad de colonias según la profundidad (0 arriba, 1 abajo)]
    const kinds = [
      ['Aerobio obligado', y => y < 0.1 ? 1 : 0],
      ['Anaerobio obligado', y => y > 0.12 ? Math.pow((y - 0.12) / 0.88, 1.6) : 0],
      ['Anaerobio facultativo', y => y < 0.1 ? 1 : 0.35],
      ['Microaerófilo', y => (y > 0.11 && y < 0.24) ? 1 : 0],
      ['Aerotolerante', y => 0.45],
    ];
    let out = '';
    kinds.forEach(([name, dens], k) => {
      const x = 40 + k * 128, r = rnd(17 + k * 31);
      out += '<rect x="' + x + '" y="30" width="56" height="200" rx="26" class="flsurf2 stl" stroke-width="1.5"/>';
      out += '<rect x="' + (x + 2) + '" y="66" width="52" height="16" class="fl2" fill-opacity=".28"/>';
      for (let i = 0; i < 260; i++) {
        const yy = r(), xx = r();
        if (r() > dens(yy)) continue;
        out += '<circle cx="' + (x + 8 + xx * 40).toFixed(1) + '" cy="' + (66 + yy * 150).toFixed(1) + '" r="2.1" fill="currentColor" fill-opacity=".75"/>';
      }
      out += '<rect x="' + (x - 2) + '" y="18" width="60" height="18" rx="4" class="fl3" fill-opacity=".8"/>';
      out += '<text x="' + (x + 28) + '" y="254" text-anchor="middle" font-size="12" fill="currentColor">' + name.split(' ')[0] + '</text>';
      out += '<text x="' + (x + 28) + '" y="270" text-anchor="middle" font-size="12" fill="currentColor">' + (name.split(' ')[1] || '') + '</text>';
    });
    return out;
  })();

  T.push({
    id: 'ambiente', group: 't2', title: 'Tema 2 · Microorganismos y ambiente; extremófilos', short: 'Tema 2 · Ambiente',
    sheet: R`
# Microbios y ambiente
- **Ecología microbiana**: actividades y relaciones en el **micro**ambiente · **microbiología ambiental**: efecto a escala del **macro**ambiente
- > 3000 millones de años, ≈ 10³⁰ individuos, solo un 0,1 % identificados
- Mayor sumidero biológico de **carbono**, fijación de N₂, metano, la mayor parte de la **fotosíntesis**, biodegradación y biorremediación
Hábitat :: dónde vive (la dirección)
Nicho :: estrategia de supervivencia (la profesión)
Microambiente :: el hábitat de un microorganismo, donde ocupa su nicho
- Población (una especie) → **gremio** (distintas especies, misma función, como las nitrificantes) → comunidad
# Temperatura
| Grupo | °C |
|---|---|
| Criófilos | < 0 |
| Psicrófilos | 0–10 |
| Mesófilos | 10–45 |
| Termófilos | 45–80 |
| Hipertermófilos | 80–120 |
- Mínima: membrana gelificada · máxima: proteínas desnaturalizadas y lisis · curva **asimétrica** (óptima cerca de la máxima)
- Frío = **soltar**: proteínas flexibles, ácidos grasos poliinsaturados
- Calor = **atar**: más enlaces, lípidos saturados e isoprenoides, mucho G+C, girasa inversa
# Presión y oxígeno
- Barotolerante (óptima atmosférica, tolera < 500 atm) · barófilo moderado (> 400 atm) · extremo (> 600–700 atm, no crece a 1 atm)
- La presión: citoplasma viscoso, menos afinidad enzima-sustrato, crecen sin dividirse
| Tipo | Crece en el tubo |
|---|---|
| Aerobio obligado | solo arriba |
| Anaerobio obligado | solo abajo |
| Facultativo | en todo, más arriba |
| Microaerófilo | banda bajo la superficie |
| Aerotolerante | uniforme |
- Tóxicos: superóxido O₂⁻, H₂O₂, radical OH·
# Sales, agua y pH
- $a_w$ < 0,60: nada crece · 0,85–0,93: de las bacterias, solo *S. aureus*
- Osmófilos (azúcar), xerófilos (seco), halófilos (NaCl): discretos 1–6 %, moderados 6–15 %, extremos 15–30 %
- Adaptación: **solutos compatibles**, proteínas ácidas en superficie (aspártico)
- Acidófilos 0,5–5 · neutrófilos 5,5–8 · basófilos 8,5–11,5 · el pH interno se mantiene neutro
- Acidófilos: potencial de membrana inverso, membrana impermeable, bombeo de H⁺, reparación
# Radiación y metales
- *Deinococcus radiodurans*: hasta 2200 Gy (10 Gy matan a una persona) · varias copias del genoma, reparación rápida, ADN en toroides, mucho Mn
- Metalotolerantes: exclusión, eflujo, secuestro, detoxificación, **co-resistencia** con antibióticos
`,
    src: 'Diapositivas del Tema 2',
    intro: R`Ecología microbiana frente a microbiología ambiental, importancia ecológica de los microorganismos, hábitat, nicho y microambiente, población, gremio y comunidad, y los <strong>extremófilos</strong>: temperatura, presión, oxígeno, sales y actividad de agua, pH, radiación y metales, con sus adaptaciones.`,
    theory: [
      { t: 'Ecología microbiana y microbiología ambiental', h: R`
<div class="two">
<div class="note"><p><strong>Ecología microbiana:</strong> estudia las actividades y relaciones de los microorganismos en sus entornos naturales y cómo intervienen en procesos naturales que afectan al resto de organismos (escala de <strong>microambiente</strong>).</p></div>
<div class="note"><p><strong>Microbiología ambiental:</strong> estudia los procesos a escala del <strong>macroambiente</strong>, sin considerar los microambientes: el efecto de los microorganismos a gran escala.</p></div>
</div>
<h3>Importancia ecológica</h3>
<ul>
<li>Más de <strong>3000 millones de años</strong> de antigüedad y unos <strong>10³⁰ individuos</strong>: los seres vivos más abundantes y cosmopolitas.</li>
<li>Hay <strong>10⁶ veces más microorganismos</strong> en la Tierra que estrellas en el universo, y solo un <strong>0,1 %</strong> están identificados.</li>
<li>Son el <strong>mayor sumidero biológico de carbono</strong>.</li>
<li>Controlan la <strong>fijación de N₂</strong> y el <strong>metabolismo del metano</strong> e intervienen en los ciclos de otros elementos.</li>
<li>Realizan <strong>la mayor parte de la fotosíntesis</strong> del planeta.</li>
<li>Participan en la <strong>biodegradación y la biorremediación</strong>.</li>
</ul>
<div class="key"><p>«Si la materia orgánica no se destruyera a medida que se forma, la vida pronto llegaría a su fin por falta de elementos disponibles» (Winogradsky). Los microorganismos son el <strong>soporte de vida de los ecosistemas</strong>.</p></div>` },
      { t: 'Ecosistema, hábitat, nicho y microambiente', h: R`
<div class="tw"><table class="t"><thead><tr><th>Término</th><th>Definición</th></tr></thead><tbody>
<tr><td>Ecosistema</td><td>Comunidad de organismos vivos + medio físico donde se relacionan. Las especies que lo habitan son las mejor adaptadas</td></tr>
<tr><td>Hábitat</td><td>El relieve, organismo soporte, microclima, suelo y resto de seres vivos del lugar donde vive una especie y al que está adaptada</td></tr>
<tr><td>Nicho ecológico</td><td>La <strong>estrategia de supervivencia</strong> de una especie: cómo se alimenta, cómo se relaciona con otras…</td></tr>
<tr><td>Microambiente</td><td>El hábitat de un microorganismo dentro del cual ocupa su nicho</td></tr>
</tbody></table></div>
<div class="mnemo"><p>El hábitat es la <strong>dirección</strong> (dónde vive); el nicho es la <strong>profesión</strong> (qué hace para sobrevivir).</p></div>
<p>A escala microbiana, <strong>una partícula de suelo tiene muchos microambientes</strong>, con gradientes de nutrientes y gases. Según la disponibilidad de O₂ conviven aerobios, microaerobios, anaerobios facultativos y anaerobios; en un mismo lugar hay muchos micronichos, y entran en juego la movilidad, la velocidad de crecimiento, la competencia y la cooperación.</p>
<h3>Niveles de agrupación</h3>
<div class="tw"><table class="t"><thead><tr><th>Nivel</th><th>Qué es</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Población</td><td>Individuos de la <strong>misma especie</strong> en el mismo lugar y tiempo</td><td><em>E. coli</em> en el intestino</td></tr>
<tr><td>Gremio</td><td>Poblaciones distintas con una <strong>función ecológica parecida</strong> o que usan recursos similares</td><td>Bacterias de la nitrificación</td></tr>
<tr><td>Comunidad</td><td><strong>Todas</strong> las poblaciones que conviven e interactúan en un ambiente</td><td>Bacterias, arqueas, hongos y protozoos del suelo</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Un <strong>gremio</strong> es como el gremio de panaderos: gente distinta que hace el mismo trabajo.</p></div>
<h3>Distribución en la biosfera</h3>
<p>Están en casi todos los ambientes (suelo, agua, aire, seres vivos y ambientes extremos). Su distribución depende de factores <strong>abióticos</strong> (temperatura, pH, agua, oxígeno, salinidad, luz, nutrientes) y <strong>bióticos</strong> (competencia, depredación, simbiosis, huéspedes). Los ambientes terrestres y acuáticos se desarrollan en el Tema 8.</p>
<div class="note"><p>El apartado 3 del tema, <strong>microbiota y microbioma</strong>, aparece en el índice pero no tiene diapositivas propias en este PDF.</p></div>` },
      { t: 'Extremófilos: qué son y dónde viven', h: R`
<p><strong>Extremófilo:</strong> organismo que crece de forma <strong>óptima</strong> en condiciones extremas u hostiles desde la perspectiva humana (temperatura, pH, radiación…). Presentan adaptaciones y los hay en los <strong>tres dominios</strong> (por ejemplo, el alga <em>Cyanidioschyzon</em>: acidófila, termófila y tolerante al arsénico; y los tardígrados). <strong>Poliextremófilos:</strong> adaptados a más de dos condiciones extremas.</p>
<div class="two">
<div class="note"><p><strong>Hidrosfera:</strong> criosfera (desiertos, aguas estancadas, lagos salinos), fosas oceánicas (altas presiones), ambientes oligotróficos.</p></div>
<div class="note"><p><strong>Geosfera:</strong> actividad tectónica (temperaturas, pH, gases, metales), suelos con metales tóxicos (As, Pb, Hg), radiaciones.</p></div>
</div>
<div class="ojo"><p>Los <strong>grandes problemas</strong> de vivir en un extremo: deterioro de las biomoléculas, cambios en la fluidez de la membrana, alteración de las proteínas y desnaturalización del ADN. Cada adaptación responde a uno de ellos.</p></div>
<p>Factores que influyen en el crecimiento: <strong>temperatura, presión, oxígeno, sales y pH</strong> (más radiación y metales).</p>` },
      { t: 'Temperatura', h: R`
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Intervalo</th></tr></thead><tbody>
<tr><td>Criófilos</td><td class="num">&lt; 0 °C</td></tr>
<tr><td>Psicrófilos</td><td class="num">0–10 °C</td></tr>
<tr><td>Mesófilos</td><td class="num">10–45 °C</td></tr>
<tr><td>Termófilos</td><td class="num">45–80 °C</td></tr>
<tr><td>Hipertermófilos</td><td class="num">80–120 °C</td></tr>
</tbody></table></div>
<p><strong>Psicrófilo</strong>: ambientes con temperaturas bajas permanentes. <strong>Psicrófilo facultativo</strong> (psicrotolerante): temperaturas bajas ocasionales.</p>
<div class="mnemo"><p>Los límites: <strong>0, 10, 45, 80, 120</strong>. «Del hielo a la nevera (10), del cuerpo con fiebre alta (45) a la olla a presión (120)».</p></div>
<div data-w="plot" data-id="temp"></div>
<h3>Temperaturas cardinales</h3>
<ul>
<li><strong>Mínima:</strong> la membrana se gelifica; el transporte se ralentiza y no hay crecimiento.</li>
<li>Entre la mínima y la óptima, las reacciones enzimáticas van cada vez más rápidas.</li>
<li><strong>Óptima:</strong> velocidad máxima de las reacciones enzimáticas.</li>
<li><strong>Máxima:</strong> desnaturalización de proteínas, colapso de la membrana y lisis térmica.</li>
</ul>
<div class="key"><p>La curva es <strong>asimétrica</strong>: sube poco a poco hasta la óptima y cae en picado poco después, porque desnaturalizar proteínas es brusco. La óptima está más cerca de la máxima que de la mínima.</p></div>
<h3>Adaptaciones al frío (psicrófilos)</h3>
<p>Buscan <strong>aumentar la flexibilidad</strong> (energía cinética) de sus moléculas:</p>
<ul>
<li><strong>Proteínas:</strong> menos superficies hidrofóbicas, menos interacciones estabilizadoras (puentes iónicos, disulfuro, de hidrógeno), más carga negativa, aminoácidos pequeños y bucles superficiales, más hélices α y aminoácidos polares; enzimas activas a baja temperatura.</li>
<li><strong>Membranas:</strong> muchos ácidos grasos <strong>poliinsaturados</strong> de cadena larga (mantienen la fluidez).</li>
</ul>
<h3>Adaptaciones al calor (termófilos e hipertermófilos)</h3>
<p>Buscan <strong>aumentar la estabilidad</strong>:</p>
<ul>
<li><strong>Proteínas:</strong> núcleo hidrofóbico, más puentes disulfuro e interacciones iónicas; solutos estabilizadores (di-inositol fosfato, diglicerol fosfato, manosilglicerato).</li>
<li><strong>Membranas:</strong> más lípidos <strong>saturados</strong> y unidades isoprenoides (arqueas).</li>
<li><strong>Ácidos nucleicos:</strong> alta proporción de <strong>G+C</strong>, <strong>ADN girasa inversa</strong> y proteínas parecidas a histonas.</li>
</ul>
<div class="mnemo"><p><strong>Frío = soltar</strong> (menos enlaces, más insaturados). <strong>Calor = atar</strong> (más enlaces, más saturados, más G+C, que tiene 3 puentes de hidrógeno frente a los 2 de A+T).</p></div>` },
      { t: 'Presión', h: R`
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Presión óptima</th><th>Detalle</th></tr></thead><tbody>
<tr><td>Barotolerante</td><td>Atmosférica</td><td>Tolera presiones altas (&lt; 500 atm), pero no crece mejor con ellas</td></tr>
<tr><td>Barófilo (piezófilo) moderado</td><td>&gt; 400 atm</td><td>Crece mejor bajo presión, pero también crece a presión atmosférica</td></tr>
<tr><td>Barófilo extremo</td><td>&gt; 600–700 atm</td><td>Requisito absoluto de presión: <strong>no crece a presión atmosférica</strong></td></tr>
</tbody></table></div>
<div class="ojo"><p>En la diapositiva, bajo «Moderadas» aparecen los valores del barotolerante (óptima atmosférica, tolera &lt; 500 atm). Fíjate en la gráfica: el barófilo tiene su máximo hacia 400 atm y el extremo hacia 700 atm.</p></div>
<h3>Qué le hace la presión a la célula</h3>
<p>Aumenta la viscosidad del citoplasma, disminuye la afinidad enzima-sustrato e interfiere con la división (las células crecen sin dividirse).</p>
<h3>Adaptaciones</h3>
<p>Reforzar las estructuras y reducir la dinámica de las proteínas: volumen reducido, espacios internos más pequeños, mínimo de agua, menos prolinas y glicinas, proteínas plegadas y <strong>membranas con ácidos grasos insaturados</strong> (la presión rigidiza la membrana, igual que el frío).</p>` },
      { t: 'Oxígeno', h: R`
<div class="tw"><table class="t"><thead><tr><th>Clase</th><th>¿Necesita O₂?</th><th>Metabolismo</th><th>Dónde crece en el tubo</th></tr></thead><tbody>
<tr><td>Aerobio obligado</td><td>Sí</td><td>Respiración aerobia</td><td>Solo arriba</td></tr>
<tr><td>Anaerobio facultativo</td><td>No, pero crece mejor con él</td><td>Respiración aerobia, anaerobia o fermentación</td><td>En todo el tubo, más arriba</td></tr>
<tr><td>Microaerófilo</td><td>Niveles bajos</td><td>Respiración aerobia</td><td>Banda justo debajo de la superficie</td></tr>
<tr><td>Anaerobio aerotolerante</td><td>No</td><td>Fermentativo</td><td>Uniforme en todo el tubo</td></tr>
<tr><td>Anaerobio obligado</td><td>El O₂ es letal o le impide crecer</td><td>Fermentación o respiración anaerobia</td><td>Solo abajo</td></tr>
</tbody></table></div>
<figure class="fig"><svg class="wide" viewBox="0 0 680 280" role="img" aria-label="Cinco tubos de medio con tioglicolato: aerobio obligado crece solo arriba; anaerobio obligado solo en el fondo; anaerobio facultativo en todo el tubo con más densidad arriba; microaerófilo en una banda justo debajo de la superficie; aerotolerante uniforme">${TUBES}</svg>
<figcaption>Tubos con medio de tioglicolato: la franja rosada de arriba es la zona con O₂ (aerobia); el resto es anaerobio.</figcaption></figure>
<div class="mnemo"><p>Lee los tubos de izquierda a derecha como «<strong>A</strong>rriba, <strong>A</strong>bajo, <strong>T</strong>odo con más arriba, <strong>B</strong>anda, <strong>T</strong>odo igual».</p></div>
<h3>¿Por qué el O₂ puede ser tóxico?</h3>
<p>El O₂ es un oxidante potente: buen aceptor de electrones para la respiración, pero también letal. Al reducirse hasta agua se forman especies tóxicas, el <strong>radical superóxido</strong> y el <strong>peróxido de hidrógeno</strong> (y el radical hidroxilo):</p>
<div class="tw"><table class="t"><tbody>
<tr><td>O₂ + e⁻ → O₂⁻ (superóxido)</td></tr>
<tr><td>O₂⁻ + e⁻ + 2 H⁺ → H₂O₂ (peróxido de hidrógeno)</td></tr>
<tr><td>H₂O₂ + e⁻ + H⁺ → H₂O + OH· (radical hidroxilo)</td></tr>
<tr><td>OH· + e⁻ + H⁺ → H₂O</td></tr>
<tr><td><strong>Global: O₂ + 4 e⁻ + 4 H⁺ → 2 H₂O</strong></td></tr>
</tbody></table></div>
<p><strong>Ambientes anóxicos:</strong> naturales, como la <strong>Fosa de Cariaco</strong> (la segunda cuenca anóxica natural más grande en aguas marinas abiertas); en el laboratorio, cabinas de anaerobios y sistemas GasPak®.</p>` },
      { t: 'Sales y actividad de agua', h: R`
<p>Las condiciones iónicas extremas (mucho Na⁺, K⁺ y otros metales) provocan <strong>deshidratación</strong>, alteración de estructuras y procesos de ósmosis.</p>
<div class="key"><p><strong>Actividad de agua (a<sub>w</sub>):</strong> humedad en equilibrio de un producto, determinada por la presión parcial del vapor de agua en su superficie. Cerca de 0 = producto con poca humedad disponible.</p></div>
<div class="tw"><table class="t"><thead><tr><th>a<sub>w</sub></th><th>Qué crece</th><th>Alimentos típicos</th></tr></thead><tbody>
<tr><td class="num">≈ 0,98</td><td>Casi todos los patógenos</td><td>Carne, pescado, frutas y verduras frescas</td></tr>
<tr><td class="num">0,93–0,98</td><td>Muchos patógenos</td><td>Embutidos cocidos, quesos tiernos, pan</td></tr>
<tr><td class="num">0,85–0,93</td><td>De bacterias, solo <em>Staphylococcus aureus</em>; los hongos aún crecen</td><td>Embutidos curados, jamón serrano, leche condensada</td></tr>
<tr><td class="num">0,60–0,85</td><td>Ninguna bacteria; solo osmófilos o halófilos</td><td>Frutos secos, cereales, mermeladas, quesos curados</td></tr>
<tr><td class="num">&lt; 0,60</td><td>Ningún crecimiento (pueden sobrevivir mucho tiempo)</td><td>Chocolate, miel, galletas, dulces</td></tr>
</tbody></table></div>
<h3>Tipos</h3>
<ul>
<li><strong>Osmotolerantes:</strong> crecen en un rango amplio de a<sub>w</sub>.</li>
<li><strong>Osmófilos:</strong> crecen con mucho <strong>azúcar</strong>.</li>
<li><strong>Xerófilos:</strong> crecen en ambientes <strong>secos</strong>.</li>
<li><strong>Halófilos:</strong> necesitan mucho <strong>NaCl</strong>: discretos (1–6 %), moderados (6–15 %) y extremos (15–30 %).</li>
</ul>
<div class="mnemo"><p>Halófilos: <strong>1-6-15-30</strong>. El agua de mar tiene ≈ 3,5 % (halófilo discreto); el Mar Muerto, ≈ 28 % (extremo).</p></div>
<h3>Adaptaciones</h3>
<ul>
<li>Acumular <strong>solutos compatibles</strong> u osmoprotectores (no inhiben la bioquímica): sales inorgánicas, aminoácidos, azúcares. Por bombeo de iones o síntesis.</li>
<li>Proteínas con más residuos <strong>ácidos</strong> en la superficie (sobre todo aspártico): evitan la agregación por repulsión y mantienen la hidratación.</li>
<li>Menos residuos hidrofóbicos y proteínas más largas y flexibles.</li>
</ul>
<p>Ejemplos de ambientes: el lago bicolor de Utah (EE. UU.) y el Mar Muerto (28 % de salinidad).</p>` },
      { t: 'pH', h: R`
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>pH de crecimiento</th></tr></thead><tbody>
<tr><td>Acidófilos</td><td class="num">0,5–5</td></tr>
<tr><td>Neutrófilos</td><td class="num">5,5–8</td></tr>
<tr><td>Basófilos (alcalófilos)</td><td class="num">8,5–11,5</td></tr>
</tbody></table></div>
<div class="key"><p>El <strong>pH interno no se iguala al del medio</strong>: el citoplasma se mantiene cerca de la neutralidad.</p></div>
<h3>Cómo se defienden los acidófilos</h3>
<p>Evitar que entren protones, sacar los que entran y reparar los daños:</p>
<ol>
<li>Potencial de membrana <strong>inverso</strong> (interior positivo) que frena la entrada de H⁺.</li>
<li>Membrana muy <strong>impermeable</strong>.</li>
<li>Gradiente de pH mantenido por <strong>transporte activo</strong>.</li>
<li>Transportadores secundarios.</li>
<li>Enzimas y compuestos que <strong>secuestran protones</strong>.</li>
<li>Sistemas de <strong>reparación</strong> de ADN y proteínas.</li>
</ol>` },
      { t: 'Radiación y metales', h: R`
<h3>Radiorresistentes</h3>
<p><em>Thermococcus gammatolerans</em> y, sobre todo, <strong><em>Deinococcus radiodurans</em></strong>: descubierto en 1956 en latas de comida irradiadas con rayos gamma. Aguanta una dosis instantánea de hasta <strong>2200 Gy</strong> (10 Gy son letales para una persona).</p>
<ul>
<li>Varias copias de su genoma.</li>
<li>Reparación rápida del ADN.</li>
<li>ADN empaquetado en <strong>toroides</strong>.</li>
<li>Mucho <strong>manganeso</strong> y poco hierro (protege sus proteínas).</li>
</ul>
<div class="eco"><p><strong>Biorremediación:</strong> limpieza de ambientes con metales pesados y radiactivos, por ejemplo, eliminar el mercurio iónico de residuos de la fabricación de armas nucleares.</p></div>
<div class="ojo"><p>En la diapositiva aparece escrito «Deinococo radiorudans»: el nombre correcto es <em>Deinococcus radiodurans</em>.</p></div>
<h3>Metalotolerantes</h3>
<ul>
<li>Exclusión de metales y refuerzo de la permeabilidad.</li>
<li><strong>Eflujo</strong> por transporte activo.</li>
<li>Secuestro <strong>intracelular</strong> y <strong>extracelular</strong>.</li>
<li><strong>Detoxificación enzimática</strong> a una forma menos tóxica.</li>
<li>Menor sensibilidad a los metales.</li>
<li><strong>Co-resistencia</strong> (por ejemplo, antibióticos + metales pesados).</li>
</ul>
<div class="eco"><p>La co-resistencia es un problema ambiental: los suelos y aguas contaminados con metales pueden seleccionar bacterias que, además, resisten antibióticos.</p></div>` },
    ],
    plots: {
      temp: { fns: [
        { f: card(-5, 8, 18), lbl: 'Psicrófilo' },
        { f: card(10, 37, 47), lbl: 'Mesófilo', c: 2 },
        { f: card(42, 65, 82), lbl: 'Termófilo', c: 3 },
        { f: card(70, 100, 118), lbl: 'Hipertermófilo', c: 1, dash: true },
      ], x: [-10, 125], y: [0, 1.15], xstep: 10, h: 300, xl: 'T (°C)', yl: 'velocidad de crecimiento (relativa)', legend: true,
      alt: 'Curvas de crecimiento frente a la temperatura de un psicrófilo, un mesófilo, un termófilo y un hipertermófilo: cada una sube despacio hasta su óptima y cae bruscamente poco después' },
    },
    map: { t: 'Microorganismos y ambiente', c: [
      { t: 'Conceptos', c: [{ t: 'Ecología microbiana: microambiente' }, { t: 'Microbiología ambiental: macroambiente' }, { t: 'Hábitat = dónde; nicho = cómo' }, { t: 'Población → gremio → comunidad' }] },
      { t: 'Importancia', c: [{ t: '10³⁰ individuos; 0,1 % identificados' }, { t: 'Mayor sumidero biológico de C' }, { t: 'Fijación de N₂, metano' }, { t: 'Mayoría de la fotosíntesis' }] },
      { t: 'Extremófilos', c: [
        { t: 'Temperatura', c: [{ t: 'Psicrófilos 0–10' }, { t: 'Mesófilos 10–45' }, { t: 'Termófilos 45–80' }, { t: 'Hipertermófilos 80–120' }] },
        { t: 'Presión', c: [{ t: 'Barotolerante' }, { t: 'Barófilo > 400 atm' }, { t: 'Extremo > 600–700 atm' }] },
        { t: 'Oxígeno', c: [{ t: 'Aerobio obligado' }, { t: 'Facultativo' }, { t: 'Microaerófilo' }, { t: 'Aerotolerante' }, { t: 'Anaerobio obligado' }] },
        { t: 'Sales', n: 'aw; solutos compatibles.', c: [{ t: 'Halófilos 1–6 / 6–15 / 15–30 %' }, { t: 'Osmófilos: azúcar' }, { t: 'Xerófilos: sequedad' }] },
        { t: 'pH', c: [{ t: 'Acidófilos 0,5–5' }, { t: 'Neutrófilos 5,5–8' }, { t: 'Basófilos 8,5–11,5' }] },
        { t: 'Radiación: D. radiodurans', n: 'Hasta 2200 Gy; varias copias del genoma, toroides, Mn.' },
        { t: 'Metales', n: 'Exclusión, eflujo, secuestro, detoxificación, co-resistencia.' }] },
    ] },
    cards: [
      { f: 'Ecología microbiana frente a microbiología ambiental', b: 'Ecología microbiana: actividades y relaciones de los microbios en sus entornos (microambiente). Microbiología ambiental: efecto a macroescala, sin considerar los microambientes.' },
      { f: 'Cifras de la importancia de los microorganismos', b: '> 3000 millones de años, ≈ 10³⁰ individuos, 10⁶ veces más que estrellas en el universo y solo un 0,1 % identificados.' },
      { f: 'Cinco papeles ecológicos de los microorganismos', b: 'Mayor sumidero biológico de carbono; fijación de N₂; metabolismo del metano; mayor parte de la fotosíntesis; biodegradación y biorremediación.' },
      { f: 'Nicho ecológico', b: 'La estrategia de supervivencia de una especie: cómo se alimenta, cómo se relaciona con otras…', m: 'Hábitat = dirección; nicho = profesión.' },
      { f: 'Microambiente', b: 'El hábitat de un microorganismo dentro del cual ocupa su nicho. Una partícula de suelo tiene muchos.' },
      { f: 'Gremio', b: 'Poblaciones distintas que realizan una función ecológica parecida o usan recursos similares (p. ej., las bacterias nitrificantes).' },
      { f: 'Población frente a comunidad', b: 'Población: individuos de una misma especie en un lugar y tiempo. Comunidad: todas las poblaciones que conviven e interactúan.' },
      { f: 'Extremófilo', b: 'Organismo que crece de forma óptima en condiciones extremas desde la perspectiva humana. Los hay en los tres dominios.' },
      { f: 'Poliextremófilo', b: 'Organismo adaptado a más de dos condiciones extremas.' },
      { f: 'Intervalos de temperatura', b: 'Criófilos < 0 °C; psicrófilos 0–10; mesófilos 10–45; termófilos 45–80; hipertermófilos 80–120 °C.' },
      { f: 'Psicrófilo frente a psicrófilo facultativo', b: 'Psicrófilo: bajas temperaturas permanentes. Facultativo: bajas temperaturas ocasionales.' },
      { f: '¿Qué pasa en la temperatura mínima? ¿Y en la máxima?', b: 'Mínima: la membrana se gelifica y el transporte se para. Máxima: desnaturalización de proteínas, colapso de la membrana y lisis térmica.' },
      { f: 'Adaptaciones al frío', b: 'Proteínas flexibles (menos interacciones estabilizadoras, más carga negativa, aminoácidos pequeños) y membranas con ácidos grasos poliinsaturados.', m: 'Frío = soltar.' },
      { f: 'Adaptaciones al calor', b: 'Proteínas con núcleo hidrofóbico y más puentes disulfuro; lípidos saturados e isoprenoides; mucho G+C, ADN girasa inversa y proteínas tipo histona.', m: 'Calor = atar.' },
      { f: 'Barotolerante frente a barófilo', b: 'Barotolerante: óptima a presión atmosférica, tolera < 500 atm. Barófilo: crece mejor bajo presión (óptima > 400 atm). Extremo: óptima > 600–700 atm y no crece a presión atmosférica.' },
      { f: 'Efectos de la presión alta', b: 'Más viscosidad del citoplasma, menor afinidad enzima-sustrato y crecimiento sin división.' },
      { f: 'Adaptaciones a la presión', b: 'Volumen y espacios internos reducidos, poca agua, menos prolinas y glicinas, proteínas plegadas y membranas con ácidos grasos insaturados.' },
      { f: 'Anaerobio facultativo', b: 'No necesita O₂, pero crece mejor con él: respiración aerobia, anaerobia o fermentación.' },
      { f: 'Anaerobio aerotolerante', b: 'No usa O₂ (es fermentativo) pero lo tolera: crece igual en todo el tubo.' },
      { f: 'Microaerófilo', b: 'Necesita niveles bajos de O₂: crece en una banda justo debajo de la superficie.' },
      { f: 'Especies tóxicas del oxígeno', b: 'Radical superóxido (O₂⁻), peróxido de hidrógeno (H₂O₂) y radical hidroxilo (OH·).' },
      { f: 'Fosa de Cariaco', b: 'La segunda cuenca anóxica natural más grande en aguas marinas abiertas.' },
      { f: 'Actividad de agua (aw)', b: 'Humedad en equilibrio de un producto, según la presión parcial del vapor de agua en su superficie; cerca de 0 = poca agua disponible.' },
      { f: 'aw por debajo de la cual no crece nada', b: '0,60 (chocolate, miel, galletas).' },
      { f: '¿Qué bacteria crece con aw de 0,85–0,93?', b: 'Solo Staphylococcus aureus (los hongos también crecen).' },
      { f: 'Osmófilo, xerófilo y halófilo', b: 'Osmófilo: mucho azúcar. Xerófilo: sequedad. Halófilo: necesita NaCl.' },
      { f: 'Tipos de halófilos', b: 'Discretos 1–6 % NaCl; moderados 6–15 %; extremos 15–30 %.' },
      { f: 'Solutos compatibles', b: 'Osmoprotectores que no inhiben la bioquímica celular (sales, aminoácidos, azúcares); se acumulan bombeando iones o sintetizándolos.' },
      { f: 'Proteínas de halófilos', b: 'Más residuos ácidos en superficie (aspártico), menos hidrofóbicos y cadenas más largas y flexibles.' },
      { f: 'Intervalos de pH', b: 'Acidófilos 0,5–5; neutrófilos 5,5–8; basófilos 8,5–11,5.' },
      { f: 'Seis defensas de los acidófilos', b: 'Potencial de membrana inverso, membrana impermeable, transporte activo de H⁺, transportadores secundarios, secuestro de protones y reparación de ADN y proteínas.' },
      { f: 'Deinococcus radiodurans', b: 'Resiste hasta 2200 Gy (10 Gy matan a una persona): varias copias del genoma, reparación rápida, ADN en toroides y mucho manganeso.' },
      { f: 'Mecanismos de los metalotolerantes', b: 'Exclusión, eflujo activo, secuestro intra y extracelular, detoxificación enzimática, menor sensibilidad y co-resistencia.' },
    ],
    quiz: [
      { q: 'Un microorganismo con óptima a 65 °C es…', o: ['Mesófilo', 'Termófilo', 'Hipertermófilo', 'Psicrófilo'], a: 1, w: 'Termófilos: 45–80 °C.' },
      { q: '¿Qué adaptación es propia de los psicrófilos?', o: ['Más puentes disulfuro', 'Ácidos grasos poliinsaturados', 'Mucho G+C', 'ADN girasa inversa'], a: 1 },
      { q: 'La ADN girasa inversa es típica de…', o: ['Psicrófilos', 'Halófilos', 'Hipertermófilos', 'Acidófilos'], a: 2 },
      { q: 'Un organismo que no crece a presión atmosférica es un…', o: ['Barotolerante', 'Barófilo moderado', 'Barófilo extremo', 'Mesófilo'], a: 2 },
      { q: 'En un tubo de tioglicolato crece en una banda justo bajo la superficie. Es…', o: ['Aerobio obligado', 'Microaerófilo', 'Aerotolerante', 'Anaerobio obligado'], a: 1 },
      { q: 'Crece uniformemente en todo el tubo y solo fermenta…', o: ['Anaerobio facultativo', 'Anaerobio aerotolerante', 'Microaerófilo', 'Aerobio obligado'], a: 1, w: 'El facultativo también crece en todo el tubo, pero más arriba, porque con O₂ respira y obtiene más energía.' },
      { q: 'Con aw = 0,90, ¿qué bacteria puede crecer?', o: ['Casi todas', 'Solo Staphylococcus aureus', 'Ninguna', 'Solo halófilos extremos'], a: 1 },
      { q: 'Un halófilo moderado necesita…', o: ['1–6 % NaCl', '6–15 % NaCl', '15–30 % NaCl', 'Mucho azúcar'], a: 1 },
      { q: 'Un microorganismo que crece con mucho azúcar es…', o: ['Xerófilo', 'Halófilo', 'Osmófilo', 'Barófilo'], a: 2 },
      { q: 'Las proteínas de los halófilos tienen en superficie más…', o: ['Residuos hidrofóbicos', 'Residuos ácidos (aspártico)', 'Prolinas', 'Puentes disulfuro'], a: 1 },
      { q: 'Los acidófilos crecen a pH…', o: ['0,5–5', '5,5–8', '8,5–11,5', 'Cualquiera'], a: 0 },
      { q: '¿Cuál NO es un mecanismo de resistencia de Deinococcus radiodurans?', o: ['Varias copias del genoma', 'ADN en toroides', 'Mucho hierro y poco manganeso', 'Reparación rápida del ADN'], a: 2, w: 'Es al revés: mucho manganeso y poco hierro.' },
      { q: 'Las bacterias implicadas en la nitrificación de un suelo forman un…', o: ['Población', 'Gremio', 'Comunidad', 'Ecosistema'], a: 1 },
      { q: 'La estrategia de supervivencia de una especie es su…', o: ['Hábitat', 'Nicho ecológico', 'Microambiente', 'Ecosistema'], a: 1 },
      { q: 'Qué proporción de microorganismos está identificada', o: ['≈ 0,1 %', '≈ 10 %', '≈ 50 %', '≈ 99 %'], a: 0 },
    ],
    order: [
      { t: 'Grupos térmicos (de más frío a más calor)', i: ['Criófilos', 'Psicrófilos', 'Mesófilos', 'Termófilos', 'Hipertermófilos'] },
      { t: 'Reducción del O₂ hasta agua', i: ['O₂ → superóxido (O₂⁻)', 'Superóxido → peróxido de hidrógeno', 'Peróxido → agua + radical hidroxilo', 'Radical hidroxilo → agua'] },
      { t: 'De más a menos agua disponible (aw)', i: ['0,98: carne y pescado frescos', '0,93–0,98: pan, quesos tiernos', '0,85–0,93: jamón serrano', '0,60–0,85: mermeladas, frutos secos', '< 0,60: miel, chocolate'] },
      { t: 'Halófilos (de menos a más sal)', i: ['No halófilo', 'Discreto (1–6 %)', 'Moderado (6–15 %)', 'Extremo (15–30 %)'] },
    ],
    match: [
      { t: 'Condición y nombre', p: [['Mucho NaCl', 'Halófilo'], ['Mucho azúcar', 'Osmófilo'], ['Sequedad', 'Xerófilo'], ['Presión alta', 'Barófilo'], ['pH 10', 'Basófilo'], ['pH 2', 'Acidófilo']] },
      { t: 'Adaptación y ambiente', p: [['Ácidos grasos poliinsaturados', 'Frío'], ['Mucho G+C y ADN girasa inversa', 'Calor'], ['Solutos compatibles', 'Sal'], ['Potencial de membrana inverso', 'Ácido'], ['ADN en toroides', 'Radiación'], ['Eflujo activo', 'Metales']] },
    ],
    prac: ['extremo', 'oxigeno', 'vf2'],
    links: [
      { t: 'Merino et al. (2019) · Living at the extremes (Frontiers in Microbiology)', u: 'https://doi.org/10.3389/fmicb.2019.00780', d: 'El artículo del que sale el mapa de ambientes extremos de las diapositivas (en inglés, de acceso abierto).' },
      { t: 'Actividad de agua en los alimentos (Convet)', u: 'https://convet.net/actividad-de-agua-en-los-alimentos/', d: 'La fuente de la tabla de aw con ejemplos de alimentos.' },
      { t: 'Vídeo: tipos de microorganismos según el oxígeno', u: 'https://www.youtube.com/watch?v=TxXrQ1QQDbw', d: 'El vídeo enlazado en la diapositiva del oxígeno.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 3 (I) · MORFOLOGÍA, MOVILIDAD Y ESTRUCTURAS EXTERNAS             */
  /* ===================================================================== */
  const FLAGTYPES = (() => {
    const wave = (x0, y0, dir, len, amp) => { let d = 'M' + x0 + ',' + y0; for (let i = 1; i <= 24; i++) { const x = x0 + dir * len * i / 24; const y = y0 + amp * Math.sin(i / 24 * Math.PI * 4); d += ' L' + x.toFixed(1) + ',' + y.toFixed(1); } return '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.6"/>'; };
    const cell = (cx, cy) => '<rect x="' + (cx - 30) + '" y="' + (cy - 12) + '" width="60" height="24" rx="12" class="fl1" fill-opacity=".85"/>';
    let s = '';
    const rows = [['Monotrica', 'polar: un solo flagelo'], ['Lofotrica', 'polar: penacho en un polo'], ['Anfitrica', 'polar: uno en cada polo'], ['Peritrica', 'por toda la superficie']];
    rows.forEach(([n, d], k) => {
      const cy = 34 + k * 62, cx = 300;
      if (k === 0) s += wave(cx + 30, cy, 1, 110, 6);
      if (k === 1) for (let j = -2; j <= 2; j++) s += wave(cx + 30, cy + j * 2.5, 1, 100 + j * 6, 5 + j);
      if (k === 2) { s += wave(cx + 30, cy, 1, 100, 6); s += wave(cx - 30, cy, -1, 100, 6); }
      if (k === 3) { for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2; const x0 = cx + Math.cos(a) * 30, y0 = cy + Math.sin(a) * 12; let p = 'M' + x0.toFixed(1) + ',' + y0.toFixed(1); for (let i = 1; i <= 10; i++) { const t = i / 10; p += ' L' + (x0 + Math.cos(a) * 34 * t + Math.sin(t * 9) * 3).toFixed(1) + ',' + (y0 + Math.sin(a) * 22 * t + Math.cos(t * 9) * 3).toFixed(1); } s += '<path d="' + p + '" fill="none" stroke="currentColor" stroke-width="1.4"/>'; } }
      s += cell(cx, cy);
      s += '<text x="20" y="' + (cy - 2) + '" font-size="14" font-weight="600" fill="currentColor">' + n + '</text><text x="20" y="' + (cy + 15) + '" font-size="12" class="fmut">' + d + '</text>';
    });
    return s;
  })();

  T.push({
    id: 'externas', group: 't3', title: 'Tema 3 (I) · Morfología, movilidad y estructuras externas', short: '3.I · Forma, movilidad y superficie',
    sheet: R`
# Formas y tamaños
- Cocos: diplo- (2), estrepto- (cadena), estafilo- (racimo), tétrada, sarcina (cubo de 8)
- Bacilos · vibrios (coma) · espirilos · espiroquetas (flexibles) · micoplasmas pleomórficos (sin pared)
- *E. coli* ≈ 1 × 2–3 µm · gigantes: *Epulopiscium* 200–500 µm, *Thiomargarita* ≈ 750 µm
- **Protoplásticas** (no se regeneran): genóforo, citoplasma, membrana · **ergásticas** (se regeneran): flagelos, fimbrias, pelos, cápsula, pared
# Movilidad
| Tipo | Con qué | Cómo |
|---|---|---|
| Swimming | flagelos | individual, en líquido (20–90 µm/s) |
| Swarming | flagelos | grupal, sobre sólido |
| Darting | flagelos periplásmicos | lanzamientos |
| Gliding | fimbrias IV, proteínas, EPS | deslizamiento grupal |
| Twitching | fimbrias tipo IV | retracción («tirón») |
# El flagelo
- Monotrica, lofotrica, anfitrica, peritrica
- Filamento (flagelina, crece por la punta) · gancho · cuerpo basal: anillos **L** (LPS), **P** (peptidoglicano), **MS** (membrana); Mot (estátor) y Fli (conmutador)
- Gira como una hélice gracias a la **fuerza protón-motriz** (no ATP); el cilio eucariota bate
- **Antihorario = avanzar** (carrera) · horario = voltereta
- Taxias: quimio-, aero-, foto-, magnetotaxia · con atrayente, carreras más largas → desplazamiento neto
# Fimbrias y pelos
- **Fimbrias**: cortas y numerosas → adhesión · **pelos**: largos y escasos → transferencia de ADN
- Tipo I y P (chaperona-ensamblador) · curli · **tipo IV** (twitching, biopelículas, catéteres) · **tipo III** = jeringa molecular (EPEC: Tir y EspF)
- Gram +: fimbrias Spa (sortasas)
- Pelo **F**: conjugación (F⁺ → F⁻) · pelo **T**: *Agrobacterium* pasa ADN a plantas · pili conductores = nanocables
- Prostecas (medios oligotróficos) · holdfast (el pegamento natural más fuerte)
# Capa S y glicocálix
- **Capa S**: malla cristalina de proteínas o glucoproteínas (muy frecuente en arqueas)
- **Glicocálix**: polisacáridos hidratados · cápsula = organizada y firme · capa mucosa = laxa, se desprende
- Cápsula de *Bacillus anthracis*: ácido poli-D-glutámico
- Funciones: adhesión, agua, reserva, protección, biopelículas; virulencia (resiste fagocitosis, opsonización y complemento)
`,
    src: 'Diapositivas de la Lección 3 (I): estructuras externas y movilidad',
    intro: R`Formas y tamaños de las bacterias, estructuras protoplásticas y ergásticas, los tipos de movilidad, el <strong>flagelo</strong> (disposición, estructura, motor y giro), las <strong>taxias</strong>, y las estructuras de superficie: fimbrias, pelos, otras estructuras de adhesión, <strong>capa S</strong> y <strong>glicocálix</strong> (cápsulas y capas mucosas).`,
    theory: [
      { t: 'Formas y agrupaciones', h: R`
<div class="tw"><table class="t"><thead><tr><th>Forma</th><th>Agrupaciones o variantes</th></tr></thead><tbody>
<tr><td><strong>Cocos</strong> (esféricos)</td><td>Diplococo (de dos), estreptococo (cadena), estafilococo (racimo), tétrada (de cuatro), sarcina (cubo de ocho); diplococo encapsulado (neumococo)</td></tr>
<tr><td><strong>Bacilos</strong> (bastones)</td><td>Cocobacilo, diplobacilo, estreptobacilo (cadena), empalizada</td></tr>
<tr><td><strong>Curvos y helicoidales</strong></td><td>Vibrio (coma), espirilo, espiroqueta (flexible), hélice (<em>Helicobacter pylori</em>), sacacorchos (<em>Borrelia</em>)</td></tr>
<tr><td>Otras</td><td>Filamentosas, estrelladas (bacterias prostecadas), prismáticas (haloarqueas), pleomórficas (micoplasmas: sin pared, sin forma fija), bacterias gemantes y pedunculadas, hifas de actinomicetos</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Los prefijos cuentan la agrupación: <strong>diplo-</strong> = 2, <strong>estrepto-</strong> = cadena (como una ristra), <strong>estafilo-</strong> = racimo de uvas, <strong>sarcina</strong> = paquete cúbico.</p></div>
<p>Las <strong>mixobacterias</strong>, al agotarse los nutrientes, se agregan y forman <strong>cuerpos fructíferos</strong> con mixosporas.</p>
<h3>Tamaño</h3>
<div class="tw"><table class="t"><tbody>
<tr><td><em>Escherichia coli</em></td><td class="num">≈ 1 × 2–3 µm</td></tr>
<tr><td><em>Paramecium</em> (protozoo, para comparar)</td><td class="num">60–80 µm</td></tr>
<tr><td><em>Epulopiscium fishelsoni</em></td><td class="num">200–500 µm</td></tr>
<tr><td><em>Thiomargarita namibiensis</em></td><td class="num">≈ 750 µm (visible a simple vista)</td></tr>
</tbody></table></div>
<div class="ojo"><p>Las bacterias gigantes rompen la regla de «procariota ≈ 1 µm»: <em>Epulopiscium</em> es más grande que un paramecio.</p></div>` },
      { t: 'Estructuras protoplásticas y ergásticas', h: R`
<div class="tw"><table class="t"><thead><tr><th>Protoplásticas (no se pueden regenerar)</th><th>Ergásticas (se pueden regenerar)</th></tr></thead><tbody>
<tr><td>Genóforo (cromosoma)<br>Citoplasma<br>Membrana citoplasmática<br>Mesosomas</td><td>Flagelos<br>Fimbrias y pelos<br>Cápsulas y glicocálix<br>Pared celular</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Si la pierdes y mueres, es <strong>protoplástica</strong> (lo de dentro). Si la pierdes y la vuelves a fabricar, es <strong>ergástica</strong> (lo de fuera, incluida la pared).</p></div>` },
      { t: 'Tipos de movilidad', h: R`
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Velocidad (µm/s)</th><th>Se debe a</th><th>Individual o grupal</th></tr></thead><tbody>
<tr><td><strong>Natación</strong> (swimming)</td><td class="num">20–90</td><td>Flagelos</td><td>Individual, en medio líquido</td></tr>
<tr><td><strong>Swarming</strong> (enjambre)</td><td></td><td>Flagelos</td><td>Grupal, sobre medio sólido</td></tr>
<tr><td>Lanzamiento (darting)</td><td class="num">6–30</td><td>Flagelos periplásmicos</td><td>Individual y grupal</td></tr>
<tr><td><strong>Deslizamiento</strong> (gliding)</td><td class="num">3,5–15</td><td>Fimbrias tipo IV, proteínas de membrana, exopolisacárido</td><td>Grupal (o individual)</td></tr>
<tr><td>Deslizamiento corredizo (sliding)</td><td class="num">2–10</td><td>Peptidoglicolípidos</td><td>Grupal</td></tr>
<tr><td><strong>Retracción</strong> (twitching)</td><td class="num">4–5</td><td>Fimbrias tipo IV</td><td>Individual y grupal</td></tr>
</tbody></table></div>
<div class="ojo"><p>No confundas <strong>swimming</strong> (nadar: líquido, individual) con <strong>swarming</strong> (enjambre: superficie sólida, grupal).</p></div>
<div class="mnemo"><p>Twitching = «tirón»: la fimbria tipo IV se estira, se engancha y <strong>se retrae</strong> como un garfio.</p></div>` },
      { t: 'El flagelo', h: R`
<h3>Disposición</h3>
<figure class="fig"><svg viewBox="0 0 470 250" role="img" aria-label="Tipos de flagelación: monotrica, un flagelo en un polo; lofotrica, un penacho en un polo; anfitrica, uno en cada polo; peritrica, flagelos por toda la superficie. Las tres primeras son polares">${FLAGTYPES}</svg></figure>
<h3>Estructura (Gram negativa)</h3>
<figure class="fig"><svg class="wide" viewBox="0 0 700 360" role="img" aria-label="Flagelo de una bacteria Gram negativa: filamento de flagelina, gancho, y cuerpo basal con anillo L en la membrana externa, anillo P en el peptidoglicano, anillo MS en la membrana plasmática, proteínas Mot alrededor y proteínas Fli debajo como conmutador del motor">
<rect x="150" y="96" width="400" height="34" class="fl2" fill-opacity=".22"/><rect x="150" y="130" width="400" height="44" class="flsurf2"/><rect x="150" y="150" width="400" height="10" class="fl3" fill-opacity=".45"/><rect x="150" y="196" width="400" height="34" class="fl1" fill-opacity=".22"/>
<rect x="150" y="174" width="400" height="22" class="flsurf2"/>
<rect x="336" y="96" width="28" height="170" class="flsurf stl"/>
<path d="M350,96 C350,70 360,58 380,50" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-opacity=".55"/>
<path d="M380,50 C410,36 430,10 470,4" fill="none" class="stac" stroke-width="14" stroke-linecap="round" stroke-opacity=".75"/>
<rect x="312" y="104" width="76" height="18" rx="4" class="flsoft stac" stroke-width="1.5"/>
<rect x="312" y="146" width="76" height="18" rx="4" class="flsoft stac" stroke-width="1.5"/>
<rect x="300" y="196" width="100" height="18" rx="6" class="flsoft stac" stroke-width="1.5"/>
<ellipse cx="350" cy="248" rx="56" ry="20" class="fl2" fill-opacity=".75"/>
<rect x="272" y="190" width="20" height="56" rx="8" class="fl3" fill-opacity=".85"/><rect x="408" y="190" width="20" height="56" rx="8" class="fl3" fill-opacity=".85"/>
<g font-size="12.5" fill="currentColor">
<text x="482" y="18">Filamento (flagelina)</text><text x="400" y="62">Gancho</text>
<text x="20" y="117">Membrana externa (LPS)</text><text x="20" y="159">Peptidoglicano</text><text x="20" y="188" class="fmut">Periplasma</text><text x="20" y="217">Membrana plasmática</text><text x="20" y="282" class="fmut">Citoplasma</text>
<text x="560" y="117">Anillo L</text><text x="560" y="159">Anillo P</text><text x="560" y="209">Anillo MS</text>
<text x="150" y="266">Proteínas Mot</text><text x="150" y="282" class="fmut">(estátor, entra H⁺)</text>
<text x="292" y="300">Proteínas Fli: conmutador</text><text x="292" y="316" class="fmut">(deciden el sentido de giro)</text>
</g>
<g stroke="currentColor" stroke-width="1" stroke-opacity=".5"><line x1="545" y1="113" x2="390" y2="113"/><line x1="545" y1="155" x2="390" y2="155"/><line x1="545" y1="205" x2="402" y2="205"/></g>
</svg><figcaption>El filamento mide unos 14 nm de grosor. En las Gram positivas faltan los anillos L y P (no hay membrana externa).</figcaption></figure>
<ul>
<li><strong>Filamento:</strong> hélice hueca de <strong>flagelina</strong>; crece por la punta.</li>
<li><strong>Gancho:</strong> une el filamento al cuerpo basal y transmite el giro.</li>
<li><strong>Cuerpo basal</strong> (motor): anillo <strong>L</strong> (en el LPS de la membrana externa), anillo <strong>P</strong> (en el peptidoglicano), anillo <strong>MS</strong> (en la membrana plasmática); proteínas <strong>Mot</strong> (estátor, por donde entran los H⁺ que mueven el motor) y proteínas <strong>Fli</strong> (conmutador del sentido de giro).</li>
</ul>
<div class="mnemo"><p>De fuera a dentro, <strong>L-P-MS</strong>: <strong>L</strong>ipopolisacárido, <strong>P</strong>eptidoglicano, <strong>M</strong>embrana (<strong>S</strong>uper-anillo). «La Pared, la Membrana».</p></div>
<div class="key"><p>El flagelo bacteriano <strong>gira como una hélice</strong> (movimiento helicoidal, la parte cercana a la base es pasiva) movido por la <strong>fuerza protón-motriz</strong>, no por ATP. Los cilios y flagelos eucariotas, en cambio, <strong>baten adelante y atrás</strong>.</p></div>` },
      { t: 'Movimiento flagelar y taxias', h: R`
<div class="tw"><table class="t"><thead><tr><th>Flagelación</th><th>Giro antihorario</th><th>Giro horario</th></tr></thead><tbody>
<tr><td>Peritrica (<em>E. coli</em>)</td><td>Los flagelos forman un <strong>haz</strong> helicoidal: <strong>carrera</strong> recta (run)</td><td>El haz se deshace: <strong>voltereta</strong> (tumble) y reorientación al azar</td></tr>
<tr><td>Monotrica polar</td><td>Avanza (el flagelo empuja)</td><td>Retrocede: reorientación al azar</td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>Antihorario = Avanzar</strong> (las dos empiezan por A). Horario = voltereta.</p></div>
<h3>Otras estrategias</h3>
<ul>
<li><em>Vibrio alginolyticus</em>: «forward, reverse and flick» (avanza, retrocede y da un giro brusco porque el flagelo se dobla).</li>
<li><em>Rhodobacter sphaeroides</em>: «stop and coil» (se para y el flagelo se enrolla).</li>
<li><em>Pseudomonas putida</em>: «push, pull and wrap» (empuja, tira o se enrolla alrededor del cuerpo).</li>
</ul>
<h3>Taxias</h3>
<p><strong>Taxia:</strong> movimiento dirigido por un estímulo. <strong>Positiva</strong>: hacia más estímulo (atrayente). <strong>Negativa</strong>: hacia menos (repelente).</p>
<div class="tw"><table class="t"><thead><tr><th>Estímulo</th><th>Taxia</th></tr></thead><tbody>
<tr><td>Sustancias químicas</td><td>Quimiotaxia</td></tr>
<tr><td>Oxígeno</td><td>Aerotaxia</td></tr>
<tr><td>Luz</td><td>Fototaxia</td></tr>
<tr><td>Campo magnético</td><td>Magnetotaxia</td></tr>
</tbody></table></div>
<div class="key"><p><strong>Sin gradiente</strong>, la bacteria alterna giros antihorarios y horarios: carreras cortas y volteretas (paseo aleatorio). <strong>Con un atrayente</strong>, alarga los periodos de giro antihorario cuando avanza en la buena dirección: hay un <strong>desplazamiento neto</strong>.</p></div>` },
      { t: 'Fimbrias y pelos', h: R`
<div class="two">
<div class="note"><p><strong>Fimbrias:</strong> apéndices <strong>cortos y numerosos</strong>. Función: <strong>adhesión</strong> a sustratos.</p></div>
<div class="note"><p><strong>Pelos (pili):</strong> apéndices <strong>largos y escasos</strong>. Función: <strong>transferencia de ADN</strong>.</p></div>
</div>
<h3>Fimbrias de Gram negativas</h3>
<div class="tw"><table class="t"><thead><tr><th>Biosíntesis</th><th>Fimbria</th><th>Funciones</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>Ruta chaperona-ensamblador</td><td>Tipo I, P y tipo III</td><td>Patogénesis, biopelículas</td><td><em>E. coli</em>, <em>Klebsiella pneumoniae</em></td></tr>
<tr><td>Nucleación-precipitación extracelular</td><td><strong>Curli</strong></td><td>Adhesión e invasión, diseminación, biopelículas, respuesta inflamatoria</td><td><em>E. coli</em>, <em>Salmonella enterica</em></td></tr>
<tr><td>Sistema de secreción tipo II</td><td><strong>Tipo IV</strong></td><td>Twitching, gliding, autoagregación, evasión inmune, biopelículas</td><td><em>Pseudomonas aeruginosa</em>, <em>Myxococcus xanthus</em>, <em>Neisseria gonorrhoeae</em></td></tr>
<tr><td>Sistema de secreción tipo III</td><td>Apéndices de secreción tipo III</td><td><strong>Jeringa molecular</strong>: secreción y translocación de proteínas a la célula hospedadora</td><td><em>Salmonella</em> Typhimurium, <em>Pseudomonas syringae</em> (fimbrias Hrp)</td></tr>
</tbody></table></div>
<div class="ej"><p><strong>Fimbrias tipo IV y catéteres:</strong> las bacterias forman una biopelícula en el catéter y, por twitching, avanzan desde la piel por su cara externa hasta la vena, donde pueden pasar a la sangre.</p></div>
<div class="ej"><p><strong>EPEC y la jeringa tipo III:</strong> <em>E. coli</em> enteropatógena inyecta proteínas en el enterocito. <strong>Tir</strong> se inserta en su membrana, fija la bacteria, acumula actina y borra las microvellosidades; <strong>EspF</strong> rompe las uniones estrechas, daña mitocondrias y provoca apoptosis. Resultado: menos absorción, paso de agua y electrolitos a la luz intestinal y <strong>diarrea</strong>.</p></div>
<p><strong>Gram positivas:</strong> fimbrias <strong>Spa</strong>, ensambladas por <strong>sortasas</strong> (<em>Corynebacterium</em>, <em>Streptococcus</em>): patogénesis, biopelículas y adhesión.</p>
<h3>Pelos (sistemas de secreción tipo IV, T4SS)</h3>
<div class="tw"><table class="t"><thead><tr><th>Pelo</th><th>Qué hace</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><strong>F</strong> (conjugativo)</td><td>Lo producen las bacterias con plásmido F (F⁺): contactan con la célula F⁻, la acercan y transfieren ADN por <strong>conjugación</strong>. Largos, flexibles y retráctiles</td><td><em>E. coli</em></td></tr>
<tr><td><strong>P</strong> (conjugativo)</td><td>Más cortos y rígidos que los F; conjugación y receptores de bacteriófagos</td><td></td></tr>
<tr><td><strong>T</strong> (no conjugativo o efector)</td><td>Transfiere ADN a <strong>células eucariotas</strong> (vegetales)</td><td><em>Agrobacterium tumefaciens</em></td></tr>
</tbody></table></div>
<p>Los pelos sirven de sitio de adhesión a bacteriófagos: virus icosaédricos (<em>Leviviridae</em>) y filamentosos (<em>Inoviridae</em>).</p>
<div class="eco"><p><strong>Pili conductores («nanocables»):</strong> transfieren electrones y producen corriente eléctrica; tienen aplicaciones biotecnológicas.</p></div>` },
      { t: 'Otras estructuras de adhesión', h: R`
<ul>
<li><strong>Cubiertas rizadas:</strong> fibrillas superficiales (<strong>no son fimbrias</strong>) que ayudan a la adhesión.</li>
<li><strong>Adhesinas proteicas:</strong> <em>Streptococcus pyogenes</em> se une a la fibronectina; <em>Bordetella</em>, con la <strong>pertactina</strong>, al epitelio respiratorio; <em>E. coli</em>, con la <strong>intimina</strong>, muy estrechamente a las células intestinales.</li>
<li><strong>Prostecas:</strong> prolongaciones semirrígidas de la envoltura. Adhesión, más superficie, captación de nutrientes y adaptación a medios <strong>oligotróficos</strong>.</li>
<li><strong>Estructuras filamentosas extracelulares no vivas:</strong> material secretado, sin citoplasma (vainas mucosas, tallos adhesivos, matriz filamentosa). Anclaje y biopelículas.</li>
<li><strong>Holdfast</strong> o disco adhesivo: el «pegamento natural más fuerte del mundo»; lo secreta un microorganismo acuático para fijarse para siempre y formar biopelículas.</li>
</ul>` },
      { t: 'Capa S y glicocálix', h: R`
<h3>Capa S</h3>
<p>Capa superficial <strong>muy ordenada</strong> (patrón repetitivo, cristalino) de <strong>proteínas o glucoproteínas</strong>, en algunas bacterias y arqueas.</p>
<p>Funciones: protección, barrera de permeabilidad, defensa frente a depredadores, enzimas y sustancias dañinas, forma y rigidez, adhesión. En patógenos, virulencia (dificulta el complemento y la fagocitosis).</p>
<h3>Glicocálix</h3>
<p>Polisacáridos (a veces proteínas); material flexible, hidratado y unido de forma más o menos laxa: <strong>no está estructurado</strong>.</p>
<div class="tw"><table class="t"><thead><tr><th></th><th>Capa mucosa (slime)</th><th>Cápsula</th></tr></thead><tbody>
<tr><td>Organización</td><td>Poco organizada, sin límites definidos</td><td>Bien organizada</td></tr>
<tr><td>Unión</td><td>Laxa: se deforma y se desprende</td><td>Firme</td></tr>
<tr><td>Tinción</td><td>Difícil de ver y teñir</td><td>Se localiza fuera de la pared o de la capa S</td></tr>
<tr><td>Función típica</td><td>Adhesión, retención de agua, biopelículas</td><td>Supervivencia y virulencia</td></tr>
</tbody></table></div>
<p><strong>Funciones del glicocálix:</strong> adhesión, retención de agua, reserva de nutrientes, retención de enzimas, protección frente a tóxicos, antibióticos, depredadores y fagos, dificulta la fagocitosis y el reconocimiento inmune y favorece las <strong>biopelículas</strong>.</p>
<h3>Composición de las cápsulas</h3>
<ul>
<li><strong>Polisacarídicas:</strong> heteropolisacáridos aniónicos (enterobacterias, <em>Pseudomonas</em>); homopolisacáridos neutros como levanos, dextranos (<em>Streptococcus</em>, <em>Leuconostoc</em>) o celulosa (<em>Acetobacter xylinum</em>); alginatos (<em>Azotobacter</em>, <em>Pseudomonas</em>).</li>
<li><strong>Polipeptídicas:</strong> ácido poli-D-glutámico de <em>Bacillus anthracis</em>.</li>
</ul>
<div class="key"><p><strong>Funciones de la cápsula.</strong> Supervivencia (fijándose a sustratos): reserva de nutrientes, protección frente a traumatismos, depredación y antimicrobianos, consorcios microbianos y gliding. Virulencia (fijándose a tejidos): concentra enzimas líticas y resiste la opsonización, la fagocitosis y el complemento.</p></div>
<div class="mnemo"><p>Capa S = <strong>S</strong> de «<strong>S</strong>ólida y ordenada» (cristal de proteína). Glicocálix = «gelatina de azúcar». La cápsula es gelatina bien pegada; la capa mucosa, gelatina que se cae.</p></div>` },
    ],
    map: { t: 'Superficie y movilidad', c: [
      { t: 'Morfología', c: [{ t: 'Cocos: diplo, estrepto, estafilo, sarcina' }, { t: 'Bacilos' }, { t: 'Curvos: vibrio, espirilo, espiroqueta' }, { t: 'Gigantes: Epulopiscium, Thiomargarita' }] },
      { t: 'Estructuras', c: [{ t: 'Protoplásticas: no se regeneran' }, { t: 'Ergásticas: se regeneran' }] },
      { t: 'Movilidad', c: [
        { t: 'Flagelo', c: [{ t: 'Mono-, lofo-, anfi-, peritrica' }, { t: 'Filamento, gancho, cuerpo basal' }, { t: 'Anillos L, P, MS; Mot y Fli' }, { t: 'Antihorario = carrera; horario = voltereta' }] },
        { t: 'Swimming, swarming, gliding, twitching' },
        { t: 'Taxias', c: [{ t: 'Quimio-, aero-, foto-, magneto-' }] }] },
      { t: 'Apéndices no flagelares', c: [{ t: 'Fimbrias: adhesión', c: [{ t: 'Tipo I, P, III' }, { t: 'Curli' }, { t: 'Tipo IV: twitching' }, { t: 'Tipo III: jeringa' }] }, { t: 'Pelos: ADN', c: [{ t: 'F y P: conjugación' }, { t: 'T: Agrobacterium' }] }] },
      { t: 'Otras adhesiones', c: [{ t: 'Adhesinas' }, { t: 'Prostecas' }, { t: 'Holdfast' }] },
      { t: 'Cubiertas', c: [{ t: 'Capa S: proteína cristalina' }, { t: 'Glicocálix', c: [{ t: 'Cápsula: firme' }, { t: 'Capa mucosa: laxa' }] }] },
    ] },
    cards: [
      { f: 'Agrupaciones de cocos', b: 'Diplococo (2), estreptococo (cadena), estafilococo (racimo), tétrada (4) y sarcina (cubo de 8).' },
      { f: 'Forma de los micoplasmas', b: 'Pleomórfica (no tienen pared).' },
      { f: 'Bacterias gigantes y su tamaño', b: 'Epulopiscium fishelsoni (200–500 µm) y Thiomargarita namibiensis (≈ 750 µm).' },
      { f: 'Estructuras protoplásticas', b: 'Genóforo, citoplasma, membrana citoplasmática y mesosomas: no se pueden regenerar.' },
      { f: 'Estructuras ergásticas', b: 'Flagelos, fimbrias y pelos, cápsulas y glicocálix, y pared celular: se pueden regenerar.' },
      { f: 'Swimming frente a swarming', b: 'Swimming: natación en líquido, individual, con flagelos (20–90 µm/s). Swarming: grupal sobre medio sólido.' },
      { f: 'Twitching', b: 'Movilidad por retracción de las fimbrias tipo IV (4–5 µm/s), individual y grupal.' },
      { f: 'Gliding', b: 'Deslizamiento (3,5–15 µm/s) con fimbrias tipo IV, proteínas de membrana o exopolisacárido; grupal.' },
      { f: 'Tipos de flagelación', b: 'Monotrica (1 polar), lofotrica (penacho polar), anfitrica (uno en cada polo) y peritrica (toda la superficie).' },
      { f: 'Partes del flagelo', b: 'Filamento (flagelina), gancho y cuerpo basal (anillos L, P y MS, proteínas Mot y Fli).' },
      { f: '¿Dónde está cada anillo del flagelo en una Gram −?', b: 'L: membrana externa (LPS). P: peptidoglicano. MS: membrana plasmática.', m: 'L-P-MS: Lipopolisacárido, Peptidoglicano, Membrana.' },
      { f: 'Proteínas Mot y Fli', b: 'Mot: estátor del motor, por donde entran los protones. Fli: conmutador que decide el sentido de giro.' },
      { f: '¿Qué mueve el motor flagelar?', b: 'La fuerza protón-motriz (flujo de H⁺), no el ATP directamente.' },
      { f: 'Flagelo bacteriano frente a cilio eucariota', b: 'El flagelo bacteriano gira como una hélice; el cilio eucariota bate adelante y atrás.' },
      { f: 'Giro antihorario y horario en E. coli', b: 'Antihorario: haz de flagelos y carrera recta. Horario: el haz se deshace y la bacteria da una voltereta (reorientación al azar).', m: 'Antihorario = Avanzar.' },
      { f: 'Taxia positiva y negativa', b: 'Positiva: hacia más estímulo (atrayente). Negativa: hacia menos (repelente).' },
      { f: 'Cómo consigue la quimiotaxia un desplazamiento neto', b: 'Alargando los periodos de giro antihorario cuando avanza hacia el atrayente.' },
      { f: 'Fimbria frente a pelo', b: 'Fimbrias: cortas y numerosas, adhesión. Pelos: largos y escasos, transferencia de ADN.' },
      { f: 'Fimbrias tipo IV', b: 'Se sintetizan por el sistema de secreción tipo II; twitching, gliding, autoagregación, evasión inmune y biopelículas (Pseudomonas aeruginosa, Neisseria gonorrhoeae).' },
      { f: 'Fimbrias curli', b: 'Nucleación-precipitación extracelular; adhesión e invasión, biopelículas, respuesta inflamatoria (E. coli, Salmonella).' },
      { f: 'Apéndices de secreción tipo III', b: 'Jeringa molecular que inyecta proteínas en la célula hospedadora (Salmonella Typhimurium, EPEC).' },
      { f: 'Qué hacen Tir y EspF de EPEC', b: 'Tir: se inserta en el enterocito, fija la bacteria y borra las microvellosidades. EspF: rompe las uniones estrechas, daña mitocondrias y provoca apoptosis. Causan diarrea.' },
      { f: 'Fimbrias de Gram positivas', b: 'Fimbrias Spa, ensambladas por sortasas (Corynebacterium, Streptococcus).' },
      { f: 'Pelo F', b: 'Lo producen las bacterias F⁺ (plásmido F) por un T4SS: contacta con la F⁻ y permite la conjugación. Largo, flexible y retráctil.' },
      { f: 'Pelo T', b: 'T4SS de Agrobacterium tumefaciens que transfiere ADN a células vegetales.' },
      { f: 'Pili conductores', b: 'Transfieren electrones y producen corriente eléctrica: nanocables con aplicaciones biotecnológicas.' },
      { f: 'Prostecas', b: 'Prolongaciones semirrígidas de la envoltura: adhesión, más superficie y captación de nutrientes en medios oligotróficos.' },
      { f: 'Holdfast', b: 'Disco adhesivo de un microorganismo acuático: el pegamento natural más fuerte del mundo; fijación permanente y biopelículas.' },
      { f: 'Capa S', b: 'Capa cristalina y ordenada de proteínas o glucoproteínas en bacterias y arqueas: protección, permeabilidad, forma, adhesión y virulencia.' },
      { f: 'Cápsula frente a capa mucosa', b: 'Cápsula: organizada y firmemente unida. Capa mucosa: laxa, sin límites definidos, se desprende y cuesta teñirla.' },
      { f: 'Cápsula polipeptídica', b: 'La de Bacillus anthracis: ácido poli-D-glutámico.' },
      { f: 'Funciones de la cápsula en la virulencia', b: 'Concentra enzimas líticas y resiste la opsonización, la fagocitosis y el complemento.' },
    ],
    quiz: [
      { q: 'Una bacteria con un penacho de flagelos en un polo es…', o: ['Monotrica', 'Lofotrica', 'Anfitrica', 'Peritrica'], a: 1 },
      { q: 'El anillo P del flagelo está en…', o: ['La membrana externa', 'El peptidoglicano', 'La membrana plasmática', 'El citoplasma'], a: 1 },
      { q: 'Las proteínas Fli actúan como…', o: ['Estátor', 'Conmutador del sentido de giro', 'Filamento', 'Gancho'], a: 1 },
      { q: 'En E. coli, el giro horario de los flagelos produce…', o: ['Una carrera recta', 'Una voltereta', 'Swarming', 'Twitching'], a: 1 },
      { q: 'El twitching se debe a…', o: ['Flagelos periplásmicos', 'Fimbrias tipo IV', 'Pelos F', 'La cápsula'], a: 1 },
      { q: 'El movimiento grupal sobre medio sólido con flagelos es…', o: ['Swimming', 'Swarming', 'Darting', 'Sliding'], a: 1 },
      { q: '¿Qué estructura es protoplástica?', o: ['Flagelo', 'Cápsula', 'Membrana citoplasmática', 'Pared celular'], a: 2 },
      { q: 'La magnetotaxia es la respuesta a…', o: ['La luz', 'El oxígeno', 'El campo magnético', 'Sustancias químicas'], a: 2 },
      { q: 'Agrobacterium tumefaciens transfiere ADN a plantas mediante…', o: ['Pelo F', 'Pelo T', 'Fimbrias curli', 'Fimbrias tipo I'], a: 1 },
      { q: 'La «jeringa molecular» es el sistema de secreción…', o: ['Tipo I', 'Tipo II', 'Tipo III', 'Tipo IV'], a: 2 },
      { q: 'La capa S está formada por…', o: ['Polisacáridos laxos', 'Proteínas o glucoproteínas en patrón cristalino', 'Lípidos', 'Ácidos teicoicos'], a: 1 },
      { q: 'La cápsula de Bacillus anthracis es de…', o: ['Ácido poli-D-glutámico', 'Dextrano', 'Alginato', 'Celulosa'], a: 0 },
      { q: '¿Qué diferencia a la cápsula de la capa mucosa?', o: ['La cápsula está organizada y firmemente unida', 'La capa mucosa es de proteína', 'La cápsula no tiene azúcares', 'Solo las arqueas tienen cápsula'], a: 0 },
      { q: 'Las fimbrias de Gram positivas se ensamblan con…', o: ['Chaperonas', 'Sortasas', 'Flagelina', 'Porinas'], a: 1 },
    ],
    order: [
      { t: 'Flagelo de una Gram −, de fuera hacia dentro', i: ['Filamento', 'Gancho', 'Anillo L (membrana externa)', 'Anillo P (peptidoglicano)', 'Anillo MS (membrana plasmática)', 'Proteínas Fli (citoplasma)'] },
      { t: 'Movilidades de más rápida a más lenta', i: ['Swimming (20–90 µm/s)', 'Darting (6–30)', 'Gliding (3,5–15)', 'Sliding (2–10)', 'Twitching (4–5)'] },
    ],
    match: [
      { t: 'Movilidad y responsable', p: [['Swimming', 'Flagelos'], ['Darting', 'Flagelos periplásmicos'], ['Twitching', 'Fimbrias tipo IV'], ['Sliding', 'Peptidoglicolípidos']] },
      { t: 'Estructura y función', p: [['Fimbria', 'Adhesión'], ['Pelo F', 'Conjugación'], ['Prosteca', 'Nutrientes en medios pobres'], ['Holdfast', 'Fijación permanente'], ['Cápsula', 'Resistir la fagocitosis']] },
      { t: 'Adhesina y bacteria', p: [['Pertactina', 'Bordetella'], ['Intimina', 'E. coli'], ['Unión a fibronectina', 'Streptococcus pyogenes']] },
    ],
    prac: ['estructura', 'vf3'],
    links: [
      { t: 'Vídeo: movimiento flagelar', u: 'https://www.youtube.com/watch?v=4hexn-DtSt4', d: 'Enlazado en la diapositiva del movimiento flagelar.' },
      { t: 'Vídeo: eventos moleculares de la quimiotaxia', u: 'https://www.youtube.com/watch?v=LgPDOSou1tw', d: 'Carreras, volteretas y desplazamiento neto.' },
      { t: 'Vídeo: twitching', u: 'https://www.youtube.com/watch?v=jfzReyQ5lew', d: 'Movilidad por retracción de las fimbrias tipo IV.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 3 (II) · PARED CELULAR                                           */
  /* ===================================================================== */
  const GRAMFIG = (() => {
    let s = '';
    // Gram positiva (izquierda)
    s += '<text x="150" y="20" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">Gram positiva</text>';
    for (let i = 0; i < 9; i++) s += '<rect x="40" y="' + (40 + i * 13) + '" width="220" height="9" rx="2" class="fl2" fill-opacity="' + (0.35 + 0.04 * i) + '"/>';
    for (let x = 60; x < 260; x += 46) s += '<path d="M' + x + ',168 L' + x + ',30" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/><circle cx="' + x + '" cy="30" r="3.5" class="fl3"/>';
    for (let x = 48; x < 260; x += 12) s += '<circle cx="' + x + '" cy="176" r="4.5" class="flsoft stac"/><circle cx="' + x + '" cy="200" r="4.5" class="flsoft stac"/>';
    s += '<rect x="40" y="181" width="220" height="14" class="fl1" fill-opacity=".18"/>';
    // Gram negativa (derecha)
    const o = 340;
    s += '<text x="' + (o + 110) + '" y="20" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">Gram negativa</text>';
    for (let x = o + 8; x < o + 220; x += 22) s += '<path d="M' + x + ',58 L' + x + ',34 M' + x + ',40 l6,-6 M' + x + ',48 l-6,-6" stroke="currentColor" stroke-width="1.6" fill="none"/>';
    for (let x = o + 8; x < o + 220; x += 12) s += '<circle cx="' + x + '" cy="64" r="4.5" class="fl3" fill-opacity=".7"/><circle cx="' + x + '" cy="88" r="4.5" class="flsoft stac"/>';
    s += '<rect x="' + (o + 70) + '" y="56" width="22" height="40" rx="5" class="fl1" fill-opacity=".8"/><rect x="' + (o + 150) + '" y="56" width="22" height="40" rx="5" class="fl1" fill-opacity=".8"/>';
    s += '<rect x="' + o + '" y="98" width="220" height="70" class="flsurf2"/><rect x="' + o + '" y="122" width="220" height="10" rx="2" class="fl2" fill-opacity=".55"/>';
    for (let x = o + 8; x < o + 220; x += 12) s += '<circle cx="' + x + '" cy="176" r="4.5" class="flsoft stac"/><circle cx="' + x + '" cy="200" r="4.5" class="flsoft stac"/>';
    s += '<rect x="' + o + '" y="181" width="220" height="14" class="fl1" fill-opacity=".18"/>';
    // etiquetas
    const L = (x, y, t, a) => '<text x="' + x + '" y="' + y + '" font-size="12" fill="currentColor"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>';
    s += L(150, 228, 'Peptidoglicano grueso (90 %)', 'middle') + L(150, 246, 'con ácidos teicoicos', 'middle');
    s += L(o + 230, 44, 'LPS') + L(o + 230, 78, 'Membrana externa') + L(o + 230, 92, '(porinas)') + L(o + 230, 116, 'Periplasma') + L(o + 230, 131, 'Peptidoglicano') + L(o + 230, 145, 'fino (10 %)');
    s += L(o + 230, 192, 'Membrana') + L(o + 230, 206, 'plasmática') + L(o + 110, 246, 'Dos membranas y periplasma', 'middle');
    s += L(8, 192, 'MP') ;
    return s;
  })();

  T.push({
    id: 'pared', group: 't3', title: 'Tema 3 (II) · La pared celular', short: '3.II · Pared celular',
    sheet: R`
# Tinción de Gram (1884)
1. Fijar
2. **C**ristal violeta → todo morado
3. **L**ugol (mordiente) → complejo cristal violeta-yodo
4. **A**lcohol → las Gram − se decoloran
5. **S**afranina → contraste rosa
? «Cuando Llueve, Algunos Se mojan» · **P**ositivo = **P**úrpura
- Pared: barrera, adhesión, resistencia osmótica, forma y rigidez
# Peptidoglicano (mureína)
- Cadenas **NAG–NAM** entrecruzadas por péptidos cortos
- **90 %** de la pared en Gram + · **10 %** en Gram −
- Arqueas: no tienen; algunas, pseudomureína
# Gram positivas
- Peptidoglicano **grueso**, de muchas capas
- **Ácidos teicoicos** y lipoteicoicos: carga negativa, Mg²⁺, autolisinas, adherencia
- Polímeros de la matriz: receptores de fagos y antígenos
# Gram negativas
- De fuera a dentro: **LPS** → membrana externa → **periplasma** con peptidoglicano fino → membrana plasmática
- Membrana externa: tamiz, protección, receptores de fagos, ancla el anillo L
- **LPS** = endotoxina; el **lípido A** es lo tóxico
- Periplasma (20–40 %): hidrolasas (penicilinasa), proteínas de unión, quimiorreceptores
- **Porinas**: poros para moléculas hidrófilas · lipoproteína de **Braun**: une la membrana externa al peptidoglicano
! Endotoxina: se libera al lisarse; lisar muchas Gram − puede empeorar al paciente
# Otras paredes
- **Micobacterias**: peptidoglicano + arabinogalactano + **ácidos micólicos** → céreas, resistentes; tinción de **Ziehl-Neelsen**
- **Arqueas**: capa S, pseudomureína; sin pared *Thermoplasma* y *Ferroplasma*
? Los «-plasma» no tienen pared: *Mycoplasma*, *Thermoplasma*, *Ferroplasma*
# División y formas sin pared
- ADN → anillo **Z** (FtsZ, divisoma) → peptidoglicano nuevo → septo → **autolisinas** separan
- Gemación (*Hyphomonas*), asimétrica (*Caulobacter*: móvil + con tallo), hijas internas (*Epulopiscium*)
- **Protoplasto**: Gram + sin pared · **esferoplasto**: Gram − que conserva la membrana externa · **forma L**: sin pared o defectuosa
- Frágiles: necesitan medio isotónico · se obtienen con lisozima o antibióticos
- Inhiben el peptidoglicano: fosfomicina, cicloserina, vancomicina, bacitracina, **β-lactámicos** (entrecruzamiento) → solo bacterias en crecimiento, lisis osmótica
`,
    src: 'Diapositivas de la Lección 3 (II): pared celular',
    intro: R`Funciones de la pared, la <strong>tinción de Gram</strong>, el peptidoglicano, las paredes Gram positiva y Gram negativa (ácidos teicoicos, membrana externa, LPS, periplasma, porinas), las micobacterias, la pared de las arqueas, la división celular y las bacterias sin pared (protoplastos, esferoplastos, formas L), y los antibióticos que atacan la pared.`,
    theory: [
      { t: 'Funciones y tinción de Gram', h: R`
<p><strong>Funciones de la pared:</strong> barrera entre el interior y el exterior, adhesión, resistencia a la presión osmótica y forma y rigidez.</p>
<p>Según su pared, las bacterias se clasifican en <strong>Gram positivas</strong> y <strong>Gram negativas</strong>. Hans Christian Gram desarrolló la tinción en <strong>1884</strong>; Carl Weigert añadió después la safranina.</p>
<h3>Procedimiento</h3>
<ol class="steps-list">
<li>Fijar la muestra.</li>
<li><strong>Cristal violeta</strong> (colorante primario): todo se tiñe de morado.</li>
<li><strong>Lugol</strong> (yodo, mordiente): forma el complejo cristal violeta-yodo en la pared.</li>
<li><strong>Alcohol</strong> (decolorante): las Gram − pierden el color; las Gram + lo retienen.</li>
<li><strong>Safranina</strong> (colorante de contraste): tiñe las que quedaron incoloras.</li>
<li>Lavar con agua.</li>
</ol>
<div class="key"><p><strong>Gram positivas → moradas</strong> (retienen el complejo cristal violeta-yodo gracias a su peptidoglicano grueso). <strong>Gram negativas → rosas o rojas</strong> (el alcohol las decolora y toman la safranina).</p></div>
<div class="mnemo"><p>Orden de los reactivos: «<strong>C</strong>uando <strong>L</strong>lueve, <strong>A</strong>lgunos <strong>S</strong>e mojan» → <strong>C</strong>ristal violeta, <strong>L</strong>ugol, <strong>A</strong>lcohol, <strong>S</strong>afranina. Y «<strong>P</strong>ositivo = <strong>P</strong>úrpura».</p></div>
<p>Ejemplos de las diapositivas: <em>Streptococcus pneumoniae</em> (Gram +) y <em>Klebsiella pneumoniae</em> (Gram −).</p>` },
      { t: 'El peptidoglicano', h: R`
<ul>
<li>También llamado <strong>mureína</strong>: un polisacárido con aminoácidos que forma una <strong>malla</strong> alrededor de la membrana plasmática.</li>
<li>Cadenas que alternan <strong>N-acetilglucosamina (NAG)</strong> y <strong>ácido N-acetilmurámico (NAM)</strong>, unidas entre sí por péptidos cortos (entrecruzamiento).</li>
<li>Ocupa el <strong>90 %</strong> de la pared en las Gram + y solo el <strong>10 %</strong> en las Gram −.</li>
<li>En arqueas no existe; algunas tienen <strong>pseudopeptidoglicano</strong> (pseudomureína).</li>
</ul>
<figure class="fig"><svg class="wide" viewBox="0 0 700 260" role="img" aria-label="Comparación de envolturas: la Gram positiva tiene un peptidoglicano grueso con ácidos teicoicos sobre la membrana plasmática; la Gram negativa tiene, de fuera a dentro, lipopolisacárido, membrana externa con porinas, periplasma con un peptidoglicano fino y la membrana plasmática">${GRAMFIG}</svg>
<figcaption>Izquierda: muchas capas de peptidoglicano atravesadas por ácidos teicoicos. Derecha: LPS y membrana externa con porinas, periplasma con una capa fina de peptidoglicano y membrana plasmática.</figcaption></figure>` },
      { t: 'Pared de las Gram positivas', h: R`
<ul>
<li>Peptidoglicano <strong>grueso</strong>, de muchas capas.</li>
<li><strong>Ácidos teicoicos</strong>: unidos al peptidoglicano o a lípidos de la membrana (<strong>ácidos lipoteicoicos</strong>). Dan <strong>carga negativa</strong> a la pared; controlan el paso de cationes como el Mg²⁺, regulan las autolisinas y favorecen la adherencia a epitelios.</li>
</ul>
<div class="key"><p><strong>Funciones de los polímeros de la matriz:</strong> carga neta negativa, receptores (junto con el peptidoglicano) para la adsorción de <strong>bacteriófagos</strong> y <strong>antígenos</strong> que inducen anticuerpos en el hospedador.</p></div>
<div class="mnemo"><p><strong>Teicoico = Típico de Gram +</strong> (las dos con T de «tienen»).</p></div>` },
      { t: 'Pared de las Gram negativas', h: R`
<p>De fuera a dentro: <strong>LPS → membrana externa → periplasma con peptidoglicano fino → membrana plasmática</strong>.</p>
<h3>Membrana externa</h3>
<ul>
<li>Tamiz molecular y protección frente a antibacterianos.</li>
<li>Determina las propiedades de superficie: humedad, adhesividad, carga.</li>
<li>Receptores de fagos y bacteriocinas.</li>
<li>Anclaje del <strong>anillo L</strong> del flagelo.</li>
</ul>
<h3>Lipopolisacárido (LPS)</h3>
<ul>
<li><strong>Endotoxina termoestable</strong> y no difusible; poco soluble en detergentes y poco permeable; une cationes divalentes, lo que estabiliza la membrana.</li>
<li>Componente estructural y barrera de permeabilidad.</li>
<li>El <strong>lípido A</strong> es la parte con actividad endotóxica: desencadena potentes reacciones inflamatorias y tóxicas.</li>
</ul>
<h3>Periplasma (espacio periplásmico)</h3>
<ul>
<li>Gel con enzimas hidrolíticas (degradación inicial de nutrientes): ARNasas, fosfatasas, <strong>penicilinasa</strong>.</li>
<li>Proteínas de unión para el transporte de sustratos (no existen libres en las Gram +), <strong>quimiorreceptores</strong> (quimiotaxia), proteínas del transporte de electrones.</li>
<li>Ocupa el <strong>20–40 %</strong> del volumen celular; interviene en la osmorregulación.</li>
</ul>
<h3>Otras proteínas</h3>
<ul>
<li><strong>Lipoproteína de Braun</strong> (LPP): une la membrana externa al peptidoglicano; posible factor de virulencia (<em>Yersinia pestis</em>).</li>
<li><strong>Porinas:</strong> varias proteínas que forman un poro para moléculas hidrófilas pequeñas; las hay inespecíficas y específicas.</li>
</ul>
<div class="ojo"><p>El LPS es una <strong>endo</strong>toxina: forma parte de la célula y se libera cuando la bacteria muere y se rompe. Por eso un antibiótico que lisa muchas Gram − puede empeorar el cuadro de un paciente.</p></div>` },
      { t: 'Micobacterias y arqueas', h: R`
<h3>Pared de <em>Mycobacterium</em> (ácido-alcohol resistentes)</h3>
<ul>
<li>Del linaje de las Gram +, pero con una envoltura especial: <strong>peptidoglicano + arabinogalactano + ácidos micólicos</strong>.</li>
<li>Muy rica en lípidos: aspecto <strong>céreo e hidrofóbico</strong>, baja permeabilidad.</li>
<li>Gran resistencia a la desecación, el calor, ácidos, detergentes y muchos antibióticos.</li>
<li>Se tiñen mal con Gram: se usa la <strong>tinción de Ziehl-Neelsen</strong>.</li>
</ul>
<h3>Pared de las arqueas</h3>
<ul>
<li><strong>Sin peptidoglicano</strong> bacteriano.</li>
<li>Muchas tienen una <strong>capa S</strong> de proteínas o glucoproteínas.</li>
<li>Algunas metanógenas tienen <strong>pseudomureína</strong> (pseudopeptidoglicano).</li>
<li>Algunas no tienen pared: <em>Thermoplasma</em> y <em>Ferroplasma</em>.</li>
</ul>
<div class="mnemo"><p>Los que «no tienen pared» terminan en <strong>-plasma</strong>: <em>Myco</em><strong>plasma</strong> (bacteria), <em>Thermo</em><strong>plasma</strong> y <em>Ferro</em><strong>plasma</strong> (arqueas).</p></div>` },
      { t: 'División celular', h: R`
<ol class="steps-list">
<li>Replicación y separación del ADN.</li>
<li>Formación del <strong>anillo Z</strong> de <strong>FtsZ</strong> en el centro de la célula (FtsZ + otras proteínas = <strong>divisoma</strong>).</li>
<li>Síntesis de peptidoglicano nuevo en el sitio de división.</li>
<li>Formación del <strong>septo</strong> (la membrana y la pared se invaginan).</li>
<li>Separación de las células hijas por <strong>autolisinas</strong>, que remodelan la pared.</li>
</ol>
<ul>
<li><em>E. coli</em>: <strong>fisión binaria</strong> por invaginación circular de membrana y peptidoglicano.</li>
<li><em>Enterococcus faecalis</em>: una banda ecuatorial; el septo crece hasta dividir la célula y las autolisinas separan las hijas.</li>
</ul>
<h3>Otros tipos de división</h3>
<div class="tw"><table class="t"><thead><tr><th>Bacteria</th><th>Cómo se divide</th></tr></thead><tbody>
<tr><td><em>Hyphomonas polymorpha</em></td><td><strong>Gemación:</strong> una yema crece en un punto, recibe ADN y se separa (división asimétrica)</td></tr>
<tr><td><em>Hyphomonas neptunium</em></td><td>Forma un <strong>tallo</strong> y la yema aparece en su extremo</td></tr>
<tr><td><em>Caulobacter crescentus</em></td><td>División <strong>asimétrica</strong>: una célula móvil con flagelo y otra con tallo, que queda adherida</td></tr>
<tr><td><em>Epulopiscium fishelsoni</em></td><td>Forma <strong>células hijas dentro</strong> de la madre, que después se liberan</td></tr>
</tbody></table></div>` },
      { t: 'Bacterias sin pared y antibióticos', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Protoplasto</th><th>Esferoplasto</th><th>Forma L</th></tr></thead><tbody>
<tr><td>Origen</td><td>Gram + sin pared</td><td>Gram − con el peptidoglicano muy reducido</td><td>Variante sin pared o con pared defectuosa</td></tr>
<tr><td>Conserva</td><td>Membrana citoplasmática</td><td>Membrana externa</td><td></td></tr>
<tr><td>Rasgo</td><td colspan="2">Osmóticamente frágiles; necesitan un medio <strong>isotónico</strong> para no lisarse</td><td>Pleomórficas y frágiles; algunas recuperan la pared si desaparece el inhibidor</td></tr>
</tbody></table></div>
<p>Se obtienen eliminando el peptidoglicano (lisozima) o impidiendo su síntesis (antibióticos).</p>
<div class="mnemo"><p><strong>P</strong>rotoplasto = <strong>P</strong>ositiva (pierde toda la pared). <strong>E</strong>sferoplasto = le queda la membrana <strong>E</strong>xterna.</p></div>
<h3>Antibióticos que inhiben la síntesis de peptidoglicano</h3>
<ul>
<li>Actúan sobre todo en bacterias <strong>en crecimiento</strong>; la pared se debilita y la bacteria sufre <strong>lisis osmótica</strong>.</li>
<li>Ejemplos: <strong>fosfomicina, cicloserina, vancomicina, bacitracina</strong> y <strong>β-lactámicos</strong> (penicilinas, cefalosporinas), que inhiben el <strong>entrecruzamiento</strong>.</li>
</ul>
<div class="ej"><p>En las diapositivas, <em>E. coli</em> ST782 pasa de bacilo a forma L en medio osmoprotector con fosfomicina.</p></div>` },
    ],
    map: { t: 'Pared celular', c: [
      { t: 'Funciones', n: 'Barrera, adhesión, resistencia a la presión, forma y rigidez.' },
      { t: 'Tinción de Gram', c: [{ t: 'Cristal violeta → lugol → alcohol → safranina' }, { t: 'Gram +: morado' }, { t: 'Gram −: rosa' }] },
      { t: 'Peptidoglicano', n: 'NAG + NAM + péptidos.', c: [{ t: '90 % en Gram +' }, { t: '10 % en Gram −' }] },
      { t: 'Gram +', c: [{ t: 'Peptidoglicano grueso' }, { t: 'Ácidos teicoicos y lipoteicoicos' }] },
      { t: 'Gram −', c: [{ t: 'Membrana externa' }, { t: 'LPS: lípido A endotóxico' }, { t: 'Periplasma 20–40 %' }, { t: 'Porinas, lipoproteína de Braun' }] },
      { t: 'Especiales', c: [{ t: 'Micobacterias: ácidos micólicos, Ziehl-Neelsen' }, { t: 'Arqueas: capa S, pseudomureína o nada' }] },
      { t: 'División', c: [{ t: 'Anillo Z (FtsZ) → septo → autolisinas' }, { t: 'Gemación, tallo, asimétrica, hijas internas' }] },
      { t: 'Sin pared', c: [{ t: 'Protoplasto (Gram +)' }, { t: 'Esferoplasto (Gram −)' }, { t: 'Formas L' }, { t: 'β-lactámicos, vancomicina…' }] },
    ] },
    cards: [
      { f: 'Funciones de la pared celular', b: 'Barrera, adhesión, resistencia a la presión osmótica y forma y rigidez.' },
      { f: 'Pasos de la tinción de Gram', b: 'Fijar, cristal violeta, lugol, alcohol, safranina y lavar.', m: '«Cuando Llueve, Algunos Se mojan».' },
      { f: '¿Qué color tiene cada tipo tras la tinción de Gram?', b: 'Gram +: morado (retiene el cristal violeta-yodo). Gram −: rosa o rojo (safranina).' },
      { f: '¿Quién desarrolló la tinción de Gram y cuándo?', b: 'Hans Christian Gram, en 1884; Carl Weigert añadió la safranina.' },
      { f: 'Peptidoglicano', b: 'Mureína: malla de cadenas de NAG y NAM unidas por péptidos alrededor de la membrana plasmática.' },
      { f: 'Proporción de peptidoglicano en la pared', b: '≈ 90 % en Gram +; ≈ 10 % en Gram −.' },
      { f: 'Ácidos teicoicos', b: 'Polímeros de la pared Gram + (unidos al peptidoglicano o a lípidos: lipoteicoicos). Carga negativa, control del Mg²⁺, regulación de autolisinas y adherencia.' },
      { f: 'Funciones de los polímeros de la matriz', b: 'Carga negativa, receptores de bacteriófagos y antígenos.' },
      { f: 'Capas de una pared Gram − (de fuera a dentro)', b: 'LPS y membrana externa, periplasma con peptidoglicano fino y membrana plasmática.' },
      { f: 'Funciones de la membrana externa', b: 'Tamiz molecular, protección frente a antibacterianos, propiedades de superficie, receptores de fagos y bacteriocinas, anclaje del anillo L.' },
      { f: 'LPS', b: 'Endotoxina termoestable y no difusible; barrera de permeabilidad; el lípido A desencadena reacciones inflamatorias y tóxicas.' },
      { f: 'Periplasma', b: 'Gel con enzimas hidrolíticas (penicilinasa, fosfatasas), proteínas de unión y quimiorreceptores; 20–40 % del volumen; osmorregulación.' },
      { f: 'Porinas', b: 'Proteínas de la membrana externa que forman un poro para moléculas hidrófilas pequeñas; inespecíficas o específicas.' },
      { f: 'Lipoproteína de Braun', b: 'Lipoproteína de la membrana externa que la une al peptidoglicano; posible factor de virulencia en Yersinia pestis.' },
      { f: 'Pared de las micobacterias', b: 'Peptidoglicano + arabinogalactano + ácidos micólicos: cérea, impermeable y resistente. Se tiñen con Ziehl-Neelsen.' },
      { f: 'Pared de las arqueas', b: 'Sin peptidoglicano; muchas con capa S; algunas metanógenas con pseudomureína; Thermoplasma y Ferroplasma sin pared.' },
      { f: 'Proteína que forma el anillo de división', b: 'FtsZ (anillo Z); con otras proteínas forma el divisoma.' },
      { f: '¿Qué separa las células hijas?', b: 'Las autolisinas, que remodelan la pared.' },
      { f: 'División de Caulobacter crescentus', b: 'Asimétrica: una célula móvil con flagelo y otra con tallo adherida a superficies.' },
      { f: 'Protoplasto frente a esferoplasto', b: 'Protoplasto: Gram + sin pared, conserva la membrana citoplasmática. Esferoplasto: Gram − con poco peptidoglicano, conserva la membrana externa. Ambos necesitan medio isotónico.' },
      { f: 'Formas L', b: 'Variantes sin pared o con pared defectuosa, pleomórficas y frágiles; algunas recuperan la pared si desaparece el inhibidor.' },
      { f: 'Antibióticos que inhiben la síntesis de peptidoglicano', b: 'Fosfomicina, cicloserina, vancomicina, bacitracina y β-lactámicos (inhiben el entrecruzamiento).' },
      { f: '¿Por qué los β-lactámicos solo matan bacterias en crecimiento?', b: 'Porque bloquean la síntesis de pared nueva: la pared se debilita al crecer y la bacteria sufre lisis osmótica.' },
    ],
    quiz: [
      { q: 'En la tinción de Gram, el paso que diferencia a Gram + y Gram − es…', o: ['El cristal violeta', 'El lugol', 'El alcohol', 'La safranina'], a: 2, w: 'El alcohol decolora a las Gram −; las Gram + retienen el complejo cristal violeta-yodo.' },
      { q: 'Tras la tinción, una Gram negativa se ve…', o: ['Morada', 'Rosa o roja', 'Verde', 'Incolora'], a: 1 },
      { q: 'Los ácidos teicoicos son típicos de…', o: ['Gram negativas', 'Gram positivas', 'Arqueas', 'Micoplasmas'], a: 1 },
      { q: 'La parte endotóxica del LPS es…', o: ['El polisacárido O', 'El lípido A', 'La porina', 'La lipoproteína de Braun'], a: 1 },
      { q: 'El periplasma ocupa…', o: ['≈ 1 % del volumen', '20–40 % del volumen', '≈ 90 % del volumen', 'Nada en Gram −'], a: 1 },
      { q: 'La penicilinasa se encuentra en…', o: ['El citoplasma', 'El periplasma', 'La cápsula', 'El flagelo'], a: 1 },
      { q: 'Las micobacterias se tiñen con…', o: ['Gram', 'Ziehl-Neelsen', 'Negro Sudán', 'Lugol solo'], a: 1 },
      { q: 'Los ácidos micólicos aparecen en la pared de…', o: ['Escherichia', 'Mycobacterium', 'Thermoplasma', 'Bacillus'], a: 1 },
      { q: '¿Qué arquea carece de pared?', o: ['Methanobacterium', 'Halobacterium', 'Thermoplasma', 'Sulfolobus'], a: 2 },
      { q: 'El anillo de división bacteriano lo forma…', o: ['MreB', 'FtsZ', 'Crescentina', 'Flagelina'], a: 1 },
      { q: 'Un esferoplasto procede de una…', o: ['Gram + sin pared', 'Gram − con poco peptidoglicano', 'Arquea', 'Micobacteria'], a: 1 },
      { q: 'Los β-lactámicos inhiben…', o: ['La síntesis de proteínas', 'El entrecruzamiento del peptidoglicano', 'La membrana externa', 'La replicación del ADN'], a: 1 },
      { q: '¿Qué bacteria forma células hijas dentro de la célula madre?', o: ['Caulobacter crescentus', 'Epulopiscium fishelsoni', 'Escherichia coli', 'Hyphomonas neptunium'], a: 1 },
    ],
    order: [
      { t: 'Tinción de Gram', i: ['Fijar la muestra', 'Cristal violeta', 'Lugol', 'Alcohol', 'Safranina', 'Lavar con agua'] },
      { t: 'Envoltura Gram − de fuera hacia dentro', i: ['LPS', 'Membrana externa', 'Periplasma', 'Peptidoglicano', 'Membrana plasmática'] },
      { t: 'División bacteriana', i: ['Replicación y separación del ADN', 'Anillo Z de FtsZ', 'Síntesis de peptidoglicano nuevo', 'Formación del septo', 'Separación por autolisinas'] },
    ],
    match: [
      { t: 'Componente y tipo de pared', p: [['Ácidos teicoicos', 'Gram +'], ['LPS', 'Gram −'], ['Ácidos micólicos', 'Micobacterias'], ['Pseudomureína', 'Arqueas metanógenas'], ['Porinas', 'Gram −']] },
      { t: 'Reactivo y papel en la tinción de Gram', p: [['Cristal violeta', 'Colorante primario'], ['Lugol', 'Mordiente'], ['Alcohol', 'Decolorante'], ['Safranina', 'Colorante de contraste']] },
    ],
    prac: ['gram', 'vf3'],
    links: [
      { t: 'Vídeo: pared de Mycobacterium', u: 'https://www.youtube.com/watch?v=BTYu-HWZvgc', d: 'Enlazado en la diapositiva de las bacterias ácido-alcohol resistentes.' },
      { t: 'Vídeo: división celular bacteriana', u: 'https://www.youtube.com/watch?v=bV_Wd7JCo6A', d: 'Anillo Z, septo y autolisinas.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 3 (III) · MEMBRANA PLASMÁTICA                                    */
  /* ===================================================================== */
  const LIPFIG = (() => {
    let s = '';
    const head = (x, y, cls) => '<circle cx="' + x + '" cy="' + y + '" r="6" class="' + cls + '"/>';
    // Bacteria: bicapa con colas rectas (ácidos grasos) y enlace éster
    s += '<text x="150" y="20" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">Bacterias (y eucariotas)</text>';
    for (let x = 40; x <= 260; x += 20) {
      s += head(x, 52, 'flsoft stac') + head(x, 168, 'flsoft stac');
      s += '<path d="M' + (x - 3) + ',58 L' + (x - 3) + ',104 M' + (x + 3) + ',58 L' + (x + 3) + ',104 M' + (x - 3) + ',162 L' + (x - 3) + ',116 M' + (x + 3) + ',162 L' + (x + 3) + ',116" stroke="currentColor" stroke-opacity=".6" stroke-width="1.5"/>';
    }
    // Arquea: monocapa de tetraéteres con colas ramificadas (isoprenoides) y enlace éter
    const o = 340;
    s += '<text x="' + (o + 110) + '" y="20" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">Arqueas (monocapa)</text>';
    for (let x = o + 20; x <= o + 220; x += 20) {
      s += head(x, 52, 'fl2') + head(x, 168, 'fl2');
      let p = 'M' + x + ',58'; for (let y = 58; y <= 162; y += 8) p += ' L' + (x + ((y / 8) % 2 ? 3 : -3)) + ',' + y;
      s += '<path d="' + p + '" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.5"/>';
      for (let y = 70; y < 160; y += 16) s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 6) + '" y2="' + (y - 3) + '" stroke="currentColor" stroke-opacity=".5"/>';
    }
    const L = (x, y, t, a, c) => '<text x="' + x + '" y="' + y + '" font-size="12" ' + (c ? 'class="' + c + '" ' : 'fill="currentColor" ') + (a ? 'text-anchor="' + a + '"' : '') + '>' + t + '</text>';
    s += L(150, 196, 'Glicerol + ácidos grasos', 'middle') + L(150, 212, 'enlace ÉSTER · bicapa', 'middle', 'fmut');
    s += L(o + 110, 196, 'Glicerol + isoprenoides (ramificados)', 'middle') + L(o + 110, 212, 'enlace ÉTER · monocapa o bicapa', 'middle', 'fmut');
    return s;
  })();

  T.push({
    id: 'membrana', group: 't3', title: 'Tema 3 (III) · La membrana plasmática', short: '3.III · Membrana',
    sheet: R`
# Composición
- Fosfolípidos + proteínas · **sin esteroles** (excepto micoplasmas, que toman colesterol)
- **Hopanoides**: estabilizan como el colesterol; biomarcadores en el petróleo
| | Bacterias | Arqueas |
|---|---|---|
| Enlace | **éster** | **éter** |
| Cadenas | ácidos grasos | isoprenoides |
| Estructura | bicapa | monocapa o bicapa |
- Saturados → menos fluidez · insaturados → más · se ajustan con la temperatura
? «Las arqueas son étERnas»
# Estructura y funciones
- Mosaico fluido (Singer y Nicolson)
- Barrera selectiva, transporte, **energía** (cadena respiratoria y ATP), gradientes para el flagelo, síntesis de la envoltura
- Proteínas integrales (atraviesan) y periféricas
# Transporte
| Tipo | Energía | Ejemplo |
|---|---|---|
| Difusión simple | ninguna | O₂, CO₂ |
| Difusión facilitada | ninguna | permeasas, acuaporinas (saturable) |
| Activo primario | ATP | transportadores **ABC** |
| Activo secundario | gradiente de H⁺ o Na⁺ | simporte H⁺/lactosa (LacY) |
| Translocación de grupo | **PEP** | **PTS**: el azúcar entra fosforilado |
- Uniporte (1) · simporte (2, mismo sentido) · antiporte (2, opuestos)
- **ABC**: captadora + transmembrana + dominio que une ATP · captadora libre en el periplasma (Gram −) o anclada a la membrana (Gram +)
- Valinomicina: ionóforo que destruye el potencial de membrana
? Energía del transporte activo: ATP (ABC), gradiente (secundario), PEP (PTS)
# Secreción y hierro
- Endocitosis y exocitosis: propias de eucariotas, no de bacterias
- Translocación (cruzar una membrana) · exportación (al periplasma) · **secreción** (proteínas al exterior, sistemas I–VI) · excreción (no proteico)
- **Sideróforos** (enterobactina): atrapan Fe³⁺ → receptor de la membrana externa → periplasma → ABC
`,
    src: 'Diapositivas de la Lección 3 (III): membrana plasmática en procariotas',
    intro: R`Composición (fosfolípidos, proteínas, <strong>hopanoides</strong>), diferencias entre los lípidos de bacterias y arqueas, el modelo del mosaico fluido, funciones, <strong>mecanismos de transporte</strong> (pasivo, activo primario y secundario, ABC, translocación de grupo), secreción y captación de hierro con <strong>sideróforos</strong>.`,
    theory: [
      { t: 'Composición', h: R`
<ul>
<li>Sobre todo <strong>fosfolípidos y proteínas</strong>.</li>
<li>Generalmente <strong>sin esteroles</strong>. Excepción importante: los <strong>micoplasmas</strong>, que incorporan colesterol del hospedador.</li>
<li>Algunas bacterias tienen <strong>hopanoides</strong>: estabilizan la membrana y reducen su fluidez (hacen el papel del colesterol).</li>
</ul>
<div class="eco"><p>Los hopanoides resisten muy bien el paso del tiempo: se usan como <strong>biomarcadores</strong> en geología y estudios ambientales y abundan en el <strong>petróleo</strong>.</p></div>
<h3>Lípidos de las bacterias</h3>
<ul>
<li>Fosfolípidos con enlaces <strong>éster</strong>; la composición de ácidos grasos depende de la especie y del ambiente.</li>
<li>Ácidos grasos <strong>saturados</strong> (sin dobles enlaces: palmítico, mirístico, ramificados) → <strong>menos fluidez</strong>.</li>
<li><strong>Insaturados</strong> (con dobles enlaces C=C: palmitoleico, oleico) → <strong>más fluidez</strong>.</li>
<li>Los poliinsaturados son raros, salvo en bacterias marinas y de ambientes fríos.</li>
<li>La bacteria <strong>ajusta la proporción según la temperatura</strong>: la composición no es fija, se adapta para mantener una fluidez adecuada.</li>
</ul>
<h3>Lípidos de las arqueas</h3>
<p>Glicerol + <strong>unidades de isopreno</strong> unidos por enlace <strong>éter</strong>; forman <strong>monocapas</strong> (o bicapas) muy estables.</p>
<figure class="fig"><svg class="wide" viewBox="0 0 600 222" role="img" aria-label="Comparación de membranas: en bacterias, bicapa de glicerol con dos colas rectas de ácidos grasos unidas por enlace éster; en arqueas, monocapa en la que cada molécula atraviesa toda la membrana con cadenas isoprenoides ramificadas unidas por enlace éter">${LIPFIG}</svg></figure>
<div class="mnemo"><p>«Las <strong>arqu</strong>eas son <strong>éter</strong>nas»: el enlace éter es más resistente que el éster, ideal para el calor y el ácido. Y «<strong>Iso</strong>preno = <strong>Iso</strong>la a las arqueas».</p></div>` },
      { t: 'Estructura y funciones', h: R`
<ul>
<li>Modelo del <strong>mosaico fluido</strong> de Singer y Nicolson: bicapa de fosfolípidos con proteínas insertadas.</li>
<li><strong>Dinámica:</strong> lípidos y proteínas se desplazan lateralmente.</li>
<li>Separa el citoplasma del exterior y participa en el transporte, el metabolismo y la obtención de energía.</li>
<li>Se estudia con <strong>microscopía electrónica de transmisión</strong>, difracción de rayos X y espectroscopía de RMN.</li>
</ul>
<h3>Funciones</h3>
<ol>
<li><strong>Barrera selectiva</strong>: regula entradas y salidas.</li>
<li>Transporte de nutrientes y desechos.</li>
<li><strong>Producción de energía</strong>: cadena respiratoria y síntesis de ATP (en procariotas, la membrana hace el papel de la mitocondria).</li>
<li>Generación de gradientes que mueven el <strong>flagelo</strong>.</li>
<li>Síntesis y exportación de componentes de la envoltura (p. ej., precursores del peptidoglicano).</li>
</ol>
<h3>Proteínas de membrana</h3>
<p>Muy abundantes (más de 200 distintas en una célula): transporte, energía, recepción de señales y actividad enzimática.</p>
<ul>
<li><strong>Integrales:</strong> insertadas en la bicapa, muchas la atraviesan; difíciles de extraer.</li>
<li><strong>Periféricas:</strong> unidas a la superficie.</li>
</ul>
<p>La membrana sirve de <strong>soporte</strong>: ancla las proteínas y las mantiene donde deben actuar.</p>` },
      { t: 'Transporte pasivo', h: R`
<p><strong>Sin gasto de energía</strong>, a favor del gradiente de concentración. Pasan gases pequeños (O₂, CO₂), moléculas pequeñas no polares y el agua (que también usa acuaporinas).</p>
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Cómo</th><th>Rasgos</th></tr></thead><tbody>
<tr><td>Difusión simple</td><td>Directamente a través de la bicapa</td><td>Sin canales ni transportadores</td></tr>
<tr><td>Difusión facilitada</td><td>Por canales o transportadores (permeasas); el agua por <strong>acuaporinas</strong></td><td>Especificidad de sustrato y <strong>cinética de saturación</strong> (Michaelis-Menten)</td></tr>
</tbody></table></div>` },
      { t: 'Transporte activo', h: R`
<p>Mueve sustancias <strong>contra gradiente</strong>; necesita <strong>permeasas</strong> (específicas e inducibles) y energía: <strong>ATP</strong>, gradiente de <strong>H⁺</strong> o gradiente de <strong>Na⁺</strong>.</p>
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Energía</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><strong>Primario</strong></td><td>ATP directamente</td><td>Transportadores <strong>ABC</strong></td></tr>
<tr><td><strong>Secundario</strong></td><td>Gradiente de H⁺ o Na⁺ (simporte o antiporte)</td><td>Simporte H⁺/lactosa (permeasa <strong>LacY</strong> de <em>E. coli</em>); simporte con Na⁺ (melibiosa)</td></tr>
<tr><td><strong>Translocación de grupo</strong></td><td>Fosfoenolpiruvato (PEP)</td><td>Sistema <strong>PTS</strong>: el azúcar entra y se fosforila a la vez</td></tr>
</tbody></table></div>
<div class="tw"><table class="t"><thead><tr><th>Según la dirección</th><th>Qué mueve</th></tr></thead><tbody>
<tr><td>Uniporte</td><td>Una sustancia en un sentido</td></tr>
<tr><td>Simporte</td><td>Dos sustancias en el <strong>mismo</strong> sentido</td></tr>
<tr><td>Antiporte</td><td>Dos sustancias en sentidos <strong>opuestos</strong></td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>Sim</strong>porte = <strong>sim</strong>ultáneo y en la misma dirección (como «simpático», van juntos). <strong>Anti</strong>porte = cada uno en contra del otro.</p></div>
<h3>Simporte con Na⁺</h3>
<p>El sustrato entra junto con Na⁺ por una permeasa; el Na⁺ acumulado sale después por un antiportador con gasto de energía.</p>
<div class="note"><p><strong>Valinomicina</strong> (en la diapositiva, «valiomicina»): antibiótico <strong>ionóforo</strong> que destruye el potencial electroquímico de la membrana y deja sin energía al transporte secundario.</p></div>
<h3>Transportadores ABC (ATP-binding cassette)</h3>
<ul>
<li>También llamados ATPasas de tráfico: captan sustratos específicos y los meten <strong>hidrolizando ATP</strong>.</li>
<li>Tres piezas: <strong>proteína captadora</strong> (de unión al sustrato), <strong>proteína transmembrana</strong> y <strong>dominio citoplasmático que une ATP</strong>.</li>
<li>Transportan nutrientes, iones, aminoácidos, azúcares, vitaminas y metales.</li>
</ul>
<div class="key"><p>En las <strong>Gram −</strong>, la proteína captadora está <strong>libre en el periplasma</strong>. En las <strong>Gram +</strong> no hay periplasma: está <strong>anclada a la cara externa de la membrana</strong>.</p></div>
<h3>Translocación de grupo (PTS)</h3>
<p>La sustancia <strong>se modifica químicamente</strong> mientras entra: así se mantiene el gradiente (lo que entra ya no es la misma molécula) y queda lista para el metabolismo. En el <strong>sistema de fosfotransferasa de azúcares (PTS)</strong>, el fosfato lo aporta el <strong>PEP</strong>.</p>
<div class="mnemo"><p>Las tres fuentes de energía del transporte activo: <strong>ATP</strong> (ABC), <strong>gradiente</strong> (secundario) y <strong>PEP</strong> (PTS).</p></div>` },
      { t: 'Transporte en masa, secreción y sideróforos', h: R`
<h3>Transporte en masa</h3>
<p>Propio de eucariotas (protozoos, hongos), <strong>no típico de bacterias</strong>: <strong>endocitosis</strong> (fagocitosis de partículas grandes; pinocitosis de líquidos) y <strong>exocitosis</strong>.</p>
<h3>Secreción</h3>
<div class="tw"><table class="t"><thead><tr><th>Término</th><th>Qué es</th></tr></thead><tbody>
<tr><td>Translocación</td><td>Paso de una proteína a través de una membrana</td></tr>
<tr><td>Exportación</td><td>Del citoplasma al periplasma o a la superficie</td></tr>
<tr><td>Secreción</td><td>Liberación de <strong>proteínas</strong> al exterior o a otra célula (sistemas de secreción tipo I a VI)</td></tr>
<tr><td>Excreción</td><td>Salida de productos metabólicos <strong>no proteicos</strong></td></tr>
</tbody></table></div>
<p><strong>Qué se secreta:</strong> enzimas extracelulares, toxinas y factores de virulencia, proteínas de superficie y componentes de pelos y flagelos. <strong>Para qué:</strong> degradar nutrientes, interaccionar con otras células, adherirse, competir y defenderse, y causar enfermedad.</p>
<h3>Captación de hierro con sideróforos</h3>
<p>El Fe³⁺ es muy poco soluble, así que está poco disponible. Las bacterias liberan <strong>sideróforos</strong>, que lo atrapan con gran afinidad. Ejemplo, la <strong>enterobactina</strong>:</p>
<ol class="steps-list">
<li>Se une al Fe³⁺ en el exterior.</li>
<li>El complejo se une a un receptor de la membrana externa.</li>
<li>Pasa al periplasma.</li>
<li>Entra al citoplasma por una proteína de unión periplásmica acoplada a un <strong>transportador ABC</strong>.</li>
</ol>
<div class="eco"><p>La competencia por el hierro es clave en suelos y aguas: quien tiene mejores sideróforos gana. Algunos sideróforos también se unen a metales tóxicos y se estudian para biorremediación.</p></div>` },
    ],
    map: { t: 'Membrana plasmática', c: [
      { t: 'Composición', c: [{ t: 'Fosfolípidos + proteínas' }, { t: 'Sin esteroles (salvo micoplasmas)' }, { t: 'Hopanoides: menos fluidez; biomarcadores' }] },
      { t: 'Lípidos', c: [{ t: 'Bacterias: éster, ácidos grasos, bicapa', n: 'Saturados = menos fluidez; insaturados = más.' }, { t: 'Arqueas: éter, isoprenoides, monocapa' }] },
      { t: 'Funciones', c: [{ t: 'Barrera selectiva' }, { t: 'Transporte' }, { t: 'Energía: cadena respiratoria y ATP' }, { t: 'Gradientes para el flagelo' }, { t: 'Síntesis de la envoltura' }] },
      { t: 'Transporte', c: [
        { t: 'Pasivo', c: [{ t: 'Difusión simple' }, { t: 'Difusión facilitada: saturable' }] },
        { t: 'Activo', c: [{ t: 'Primario: ATP (ABC)' }, { t: 'Secundario: H⁺ o Na⁺ (LacY)' }, { t: 'Translocación de grupo: PEP (PTS)' }] },
        { t: 'Uniporte, simporte, antiporte' }] },
      { t: 'Secreción', c: [{ t: 'Translocación, exportación, secreción, excreción' }] },
      { t: 'Hierro', n: 'Sideróforos (enterobactina) + receptor + ABC.' },
    ] },
    cards: [
      { f: 'Composición de la membrana bacteriana', b: 'Fosfolípidos y proteínas; generalmente sin esteroles; algunas con hopanoides.' },
      { f: 'Excepción: bacterias con esteroles en la membrana', b: 'Los micoplasmas, que incorporan colesterol del hospedador.' },
      { f: 'Hopanoides', b: 'Lípidos que estabilizan la membrana y reducen su fluidez (análogos del colesterol); biomarcadores en geología y abundantes en el petróleo.' },
      { f: 'Ácidos grasos y fluidez', b: 'Saturados (palmítico, mirístico) → menos fluidez. Insaturados (palmitoleico, oleico) → más fluidez. Se ajustan según la temperatura.' },
      { f: 'Lípidos de bacterias frente a arqueas', b: 'Bacterias: glicerol + ácidos grasos, enlace éster, bicapa. Arqueas: glicerol + isoprenoides, enlace éter, monocapa o bicapa muy estables.' },
      { f: 'Modelo de membrana', b: 'Mosaico fluido de Singer y Nicolson: bicapa con proteínas que se desplazan lateralmente.' },
      { f: 'Funciones de la membrana plasmática bacteriana', b: 'Barrera selectiva, transporte, producción de energía (cadena respiratoria y ATP), gradientes para el flagelo y síntesis y exportación de la envoltura.' },
      { f: 'Proteínas integrales frente a periféricas', b: 'Integrales: insertadas en la bicapa, muchas la atraviesan, difíciles de extraer. Periféricas: unidas a la superficie.' },
      { f: 'Difusión simple frente a facilitada', b: 'Ambas sin energía y a favor de gradiente. La facilitada usa canales o permeasas y es específica y saturable (Michaelis-Menten).' },
      { f: 'Fuentes de energía del transporte activo', b: 'ATP, gradiente de H⁺ y gradiente de Na⁺ (y PEP en la translocación de grupo).' },
      { f: 'Transporte activo primario y secundario', b: 'Primario: usa ATP directamente (ABC). Secundario: aprovecha un gradiente de H⁺ o Na⁺ (simporte o antiporte).' },
      { f: 'Ejemplo de simporte H⁺', b: 'H⁺/lactosa en E. coli, por la permeasa LacY.' },
      { f: 'Partes de un transportador ABC', b: 'Proteína captadora (de unión al sustrato), proteína transmembrana y dominio citoplasmático que une ATP.' },
      { f: '¿Dónde está la proteína captadora del ABC en Gram − y en Gram +?', b: 'Gram −: libre en el periplasma. Gram +: anclada a la cara externa de la membrana.' },
      { f: 'Translocación de grupo', b: 'La sustancia se modifica químicamente al entrar. Ejemplo: PTS, el azúcar entra fosforilado; el fosfato viene del PEP.' },
      { f: 'Uniporte, simporte y antiporte', b: 'Uniporte: una sustancia. Simporte: dos en el mismo sentido. Antiporte: dos en sentidos opuestos.' },
      { f: 'Valinomicina', b: 'Antibiótico ionóforo que destruye el potencial electroquímico de la membrana.' },
      { f: 'Secreción frente a excreción', b: 'Secreción: proteínas al exterior o a otra célula. Excreción: productos metabólicos no proteicos.' },
      { f: '¿Es la endocitosis típica de bacterias?', b: 'No: el transporte en masa (endo y exocitosis) es propio de eucariotas como protozoos y hongos.' },
      { f: 'Sideróforos', b: 'Moléculas que la bacteria libera para atrapar el Fe³⁺ (poco soluble); el complejo entra por un receptor de la membrana externa y un ABC. Ejemplo: enterobactina.' },
    ],
    quiz: [
      { q: '¿Qué bacterias tienen esteroles en la membrana?', o: ['Las micobacterias', 'Los micoplasmas', 'Las cianobacterias', 'Ninguna'], a: 1 },
      { q: 'Los hopanoides…', o: ['aumentan la fluidez', 'estabilizan la membrana y reducen su fluidez', 'solo están en arqueas', 'son proteínas'], a: 1 },
      { q: 'Una bacteria que pasa de 37 °C a 15 °C aumentará en su membrana los ácidos grasos…', o: ['Saturados', 'Insaturados', 'Ramificados con enlace éter', 'Ninguno'], a: 1, w: 'Para mantener la fluidez con el frío, más dobles enlaces.' },
      { q: 'Los lípidos de las arqueas se unen al glicerol por enlace…', o: ['Éster', 'Éter', 'Peptídico', 'Glucosídico'], a: 1 },
      { q: 'La difusión facilitada se caracteriza por…', o: ['Gastar ATP', 'Ser saturable y específica', 'Ir contra gradiente', 'Modificar el sustrato'], a: 1 },
      { q: 'El sistema PTS es un ejemplo de…', o: ['Difusión simple', 'Transporte activo primario', 'Translocación de grupo', 'Antiporte'], a: 2 },
      { q: 'La energía del PTS procede de…', o: ['ATP', 'PEP', 'Gradiente de Na⁺', 'Luz'], a: 1 },
      { q: 'La permeasa LacY de E. coli realiza un…', o: ['Simporte H⁺/lactosa', 'Antiporte Na⁺/H⁺', 'Transporte ABC', 'Uniporte'], a: 0 },
      { q: 'En una Gram +, la proteína de unión del transportador ABC está…', o: ['Libre en el periplasma', 'Anclada a la cara externa de la membrana', 'En el citoplasma', 'En la membrana externa'], a: 1 },
      { q: 'Dos sustancias que atraviesan la membrana en sentidos opuestos usan un…', o: ['Uniporte', 'Simporte', 'Antiporte', 'Canal'], a: 2 },
      { q: 'Los sideróforos sirven para captar…', o: ['Fe³⁺', 'Glucosa', 'O₂', 'ADN'], a: 0 },
      { q: 'La salida de productos metabólicos no proteicos se llama…', o: ['Secreción', 'Exportación', 'Excreción', 'Translocación'], a: 2 },
    ],
    order: [
      { t: 'Captación de hierro con enterobactina', i: ['El sideróforo se une al Fe³⁺', 'Se une al receptor de la membrana externa', 'Pasa al periplasma', 'Entra al citoplasma por un sistema ABC'] },
    ],
    match: [
      { t: 'Transporte y energía', p: [['ABC', 'ATP'], ['LacY', 'Gradiente de H⁺'], ['PTS', 'PEP'], ['Difusión facilitada', 'Ninguna (a favor de gradiente)']] },
      { t: 'Término y definición', p: [['Translocación', 'Cruzar una membrana'], ['Exportación', 'Del citoplasma al periplasma'], ['Secreción', 'Proteínas al exterior'], ['Excreción', 'Productos no proteicos']] },
    ],
    prac: ['transporte', 'vf3'],
    links: [
      { t: 'Sáenz et al. (2015) · Hopanoides como análogos del colesterol (PNAS)', u: 'https://doi.org/10.1073/pnas.1515607112', d: 'El artículo citado en la diapositiva de los hopanoides (en inglés).' },
      { t: 'Vídeo: transportadores ABC', u: 'https://youtu.be/T7J8lhMd_gU', d: 'Enlazado en la diapositiva del transporte dirigido por ATP.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 3 (IV) · CITOPLASMA, ORGÁNULOS E INCLUSIONES                     */
  /* ===================================================================== */
  T.push({
    id: 'citoplasma', group: 't3', title: 'Tema 3 (IV) · Citoplasma, orgánulos e inclusiones', short: '3.IV · Citoplasma',
    sheet: R`
# Citoplasma
- Agua, iones, **nucleoide**, plásmidos, ribosomas, inclusiones · **sin orgánulos membranosos**
| Proteína | Función | En eucariotas |
|---|---|---|
| FtsZ | anillo Z de división | tubulina |
| MreB | forma de bastón | actina |
| Crescentina | curvatura (*Caulobacter*) | filamentos intermedios |
# Ribosomas y ARNr 16S
- **70S** = 30S (ARNr **16S**, lee el ARNm) + 50S (23S y 5S, enlace peptídico)
- Transcripción y traducción **simultáneas** · primer aminoácido: fMet
- **Woese**: el 16S define los dominios (Archaea) · regiones conservadas e hipervariables
- Usos: identificar, filogenia y **comunidades ambientales sin cultivar**
# Inclusiones de reserva
| Inclusión | Guarda | Detalle |
|---|---|---|
| Glucógeno | C | con poco N; no provoca ósmosis; yodo |
| PHB y PHA | C | negro Sudán; **bioplásticos** |
| Cianoficina | **N** | Arg + Asp; acinetos |
| Polifosfato | **P** | gránulos metacromáticos |
| Glóbulos de azufre | **S** | SH₂ → S⁰ → sulfato |
- *Anabaena*: **heterocistos** fijan N₂ · **acinetos** llenos de cianoficina
# Estructuras especializadas
- **Carboxisomas**: RuBisCO, concentran CO₂ (autótrofas)
- **Vacuolas de gas** (GvpA, GvpC): flotar
- **Magnetosomas**: magnetita Fe₃O₄, magnetotaxia; **con membrana**
- **Clorosomas** (bacterias verdes) y **ficobilisomas** (cianobacterias): captar luz
? Carboxisoma = CO₂ · gas = flotar · magnetosoma = brújula · cloro/fico = luz
`,
    src: 'Diapositivas de la Lección 3 (IV): citoplasma, orgánulos e inclusiones',
    intro: R`Qué hay en el citoplasma bacteriano, el <strong>citoesqueleto</strong> procariota (FtsZ, MreB, crescentina), los ribosomas 70S y el <strong>ARNr 16S</strong>, las <strong>inclusiones de reserva</strong> (glucógeno, PHB, cianoficina, polifosfato, azufre) y las estructuras especializadas: carboxisomas, vacuolas de gas, magnetosomas, clorosomas y ficobilisomas.`,
    theory: [
      { t: 'El citoplasma bacteriano', h: R`
<p>Contenido celular dentro de la membrana plasmática: sobre todo agua, iones y moléculas disueltas. Contiene:</p>
<ul>
<li><strong>Nucleoide</strong> (en microscopía electrónica, una región menos densa).</li>
<li><strong>Plásmidos.</strong></li>
<li><strong>Ribosomas</strong> (dan al citoplasma su aspecto granular).</li>
<li><strong>Inclusiones</strong> de reserva.</li>
<li>Proteínas del <strong>citoesqueleto</strong> bacteriano.</li>
</ul>
<div class="ojo"><p>No hay mitocondrias, ni cloroplastos, ni orgánulos membranosos.</p></div>
<h3>Citoesqueleto bacteriano</h3>
<div class="tw"><table class="t"><thead><tr><th>Proteína</th><th>Función</th><th>Equivale en eucariotas a</th></tr></thead><tbody>
<tr><td><strong>FtsZ</strong></td><td>División celular: forma el <strong>anillo Z</strong></td><td>Tubulina</td></tr>
<tr><td><strong>MreB</strong></td><td>Mantiene la forma <strong>alargada</strong> (bacilar)</td><td>Actina</td></tr>
<tr><td><strong>Crescentina</strong> (CreS)</td><td>Da la <strong>curvatura</strong> (<em>Caulobacter</em>)</td><td>Filamentos intermedios</td></tr>
</tbody></table></div>
<div class="note"><p>La columna de equivalencias es de ampliación (no está en las diapositivas), pero ayuda a recordarlas.</p></div>
<div class="mnemo"><p><strong>Z</strong> de «<strong>Z</strong>anja» que parte la célula en dos; <strong>MreB</strong> mantiene la forma de <strong>B</strong>astón; <strong>Crescent</strong>ina = <strong>crescent</strong>, media luna (curva).</p></div>` },
      { t: 'Ribosomas y ARNr 16S', h: R`
<ul>
<li>Ribosoma bacteriano <strong>70S</strong> = <strong>30S</strong> (ARNr <strong>16S</strong>; lee el ARNm) + <strong>50S</strong> (ARNr <strong>23S y 5S</strong>; cataliza el enlace peptídico).</li>
<li><strong>Transcripción y traducción simultáneas</strong> (no hay núcleo que las separe).</li>
<li>El primer aminoácido suele ser la <strong>N-formilmetionina</strong> (fMet).</li>
</ul>
<div class="mnemo"><p>Los ribosomas no suman: 30S + 50S = <strong>70S</strong> (las unidades S dependen de la forma, no solo de la masa).</p></div>
<h3>ARNr 16S</h3>
<ul>
<li><strong>Carl Woese</strong> lo usó para establecer relaciones evolutivas; fue clave para reconocer el dominio <strong>Archaea</strong>.</li>
<li>Está en la subunidad 30S y en prácticamente todas las bacterias.</li>
<li>Tiene regiones <strong>conservadas</strong> (permiten comparar microorganismos muy distintos) y <strong>variables o hipervariables</strong> (permiten diferenciar grupos).</li>
<li>Usos: <strong>identificación</strong> de bacterias, estudios <strong>filogenéticos</strong> y análisis de <strong>comunidades microbianas ambientales</strong>.</li>
<li>El número de copias del gen 16S varía entre especies.</li>
</ul>
<div class="eco"><p>Secuenciando el ARNr 16S de una muestra de suelo o agua se sabe qué bacterias hay sin cultivarlas: así se descubrió que solo conocemos una mínima parte de los microorganismos (recuerda el 0,1 % del Tema 2).</p></div>` },
      { t: 'Inclusiones de reserva', h: R`
<p>Estructuras <strong>no membranosas</strong> o acumulaciones internas para almacenar nutrientes, hacer funciones metabólicas o adaptarse al ambiente.</p>
<div class="tw"><table class="t"><thead><tr><th>Inclusión</th><th>Reserva de</th><th>Detalles</th></tr></thead><tbody>
<tr><td>Polisacáridos (glucógeno)</td><td>Carbono</td><td>Se forman con <strong>limitación de nitrógeno</strong>: se frena la síntesis de proteínas y ácidos nucleicos y el carbono se almacena. Al ser polímeros, <strong>no provocan ósmosis</strong>. Se ven con yodo</td></tr>
<tr><td><strong>Poli-β-hidroxibutirato</strong> (PHB) y otros PHA</td><td>Carbono</td><td>Gránulos con envuelta proteica; energía para empezar a esporular (<em>Bacillus</em>, <em>Azotobacter</em>); se tiñen con <strong>negro Sudán</strong>. Los PHA son <strong>termoplásticos biodegradables</strong></td></tr>
<tr><td>Hidrocarburos</td><td>Carbono</td><td></td></tr>
<tr><td><strong>Cianoficina</strong></td><td><strong>Nitrógeno</strong></td><td>Arginina + ácido aspártico; en cianobacterias (en los <strong>acinetos</strong>)</td></tr>
<tr><td><strong>Polifosfato</strong> (gránulos metacromáticos)</td><td><strong>Fósforo</strong></td><td>Núcleo de lípidos y proteínas</td></tr>
<tr><td><strong>Glóbulos de azufre</strong></td><td>Azufre (intermediario)</td><td>Bacterias que oxidan SH₂ (púrpuras del azufre): SH₂ → S⁰ (se acumula) → sulfato</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Cada inclusión guarda un elemento: <strong>C</strong> en glucógeno, PHB e hidrocarburos; <strong>N</strong> en cianoficina (ciaNoficina); <strong>P</strong> en polifosfato; <strong>S</strong> en los glóbulos de azufre.</p></div>
<div class="ej"><p>En el filamento de <em>Anabaena</em> (cianobacteria del orden Nostocales) se distinguen <strong>heterocistos</strong> (células vacías que fijan N₂ atmosférico) y <strong>acinetos</strong> (células grandes cargadas de cianoficina).</p></div>
<div class="eco"><p><strong>Bioplásticos:</strong> los PHA que acumulan algunas bacterias son plásticos biodegradables, una alternativa a los derivados del petróleo.</p></div>` },
      { t: 'Estructuras especializadas', h: R`
<div class="tw"><table class="t"><thead><tr><th>Estructura</th><th>Qué es</th><th>Para qué</th><th>Dónde</th></tr></thead><tbody>
<tr><td><strong>Carboxisomas</strong></td><td>Cuerpos de aspecto granular llenos de <strong>RuBisCO</strong></td><td>Concentran CO₂ alrededor de la RuBisCO</td><td>Autótrofas (fotoautótrofas y quimioautótrofas), p. ej. <em>Halothiobacillus</em></td></tr>
<tr><td><strong>Vacuolas de gas</strong></td><td>Envuelta proteica (GvpA y GvpC) impermeable al agua pero <strong>permeable a los gases</strong></td><td><strong>Flotabilidad</strong></td><td>Fotótrofas acuáticas y arqueas</td></tr>
<tr><td><strong>Magnetosomas</strong></td><td>Cristales de <strong>magnetita (Fe₃O₄)</strong> rodeados de una membrana derivada de la citoplasmática</td><td>Orientarse en el <strong>campo magnético</strong> (magnetotaxia)</td><td>Bacterias magnetotácticas</td></tr>
<tr><td><strong>Clorosomas</strong></td><td>Antenas fotosintéticas con pigmentos, bajo la membrana pero <strong>no ancladas</strong> a ella</td><td>Captar luz</td><td>Bacterias verdes (<em>Pelodictyon</em>)</td></tr>
<tr><td><strong>Ficobilisomas</strong></td><td>Complejos de <strong>ficobiliproteínas</strong> asociados a los tilacoides</td><td>Captar luz</td><td>Cianobacterias</td></tr>
<tr><td>Inclusiones minerales</td><td>Sales, calcio…</td><td></td><td></td></tr>
</tbody></table></div>
<div class="ojo"><p>Los <strong>magnetosomas</strong> son la excepción: <strong>sí</strong> tienen membrana (derivada de la citoplasmática). Las demás inclusiones no son membranosas.</p></div>
<div class="mnemo"><p>Une cada estructura con su función por la primera palabra: <strong>Carbox</strong>isoma = CO₂; <strong>gas</strong> = flotar; <strong>magnet</strong>osoma = brújula; <strong>cloro</strong>soma y <strong>fico</strong>bilisoma = luz.</p></div>` },
    ],
    map: { t: 'Citoplasma bacteriano', c: [
      { t: 'Contenido', c: [{ t: 'Nucleoide' }, { t: 'Plásmidos' }, { t: 'Ribosomas 70S' }, { t: 'Sin orgánulos membranosos' }] },
      { t: 'Citoesqueleto', c: [{ t: 'FtsZ: anillo Z' }, { t: 'MreB: forma de bacilo' }, { t: 'Crescentina: curvatura' }] },
      { t: 'Ribosomas', c: [{ t: '30S: ARNr 16S' }, { t: '50S: ARNr 23S y 5S' }, { t: 'fMet; transcripción + traducción a la vez' }] },
      { t: 'ARNr 16S (Woese)', c: [{ t: 'Identificación' }, { t: 'Filogenia' }, { t: 'Comunidades ambientales' }] },
      { t: 'Reservas', c: [{ t: 'C: glucógeno, PHB, hidrocarburos' }, { t: 'N: cianoficina' }, { t: 'P: polifosfato' }, { t: 'S: glóbulos de azufre' }] },
      { t: 'Especializadas', c: [{ t: 'Carboxisomas: RuBisCO' }, { t: 'Vacuolas de gas: flotar' }, { t: 'Magnetosomas: magnetita, con membrana' }, { t: 'Clorosomas y ficobilisomas: luz' }] },
    ] },
    cards: [
      { f: '¿Qué contiene el citoplasma bacteriano?', b: 'Agua, iones y moléculas disueltas; nucleoide, plásmidos, ribosomas, inclusiones de reserva y proteínas del citoesqueleto. Sin orgánulos membranosos.' },
      { f: 'FtsZ, MreB y crescentina', b: 'FtsZ: anillo Z de división. MreB: forma alargada. Crescentina: curvatura (Caulobacter).' },
      { f: 'Subunidades del ribosoma bacteriano', b: '70S = 30S (ARNr 16S, lee el ARNm) + 50S (ARNr 23S y 5S, forma el enlace peptídico).' },
      { f: 'Primer aminoácido de las proteínas bacterianas', b: 'N-formilmetionina (fMet).' },
      { f: '¿Por qué en bacterias la transcripción y la traducción pueden ser simultáneas?', b: 'Porque no hay membrana nuclear que separe el ADN de los ribosomas.' },
      { f: 'Aportación de Carl Woese', b: 'Usó el ARNr (16S) para establecer relaciones evolutivas y reconocer el dominio Archaea.' },
      { f: 'Regiones del ARNr 16S y su utilidad', b: 'Conservadas: comparar microorganismos distintos. Variables o hipervariables: diferenciar grupos.' },
      { f: 'Usos del ARNr 16S', b: 'Identificación de bacterias, estudios filogenéticos y análisis de comunidades microbianas ambientales.' },
      { f: '¿Cuándo forman las bacterias inclusiones de polisacáridos?', b: 'Con limitación de nitrógeno: dejan de fabricar proteínas y ácidos nucleicos y almacenan el carbono.' },
      { f: 'PHB', b: 'Poli-β-hidroxibutirato: gránulos de reserva de carbono con envuelta proteica; se tiñen con negro Sudán; energía para esporular (Bacillus, Azotobacter).' },
      { f: 'PHA', b: 'Polihidroxialcanoatos: reservas de carbono que son termoplásticos biodegradables (bioplásticos).' },
      { f: 'Cianoficina', b: 'Reserva de nitrógeno de cianobacterias: arginina + ácido aspártico. Llena los acinetos.' },
      { f: 'Gránulos de polifosfato', b: 'Reserva de fósforo (gránulos metacromáticos), con un núcleo de lípidos y proteínas.' },
      { f: 'Glóbulos de azufre', b: 'En bacterias púrpuras del azufre: el SH₂ se oxida a S⁰, que se acumula, y después a sulfato.' },
      { f: 'Heterocisto frente a acineto', b: 'Heterocisto: célula vacuolizada que fija N₂. Acineto: célula grande cargada de cianoficina (Anabaena, Nostocales).' },
      { f: 'Carboxisomas', b: 'Cuerpos con RuBisCO que concentran el CO₂; en bacterias autótrofas.' },
      { f: 'Vacuolas de gas', b: 'Envuelta proteica (GvpA, GvpC) impermeable al agua y permeable a los gases: flotabilidad en fotótrofas acuáticas y arqueas.' },
      { f: 'Magnetosomas', b: 'Cristales de magnetita (Fe₃O₄) rodeados de membrana: orientación en el campo magnético terrestre.' },
      { f: 'Clorosomas', b: 'Antenas fotosintéticas con pigmentos bajo la membrana, sin anclarse a ella; bacterias verdes.' },
      { f: 'Ficobilisomas', b: 'Complejos de ficobiliproteínas que captan luz, asociados a los tilacoides de las cianobacterias.' },
      { f: '¿Qué inclusión bacteriana tiene membrana?', b: 'El magnetosoma (membrana derivada de la citoplasmática).' },
    ],
    quiz: [
      { q: '¿Qué proteína mantiene la forma alargada de los bacilos?', o: ['FtsZ', 'MreB', 'Crescentina', 'Flagelina'], a: 1 },
      { q: 'El ARNr 16S está en la subunidad…', o: ['50S', '30S', '40S', '60S'], a: 1 },
      { q: 'La subunidad 50S contiene los ARNr…', o: ['16S', '23S y 5S', '18S', '28S y 5,8S'], a: 1 },
      { q: 'El reconocimiento del dominio Archaea se debe a…', o: ['Koch', 'Woese', 'Winogradsky', 'Gram'], a: 1 },
      { q: 'La reserva de nitrógeno de las cianobacterias es…', o: ['Glucógeno', 'PHB', 'Cianoficina', 'Polifosfato'], a: 2 },
      { q: 'Los gránulos metacromáticos almacenan…', o: ['Carbono', 'Nitrógeno', 'Fósforo', 'Azufre'], a: 2 },
      { q: 'Los gránulos de PHB se tiñen con…', o: ['Negro Sudán', 'Safranina', 'Ziehl-Neelsen', 'Yodo'], a: 0 },
      { q: 'Los termoplásticos biodegradables bacterianos son los…', o: ['PHA', 'LPS', 'Ácidos teicoicos', 'Hopanoides'], a: 0 },
      { q: 'Las vacuolas de gas son…', o: ['permeables al agua e impermeables a gases', 'impermeables al agua y permeables a gases', 'de lípidos', 'reservas de carbono'], a: 1 },
      { q: '¿Qué contienen los magnetosomas?', o: ['Magnetita (Fe₃O₄)', 'RuBisCO', 'Azufre', 'Ficobiliproteínas'], a: 0 },
      { q: 'Los carboxisomas concentran CO₂ alrededor de…', o: ['la ATP sintasa', 'la RuBisCO', 'el flagelo', 'el nucleoide'], a: 1 },
      { q: '¿Qué estructura capta luz en las cianobacterias?', o: ['Clorosomas', 'Ficobilisomas', 'Magnetosomas', 'Carboxisomas'], a: 1 },
    ],
    order: [
      { t: 'Oxidación del azufre en las bacterias púrpuras', i: ['SH₂', 'S⁰ acumulado en glóbulos', 'Sulfato'] },
    ],
    match: [
      { t: 'Inclusión y elemento que almacena', p: [['Glucógeno', 'Carbono'], ['PHB', 'Carbono'], ['Cianoficina', 'Nitrógeno'], ['Polifosfato', 'Fósforo'], ['Glóbulos de azufre', 'Azufre']] },
      { t: 'Estructura y función', p: [['Carboxisoma', 'Concentrar CO₂'], ['Vacuola de gas', 'Flotar'], ['Magnetosoma', 'Orientarse en el campo magnético'], ['Clorosoma', 'Captar luz'], ['FtsZ', 'Dividirse']] },
    ],
    prac: ['estructura', 'vf3'],
    links: [
      { t: 'Todar\'s Online Textbook of Bacteriology · Estructura bacteriana', u: 'http://www.textbookofbacteriology.net/structure_9.html', d: 'Enlace de las diapositivas (en inglés).' },
      { t: 'Bioplásticos: el secreto mejor guardado de las bacterias (DiCYT)', u: 'https://www.dicyt.com/noticias/bioplasticos-el-secreto-mejor-guardado-de-las-bacterias', d: 'Noticia enlazada en las diapositivas sobre los PHA.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 5 (I) · METABOLISMO Y OBTENCIÓN DE ENERGÍA                       */
  /* ===================================================================== */
  T.push({
    id: 'metabolismo', group: 't5', title: 'Tema 5 (I) · Metabolismo y obtención de energía', short: '5.I · Metabolismo',
    src: 'Diapositivas del Tema 5 «Metabolismo y obtención de energía en microorganismos» (Prof.ª Silvana T. Tapia)',
    intro: R`Qué necesita una bacteria (carbono, energía, electrones), cómo se <strong>nombra un tipo metabólico</strong> (foto/quimio · lito/organo · auto/hetero), las tres formas de hacer <strong>ATP</strong>, el <strong>potencial redox</strong> y la torre de electrones, y cómo obtienen energía quimiolitótrofos, quimioorganótrofos (fermentación, respiración aerobia y anaerobia) y fotótrofos.`,
    sheet: R`
# Por qué importa
- El metabolismo microbiano **mueve los ciclos de materia**: suelos, depuración de aguas, gases (CO₂, N₂O, CH₄), fertilidad, biorremediación
- **Anabolismo**: construir moléculas complejas · **catabolismo**: romperlas
# Lo que necesita una bacteria
- Fuente de **carbono** (biomasa) · de **energía** (ATP) · de **electrones** (poder reductor NADH/NADPH) · agua, N, P, S
| Pregunta | Prefijo |
|---|---|
| ¿Energía? | **foto-** (luz) · **quimio-** (reacciones químicas) |
| ¿Electrones? | **lito-** (inorgánicos: H₂O, H₂S, H₂, NH₃, Fe²⁺) · **organo-** (orgánicos) |
| ¿Carbono? | **auto-** (CO₂) · **hetero-** (orgánico) |
? Se escribe en ese orden: energía + electrones + carbono + «-trofo» → **quimio-organo-hetero-trofo** (*E. coli*)
# Tres formas de hacer ATP
- **Fosforilación a nivel de sustrato**: directa, en glucólisis y fermentación
- **Fosforilación oxidativa**: cadena de transporte de e⁻ → gradiente de H⁺ → **ATP sintasa** (respiración aerobia y anaerobia)
- **Fotofosforilación**: la luz crea el gradiente de H⁺
# Potencial redox
- Oxidarse = **perder** e⁻ · reducirse = **ganar** e⁻ (siempre acopladas)
- Torre de electrones: arriba E₀′ **negativo** (cede e⁻) · abajo **positivo** (acepta e⁻) · ½O₂/H₂O = **+0,82 V**
- Más diferencia donador-aceptor → **más energía** (glucosa → O₂: 30–32 ATP)
- **Transporte inverso de e⁻**: si el donador (Fe²⁺, S reducido) no reduce NAD⁺, gastan gradiente de H⁺ para fabricar NADH
# Quimioorganótrofos: tres vías
| Vía | Aceptor final | ATP por |
|---|---|---|
| **Fermentación** | Orgánico (del propio sustrato) | Sustrato; poco ATP; sin cadena |
| **Respiración aerobia** | **O₂** | Oxidativa; mucho ATP |
| **Respiración anaerobia** | NO₃⁻, SO₄²⁻, Fe³⁺, fumarato, TMAO | Oxidativa |
- Fermentaciones: láctica · alcohólica (etanol + CO₂) · ácido-mixta · 2,3-butanodiólica · propiónica · butírica · ABE (acetona-butanol-etanol) · **Stickland** (pares de aminoácidos)
| Aceptor | Producto | Proceso |
|---|---|---|
| NO₃⁻ | N₂ | **Desnitrificación** (pierde N) |
| NO₃⁻ | NH₄⁺ | **DNRA** (conserva N) |
| SO₄²⁻ | H₂S | Sulfatorreducción |
| Fe³⁺ | Fe²⁺ | Reducción de hierro |
# Fotótrofos
- Pigmentos: **clorofilas** (oxigénica) · **bacterioclorofilas** (anoxigénica) · **carotenoides** (captan y protegen)
- Dónde: cromatóforos (bacterias rojas) · tilacoides (cianobacterias) · **clorosomas** (bacterias verdes; luz débil; Bchl c, d, e) · cloroplastos
- **Cíclica**: e⁻ vuelven al centro de reacción → solo ATP · **no cíclica**: donador externo (H₂O, H₂S) → ATP + NADPH
- **Oxigénica**: dona H₂O, libera O₂ (cianobacterias) · **anoxigénica**: dona H₂S/H₂, sin O₂ (bacterias verdes y púrpuras del azufre)
- Columna de agua: arriba cianobacterias (luz + O₂) · zona iluminada sin O₂: púrpuras y verdes del azufre · fondo oscuro: anaerobios no fotótrofos
`,
    theory: [
      { t: 'Por qué estudiar el metabolismo microbiano', h: R`
<p><strong>Metabolismo:</strong> el conjunto de reacciones químicas de la célula. <strong>Anabolismo:</strong> síntesis de moléculas orgánicas complejas a partir de otras sencillas. <strong>Catabolismo:</strong> rotura de moléculas complejas en otras sencillas.</p>
<div class="eco"><p>El metabolismo microbiano <strong>mueve los ciclos de materia</strong>: transforma la materia orgánica y recicla nutrientes en los suelos, depura las aguas (y consume oxígeno o provoca eutrofización), emite o consume gases como CO₂, N₂O y CH₄ (cambio climático), controla la fertilidad y el nitrógeno disponible en agricultura y degrada contaminantes (biorremediación).</p></div>` },
      { t: 'Qué necesita una bacteria y cómo se nombra', h: R`
<p>Toda bacteria necesita:</p>
<ol>
<li>Una fuente de <strong>carbono</strong> para fabricar materia celular (biomasa).</li>
<li>Una fuente de <strong>energía</strong> (para hacer ATP).</li>
<li>Una fuente de <strong>electrones</strong> (para el ATP en la respiración y para el poder reductor NADH/NADPH de la biosíntesis).</li>
<li><strong>Agua</strong> y otros elementos: nitrógeno, fósforo, azufre…</li>
</ol>
<figure class="fig"><svg class="wide" viewBox="0 0 680 190" role="img" aria-label="Tres preguntas para nombrar un tipo metabólico: la fuente de energía (luz: foto; reacciones químicas: quimio), la fuente de electrones (inorgánica: lito; orgánica: organo) y la fuente de carbono (CO2: auto; orgánica: hetero); se juntan en ese orden y se añade -trofo">
${ARW}
<g font-size="14" fill="currentColor" text-anchor="middle">
<rect x="20" y="20" width="190" height="44" rx="9" class="fl1" fill-opacity=".25"/><text x="115" y="47" font-weight="700">1 · Energía</text>
<rect x="245" y="20" width="190" height="44" rx="9" class="fl2" fill-opacity=".25"/><text x="340" y="47" font-weight="700">2 · Electrones</text>
<rect x="470" y="20" width="190" height="44" rx="9" class="fl3" fill-opacity=".25"/><text x="565" y="47" font-weight="700">3 · Carbono</text>
<text x="115" y="92">luz → <tspan font-weight="700">foto-</tspan></text><text x="115" y="116">química → <tspan font-weight="700">quimio-</tspan></text>
<text x="340" y="92">inorgánicos → <tspan font-weight="700">lito-</tspan></text><text x="340" y="116">orgánicos → <tspan font-weight="700">organo-</tspan></text>
<text x="565" y="92">CO₂ → <tspan font-weight="700">auto-</tspan></text><text x="565" y="116">orgánico → <tspan font-weight="700">hetero-</tspan></text>
<text x="340" y="168" font-size="16">quimio + organo + hetero + trofo = <tspan font-weight="700" class="flac">quimioorganoheterótrofo</tspan> (E. coli)</text>
</g>
</svg><figcaption>Las tres preguntas, siempre en el mismo orden, dan el nombre del tipo metabólico.</figcaption></figure>
<h3>Según la fuente de energía</h3>
<ul>
<li><strong>Fotótrofos:</strong> energía de la <strong>luz</strong>, captada con pigmentos. Fotoorganótrofos (donadores orgánicos; algunas bacterias púrpuras no del azufre) y fotolitótrofos (donadores inorgánicos: H₂O, H₂S, H₂; cianobacterias y bacterias verdes del azufre).</li>
<li><strong>Quimiótrofos:</strong> energía de <strong>reacciones químicas</strong>, normalmente oxidaciones. Quimioorganótrofos (donadores orgánicos, como la glucosa) y quimiolitótrofos (donadores inorgánicos: NH₃, H₂S, H₂, Fe²⁺).</li>
</ul>
<h3>Según la fuente de carbono</h3>
<ul>
<li><strong>Autótrofos:</strong> usan <strong>CO₂</strong>, lo fijan y lo convierten en compuestos orgánicos.</li>
<li><strong>Heterótrofos:</strong> usan compuestos orgánicos ya hechos (glucosa, ácidos orgánicos, aminoácidos).</li>
</ul>
<h3>Las ocho combinaciones</h3>
<div class="tw"><table class="t"><thead><tr><th>Combinación</th><th>Ejemplos</th><th>Frecuencia</th></tr></thead><tbody>
<tr><td>Fotolitoautótrofo</td><td>Cianobacterias (<em>Anabaena</em>, <em>Prochlorococcus</em>), <em>Chlorobaculum tepidum</em></td><td>Habitual</td></tr>
<tr><td>Fotolitoheterótrofo</td><td>Algunas bacterias púrpuras del azufre (Chromatiaceae)</td><td>Menos habitual</td></tr>
<tr><td>Fotoorganoautótrofo</td><td>Algunas bacterias púrpuras que fijan CO₂</td><td>Muy poco documentado</td></tr>
<tr><td>Fotoorganoheterótrofo</td><td><em>Rhodobacter sphaeroides</em>, <em>Rhodopseudomonas palustris</em></td><td>Habitual</td></tr>
<tr><td>Quimiolitoautótrofo</td><td><em>Nitrosomonas europaea</em>, <em>Nitrobacter</em>, <em>Acidithiobacillus ferrooxidans</em></td><td>Habitual</td></tr>
<tr><td>Quimiolitoheterótrofo</td><td><em>Ruegeria</em> (antes <em>Silicibacter</em>) <em>pomeroyi</em>, algunas <em>Beggiatoa</em></td><td>Menos habitual</td></tr>
<tr><td>Quimioorganoautótrofo</td><td>Arqueas anaerobias oxidantes de metano (ANME)</td><td>Muy poco frecuente</td></tr>
<tr><td>Quimioorganoheterótrofo</td><td><em>Escherichia coli</em>, <em>Bacillus subtilis</em>, <em>Lactobacillus</em></td><td>Muy habitual</td></tr>
</tbody></table></div>
<div class="ej"><p><em>E. coli</em> usa la glucosa como fuente de <strong>carbono</strong> (para sus componentes), de <strong>electrones</strong> y de <strong>energía</strong> (al oxidarla): es <strong>quimioorganoheterótrofa</strong>.</p></div>` },
      { t: 'Las tres formas de hacer ATP', h: R`
<div class="tw"><table class="t"><thead><tr><th>Mecanismo</th><th>Cómo</th><th>Cuándo</th></tr></thead><tbody>
<tr><td><strong>Fosforilación a nivel de sustrato</strong></td><td>El ATP se forma directamente en ciertas reacciones</td><td>Glucólisis, fermentación</td></tr>
<tr><td><strong>Fosforilación oxidativa</strong></td><td>Una cadena de transporte de electrones crea un gradiente de protones que usa la <strong>ATP sintasa</strong></td><td>Respiración aerobia y anaerobia</td></tr>
<tr><td><strong>Fotofosforilación</strong></td><td>La energía de la luz crea el gradiente de protones</td><td>Fotosíntesis</td></tr>
</tbody></table></div>` },
      { t: 'Potencial redox y torre de electrones', h: R`
<p>La <strong>fuente de electrones</strong> (donador) es la sustancia, orgánica o inorgánica, que aporta electrones a las reacciones. La que cede electrones <strong>se oxida</strong>; la que los recibe <strong>se reduce</strong>. Las dos reacciones van siempre acopladas.</p>
<p>El <strong>potencial redox (Eh)</strong> indica la tendencia de un medio a aceptar o ceder electrones. Un <strong>par redox</strong> es la misma sustancia en su forma oxidada y reducida (NAD⁺ + 2 e⁻ + H⁺ ⇌ NADH): no son dos sustancias que reaccionen entre sí.</p>
<figure class="fig"><svg viewBox="0 0 520 330" role="img" aria-label="Torre de electrones: arriba los pares de potencial más negativo, que ceden electrones (CO2/glucosa, 2H+/H2, NAD+/NADH); abajo los más positivos, que los aceptan (fumarato/succinato, nitrato/nitrito, Fe3+/Fe2+, medio O2/H2O a +0,82 V). Los electrones bajan, y cuanto más bajan, más energía liberan">
${ARW}
<g font-size="13" fill="currentColor">
<rect x="60" y="20" width="300" height="290" rx="10" class="flsurf2" stroke="currentColor" stroke-width="1"/>
<text x="210" y="46" text-anchor="middle">CO₂ / glucosa</text>
<text x="210" y="78" text-anchor="middle">2 H⁺ / H₂</text>
<text x="210" y="110" text-anchor="middle">NAD⁺ / NADH</text>
<text x="210" y="142" text-anchor="middle">piruvato / lactato</text>
<text x="210" y="174" text-anchor="middle">fumarato / succinato</text>
<text x="210" y="206" text-anchor="middle">NO₃⁻ / NO₂⁻</text>
<text x="210" y="238" text-anchor="middle">Fe³⁺ / Fe²⁺</text>
<text x="210" y="280" text-anchor="middle" font-weight="700">½ O₂ / H₂O (+0,82 V)</text>
<line x1="400" y1="40" x2="400" y2="285" stroke="currentColor" stroke-width="3" marker-end="url(#mah)" class="stac"/>
<text x="412" y="50">E₀′ negativo:</text><text x="412" y="66">cede e⁻</text>
<text x="412" y="250">E₀′ positivo:</text><text x="412" y="266">acepta e⁻</text>
<text x="412" y="160">los e⁻</text><text x="412" y="176">«caen»</text>
</g>
</svg><figcaption>Los pares redox ordenados por potencial: los electrones van de arriba (donadores) hacia abajo (aceptores).</figcaption></figure>
<ul>
<li>Arriba: potenciales <strong>más negativos</strong> → más tendencia a <strong>ceder</strong> electrones.</li>
<li>Abajo: potenciales <strong>más positivos</strong> → más tendencia a <strong>aceptar</strong> electrones.</li>
<li>Los electrones van del par de menor potencial al de mayor; <strong>cuanto más «caen», más energía liberan</strong>. En la respiración aerobia el NADH cede electrones al O₂, que pasa a H₂O; de la glucosa al O₂ hay tanta diferencia que se sacan <strong>30–32 ATP por glucosa</strong>.</li>
</ul>
<div class="mnemo"><p>La torre es una <strong>cascada</strong>: el agua (los electrones) cae de arriba abajo y mueve el molino (la ATP sintasa). Cuanto más alto el salto, más energía.</p></div>
<h3>Transporte inverso de electrones</h3>
<p>Algunos microorganismos usan donadores inorgánicos (H₂S, azufre reducido, Fe²⁺) que dan energía al oxidarse pero <strong>no tienen un potencial lo bastante negativo para reducir el NAD⁺</strong>. Para obtener NADH (poder reductor para la biosíntesis) mandan electrones «cuesta arriba» gastando energía del gradiente de protones: <strong>transporte inverso de electrones</strong>.</p>
<div class="eco"><p>Estos microorganismos participan en los ciclos del azufre, el hierro y el nitrógeno.</p></div>` },
      { t: 'Quimiolitótrofos', h: R`
<ul>
<li><strong>Energía y electrones:</strong> compuestos inorgánicos (H₂, H₂S, NH₃, Fe²⁺) que se oxidan.</li>
<li><strong>ATP:</strong> los electrones pasan por una cadena de transporte → gradiente de protones → fosforilación oxidativa.</li>
<li><strong>Aceptor final:</strong> O₂ (respiración aerobia) u otro (anaerobia).</li>
<li><strong>Poder reductor:</strong> parte de los electrones forma NADH/NADPH, directamente o por <strong>transporte inverso</strong> (con gasto de energía).</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Ejemplos</th><th>Carbono</th><th>Electrones</th></tr></thead><tbody>
<tr><td>Quimiolitoautótrofas</td><td><em>Nitrosomonas</em>, <em>Nitrobacter</em>, <em>Acidithiobacillus ferrooxidans</em></td><td>CO₂</td><td>NH₃, NO₂⁻ o Fe²⁺</td></tr>
<tr><td>Quimiolitoheterótrofas</td><td><em>Paracoccus pantotrophus</em>, <em>Cupriavidus necator</em> (en ciertas condiciones)</td><td>Orgánico</td><td>H₂ u otros inorgánicos</td></tr>
</tbody></table></div>
<div class="eco"><p>Participan en los ciclos del <strong>nitrógeno, azufre e hierro</strong> y en las transformaciones del hidrógeno; las autótrofas además <strong>fijan CO₂</strong> (ciclo del carbono).</p></div>` },
      { t: 'Quimioorganótrofos: fermentación y respiración', h: R`
<p>Usan compuestos orgánicos (azúcares como la glucosa; ácidos orgánicos como acetato, lactato y succinato; alcoholes como etanol y metanol; ácidos grasos y aminoácidos) como fuente de energía y de electrones. El NADH participa sobre todo en el metabolismo energético y el NADPH en la biosíntesis. Casi todos son <strong>quimioorganoheterótrofos</strong> (los más habituales); los quimioorganoautótrofos son raros.</p>
<p>La glucosa se degrada por distintas rutas que dan ATP, poder reductor y precursores; el <strong>piruvato</strong> resultante puede ir a <strong>fermentación</strong> o a <strong>respiración</strong>.</p>
<h3>Fermentación</h3>
<ul>
<li><strong>Oxidación parcial</strong> de compuestos orgánicos.</li>
<li>Poco ATP, solo por <strong>fosforilación a nivel de sustrato</strong>: <strong>no hay cadena transportadora</strong>.</li>
<li>Aceptor de electrones: una <strong>molécula orgánica</strong> derivada del propio sustrato.</li>
<li>El NADH se reoxida a NAD⁺ para que la glucólisis pueda seguir.</li>
<li>No necesita O₂ (algunos fermentan aunque lo haya).</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Fermentación</th><th>Sustrato</th><th>Productos</th></tr></thead><tbody>
<tr><td>Láctica</td><td>Glucosa</td><td>Ácido láctico</td></tr>
<tr><td>Alcohólica</td><td>Glucosa</td><td>Etanol + CO₂</td></tr>
<tr><td>Ácido-mixta</td><td>Glucosa</td><td>Ácidos láctico, acético, succínico y fórmico; etanol, CO₂ y H₂</td></tr>
<tr><td>2,3-butanodiólica</td><td>Glucosa</td><td>2,3-butanodiol, CO₂ y otros</td></tr>
<tr><td>Propiónica</td><td>Lactato o azúcares</td><td>Ácido propiónico, ácido acético y CO₂</td></tr>
<tr><td>Butírica</td><td>Glucosa</td><td>Ácido butírico, ácido acético, CO₂ y H₂</td></tr>
<tr><td>Acetona-butanol (ABE)</td><td>Glucosa</td><td>Butanol, acetona y etanol</td></tr>
<tr><td>Reacción de Stickland</td><td>Pares de aminoácidos (alanina → glicina)</td><td>Ácidos orgánicos, NH₃ y, según el caso, CO₂</td></tr>
</tbody></table></div>
<h3>Respiración aerobia</h3>
<p><strong>Oxidación completa</strong> de la materia orgánica con <strong>O₂ como aceptor final</strong>: glucólisis → oxidación del piruvato → ciclo de Krebs → cadena respiratoria y fosforilación oxidativa.</p>
<h3>Respiración anaerobia</h3>
<p>Las mismas etapas pero con un <strong>aceptor final distinto del O₂</strong>; también hace ATP por fosforilación oxidativa (en general menos que la aerobia y más que la fermentación).</p>
<div class="tw"><table class="t"><thead><tr><th>Aceptor</th><th>Producto</th><th>Proceso</th><th>Importancia ambiental</th></tr></thead><tbody>
<tr><td>Nitrato (NO₃⁻)</td><td>N₂ (vía NO₂⁻, NO y N₂O)</td><td><strong>Desnitrificación</strong></td><td>Elimina nitrógeno de suelos y aguas</td></tr>
<tr><td>Nitrato (NO₃⁻)</td><td>Amonio (NH₄⁺)</td><td><strong>DNRA</strong> (reducción desasimilatoria de nitrato a amonio)</td><td>Conserva el nitrógeno disponible en el ecosistema</td></tr>
<tr><td>Sulfato (SO₄²⁻)</td><td>Sulfuro (H₂S/HS⁻)</td><td>Reducción de sulfato</td><td>Ciclo del azufre, sobre todo en sedimentos anóxicos</td></tr>
<tr><td>Hierro férrico (Fe³⁺)</td><td>Hierro ferroso (Fe²⁺)</td><td>Reducción de hierro</td><td>Transforma minerales; movilidad de nutrientes y contaminantes</td></tr>
<tr><td>Fumarato</td><td>Succinato</td><td>Reducción de fumarato</td><td>Respiración anaerobia con un aceptor orgánico</td></tr>
<tr><td>Óxido de trimetilamina (TMAO)</td><td>Trimetilamina (TMA)</td><td>Reducción de TMAO</td><td>Alternativa en ciertos microorganismos</td></tr>
</tbody></table></div>
<div class="key"><p>Para distinguirlas, mira <strong>quién recoge los electrones al final</strong>: una molécula orgánica del propio sustrato → fermentación; O₂ → respiración aerobia; otro compuesto (NO₃⁻, SO₄²⁻, Fe³⁺…) → respiración anaerobia. Y solo las respiraciones tienen cadena de transporte.</p></div>` },
      { t: 'Fotótrofos', h: R`
<p>Usan la <strong>luz</strong> como fuente de energía: los pigmentos captan la luz, la luz impulsa el transporte de electrones, se forma un gradiente de protones y la ATP sintasa hace ATP (<strong>fotofosforilación</strong>).</p>
<h3>Pigmentos</h3>
<ul>
<li><strong>Clorofilas:</strong> típicas de la fotosíntesis oxigénica.</li>
<li><strong>Bacterioclorofilas:</strong> en muchas bacterias fotosintéticas anoxigénicas.</li>
<li><strong>Carotenoides:</strong> ayudan a captar luz y protegen del daño fotooxidativo.</li>
</ul>
<p>Cada pigmento aprovecha longitudes de onda distintas, y se organizan en complejos fotosintéticos.</p>
<h3>Dónde están los pigmentos</h3>
<ul>
<li>Membranas fotosintéticas: <strong>cromatóforos o lamelas</strong> (bacterias rojas) y <strong>tilacoides</strong> (cianobacterias).</li>
<li><strong>Clorosomas:</strong> en bacterias verdes del azufre y verdes no del azufre; unidos a la membrana sin mediación de proteínas; con bacterioclorofila c, d o e; captan <strong>luz de baja intensidad</strong>.</li>
<li><strong>Cloroplastos:</strong> en eucariotas.</li>
</ul>
<h3>Fotofosforilación cíclica y no cíclica</h3>
<div class="tw"><table class="t"><thead><tr><th></th><th>Cíclica</th><th>No cíclica (acíclica)</th></tr></thead><tbody>
<tr><td>Electrones</td><td>Vuelven al centro de reacción</td><td>No vuelven: hay que reponerlos con un donador externo (H₂O, H₂S)</td></tr>
<tr><td>Produce</td><td>Solo ATP (sin poder reductor neto)</td><td>ATP y poder reductor (NADPH)</td></tr>
</tbody></table></div>
<h3>Fotoautótrofos y fotoheterótrofos</h3>
<ul>
<li><strong>Fotoautótrofos:</strong> luz + CO₂; necesitan poder reductor para fijar el CO₂. Ej.: cianobacterias y bacterias verdes del azufre.</li>
<li><strong>Fotoheterótrofos:</strong> luz + carbono orgánico; muchos hacen fotosíntesis anoxigénica. Ej.: algunas bacterias púrpuras no del azufre y heliobacterias; transforman materia orgánica en aguas iluminadas con poco O₂.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th></th><th>Oxigénica</th><th>Anoxigénica</th></tr></thead><tbody>
<tr><td>Energía</td><td>Luz</td><td>Luz</td></tr>
<tr><td>Donador de electrones</td><td><strong>H₂O</strong></td><td><strong>H₂S</strong>, H₂ u otros</td></tr>
<tr><td>¿Libera O₂?</td><td>Sí</td><td>No</td></tr>
<tr><td>Ejemplo</td><td>Cianobacterias</td><td>Bacterias verdes y púrpuras del azufre</td></tr>
</tbody></table></div>
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Características</th><th>Importancia ambiental</th></tr></thead><tbody>
<tr><td>Cianobacterias</td><td>Fotosíntesis oxigénica</td><td>Producción primaria y liberación de O₂</td></tr>
<tr><td>Bacterias púrpuras del azufre</td><td>Anoxigénica; usan azufre reducido</td><td>Ciclo del azufre</td></tr>
<tr><td>Bacterias verdes del azufre</td><td>Anoxigénica; adaptadas a luz débil</td><td>Producción primaria en zonas iluminadas sin O₂</td></tr>
<tr><td>Bacterias púrpuras no del azufre</td><td>Muchas fotoheterótrofas</td><td>Transformación de materia orgánica</td></tr>
</tbody></table></div>
<h3>Distribución en una columna de agua</h3>
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="Columna de agua en tres capas: arriba, con luz y oxígeno, cianobacterias; en medio, con luz pero sin oxígeno y con H2S, bacterias púrpuras y verdes del azufre; abajo, oscuro y anóxico, anaerobios no fotótrofos">
<rect x="20" y="20" width="300" height="70" class="fl2" fill-opacity=".25"/><rect x="20" y="90" width="300" height="80" class="fl3" fill-opacity=".3"/><rect x="20" y="170" width="300" height="70" class="flsurf2"/>
<g font-size="13" fill="currentColor">
<text x="170" y="50" text-anchor="middle" font-weight="700">Cianobacterias</text><text x="170" y="70" text-anchor="middle">mucha luz y O₂</text>
<text x="170" y="122" text-anchor="middle" font-weight="700">Bacterias púrpuras y verdes del azufre</text><text x="170" y="142" text-anchor="middle">luz, sin O₂, con H₂S</text>
<text x="170" y="200" text-anchor="middle" font-weight="700">Anaerobios no fotótrofos</text><text x="170" y="220" text-anchor="middle">sin luz ni O₂</text>
<text x="340" y="40">↓ luz</text><text x="340" y="60">↓ O₂</text><text x="340" y="232">↑ H₂S</text>
</g>
</svg><figcaption>Cada grupo se sitúa según la luz, el oxígeno y los donadores de electrones disponibles.</figcaption></figure>
<div class="eco"><p><strong>Importancia de la fototrofía:</strong> producción primaria (materia orgánica a partir de CO₂), ciclo del carbono, ciclo del oxígeno (las cianobacterias liberan O₂), ciclo del azufre (algunas oxidan azufre reducido) y organización de las comunidades acuáticas.</p></div>` },
    ],
    map: { t: 'Metabolismo microbiano', c: [
      { t: 'Necesidades', c: [{ t: 'Carbono: auto / hetero' }, { t: 'Energía: foto / quimio' }, { t: 'Electrones: lito / organo' }] },
      { t: 'ATP', c: [{ t: 'Nivel de sustrato' }, { t: 'Fosforilación oxidativa' }, { t: 'Fotofosforilación' }] },
      { t: 'Redox', c: [{ t: 'Torre de electrones' }, { t: '½O₂/H₂O +0,82 V' }, { t: 'Transporte inverso' }] },
      { t: 'Quimioorganótrofos', c: [{ t: 'Fermentación' }, { t: 'Respiración aerobia' }, { t: 'Respiración anaerobia: NO₃⁻, SO₄²⁻, Fe³⁺' }] },
      { t: 'Quimiolitótrofos', c: [{ t: 'Nitrosomonas, Nitrobacter' }, { t: 'Acidithiobacillus' }] },
      { t: 'Fotótrofos', c: [{ t: 'Oxigénica: cianobacterias' }, { t: 'Anoxigénica: púrpuras y verdes' }, { t: 'Cíclica / no cíclica' }] },
    ] },
    cards: [
      { f: 'Anabolismo y catabolismo', b: 'Anabolismo: síntesis de moléculas complejas a partir de sencillas. Catabolismo: rotura de moléculas complejas en sencillas.' },
      { f: 'Las cuatro cosas que necesita una bacteria', b: 'Fuente de carbono, de energía y de electrones, más agua y otros elementos (N, P, S).' },
      { f: 'Foto- y quimio-', b: 'Fuente de energía: luz (foto-) o reacciones químicas (quimio-).' },
      { f: 'Lito- y organo-', b: 'Fuente de electrones: compuestos inorgánicos (lito-) u orgánicos (organo-).' },
      { f: 'Auto- y hetero-', b: 'Fuente de carbono: CO₂ (auto-) o compuestos orgánicos (hetero-).' },
      { f: 'Tipo metabólico de E. coli', b: 'Quimioorganoheterótrofo: la glucosa le da carbono, electrones y energía.' },
      { f: 'Tipo metabólico de las cianobacterias', b: 'Fotolitoautótrofas: luz, H₂O como donador y CO₂.' },
      { f: 'Tipo metabólico de Nitrosomonas', b: 'Quimiolitoautótrofa: oxida NH₃ para obtener energía y electrones y fija CO₂.' },
      { f: 'Fosforilación a nivel de sustrato', b: 'ATP formado directamente en ciertas reacciones (glucólisis, fermentación), sin cadena de transporte.' },
      { f: 'Fosforilación oxidativa', b: 'Cadena de transporte de electrones → gradiente de H⁺ → ATP sintasa. En la respiración aerobia y anaerobia.' },
      { f: 'Fotofosforilación', b: 'La luz impulsa el transporte de electrones y el gradiente de protones que usa la ATP sintasa.' },
      { f: 'Potencial redox (Eh)', b: 'Tendencia de un medio a aceptar o ceder electrones. Bajo (negativo): cede; alto (positivo): acepta.' },
      { f: 'Torre de electrones', b: 'Ordena los pares redox por E₀′: arriba los que ceden electrones, abajo los que los aceptan (½O₂/H₂O, +0,82 V). Más salto, más energía.', m: 'Una cascada que mueve el molino.' },
      { f: 'ATP por glucosa en la respiración aerobia', b: 'Unos 30–32 ATP.' },
      { f: 'Transporte inverso de electrones', b: 'Gastar energía del gradiente de H⁺ para reducir NAD⁺ cuando el donador inorgánico no tiene potencial suficiente (Fe²⁺, azufre reducido).' },
      { f: 'Fermentación', b: 'Oxidación parcial; ATP solo por fosforilación a nivel de sustrato; sin cadena; aceptor orgánico derivado del sustrato; reoxida el NADH.' },
      { f: 'Productos de la fermentación alcohólica y de la láctica', b: 'Alcohólica: etanol + CO₂. Láctica: ácido láctico.' },
      { f: 'Reacción de Stickland', b: 'Fermentación de pares de aminoácidos (p. ej., alanina → glicina): ácidos orgánicos, NH₃ y a veces CO₂.' },
      { f: 'Respiración aerobia frente a anaerobia', b: 'Ambas tienen cadena y fosforilación oxidativa. Aerobia: aceptor O₂. Anaerobia: NO₃⁻, SO₄²⁻, Fe³⁺, fumarato, TMAO.' },
      { f: 'Desnitrificación frente a DNRA', b: 'Las dos reducen nitrato. Desnitrificación → N₂ (se pierde N). DNRA → NH₄⁺ (se conserva N).' },
      { f: 'Clorosomas', b: 'Estructuras de bacterias verdes con bacterioclorofila c, d o e, unidas a la membrana sin proteínas; captan luz muy débil.' },
      { f: 'Fotofosforilación cíclica frente a no cíclica', b: 'Cíclica: los e⁻ vuelven al centro de reacción; solo ATP. No cíclica: donador externo (H₂O, H₂S); ATP + NADPH.' },
      { f: 'Fotosíntesis oxigénica frente a anoxigénica', b: 'Oxigénica: H₂O como donador, libera O₂ (cianobacterias). Anoxigénica: H₂S, H₂…, sin O₂ (bacterias verdes y púrpuras del azufre).' },
      { f: 'Carotenoides', b: 'Pigmentos que ayudan a captar luz y protegen frente al daño fotooxidativo.' },
    ],
    quiz: [
      { q: 'Un microorganismo que obtiene energía de la luz, usa H₂S como donador y fija CO₂ es…', o: ['quimiolitoautótrofo', 'fotolitoautótrofo', 'fotoorganoheterótrofo', 'quimioorganoheterótrofo'], a: 1 },
      { q: 'Nitrobacter oxida NO₂⁻ y fija CO₂. Es…', o: ['quimiolitoautótrofo', 'fotolitoautótrofo', 'quimioorganoheterótrofo', 'fotoorganoautótrofo'], a: 0 },
      { q: 'El prefijo «lito-» se refiere a…', o: ['la fuente de carbono', 'la fuente de electrones inorgánica', 'la luz', 'el oxígeno'], a: 1 },
      { q: 'La fermentación obtiene ATP por…', o: ['fosforilación oxidativa', 'fosforilación a nivel de sustrato', 'fotofosforilación', 'transporte inverso'], a: 1 },
      { q: 'En la torre de electrones, el par que más tiende a ACEPTAR electrones es…', o: ['NAD⁺/NADH', '2H⁺/H₂', '½O₂/H₂O', 'CO₂/glucosa'], a: 2 },
      { q: 'El transporte inverso de electrones sirve para…', o: ['hacer ATP sin gradiente', 'obtener NADH cuando el donador no tiene potencial suficiente', 'eliminar O₂', 'fermentar'], a: 1 },
      { q: 'La reducción de nitrato a N₂ se llama…', o: ['DNRA', 'nitrificación', 'desnitrificación', 'amonificación'], a: 2 },
      { q: 'La respiración anaerobia con sulfato produce…', o: ['N₂', 'H₂S', 'CH₄', 'O₂'], a: 1 },
      { q: 'La fotofosforilación NO cíclica produce…', o: ['solo ATP', 'ATP y NADPH', 'solo NADPH', 'CO₂'], a: 1 },
      { q: 'La fotosíntesis anoxigénica usa como donador…', o: ['H₂O', 'H₂S', 'O₂', 'NO₃⁻'], a: 1 },
      { q: 'Los clorosomas están en…', o: ['cianobacterias', 'bacterias verdes', 'bacterias rojas', 'plantas'], a: 1 },
      { q: 'La fermentación ABE produce…', o: ['ácido láctico', 'acetona, butanol y etanol', 'ácido propiónico', 'etanol y CO₂ solamente'], a: 1 },
    ],
    order: [{ t: 'Respiración aerobia de la glucosa', i: ['Glucólisis', 'Oxidación del piruvato', 'Ciclo de Krebs', 'Cadena respiratoria y fosforilación oxidativa'] },
      { t: 'Torre de electrones (de donador a aceptor)', i: ['CO₂ / glucosa', '2H⁺ / H₂', 'NAD⁺ / NADH', 'Fumarato / succinato', 'NO₃⁻ / NO₂⁻', 'Fe³⁺ / Fe²⁺', '½O₂ / H₂O'] }],
    match: [
      { t: 'Organismo y tipo metabólico', p: [['E. coli', 'Quimioorganoheterótrofo'], ['Cianobacteria', 'Fotolitoautótrofo'], ['Nitrosomonas', 'Quimiolitoautótrofo'], ['Rhodopseudomonas palustris', 'Fotoorganoheterótrofo']] },
      { t: 'Aceptor final y proceso', p: [['O₂', 'Respiración aerobia'], ['NO₃⁻ → N₂', 'Desnitrificación'], ['SO₄²⁻ → H₂S', 'Sulfatorreducción'], ['Fe³⁺ → Fe²⁺', 'Reducción de hierro'], ['Molécula orgánica del sustrato', 'Fermentación']] },
    ],
    prac: ['tipoMetab', 'vf5'],
    links: [
      { t: 'Vídeo: fosforilación oxidativa y ATP sintasa', u: 'https://www.youtube.com/watch?v=LQmTKxI4Wn4', d: 'El vídeo enlazado en la diapositiva de las formas de obtener ATP.' },
      { t: 'Vídeo: cómo captan la luz los pigmentos', u: 'https://www.youtube.com/watch?v=Nom9CQci2OA', d: 'El vídeo enlazado en la diapositiva de los pigmentos.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 5 (II) · CICLOS BIOGEOQUÍMICOS Y CAMBIO CLIMÁTICO                */
  /* ===================================================================== */
  T.push({
    id: 'ciclos', group: 't5', title: 'Tema 5 (II) · Ciclos biogeoquímicos y cambio climático', short: '5.II · Ciclos biogeoquímicos',
    src: 'Diapositivas del Tema 5 «Papel de los microorganismos en los ciclos biogeoquímicos» (Prof.ª Silvana T. Tapia)',
    intro: R`Qué papel tienen los microorganismos en los ciclos del <strong>carbono, nitrógeno, azufre, fósforo e hierro</strong>, qué proceso hace cada grupo con y sin oxígeno, y cómo influyen en los <strong>gases de efecto invernadero</strong> (arrozales, ganadería, agricultura), la eutrofización (Mar Menor), las floraciones tóxicas, el permafrost y la mitigación del cambio climático.`,
    sheet: R`
# Conceptos
- **Ciclo biogeoquímico**: circulación y transformación de un elemento entre seres vivos y medio físico
- 4 compartimentos: **atmósfera, hidrosfera, litosfera, biosfera**
- **Reservorio**: donde se almacena (N₂ en la atmósfera) · **flujo**: el paso entre reservorios (fijación de N₂)
- Funciones microbianas: **descomposición**, **transformación** de elementos, **regulación** de nutrientes
- **Mineralización**: orgánico → inorgánico (N orgánico → NH₄⁺) · **inmovilización**: inorgánico → biomasa
- Factores: O₂, temperatura, pH, humedad, nutrientes, potencial redox
# Carbono
| Con O₂ | Sin O₂ |
|---|---|
| Fotosíntesis oxigénica y quimiosíntesis: CO₂ → MO | Fotosíntesis anoxigénica: CO₂ → MO |
| Respiración aerobia: MO → CO₂ | **Homoacetogénesis**: CO₂ + H₂ → acetato |
| **Metanotrofía aerobia**: CH₄ → CO₂ | Fermentación y respiración anaerobia: MO → CO₂ |
| | **Metanogénesis** (arqueas): CO₂ + H₂ / acetato → CH₄ |
| | Oxidación anaerobia del metano (**ANME**): CH₄ → CO₂ |
# Nitrógeno
- N₂ = **78 %** del aire pero pocos lo asimilan (**factor limitante**); los eucariotas **no** fijan N
| Proceso | Transformación | Quién | O₂ |
|---|---|---|---|
| **Fijación** | N₂ → NH₄⁺ | *Rhizobium*, *Azotobacter* | |
| **Amonificación** | N orgánico → NH₄⁺ | Descomponedores | |
| **Nitrificación** | NH₄⁺ → NO₂⁻ → NO₃⁻ | *Nitrosomonas* → *Nitrobacter* | **Solo con O₂** |
| **Desnitrificación** | NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ | *Pseudomonas*, *Paracoccus* | Sin O₂ |
| **Anammox** | NH₄⁺ + NO₂⁻ → N₂ | Brocadiae (**solo bacterias**) | Sin O₂ |
| **DNRA** | NO₃⁻ → NO₂⁻ → NH₄⁺ | *Klebsiella*, *Shewanella* | Sin O₂ |
- Exceso humano (fertilizantes, combustibles) → **eutrofización, N₂O, lluvia ácida**, nitratos en acuíferos
# Azufre
- Reservorio: **litosfera** (sulfatos, sulfuros, combustibles) · plantas absorben **SO₄²⁻**
- Oxidación: H₂S → S⁰ → SO₄²⁻ (*Thiobacillus*; **acidifica**) · fotosíntesis anoxigénica (*Chromatium*, *Chlorobium*)
- **Reducción desasimilatoria**: SO₄²⁻ → H₂S (*Desulfovibrio*, anaerobias estrictas) · putrefacción → H₂S
- Consecuencias: sulfuros metálicos, **corrosión**, acidificación
# Fósforo
- Ciclo **sedimentario**: **sin fase gaseosa**; casi no cambia de estado de oxidación (PO₄³⁻)
1. **Solubilización** (ácidos orgánicos) · 2. **Mineralización** (fosfatasas, fitasas) · 3. **Inmovilización** · 4. **Polifosfatos** (PAO: captan P con O₂, lo sueltan sin O₂ → eliminación de P en depuradoras) · 5. **Micorrizas**
# Hierro
- **Oxidación** Fe²⁺ → Fe³⁺ (*Gallionella*, *Leptospirillum*, *Sulfolobus*): precipita, lodos, corrosión
- **Reducción** Fe³⁺ → Fe²⁺ (*Geobacter*, *Shewanella*): más soluble; biorremediación de metales
# Gases de efecto invernadero
- Sin GEI la Tierra estaría a **−18 °C** (con ellos, 14–15 °C)
- **CO₂** (respiración / fijación) · **CH₄** (metanógenas lo hacen, metanótrofas lo comen) · **N₂O** (nitrificación y desnitrificación)
- **Arrozales y humedales**: anaerobiosis → CH₄; las metanótrofas filtran parte · mitigación: **AWD** (humedecer y secar) ≈ −50 % CH₄
- **Ganadería**: CH₄ entérico; ≈ **14,5 %** de las emisiones humanas · aditivos, genética, **digestores** (biometano)
- **Agricultura**: N₂O cuando sobra fertilizante y el **WFPS > 60–80 %** · regla de las **4R**, inhibidores, riego por goteo
# Cambio climático
- Más T → más descomposición · sequías · inundaciones (anaerobiosis) · estratificación y menos O₂ en el agua
- **Floraciones de cianobacterias** (microcistinas) y biotoxinas marinas (PSP, DSP, ASP…) · **Mar Menor**: nitratos agrícolas
- **Permafrost**: libera CO₂ y CH₄ (retroalimentación) y microbios antiguos
- **Bomba biológica de carbono**: el fitoplancton fija C que se hunde
`,
    theory: [
      { t: 'Ciclos biogeoquímicos y papel de los microorganismos', h: R`
<p><strong>Ciclos biogeoquímicos:</strong> procesos por los que los elementos químicos circulan y se transforman entre los seres vivos y el medio físico, a través de cuatro compartimentos: <strong>atmósfera</strong> (CO₂, N₂, O₂), <strong>hidrosfera</strong> (agua y sustancias disueltas), <strong>litosfera</strong> (rocas, minerales y suelos) y <strong>biosfera</strong> (organismos y materia orgánica). Los elementos pasan de uno a otro por procesos biológicos, químicos y geológicos.</p>
<ul>
<li><strong>Reservorio:</strong> compartimento donde se almacena un elemento (el nitrógeno en la atmósfera).</li>
<li><strong>Flujo:</strong> movimiento del elemento entre reservorios (la fijación biológica del N₂ atmosférico al suelo).</li>
</ul>
<h3>Tres funciones de los microorganismos</h3>
<ol>
<li><strong>Descomposición</strong> de materia orgánica: degradan restos y residuos y liberan compuestos sencillos.</li>
<li><strong>Transformación</strong> de elementos: cambian la forma química del C, N, S y Fe con su metabolismo.</li>
<li><strong>Regulación</strong> de la disponibilidad de nutrientes para otros organismos.</li>
</ol>
<div class="two">
<div class="note"><p><strong>Mineralización:</strong> nutrientes orgánicos → formas inorgánicas (N orgánico → amonio).</p></div>
<div class="note"><p><strong>Inmovilización:</strong> nutrientes inorgánicos → biomasa microbiana.</p></div>
</div>
<h3>Factores que regulan la actividad microbiana</h3>
<div class="tw"><table class="t"><thead><tr><th>Factor</th><th>Efecto</th></tr></thead><tbody>
<tr><td>Oxígeno</td><td>Decide si es posible la respiración aerobia y otros procesos</td></tr>
<tr><td>Temperatura</td><td>Velocidad del metabolismo</td></tr>
<tr><td>pH</td><td>Actividad enzimática y disponibilidad de nutrientes</td></tr>
<tr><td>Humedad</td><td>Transporte de sustancias y difusión del oxígeno</td></tr>
<tr><td>Nutrientes y materia orgánica</td><td>Recursos metabólicos disponibles</td></tr>
<tr><td>Potencial redox</td><td>Qué oxidaciones y reducciones son posibles</td></tr>
</tbody></table></div>` },
      { t: 'Ciclo del carbono', h: R`
<p>El carbono forma parte de todas las moléculas orgánicas. <strong>Reservorios:</strong> atmósfera (CO₂ y CH₄), océanos (carbono inorgánico disuelto y materia orgánica), suelos y sedimentos, biomasa y rocas (carbonatos y carbono orgánico fósil).</p>
<p><strong>Procesos:</strong> fijación de CO₂, respiración, descomposición, <strong>metanogénesis</strong> (producción microbiana de CH₄) y <strong>oxidación del metano</strong>.</p>
<h3>En aerobiosis</h3>
<div class="tw"><table class="t"><thead><tr><th>Tipo metabólico</th><th>Proceso</th><th>Microorganismos</th><th>Transformación</th></tr></thead><tbody>
<tr><td>Fotoautótrofos oxigénicos</td><td>Fotosíntesis oxigénica</td><td>Cianobacterias, microalgas (y plantas)</td><td>CO₂ → materia orgánica</td></tr>
<tr><td>Quimiolitoautótrofos aerobios</td><td>Quimiosíntesis</td><td>Nitrificantes, oxidantes del azufre</td><td>CO₂ → materia orgánica</td></tr>
<tr><td>Quimioorganoheterótrofos aerobios</td><td>Respiración aerobia</td><td>Bacterias y hongos aerobios</td><td>Materia orgánica → CO₂</td></tr>
<tr><td>Metanótrofos aerobios</td><td>Oxidación aerobia del metano</td><td>Bacterias metanótrofas</td><td>CH₄ → CO₂</td></tr>
</tbody></table></div>
<h3>En anaerobiosis</h3>
<div class="tw"><table class="t"><thead><tr><th>Tipo metabólico</th><th>Proceso</th><th>Microorganismos</th><th>Transformación</th></tr></thead><tbody>
<tr><td>Fotoautótrofos anoxigénicos</td><td>Fotosíntesis anoxigénica</td><td>Bacterias púrpuras y verdes del azufre</td><td>CO₂ → materia orgánica</td></tr>
<tr><td>Quimioautótrofos anaerobios</td><td><strong>Homoacetogénesis</strong></td><td>Bacterias homoacetógenas</td><td>CO₂ + H₂ → acetato</td></tr>
<tr><td>Quimioorganoheterótrofos</td><td>Fermentación</td><td>Bacterias fermentadoras y levaduras</td><td>Materia orgánica → compuestos sencillos + CO₂</td></tr>
<tr><td>Quimioorganoheterótrofos</td><td>Respiración anaerobia</td><td>Desnitrificantes y sulfatorreductoras</td><td>Materia orgánica → CO₂</td></tr>
<tr><td>Metanógenos</td><td><strong>Metanogénesis</strong></td><td><strong>Arqueas</strong> metanógenas</td><td>CO₂ + H₂, acetato o compuestos metilados → CH₄</td></tr>
<tr><td>Metanótrofos anaerobios</td><td>Oxidación anaerobia del metano</td><td>Arqueas <strong>ANME</strong> y algunas bacterias</td><td>CH₄ → CO₂</td></tr>
</tbody></table></div>
<div class="eco"><p>Importancia: reciclaje de materia orgánica, almacenamiento y liberación de carbono en suelos, emisión y consumo de CO₂ y CH₄ (gases de efecto invernadero) y regulación del clima.</p></div>` },
      { t: 'Ciclo del nitrógeno', h: R`
<ul>
<li>Formas inorgánicas y orgánicas, con distintos estados de oxidación: N₂, NH₄⁺, NO₂⁻, NO₃⁻.</li>
<li>Imprescindible para <strong>proteínas y ácidos nucleicos</strong>: toda la vida depende de él.</li>
<li>El <strong>N₂ atmosférico (78 %)</strong> es el gran reservorio, pero <strong>pocos organismos lo asimilan</strong>: es un <strong>factor limitante</strong>. <strong>Los eucariotas no fijan nitrógeno.</strong></li>
<li>Las plantas absorben NO₃⁻ o NH₄⁺; los animales toman el N de aminoácidos, proteínas y ácidos nucleicos y excretan urea, ácido úrico, amoniaco…</li>
</ul>
<figure class="fig"><svg class="wide" viewBox="0 0 680 300" role="img" aria-label="Ciclo del nitrógeno: el N2 se fija a amonio; el nitrógeno orgánico vuelve a amonio por amonificación; el amonio pasa a nitrito y nitrato por nitrificación con oxígeno; el nitrato vuelve a N2 por desnitrificación sin oxígeno o a amonio por DNRA; el anammox une amonio y nitrito para dar N2 sin oxígeno">
${ARW}
<g font-size="14" fill="currentColor" text-anchor="middle">
<rect x="280" y="10" width="120" height="40" rx="9" class="fl1" fill-opacity=".25"/><text x="340" y="36" font-weight="700">N₂</text>
<rect x="40" y="130" width="140" height="40" rx="9" class="fl2" fill-opacity=".25"/><text x="110" y="156" font-weight="700">NH₄⁺</text>
<rect x="40" y="245" width="140" height="40" rx="9" class="flsurf2"/><text x="110" y="270" font-weight="700">N orgánico</text>
<rect x="290" y="245" width="110" height="40" rx="9" class="fl3" fill-opacity=".25"/><text x="345" y="270" font-weight="700">NO₂⁻</text>
<rect x="520" y="130" width="130" height="40" rx="9" class="fl3" fill-opacity=".4"/><text x="585" y="156" font-weight="700">NO₃⁻</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="2">
<path d="M285 40 Q150 60 120 125" marker-end="url(#mah)"/>
<path d="M90 245 L90 175" marker-end="url(#mah)"/>
<path d="M130 245 L130 175" marker-start="url(#mah)" stroke-dasharray="4 3"/>
<path d="M175 165 Q240 220 290 255" marker-end="url(#mah)" class="stac"/>
<path d="M400 255 Q480 220 540 172" marker-end="url(#mah)" class="stac"/>
<path d="M585 128 Q520 40 405 32" marker-end="url(#mah)"/>
<path d="M520 158 Q350 120 185 150" marker-end="url(#mah)" stroke-dasharray="6 4"/>
<path d="M320 245 Q330 150 335 55" marker-end="url(#mah)" stroke-dasharray="2 3"/>
</g>
<g font-size="12" fill="currentColor">
<text x="150" y="80">fijación</text>
<text x="20" y="215">amonificación</text><text x="136" y="208">asimilación</text>
<text x="205" y="240" class="flac">nitrificación (O₂)</text><text x="435" y="250" class="flac">nitrificación (O₂)</text>
<text x="500" y="62">desnitrificación (sin O₂)</text>
<text x="380" y="132">DNRA (sin O₂)</text>
<text x="345" y="200">anammox</text><text x="345" y="214">(+NH₄⁺, sin O₂)</text>
</g>
</svg><figcaption>Las transformaciones microbianas del nitrógeno. La nitrificación necesita O₂; desnitrificación, anammox y DNRA ocurren sin O₂.</figcaption></figure>
<div class="tw"><table class="t"><thead><tr><th>Proceso</th><th>Transformación</th><th>Microorganismos</th></tr></thead><tbody>
<tr><td>Fijación biológica</td><td>N₂ → NH₃/NH₄⁺</td><td><em>Rhizobium</em>, <em>Azotobacter</em></td></tr>
<tr><td>Amonificación</td><td>N orgánico (materia en descomposición, orina, estiércol) → NH₃/NH₄⁺</td><td>Diversos descomponedores</td></tr>
<tr><td>Asimilación</td><td>NO₃⁻ / NH₃ → compuestos orgánicos</td><td><em>Pseudomonas</em>, <em>Azotobacter</em>, <em>Mycobacterium</em>, <em>Corynebacterium</em></td></tr>
<tr><td>Nitrificación (<strong>solo con O₂</strong>)</td><td>NH₄⁺ → NO₂⁻ → NO₃⁻, en dos etapas</td><td><em>Nitrosomonas</em> (y arqueas oxidantes de amonio) → <em>Nitrobacter</em></td></tr>
<tr><td>Desnitrificación (sin O₂)</td><td>NO₃⁻ → NO₂⁻ → NO → N₂O → N₂</td><td><em>Pseudomonas</em>, <em>Paracoccus</em>, <em>Bacillus</em></td></tr>
<tr><td>Anammox (sin O₂)</td><td>NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O</td><td>Bacterias del grupo Brocadiae (<strong>solo bacterias</strong>)</td></tr>
<tr><td>DNRA (sin O₂)</td><td>NO₃⁻ → NO₂⁻ → NH₄⁺</td><td><em>Klebsiella</em>, <em>Enterobacter</em>, <em>Vibrio</em>, <em>Shewanella</em>, <em>Bacillus</em>, <em>Clostridium</em></td></tr>
</tbody></table></div>
<div class="mnemo"><p>Nitrificación: «<strong>Nitroso</strong> hace nitr<strong>ito</strong>, <strong>Nitro</strong>bacter hace nitr<strong>ato</strong>»: primero el corto (<strong>-oso/-ito</strong>), luego el largo (<strong>-ato</strong>). Y la <strong>nitri</strong>ficación necesita oxígeno; la <strong>desnitri</strong>ficación lo «des»-necesita.</p></div>
<p><strong>Anammox</strong> (<em>anaerobic ammonium oxidation</em>): oxidación del amonio con nitrito como aceptor, sin oxígeno. Sirve para <strong>eliminar nitrógeno de las aguas residuales</strong> y forma parte del ciclo natural.</p>
<div class="two">
<div class="note"><p><strong>Pérdida de N del suelo:</strong> eliminación de la vegetación, erosión o incendios de la capa superior, lixiviación y desnitrificación en suelos poco drenados.</p></div>
<div class="note"><p><strong>Recuperación:</strong> fijación simbiótica (<em>Rhizobium</em>-leguminosa), descargas eléctricas (rayos: N₂ → NH₃/NH₄⁺) y fijación industrial (fertilizantes).</p></div>
</div>
<div class="eco"><p><strong>Impacto humano:</strong> exceso de fertilizantes nitrogenados, quema de combustibles fósiles, lixiviación de nitratos a los acuíferos. <strong>Consecuencias:</strong> eutrofización, emisiones de <strong>N₂O</strong> (gas de efecto invernadero) y lluvia ácida. Las depuradoras eliminan el nitrógeno biológicamente.</p></div>` },
      { t: 'Ciclo del azufre', h: R`
<p>Se almacena en la <strong>litosfera</strong> (rocas sedimentarias, sulfatos, sulfuros, combustibles fósiles). Es necesario para aminoácidos y proteínas. Llega a la atmósfera y al suelo por meteorización de rocas (sulfatos), volcanes, incendios y actividad bacteriana (SO₂ y H₂S, que huele a podrido). Plantas y algas lo absorben como <strong>sulfato (SO₄²⁻)</strong>.</p>
<div class="tw"><table class="t"><thead><tr><th>Proceso</th><th>Transformación</th><th>Microorganismos</th></tr></thead><tbody>
<tr><td>Oxidación de sulfuros y a sulfato (con O₂)</td><td>H₂S + O₂ → S⁰; S⁰ + O₂ + H₂O → SO₄²⁻</td><td>Quimiolitótrofas: <em>Thiobacillus</em></td></tr>
<tr><td>Fotosíntesis anoxigénica</td><td>H₂S + luz + CO₂ → S⁰…</td><td>Bacterias púrpuras y verdes del azufre: <em>Chromatium</em>, <em>Chlorobium</em></td></tr>
<tr><td>Asimilación</td><td>SO₄²⁻ → aminoácidos</td><td>Plantas, algas y hongos</td></tr>
<tr><td>Reducción desasimilatoria de sulfato (anaerobia)</td><td>SO₄²⁻ → H₂S</td><td>Anaerobias estrictas: <em>Desulfovibrio</em></td></tr>
<tr><td>Descomposición o putrefacción (anaerobia)</td><td>Materia orgánica → H₂S</td><td>Diversas bacterias</td></tr>
</tbody></table></div>
<ul>
<li><strong>Con O₂:</strong> muchos oxidan H₂S y otros compuestos reducidos hasta sulfato; algunas de estas oxidaciones <strong>acidifican</strong> el medio.</li>
<li><strong>Sin O₂:</strong> las sulfatorreductoras usan sulfato como aceptor final y producen sulfuros, que pueden ser tóxicos y reaccionar con metales.</li>
</ul>
<div class="eco"><p>Consecuencias: reciclaje del azufre, formación de <strong>sulfuros metálicos</strong> en sedimentos, <strong>corrosión</strong> y acidificación (Temas 10-11, biocorrosión).</p></div>` },
      { t: 'Ciclo del fósforo', h: R`
<p>Ciclo de tipo <strong>sedimentario</strong> (litosfera, hidrosfera y biosfera). El P es esencial (ATP, ADN, membranas). A diferencia del C y el N, <strong>no tiene fase gaseosa</strong>, y sus transformaciones microbianas <strong>no suelen cambiar su estado de oxidación</strong> (PO₄³⁻): lo que cambia es su solubilidad, por rotura enzimática o inmovilización. Las rocas fosfatadas no son asimilables: liberan iones al suelo y al agua.</p>
<ol>
<li><strong>Solubilización de fosfatos inorgánicos:</strong> bacterias solubilizadoras segregan ácidos orgánicos (glucurónico, cítrico, oxálico) → baja el pH → quelación de cationes → se liberan H₂PO₄⁻ y HPO₄²⁻.</li>
<li><strong>Mineralización del fósforo orgánico:</strong> de organismos muertos y desechos (ADN, fitatos); bacterias saprófitas con enzimas extracelulares (<strong>fosfatasas, fitasas</strong>, fosfonatasas) liberan fósforo.</li>
<li><strong>Inmovilización</strong> (asimilación): lo contrario de la mineralización; los microorganismos compiten con las plantas por el P soluble y lo retienen en su biomasa hasta morir.</li>
<li><strong>Acumulación de polifosfatos:</strong> las bacterias <strong>PAO</strong> (acumuladoras de polifosfato) captan fosfato con O₂ y lo guardan como polifosfato (gránulos de volutina); sin O₂ lo liberan. Es la base de la <strong>eliminación biológica del fósforo</strong> en depuradoras y explica la liberación de P en fondos anóxicos de lagos.</li>
<li><strong>Simbiosis con micorrizas.</strong></li>
</ol>
<div class="eco"><p>Los microorganismos regulan el P disponible para las plantas y su reciclaje; el exceso de fósforo disponible favorece la <strong>eutrofización</strong>.</p></div>` },
      { t: 'Ciclo del hierro', h: R`
<p>Las bacterias pasan el hierro entre sus formas <strong>ferrosa (Fe²⁺)</strong> y <strong>férrica (Fe³⁺)</strong>; el oxígeno y las condiciones redox mandan.</p>
<div class="tw"><table class="t"><thead><tr><th>Proceso</th><th>Quién</th><th>Consecuencia</th></tr></thead><tbody>
<tr><td><strong>Oxidación</strong> Fe²⁺ → Fe³⁺ (energía para quimiolitótrofos)</td><td><em>Gallionella</em>, <em>Leptospirillum</em>, <em>Sulfolobus</em></td><td>El Fe³⁺ insoluble precipita: lodos gelatinosos y corrosión de tuberías</td></tr>
<tr><td><strong>Reducción</strong> Fe³⁺ → Fe²⁺ (aceptor en respiración anaerobia)</td><td><em>Geobacter</em>, <em>Shewanella</em></td><td>El Fe²⁺ es más soluble: más disponible para las plantas, degradación de materia orgánica y biorremediación de metales</td></tr>
</tbody></table></div>` },
      { t: 'Microorganismos y gases de efecto invernadero', h: R`
<p>Los <strong>gases de efecto invernadero (GEI)</strong> absorben y emiten radiación infrarroja y retienen calor: gracias a ellos la Tierra está a unos <strong>14–15 °C</strong> de media (sin ellos, a unos <strong>−18 °C</strong>); su exceso por la actividad humana intensifica el calentamiento. Principales: <strong>CO₂</strong> (el más emitido: combustibles fósiles, deforestación), <strong>CH₄</strong> (potente pero dura menos en la atmósfera: gas natural, ganadería, agricultura, vertederos), <strong>N₂O</strong> (suelos, fertilizantes), gases fluorados (HFC, PFC, SF₆, NF₃), vapor de agua y ozono.</p>
<div class="tw"><table class="t"><thead><tr><th>Gas</th><th>Procesos microbianos</th><th>Importancia</th></tr></thead><tbody>
<tr><td>CO₂</td><td>La respiración y la descomposición lo liberan; los autótrofos lo fijan</td><td>Ciclo del carbono</td></tr>
<tr><td>CH₄</td><td>Las arqueas metanógenas lo producen; los metanótrofos lo consumen</td><td>Humedales, arrozales, rumiantes, vertederos</td></tr>
<tr><td>N₂O</td><td>Se genera en la nitrificación y la desnitrificación; algunos lo reducen a N₂</td><td>Suelos agrícolas, aguas residuales</td></tr>
</tbody></table></div>
<h3>Humedales y arrozales</h3>
<ul>
<li>El agua bloquea el aire → <strong>anaerobiosis</strong> → las arqueas metanógenas degradan la materia orgánica a CH₄.</li>
<li>Antes de escapar, mucho CH₄ pasa por zonas con O₂ (interfaz agua-sedimento, alrededor de las raíces), donde las bacterias <strong>metanótrofas</strong> aerobias lo oxidan a CO₂: un <strong>filtro biológico</strong>.</li>
<li>El que escapa sale por difusión lenta, burbujeo desde el sedimento o a través de los tallos huecos de las plantas.</li>
<li>Como el CH₄ calienta mucho más que el CO₂, el equilibrio arqueas/metanótrofas es clave. <strong>Mitigación:</strong> humedecimiento y secado alterno (<strong>AWD</strong>), que airea el suelo, frena a las arqueas y favorece a las metanótrofas: emisiones a la mitad.</li>
</ul>
<h3>Ganadería</h3>
<ul>
<li><strong>Metano entérico:</strong> los rumiantes liberan CH₄ en la digestión; N₂O y CO₂ por estiércol y fertilizantes. La ganadería supone en torno al <strong>14,5 %</strong> de las emisiones humanas.</li>
<li>Los sistemas extensivos mediterráneos son vulnerables al calor, la sequía y los eventos extremos (informe del MITECO).</li>
<li><strong>Mitigación:</strong> aditivos en el pienso (ciertas algas) que inhiben a los metanógenos del rumen; selección genética y mejor nutrición; <strong>digestores anaerobios</strong> del estiércol para producir biometano; menos desperdicio y consumo moderado de proteína animal.</li>
</ul>
<h3>Agricultura</h3>
<ul>
<li>El N₂O sale por <strong>nitrificación</strong> (NH₄⁺ → NO₃⁻ → N₂O) y, en menor cantidad, por <strong>desnitrificación</strong>.</li>
<li>Desencadenantes: <strong>exceso de fertilizante</strong>; humedad crítica cuando el espacio poroso lleno de agua (<strong>WFPS</strong>) supera el <strong>60–80 %</strong> (lluvia o riego justo tras abonar); suelos cálidos; suelos ácidos (dificultan el último paso de la desnitrificación, N₂O → N₂).</li>
<li><strong>Mitigación:</strong> regla de las <strong>4R</strong> (fuente, dosis, momento y lugar correctos), <strong>inhibidores</strong> de la nitrificación o de la ureasa y riego localizado (goteo) para no encharcar.</li>
</ul>
<div class="mnemo"><p>Arrozal = <strong>CH₄</strong> (sin aire, metanógenas). Vaca = <strong>CH₄</strong> entérico. Campo abonado y mojado = <strong>N₂O</strong>. «Agua quieta da metano; abono y lluvia dan nitroso».</p></div>` },
      { t: 'Cambio climático, comunidades y mitigación', h: R`
<h3>Efectos sobre las comunidades microbianas</h3>
<ul>
<li><strong>Más temperatura</strong> y cambios de humedad: aceleran la descomposición y cambian el carbono almacenado.</li>
<li><strong>Sequías:</strong> menos agua; cambian actividad y composición.</li>
<li><strong>Inundaciones:</strong> menos O₂; favorecen metabolismos anaerobios.</li>
<li>Cambios de pH y salinidad: alteran diversidad y actividad.</li>
<li><strong>Agua:</strong> más estratificación (menos mezcla, zonas pobres en O₂), metabolismos anaerobios y <strong>floraciones de cianobacterias</strong>.</li>
</ul>
<h3>Eutrofización: el Mar Menor</h3>
<p>Laguna costera salada con poca renovación (poca comunicación con el Mediterráneo): los nitratos y otros nutrientes de la agricultura intensiva del Campo de Cartagena y de las aguas residuales se acumulan → eutrofización (episodios como el de 2016).</p>
<h3>Toxinas</h3>
<ul>
<li><strong>Agua dulce:</strong> algunas cianobacterias forman floraciones y producen <strong>microcistinas</strong> (malestar gastrointestinal, daño hepático, incluso parálisis). No todas las cianobacterias ni todas las floraciones son tóxicas.</li>
<li><strong>Agua salada:</strong> microalgas con biotoxinas que se acumulan en moluscos filtradores y peces: PSP (paralizantes), DSP (diarreicas), ASP (amnésicas, <em>Pseudo-nitzschia</em>), NSP (neurotóxicas), AZP (azaspirácidos) y CFP (ciguatoxinas).</li>
<li>Exposición: piel (irritación), inhalación (tos), ingestión (náuseas, vómitos, diarrea; en casos graves daños neurológicos o hepáticos). Muy peligroso para perros.</li>
<li>Prevención: respetar cierres y avisos, evitar el baño en agua de color raro, con espuma o mal olor, y no consumir marisco de zonas cerradas.</li>
</ul>
<h3>Deshielo del permafrost</h3>
<p>Al descongelarse, los microbios descomponen materia orgánica acumulada durante milenios y liberan <strong>CO₂ y CH₄</strong> (retroalimentación del calentamiento); además pueden reactivarse bacterias y virus de decenas de miles de años, con riesgos sanitarios (patógenos, genes de resistencia).</p>
<h3>Los microorganismos como aliados</h3>
<ul>
<li>Potenciar la <strong>metanotrofía</strong>.</li>
<li>Optimizar las depuradoras para emitir menos CH₄ y N₂O.</li>
<li>Conservar el carbono del suelo.</li>
<li>Microalgas y cianobacterias para fijar CO₂ y producir biomasa.</li>
<li><strong>Biorremediación</strong> (Temas 10-11).</li>
</ul>
<div class="key"><p><strong>Bomba biológica de carbono:</strong> el fitoplancton marino (microalgas y cianobacterias) hace una parte muy importante de la fotosíntesis del planeta, y parte del carbono que fija se hunde a aguas profundas cuando muere o forma agregados.</p></div>` },
    ],
    map: { t: 'Ciclos biogeoquímicos', c: [
      { t: 'Conceptos', c: [{ t: 'Reservorio / flujo' }, { t: 'Mineralización / inmovilización' }] },
      { t: 'Carbono', c: [{ t: 'Fijación, respiración' }, { t: 'Metanogénesis (arqueas)' }, { t: 'Metanotrofía' }, { t: 'Homoacetogénesis' }] },
      { t: 'Nitrógeno', c: [{ t: 'Fijación' }, { t: 'Amonificación' }, { t: 'Nitrificación (O₂)' }, { t: 'Desnitrificación, anammox, DNRA' }] },
      { t: 'Azufre', c: [{ t: 'Oxidación: Thiobacillus' }, { t: 'Reducción: Desulfovibrio' }] },
      { t: 'Fósforo', c: [{ t: 'Sin fase gaseosa' }, { t: 'Solubilización, mineralización' }, { t: 'PAO' }] },
      { t: 'Hierro', c: [{ t: 'Oxidación: Gallionella' }, { t: 'Reducción: Geobacter' }] },
      { t: 'Clima', c: [{ t: 'CH₄: arrozales, rumiantes' }, { t: 'N₂O: fertilizantes' }, { t: 'Permafrost, floraciones' }] },
    ] },
    cards: [
      { f: 'Ciclo biogeoquímico', b: 'Proceso por el que un elemento circula y se transforma entre los seres vivos y el medio físico (atmósfera, hidrosfera, litosfera y biosfera).' },
      { f: 'Reservorio y flujo', b: 'Reservorio: compartimento donde se almacena un elemento (N₂ en la atmósfera). Flujo: su paso entre reservorios (fijación de N₂).' },
      { f: 'Mineralización e inmovilización', b: 'Mineralización: orgánico → inorgánico (N orgánico → NH₄⁺). Inmovilización: inorgánico → biomasa microbiana.' },
      { f: 'Metanogénesis', b: 'Producción de CH₄ por arqueas metanógenas en anaerobiosis, a partir de CO₂ + H₂, acetato o compuestos metilados.' },
      { f: 'Homoacetogénesis', b: 'CO₂ + H₂ → acetato, por bacterias homoacetógenas en anaerobiosis.' },
      { f: 'ANME', b: 'Arqueas que oxidan el metano sin oxígeno (CH₄ → CO₂).' },
      { f: '¿Por qué el N es limitante si es el 78 % del aire?', b: 'Porque muy pocos organismos (solo procariotas) pueden asimilar el N₂; los eucariotas no fijan nitrógeno.' },
      { f: 'Nitrificación', b: 'NH₄⁺ → NO₂⁻ (Nitrosomonas) → NO₃⁻ (Nitrobacter). Solo en aerobiosis.' },
      { f: 'Desnitrificación', b: 'NO₃⁻ → NO₂⁻ → NO → N₂O → N₂, sin oxígeno (Pseudomonas, Paracoccus, Bacillus). Devuelve N a la atmósfera.' },
      { f: 'Anammox', b: 'NH₄⁺ + NO₂⁻ → N₂ + 2 H₂O, sin oxígeno; solo bacterias (Brocadiae). Elimina N en depuradoras.' },
      { f: 'DNRA', b: 'Reducción desasimilatoria de nitrato a amonio (NO₃⁻ → NO₂⁻ → NH₄⁺), sin O₂: conserva el nitrógeno.' },
      { f: 'Consecuencias del exceso de nitrógeno', b: 'Eutrofización, emisiones de N₂O, lluvia ácida y nitratos en acuíferos.' },
      { f: 'Reducción desasimilatoria de sulfato', b: 'SO₄²⁻ → H₂S por bacterias anaerobias estrictas como Desulfovibrio.' },
      { f: 'Oxidación del azufre', b: 'H₂S → S⁰ → SO₄²⁻ por quimiolitótrofos como Thiobacillus; acidifica el medio.' },
      { f: 'Dos rasgos del ciclo del fósforo', b: 'Es sedimentario, sin fase gaseosa, y el P apenas cambia de estado de oxidación (PO₄³⁻).' },
      { f: 'Bacterias PAO', b: 'Acumuladoras de polifosfato: captan P con O₂ y lo liberan sin O₂. Base de la eliminación biológica de P en depuradoras.' },
      { f: 'Solubilización de fosfatos', b: 'Bacterias que segregan ácidos orgánicos (cítrico, oxálico, glucurónico), bajan el pH y liberan fosfato soluble.' },
      { f: 'Oxidación y reducción del hierro', b: 'Oxidación Fe²⁺ → Fe³⁺ (Gallionella, Leptospirillum): precipita. Reducción Fe³⁺ → Fe²⁺ (Geobacter, Shewanella): se solubiliza.' },
      { f: 'Temperatura de la Tierra sin gases de efecto invernadero', b: 'Unos −18 °C (con ellos, 14–15 °C).' },
      { f: 'Por qué emiten metano los arrozales', b: 'La inundación crea anaerobiosis y las arqueas metanógenas degradan la materia orgánica a CH₄.' },
      { f: 'Técnica AWD', b: 'Humedecimiento y secado alterno de arrozales: airea el suelo, frena a las metanógenas y favorece a las metanótrofas; reduce el CH₄ a la mitad.' },
      { f: 'WFPS', b: 'Espacio poroso lleno de agua. Por encima del 60–80 % se disparan las emisiones de N₂O del suelo.' },
      { f: 'Regla de las 4R', b: 'Fertilizante con la fuente, la dosis, el momento y el lugar correctos.' },
      { f: 'Peso de la ganadería en las emisiones humanas', b: 'Alrededor del 14,5 %.' },
      { f: 'Microcistinas', b: 'Toxinas de cianobacterias de agua dulce: malestar gastrointestinal, daño hepático e incluso parálisis.' },
      { f: 'Bomba biológica de carbono', b: 'Parte del carbono que fija el fitoplancton se hunde a aguas profundas al morir o agregarse.' },
      { f: 'Riesgos del deshielo del permafrost', b: 'Liberación de CO₂ y CH₄ (retroalimentación) y reactivación de microbios antiguos, posibles patógenos o con resistencias.' },
    ],
    quiz: [
      { q: 'La nitrificación…', o: ['ocurre sin oxígeno', 'pasa de NH₄⁺ a NO₃⁻ y necesita O₂', 'produce N₂', 'la hacen los eucariotas'], a: 1 },
      { q: 'El anammox lo realizan…', o: ['arqueas', 'solo bacterias', 'hongos', 'plantas'], a: 1 },
      { q: '¿Qué proceso conserva el nitrógeno en el ecosistema?', o: ['Desnitrificación', 'DNRA', 'Anammox', 'Lixiviación'], a: 1 },
      { q: 'La metanogénesis la llevan a cabo…', o: ['bacterias aerobias', 'arqueas en anaerobiosis', 'cianobacterias', 'hongos'], a: 1 },
      { q: 'Desulfovibrio…', o: ['oxida H₂S a sulfato', 'reduce sulfato a H₂S', 'fija N₂', 'oxida Fe²⁺'], a: 1 },
      { q: '¿Qué ciclo NO tiene fase gaseosa?', o: ['Carbono', 'Nitrógeno', 'Fósforo', 'Azufre'], a: 2 },
      { q: 'Las bacterias PAO liberan fosfato cuando…', o: ['hay oxígeno', 'no hay oxígeno', 'hace frío', 'hay luz'], a: 1 },
      { q: 'Geobacter y Shewanella…', o: ['oxidan Fe²⁺', 'reducen Fe³⁺ a Fe²⁺', 'fijan CO₂ con luz', 'producen CH₄'], a: 1 },
      { q: 'En un suelo agrícola, ¿cuándo se disparan las emisiones de N₂O?', o: ['Suelo seco sin abonar', 'Tras abonar y con WFPS > 60–80 %', 'En invierno con heladas', 'Con riego por goteo'], a: 1 },
      { q: 'La técnica AWD en arrozales reduce sobre todo…', o: ['CO₂', 'CH₄', 'N₂O', 'SO₂'], a: 1 },
      { q: 'La mineralización transforma…', o: ['inorgánico en biomasa', 'orgánico en inorgánico', 'N₂ en NH₄⁺', 'sulfato en sulfuro'], a: 1 },
    ],
    order: [{ t: 'Desnitrificación', i: ['NO₃⁻', 'NO₂⁻', 'NO', 'N₂O', 'N₂'] }, { t: 'Nitrificación', i: ['NH₄⁺', 'NO₂⁻ (Nitrosomonas)', 'NO₃⁻ (Nitrobacter)'] }],
    match: [
      { t: 'Microorganismo y proceso', p: [['Rhizobium', 'Fijación de N₂'], ['Nitrosomonas', 'NH₄⁺ → NO₂⁻'], ['Desulfovibrio', 'SO₄²⁻ → H₂S'], ['Thiobacillus', 'S⁰ → SO₄²⁻'], ['Gallionella', 'Fe²⁺ → Fe³⁺'], ['Arqueas metanógenas', '→ CH₄']] },
      { t: 'Ambiente y gas', p: [['Arrozal inundado', 'CH₄'], ['Rumen', 'CH₄ entérico'], ['Campo abonado y encharcado', 'N₂O'], ['Permafrost que se deshiela', 'CO₂ y CH₄']] },
    ],
    prac: ['cicloGen', 'vf5'],
    links: [
      { t: 'MITECO · Ganadería extensiva y cambio climático', u: 'https://www.miteco.gob.es/content/dam/miteco/es/cambio-climatico/temas/impactos-vulnerabilidad-y-adaptacion/informe_ganaderia_extensiva_tcm30-435573.pdf', d: 'El informe citado en las diapositivas sobre la vulnerabilidad de la ganadería extensiva en España.' },
      { t: 'RTVE Lab · Salvar el Mar Menor', u: 'https://lab.rtve.es/las-claves/salvar-el-mar-menor-2019-12-10/', d: 'El reportaje enlazado en la diapositiva de la eutrofización del Mar Menor.' },
      { t: 'BBC Mundo · Microbios del permafrost', u: 'https://www.bbc.com/mundo/vert-earth-39851987', d: 'El artículo enlazado en la diapositiva del deshielo.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 6 (I) · CRECIMIENTO MICROBIANO                                   */
  /* ===================================================================== */
  const growthCurve = t => t < 2 ? 3 : t < 8 ? 3 + (t - 2) : t < 14 ? 9 : 9 - 0.35 * (t - 14);
  T.push({
    id: 'crecimiento', group: 't6', title: 'Tema 6 (I) · Crecimiento microbiano', short: '6.I · Crecimiento',
    src: 'Diapositivas del Tema 6, sesión 1 (Prof. Miguel Ángel Rodríguez González)',
    intro: R`Qué es crecer para un microorganismo, la <strong>fisión binaria</strong>, el <strong>tiempo de generación</strong> y las cuentas (N = N₀·2ⁿ con logaritmos), la <strong>curva de crecimiento</strong>, cómo se <strong>mide</strong> el crecimiento (y la gran anomalía del recuento en placa), el <strong>quimiostato</strong> y la depuradora, y los grupos según la temperatura.`,
    sheet: R`
# Crecer
- Aumento ordenado de **todos los componentes** → más masa → **más células** (fisión binaria o gemación)
- Cenocíticos (hongos filamentosos, actinomicetos): crece la colonia, no el nº de células → se mide **biomasa**
- Casi siempre estudiamos **poblaciones**, no células sueltas
# Fisión binaria
1. **Replicación** del cromosoma circular desde **oriC**, en ambas direcciones
2. **Segregación** de las copias mientras la célula se alarga
3. **División**: **FtsZ** (tipo tubulina) forma el **anillo Z** y recluta al **divisoma**; el sistema **Min** evita los polos
4. **Separación** en dos hijas idénticas
- *E. coli*: ciclo de **20 min** aunque replicar le lleva 40 (empieza nuevas rondas antes de acabar)
- Bacilos: pared nueva a lo largo (**MreB**, tipo actina) · cocos: solo desde el septo · gemación (levaduras, *Caulobacter*) · «letras chinas» (*Corynebacterium*)
# Tiempo de generación (g)
- Tiempo en duplicarse la población · *E. coli* ≈ **20 min** · mayoría 1–3 h · *M. tuberculosis* ≈ 15–20 h · suelo/océano: días
# Las cuentas
- **N = N₀ · 2ⁿ** · **n = t / g**
- **log N = log N₀ + 0,301 · n** (recta: cada generación suma 0,301)
- **n = (log N − log N₀) / 0,301** · **g = t / n**
? log (a·b) = log a + log b · log 2ⁿ = n · 0,301 · log 10ˣ = x
# Curva de crecimiento (cultivo cerrado, batch)
| Fase | Qué pasa |
|---|---|
| **Latencia** | Sin aumento neto; fabrican enzimas. Larga si cambian a medio pobre o están dañadas |
| **Exponencial** | Velocidad máxima, g mínimo; crecimiento equilibrado; **más sensibles a antimicrobianos** |
| **Estacionaria** | Se agota un nutriente o se acumulan tóxicos; divisiones = muertes; **antibióticos y endosporas** |
| **Muerte** | Caída exponencial (más lenta); crecimiento críptico |
! El frío **no mata**: alarga la latencia y el g
# Medir el crecimiento
| Método | Mide | Pega |
|---|---|---|
| Peso seco, análisis químico | Biomasa | Mucha biomasa, laborioso |
| **Turbidimetría** (DO) | Biomasa, rápida y no destructiva | Solo suspensiones; calibrar; DO < 0,5–0,7 |
| **Petroff-Hausser**, DAPI, citometría | Totales (vivas + muertas) | ≥ 10⁶ cél/ml |
| **Recuento en placa** | Viables cultivables (**ufc**) | 1–2 días; **30–300 colonias** |
| NMP, filtración (0,45 µm) | Viables en aguas | Estimación |
- **ufc/ml = n / (D × V)** · ej. 37 col. en 10⁻⁷ con 0,1 ml → 3,7 × 10⁹ ufc/ml
- **Gran anomalía**: microscopio **100–1000 veces** más que la placa (suelo: 10⁹ cél/g frente a 10⁷ ufc/g) → necesidades desconocidas, oligótrofos, dependencia de otros, viables no cultivables
# Quimiostato (cultivo continuo)
- Entra medio y sale cultivo al mismo ritmo · **D = F / V** · balance **dX/dt = µX − DX**
- Estado estacionario: **µ = D** · **g = 0,693 / D**
- Usos: imitar la naturaleza, producción continua, competencia, **depuradoras**
- EDAR: TRH = 1/D de horas → las nitrificantes se lavarían → se **recirculan fangos** (edad del fango de días)
# Temperatura
| Grupo | Óptima | Ejemplo |
|---|---|---|
| Psicrófilos | ≤ 15 °C | *Polaromonas vacuolata* |
| Psicrotolerantes | 20–40 (crecen a 0) | ***Listeria*** (nevera) |
| Mesófilos | 25–40 | *E. coli* (37) |
| Termófilos | 45–80 | *Geobacillus stearothermophilus* |
| Hipertermófilos | > 80 | *Pyrolobus fumarii* (106); *Methanopyrus* hasta 122 |
`,
    theory: [
      { t: 'Qué significa crecer', h: R`
<p>Para un microorganismo, crecer es un <strong>aumento ordenado de todos sus componentes</strong>, que lleva a más masa celular y, por fisión binaria o gemación, a <strong>más células</strong>. En los <strong>cenocíticos</strong> (hongos filamentosos, actinomicetos) aumenta el tamaño de la colonia, no el número de células.</p>
<div class="two">
<div class="note"><p><strong>Nivel celular:</strong> el ciclo celular: replicación y segregación del cromosoma, síntesis de envueltas y división.</p></div>
<div class="note"><p><strong>Nivel poblacional:</strong> la cinética del crecimiento y los factores ambientales que cambian el tiempo de generación.</p></div>
</div>
<p>En microbiología casi siempre se estudian <strong>poblaciones</strong>: una célula sola es demasiado pequeña para seguirla.</p>` },
      { t: 'El ciclo celular: fisión binaria', h: R`
<ol>
<li><strong>Replicación:</strong> el cromosoma circular se replica de forma semiconservativa desde un único origen (<strong>oriC</strong>) en las dos direcciones.</li>
<li><strong>Segregación:</strong> las dos copias se separan hacia cada mitad de la célula mientras esta se alarga.</li>
<li><strong>División:</strong> la proteína <strong>FtsZ</strong> (parecida a la tubulina) forma un anillo en el centro (<strong>anillo Z</strong>) y recluta al <strong>divisoma</strong>, que fabrica pared y membrana nuevas en el septo. El <strong>sistema Min</strong> impide que el anillo se forme en los polos.</li>
<li><strong>Separación:</strong> el septo se completa y quedan dos hijas genéticamente idénticas.</li>
</ol>
<div class="key"><p>En condiciones óptimas <em>E. coli</em> se divide cada <strong>20 min</strong>, aunque replicar su cromosoma le lleva unos <strong>40</strong>: empieza nuevas rondas de replicación antes de terminar la anterior.</p></div>
<h3>No todas crecen igual</h3>
<ul>
<li><strong>Bacilos:</strong> la pared nueva se inserta en muchos puntos a lo largo del cilindro (dirigido por <strong>MreB</strong>, parecida a la actina) y se alargan antes de dividirse.</li>
<li><strong>Cocos:</strong> crecen solo desde el septo; el plano de las divisiones sucesivas da cadenas, racimos, tétradas…</li>
<li><strong>Gemación:</strong> la hija sale como una yema, más pequeña (levaduras como <em>Saccharomyces cerevisiae</em>; bacterias como <em>Caulobacter</em> e <em>Hyphomicrobium</em>).</li>
<li>Casos peculiares: división «en chasquido» de <em>Corynebacterium</em> (agrupaciones en V o en «letras chinas») y ramificaciones de los actinomicetos.</li>
</ul>
<div class="ojo"><p>En microorganismos filamentosos o que forman agregados no se pueden contar células: se mide <strong>biomasa</strong>.</p></div>` },
      { t: 'Velocidad, tiempo de generación y crecimiento exponencial', h: R`
<ul>
<li><strong>Velocidad de crecimiento:</strong> cambio en el número de células o en la biomasa por unidad de tiempo.</li>
<li><strong>Tiempo de generación (g)</strong> o de duplicación: lo que tarda una célula en dar dos, es decir, en duplicarse la población.</li>
<li><strong>Crecimiento exponencial:</strong> la población se duplica en cada intervalo constante (cada g).</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Microorganismo</th><th>Tiempo de generación</th></tr></thead><tbody>
<tr><td><em>Escherichia coli</em> (laboratorio)</td><td class="num">≈ 20 min</td></tr>
<tr><td>Mayoría de bacterias en medio de cultivo</td><td class="num">1–3 h</td></tr>
<tr><td><em>Mycobacterium tuberculosis</em></td><td class="num">≈ 15–20 h</td></tr>
<tr><td>Bacterias del suelo o del océano</td><td class="num">Días o más</td></tr>
</tbody></table></div>
<p>Depende de la especie (genética) y de las condiciones: nutrientes, temperatura, pH, oxígeno y agua disponible.</p>` },
      { t: 'Las matemáticas, paso a paso', h: R`
<h3>Paso 1 · De la fisión binaria a N = N₀ · 2ⁿ</h3>
<p>1 célula → 2 → 4 → 8: cada generación multiplica por 2. Tras n generaciones hay 2ⁿ (tras 10, 2¹⁰ = 1024). Si se parte de N₀ células, cada una hace lo mismo:</p>
<div class="key"><p><strong>N = N₀ · 2ⁿ</strong> &nbsp;·&nbsp; N: células en el tiempo t; N₀: células al principio; n: generaciones. &nbsp; <strong>n = t / g</strong></p></div>
<h3>Paso 2 · ¿Por qué logaritmos?</h3>
<p>Porque pasar de 10³ a 10⁹ células no cabe en un eje normal y multiplicar por 2 una y otra vez da una curva difícil de leer. Tres reglas (base 10):</p>
<ul>
<li><strong>log 10ˣ = x</strong>: el logaritmo cuenta órdenes de magnitud (log 10⁶ = 6).</li>
<li><strong>log (a · b) = log a + log b</strong>: log (5 × 10⁷) = 0,699 + 7 = 7,699.</li>
<li><strong>log aⁿ = n · log a</strong>: log 2ⁿ = n · 0,301.</li>
</ul>
<p>Aplicadas a N = N₀ · 2ⁿ:</p>
<div class="key"><p><strong>log N = log N₀ + 0,301 · n</strong> — la ecuación de una recta: cada generación suma 0,301 al logaritmo. Por eso, en escala logarítmica, la fase exponencial es una <strong>línea recta</strong>.</p></div>
<h3>Paso 3 · Despejar n y calcular g</h3>
<p><strong>n = (log N − log N₀) / 0,301</strong> &nbsp; y &nbsp; <strong>g = t / n</strong></p>
<div class="ej"><p>N₀ = 5 × 10⁷ células/ml, N = 10⁸ células/ml, t = 2 h. log 10⁸ = 8; log (5 × 10⁷) = 7,699. n = (8 − 7,699) / 0,301 = <strong>1</strong> generación → g = 2 h / 1 = <strong>2 h</strong>.</p></div>
<div class="ej"><p><strong>La leche fuera de la nevera:</strong> N₀ = 10 bacterias, g = 20 min. A las 2 h: n = 120/20 = 6 → 10 · 2⁶ = <strong>640</strong>. A las 4 h: n = 12 → 10 · 2¹² ≈ <strong>4,1 × 10⁴</strong>. A las 8 h: n = 24 → 10 · 2²⁴ ≈ <strong>1,7 × 10⁸</strong>. ¿A las 24 h 10²²? No: antes llega la fase estacionaria.</p></div>` },
      { t: 'La curva de crecimiento (cultivo cerrado)', h: R`
<p><strong>Cultivo discontinuo (batch):</strong> recipiente cerrado al que no se añaden nutrientes ni del que se quitan residuos.</p>
<div data-w="plot" data-id="curva"></div>
<div class="tw"><table class="t"><thead><tr><th>Fase</th><th>Velocidad</th><th>Qué pasa</th></tr></thead><tbody>
<tr><td><strong>Latencia</strong></td><td>dN/dt = 0</td><td>Sin aumento neto: las células fabrican las enzimas y componentes que les faltan. Es <strong>larga</strong> si vienen de un medio rico a uno pobre, si están dañadas o envejecidas; casi desaparece si se pasan en fase exponencial al mismo medio.</td></tr>
<tr><td><strong>Exponencial</strong></td><td>dN/dt = µN</td><td>Velocidad máxima y constante (g mínimo). Crecimiento <strong>equilibrado</strong>: todo aumenta al mismo ritmo. Células más homogéneas y <strong>más sensibles a los antimicrobianos</strong>.</td></tr>
<tr><td><strong>Estacionaria</strong></td><td>dN/dt = 0</td><td>Se agota un nutriente esencial o se acumulan residuos tóxicos: <strong>divisiones = muertes</strong>. Metabolismo secundario: se producen <strong>antibióticos</strong> y se forman <strong>endosporas</strong>.</td></tr>
<tr><td><strong>Muerte</strong></td><td>dN/dt = −k<sub>d</sub>·N</td><td>Las viables bajan de forma exponencial, más despacio que el crecimiento; puede haber <strong>crecimiento críptico</strong> a costa de las que mueren.</td></tr>
</tbody></table></div>
<div class="mnemo"><p>«<strong>L-E-E-M</strong>»: <strong>L</strong>atencia (se prepara), <strong>E</strong>xponencial (se dispara), <strong>E</strong>stacionaria (se para), <strong>M</strong>uerte (se acaba).</p></div>
<div class="key"><p>El crecimiento exponencial solo dura mientras hay recursos: en un sistema cerrado siempre llega la estacionaria. <strong>El frío no mata</strong>: alarga la latencia y el tiempo de generación (por eso la leche dura más en la nevera).</p></div>` },
      { t: 'Cómo se mide el crecimiento', h: R`
<div class="tw"><table class="t"><thead><tr><th>Método</th><th>Mide</th><th>Cómo</th><th>Ventaja</th><th>Limitación</th></tr></thead><tbody>
<tr><td>Peso seco</td><td>Biomasa</td><td>Centrifugar, secar y pesar</td><td>Directo; vale con hongos filamentosos y agregados</td><td>Necesita mucha biomasa</td></tr>
<tr><td>Análisis químico</td><td>Biomasa</td><td>Proteína, ADN o N total</td><td>Proporcional a la biomasa</td><td>Laborioso</td></tr>
<tr><td>Turbidimetría</td><td>Biomasa</td><td>Espectrofotómetro o nefelómetro (DO)</td><td>Rápida, no destructiva, en tiempo real</td><td>Solo suspensiones homogéneas; hay que calibrar</td></tr>
<tr><td>Recuento directo</td><td>Vivas y muertas</td><td>Cámara de Petroff-Hausser, fluorescencia, citometría</td><td>Rápido; también las no cultivables</td><td>No distingue vivas de muertas; ≥ 10⁶ células/ml</td></tr>
<tr><td>Recuento en placa</td><td>Solo cultivables</td><td>Diluciones seriadas y siembra: ufc/ml</td><td>Solo cuenta células capaces de dividirse</td><td>1–2 días; solo cultivables</td></tr>
<tr><td>NMP y filtración</td><td>Solo cultivables</td><td>Tubos en serie (NMP); filtro de 0,45 µm</td><td>Muestras con pocos microorganismos (aguas)</td><td>NMP: estimación estadística</td></tr>
</tbody></table></div>
<h3>Turbidimetría</h3>
<ul>
<li><strong>Espectrofotómetro:</strong> a menos luz transmitida (más absorbancia, DO), más células. <strong>Nefelómetro:</strong> a más luz dispersada (a 90°), más células.</li>
<li>La DO es proporcional al número de células solo en un intervalo (≈ DO &lt; 0,5–0,7): por encima, <strong>diluir</strong>.</li>
<li>Necesita una <strong>curva de calibrado</strong> (DO frente a ufc) para cada microorganismo y condición.</li>
<li>No sirve con agregados, filamentos o medios turbios, y no distingue vivas de muertas.</li>
</ul>
<h3>Cámara de Petroff-Hausser</h3>
<div class="ej"><p>Media de <strong>12 células</strong> por cuadro grande × 25 cuadros = 300 células/mm² → profundidad 0,02 mm (× 50) = 1,5 × 10⁴ células/mm³ → × 1000 mm³/ml = <strong>1,5 × 10⁷ células/ml</strong>.</p></div>
<p>Limitaciones: no distingue vivas de muertas, necesita ≥ 10⁶ células/ml y las bacterias móviles o muy pequeñas cuestan de contar. Alternativas: fluorescencia con <strong>DAPI</strong> o kits vivo/muerto y <strong>citometría de flujo</strong> (muy usadas en aguas y suelos).</p>
<h3>Recuento de viables en placa</h3>
<div class="key"><p><strong>ufc/ml = n / (D × V)</strong> &nbsp;·&nbsp; n: colonias; D: dilución sembrada; V: volumen sembrado (ml).</p></div>
<div class="ej"><p>37 colonias en la dilución 10⁻⁷ sembrando 0,1 ml: 37 / (10⁻⁷ × 0,1) = <strong>3,7 × 10⁹ ufc/ml</strong>.</p></div>
<ul>
<li>Solo valen las placas con <strong>30–300 colonias</strong> (con menos el error estadístico es grande; con más se fusionan).</li>
<li>Siembra en superficie: 0,1 ml con asa de Drigalski.</li>
<li>Se dice <strong>ufc</strong> (unidades formadoras de colonias) porque una colonia puede venir de una célula o de un agregado.</li>
</ul>
<h3>La gran anomalía del recuento en placa</h3>
<p>En muestras ambientales, el recuento al microscopio es <strong>100–1000 veces mayor</strong> que en placa (suelo agrícola: ≈ 10⁹ células/g al microscopio frente a ≈ 10⁷ ufc/g en agar nutritivo). Causas:</p>
<ul>
<li><strong>Necesidades desconocidas:</strong> nutrientes, factores de crecimiento o condiciones (O₂, pH) que el medio no reproduce.</li>
<li><strong>Crecimiento muy lento:</strong> oligótrofos adaptados a muy pocos nutrientes.</li>
<li><strong>Dependencia de otros:</strong> necesitan metabolitos o señales de otros microorganismos.</li>
<li><strong>Latencia:</strong> células viables pero no cultivables.</li>
</ul>` },
      { t: 'Cultivo continuo: el quimiostato', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Discontinuo (batch)</th><th>Continuo (quimiostato)</th></tr></thead><tbody>
<tr><td>Sistema</td><td>Cerrado: no entra ni sale nada</td><td>Abierto: entra medio fresco y sale cultivo al mismo ritmo</td></tr>
<tr><td>Nutrientes y residuos</td><td>Se agotan y se acumulan</td><td>Se renuevan continuamente</td></tr>
<tr><td>Fases</td><td>Latencia, exponencial, estacionaria y muerte</td><td>Estado estacionario: densidad y velocidad constantes</td></tr>
<tr><td>Velocidad</td><td>Máxima solo en la exponencial, poco tiempo</td><td>La fija el experimentador con la tasa de dilución</td></tr>
<tr><td>Duración</td><td>Horas o días</td><td>Semanas o meses</td></tr>
</tbody></table></div>
<ul>
<li><strong>Tasa de dilución: D = F / V</strong> (h⁻¹), F: flujo de medio (ml/h), V: volumen. Es la fracción del volumen que se renueva cada hora.</li>
<li><strong>Balance de células:</strong> dX/dt = µ·X − D·X (lo que crece menos lo que se lava).</li>
<li><strong>Estado estacionario:</strong> <strong>µ = D</strong>: la velocidad específica de crecimiento iguala a la de dilución.</li>
<li>Al fijar D se fija el tiempo de generación: <strong>g = ln 2 / µ = 0,693 / D</strong>.</li>
</ul>
<div class="key"><p>El cultivo continuo «congela» a la población en crecimiento equilibrado el tiempo que se quiera.</p></div>
<h3>Para qué sirve</h3>
<ul>
<li><strong>Estudiar a los microorganismos como viven en la naturaleza:</strong> despacio y con pocos nutrientes.</li>
<li><strong>Producir de forma continua</strong> biomasa, enzimas o metabolitos.</li>
<li><strong>Ver quién gana la competencia:</strong> con un nutriente limitante gana la especie que crece mejor con menos sustrato (enriquecimiento, Tema 7).</li>
<li><strong>Diseñar depuradoras:</strong> el reactor de una EDAR o un digestor de biogás son cultivos continuos.</li>
</ul>
<div class="eco"><p><strong>El reactor biológico de una depuradora:</strong> el agua pasa por el reactor en horas (tiempo de residencia hidráulico, <strong>TRH = 1/D</strong>), pero las bacterias <strong>nitrificantes</strong> crecen muy despacio: se «lavarían» y el amonio saldría sin tratar. Solución: <strong>recircular los fangos</strong> del decantador al reactor, de modo que la biomasa se queda días o semanas (<strong>edad del fango</strong>) aunque el agua solo esté unas horas.</p></div>` },
      { t: 'La temperatura: valores cardinales', h: R`
<p>Cada microorganismo tiene una temperatura <strong>mínima</strong>, <strong>óptima</strong> y <strong>máxima</strong>. Por debajo de la mínima la membrana se vuelve rígida y el transporte se ralentiza; por encima de la máxima, las proteínas se desnaturalizan y la membrana se vuelve demasiado fluida.</p>
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Óptima</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Psicrófilos</td><td class="num">≤ 15 °C</td><td><em>Polaromonas vacuolata</em> (4 °C), hielo marino</td></tr>
<tr><td>Psicrotolerantes</td><td class="num">20–40 °C (crecen a 0 °C)</td><td><em>Listeria</em>: crece en la nevera</td></tr>
<tr><td>Mesófilos</td><td class="num">25–40 °C</td><td><em>Escherichia coli</em> (37 °C)</td></tr>
<tr><td>Termófilos</td><td class="num">45–80 °C</td><td><em>Geobacillus stearothermophilus</em> (60 °C)</td></tr>
<tr><td>Hipertermófilos</td><td class="num">&gt; 80 °C</td><td><em>Pyrolobus fumarii</em> (106 °C); <em>Methanopyrus kandleri</em> crece hasta 122 °C</td></tr>
</tbody></table></div>
<div class="ojo"><p>Refrigerar a 4 °C frena a los mesófilos patógenos, pero <strong>no a los psicrotolerantes</strong> como <em>Listeria</em>. Los intervalos de esta tabla son los del Tema 6; en el Tema 2 se daban otros límites (psicrófilos 0–10, mesófilos 10–45 °C): la idea es la misma.</p></div>` },
    ],
    plots: {
      curva: { fns: [{ f: growthCurve, lbl: 'log nº de células viables' }], x: [0, 20], y: [2, 10], xstep: 2, h: 280, xl: 'tiempo (h)', yl: 'log células/ml',
        alt: 'Curva de crecimiento: plana en latencia hasta las 2 h, recta ascendente en fase exponencial hasta las 8 h, meseta en fase estacionaria hasta las 14 h y descenso lento en fase de muerte' },
    },
    map: { t: 'Crecimiento microbiano', c: [
      { t: 'Célula', c: [{ t: 'Fisión binaria: oriC, FtsZ, Min' }, { t: 'Gemación' }] },
      { t: 'Población', c: [{ t: 'g: E. coli 20 min' }, { t: 'N = N₀·2ⁿ' }, { t: 'log N = log N₀ + 0,301·n' }] },
      { t: 'Curva', c: [{ t: 'Latencia' }, { t: 'Exponencial' }, { t: 'Estacionaria' }, { t: 'Muerte' }] },
      { t: 'Medida', c: [{ t: 'Biomasa: peso seco, DO' }, { t: 'Totales: Petroff-Hausser' }, { t: 'Viables: placa (ufc), NMP' }, { t: 'Gran anomalía' }] },
      { t: 'Quimiostato', c: [{ t: 'D = F/V' }, { t: 'µ = D' }, { t: 'Depuradora: recirculación de fangos' }] },
      { t: 'Temperatura', c: [{ t: 'Psicrófilos … hipertermófilos' }, { t: 'Listeria: psicrotolerante' }] },
    ] },
    cards: [
      { f: 'Qué es crecer para un microorganismo', b: 'Aumento ordenado de todos sus componentes, que lleva a más masa y más células.' },
      { f: 'Proteína del anillo Z', b: 'FtsZ (parecida a la tubulina): forma un anillo en el centro y recluta al divisoma.' },
      { f: 'Sistema Min', b: 'Impide que el anillo Z se forme en los polos de la célula.' },
      { f: 'MreB', b: 'Proteína parecida a la actina que dirige la inserción de pared a lo largo de los bacilos.' },
      { f: '¿Cómo se divide E. coli cada 20 min si replicar le lleva 40?', b: 'Inicia nuevas rondas de replicación antes de terminar la anterior.' },
      { f: 'Tiempo de generación', b: 'Tiempo que tarda la población en duplicarse. E. coli ≈ 20 min; mayoría 1–3 h; M. tuberculosis ≈ 15–20 h.' },
      { f: 'Ecuación del crecimiento exponencial', b: 'N = N₀ · 2ⁿ, con n = t/g. En logaritmos: log N = log N₀ + 0,301·n.' },
      { f: 'Cómo calcular el número de generaciones', b: 'n = (log N − log N₀) / 0,301.' },
      { f: '¿Por qué la fase exponencial es una recta en escala logarítmica?', b: 'Porque log N = log N₀ + 0,301·n: cada generación suma siempre 0,301.' },
      { f: 'Fase de latencia', b: 'Sin aumento neto; las células sintetizan lo que les falta. Larga si pasan de medio rico a pobre o están dañadas.' },
      { f: 'Fase exponencial', b: 'Velocidad máxima y constante, crecimiento equilibrado, células más sensibles a los antimicrobianos.' },
      { f: 'Fase estacionaria', b: 'Nutriente agotado o tóxicos acumulados: divisiones = muertes. Metabolismo secundario: antibióticos y endosporas.' },
      { f: '¿El frío mata a las bacterias?', b: 'No: alarga la latencia y el tiempo de generación.' },
      { f: 'Turbidimetría: límites', b: 'Solo suspensiones homogéneas, hay que calibrar, DO lineal solo hasta ≈ 0,5–0,7 y no distingue vivas de muertas.' },
      { f: 'Cámara de Petroff-Hausser', b: 'Recuento directo al microscopio: rápido, pero cuenta vivas y muertas y necesita ≥ 10⁶ células/ml.' },
      { f: 'Fórmula del recuento en placa', b: 'ufc/ml = n / (D × V). Solo placas con 30–300 colonias.' },
      { f: '¿Por qué ufc y no células?', b: 'Porque una colonia puede salir de una célula o de un agregado.' },
      { f: 'La gran anomalía del recuento en placa', b: 'El recuento al microscopio es 100–1000 veces mayor que en placa: necesidades desconocidas, oligótrofos lentos, dependencia de otros, viables no cultivables.' },
      { f: 'Tasa de dilución', b: 'D = F/V: fracción del volumen del quimiostato que se renueva por hora.' },
      { f: 'Estado estacionario del quimiostato', b: 'µ = D: la velocidad de crecimiento iguala a la de dilución. g = 0,693/D.' },
      { f: '¿Por qué se recirculan fangos en una depuradora?', b: 'Porque las nitrificantes crecen más despacio de lo que tarda el agua en pasar (TRH = 1/D) y se lavarían; así la biomasa se queda días o semanas.' },
      { f: 'Psicrotolerante típico de la nevera', b: 'Listeria: óptima de 20–40 °C pero crece a 0 °C.' },
      { f: 'Hipertermófilo récord', b: 'Methanopyrus kandleri, que crece hasta 122 °C (Pyrolobus fumarii: óptima 106 °C).' },
    ],
    quiz: [
      { q: 'Partes de 100 bacterias con g = 30 min. ¿Cuántas habrá a las 2 h?', o: ['400', '800', '1600', '3200'], a: 2, w: 'n = 120/30 = 4; 100 · 2⁴ = 1600.' },
      { q: 'En la fase exponencial, en escala logarítmica, la curva es…', o: ['una exponencial', 'una recta', 'una meseta', 'una parábola'], a: 1 },
      { q: 'Se producen antibióticos y se forman endosporas en la fase…', o: ['de latencia', 'exponencial', 'estacionaria', 'de muerte'], a: 2 },
      { q: 'Las células son más sensibles a los antimicrobianos en la fase…', o: ['de latencia', 'exponencial', 'estacionaria', 'de muerte'], a: 1 },
      { q: '45 colonias en la dilución 10⁻⁶ sembrando 0,1 ml dan…', o: ['4,5 × 10⁶ ufc/ml', '4,5 × 10⁸ ufc/ml', '4,5 × 10⁵ ufc/ml', '4,5 × 10⁷ ufc/ml'], a: 1, w: '45 / (10⁻⁶ × 0,1) = 4,5 × 10⁸.' },
      { q: '¿Qué método cuenta también las células no cultivables?', o: ['Recuento en placa', 'NMP', 'Recuento directo al microscopio', 'Filtración y siembra'], a: 2 },
      { q: 'Una placa con 520 colonias…', o: ['se cuenta igual', 'no vale: se fusionan las colonias', 'se multiplica por 10', 'indica contaminación'], a: 1 },
      { q: 'En un quimiostato en estado estacionario…', o: ['µ > D', 'µ = D', 'µ < D', 'no hay crecimiento'], a: 1 },
      { q: 'La proteína FtsZ…', o: ['replica el ADN', 'forma el anillo de división', 'da forma de bacilo', 'impide la división en los polos'], a: 1 },
      { q: 'Listeria crece en la nevera porque es…', o: ['psicrófila estricta', 'psicrotolerante', 'termófila', 'mesófila estricta'], a: 1 },
      { q: 'El recuento al microscopio de un suelo suele ser, respecto al de placa…', o: ['igual', '10 veces menor', '100–1000 veces mayor', '10⁶ veces mayor'], a: 2 },
    ],
    order: [{ t: 'Fases de la curva de crecimiento', i: ['Latencia', 'Exponencial', 'Estacionaria', 'Muerte'] },
      { t: 'Fisión binaria', i: ['Replicación desde oriC', 'Segregación de las copias', 'Anillo Z (FtsZ) y divisoma', 'Separación de las hijas'] }],
    match: [{ t: 'Método y qué mide', p: [['Peso seco', 'Biomasa'], ['Turbidimetría', 'Biomasa (DO)'], ['Petroff-Hausser', 'Células totales'], ['Recuento en placa', 'Viables cultivables'], ['Filtración 0,45 µm', 'Viables en aguas']] }],
    ex: [
      { id: 'c1', set: 'Problemas de crecimiento', n: '1', t: 'Tiempo de generación', lvl: 1,
        q: R`Un cultivo pasa de <strong>2 × 10³</strong> a <strong>6,4 × 10⁴</strong> células/ml en <strong>100 min</strong> de fase exponencial. Calcula el número de generaciones y el tiempo de generación.`,
        hint: 'n = (log N − log N₀) / 0,301 y g = t / n.',
        s: ['log N₀ = log 2 + 3 = 0,301 + 3 = 3,301.', 'log N = log 6,4 + 4 = 0,806 + 4 = 4,806.', 'n = (4,806 − 3,301) / 0,301 = 1,505 / 0,301 = <strong>5 generaciones</strong> (comprobación: 6,4 × 10⁴ / 2 × 10³ = 32 = 2⁵).', 'g = t / n = 100 / 5 = <strong>20 min</strong>.'],
        a: 'n = 5; g = 20 min.' },
      { id: 'c2', set: 'Problemas de crecimiento', n: '2', t: '¿Cuántas habrá?', lvl: 1,
        q: R`Un alimento se contamina con <strong>50 bacterias</strong> que se dividen cada <strong>40 min</strong>. ¿Cuántas habrá a las <strong>6 h</strong> si siguen en fase exponencial?`,
        hint: 'Primero n = t / g con t en minutos.',
        s: ['t = 6 h = 360 min → n = 360 / 40 = 9 generaciones.', 'N = N₀ · 2ⁿ = 50 · 2⁹ = 50 · 512 = <strong>25 600</strong> bacterias (≈ 2,6 × 10⁴).', 'Con logaritmos: log N = log 50 + 9 · 0,301 = 1,699 + 2,709 = 4,408 → N = 10⁴·⁴⁰⁸ ≈ 2,56 × 10⁴.'],
        a: '25 600 bacterias.' },
      { id: 'c3', set: 'Problemas de crecimiento', n: '3', t: 'Recuento en placa', lvl: 1,
        q: R`De una muestra de suelo (1 g en 9 ml) se hacen diluciones decimales y se siembran 0,1 ml. Las placas dan: 10⁻⁴ → incontables; 10⁻⁵ → <strong>168</strong> colonias; 10⁻⁶ → <strong>15</strong> colonias. ¿Cuántas ufc/g tiene el suelo?`,
        hint: 'Solo vale la placa con 30–300 colonias.',
        s: ['Solo sirve la placa de 10⁻⁵ (168 colonias, entre 30 y 300); la de 10⁻⁶ tiene menos de 30.', 'ufc/g = n / (D × V) = 168 / (10⁻⁵ × 0,1) = 168 / 10⁻⁶ = <strong>1,68 × 10⁸ ufc/g</strong>.', '(La primera suspensión 1 g + 9 ml ya es la dilución 10⁻¹, que va incluida en la cuenta de diluciones.)'],
        a: '1,68 × 10⁸ ufc/g.' },
      { id: 'c4', set: 'Problemas de crecimiento', n: '4', t: 'Petroff-Hausser', lvl: 2,
        q: R`En una cámara de Petroff-Hausser (25 cuadros = 1 mm², profundidad 0,02 mm) cuentas una media de <strong>8 células</strong> por cuadro grande. ¿Cuántas células/ml hay? ¿Por qué el recuento en placa de la misma muestra puede salir menor?`,
        hint: '× 25 → por mm²; × 50 → por mm³; × 1000 → por ml.',
        s: ['8 × 25 = 200 células/mm².', '200 × 50 (1 / 0,02 mm) = 10⁴ células/mm³.', '10⁴ × 1000 = <strong>10⁷ células/ml</strong>.', 'La placa sale menor porque el microscopio cuenta también las <strong>muertas</strong> y las <strong>no cultivables</strong>, y en la placa un agregado da una sola colonia.'],
        a: '10⁷ células/ml.' },
      { id: 'c5', set: 'Problemas de crecimiento', n: '5', t: 'Quimiostato', lvl: 2,
        q: R`Un quimiostato de <strong>2 l</strong> recibe <strong>500 ml/h</strong> de medio. Calcula la tasa de dilución, la velocidad de crecimiento en estado estacionario y el tiempo de generación. ¿Qué pasa si subes el flujo por encima de lo que la bacteria puede crecer?`,
        hint: 'D = F / V; en estado estacionario µ = D; g = 0,693 / D.',
        s: ['D = F / V = 0,5 l/h / 2 l = <strong>0,25 h⁻¹</strong>.', 'En estado estacionario µ = D = <strong>0,25 h⁻¹</strong>.', 'g = 0,693 / 0,25 = <strong>2,77 h</strong> (≈ 2 h 46 min).', 'Si D supera la velocidad máxima de crecimiento, se lavan más células de las que se forman y el cultivo se <strong>lava</strong> (desaparece): es lo que les pasaría a las nitrificantes de una depuradora sin recirculación de fangos.'],
        a: 'D = µ = 0,25 h⁻¹; g ≈ 2,8 h.' },
    ],
    prac: ['creci', 'ufcGen', 'vf6'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 6 (II) · CONTROL DEL CRECIMIENTO: MÉTODOS FÍSICOS Y QUÍMICOS     */
  /* ===================================================================== */
  T.push({
    id: 'control', group: 't6', title: 'Tema 6 (II) · Control del crecimiento: muerte, métodos físicos y químicos', short: '6.II · Control del crecimiento',
    src: 'Diapositivas del Tema 6, sesiones 2 y 3 (Prof. Miguel Ángel Rodríguez González)',
    intro: R`La <strong>cinética de muerte</strong> (los microbios no mueren todos a la vez) y los valores <strong>D, z y F</strong>, la diferencia entre esterilizar, desinfectar y antisepsia, los <strong>métodos físicos</strong> (calor húmedo y seco, filtración, radiaciones) y los <strong>agentes químicos</strong> (desinfectantes, antisépticos y esterilizantes químicos).`,
    sheet: R`
# Cinética de muerte
- Exponencial (1.er orden): **N = N₀ · e⁻ᵏᵗ** · en log, recta: **log N = log N₀ − t / D**
- **Valor D**: tiempo (a una T o dosis) que mata el **90 %** = baja un orden de magnitud
- **Valor z**: subida de T que divide D **entre 10** (endosporas ≈ **10 °C**)
- **Valor F**: tiempo equivalente a 121 °C · conservas: **12D** de *C. botulinum* (D₁₂₁ ≈ 0,2 min → F₀ ≈ 2,5–3 min)
- Nº de reducciones = **log N₀ − log N final** · tiempo = **nº × D**
- Eficacia: carga inicial · tipo (**esporas ≫ vegetativas**; estacionaria > exponencial) · entorno (materia orgánica, grasa, pH)
! Doble de bacterias **no** es doble de tiempo: solo log 2 ≈ 0,3 D más
# Autoclave: por qué 121 °C 15–20 min
- 10⁶ esporas, D₁₂₁ = 1,5 min, objetivo 10⁻⁶ → **12 reducciones** × 1,5 = **18 min**
- A 111 °C (z = 10): D = 15 min → 180 min
# Vocabulario
- **Esterilización**: todo, **incluidas esporas** (objetos, medios)
- **Desinfección**: patógenos vegetativos, no siempre esporas (objetos)
- **Antisepsia**: química sobre **piel y mucosas**
- **Higienización**: hasta niveles seguros (superficies de alimentos)
- **Quimioterapia**: dentro del hospedador
- **-cida** mata · **-stático** frena mientras está presente
# Métodos físicos
| Método | Mecanismo | Condiciones | Para |
|---|---|---|---|
| **Calor húmedo** (autoclave) | Desnaturaliza proteínas, funde membranas | **121 °C, 15–20 min**; glucosa 115 °C 30 min | Medios, material, residuos |
| **Calor seco** | Oxida | Horno **160–170 °C, 2–3 h** · flameado · incineración > 800 °C | Vidrio, metal, aceites, asas |
| **Filtración** | Retiene (no mata) | **0,22 µm**; HEPA (99,97 % de 0,3 µm) | Líquidos termolábiles |
| **Ionizantes** (γ, X, e⁻) | Rompen ADN, radicales | **25 kGy** | Plástico envasado, especias |
| **UV** | **Dímeros de timina** | **253,7 nm** (ADN absorbe a 260) | Superficies, aire, agua clara |
- Calor húmedo actúa a menos T que el seco (el agua rompe los puentes de H)
| Tratamiento | Condiciones | ¿Esteriliza? |
|---|---|---|
| Ebullición | 100 °C, 10–30 min | No |
| **Tindalización** | 100 °C 30 min, 3 días | Casi siempre |
| Pasteurización LTLT | **63 °C, 30 min** | No |
| Pasteurización HTST | **72 °C, 15 s** | No |
| **UHT** | **135–150 °C, 2–5 s** | Esterilización comercial |
- UV: **no atraviesa** vidrio, plástico, papel ni agua turbia
# Agentes químicos
| Grupo | Ejemplo | ¿Esporas? |
|---|---|---|
| Alcoholes | Etanol **70 %** (mejor que 96) | No |
| Halógenos | Lejía, povidona yodada | A dosis altas |
| Fenoles | Fenol, triclosán (Lister) | No |
| Amonios cuaternarios | Benzalconio | No |
| Biguanidas | Clorhexidina | No |
| Metales | Ag, Cu | No |
| **Aldehídos** | Glutaraldehído 2 %, formaldehído | **Sí** |
| **Peróxidos** | H₂O₂, ácido peracético | **Sí** |
| **Gases** | **Óxido de etileno** | **Sí** |
- Resistencia: **priones > endosporas > micobacterias > virus sin envoltura** > hongos > bacterias vegetativas > virus con envoltura
- Evaluación: coeficiente fenol, CMI/CMB, normas UNE-EN
`,
    theory: [
      { t: 'Cinética de muerte microbiana', h: R`
<p>Los microorganismos <strong>no mueren todos a la vez</strong>: la muerte sigue una cinética <strong>exponencial (de primer orden)</strong>, N = N₀ · e⁻ᵏᵗ, que en escala logarítmica es una recta de pendiente −1/D:</p>
<div class="key"><p><strong>log N = log N₀ − t / D</strong> &nbsp;·&nbsp; <strong>Valor D</strong> (tiempo de reducción decimal): tiempo, a una temperatura o dosis determinada, necesario para matar el <strong>90 %</strong> de la población, es decir, para reducirla <strong>un orden de magnitud</strong>.</p></div>
<div data-w="plot" data-id="muerte"></div>
<div class="ej"><p>D₁₂₁ = 1,5 min → en 1,5 min queda 1 de cada 10; en 3 min, 1 de cada 100.</p></div>
<h3>Valores z y F</h3>
<ul>
<li><strong>D depende de la temperatura:</strong> la misma población necesita ≈ 40 min a 50 °C, ≈ 12 min a 60 °C y ≈ 3 min a 70 °C para reducirse un 90 %.</li>
<li><strong>Valor z:</strong> aumento de temperatura que <strong>reduce D diez veces</strong>. Para las endosporas, ≈ <strong>10 °C</strong>: subir 10 °C acorta el tratamiento diez veces.</li>
<li><strong>Valor F:</strong> tiempo total equivalente a 121 °C que recibe un producto. En conservas se exige el <strong>criterio 12D</strong>: reducir 12 órdenes de magnitud las esporas de <em>Clostridium botulinum</em> (con D₁₂₁ ≈ 0,2 min, F₀ ≈ 2,5–3 min).</li>
</ul>
<h3>De qué depende la eficacia</h3>
<ul>
<li><strong>Número inicial</strong> de microorganismos (más carga, más tiempo).</li>
<li><strong>Tipo y estado:</strong> esporas ≫ células vegetativas; fase estacionaria más resistente que la exponencial.</li>
<li><strong>Entorno:</strong> materia orgánica, grasas, pH, agua.</li>
</ul>
<div class="ej"><p><strong>¿Por qué el autoclave va a 121 °C durante 15–20 min?</strong> N₀ = 10⁶ endosporas, D₁₂₁ = 1,5 min, objetivo 10⁻⁶ (una espora en un millón de lotes). Reducciones: 6 − (−6) = <strong>12 (12D)</strong>. Tiempo = 12 × 1,5 = <strong>18 min</strong>. Con 10 veces más contaminación (10⁷): 13 × 1,5 = 19,5 min, solo 1,5 min más. Si el autoclave solo llegase a 111 °C (z = 10 °C): D₁₁₁ = 15 min → harían falta 180 min; con los 18 min habituales solo habría 1,2 reducciones y quedarían ≈ 6,3 × 10⁴ esporas.</p></div>
<div class="key"><p>Por eso las conservas caseras hervidas a 100 °C no quedan estériles (las endosporas sobreviven) y la olla exprés sí se acerca (115–120 °C, como un autoclave casero). Y el doble de contaminación no exige el doble de tiempo: solo log 2 ≈ 0,3 D más.</p></div>
<p>Las endosporas de <em>Geobacillus stearothermophilus</em> se usan como <strong>indicador biológico</strong> del autoclave por su gran resistencia al calor.</p>` },
      { t: 'Cada palabra significa algo distinto', h: R`
<div class="tw"><table class="t"><thead><tr><th>Término</th><th>Qué hace</th><th>Sobre qué</th></tr></thead><tbody>
<tr><td><strong>Esterilización</strong></td><td>Elimina <strong>todas</strong> las formas de vida, <strong>incluidas las endosporas</strong></td><td>Objetos y medios</td></tr>
<tr><td><strong>Desinfección</strong></td><td>Elimina o inactiva los patógenos vegetativos, no necesariamente las esporas</td><td>Objetos inanimados</td></tr>
<tr><td><strong>Antisepsia</strong></td><td>Compuestos químicos que destruyen o inhiben patógenos vegetativos</td><td><strong>Piel y mucosas</strong></td></tr>
<tr><td><strong>Higienización</strong></td><td>Reduce la carga a niveles seguros para la salud pública</td><td>Superficies en contacto con alimentos</td></tr>
<tr><td><strong>Quimioterapia</strong></td><td>Agentes químicos que destruyen o inhiben microorganismos</td><td>Dentro del hospedador</td></tr>
</tbody></table></div>
<p><strong>-cida</strong> (bactericida, fungicida, virucida): <strong>mata</strong>. <strong>-stático</strong> (bacteriostático, fungistático): impide el crecimiento <strong>solo mientras está presente</strong>.</p>
<div class="mnemo"><p>El instrumental del quirófano se <strong>esteriliza</strong>; la mesa se <strong>desinfecta</strong>; la piel antes de una inyección se trata con un <strong>antiséptico</strong>.</p></div>` },
      { t: 'Métodos físicos', h: R`
<div class="tw"><table class="t"><thead><tr><th>Método</th><th>¿Esteriliza?</th><th>Mecanismo</th><th>Condiciones</th><th>Para qué</th></tr></thead><tbody>
<tr><td><strong>Calor húmedo</strong></td><td>Sí</td><td>Vapor: desnaturaliza proteínas y altera membranas</td><td>Autoclave 121 °C, 15–20 min</td><td>Medios, material, residuos</td></tr>
<tr><td><strong>Calor seco</strong></td><td>Sí</td><td>Oxida los componentes; necesita más T</td><td>Horno 160–170 °C 2–3 h · flameado · incineración</td><td>Vidrio, metal, aceites; asas; residuos</td></tr>
<tr><td><strong>Filtración</strong></td><td>Sí*</td><td>No mata: retiene por tamaño</td><td>Membrana de 0,22 µm; HEPA para el aire</td><td>Líquidos termolábiles: antibióticos, vitaminas, sueros</td></tr>
<tr><td><strong>Ionizantes</strong></td><td>Sí</td><td>Rompen el ADN y forman radicales</td><td>Rayos γ, X, electrones: 25 kGy</td><td>Material sanitario de plástico envasado; especias</td></tr>
<tr><td><strong>Ultravioleta</strong></td><td>¿?</td><td>Dímeros de timina en el ADN</td><td>Lámparas germicidas de 253,7 nm</td><td>Superficies, aire y agua clara: cabinas</td></tr>
</tbody></table></div>
<p>* La filtración no retiene la mayoría de los virus. Ebullición y pasteurización <strong>no esterilizan</strong>.</p>
<h3>Calor húmedo: el autoclave</h3>
<p>El calor inactiva por desnaturalización de proteínas y fusión de los lípidos de membrana al romper enlaces débiles (sobre todo puentes de hidrógeno). Con agua estos enlaces se rompen más fácilmente, así que <strong>el calor húmedo actúa a menor temperatura que el seco</strong>. Autoclave: <strong>121 °C, 15–20 min</strong>, vapor saturado a ≈ 1 atm por encima de la atmosférica (Chamberland, 1879). Grandes volúmenes: 30–40 min (el centro tarda en calentarse). Medios con glucosa: <strong>115 °C, 30 min</strong> (si no, se carameliza).</p>
<div class="tw"><table class="t"><thead><tr><th>Tratamiento</th><th>Condiciones</th><th>¿Esteriliza?</th><th>Uso</th></tr></thead><tbody>
<tr><td>Ebullición</td><td>100 °C, 10–30 min</td><td>No: las esporas sobreviven</td><td>Agua de bebida en emergencias</td></tr>
<tr><td><strong>Tindalización</strong></td><td>100 °C, 30 min, 3 días seguidos</td><td>Casi siempre</td><td>Productos que no toleran 121 °C: entre calentamientos germinan las esporas y la siguiente ebullición mata a las vegetativas</td></tr>
<tr><td>Pasteurización lenta (LTLT)</td><td>63 °C, 30 min</td><td>No</td><td>Leche, vino, zumos</td></tr>
<tr><td>Pasteurización rápida (HTST)</td><td>72 °C, 15 s</td><td>No</td><td>Leche fresca (necesita nevera)</td></tr>
<tr><td><strong>UHT</strong></td><td>135–150 °C, 2–5 s</td><td>Esterilización comercial</td><td>Leche de brik: meses a temperatura ambiente</td></tr>
</tbody></table></div>
<p>Pasteur ideó el calentamiento suave para que el vino no se agriase; hoy se pasteuriza sobre todo para eliminar patógenos de la leche (<em>Mycobacterium bovis</em>, <em>Listeria</em>, <em>Brucella</em>).</p>
<h3>Calor seco</h3>
<p>Sin agua hace falta más energía; además oxida los componentes celulares y concentra los electrolitos. <strong>Horno Pasteur</strong> 160–170 °C 2–3 h (vidrio, metal, aceites y grasas que el vapor no atraviesa); <strong>flameado</strong> al rojo vivo (asas, agujas, bocas de tubos); <strong>incineración</strong> &gt; 800 °C (residuos biológicos).</p>
<h3>Filtración</h3>
<p>Quita los microorganismos de un líquido o gas <strong>sin calentarlo</strong>: el método para soluciones termolábiles. <strong>0,22 µm</strong>: esterilizante (retiene bacterias); <strong>0,45 µm</strong>: hongos y recuento de bacterias en aguas. Filtros de <strong>profundidad</strong> (maraña de fibras: prefiltros y <strong>HEPA</strong>, que retienen ≥ 99,97 % de las partículas de 0,3 µm) y de <strong>membrana</strong> (poros uniformes, tamizado: líquidos y recuento en aguas).</p>
<h3>Radiaciones ionizantes</h3>
<p>Rayos gamma (⁶⁰Co, ¹³⁷Cs), rayos X y haces de electrones. <strong>Muy penetrantes</strong>: esterilizan productos ya envasados (jeringas, guantes, placas de Petri, especias). <strong>10 Gy</strong> matan a una persona; <strong>25 kGy</strong> es la dosis habitual para esterilizar material sanitario. Efectos: letal directo (roturas de las dos cadenas del ADN), letal indirecto (la radiólisis del agua genera radicales OH·, H· y H₂O₂) y mutagénico.</p>
<h3>Radiación ultravioleta</h3>
<p>Lámparas germicidas de <strong>253,7 nm</strong>: forman <strong>dímeros de timina</strong> que bloquean la replicación. El ADN absorbe al máximo a <strong>260 nm</strong> (las proteínas a 280 y &lt; 220 nm), y el espectro germicida coincide con el del ADN porque del cromosoma solo hay una copia (de proteínas y ARN hay muchas que se resintetizan). <strong>Limitación:</strong> poco penetrante; no atraviesa vidrio, la mayoría de plásticos, papel ni agua turbia: solo superficies, aire y agua clara.</p>
<h3>¿Qué método elegirías?</h3>
<div class="tw"><table class="t"><thead><tr><th>Caso</th><th>Método</th><th>Por qué</th></tr></thead><tbody>
<tr><td>Medio de cultivo con glucosa</td><td>Autoclave 115 °C, 30 min</td><td>Esterilizar sin caramelizar la glucosa</td></tr>
<tr><td>Antibiótico termolábil</td><td>Filtración 0,22 µm</td><td>Líquido que no resiste el calor</td></tr>
<tr><td>Placas de Petri de plástico</td><td>Radiación gamma</td><td>El plástico se funde en el autoclave; ya envasadas</td></tr>
<tr><td>Pipetas de vidrio</td><td>Calor seco (160–180 °C) o autoclave</td><td>El vidrio aguanta; el seco no deja humedad</td></tr>
<tr><td>Interior de una cabina</td><td>UV + etanol 70 %</td><td>Superficie: basta desinfectar</td></tr>
<tr><td>Residuos biológicos</td><td>Autoclave o incineración</td><td>Inactivarlo todo antes de tirarlo</td></tr>
<tr><td>Leche de brik</td><td>UHT + envasado aséptico</td><td>Esteriliza alterando poco el sabor</td></tr>
<tr><td>Especias para exportar</td><td>Radiación ionizante</td><td>Producto seco que no se puede calentar ni mojar</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Para elegir, cuatro preguntas: ¿esterilizar o basta desinfectar? ¿Resiste el calor? ¿Es líquido, sólido o superficie? ¿Es de un solo uso o está envasado?</p></div>` },
      { t: 'Agentes químicos: desinfectantes y antisépticos', h: R`
<div class="two">
<div class="note"><p><strong>Toxicidad no selectiva</strong> (dañan también al hospedador → solo uso externo): esterilizantes (todo, incluidas esporas), desinfectantes (objetos y superficies), antisépticos (piel y mucosas) e higienizantes.</p></div>
<div class="note"><p><strong>Toxicidad selectiva</strong> (uso in vivo): quimioterápicos antimicrobianos, sintéticos (sulfamidas, quinolonas) o naturales (antibióticos). Ver <a href="#micro.antibioticos">6.III</a>.</p></div>
</div>
<div class="tw"><table class="t"><thead><tr><th>Grupo</th><th>Ejemplos</th><th>Cómo actúan</th><th>Usos</th><th>¿Esporas?</th></tr></thead><tbody>
<tr><td>Alcoholes</td><td>Etanol e isopropanol al 70 %</td><td>Desnaturalizan proteínas y disuelven lípidos (hace falta agua)</td><td>Piel, superficies, material</td><td>No</td></tr>
<tr><td>Halógenos</td><td>Hipoclorito (lejía), cloro, povidona yodada</td><td>Oxidantes</td><td>Agua potable, superficies, heridas</td><td>A dosis altas</td></tr>
<tr><td>Fenoles</td><td>Fenol, cresoles, triclosán</td><td>Dañan la membrana y desnaturalizan proteínas</td><td>Superficies; histórico (Lister)</td><td>No</td></tr>
<tr><td>Amonios cuaternarios</td><td>Cloruro de benzalconio</td><td>Detergentes catiónicos: alteran la membrana</td><td>Superficies, industria alimentaria</td><td>No</td></tr>
<tr><td>Biguanidas</td><td>Clorhexidina</td><td>Alteran la membrana</td><td>Piel, mucosas, colutorios</td><td>No</td></tr>
<tr><td>Metales</td><td>Plata, cobre (antes mercurio)</td><td>Se unen a grupos −SH de proteínas</td><td>Recubrimientos, apósitos</td><td>No</td></tr>
<tr><td><strong>Aldehídos</strong></td><td>Glutaraldehído, formaldehído</td><td>Alquilan proteínas y ácidos nucleicos</td><td>Esterilización química de material</td><td><strong>Sí</strong></td></tr>
<tr><td><strong>Peróxidos</strong></td><td>H₂O₂, ácido peracético</td><td>Oxidantes (radicales libres)</td><td>Material médico, superficies</td><td><strong>Sí</strong></td></tr>
<tr><td><strong>Gases</strong></td><td>Óxido de etileno</td><td>Alquilante; muy penetrante</td><td>Material termolábil envasado</td><td><strong>Sí</strong></td></tr>
</tbody></table></div>
<div class="mnemo"><p>Matan esporas los «<strong>A-P-G</strong>»: <strong>A</strong>ldehídos, <strong>P</strong>eróxidos y <strong>G</strong>ases (óxido de etileno). Los demás, no (los halógenos solo a dosis altas).</p></div>
<h3>Esterilización química (cuando no se puede usar calor)</h3>
<ul>
<li><strong>Óxido de etileno:</strong> gas alquilante muy penetrante; esteriliza a 37–63 °C material termolábil envasado (jeringas, catéteres). Tóxico: exige horas de aireación.</li>
<li><strong>Ácido peracético:</strong> oxidante rápido y esporicida; endoscopios. Se descompone en ácido acético, agua y oxígeno.</li>
<li><strong>Peróxido de hidrógeno</strong> en vapor o plasma: oxida a ≈ 45–55 °C sin residuos tóxicos; instrumental delicado (no celulosa ni líquidos).</li>
<li><strong>Glutaraldehído 2 %:</strong> desinfección de alto nivel en ≈ 20 min; esterilización por inmersión ≈ 10 h. Endoscopios. Irritante.</li>
<li><strong>Formaldehído</strong> (gas o vapor): descontaminación de cabinas y salas. Tóxico y cancerígeno.</li>
</ul>
<div class="key"><p>Solo si el material no resiste el calor: son más lentos, caros y tóxicos. Si se puede, el <strong>autoclave</strong> sigue siendo el método de elección.</p></div>
<h3>No todos resisten igual</h3>
<figure class="fig"><svg viewBox="0 0 520 290" role="img" aria-label="Escalera de resistencia a desinfectantes, de más resistentes a más sensibles: priones, endosporas bacterianas, micobacterias, virus sin envoltura, hongos, bacterias vegetativas y virus con envoltura">
<g font-size="14" fill="currentColor">
<rect x="20" y="15" width="340" height="32" rx="6" class="fl1" fill-opacity=".55"/><text x="34" y="36">Priones</text>
<rect x="20" y="53" width="310" height="32" rx="6" class="fl1" fill-opacity=".47"/><text x="34" y="74">Endosporas bacterianas</text>
<rect x="20" y="91" width="280" height="32" rx="6" class="fl1" fill-opacity=".4"/><text x="34" y="112">Micobacterias (ácidos micólicos)</text>
<rect x="20" y="129" width="250" height="32" rx="6" class="fl1" fill-opacity=".33"/><text x="34" y="150">Virus sin envoltura</text>
<rect x="20" y="167" width="220" height="32" rx="6" class="fl1" fill-opacity=".26"/><text x="34" y="188">Hongos</text>
<rect x="20" y="205" width="190" height="32" rx="6" class="fl1" fill-opacity=".19"/><text x="34" y="226">Bacterias vegetativas</text>
<rect x="20" y="243" width="160" height="32" rx="6" class="fl1" fill-opacity=".12"/><text x="34" y="264">Virus con envoltura</text>
<text x="380" y="36">▲ más resistentes</text><text x="380" y="264">▼ más sensibles</text>
</g>
</svg><figcaption>Resistencia a los desinfectantes.</figcaption></figure>
<p><strong>Factores de eficacia:</strong> concentración y tiempo de contacto (<strong>el alcohol al 70 % es mejor que al 96 %</strong>), temperatura y pH, materia orgánica (lo «gasta» o bloquea), número inicial de microorganismos, <strong>biopelículas</strong> (protegen a las células) y tipo de microorganismo.</p>
<p><strong>Evaluación:</strong> coeficiente fenol (práctica 4a), CMI y concentración mínima bactericida, y ensayos normalizados por fases (normas <strong>UNE-EN</strong>): en suspensión, sobre superficies y en condiciones de uso.</p>` },
    ],
    plots: {
      muerte: { fns: [
        { f: t => 6 - t / 40, lbl: '50 °C (D ≈ 40 min)' },
        { f: t => 6 - t / 12, lbl: '60 °C (D ≈ 12 min)', c: 2 },
        { f: t => 6 - t / 3, lbl: '70 °C (D ≈ 3 min)', c: 3 },
      ], x: [0, 40], y: [0, 6.2], xstep: 5, h: 280, xl: 'tiempo de exposición (min)', yl: 'log supervivientes (ufc/ml)', legend: true,
        alt: 'Curvas de supervivencia: rectas descendentes en escala logarítmica desde 10⁶; cuanto mayor la temperatura, más pendiente (menor valor D)' },
    },
    map: { t: 'Control del crecimiento', c: [
      { t: 'Muerte', c: [{ t: 'Exponencial' }, { t: 'D: −90 %' }, { t: 'z: D ÷ 10' }, { t: 'F, 12D' }] },
      { t: 'Términos', c: [{ t: 'Esterilizar: todo' }, { t: 'Desinfectar: objetos' }, { t: 'Antisepsia: piel' }, { t: '-cida / -stático' }] },
      { t: 'Físicos', c: [{ t: 'Calor húmedo: 121 °C' }, { t: 'Calor seco: 160–170 °C' }, { t: 'Filtración 0,22 µm' }, { t: 'Ionizantes 25 kGy' }, { t: 'UV 253,7 nm' }] },
      { t: 'Químicos', c: [{ t: 'Alcoholes 70 %' }, { t: 'Halógenos, fenoles, amonios' }, { t: 'Esporicidas: aldehídos, peróxidos, óxido de etileno' }] },
    ] },
    cards: [
      { f: 'Valor D', b: 'Tiempo, a una temperatura o dosis dada, que mata el 90 % de la población (la reduce un orden de magnitud).' },
      { f: 'Valor z', b: 'Aumento de temperatura que reduce el valor D diez veces; ≈ 10 °C para las endosporas.' },
      { f: 'Valor F y criterio 12D', b: 'F: tiempo equivalente a 121 °C. 12D: reducir 12 órdenes de magnitud las esporas de C. botulinum en conservas.' },
      { f: '¿Por qué el autoclave va a 121 °C 15–20 min?', b: '10⁶ esporas con D₁₂₁ = 1,5 min hasta 10⁻⁶: 12 reducciones × 1,5 = 18 min.' },
      { f: '¿Doble contaminación, doble tiempo?', b: 'No: solo log 2 ≈ 0,3 valores D más.' },
      { f: 'Indicador biológico del autoclave', b: 'Endosporas de Geobacillus stearothermophilus.' },
      { f: 'Esterilización frente a desinfección', b: 'Esterilización: elimina todo, incluidas esporas. Desinfección: patógenos vegetativos de objetos, no necesariamente esporas.' },
      { f: 'Antisepsia', b: 'Agentes químicos sobre piel y mucosas contra patógenos vegetativos.' },
      { f: 'Bactericida frente a bacteriostático', b: 'Bactericida mata. Bacteriostático impide el crecimiento solo mientras está presente.' },
      { f: '¿Por qué el calor húmedo actúa a menos temperatura que el seco?', b: 'Con agua los puentes de hidrógeno se rompen más fácilmente.' },
      { f: 'Condiciones del autoclave y del horno', b: 'Autoclave: 121 °C 15–20 min (glucosa 115 °C 30 min). Horno: 160–170 °C 2–3 h.' },
      { f: 'Tindalización', b: '100 °C 30 min tres días seguidos: entre calentamientos germinan las esporas y la siguiente ebullición las mata.' },
      { f: 'Pasteurización LTLT, HTST y UHT', b: 'LTLT 63 °C 30 min; HTST 72 °C 15 s; UHT 135–150 °C 2–5 s (esterilización comercial).' },
      { f: 'Poro de un filtro esterilizante', b: '0,22 µm (0,45 µm para hongos y recuento en aguas). No retiene la mayoría de los virus.' },
      { f: 'Filtro HEPA', b: 'Filtro de profundidad para el aire que retiene ≥ 99,97 % de las partículas de 0,3 µm.' },
      { f: 'Dosis de radiación para esterilizar material sanitario', b: '25 kGy (10 Gy matan a una persona).' },
      { f: 'Cómo mata la UV', b: 'Forma dímeros de timina (253,7 nm; el ADN absorbe a 260 nm). Poco penetrante: solo superficies, aire y agua clara.' },
      { f: 'Desinfectantes que matan esporas', b: 'Aldehídos (glutaraldehído, formaldehído), peróxidos (H₂O₂, ácido peracético) y óxido de etileno.', m: '«A-P-G»' },
      { f: '¿Por qué etanol al 70 % y no al 96 %?', b: 'El agua es necesaria para desnaturalizar las proteínas: al 70 % es más eficaz.' },
      { f: 'Óxido de etileno', b: 'Gas alquilante muy penetrante: esteriliza material termolábil ya envasado; tóxico, exige aireación.' },
      { f: 'Orden de resistencia a los desinfectantes', b: 'Priones > endosporas > micobacterias > virus sin envoltura > hongos > bacterias vegetativas > virus con envoltura.' },
    ],
    quiz: [
      { q: 'Con D = 2 min, ¿cuánto tiempo hace falta para pasar de 10⁸ a 10² células?', o: ['6 min', '12 min', '16 min', '20 min'], a: 1, w: '6 reducciones × 2 min = 12 min.' },
      { q: 'Si z = 10 °C y D₁₂₁ = 1 min, D₁₁₁ vale…', o: ['0,1 min', '1 min', '10 min', '100 min'], a: 2 },
      { q: '¿Qué tratamiento NO esteriliza?', o: ['Autoclave', 'Pasteurización HTST', 'Óxido de etileno', 'Radiación gamma'], a: 1 },
      { q: 'Para esterilizar una solución de vitaminas que se degrada con el calor usarías…', o: ['autoclave', 'filtración 0,22 µm', 'horno', 'UV'], a: 1 },
      { q: 'Las placas de Petri de plástico se esterilizan con…', o: ['autoclave', 'calor seco', 'radiación gamma', 'etanol'], a: 2 },
      { q: 'La UV no sirve para esterilizar líquidos en frascos porque…', o: ['no daña el ADN', 'no atraviesa el vidrio', 'necesita 121 °C', 'es demasiado penetrante'], a: 1 },
      { q: '¿Qué desinfectante es esporicida?', o: ['Etanol 70 %', 'Clorhexidina', 'Glutaraldehído', 'Benzalconio'], a: 2 },
      { q: 'Lo más resistente a los desinfectantes son…', o: ['las endosporas', 'los priones', 'las micobacterias', 'los virus con envoltura'], a: 1 },
      { q: 'La antisepsia se aplica sobre…', o: ['objetos inanimados', 'piel y mucosas', 'medios de cultivo', 'el interior del organismo'], a: 1 },
      { q: 'Un medio con glucosa se autoclava a…', o: ['121 °C 15 min', '115 °C 30 min', '160 °C 2 h', '100 °C 3 días'], a: 1 },
    ],
    order: [{ t: 'Tratamientos de la leche (de menos a más temperatura)', i: ['Pasteurización LTLT (63 °C, 30 min)', 'Pasteurización HTST (72 °C, 15 s)', 'UHT (135–150 °C, 2–5 s)'] },
      { t: 'Resistencia a desinfectantes (de más a menos)', i: ['Priones', 'Endosporas', 'Micobacterias', 'Virus sin envoltura', 'Hongos', 'Bacterias vegetativas', 'Virus con envoltura'] }],
    match: [{ t: 'Material y método', p: [['Medio de cultivo', 'Autoclave'], ['Antibiótico termolábil', 'Filtración 0,22 µm'], ['Jeringas de plástico envasadas', 'Radiación gamma'], ['Asa de siembra', 'Flameado'], ['Cabina de seguridad', 'UV + etanol 70 %'], ['Endoscopio', 'Ácido peracético o glutaraldehído']] }],
    ex: [
      { id: 'k1', set: 'Problemas de control', n: '1', t: 'Valor D y tiempo de tratamiento', lvl: 1,
        q: R`Un lote contiene <strong>10⁵ esporas</strong> con <strong>D₁₂₁ = 2 min</strong>. ¿Cuánto tiempo a 121 °C hace falta para llegar a una probabilidad de supervivencia de 10⁻⁶? ¿Y si el lote tuviera 10⁶ esporas?`,
        hint: 'Reducciones = log N₀ − log N final; tiempo = reducciones × D.',
        s: ['Reducciones = 5 − (−6) = <strong>11</strong>.', 'Tiempo = 11 × 2 min = <strong>22 min</strong>.', 'Con 10⁶: 6 − (−6) = 12 reducciones × 2 = <strong>24 min</strong>. Diez veces más contaminación solo añade un valor D (2 min).'],
        a: '22 min (24 min con 10⁶).' },
      { id: 'k2', set: 'Problemas de control', n: '2', t: 'Valor z: el autoclave no llega', lvl: 2,
        q: R`Unas esporas tienen <strong>D₁₂₁ = 1,5 min</strong> y <strong>z = 10 °C</strong>. Un autoclave averiado solo llega a <strong>111 °C</strong>. ¿Cuál es el nuevo D? Si se mantiene el ciclo habitual de 18 min con 10⁶ esporas, ¿cuántas quedan?`,
        hint: 'Bajar z grados multiplica D por 10.',
        s: ['Bajar 10 °C (un valor z) multiplica D por 10: <strong>D₁₁₁ = 15 min</strong>.', 'En 18 min: 18 / 15 = <strong>1,2 reducciones</strong>.', 'log N = 6 − 1,2 = 4,8 → N = 10⁴·⁸ ≈ <strong>6,3 × 10⁴ esporas</strong>: el material no queda estéril.', 'Para el mismo efecto (12D) harían falta 12 × 15 = 180 min.'],
        a: 'D₁₁₁ = 15 min; quedan ≈ 6,3 × 10⁴ esporas.' },
    ],
    prac: ['valorD', 'metodoGen', 'vf6'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 6 (III) · ANTIBIÓTICOS Y RESISTENCIA                             */
  /* ===================================================================== */
  T.push({
    id: 'antibioticos', group: 't6', title: 'Tema 6 (III) · Antibióticos, resistencia y medio ambiente', short: '6.III · Antibióticos y resistencia',
    src: 'Diapositivas del Tema 6, sesiones 3 y 4 (Prof. Miguel Ángel Rodríguez González)',
    intro: R`Qué hace bueno a un quimioterápico, un poco de historia, quién produce los antibióticos, cómo se clasifican, sus <strong>dianas</strong> (pared, membrana, ribosoma 70S, ácidos nucleicos, folato), cómo se mide su actividad (<strong>CMI</strong>, antibiograma, E-test), los <strong>mecanismos de resistencia</strong>, la transferencia horizontal y la parte ambiental: contaminación por antibióticos, <strong>CMS</strong>, coselección, <strong>resistoma</strong> y el enfoque <strong>Una sola salud</strong>.`,
    sheet: R`
# Quimioterápico ideal
- **Toxicidad selectiva** (índice terapéutico = dosis tóxica / terapéutica: cuanto mayor, más seguro) · **microbicida** · amplio espectro · **sin resistencias** · sin efectos secundarios · buena farmacocinética
- Natural (**antibiótico**: lo produce un microorganismo) · **semisintético** (amoxicilina) · **sintético** (sulfamidas, quinolonas)
# Historia
- 1874 Roberts (antagonismo de *Penicillium*) · 1909 **Ehrlich**, Salvarsán («bala mágica») · 1928 **Fleming**, penicilina · 1935 **Domagk**, Prontosil (sulfamida) · 1940 **Florey y Chain** purifican la penicilina (Nobel 1945) · 1944 **Waksman y Schatz**, estreptomicina (*Streptomyces griseus*)
# Productores
- ***Streptomyces*** y actinomicetos: **≈ 2/3** de los naturales (estreptomicina, tetraciclinas, cloranfenicol, eritromicina, vancomicina)
- *Bacillus* (bacitracina), *Paenibacillus* (polimixina), *Penicillium* (penicilinas), *Acremonium* (cefalosporinas)
- **Metabolitos secundarios** (fase estacionaria): competir en el suelo → la resistencia es **anterior** al uso clínico
# Dianas
| Diana | Antibióticos |
|---|---|
| **Pared** (peptidoglicano) | **β-lactámicos** (bloquean PBP), **vancomicina** (D-Ala-D-Ala), bacitracina |
| **Membrana** | **Polimixinas** (LPS), daptomicina |
| **Ribosoma 30S** | **Aminoglucósidos** (errores de lectura, cida), **tetraciclinas** (stático) |
| **Ribosoma 50S** | **Macrólidos**, **cloranfenicol**, linezolid (státicos) |
| **ADN girasa** | **Quinolonas** (cida) |
| **ARN polimerasa** | **Rifampicina** (cida) |
| **Ácido fólico** | **Sulfamidas** (análogas del PABA) + **trimetoprim** (sinergia) |
- β-lactámicos: solo matan bacterias **en crecimiento** (las autolisinas abren la pared y estallan)
- **No actúan sobre virus** (sin pared, ribosomas ni metabolismo propio)
? Mnemotecnia ribosoma: **«a los 30 AT, a los 50 CML»** → 30S: Aminoglucósidos, Tetraciclinas · 50S: Cloranfenicol, Macrólidos, Linezolid
# Actividad
- **CMI**: mínima concentración que **inhibe** el crecimiento visible (macrodilución, 5 × 10⁵ ufc/ml, 18–24 h)
- **CMB**: la que **mata ≥ 99,9 %** · CMB ≫ CMI → bacteriostático
- **Kirby-Bauer**: halo → S / I / R (puntos de corte **EUCAST**) · **mayor halo, menor CMI**
- **E-test**: tira con gradiente; la elipse corta en la CMI
# Resistencia
- **Intrínseca** (de la especie: vancomicina no cruza la membrana externa; micoplasmas sin pared) · **clínica** (puntos de corte) · **adquirida** (mutación o transferencia)
- **Tolerancia / persistencia**: células latentes que sobreviven sin ser resistentes (biopelículas)
- 4 estrategias: **menos permeabilidad** · **modificar la diana** (MRSA) · **inactivar** (β-lactamasas) · **bombas de eflujo**
- **El antibiótico selecciona, no crea** (Luria y Delbrück, 1943): 10¹⁰ bacterias y mutación 1/10⁸ → ≈ 100 resistentes antes de tratar
# Transferencia horizontal
- **Conjugación** (plásmidos, pilus; la principal) · **transformación** (ADN libre; competentes) · **transducción** (fagos)
- **Plásmidos R** · **transposones** · **integrones** (intI1, casetes; **qacEΔ1 + sul1**) · **intI1** = marcador de contaminación humana
- **ESKAPE**: *Enterococcus faecium*, *S. aureus*, *Klebsiella*, *Acinetobacter*, *Pseudomonas*, *Enterobacter*
- 1,27 M muertes atribuibles (2019) · 1,91 M previstas en 2050 · 39 M acumuladas 2025-2050
# Ambiente
- Se excretan sin metabolizar → EDAR (no los eliminan; ríos: ng/l–µg/l) · India: 31 mg/l de ciprofloxacino
- **CMS**: concentración más baja a la que la resistente gana; ciprofloxacino ≈ **230 veces < CMI**
- **Coselección**: **corresistencia** (genes juntos en un plásmido: metales + antibióticos) · **resistencia cruzada** (una bomba para varios)
- EDAR = **puntos calientes** (reducen 1–3 órdenes) · reservorios: suelos, sedimentos
- **Resistoma** (Wright, 2007): todos los genes de resistencia de un ambiente · permafrost de **30 000 años** · CTX-M ← *Kluyvera*; qnrA ← *Shewanella algae*
# Una sola salud
- Uso prudente, **SIGRE** · tratamiento **cuaternario** (Directiva 2024/3019, EDAR ≥ 150 000 h-e, 80 % pagado por farmacéutica y cosmética) · sin promotores del crecimiento (**2006**), sin profilaxis rutinaria (**2022**) · **PRAN** (2014) · **PROA** en hospitales
`,
    theory: [
      { t: 'El quimioterápico ideal y un poco de historia', h: R`
<ol>
<li><strong>Toxicidad selectiva:</strong> daña al microorganismo y no al hospedador. Se mide con el <strong>índice terapéutico</strong> = dosis tóxica / dosis terapéutica (cuanto mayor, más seguro).</li>
<li><strong>Microbicida</strong> mejor que solo microbiostático, sobre todo en inmunodeprimidos.</li>
<li><strong>Amplio espectro:</strong> útil antes de identificar al patógeno… aunque altera más la microbiota.</li>
<li><strong>Que no genere resistencias:</strong> exige uso racional y buscar nuevos agentes.</li>
<li><strong>Sin efectos secundarios:</strong> ni alergénico ni tóxico a largo plazo.</li>
<li><strong>Buena farmacocinética:</strong> soluble, alcanza rápido la concentración eficaz y se mantiene.</li>
</ol>
<p>Pueden ser <strong>naturales</strong> (antibióticos: penicilina, estreptomicina), <strong>semisintéticos</strong> (antibiótico natural modificado: amoxicilina, a partir de la penicilina) o <strong>sintéticos</strong> (análogos de factores de crecimiento: sulfamidas, quinolonas).</p>
<div class="tw"><table class="t"><thead><tr><th>Año</th><th>Quién</th><th>Qué</th></tr></thead><tbody>
<tr><td>1874</td><td>W. Roberts</td><td>Describe el antagonismo de <em>Penicillium</em> sobre bacterias</td></tr>
<tr><td>1909</td><td>P. Ehrlich</td><td>Salvarsán contra la sífilis: la «bala mágica»</td></tr>
<tr><td>1928</td><td>A. Fleming</td><td><em>Penicillium</em> inhibe a <em>Staphylococcus</em> en una placa contaminada</td></tr>
<tr><td>1935</td><td>G. Domagk</td><td>Prontosil, primera sulfamida eficaz in vivo</td></tr>
<tr><td>1940</td><td>Florey y Chain</td><td>Purifican la penicilina y la prueban en clínica (Nobel 1945)</td></tr>
<tr><td>1944</td><td>Waksman y Schatz</td><td>Estreptomicina de <em>Streptomyces griseus</em></td></tr>
</tbody></table></div>
<p>Fleming vio que la lisozima de las lágrimas y luego un hongo contaminante (<em>Penicillium notatum</em>) inhibían a las bacterias, pero no pudo purificar la penicilina; Duchesne ya había descrito algo parecido en 1897. Woods (1940) explicó que las sulfamidas actúan imitando al PABA.</p>` },
      { t: 'Quién produce los antibióticos y cómo se clasifican', h: R`
<p><strong>Antibiótico:</strong> sustancia producida por un microorganismo que, a baja concentración, inhibe o mata a otros microorganismos, con toxicidad selectiva.</p>
<div class="tw"><table class="t"><thead><tr><th>Productor</th><th>Grupo</th><th>Antibióticos</th></tr></thead><tbody>
<tr><td><em>Streptomyces</em> y otros actinomicetos</td><td>Actinomicetos del suelo</td><td>Estreptomicina, tetraciclinas, cloranfenicol (<em>Streptomyces</em>); eritromicina (<em>Saccharopolyspora</em>); vancomicina (<em>Amycolatopsis</em>): <strong>casi dos tercios</strong> de los naturales</td></tr>
<tr><td><em>Bacillus</em> y <em>Paenibacillus</em></td><td>Formadoras de esporas</td><td>Bacitracina (<em>Bacillus</em>), polimixina (<em>Paenibacillus polymyxa</em>)</td></tr>
<tr><td><em>Penicillium</em></td><td>Hongos</td><td>Penicilinas</td></tr>
<tr><td><em>Acremonium</em> (<em>Cephalosporium</em>)</td><td>Hongos</td><td>Cefalosporinas</td></tr>
</tbody></table></div>
<div class="eco"><p>Son <strong>metabolitos secundarios</strong>: no hacen falta para crecer y se producen sobre todo en fase estacionaria. En el suelo sirven para <strong>competir</strong> (antibiosis) y, a dosis bajas, como señales. Por eso los genes de resistencia existían en el ambiente <strong>mucho antes</strong> del uso clínico.</p></div>
<h3>Cinco criterios de clasificación</h3>
<ul>
<li><strong>Espectro:</strong> amplio (Gram + y Gram −: tetraciclinas, cloranfenicol, aminoglucósidos) o reducido (penicilina G: sobre todo Gram +).</li>
<li><strong>Estructura química:</strong> β-lactámicos, aminoglucósidos, macrólidos, tetraciclinas, polipéptidos, glucopéptidos…</li>
<li><strong>Origen:</strong> natural, semisintético o sintético.</li>
<li><strong>Diana:</strong> pared, membrana, proteínas, ácidos nucleicos, metabolismo.</li>
<li><strong>Tipo de acción:</strong> bactericida (β-lactámicos, aminoglucósidos, quinolonas) o bacteriostático (tetraciclinas, macrólidos, sulfamidas).</li>
</ul>
<div class="ojo"><p>Los antibióticos <strong>no actúan sobre virus</strong>: no tienen pared, ribosomas ni metabolismo propio. Tomar amoxicilina para la gripe no cura y solo selecciona bacterias resistentes.</p></div>
<h3>Espectro de acción</h3>
<ul>
<li><strong>Penicilinas:</strong> sobre todo Gram +; la membrana externa de las Gram − dificulta su entrada (salvo las de amplio espectro, como la ampicilina).</li>
<li><strong>Polimixinas:</strong> Gram −: se unen al LPS.</li>
<li><strong>Tetraciclinas:</strong> amplísimo espectro, incluidas clamidias y rickettsias.</li>
<li><strong>Isoniazida:</strong> solo micobacterias.</li>
<li>Antifúngicos y antivirales: otras dianas (ergosterol, enzimas virales).</li>
</ul>
<p>En la práctica 4, la penicilina solo inhibió a las Gram positivas y el ácido nalidíxico inhibió a todas las bacterias probadas.</p>` },
      { t: 'Las dianas de los antibióticos', h: R`
<figure class="fig"><svg class="wide" viewBox="0 0 680 280" role="img" aria-label="Bacteria con las cinco dianas: 1 pared celular (beta-lactámicos, vancomicina, bacitracina); 2 membrana (polimixinas, daptomicina); 3 ribosomas 70S (aminoglucósidos y tetraciclinas en 30S; macrólidos, cloranfenicol y linezolid en 50S); 4 ácidos nucleicos (quinolonas en la ADN girasa, rifampicina en la ARN polimerasa); 5 síntesis de ácido fólico (sulfamidas y trimetoprim)">
<rect x="40" y="40" width="300" height="200" rx="100" fill="none" stroke="currentColor" stroke-width="7" class="st2"/>
<rect x="52" y="52" width="276" height="176" rx="88" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M150 120 q20 -30 40 0 t40 0 t40 0" fill="none" stroke="currentColor" stroke-width="2.5" class="stac"/>
<g class="fl3"><circle cx="120" cy="175" r="9"/><circle cx="145" cy="185" r="9"/><circle cx="170" cy="175" r="9"/></g>
<g font-size="15" font-weight="700" fill="currentColor" text-anchor="middle"><text x="190" y="36">1</text><text x="190" y="78">2</text><text x="225" y="108">4</text><text x="145" y="210">3</text><text x="265" y="190">5</text></g>
<text x="265" y="172" font-size="12" text-anchor="middle" fill="currentColor">folato</text>
<g font-size="13" fill="currentColor">
<text x="370" y="40"><tspan font-weight="700">1 Pared:</tspan> β-lactámicos, vancomicina, bacitracina</text>
<text x="370" y="80"><tspan font-weight="700">2 Membrana:</tspan> polimixinas, daptomicina</text>
<text x="370" y="120"><tspan font-weight="700">3 Ribosoma 70S:</tspan></text>
<text x="380" y="138">30S: aminoglucósidos, tetraciclinas</text>
<text x="380" y="156">50S: macrólidos, cloranfenicol, linezolid</text>
<text x="370" y="196"><tspan font-weight="700">4 Ácidos nucleicos:</tspan> quinolonas (girasa),</text>
<text x="380" y="214">rifampicina (ARN polimerasa)</text>
<text x="370" y="252"><tspan font-weight="700">5 Folato:</tspan> sulfamidas, trimetoprim</text>
</g>
</svg><figcaption>Las cinco dianas: todas son exclusivas o distintas en las bacterias (toxicidad selectiva).</figcaption></figure>
<h3>Pared: β-lactámicos y vancomicina</h3>
<ul>
<li><strong>Diana:</strong> las transpeptidasas que entrecruzan el peptidoglicano (<strong>PBP</strong>, proteínas de unión a penicilina).</li>
<li><strong>Acción:</strong> el anillo β-lactámico se une a la PBP y la bloquea: la pared nueva queda sin entrecruzar.</li>
<li><strong>Efecto:</strong> las autolisinas siguen abriendo la pared y la célula estalla por presión osmótica; por eso <strong>solo matan bacterias en crecimiento</strong>.</li>
<li>Familias: <strong>penicilinas</strong> (penicilina G, ampicilina, amoxicilina), <strong>cefalosporinas</strong> (cefalexina, ceftriaxona), <strong>carbapenémicos</strong> (imipenem, meropenem: último recurso) e <strong>inhibidores de β-lactamasas</strong> (ácido clavulánico: amoxicilina-clavulánico).</li>
<li>Resistencia: las <strong>β-lactamasas</strong> hidrolizan el anillo.</li>
<li>La <strong>vancomicina</strong> no es un β-lactámico: se une al extremo <strong>D-Ala-D-Ala</strong> de los precursores. Es demasiado grande para cruzar la membrana externa de las Gram −.</li>
</ul>
<h3>Proteínas, ácidos nucleicos y membrana</h3>
<div class="tw"><table class="t"><thead><tr><th>Antibiótico</th><th>Diana</th><th>Mecanismo</th><th>Efecto</th></tr></thead><tbody>
<tr><td>Aminoglucósidos (estreptomicina, gentamicina)</td><td>30S</td><td>Errores de lectura del ARNm: proteínas anómalas</td><td>Bactericida</td></tr>
<tr><td>Tetraciclinas</td><td>30S</td><td>Impiden la entrada del aminoacil-ARNt</td><td>Bacteriostático</td></tr>
<tr><td>Macrólidos (eritromicina, azitromicina)</td><td>50S</td><td>Bloquean la salida de la cadena y la translocación</td><td>Bacteriostático</td></tr>
<tr><td>Cloranfenicol</td><td>50S</td><td>Inhibe la peptidil transferasa</td><td>Bacteriostático</td></tr>
<tr><td>Oxazolidinonas (linezolid)</td><td>50S</td><td>Impiden el inicio de la traducción</td><td>Bacteriostático</td></tr>
<tr><td>Quinolonas (ác. nalidíxico, ciprofloxacino)</td><td>ADN girasa / topoisomerasa IV</td><td>Roturas del ADN que no se reparan</td><td>Bactericida</td></tr>
<tr><td>Rifampicina</td><td>ARN polimerasa</td><td>Bloquea el inicio de la transcripción</td><td>Bactericida</td></tr>
<tr><td>Polimixinas (colistina)</td><td>LPS y membranas</td><td>Desorganizan las membranas como un detergente</td><td>Bactericida</td></tr>
</tbody></table></div>
<div class="mnemo"><p>«<strong>A los 30, AT; a los 50, CML</strong>»: en la subunidad <strong>30S</strong>, <strong>A</strong>minoglucósidos y <strong>T</strong>etraciclinas; en la <strong>50S</strong>, <strong>C</strong>loranfenicol, <strong>M</strong>acrólidos y <strong>L</strong>inezolid. De los de ribosoma, solo los aminoglucósidos son bactericidas.</p></div>
<h3>Quimioterápicos de síntesis: el ácido fólico</h3>
<p>PABA → (dihidropteroato sintasa) → dihidrofolato → (dihidrofolato reductasa) → tetrahidrofolato → purinas y timidina → ADN.</p>
<ul>
<li>Las <strong>sulfamidas</strong> son <strong>análogos estructurales del PABA</strong>: compiten con él por la primera enzima (inhibición competitiva).</li>
<li>El <strong>trimetoprim</strong> bloquea la dihidrofolato reductasa. Juntos (<strong>cotrimoxazol</strong>) bloquean dos pasos de la misma ruta: <strong>sinergia</strong>.</li>
<li><strong>¿Por qué son selectivas?</strong> Las bacterias fabrican su ácido fólico; nosotros lo tomamos de la dieta y no tenemos la primera enzima.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Quimioterápico</th><th>Diana</th></tr></thead><tbody>
<tr><td>Sulfamidas, sulfonas, ácido p-aminosalicílico</td><td>Síntesis de ácido fólico</td></tr>
<tr><td>Trimetoprim</td><td>Dihidrofolato reductasa</td></tr>
<tr><td>Isoniazida</td><td>Síntesis de ácidos micólicos (tuberculosis)</td></tr>
<tr><td>Quinolonas</td><td>ADN girasa y topoisomerasa IV</td></tr>
<tr><td>Nitrofuranos</td><td>Metabolismo y ADN (infecciones urinarias)</td></tr>
<tr><td>5-fluorocitosina</td><td>Síntesis de ADN y ARN (antifúngico)</td></tr>
</tbody></table></div>` },
      { t: 'Cómo se mide la actividad: CMI y antibiograma', h: R`
<div class="key"><p><strong>Concentración mínima inhibitoria (CMI):</strong> mínima cantidad de antimicrobiano necesaria para <strong>inhibir el crecimiento visible</strong>. Macrodilución en caldo: diluciones dobles (512, 256 … 0,5 µg/ml), inóculo final ≈ 5 × 10⁵ ufc/ml, 18–24 h a 35–37 °C; la CMI es el primer tubo transparente.</p></div>
<p><strong>CMB</strong> (concentración mínima bactericida): se siembran los tubos transparentes en medio sin antibiótico; es la menor concentración que <strong>mata ≥ 99,9 %</strong> del inóculo. Si la CMB es mucho mayor que la CMI, el antibiótico es <strong>bacteriostático</strong> para esa bacteria.</p>
<h3>Pruebas de difusión</h3>
<ul>
<li><strong>Kirby-Bauer (antibiograma):</strong> discos con una carga fija sobre un césped de la bacteria; el antibiótico difunde y forma un gradiente; el diámetro del <strong>halo</strong> se interpreta con los puntos de corte <strong>EUCAST</strong>: S (sensible), I (sensible aumentando la exposición), R (resistente).</li>
<li><strong>E-test</strong> (epsilometría): tira con un gradiente continuo; la elipse de inhibición corta la tira en el valor de la <strong>CMI</strong>: sencillez de la difusión con resultado cuantitativo.</li>
<li><strong>Relación halo–CMI:</strong> <strong>cuanto mayor el halo, menor la CMI</strong>; la recta de regresión permite fijar los puntos de corte.</li>
</ul>` },
      { t: 'Resistencia a los antibióticos', h: R`
<div class="tw"><table class="t"><thead><tr><th>Concepto</th><th>Qué es</th></tr></thead><tbody>
<tr><td><strong>Resistencia intrínseca</strong></td><td>Propia de la especie por su estructura o metabolismo: la vancomicina no cruza la membrana externa de las Gram −; los micoplasmas, sin pared, no se afectan por β-lactámicos</td></tr>
<tr><td><strong>Resistencia clínica</strong></td><td>Definida con puntos de corte (CMI o halo): no responde a las dosis alcanzables en el paciente</td></tr>
<tr><td><strong>Resistencia adquirida</strong></td><td>Variante que aparece en una población sensible, por <strong>mutación</strong> o por genes adquiridos por <strong>transferencia horizontal</strong></td></tr>
<tr><td><strong>Tolerancia y persistencia</strong></td><td>Células latentes o lentas sobreviven al tratamiento <strong>sin ser resistentes</strong>: su CMI no cambia y su descendencia vuelve a ser sensible (frecuentes en biopelículas)</td></tr>
</tbody></table></div>
<h3>Cuatro estrategias bioquímicas</h3>
<ol>
<li><strong>Reducir la permeabilidad:</strong> menos porinas o envoltura menos permeable (<em>P. aeruginosa</em> frente a penicilinas).</li>
<li><strong>Modificar la diana:</strong> PBP alteradas (<strong>MRSA</strong>), ADN girasa mutada (quinolonas), metilación del ARNr (macrólidos).</li>
<li><strong>Inactivación enzimática:</strong> degradarlo (<strong>β-lactamasas</strong>, carbapenemasas) o modificarlo (acetil-, fosfo- y nucleotidiltransferasas de aminoglucósidos; cloranfenicol acetiltransferasa).</li>
<li><strong>Bombas de eflujo:</strong> lo expulsan antes de que actúe (tetraciclinas); algunas expulsan muchos distintos (multirresistencia).</li>
</ol>
<div class="mnemo"><p>Las cuatro como un portero de discoteca: «<strong>no entras</strong>» (permeabilidad), «<strong>he cambiado la cerradura</strong>» (diana), «<strong>te rompo</strong>» (enzimas) y «<strong>a la calle</strong>» (eflujo).</p></div>
<h3>Mutación y selección: el antibiótico selecciona, no crea</h3>
<p>Si la resistencia aparece por mutación con una frecuencia de 1 por 10⁸ divisiones y hay 10¹⁰ bacterias, ya hay unas <strong>100 resistentes antes de empezar el tratamiento</strong>. El antibiótico mata a las sensibles y deja crecer a las resistentes. <strong>Luria y Delbrück (1943)</strong> demostraron que las mutaciones aparecen al azar, antes de la exposición. Por eso se combinan fármacos: es muy improbable que una célula tenga dos mutaciones a la vez.</p>
<h3>Transferencia horizontal</h3>
<p>La transmisión <strong>vertical</strong> (madre a hijas) multiplica la resistencia dentro de un clon; la <strong>horizontal</strong> la reparte entre especies y explica que genes de bacterias ambientales acaben en patógenos.</p>
<div class="tw"><table class="t"><thead><tr><th>Mecanismo</th><th>Cómo</th></tr></thead><tbody>
<tr><td><strong>Conjugación</strong></td><td>Plásmidos (y transposones) por contacto célula a célula con un pilus; incluso entre géneros distintos. <strong>La vía principal</strong></td></tr>
<tr><td><strong>Transformación</strong></td><td>Captación de ADN libre de bacterias muertas; solo bacterias competentes (<em>S. pneumoniae</em>, <em>Bacillus</em>, <em>Acinetobacter</em>); el ADN libre persiste en suelos y sedimentos</td></tr>
<tr><td><strong>Transducción</strong></td><td>Un bacteriófago empaqueta por error ADN del hospedador y lo inyecta en otra bacteria; limitada por la especificidad del fago</td></tr>
</tbody></table></div>
<h3>Elementos genéticos móviles</h3>
<ul>
<li><strong>Plásmidos R:</strong> ADN circular extracromosómico con genes de resistencia y a menudo de conjugación (descubiertos en Japón a finales de los 50 en <em>Shigella</em>).</li>
<li><strong>Transposones:</strong> «genes saltarines» entre cromosoma y plásmidos.</li>
<li><strong>Integrones:</strong> plataformas que capturan y expresan <strong>casetes</strong> gracias a una integrasa (<strong>intI</strong>) y acumulan resistencias en hilera. En el integrón de clase 1: intI1 inserta los casetes en attI; los casetes no tienen promotor; <strong>qacEΔ1</strong> (desinfectantes, amonios cuaternarios) y <strong>sul1</strong> (sulfamidas).</li>
<li>Islas genómicas y elementos integrativos conjugativos.</li>
</ul>
<div class="eco"><p>El gen <strong>intI1</strong> abunda en aguas residuales, estiércol y lodos: se usa como <strong>marcador de contaminación de origen humano y animal</strong>.</p></div>
<h3>Un problema de salud global</h3>
<ul>
<li><strong>1,27 millones</strong> de muertes en 2019 atribuibles directamente a bacterias resistentes (4,95 M asociadas; Murray et al., 2022); <strong>1,91 M</strong> previstas en 2050 y <strong>39 M</strong> acumuladas entre 2025 y 2050 si no se actúa.</li>
<li>Patógenos <strong>ESKAPE</strong>: <em>Enterococcus faecium</em> (resistente a vancomicina), <em>Staphylococcus aureus</em> (MRSA), <em>Klebsiella pneumoniae</em> (carbapenemasas), <em>Acinetobacter baumannii</em>, <em>Pseudomonas aeruginosa</em> y <em>Enterobacter</em>.</li>
<li>Prioridad crítica OMS (2024): <em>A. baumannii</em> resistente a carbapenémicos, enterobacterias resistentes a cefalosporinas de 3.ª generación o carbapenémicos, y <em>M. tuberculosis</em> resistente a rifampicina.</li>
</ul>` },
      { t: 'Antibióticos y resistencia en el medio ambiente', h: R`
<h3>Cómo llegan los antibióticos al ambiente</h3>
<ul>
<li>Muchos se excretan <strong>sin metabolizar</strong> en orina y heces: hospitales, hogares e industria → aguas residuales → <strong>EDAR</strong> → ríos, lagos y mar; los fangos van al suelo.</li>
<li>Las EDAR convencionales <strong>no están diseñadas para eliminarlos</strong>: en ríos se miden ng/l a µg/l.</li>
<li>Junto a fábricas de antibióticos de la India se midieron hasta <strong>31 mg/l de ciprofloxacino</strong> en un efluente (Larsson et al., 2007): más que en la sangre de un paciente.</li>
<li>Ganadería y acuicultura los usan para tratar o prevenir; estiércol, purines y sedimentos se usan como abono.</li>
</ul>
<h3>Concentraciones bajas también seleccionan</h3>
<div class="key"><p><strong>Concentración mínima selectiva (CMS):</strong> la concentración más baja a la que la cepa resistente crece mejor que la sensible, aunque no la inhiba. Entre la CMS y la CMI de la sensible está la <strong>ventana de selección</strong>. Para el ciprofloxacino en <em>E. coli</em>, la CMS es unas <strong>230 veces menor que la CMI</strong> (Gullberg et al., 2011): niveles parecidos a los de algunos ríos y efluentes.</p></div>
<p>Ambientes de riesgo: efluentes de EDAR, hospitales e industria farmacéutica; suelos abonados con estiércol de animales tratados; sedimentos bajo jaulas de acuicultura; lugares con metales pesados o biocidas.</p>
<h3>Coselección: resistencia sin antibióticos</h3>
<ul>
<li><strong>Corresistencia:</strong> genes de resistencia a metales o biocidas y a antibióticos viajan <strong>juntos</strong> en el mismo plásmido o integrón: seleccionar uno arrastra al otro (qacEΔ1 junto a sul1).</li>
<li><strong>Resistencia cruzada:</strong> un mismo mecanismo protege frente a varios compuestos (una bomba de eflujo que expulsa desinfectantes y antibióticos).</li>
<li>Agentes coselectores: cobre y zinc (aditivos de piensos, fungicidas), mercurio, cadmio, amonios cuaternarios, triclosán. Desde 2022 la UE no permite óxido de zinc a dosis medicinales en piensos porcinos.</li>
</ul>
<h3>Diseminación de genes de resistencia</h3>
<ul>
<li><strong>Las EDAR, puntos calientes:</strong> juntan bacterias de muchos orígenes, antibióticos, biocidas y nutrientes en biopelículas densas, ideales para la transferencia horizontal. Reducen los genes de resistencia 1–3 órdenes de magnitud, pero el efluente aún lleva muchos.</li>
<li><strong>Reservorios:</strong> sedimentos y suelos retienen bacterias y ADN; los genes persisten aunque ya no haya antibiótico.</li>
<li><strong>Vías:</strong> agua de riego y reutilizada, fangos y estiércol, aerosoles, fauna (aves, insectos), alimentos y viajes.</li>
</ul>
<h3>El resistoma ambiental</h3>
<p><strong>Resistoma</strong> (Wright, 2007): el conjunto de todos los genes de resistencia de un ambiente: los ya presentes en patógenos, los «silenciosos» o crípticos y la <strong>protorresistencia</strong> (genes con otra función que podrían evolucionar a resistencia).</p>
<ul>
<li><strong>La resistencia es antigua:</strong> genes de resistencia a β-lactámicos, tetraciclinas y glucopéptidos en permafrost de unos <strong>30 000 años</strong> (D'Costa et al., 2011).</li>
<li><strong>Su origen es ambiental:</strong> las β-lactamasas <strong>CTX-M</strong> vienen de <em>Kluyvera</em>; el gen <strong>qnrA</strong> (quinolonas), de <em>Shewanella algae</em>.</li>
<li><strong>Lo nuevo es la presión:</strong> el uso masivo de antibióticos ha seleccionado y movilizado esos genes hacia los patógenos en pocas décadas.</li>
</ul>
<h3>Qué podemos hacer: «Una sola salud»</h3>
<p>La salud humana, la animal y la ambiental están conectadas y la resistencia circula entre las tres (Tema 9).</p>
<div class="tw"><table class="t"><thead><tr><th>Ámbito</th><th>Medidas</th></tr></thead><tbody>
<tr><td>Hospital</td><td>Programas <strong>PROA</strong> (antibiótico, dosis y duración justos), higiene de manos, aislamiento, vigilancia de multirresistentes</td></tr>
<tr><td>Hogar</td><td>Solo con receta, tomarlo como está pautado, no usarlo para virus, restos al <strong>Punto SIGRE</strong> (nunca al desagüe ni a la basura)</td></tr>
<tr><td>Ganadería y acuicultura</td><td>Prohibidos como promotores del crecimiento (UE, <strong>2006</strong>); el Reglamento (UE) 2019/6 limita desde <strong>2022</strong> la profilaxis rutinaria; antibióticos críticos reservados para personas; vacunas y bioseguridad</td></tr>
<tr><td>Campo</td><td>Compostar o digerir estiércol y purines antes de abonar, no aplicarlos cerca de cauces; en la UE ningún antibiótico como fitosanitario</td></tr>
<tr><td>EDAR e industria</td><td>La Directiva (UE) <strong>2024/3019</strong> exige tratamiento <strong>cuaternario</strong> (ozono, carbón activo, membranas) en EDAR de <strong>≥ 150 000 habitantes equivalentes</strong> antes de 2045, pagado al menos en un 80 % por la industria farmacéutica y cosmética; tratar los lodos</td></tr>
<tr><td>Vigilancia</td><td>Plan Nacional <strong>PRAN</strong> (España, 2014); medir antibióticos y genes (intI1, sul1) en aguas residuales, ríos y suelos</td></tr>
</tbody></table></div>
<div class="ojo"><p>En una diapositiva aparece «EDAR (&lt;150.000 hab.)»: la Directiva se refiere a las grandes, de <strong>≥ 150 000</strong> habitantes equivalentes, como dice la diapositiva anterior.</p></div>` },
    ],
    map: { t: 'Antibióticos y resistencia', c: [
      { t: 'Quimioterápicos', c: [{ t: 'Toxicidad selectiva' }, { t: 'Natural / semisintético / sintético' }] },
      { t: 'Dianas', c: [{ t: 'Pared: β-lactámicos, vancomicina' }, { t: 'Membrana: polimixinas' }, { t: '30S / 50S' }, { t: 'Quinolonas, rifampicina' }, { t: 'Folato: sulfamidas + trimetoprim' }] },
      { t: 'Medida', c: [{ t: 'CMI / CMB' }, { t: 'Kirby-Bauer, E-test' }] },
      { t: 'Resistencia', c: [{ t: 'Permeabilidad, diana, enzimas, eflujo' }, { t: 'Mutación + selección' }, { t: 'Conjugación, transformación, transducción' }, { t: 'Plásmidos R, integrones' }] },
      { t: 'Ambiente', c: [{ t: 'CMS ≪ CMI' }, { t: 'Coselección' }, { t: 'EDAR: puntos calientes' }, { t: 'Resistoma' }, { t: 'Una sola salud' }] },
    ] },
    cards: [
      { f: 'Toxicidad selectiva e índice terapéutico', b: 'Dañar al microorganismo y no al hospedador. Índice = dosis tóxica / dosis terapéutica: cuanto mayor, más seguro.' },
      { f: 'Antibiótico', b: 'Sustancia producida por un microorganismo que, a baja concentración, inhibe o mata a otros, con toxicidad selectiva.' },
      { f: 'Natural, semisintético y sintético', b: 'Natural: penicilina. Semisintético (natural modificado): amoxicilina. Sintético: sulfamidas, quinolonas.' },
      { f: '¿Quién produce la mayoría de los antibióticos naturales?', b: 'Streptomyces y otros actinomicetos del suelo: casi dos tercios.' },
      { f: 'Florey y Chain', b: 'Purificaron la penicilina (1939–40) y la probaron en clínica: Nobel 1945.' },
      { f: 'Waksman y Schatz', b: 'Estreptomicina de Streptomyces griseus (1944).' },
      { f: '¿Por qué la resistencia es anterior al uso clínico?', b: 'Los antibióticos son metabolitos secundarios con los que los microbios compiten en el suelo desde siempre.' },
      { f: 'Cómo actúan los β-lactámicos', b: 'Bloquean las PBP (transpeptidasas del peptidoglicano); las autolisinas abren la pared y la célula estalla. Solo bacterias en crecimiento.' },
      { f: 'Vancomicina', b: 'Glucopéptido que se une al D-Ala-D-Ala de los precursores del peptidoglicano; no cruza la membrana externa de las Gram −.' },
      { f: 'Antibióticos de la subunidad 30S', b: 'Aminoglucósidos (errores de lectura, bactericidas) y tetraciclinas (bacteriostáticas).', m: '«A los 30, AT»' },
      { f: 'Antibióticos de la subunidad 50S', b: 'Macrólidos, cloranfenicol y linezolid (bacteriostáticos).', m: '«A los 50, CML»' },
      { f: 'Quinolonas y rifampicina', b: 'Quinolonas: ADN girasa / topoisomerasa IV. Rifampicina: ARN polimerasa. Ambas bactericidas.' },
      { f: 'Polimixinas', b: 'Se unen al LPS y desorganizan las membranas como un detergente: Gram negativas.' },
      { f: 'Sulfamidas y trimetoprim', b: 'Sulfamidas: análogos del PABA (inhibición competitiva). Trimetoprim: dihidrofolato reductasa. Juntos (cotrimoxazol): sinergia.' },
      { f: '¿Por qué las sulfamidas no nos dañan?', b: 'Nosotros tomamos el ácido fólico de la dieta y no tenemos la primera enzima de la ruta.' },
      { f: 'CMI', b: 'Mínima concentración de antimicrobiano que inhibe el crecimiento visible.' },
      { f: 'CMB', b: 'Menor concentración que mata ≥ 99,9 % del inóculo. Si es mucho mayor que la CMI: bacteriostático.' },
      { f: 'Relación halo–CMI', b: 'Cuanto mayor el halo de inhibición, menor la CMI.' },
      { f: 'E-test', b: 'Tira con gradiente continuo de antibiótico; la elipse de inhibición corta la tira en la CMI.' },
      { f: 'Resistencia intrínseca frente a adquirida', b: 'Intrínseca: de la especie (vancomicina y Gram −). Adquirida: aparece en una población sensible por mutación o transferencia horizontal.' },
      { f: 'Tolerancia o persistencia', b: 'Células latentes que sobreviven al tratamiento sin ser resistentes: su CMI no cambia.' },
      { f: 'Cuatro mecanismos de resistencia', b: 'Menos permeabilidad, modificar la diana, inactivar el antibiótico y bombas de eflujo.' },
      { f: 'Luria y Delbrück (1943)', b: 'Demostraron que las mutaciones de resistencia aparecen al azar antes de la exposición: el antibiótico selecciona, no crea.' },
      { f: 'Vía principal de diseminación de resistencias', b: 'La conjugación (plásmidos por contacto con un pilus).' },
      { f: 'Integrón', b: 'Plataforma con una integrasa (intI) que captura y expresa casetes de genes de resistencia en hilera.' },
      { f: 'intI1 como indicador', b: 'Abunda en aguas residuales, estiércol y lodos: marcador de contaminación humana y animal.' },
      { f: 'Patógenos ESKAPE', b: 'Enterococcus faecium, Staphylococcus aureus, Klebsiella pneumoniae, Acinetobacter baumannii, Pseudomonas aeruginosa y Enterobacter.' },
      { f: 'CMS', b: 'Concentración mínima selectiva: la más baja a la que la resistente crece mejor que la sensible. Ciprofloxacino: ≈ 230 veces menor que la CMI.' },
      { f: 'Corresistencia frente a resistencia cruzada', b: 'Corresistencia: genes distintos juntos en el mismo plásmido. Cruzada: un mismo mecanismo (una bomba) frente a varios compuestos.' },
      { f: 'Resistoma', b: 'Conjunto de todos los genes de resistencia de un ambiente (Wright, 2007), incluidos crípticos y protorresistencia.' },
      { f: 'Origen ambiental de dos resistencias', b: 'β-lactamasas CTX-M ← Kluyvera; qnrA (quinolonas) ← Shewanella algae.' },
      { f: 'Una sola salud (One Health)', b: 'La salud humana, animal y ambiental están conectadas: la resistencia circula entre las tres.' },
      { f: 'Directiva (UE) 2024/3019', b: 'Exige tratamiento cuaternario (ozono, carbón activo) en EDAR de ≥ 150 000 h-e, pagado al menos en un 80 % por la industria farmacéutica y cosmética.' },
    ],
    quiz: [
      { q: 'Los β-lactámicos actúan sobre…', o: ['el ribosoma 30S', 'las PBP de la pared', 'la ADN girasa', 'el ácido fólico'], a: 1 },
      { q: 'Las tetraciclinas actúan sobre…', o: ['30S y son bacteriostáticas', '50S y son bactericidas', 'la membrana', 'la ARN polimerasa'], a: 0 },
      { q: 'La rifampicina inhibe…', o: ['la ADN girasa', 'la ARN polimerasa', 'la peptidil transferasa', 'las PBP'], a: 1 },
      { q: 'Las sulfamidas son análogos de…', o: ['la D-alanina', 'el PABA', 'el LPS', 'la timina'], a: 1 },
      { q: 'La vancomicina no sirve contra Gram negativas porque…', o: ['no tienen peptidoglicano', 'es demasiado grande para cruzar la membrana externa', 'la inactivan siempre', 'no tienen ribosomas'], a: 1 },
      { q: 'Si la CMB es mucho mayor que la CMI, el antibiótico es…', o: ['bactericida', 'bacteriostático', 'inactivo', 'esporicida'], a: 1 },
      { q: 'En un antibiograma, un halo más grande indica…', o: ['mayor CMI', 'menor CMI', 'resistencia', 'contaminación'], a: 1 },
      { q: 'MRSA resiste a los β-lactámicos por…', o: ['bombas de eflujo', 'PBP alteradas (diana modificada)', 'menos porinas', 'β-lactamasas solamente'], a: 1 },
      { q: 'La principal vía de diseminación de resistencias entre especies es…', o: ['la transformación', 'la conjugación', 'la transducción', 'la mutación'], a: 1 },
      { q: '¿Qué demostraron Luria y Delbrück?', o: ['Que el antibiótico induce mutaciones', 'Que las mutaciones aparecen al azar antes de la exposición', 'Que los virus son sensibles a los antibióticos', 'La estructura de la penicilina'], a: 1 },
      { q: 'La CMS del ciprofloxacino en E. coli es, respecto a la CMI…', o: ['igual', '≈ 230 veces menor', '≈ 230 veces mayor', '10 veces mayor'], a: 1 },
      { q: 'El gen qacEΔ1 confiere resistencia a…', o: ['sulfamidas', 'amonios cuaternarios', 'β-lactámicos', 'tetraciclinas'], a: 1 },
      { q: 'Los antibióticos para la gripe…', o: ['curan antes', 'no actúan sobre virus y seleccionan resistentes', 'son obligatorios', 'evitan la fiebre'], a: 1 },
    ],
    order: [{ t: 'Historia de la quimioterapia', i: ['Roberts: antagonismo de Penicillium (1874)', 'Ehrlich: Salvarsán (1909)', 'Fleming: penicilina (1928)', 'Domagk: Prontosil (1935)', 'Florey y Chain purifican la penicilina (1940)', 'Waksman y Schatz: estreptomicina (1944)'] },
      { t: 'Síntesis del ácido fólico', i: ['PABA', 'Dihidrofolato (bloquean las sulfamidas)', 'Tetrahidrofolato (bloquea el trimetoprim)', 'Purinas y timidina → ADN'] }],
    match: [
      { t: 'Antibiótico y diana', p: [['Penicilina', 'PBP (pared)'], ['Estreptomicina', 'Ribosoma 30S'], ['Eritromicina', 'Ribosoma 50S'], ['Ciprofloxacino', 'ADN girasa'], ['Rifampicina', 'ARN polimerasa'], ['Colistina', 'LPS y membranas'], ['Trimetoprim', 'Dihidrofolato reductasa']] },
      { t: 'Mecanismo de resistencia y ejemplo', p: [['Menos porinas', 'P. aeruginosa'], ['Diana alterada', 'MRSA'], ['Inactivación enzimática', 'β-lactamasas'], ['Bombas de eflujo', 'Tetraciclinas']] },
    ],
    ex: [
      { id: 'r1', set: 'Problemas de antibióticos', n: '1', t: 'Leer una CMI', lvl: 1,
        q: R`En una macrodilución hay turbidez en los tubos de 0, 0,5, 1, 2 y 4 µg/ml y están transparentes los de 8 µg/ml en adelante. Al sembrar los tubos transparentes en agar sin antibiótico, crecen colonias de los de 8, 16 y 32 µg/ml y no de 64 o más. ¿CMI y CMB? ¿Bactericida o bacteriostático?`,
        hint: 'CMI: primer tubo transparente. CMB: el que ya no da colonias.',
        s: ['CMI = primer tubo sin crecimiento visible = <strong>8 µg/ml</strong>.', 'CMB = menor concentración que no da colonias (mata ≥ 99,9 %) = <strong>64 µg/ml</strong>.', 'CMB / CMI = 8: la CMB es <strong>mucho mayor</strong> que la CMI → se comporta como <strong>bacteriostático</strong> frente a esa bacteria (entre 8 y 32 µg/ml la inhibe pero no la mata).'],
        a: 'CMI 8 µg/ml; CMB 64 µg/ml; bacteriostático.' },
      { id: 'r2', set: 'Problemas de antibióticos', n: '2', t: '¿Cuántas resistentes hay antes de tratar?', lvl: 2,
        q: R`Una infección tiene <strong>10¹⁰ bacterias</strong>. La resistencia al fármaco A aparece por mutación con frecuencia 10⁻⁸ y al fármaco B con 10⁻⁷. ¿Cuántas resistentes a A hay antes de tratar? ¿Y resistentes a A y B a la vez? ¿Qué conclusión sacas?`,
        hint: 'Multiplica el tamaño de la población por la frecuencia; para las dos a la vez, multiplica las frecuencias.',
        s: ['Resistentes a A: 10¹⁰ × 10⁻⁸ = <strong>100 bacterias</strong>, ya presentes antes del tratamiento (el antibiótico las selecciona, no las crea).', 'Resistentes a A y B a la vez: frecuencia 10⁻⁸ × 10⁻⁷ = 10⁻¹⁵ → 10¹⁰ × 10⁻¹⁵ = <strong>10⁻⁵</strong>: prácticamente ninguna.', 'Conclusión: por eso se <strong>combinan fármacos</strong> (como en la tuberculosis): es muy improbable que una célula tenga dos mutaciones a la vez. Y por eso no hay que dejar el tratamiento a medias.'],
        a: '100 resistentes a A; ≈ 0 resistentes a ambas.' },
    ],
    prac: ['dianaGen', 'resistGen', 'vf6'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 7 · ECOLOGÍA MICROBIANA Y COMUNIDADES (sesión 5)                 */
  /* ===================================================================== */
  T.push({
    id: 'comunidades', group: 't7', title: 'Tema 7 · Comunidades microbianas e interacciones', short: 'Tema 7 · Comunidades e interacciones',
    src: 'Diapositivas del Tema 7.1, sesión 5 (Prof. Miguel Ángel Rodríguez González)',
    intro: R`De la población al ecosistema (población, <strong>gremio</strong>, comunidad, consorcio), cómo se estudia una comunidad sin cultivarla (<strong>16S, 18S, ITS</strong>, metagenómica, FISH, isótopos), riqueza y uniformidad, los <strong>microambientes</strong> de un grano de suelo y los <strong>tipos de interacción</strong>: mutualismo, cooperación y sintrofía, comensalismo y cometabolismo, competencia, amensalismo, depredación y parasitismo.`,
    sheet: R`
# Niveles
| Nivel | Qué es | Ejemplo (1 g de suelo) |
|---|---|---|
| **Población** | Una especie, mismo lugar y momento | Todas las *Nitrosomonas* |
| **Gremio** | Poblaciones metabólicamente parecidas, mismos recursos | Oxidadores de amonio (bacterias y arqueas) |
| **Comunidad** | Conjunto de gremios que interactúan | Celulolíticos, fijadores, nitrificantes, hongos… |
| **Ecosistema** | Comunidades + entorno físico-químico | El suelo del campo |
| **Hábitat** | Parte del ecosistema donde vive una población | Agregados superficiales |
| **Microambiente** | Entorno inmediato (µm–mm), cambia rápido | Interior de un agregado de 3 mm |
| **Nicho** | Recursos y condiciones para crecer | Oxidar NH₃ con O₂ en la superficie del agregado |
- **Consorcio**: asociación tan estrecha que funciona como una unidad
# Cómo se estudia
- **Dependiente de cultivo**: medios selectivos y diferenciales · recuentos (UFC, NMP)
- **Independiente de cultivo** (< 1 % crece en placa): **16S** (bacterias y arqueas; ≈ 1500 pb, V1–V9, se usa V3–V4; SILVA) · **18S** (eucariotas; V4, V9) · **ITS** (hongos, especie; UNITE) · **metagenómica** (genes potenciales) · **metatranscriptómica / metaproteómica** (lo que se expresa) · **FISH** (dónde y con quién) · **isótopos estables** ¹³C/¹⁵N (quién come qué)
! El 16S no dice si la célula está viva ni activa; la PCR favorece a unos grupos
# Diversidad
- **Riqueza**: nº de especies · **uniformidad**: cómo se reparten · **Shannon** combina ambas
- La contaminación y el estrés **bajan** la diversidad (dominan pocas tolerantes)
# Microambientes
- En un agregado de 3 mm: O₂ fuera, **anoxia dentro** → aerobios y anaerobios a milímetros; nitrificación y desnitrificación en el mismo gramo
- La mayoría vive **adherida** a partículas (microcolonias, biopelículas)
# Interacciones
| Tipo | A | B | ¿Obligada? | Ejemplo |
|---|---|---|---|---|
| Neutralismo | 0 | 0 | — | Poblaciones separadas |
| **Mutualismo** | + | + | **Sí** | Líquenes, *Rhizobium*-leguminosa, rumen |
| **Cooperación** | + | + | No | *Nitrosomonas* + *Nitrobacter* |
| **Comensalismo** | + | 0 | No | Aerobio gasta O₂ → anaerobio; cometabolismo |
| Competencia | − | − | No | Mismo sustrato |
| **Amensalismo** | − | 0 | No | Antibióticos, bacteriocinas |
| Depredación | + | − | No | Protozoos, *Bdellovibrio* |
| Parasitismo | + | − | Sí | Bacteriófagos |
- **Simbiosis** (de Bary, 1879): asociación íntima y prolongada; incluye mutualismo, comensalismo y parasitismo
- **Sintrofía**: se aportan sustratos; obligada si ninguna crece sin la otra (degradador de ácidos grasos + consumidor de H₂ en el digestor)
- Cooperación del azufre: *Desulfuromonas* (acetato + S⁰ → H₂S) ⇄ *Chlorobium* (H₂S → S⁰ con luz)
- **Cometabolismo**: *Mycobacterium vaccae* oxida ciclohexano mientras crece con propano, sin sacar energía; *Pseudomonas* usa el ciclohexanol → **biorremediación**
`,
    theory: [
      { t: 'De la célula al ecosistema', h: R`
<div class="tw"><table class="t"><thead><tr><th>Nivel</th><th>Qué es</th><th>Ejemplo: un gramo de suelo</th></tr></thead><tbody>
<tr><td><strong>Población</strong></td><td>Células de una misma especie en el mismo lugar y momento; a menudo descienden de una sola célula</td><td>Todas las <em>Nitrosomonas</em> de ese gramo</td></tr>
<tr><td><strong>Gremio</strong></td><td>Poblaciones metabólicamente similares que explotan los mismos recursos de forma parecida</td><td>Los oxidadores de amonio (<em>Nitrosomonas</em>, arqueas nitrificantes…): todos sacan energía de NH₃ → NO₂⁻</td></tr>
<tr><td><strong>Comunidad</strong></td><td>Conjunto de gremios: poblaciones de varias especies que viven asociadas e interactúan</td><td>Celulolíticos, fijadores de N₂, nitrificantes, desnitrificantes, hongos…: miles de especies</td></tr>
<tr><td><strong>Ecosistema</strong></td><td>Las comunidades y su entorno físico y químico funcionando como una unidad</td><td>El suelo del campo: minerales, agua, aire, raíces y materia orgánica</td></tr>
<tr><td><strong>Hábitat</strong></td><td>Parte del ecosistema donde vive una población</td><td>Los agregados del suelo superficial</td></tr>
<tr><td><strong>Microambiente</strong></td><td>Entorno inmediato de la célula (micras a milímetros); cambia muy deprisa</td><td>El interior de un agregado de 3 mm: O₂ fuera, anoxia en el centro</td></tr>
<tr><td><strong>Nicho</strong></td><td>Recursos y condiciones que permiten crecer a una población</td><td>Oxidar amonio con O₂ en la superficie del agregado</td></tr>
</tbody></table></div>
<p><strong>Comunidad microbiana:</strong> poblaciones de varias especies que interactúan desarrollando múltiples actividades funcionales (Díaz y Wacher, 2003).</p>
<div class="key"><p>En el ambiente los microorganismos no viven como poblaciones aisladas, sino en <strong>comunidades organizadas en gremios</strong>. Su actividad cambia el microambiente y, con él, quién puede vivir allí. Un <strong>consorcio</strong> es una asociación tan estrecha entre especies que funciona como una unidad.</p></div>` },
      { t: 'Cómo se estudia una comunidad', h: R`
<div class="tw"><table class="t"><thead><tr><th>Enfoque</th><th>Técnica</th><th>Qué nos dice</th></tr></thead><tbody>
<tr><td rowspan="2">Dependiente de cultivo</td><td>Aislamiento en medios selectivos y diferenciales</td><td>Quién crece en el laboratorio; permite estudiar su fisiología</td></tr>
<tr><td>Recuentos de viables (UFC, NMP)</td><td>Cuántos hay de un grupo funcional (prácticas 3a–3c)</td></tr>
<tr><td rowspan="5">Independiente de cultivo</td><td>Secuenciación del gen del ARNr 16S (o 18S, ITS)</td><td>Quién está y en qué proporción (composición y diversidad)</td></tr>
<tr><td>Metagenómica</td><td>Qué genes y funciones potenciales tiene la comunidad</td></tr>
<tr><td>Metatranscriptómica y metaproteómica</td><td>Qué genes se expresan y qué proteínas se producen realmente</td></tr>
<tr><td>FISH (hibridación con sondas fluorescentes)</td><td>Dónde está cada grupo y con quién convive</td></tr>
<tr><td>Isótopos estables</td><td>Quién consume un sustrato marcado con ¹³C o ¹⁵N</td></tr>
</tbody></table></div>
<p>Hace falta lo independiente de cultivo porque en muchos ambientes <strong>menos del 1 %</strong> de los microorganismos crece en los medios convencionales (la gran anomalía del recuento en placa, <a href="#micro.crecimiento">Tema 6</a>).</p>
<h3>Los genes marcadores: 16S, 18S e ITS</h3>
<p>Son genes del ARN ribosómico, presentes en todas las células: tienen zonas <strong>conservadas</strong> (para diseñar cebadores universales) alternadas con zonas <strong>variables</strong> (para distinguir grupos).</p>
<div class="tw"><table class="t"><thead><tr><th></th><th>ARNr 16S</th><th>ARNr 18S</th><th>ITS</th></tr></thead><tbody>
<tr><td>Quién</td><td>Bacterias y arqueas</td><td>Eucariotas: protistas, algas, hongos, microfauna</td><td>Sobre todo hongos (código de barras oficial)</td></tr>
<tr><td>Gen</td><td>≈ 1500 pb, 9 regiones variables (V1–V9); se secuencia V3–V4</td><td>≈ 1800 pb; regiones V4 y V9</td><td>Espaciador entre 18S y 28S (ITS1–5.8S–ITS2), muy variable</td></tr>
<tr><td>Resolución</td><td>Género, a veces especie</td><td>Grandes grupos, a veces género</td><td>Especie</td></tr>
<tr><td>Base de datos</td><td>SILVA</td><td>SILVA</td><td>UNITE</td></tr>
</tbody></table></div>
<p>Flujo: muestra → ADN de toda la comunidad → PCR del gen marcador → secuenciación masiva → comparación con bases de datos → quién está y en qué proporción.</p>
<div class="ojo"><p><strong>Limitaciones:</strong> la PCR favorece a unos grupos, cada especie tiene un número distinto de copias del gen y el ADN no dice si la célula está viva ni activa. Para saber qué hacen: metagenómica y metatranscriptómica.</p></div>
<h3>Riqueza y uniformidad</h3>
<ul>
<li><strong>Riqueza:</strong> número de especies (o de secuencias distintas).</li>
<li><strong>Uniformidad:</strong> cómo se reparten los individuos entre especies.</li>
<li><strong>Índices de diversidad</strong> (Shannon): combinan las dos. Dos comunidades con 5 especies tienen la misma riqueza, pero es más diversa la que las tiene repartidas por igual que la dominada por una sola.</li>
<li>En ecología microbiana la diversidad suele <strong>bajar con la contaminación o el estrés</strong>: dominan unas pocas especies tolerantes.</li>
</ul>` },
      { t: 'Para una bacteria, un grano de suelo es un mundo', h: R`
<figure class="fig"><svg viewBox="0 0 520 260" role="img" aria-label="Corte de un agregado de suelo de unos 3 mm: el oxígeno baja del 21 % en el borde a 0 en el centro; en la periferia viven aerobios, en una capa intermedia microaerófilos y en el centro anaerobios">
<circle cx="150" cy="130" r="110" class="fl2" fill-opacity=".25" stroke="currentColor"/>
<circle cx="150" cy="130" r="72" class="fl3" fill-opacity=".25" stroke="currentColor" stroke-dasharray="4 3"/>
<circle cx="150" cy="130" r="38" class="fl1" fill-opacity=".35" stroke="currentColor" stroke-dasharray="4 3"/>
<g font-size="13" fill="currentColor">
<text x="150" y="134" text-anchor="middle" font-weight="700">0 % O₂</text>
<line x1="230" y1="60" x2="310" y2="50" stroke="currentColor"/><text x="315" y="54">Aerobios (borde, con O₂)</text>
<line x1="205" y1="110" x2="310" y2="110" stroke="currentColor"/><text x="315" y="114">Microaerófilos</text>
<line x1="170" y1="150" x2="310" y2="170" stroke="currentColor"/><text x="315" y="174">Anaerobios (centro)</text>
<text x="150" y="255" text-anchor="middle">agregado de suelo (≈ 3 mm)</text>
</g>
</svg><figcaption>El oxígeno no llega al centro de un agregado aunque el suelo esté bien aireado.</figcaption></figure>
<ul>
<li><strong>Microambientes:</strong> en pocos milímetros cambian el oxígeno, el agua, el pH y los nutrientes.</li>
<li><strong>Consecuencia:</strong> aerobios y anaerobios conviven a escasa distancia, y procesos opuestos (<strong>nitrificación y desnitrificación</strong>) ocurren en el mismo gramo de suelo.</li>
<li><strong>Superficies:</strong> la mayoría de los microorganismos del suelo viven <strong>adheridos</strong> a partículas, en microcolonias y biopelículas.</li>
</ul>` },
      { t: 'Tipos de interacciones entre poblaciones', h: R`
<p><strong>Simbiosis</strong> («vivir juntos»; de Bary, 1879): asociación íntima y prolongada entre especies distintas, que suele implicar coevolución. En biología incluye <strong>mutualismo, comensalismo y parasitismo</strong> (en el lenguaje común se usa como sinónimo de mutualismo).</p>
<div class="tw"><table class="t"><thead><tr><th>Interacción</th><th>A</th><th>B</th><th>¿Obligada?</th><th>En qué consiste</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Neutralismo</td><td>0</td><td>0</td><td>—</td><td>Conviven sin afectarse</td><td>Poco frecuente: poblaciones separadas o inactivas</td></tr>
<tr><td><strong>Mutualismo</strong></td><td>+</td><td>+</td><td>Sí</td><td>Asociación estrecha y específica; ambos ganan</td><td>Líquenes, <em>Rhizobium</em>–leguminosas, rumen</td></tr>
<tr><td><strong>Cooperación</strong></td><td>+</td><td>+</td><td>No</td><td>Metabolismos complementarios; pueden vivir por separado</td><td><em>Nitrosomonas</em> (NH₄⁺ → NO₂⁻) y <em>Nitrobacter</em> (NO₂⁻ → NO₃⁻)</td></tr>
<tr><td><strong>Comensalismo</strong></td><td>+</td><td>0</td><td>No</td><td>Uno aprovecha productos o cambios del medio que genera el otro</td><td>Un aerobio agota el O₂ y deja crecer a un anaerobio; cometabolismo</td></tr>
<tr><td>Competencia</td><td>−</td><td>−</td><td>No</td><td>Usan el mismo recurso limitante</td><td>Bacterias que consumen el mismo sustrato</td></tr>
<tr><td><strong>Amensalismo</strong></td><td>−</td><td>0</td><td>No</td><td>Uno produce sustancias que inhiben al otro</td><td>Productores de antibióticos y bacteriocinas</td></tr>
<tr><td>Depredación</td><td>+</td><td>−</td><td>No</td><td>El depredador ingiere o consume a la presa</td><td>Protozoos, <em>Bdellovibrio</em></td></tr>
<tr><td>Parasitismo</td><td>+</td><td>−</td><td>Sí</td><td>El parásito vive a costa del hospedador</td><td>Bacteriófagos</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Mira los signos: <strong>++</strong> ganan los dos (obligado = mutualismo; opcional = cooperación); <strong>+0</strong> comensalismo; <strong>−0</strong> amensalismo (el «a-» de <strong>a</strong>ntibiótico); <strong>+−</strong> depredación (se lo come) o parasitismo (vive de él); <strong>−−</strong> competencia.</p></div>` },
      { t: 'Mutualismo', h: R`
<ul>
<li>Interacción positiva <strong>obligada</strong>: ambas poblaciones ganan y, en ese hábitat, <strong>no pueden vivir por separado</strong>.</li>
<li><strong>Muy específica:</strong> un miembro no se puede sustituir por cualquier otro.</li>
<li>Requiere proximidad física; a menudo uno vive dentro del otro (<strong>endosimbiosis</strong>).</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Ejemplo</th><th>Qué da cada uno</th></tr></thead><tbody>
<tr><td><strong>Líquenes</strong></td><td>El hongo (micobionte) da soporte, agua y sales; el alga o la cianobacteria (fotobionte) aporta azúcares. Colonizan rocas desnudas e inician la formación del suelo</td></tr>
<tr><td><strong>Microbiota del rumen</strong></td><td>Los microorganismos degradan la celulosa que la vaca no puede digerir y reciben un hábitat cálido, estable y con alimento continuo</td></tr>
<tr><td><strong><em>Rhizobium</em> y leguminosas</strong></td><td>La bacteria fija N₂ en los nódulos de la raíz y la planta le da compuestos de carbono y un ambiente protegido</td></tr>
</tbody></table></div>` },
      { t: 'Cooperación y sintrofía', h: R`
<p>Interacción positiva <strong>no obligada</strong>: en un hábitat ambas ganan, pero pueden separarse y siguen siendo viables. Es <strong>poco específica</strong>: un socio puede sustituirse por otro que haga lo mismo. Ganan porque una elimina tóxicos o inhibidores para la otra (consume el O₂), se intercambian nutrientes, factores de crecimiento o sustratos, o juntas crecen más rápido o aprovechan mejor un recurso.</p>
<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="Ciclo del azufre entre dos bacterias: Desulfuromonas reduce azufre elemental a H2S oxidando acetato; Chlorobium, con luz, oxida el H2S a azufre elemental fijando CO2">
${ARW}
<g font-size="14" fill="currentColor" text-anchor="middle">
<rect x="20" y="60" width="170" height="70" rx="12" class="fl2" fill-opacity=".25"/><text x="105" y="90" font-weight="700">Desulfuromonas</text><text x="105" y="112" font-size="12">acetato + S⁰ → CO₂ + H₂S</text>
<rect x="370" y="60" width="170" height="70" rx="12" class="fl3" fill-opacity=".3"/><text x="455" y="90" font-weight="700">Chlorobium</text><text x="455" y="112" font-size="12">H₂S + CO₂ + luz → S⁰ + MO</text>
<text x="280" y="38" font-weight="700">H₂S</text><text x="280" y="186" font-weight="700">S⁰</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M190 75 Q280 20 370 75" marker-end="url(#mah)"/><path d="M370 118 Q280 175 190 118" marker-end="url(#mah)"/></g>
</svg><figcaption>Cooperación no obligada: cada una crece por separado si tiene sus sustratos.</figcaption></figure>
<div class="key"><p><strong>Sintrofía:</strong> dos o más poblaciones se aportan mutuamente nutrientes, factores de crecimiento o sustratos. Cuando en un hábitat ninguna puede crecer sin la otra, la cooperación se vuelve <strong>obligada</strong>. Ejemplo: en el digestor de una depuradora una bacteria solo degrada un ácido graso si no se acumula H₂, y otra vive de consumir ese H₂; si quitas la segunda, la primera se para.</p></div>` },
      { t: 'Comensalismo y cometabolismo', h: R`
<p>Interacción positiva <strong>no obligada</strong>: el comensal gana y el otro ni gana ni pierde. El comensal aprovecha:</p>
<ul>
<li>Un <strong>hábitat modificado</strong> (un aerobio consume el O₂ y crea un ambiente anóxico para un anaerobio).</li>
<li><strong>Factores de crecimiento</strong> y vitaminas.</li>
<li>Compuestos <strong>transformados</strong> más disponibles (la degradación de la celulosa libera azúcares).</li>
<li>Productos del <strong>cometabolismo</strong> de otro.</li>
</ul>
<div class="ej"><p><strong>Cometabolismo del ciclohexano:</strong> <em>Mycobacterium vaccae</em>, mientras crece con propano, oxida el ciclohexano <strong>sin obtener energía de él</strong>; <em>Pseudomonas</em> aprovecha el ciclohexanol resultante.</p></div>
<div class="eco"><p>El cometabolismo es clave en la <strong>biodegradación de contaminantes</strong> (biorremediación, Temas 10-11).</p></div>
<div class="note"><p>Nitrificación en dos pasos (cooperación): <em>Nitrosomonas</em>: 2 NH₄⁺ + 3 O₂ → 2 NO₂⁻ + 4 H⁺ + 2 H₂O. <em>Nitrobacter</em>: 2 NO₂⁻ + O₂ → 2 NO₃⁻.</p></div>
<div class="note"><p>El PDF del Tema 7.1 llega hasta aquí (sesión 5). El programa incluye además quorum sensing, biopelículas, tapetes microbianos y las interacciones con plantas y animales (sesiones 6 y 7); se añadirán cuando tengas esas diapositivas.</p></div>` },
    ],
    map: { t: 'Comunidades microbianas', c: [
      { t: 'Niveles', c: [{ t: 'Población → gremio → comunidad → ecosistema' }, { t: 'Hábitat, microambiente, nicho' }, { t: 'Consorcio' }] },
      { t: 'Estudio', c: [{ t: 'Cultivo: medios, UFC, NMP' }, { t: '16S / 18S / ITS' }, { t: 'Metagenómica, FISH, isótopos' }] },
      { t: 'Diversidad', c: [{ t: 'Riqueza' }, { t: 'Uniformidad' }, { t: 'Shannon' }] },
      { t: 'Interacciones', c: [{ t: 'Mutualismo (++, obligada)' }, { t: 'Cooperación / sintrofía' }, { t: 'Comensalismo / cometabolismo' }, { t: 'Competencia, amensalismo' }, { t: 'Depredación, parasitismo' }] },
    ] },
    cards: [
      { f: 'Gremio', b: 'Poblaciones metabólicamente similares que explotan los mismos recursos de forma parecida (los oxidadores de amonio).' },
      { f: 'Comunidad microbiana', b: 'Conjunto de gremios: poblaciones de varias especies que viven asociadas e interactúan.' },
      { f: 'Microambiente', b: 'Entorno inmediato de una célula (micras a milímetros); cambia muy deprisa (interior de un agregado).' },
      { f: 'Nicho', b: 'Recursos y condiciones que permiten crecer a una población.' },
      { f: 'Consorcio', b: 'Asociación entre especies tan estrecha que funciona como una unidad.' },
      { f: '¿Qué proporción crece en medios convencionales?', b: 'Menos del 1 % en muchos ambientes.' },
      { f: 'ARNr 16S', b: 'Gen marcador de bacterias y arqueas: ≈ 1500 pb, 9 regiones variables (se usa V3–V4); resuelve género; base de datos SILVA.' },
      { f: 'ITS', b: 'Espaciador entre 18S y 28S: código de barras de los hongos; resuelve especie; base UNITE.' },
      { f: 'Metagenómica frente a metatranscriptómica', b: 'Metagenómica: genes y funciones potenciales. Metatranscriptómica: genes que se expresan realmente.' },
      { f: 'FISH', b: 'Hibridación con sondas fluorescentes: dónde está cada grupo y con quién convive.' },
      { f: 'Isótopos estables', b: 'Sustrato marcado con ¹³C o ¹⁵N para saber quién lo consume.' },
      { f: 'Limitaciones del 16S', b: 'Sesgo de la PCR, distinto nº de copias por especie y no dice si la célula está viva o activa.' },
      { f: 'Riqueza y uniformidad', b: 'Riqueza: nº de especies. Uniformidad: cómo se reparten los individuos. Shannon combina ambas.' },
      { f: 'Efecto de la contaminación en la diversidad', b: 'La baja: dominan unas pocas especies tolerantes.' },
      { f: '¿Cómo conviven aerobios y anaerobios en el suelo?', b: 'En microambientes: el O₂ no llega al centro de los agregados de unos milímetros.' },
      { f: 'Simbiosis (sentido biológico)', b: 'Asociación íntima y prolongada entre especies (de Bary, 1879): incluye mutualismo, comensalismo y parasitismo.' },
      { f: 'Mutualismo frente a cooperación', b: 'Los dos ganan en ambos. Mutualismo: obligado y específico. Cooperación: no obligada y poco específica.' },
      { f: 'Ejemplos de mutualismo', b: 'Líquenes, Rhizobium–leguminosas y microbiota del rumen.' },
      { f: 'Sintrofía', b: 'Poblaciones que se aportan sustratos mutuamente; obligada cuando ninguna crece sin la otra (degradador de ácidos grasos + consumidor de H₂).' },
      { f: 'Comensalismo', b: '+/0: el comensal aprovecha productos o cambios del medio que genera el otro, que ni gana ni pierde.' },
      { f: 'Cometabolismo', b: 'Transformar un compuesto sin obtener energía de él mientras se crece con otro (M. vaccae oxida ciclohexano creciendo con propano). Clave en biorremediación.' },
      { f: 'Amensalismo', b: '−/0: uno produce sustancias que inhiben al otro (antibióticos, bacteriocinas).' },
      { f: 'Depredación frente a parasitismo', b: 'Ambos +/−. Depredación: lo consume (protozoos, Bdellovibrio). Parasitismo: vive a su costa (bacteriófagos).' },
    ],
    quiz: [
      { q: 'Todas las bacterias que oxidan amonio en un suelo forman un…', o: ['población', 'gremio', 'ecosistema', 'nicho'], a: 1 },
      { q: '¿Qué técnica dice qué genes se expresan realmente?', o: ['16S', 'Metagenómica', 'Metatranscriptómica', 'Recuento en placa'], a: 2 },
      { q: 'El código de barras de los hongos es…', o: ['16S', '18S', 'ITS', '23S'], a: 2 },
      { q: 'Para saber dónde está cada grupo en una muestra usarías…', o: ['FISH', 'NMP', 'Shannon', 'PCR del 16S'], a: 0 },
      { q: 'Nitrosomonas y Nitrobacter forman una relación de…', o: ['mutualismo', 'cooperación', 'parasitismo', 'amensalismo'], a: 1 },
      { q: 'Un productor de antibióticos frente a sus vecinos es un caso de…', o: ['comensalismo', 'amensalismo', 'competencia', 'mutualismo'], a: 1 },
      { q: 'Un bacteriófago y su bacteria: …', o: ['depredación', 'parasitismo', 'neutralismo', 'cooperación'], a: 1 },
      { q: 'Oxidar un contaminante sin sacar energía de él mientras se crece con otro sustrato es…', o: ['sintrofía', 'cometabolismo', 'fermentación', 'amensalismo'], a: 1 },
      { q: 'Los líquenes son un ejemplo de…', o: ['cooperación', 'mutualismo', 'comensalismo', 'competencia'], a: 1 },
      { q: 'Dos comunidades con 5 especies cada una: una reparte por igual y otra la domina una especie. ¿Cuál es más diversa?', o: ['La uniforme', 'La dominada', 'Iguales (misma riqueza)', 'No se puede saber'], a: 0 },
    ],
    order: [{ t: 'De menor a mayor nivel de organización', i: ['Población', 'Gremio', 'Comunidad', 'Ecosistema'] }],
    match: [{ t: 'Interacción y ejemplo', p: [['Mutualismo', 'Rhizobium–leguminosa'], ['Cooperación', 'Nitrosomonas + Nitrobacter'], ['Comensalismo', 'Aerobio que gasta el O₂ para un anaerobio'], ['Amensalismo', 'Bacteriocinas'], ['Depredación', 'Bdellovibrio'], ['Parasitismo', 'Bacteriófago']] },
      { t: 'Técnica y qué dice', p: [['16S', 'Quién está'], ['Metagenómica', 'Genes potenciales'], ['Metatranscriptómica', 'Qué se expresa'], ['FISH', 'Dónde está'], ['Isótopos estables', 'Quién come qué']] }],
    prac: ['interacGen', 'vf7'],
    links: [],
  });

  /* ===================================================================== */
  /*  TEMA 8 · MICROORGANISMOS EN EL ENTORNO                                */
  /* ===================================================================== */
  T.push({
    id: 'entorno', group: 't8', title: 'Tema 8 · Microorganismos en el entorno', short: 'Tema 8 · Ambientes microbianos',
    src: 'Diapositivas del Tema 8 «Microorganismos en el entorno»',
    intro: R`Los grandes ambientes microbianos: el <strong>suelo</strong> (rizosfera, horizontes, subsuelo, disbiosis), el <strong>mar</strong> (zonas por profundidad, fuentes hidrotermales), los <strong>lagos</strong> (estratificación) y los <strong>ríos</strong> (autodepuración y DBO), el <strong>aire</strong> (bioaerosoles), la ciudad y los <strong>microplásticos</strong> (plastisfera).`,
    sheet: R`
# Suelo
- Agua y O₂ muy variables (drenado → más O₂; encharcado → menos) · N y P limitantes · **10⁸–10⁹ cél/g** (solo un 10 % caracterizado)
- Uno de los ecosistemas **más diversos**
- **Rizosfera**: zona que rodea las raíces · **rizobioma**: microbioma de la raíz · **exudados** (azúcares, aminoácidos, ácidos) reclutan microbios = **efecto rizosfera**
- Hongos (hifas: agua, nutrientes, «autopistas» bacterianas) · nematodos y protozoos (depredan) · fagos (regulan y transfieren genes)
| Horizonte | Actividad |
|---|---|
| O | Materia vegetal |
| **A** | Mucha MO, raíces: **alta** |
| B | Subsuelo, poca MO: intermedia |
| C | Desde la roca: baja |
- **Filosfera**: hojas y tallos · **subsuelo**: fermentación, sulfatorreducción, acetogénesis, metanogénesis · **profundo** (> 300 m): sulfatorreductores, metanógenos, homoacetógenos
- **Disbiosis**: uso del suelo, salinización, cambio climático · *Pseudomonas chlororaphis* mejora la tolerancia a la sal
# Mar
- Gradientes: luz, T, presión, sal, O₂, nutrientes
| Zona | Qué hay |
|---|---|
| Costera | Más nutrientes; virus que lisan y reciclan |
| **Fótica** (0–200 m) | Fitoplancton: cianobacterias, microalgas |
| **Mesopelágica** (200–1000 m) | Heterótrofos y quimiolitótrofos; degradan lo que cae |
| **Profunda** (> 1000 m) | Sin luz, frío, presión: psicrófilos, **piezófilos**, oligótrofos |
- **Fuentes hidrotermales**: H₂S, H₂, Fe²⁺, CH₄ → producción primaria por **quimiosíntesis** (oxidadores de azufre); termófilos e hipertermófilos
# Lagos templados
- **Verano**: estratificación: **epilimnio** (cálido, luz, O₂) / **metalimnio** (termoclina) / **hipolimnio** (frío, puede quedarse sin O₂)
- **Otoño y primavera**: mezcla · **invierno**: estratificación inversa (0 °C arriba, 4 °C abajo)
# Ríos: autodepuración
- Zona **limpia** → **degradación** (heterótrofos, consumen O₂) → **séptica** (sin O₂, anaerobios) → **recuperación** (reaireación, fotosíntesis) → limpia
- **DBO₅**: O₂ que consumen los microbios para oxidar la materia orgánica · **5 días, 20 °C, oscuridad**
# Aire
- Medio de **dispersión**, no de crecimiento · bacterias, **endosporas**, esporas fúngicas, virus en gotas
- **Bioaerosoles**: fuentes naturales y antrópicas · dependen del **tamaño aerodinámico**, humedad, UV
- Riesgos: *M. tuberculosis*, *Legionella*, gripe, *Aspergillus* · alergias · contaminación · **biodeterioro** · control: ventilación, filtración, PCR
# Ciudad y plásticos
- Biopelículas en tuberías, oportunistas, genes de resistencia · **vigilancia de aguas residuales**
- **Microplásticos** < 5 mm · **plastisfera**: comunidad que coloniza los plásticos (distinta de la del entorno) · transporta patógenos y genes de resistencia
- *Ideonella sakaiensis* degrada **PET** · la mayoría de plásticos se degrada lenta y limitadamente
`,
    theory: [
      { t: 'El suelo', h: R`
<p>Los suelos son sistemas dinámicos que tardan mucho en formarse por procesos físicos, químicos y biológicos.</p>
<ul>
<li>Disponibilidad de <strong>agua muy variable</strong> (se absorbe o queda en superficie).</li>
<li><strong>Oxígeno</strong> variable (difunde más que en el agua): suelos <strong>drenados</strong> → más O₂; <strong>encharcados</strong> → menos.</li>
<li>Nutrientes muy variables; <strong>N y P</strong> son los inorgánicos limitantes.</li>
<li><strong>10⁸–10⁹ células/g</strong>, de las que solo se ha caracterizado un 10 %.</li>
</ul>
<p>Es uno de los ecosistemas microbianos <strong>más diversos</strong> del mundo.</p>
<h3>Rizosfera</h3>
<p><strong>Rizosfera:</strong> la zona que rodea las raíces. <strong>Rizobioma:</strong> el microbioma de la raíz (bacterias, hongos, arqueas y virus). Funciones: aportan nutrientes y salud a la planta; oxidación, nitrificación, amonificación y fijación de N para descomponer la materia orgánica; fuente de carbono y nutrientes; resistencia al estrés (sequía, metales pesados, infecciones).</p>
<ul>
<li>Las raíces liberan <strong>exudados</strong> (azúcares, aminoácidos, ácidos orgánicos) que favorecen a ciertos microorganismos.</li>
<li>Los beneficiosos facilitan nutrientes, agua y protección frente a patógenos.</li>
<li><strong>Efecto rizosfera:</strong> las raíces cambian la abundancia, actividad y composición de las comunidades respecto al suelo de alrededor; los exudados varían con la especie vegetal, su etapa y el ambiente, y <strong>reclutan selectivamente</strong> microorganismos.</li>
</ul>
<p><strong>Otros organismos del suelo:</strong> los <strong>hongos</strong> transportan agua y nutrientes por sus hifas y sirven de vía de dispersión para bacterias; <strong>nematodos y protozoos</strong> regulan las poblaciones por depredación; los <strong>bacteriófagos</strong> regulan bacterias y favorecen la transferencia horizontal de genes.</p>
<h3>Horizontes</h3>
<div class="tw"><table class="t"><thead><tr><th>Horizonte</th><th>Qué es</th><th>Actividad microbiana</th></tr></thead><tbody>
<tr><td>O</td><td>Capa de materia vegetal</td><td>—</td></tr>
<tr><td>A</td><td>Suelo superficial: mucha materia orgánica, agricultura, plantas</td><td><strong>Alta</strong></td></tr>
<tr><td>B</td><td>Subsuelo: minerales, humus; poca materia orgánica</td><td>Intermedia</td></tr>
<tr><td>C</td><td>Suelo base, a partir de la roca</td><td>Baja</td></tr>
</tbody></table></div>
<h3>Dónde viven</h3>
<ol>
<li><strong>Asociados a partículas minerales y materia orgánica:</strong> en superficies, agregados y poros, a menudo en biopelículas; descomponen materia orgánica y mueven los ciclos.</li>
<li><strong>Filosfera:</strong> superficies aéreas de las plantas (hojas, tallos): bacterias, hongos, levaduras; dependen de humedad, temperatura, radiación y nutrientes; pueden proteger frente a patógenos.</li>
<li><strong>Subsuelo:</strong> aerobios, microaerófilos, facultativos y anaerobios estrictos según profundidad, O₂, agua y geología; menos biomasa con la profundidad; fermentación, reducción de sulfato, acetogénesis y metanogénesis (arqueas que hacen CH₄ desde H₂ y CO₂).</li>
<li><strong>Subsuelo profundo (&gt; 300 m):</strong> comunidades adaptadas a la escasez de nutrientes y energía; en anoxia, sulfatorreductores, metanógenos y homoacetógenos. Dependen de la geoquímica, no solo de la profundidad.</li>
</ol>
<h3>Disbiosis del suelo</h3>
<ul>
<li>Cambios de uso y prácticas agrícolas alteran composición, diversidad y actividad.</li>
<li>Se alteran los ciclos de nutrientes y la fertilidad.</li>
<li><strong>Salinización:</strong> afecta a microorganismos beneficiosos para las plantas.</li>
<li><strong>Cambio climático:</strong> puede favorecer enfermedades vegetales.</li>
<li>Algunas cepas de <em>Pseudomonas chlororaphis</em> y <em>P. extremorientalis</em> mejoran la tolerancia de las plantas a la sal.</li>
</ul>
<div class="ej"><p><strong>Arrozales:</strong> la inundación reduce el O₂ y cambia las comunidades y los ciclos; si además hay salinización, se resienten la actividad microbiana, la fijación de nitrógeno y la fertilidad.</p></div>` },
      { t: 'El medio marino', h: R`
<p>El mayor ecosistema acuático, con gradientes de luz, temperatura, presión, salinidad, oxígeno y nutrientes, y ambientes muy distintos (costas, océano abierto, columna de agua, fondos). Los microorganismos marinos hacen la fotosíntesis del fitoplancton, degradan la materia orgánica, reciclan nutrientes, mueven los ciclos del C, N y S y almacenan carbono en el océano.</p>
<div class="tw"><table class="t"><thead><tr><th>Zona</th><th>Profundidad</th><th>Características</th></tr></thead><tbody>
<tr><td>Costera</td><td>—</td><td>Más nutrientes por aportes terrestres; mucho fitoplancton y bacterias; los <strong>virus</strong> regulan las poblaciones por lisis, reciclan nutrientes y aportan diversidad genética</td></tr>
<tr><td><strong>Fótica</strong></td><td>≈ 0–200 m</td><td>Luz suficiente para la fotosíntesis: mucha producción primaria (cianobacterias, microalgas); heterótrofos; parte de la materia orgánica se hunde</td></tr>
<tr><td><strong>Mesopelágica</strong></td><td>200–1000 m</td><td>La luz desaparece; predominan heterótrofos y quimiolitótrofos que degradan lo que cae; bacterias y arqueas en los ciclos del C y N</td></tr>
<tr><td><strong>Profunda</strong></td><td>&gt; 1000 m</td><td>Sin luz, fría, alta presión y poca materia orgánica: bacterias y arqueas adaptadas (psicrófilos, barotolerantes, <strong>piezófilos o barófilos</strong>, oligótrofos)</td></tr>
</tbody></table></div>
<h3>Fuentes hidrotermales submarinas</h3>
<ul>
<li>Temperaturas altas y fluidos ricos en compuestos inorgánicos reducidos (<strong>H₂S, H₂, Fe²⁺, CH₄</strong>).</li>
<li>La producción primaria se basa en la <strong>quimiosíntesis</strong>, independiente de la luz.</li>
<li>Abundan los <strong>quimiolitótrofos</strong>, sobre todo oxidadores de azufre, y termófilos e hipertermófilos (mesófilos en las zonas de mezcla).</li>
</ul>` },
      { t: 'Lagos y ríos', h: R`
<h3>Estratificación térmica en lagos templados</h3>
<p>La estratificación y la mezcla deciden dónde viven aerobios y anaerobios y qué procesos ocurren.</p>
<figure class="fig"><svg viewBox="0 0 520 220" role="img" aria-label="Lago estratificado en verano: arriba el epilimnio, cálido, iluminado y oxigenado; en medio el metalimnio, con fuerte gradiente de temperatura; abajo el hipolimnio, frío y con posible falta de oxígeno">
<rect x="20" y="20" width="320" height="55" class="fl2" fill-opacity=".3"/><rect x="20" y="75" width="320" height="35" class="fl3" fill-opacity=".3"/><rect x="20" y="110" width="320" height="90" class="fl1" fill-opacity=".2"/>
<g font-size="13" fill="currentColor">
<text x="180" y="45" text-anchor="middle" font-weight="700">Epilimnio</text><text x="180" y="63" text-anchor="middle">cálido, luz, O₂</text>
<text x="180" y="97" text-anchor="middle" font-weight="700">Metalimnio (termoclina)</text>
<text x="180" y="150" text-anchor="middle" font-weight="700">Hipolimnio</text><text x="180" y="168" text-anchor="middle">frío, sin mezcla, puede agotar el O₂</text>
<text x="355" y="50">verano:</text><text x="355" y="68">estratificado</text><text x="355" y="140">otoño y primavera:</text><text x="355" y="158">mezcla</text>
</g>
</svg><figcaption>Estratificación de verano de un lago templado.</figcaption></figure>
<div class="tw"><table class="t"><thead><tr><th>Estación</th><th>Qué pasa</th></tr></thead><tbody>
<tr><td>Verano</td><td><strong>Estratificación:</strong> epilimnio (cálido, iluminado, oxigenado), metalimnio (fuerte gradiente térmico) e hipolimnio (frío, poca mezcla, posible agotamiento de O₂)</td></tr>
<tr><td>Otoño</td><td><strong>Mezcla:</strong> el enfriamiento y el viento hacen circular el agua y redistribuyen O₂, nutrientes y microorganismos</td></tr>
<tr><td>Invierno</td><td><strong>Estratificación inversa:</strong> en lagos helados, superficie cerca de 0 °C y fondo cerca de 4 °C; poca circulación, puede bajar el O₂</td></tr>
<tr><td>Primavera</td><td><strong>Mezcla:</strong> temperaturas homogéneas; se redistribuyen nutrientes y O₂</td></tr>
</tbody></table></div>
<h3>Autodepuración de los ríos</h3>
<p>Capacidad natural de un río para reducir la carga contaminante por procesos físicos, químicos y biológicos, sobre todo <strong>microbianos</strong>. Depende del caudal, la temperatura, la oxigenación, la carga orgánica y el vertido. Tras un vertido de materia orgánica biodegradable:</p>
<ol>
<li><strong>Zona limpia:</strong> mucho O₂ y poca carga orgánica.</li>
<li><strong>Zona de degradación:</strong> proliferan los heterótrofos, degradan la materia orgánica y consumen O₂.</li>
<li><strong>Zona séptica:</strong> puede agotarse el O₂; predominan los procesos anaerobios.</li>
<li><strong>Zona de recuperación:</strong> baja la materia orgánica y sube el O₂ (reaireación y fotosíntesis).</li>
<li><strong>Zona limpia:</strong> se recuperan las condiciones y las comunidades.</li>
</ol>
<p>Procesos: degradación aerobia y anaerobia, amonificación, nitrificación y desnitrificación, reciclaje de nutrientes y transformación de contaminantes.</p>
<div class="mnemo"><p>«<strong>L-D-S-R-L</strong>»: <strong>L</strong>impia, <strong>D</strong>egradación, <strong>S</strong>éptica, <strong>R</strong>ecuperación, <strong>L</strong>impia. El O₂ dibuja una «U»: baja tras el vertido y vuelve a subir.</p></div>
<h3>Demanda bioquímica de oxígeno (DBO)</h3>
<div class="key"><p><strong>DBO:</strong> cantidad de O₂ disuelto que consumen los microorganismos en la oxidación completa de la materia orgánica (en suspensión y disuelta) de una muestra. Mide de forma <strong>indirecta</strong> la materia orgánica y el grado de eutrofización. Método: diluir la muestra en una botella de DBO, incubar <strong>5 días a 20 °C en oscuridad</strong> y medir cuánto baja el O₂ (DBO₅).</p></div>` },
      { t: 'El aire y los bioaerosoles', h: R`
<p>El aire es sobre todo un <strong>medio de dispersión</strong> de microorganismos del suelo, el agua, la vegetación, los animales y las personas: bacterias y <strong>endosporas</strong>, esporas y fragmentos de hongos, y virus en partículas y gotas respiratorias. Varían con el clima, la vegetación, la contaminación, la actividad humana y las corrientes. La permanencia en suspensión depende del <strong>tamaño aerodinámico</strong>, la turbulencia y la deposición; la supervivencia, de la temperatura, la humedad relativa, la <strong>UV</strong> y el propio microorganismo (las endosporas de <em>Bacillus</em> y <em>Clostridium</em> resisten mucho).</p>
<p><strong>Bioaerosoles:</strong> partículas en suspensión que contienen microorganismos o material biológico. Fuentes <strong>naturales</strong> (suelo, vegetación, océanos, animales) y <strong>antrópicas</strong> (agricultura, ganadería, industria, aguas residuales). Se forman por viento, salpicaduras y actividad humana, viajan con las corrientes y se depositan por sedimentación.</p>
<div class="tw"><table class="t"><thead><tr><th>Riesgo</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>Transmisión de enfermedades</td><td><em>Mycobacterium tuberculosis</em>, <em>Legionella pneumophila</em>, virus de la gripe, <em>Aspergillus</em></td></tr>
<tr><td>Alergias</td><td>Esporas fúngicas y componentes microbianos</td></tr>
<tr><td>Contaminación</td><td>Deposición sobre alimentos, agua y superficies (industria alimentaria, hospitales)</td></tr>
<tr><td>Biodeterioro</td><td>Colonización de materiales y monumentos; corrosión con humedad</td></tr>
</tbody></table></div>
<p><strong>Control:</strong> muestreo por cultivo, microscopía y técnicas moleculares (PCR/qPCR); prevención con ventilación, filtración y control de las fuentes.</p>` },
      { t: 'Microbiología urbana y microplásticos', h: R`
<p>La ciudad es un ecosistema <strong>antropizado</strong>. Hábitats: superficies (edificios, transporte, mobiliario), interiores (viviendas, hospitales, ventilación), <strong>redes de agua</strong> (biopelículas en tuberías y depósitos) y aguas residuales. Influyen la actividad humana, la humedad, la temperatura, la ventilación, la contaminación, los materiales y la limpieza. Importancia: biopelículas y oportunistas, circulación de <strong>genes de resistencia</strong> y la <strong>vigilancia de aguas residuales</strong> como herramienta de salud pública.</p>
<h3>Microplásticos</h3>
<ul>
<li><strong>Microplásticos:</strong> partículas de plástico de <strong>menos de 5 mm</strong> en aguas, suelos, sedimentos y ciudades.</li>
<li><strong>Plastisfera:</strong> las comunidades microbianas que colonizan su superficie (adhesión y biopelículas). Su composición depende del polímero, la rugosidad, el envejecimiento y el ambiente, y puede ser <strong>distinta</strong> de la del medio que lo rodea.</li>
<li>Implicaciones: posible transporte de <strong>patógenos y genes de resistencia</strong>, interacción con contaminantes adsorbidos y alteración de comunidades y ciclos.</li>
<li><strong>Biodegradación:</strong> algunos microorganismos tienen enzimas que transforman ciertos polímeros, como <em>Ideonella sakaiensis</em>, que degrada el <strong>PET</strong>; pero la de la mayoría de plásticos convencionales es <strong>lenta y limitada</strong> (Temas 10-11).</li>
</ul>` },
    ],
    map: { t: 'Ambientes microbianos', c: [
      { t: 'Suelo', c: [{ t: '10⁸–10⁹ cél/g' }, { t: 'Rizosfera, efecto rizosfera' }, { t: 'Horizontes O-A-B-C' }, { t: 'Filosfera, subsuelo' }, { t: 'Disbiosis' }] },
      { t: 'Mar', c: [{ t: 'Fótica 0–200 m' }, { t: 'Mesopelágica 200–1000 m' }, { t: 'Profunda > 1000 m' }, { t: 'Fuentes hidrotermales: quimiosíntesis' }] },
      { t: 'Agua dulce', c: [{ t: 'Epi-, meta-, hipolimnio' }, { t: 'Autodepuración' }, { t: 'DBO₅' }] },
      { t: 'Aire', c: [{ t: 'Dispersión' }, { t: 'Bioaerosoles' }] },
      { t: 'Ciudad y plásticos', c: [{ t: 'Biopelículas en tuberías' }, { t: 'Plastisfera' }, { t: 'Ideonella: PET' }] },
    ] },
    cards: [
      { f: 'Microorganismos por gramo de suelo', b: '10⁸–10⁹ células/g, de las que solo un 10 % está caracterizado.' },
      { f: 'Nutrientes inorgánicos limitantes del suelo', b: 'Nitrógeno y fósforo.' },
      { f: 'Rizosfera y rizobioma', b: 'Rizosfera: zona que rodea las raíces. Rizobioma: microbioma de la raíz (bacterias, hongos, arqueas y virus).' },
      { f: 'Efecto rizosfera', b: 'Las raíces, con sus exudados, cambian la abundancia, actividad y composición de los microbios respecto al suelo de alrededor.' },
      { f: 'Exudados radiculares', b: 'Azúcares, aminoácidos y ácidos orgánicos que liberan las raíces y reclutan selectivamente microorganismos.' },
      { f: 'Horizonte con más actividad microbiana', b: 'El A (suelo superficial), con mucha materia orgánica y raíces.' },
      { f: 'Filosfera', b: 'Comunidad microbiana de las superficies aéreas de las plantas (hojas y tallos).' },
      { f: 'Microorganismos del subsuelo profundo (> 300 m)', b: 'Sulfatorreductores, metanógenos y homoacetógenos adaptados a la escasez de nutrientes y energía.' },
      { f: 'Zona fótica', b: '≈ 0–200 m: luz suficiente para la fotosíntesis; mucha producción primaria de cianobacterias y microalgas.' },
      { f: 'Zona mesopelágica', b: '200–1000 m: la luz desaparece; heterótrofos y quimiolitótrofos degradan lo que cae.' },
      { f: 'Fuentes hidrotermales', b: 'Fluidos calientes con H₂S, H₂, Fe²⁺ y CH₄: producción primaria por quimiosíntesis (oxidadores de azufre).' },
      { f: 'Capas de un lago estratificado', b: 'Epilimnio (cálido, luz, O₂), metalimnio (termoclina) e hipolimnio (frío, puede quedarse sin O₂).' },
      { f: 'Estratificación inversa', b: 'En invierno, en lagos helados: superficie cerca de 0 °C y fondo cerca de 4 °C.' },
      { f: 'Autodepuración de un río', b: 'Zona limpia → degradación → séptica → recuperación → limpia.', m: '«L-D-S-R-L»; el O₂ dibuja una U.' },
      { f: 'DBO', b: 'O₂ que consumen los microbios al oxidar la materia orgánica de una muestra; DBO₅: 5 días a 20 °C en oscuridad.' },
      { f: 'Bioaerosol', b: 'Partícula en suspensión en el aire con microorganismos o material biológico.' },
      { f: 'Patógenos transmitidos por el aire', b: 'Mycobacterium tuberculosis, Legionella pneumophila, virus de la gripe, Aspergillus.' },
      { f: 'Microplástico', b: 'Partícula de plástico de menos de 5 mm.' },
      { f: 'Plastisfera', b: 'Comunidad microbiana que coloniza los plásticos; puede transportar patógenos y genes de resistencia.' },
      { f: 'Bacteria que degrada PET', b: 'Ideonella sakaiensis.' },
    ],
    quiz: [
      { q: '¿Cuántas células por gramo tiene un suelo?', o: ['10²–10³', '10⁵', '10⁸–10⁹', '10¹⁵'], a: 2 },
      { q: 'El efecto rizosfera se debe sobre todo a…', o: ['la luz', 'los exudados de las raíces', 'la presión', 'la salinidad'], a: 1 },
      { q: 'El horizonte con más actividad microbiana es el…', o: ['O', 'A', 'B', 'C'], a: 1 },
      { q: 'En una fuente hidrotermal la producción primaria se basa en…', o: ['la fotosíntesis', 'la quimiosíntesis', 'la fermentación', 'la metanotrofía'], a: 1 },
      { q: 'La zona mesopelágica va de…', o: ['0 a 200 m', '200 a 1000 m', '1000 a 4000 m', 'más de 6000 m'], a: 1 },
      { q: 'En verano, la capa de un lago que puede quedarse sin O₂ es…', o: ['el epilimnio', 'el metalimnio', 'el hipolimnio', 'la superficie'], a: 2 },
      { q: 'En la zona séptica de un río…', o: ['hay más O₂ que nunca', 'puede agotarse el O₂ y dominan los anaerobios', 'no hay microorganismos', 'hay fotosíntesis intensa'], a: 1 },
      { q: 'La DBO₅ se incuba…', o: ['5 h a 37 °C con luz', '5 días a 20 °C en oscuridad', '24 h a 121 °C', '5 días a 4 °C'], a: 1 },
      { q: 'Para un microorganismo, el aire es sobre todo un medio de…', o: ['crecimiento', 'dispersión', 'fijación de N₂', 'fotosíntesis'], a: 1 },
      { q: 'Los microplásticos miden…', o: ['menos de 5 mm', 'menos de 5 µm', 'más de 5 cm', 'exactamente 1 mm'], a: 0 },
    ],
    order: [{ t: 'Autodepuración tras un vertido', i: ['Zona limpia', 'Zona de degradación', 'Zona séptica', 'Zona de recuperación', 'Zona limpia'] },
      { t: 'Zonas marinas por profundidad', i: ['Fótica (0–200 m)', 'Mesopelágica (200–1000 m)', 'Profunda (> 1000 m)'] }],
    match: [{ t: 'Ambiente y rasgo', p: [['Rizosfera', 'Exudados de las raíces'], ['Filosfera', 'Hojas y tallos'], ['Fuente hidrotermal', 'Quimiosíntesis'], ['Hipolimnio', 'Frío y sin O₂'], ['Plastisfera', 'Biopelícula sobre plásticos']] }],
    prac: ['ambienteGen', 'vf8'],
    links: [{ t: 'Vídeo: autodepuración de los ríos', u: 'https://www.youtube.com/watch?v=wtzTitVEDa8', d: 'El vídeo enlazado en la diapositiva de autodepuración.' }],
  });

  /* ===================================================================== */
  /*  TEMA 9 · ZOONOSIS                                                     */
  /* ===================================================================== */
  T.push({
    id: 'zoonosis', group: 't9', title: 'Tema 9 · Zoonosis', short: 'Tema 9 · Zoonosis',
    src: 'Diapositivas del Tema 9 «Zoonosis»',
    intro: R`Qué es una zoonosis y una enfermedad <strong>emergente</strong> o reemergente, el enfoque <strong>One Health</strong>, los conceptos de reservorio, vector y salto de especie, las zoonosis por vía de transmisión y por agente (bacterianas, víricas, fúngicas, priónicas y parasitarias), la <strong>rabia</strong> y la <strong>fiebre del Nilo Occidental</strong>, las enfermedades transmitidas por mosquitos, por qué aumentan las zoonosis y su vigilancia (RD 1940/2004).`,
    sheet: R`
# Zoonosis
- Enfermedades e infecciones que se transmiten **de forma natural entre humanos y vertebrados**
- ≈ **1000 millones** de casos y **2,7 millones** de muertes al año · **> 200** descritas
- ≈ **60 %** de las enfermedades infecciosas emergentes son zoonosis · > 30 patógenos nuevos en 30 años, el **75 %** de origen animal
- **Emergente**: aparece por primera vez o aumenta rápido (COVID-19) · **reemergente**: controlada que vuelve (sarampión)
- **One Health**: salud humana, animal y ambiental son interdependientes
# Conceptos
- **Reservorio**: donde el patógeno se mantiene de forma natural · **fuente**: desde donde llega al hospedador
- **Hospedador accidental** (no esencial para el ciclo) · **amplificador** (el patógeno se multiplica mucho)
- **Vector**: organismo vivo (artrópodo) que transmite · **spillover**: salto de especie
# Por vía
- **No alimentarias**: heces/suelo (hidatidosis, toxocariasis) · orina/agua (**leptospirosis**) · aerosoles (**fiebre Q**, psitacosis, hantavirus) · mordeduras (**rabia**, arañazo del gato) · vectores (**leishmaniosis**, peste, Nilo Occidental, **Lyme**) · piel (tiña) · tejidos (**brucelosis**, carbunco)
- **Alimentarias**: fecal (**Salmonella**, **Campylobacter**, **STEC**) · carne cruda (triquinosis, toxoplasmosis, hepatitis E) · leche cruda (brucelosis, TB, **listeriosis**) · pescado crudo (**anisakiasis**) · huevos (salmonelosis) · priones (vCJD)
| Bacteria | Reservorio | Alimento |
|---|---|---|
| *Campylobacter* | Aves (pollos) | Pollo, leche cruda, agua |
| *Salmonella* no tifoidea | Aves, cerdos, reptiles | Huevos, pollo |
| *E. coli* STEC | Rumiantes | Carne picada, leche cruda, vegetales |
# Rabia
- Mamíferos; saliva · España **libre desde 1978** · vacunar mascotas · **profilaxis postexposición** (vacuna ± inmunoglobulina)
# Fiebre del Nilo Occidental
- **Flavivirus** de ARN; Uganda 1937; América desde 1999 · reservorio y amplificador: **aves** · vector: ***Culex*** · ciclo ave → mosquito → ave
- Humanos y caballos = **hospedadores accidentales y terminales** · mayoría asintomáticos, ≈ 20 % fiebre, **< 1 %** neuroinvasiva
- Andalucía, **Guadalquivir** · vacunar caballos, eliminar criaderos, repelentes
# Mosquitos
- ***Anopheles***: malaria · ***Aedes***: dengue, zika, chikungunya, fiebre amarilla · ***Culex***: Nilo Occidental, encefalitis japonesa, Usutu
# Por qué aumentan
- Globalización · ganadería intensiva · nuevos hábitos y conservación (*Listeria* al vacío) · fauna salvaje ↔ doméstica · resistencias · grupos de riesgo
- **Pérdida de hábitat** → spillover · **pérdida de biodiversidad** → se pierde el **efecto dilución** · comercio de fauna · **cambio climático** (mosquito tigre *Aedes albopictus*)
# Vigilancia (RD 1940/2004)
- **Lista A** (siempre): brucelosis · salmonelosis, campilobacteriosis, listeriosis · equinococosis, triquinosis · TB por *M. bovis* · *E. coli* verotoxigénico
- **Lista B** (según la situación): víricas, bacterianas, parasitarias (Anisakis, Cryptosporidium, Toxoplasma)
- El ambientólogo: EIA, SIG y mapas de riesgo, sanidad ambiental, restauración de humedales
`,
    theory: [
      { t: 'Qué son las zoonosis', h: R`
<p><strong>Zoonosis:</strong> enfermedades e infecciones que se transmiten <strong>de forma natural</strong> entre los seres humanos y los animales <strong>vertebrados</strong>. Hay <strong>más de 200</strong> descritas, causadas por virus, bacterias, parásitos o agentes no convencionales (priones).</p>
<ul>
<li>Cada año causan cerca de <strong>1000 millones de casos</strong> y <strong>2,7 millones de muertes</strong>.</li>
<li>Alrededor del <strong>60 %</strong> de las enfermedades infecciosas emergentes notificadas son zoonosis; en las últimas tres décadas han aparecido más de 30 patógenos humanos nuevos, el <strong>75 %</strong> de origen animal.</li>
</ul>
<div class="two">
<div class="note"><p><strong>Enfermedad emergente:</strong> aparece por primera vez en una población o, habiendo existido, aumenta rápidamente su incidencia o su distribución (COVID-19). Causas: nuevos agentes, mutaciones, salto de especie, cambio climático y vectores, globalización, deforestación, resistencia a los antimicrobianos.</p></div>
<div class="note"><p><strong>Enfermedad reemergente:</strong> conocida y controlada o en retroceso, pero que vuelve a aumentar (el sarampión por el descenso de la vacunación).</p></div>
</div>
<div class="key"><p>El estado de los ecosistemas determina directamente el riesgo. Por eso las zoonosis se abordan con el enfoque <strong>One Health (Una sola salud)</strong>: la salud humana, la animal y la ambiental son interdependientes.</p></div>
<p>Repasa también la diferencia entre <strong>endemia</strong> (presencia constante en una zona), <strong>epidemia</strong> (aumento por encima de lo esperado en una zona y tiempo) y <strong>pandemia</strong> (epidemia que se extiende por varios continentes).</p>` },
      { t: 'Patógenos ambientales: conceptos', h: R`
<p>Los ambientes naturales y antropizados pueden ser reservorios, fuentes o vías de dispersión de patógenos.</p>
<div class="tw"><table class="t"><thead><tr><th>Concepto</th><th>Definición</th></tr></thead><tbody>
<tr><td><strong>Patógeno</strong></td><td>Agente biológico capaz de producir una enfermedad</td></tr>
<tr><td><strong>Reservorio</strong></td><td>Hábitat o población donde el patógeno se mantiene de forma natural y desde el que puede transmitirse</td></tr>
<tr><td><strong>Fuente de infección</strong></td><td>Persona, animal, objeto o elemento ambiental desde el que el patógeno llega al hospedador</td></tr>
<tr><td><strong>Hospedador</strong></td><td>Organismo que alberga un agente infeccioso</td></tr>
<tr><td><strong>Hospedador accidental</strong></td><td>Puede infectarse pero no es esencial para mantener el ciclo</td></tr>
<tr><td><strong>Hospedador amplificador</strong></td><td>En él el patógeno se multiplica mucho y se favorece la transmisión</td></tr>
<tr><td><strong>Vector</strong></td><td>Organismo vivo, normalmente un artrópodo, que transmite el agente</td></tr>
<tr><td><strong>Salto interespecífico (spillover)</strong></td><td>Transmisión de un patógeno de una especie hospedadora a otra</td></tr>
</tbody></table></div>
<div class="mnemo"><p>En el Nilo Occidental: las <strong>aves</strong> son reservorio y amplificador, el <strong>mosquito</strong> es el vector y la <strong>persona</strong> y el <strong>caballo</strong> son hospedadores accidentales (y terminales: no lo vuelven a transmitir).</p></div>` },
      { t: 'Zoonosis según la transmisión', h: R`
<h3>No alimentarias</h3>
<div class="tw"><table class="t"><thead><tr><th>Vía</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>Contacto con heces, suelo o manos contaminadas</td><td>Hidatidosis, toxocariasis</td></tr>
<tr><td>Contacto con orina o agua contaminada</td><td>Leptospirosis</td></tr>
<tr><td>Inhalación de aerosoles y partículas</td><td>Fiebre Q, psitacosis, hantavirosis, tuberculosis zoonótica</td></tr>
<tr><td>Mordeduras y arañazos</td><td>Rabia, enfermedad del arañazo del gato, esporotricosis</td></tr>
<tr><td>Vectores biológicos</td><td>Leishmaniosis, peste, fiebre del Nilo Occidental, enfermedad de Lyme</td></tr>
<tr><td>Contacto cutáneo</td><td>Tiña</td></tr>
<tr><td>Contacto con tejidos y fluidos animales</td><td>Brucelosis, carbunco</td></tr>
</tbody></table></div>
<h3>Alimentarias</h3>
<div class="tw"><table class="t"><thead><tr><th>Alimento o mecanismo</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>Alimentos contaminados por heces</td><td>Salmonelosis, campilobacteriosis, <em>E. coli</em> STEC</td></tr>
<tr><td>Carne cruda o poco hecha</td><td>Triquinosis, toxoplasmosis, hepatitis E, teniasis</td></tr>
<tr><td>Leche y lácteos sin pasteurizar</td><td>Brucelosis, tuberculosis zoonótica, listeriosis</td></tr>
<tr><td>Pescado crudo o poco hecho</td><td>Anisakiasis</td></tr>
<tr><td>Huevos contaminados</td><td>Salmonelosis</td></tr>
<tr><td>Tejidos con priones</td><td>Variante de Creutzfeldt-Jakob</td></tr>
</tbody></table></div>
<p>Una misma zoonosis puede tener varias vías según el agente, el reservorio, el ambiente y la exposición.</p>
<h3>Bacterianas de transmisión fecal-oral por alimentos</h3>
<div class="tw"><table class="t"><thead><tr><th>Bacteria</th><th>Reservorio principal</th><th>Alimentos</th></tr></thead><tbody>
<tr><td><em>Campylobacter</em></td><td>Aves de corral, sobre todo pollos</td><td>Pollo, leche cruda, agua</td></tr>
<tr><td><em>Salmonella</em> no tifoidea</td><td>Aves, cerdos, bovinos, reptiles</td><td>Huevos, pollo y otros</td></tr>
<tr><td><em>E. coli</em> zoonótica (STEC)</td><td>Bovinos y otros rumiantes</td><td>Carne picada, leche cruda, vegetales</td></tr>
</tbody></table></div>` },
      { t: 'Zoonosis por tipo de agente', h: R`
<h3>Bacterianas</h3>
<div class="tw"><table class="t"><thead><tr><th>Enfermedad</th><th>Animal</th><th>Vía</th></tr></thead><tbody>
<tr><td>Campilobacteriosis</td><td>Aves de corral</td><td>Fecal-oral, alimentos</td></tr>
<tr><td>Salmonelosis</td><td>Aves, reptiles, cerdos</td><td>Fecal-oral, alimentos</td></tr>
<tr><td>Infección por <em>E. coli</em> STEC</td><td>Bovinos y rumiantes</td><td>Fecal-oral</td></tr>
<tr><td>Brucelosis</td><td>Vacas, ovejas, cabras</td><td>Leche no pasteurizada, contacto</td></tr>
<tr><td>Leptospirosis</td><td>Roedores, perros, ganado</td><td>Orina y agua contaminada</td></tr>
<tr><td>Tuberculosis zoonótica</td><td>Bovinos</td><td>Respiratoria, leche cruda</td></tr>
<tr><td>Fiebre Q</td><td>Ovejas, cabras, vacas</td><td>Aerosoles</td></tr>
<tr><td>Psitacosis</td><td>Loros, periquitos, palomas</td><td>Inhalación de secreciones y heces secas</td></tr>
<tr><td>Arañazo del gato</td><td>Gatos</td><td>Arañazos y mordeduras</td></tr>
<tr><td>Tularemia</td><td>Liebres, conejos, roedores</td><td>Contacto, vectores</td></tr>
<tr><td>Peste</td><td>Roedores</td><td>Picadura de pulgas</td></tr>
<tr><td>Carbunco (ántrax)</td><td>Herbívoros</td><td>Contacto, inhalación o ingestión</td></tr>
</tbody></table></div>
<h3>Víricas</h3>
<div class="tw"><table class="t"><thead><tr><th>Enfermedad</th><th>Animal</th><th>Vía</th></tr></thead><tbody>
<tr><td>Rabia</td><td>Perros, murciélagos, zorros</td><td>Mordeduras y saliva</td></tr>
<tr><td>Gripe aviar</td><td>Aves domésticas y salvajes</td><td>Secreciones y excrementos</td></tr>
<tr><td>Hantavirosis</td><td>Roedores</td><td>Inhalación de partículas de orina y heces</td></tr>
<tr><td>Ébola</td><td>Fauna salvaje, posiblemente murciélagos</td><td>Fluidos de animales infectados</td></tr>
<tr><td>Mpox</td><td>Ciertos mamíferos africanos</td><td>Contacto directo</td></tr>
<tr><td>Fiebre del Nilo Occidental</td><td>Aves</td><td>Picadura de mosquitos</td></tr>
<tr><td>Hepatitis E zoonótica</td><td>Cerdos y jabalíes</td><td>Carne poco cocinada</td></tr>
</tbody></table></div>
<h3>Fúngicas y priónicas</h3>
<div class="tw"><table class="t"><thead><tr><th>Enfermedad</th><th>Animal</th><th>Vía</th></tr></thead><tbody>
<tr><td>Dermatofitosis (tiña)</td><td>Perros, gatos, bovinos</td><td>Contacto directo o superficies</td></tr>
<tr><td>Esporotricosis zoonótica</td><td>Sobre todo gatos</td><td>Arañazos, mordeduras, lesiones</td></tr>
<tr><td>Variante de Creutzfeldt-Jakob</td><td>Bovinos con EEB clásica («vacas locas»)</td><td>Consumo de tejidos con priones</td></tr>
</tbody></table></div>
<h3>Parasitarias</h3>
<div class="tw"><table class="t"><thead><tr><th>Enfermedad</th><th>Animal</th><th>Vía</th></tr></thead><tbody>
<tr><td>Toxoplasmosis</td><td>Gatos, cerdos, ovejas</td><td>Heces de felinos o carne poco hecha</td></tr>
<tr><td>Hidatidosis</td><td>Perros y otros cánidos</td><td>Ingestión de huevos en heces</td></tr>
<tr><td>Triquinosis</td><td>Cerdos y jabalíes</td><td>Carne infectada</td></tr>
<tr><td>Leishmaniosis</td><td>Perros y otros mamíferos</td><td>Picadura de flebotomos</td></tr>
<tr><td>Toxocariasis</td><td>Perros y gatos</td><td>Huevos en suelo contaminado</td></tr>
<tr><td>Criptosporidiosis</td><td>Terneros y otros</td><td>Fecal-oral</td></tr>
<tr><td>Anisakiasis</td><td>Peces y cefalópodos</td><td>Pescado crudo o poco cocinado</td></tr>
</tbody></table></div>` },
      { t: 'Dos casos: rabia y fiebre del Nilo Occidental', h: R`
<h3>La rabia</h3>
<ul>
<li>Ataca a mamíferos domésticos y salvajes, incluido el ser humano; está en la <strong>saliva</strong> y secreciones; los animales infectados se vuelven violentos y atacan sin provocación.</li>
<li><strong>España está libre de rabia desde 1978</strong>; hay planes de contingencia, se recomienda vacunar anualmente a las mascotas y vigilar los casos importados.</li>
<li>Medidas: vigilancia epidemiológica, vacunación animal (obligatoria en zonas de riesgo), control de movimientos de animales, <strong>profilaxis postexposición</strong> (vacuna y, si hace falta, inmunoglobulina) y coordinación entre autoridades.</li>
<li>Ante un caso importado (un perro infectado) se activó el Nivel 1 de alerta: áreas de restricción, vacunación obligatoria y seguimiento de contactos; se contuvo sin casos secundarios.</li>
</ul>
<h3>Fiebre del Nilo Occidental</h3>
<ul>
<li><strong>Agente:</strong> virus del Nilo Occidental (WNV), virus de ARN del género <strong>Flavivirus</strong>. Identificado en <strong>1937</strong> en el distrito West Nile de <strong>Uganda</strong>. Se extendió a Oriente Medio, Europa, Asia, Australia y, desde 1999, América, con las <strong>aves migratorias</strong>.</li>
<li>Ligada a la temperatura, las lluvias, los humedales, el agua estancada y la abundancia de mosquitos y aves. En España, sobre todo en <strong>Andalucía</strong>, en el entorno del <strong>Guadalquivir</strong> (decenas de casos y varios fallecidos en un mismo año).</li>
</ul>
<figure class="fig"><svg viewBox="0 0 560 220" role="img" aria-label="Ciclo de la fiebre del Nilo Occidental: el virus circula entre aves y mosquitos Culex; ocasionalmente el mosquito pica a personas o caballos, que son hospedadores accidentales y terminales y no lo transmiten de vuelta">
${ARW}
<g font-size="14" fill="currentColor" text-anchor="middle">
<rect x="30" y="80" width="140" height="56" rx="12" class="fl2" fill-opacity=".25"/><text x="100" y="104" font-weight="700">Aves</text><text x="100" y="121" font-size="11">reservorio y</text><text x="100" y="133" font-size="11">amplificador</text>
<rect x="230" y="80" width="140" height="56" rx="12" class="fl3" fill-opacity=".3"/><text x="300" y="104" font-weight="700">Mosquito Culex</text><text x="300" y="124" font-size="12">vector</text>
<rect x="420" y="20" width="120" height="50" rx="12" class="flsurf2"/><text x="480" y="50">Personas</text>
<rect x="420" y="150" width="120" height="50" rx="12" class="flsurf2"/><text x="480" y="180">Caballos</text>
<text x="480" y="105" font-size="12">accidentales</text><text x="480" y="120" font-size="12">y terminales</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="2">
<path d="M170 95 Q200 70 230 95" marker-end="url(#mah)"/><path d="M230 122 Q200 147 170 122" marker-end="url(#mah)"/>
<path d="M370 95 L420 55" marker-end="url(#mah)" stroke-dasharray="5 4"/><path d="M370 122 L420 165" marker-end="url(#mah)" stroke-dasharray="5 4"/>
</g>
</svg><figcaption>Ciclo natural ave → mosquito → ave; las personas y los caballos son hospedadores accidentales.</figcaption></figure>
<ul>
<li><strong>Clínica:</strong> la mayoría de las infecciones son <strong>asintomáticas</strong>; ≈ <strong>20 %</strong> tienen fiebre con dolor de cabeza y muscular; <strong>menos del 1 %</strong>, enfermedad neuroinvasiva (meningitis, encefalitis).</li>
<li><strong>Vigilancia:</strong> poblaciones de <em>Culex</em>, virus en mosquitos, aves y équidos, casos humanos y animales, zonas y épocas de riesgo.</li>
<li><strong>Prevención:</strong> eliminar o gestionar criaderos, control vectorial, repelentes, mosquiteras, ropa protectora y vacunación de caballos.</li>
</ul>
<div class="key"><p>Es una zoonosis emergente o reemergente según la región y un ejemplo claro de <strong>One Health</strong>: requiere vigilancia humana, animal, entomológica y ambiental.</p></div>
<h3>Enfermedades transmitidas por mosquitos</h3>
<div class="tw"><table class="t"><thead><tr><th>Mosquito</th><th>Enfermedades</th></tr></thead><tbody>
<tr><td><em>Anopheles</em></td><td>Malaria o paludismo (fiebre, escalofríos, anemia)</td></tr>
<tr><td><em>Aedes</em></td><td>Dengue (fiebre, dolor muscular; hemorragias), zika (malformaciones fetales), chikungunya (dolor articular intenso), fiebre amarilla (con <em>Haemagogus</em>; daño hepático), encefalitis de La Crosse</td></tr>
<tr><td><em>Culex</em></td><td>Fiebre del Nilo Occidental, encefalitis japonesa, encefalitis de San Luis, virus Usutu, encefalitis equina occidental</td></tr>
<tr><td><em>Aedes</em> y <em>Culex</em></td><td>Fiebre del Valle del Rift, virus Ross River</td></tr>
<tr><td>Varios géneros</td><td>Filariasis linfática (elefantiasis), dirofilariasis, encefalitis equinas oriental y venezolana</td></tr>
</tbody></table></div>
<div class="mnemo"><p><strong>A</strong>nopheles = mal<strong>a</strong>ria; <strong>Ae</strong>des = las de viaje (dengue, zika, chikungunya, fiebre amarilla); <strong>Cu</strong>lex = el «común» de aquí (Nilo Occidental, Usutu).</p></div>` },
      { t: 'Por qué aumentan las zoonosis y cómo se vigilan', h: R`
<h3>Factores</h3>
<ul>
<li><strong>Globalización:</strong> tráfico de mercancías y personas → difusión y emergencia de enfermedades.</li>
<li><strong>Intensificación de la producción animal:</strong> los animales son portadores intestinales de agentes zoonóticos.</li>
<li><strong>Nuevos hábitos alimentarios</strong> (comidas colectivas y rápidas) y <strong>nuevas tecnologías de conservación</strong> que a veces favorecen a algunos microbios (<em>Listeria</em> en envasados al vacío).</li>
<li><strong>Contacto entre fauna salvaje y doméstica</strong>, y de esta con las personas.</li>
<li><strong>Resistencia a los antibióticos.</strong></li>
<li><strong>Grupos de riesgo</strong>: ancianos, niños, inmunodeprimidos.</li>
</ul>
<h3>Causas ecológicas</h3>
<ul>
<li><strong>Pérdida y fragmentación de hábitats:</strong> deforestación y urbanización acercan la fauna a personas y ganado → más <strong>spillover</strong>.</li>
<li><strong>Pérdida de biodiversidad:</strong> un ecosistema diverso ejerce un <strong>efecto dilución</strong> que frena la propagación; si desaparecen depredadores o competidores, proliferan especies oportunistas (roedores, murciélagos) que son reservorios muy eficientes.</li>
<li><strong>Tráfico y comercio de fauna:</strong> el estrés y el hacinamiento debilitan a los animales y facilitan la recombinación de agentes.</li>
<li><strong>Cambio climático y vectores:</strong> el mosquito tigre (<em>Aedes albopictus</em>), <em>Culex</em> y las garrapatas colonizan nuevas latitudes y altitudes y alargan su actividad. En España, el <strong>PESMA</strong> (Plan Estratégico de Salud y Medio Ambiente) y proyectos como SPVECTORSURV vigilan para anticipar brotes de Nilo Occidental o de fiebre hemorrágica de Crimea-Congo.</li>
</ul>
<h3>Vigilancia: RD 1940/2004</h3>
<div class="tw"><table class="t"><thead><tr><th>Lista</th><th>Zoonosis y agentes</th></tr></thead><tbody>
<tr><td><strong>A</strong> · siempre</td><td>Brucelosis; salmonelosis, campilobacteriosis, listeriosis; equinococosis y triquinosis; tuberculosis por <em>Mycobacterium bovis</em>; <em>E. coli</em> productor de verotoxina</td></tr>
<tr><td><strong>B</strong> · según la situación</td><td>Víricas (calicivirus, hepatitis A, gripe, rabia, virus transmitidos por garrapatas); bacterianas (borreliosis, botulismo, leptospirosis, psitacosis, tuberculosis, vibriosis, yersiniosis); parasitarias (<em>Anisakis</em>, criptosporidios, toxoplasmas, cisticercos)</td></tr>
</tbody></table></div>
<h3>Residuos, aguas y sanidad ambiental</h3>
<ul>
<li>La mala gestión de purines, aguas residuales o vertidos ganaderos dispersa <em>Cryptosporidium</em>, <em>Giardia</em>, <em>Salmonella</em> o <em>Leptospira</em> a acuíferos, cultivos o zonas de baño.</li>
<li>La gestión de residuos urbanos y las infraestructuras verdes deciden cuánto proliferan especies sinantrópicas (ratas, palomas, gaviotas), reservorios urbanos.</li>
<li>Los antibióticos vertidos desde la ganadería y los hospitales generan bacterias multirresistentes en suelos y ríos que vuelven a animales y personas (<a href="#micro.antibioticos">Tema 6</a>).</li>
</ul>
<div class="eco"><p><strong>Papel del ambientólogo</strong> (en equipos con veterinarios, médicos, biólogos y epidemiólogos): evaluación de impacto ambiental y ordenación del territorio con criterios sanitarios; modelización y SIG para mapas de riesgo (clima, usos del suelo, agua, vectores); consultoría en sanidad ambiental y bioseguridad; restauración de corredores y humedales equilibrados para reducir vectores.</p></div>` },
    ],
    map: { t: 'Zoonosis', c: [
      { t: 'Concepto', c: [{ t: 'Humanos ↔ vertebrados' }, { t: 'Emergente / reemergente' }, { t: 'One Health' }] },
      { t: 'Ciclo', c: [{ t: 'Reservorio, fuente' }, { t: 'Hospedador accidental / amplificador' }, { t: 'Vector, spillover' }] },
      { t: 'Transmisión', c: [{ t: 'No alimentarias' }, { t: 'Alimentarias' }] },
      { t: 'Agentes', c: [{ t: 'Bacterias' }, { t: 'Virus' }, { t: 'Hongos y priones' }, { t: 'Parásitos' }] },
      { t: 'Casos', c: [{ t: 'Rabia: España libre desde 1978' }, { t: 'Nilo Occidental: aves, Culex' }] },
      { t: 'Aumento y vigilancia', c: [{ t: 'Pérdida de hábitat y biodiversidad' }, { t: 'Cambio climático' }, { t: 'RD 1940/2004: listas A y B' }] },
    ] },
    cards: [
      { f: 'Zoonosis', b: 'Enfermedad o infección que se transmite de forma natural entre humanos y animales vertebrados.' },
      { f: 'Cifras de las zoonosis', b: '≈ 1000 millones de casos y 2,7 millones de muertes al año; > 200 descritas; ≈ 60 % de las emergentes.' },
      { f: 'Enfermedad emergente frente a reemergente', b: 'Emergente: aparece por primera vez o aumenta rápido (COVID-19). Reemergente: controlada que vuelve a aumentar (sarampión).' },
      { f: 'One Health', b: 'Enfoque que reconoce la interdependencia entre la salud humana, animal y ambiental.' },
      { f: 'Reservorio frente a fuente de infección', b: 'Reservorio: donde el patógeno se mantiene de forma natural. Fuente: desde donde llega al hospedador.' },
      { f: 'Hospedador accidental', b: 'Puede infectarse pero no es esencial para el ciclo del patógeno (personas y caballos en el Nilo Occidental).' },
      { f: 'Hospedador amplificador', b: 'Aquel en el que el patógeno se multiplica mucho y favorece su transmisión (aves en el Nilo Occidental).' },
      { f: 'Vector', b: 'Organismo vivo, generalmente un artrópodo, que transmite un agente infeccioso.' },
      { f: 'Spillover', b: 'Salto interespecífico: transmisión de un patógeno de una especie hospedadora a otra.' },
      { f: 'Leptospirosis', b: 'Bacteriana; roedores, perros y ganado; por orina y agua contaminada.' },
      { f: 'Fiebre Q', b: 'Bacteriana; ovejas, cabras y vacas; por inhalación de aerosoles.' },
      { f: 'Brucelosis', b: 'Bacteriana; vacas, ovejas y cabras; leche no pasteurizada o contacto directo.' },
      { f: 'Reservorio de Campylobacter', b: 'Aves de corral, sobre todo pollos.' },
      { f: 'Reservorio de E. coli STEC', b: 'Bovinos y otros rumiantes (carne picada, leche cruda, vegetales).' },
      { f: 'Anisakiasis', b: 'Parasitaria: pescado crudo o poco cocinado (peces y cefalópodos).' },
      { f: 'Variante de Creutzfeldt-Jakob', b: 'Zoonosis priónica por consumo de tejidos de bovinos con EEB.' },
      { f: 'Rabia en España', b: 'Libre desde 1978. Vacunación de mascotas, vigilancia de casos importados y profilaxis postexposición.' },
      { f: 'Virus del Nilo Occidental', b: 'Flavivirus de ARN (Uganda, 1937). Aves (reservorio y amplificador), Culex (vector), humanos y caballos (accidentales).' },
      { f: 'Clínica del Nilo Occidental', b: 'Mayoría asintomática; ≈ 20 % fiebre; < 1 % enfermedad neuroinvasiva.' },
      { f: 'Mosquito de la malaria', b: 'Anopheles.' },
      { f: 'Enfermedades de Aedes', b: 'Dengue, zika, chikungunya y fiebre amarilla.' },
      { f: 'Efecto dilución', b: 'Un ecosistema diverso frena la propagación de patógenos; al perder biodiversidad proliferan reservorios eficientes (roedores, murciélagos).' },
      { f: 'RD 1940/2004', b: 'Vigilancia de zoonosis: lista A (siempre: brucelosis, salmonelosis, campilobacteriosis, listeriosis, equinococosis, triquinosis, TB bovina, E. coli verotoxigénico) y lista B (según la situación).' },
    ],
    quiz: [
      { q: 'Aproximadamente, ¿qué porcentaje de las enfermedades infecciosas emergentes son zoonosis?', o: ['10 %', '30 %', '60 %', '95 %'], a: 2 },
      { q: 'El sarampión que vuelve por el descenso de la vacunación es una enfermedad…', o: ['emergente', 'reemergente', 'zoonótica', 'endémica nueva'], a: 1 },
      { q: 'En la fiebre del Nilo Occidental el vector es…', o: ['Anopheles', 'Aedes', 'Culex', 'una garrapata'], a: 2 },
      { q: 'Las personas en la fiebre del Nilo Occidental son…', o: ['reservorio', 'amplificador', 'hospedadores accidentales', 'vectores'], a: 2 },
      { q: 'La leptospirosis se transmite sobre todo por…', o: ['picaduras', 'orina y agua contaminada', 'carne cruda', 'aerosoles de aves'], a: 1 },
      { q: 'La psitacosis se asocia a…', o: ['loros y palomas', 'cerdos', 'perros', 'peces'], a: 0 },
      { q: 'España está libre de rabia desde…', o: ['1958', '1978', '1998', '2018'], a: 1 },
      { q: 'La anisakiasis se adquiere por…', o: ['leche cruda', 'pescado crudo', 'huevos', 'mordeduras'], a: 1 },
      { q: '¿Cuál está en la lista A del RD 1940/2004?', o: ['Rabia', 'Brucelosis', 'Gripe', 'Botulismo'], a: 1 },
      { q: 'El «efecto dilución» se pierde con…', o: ['más biodiversidad', 'la pérdida de biodiversidad', 'la vacunación', 'el frío'], a: 1 },
    ],
    match: [{ t: 'Zoonosis y vía', p: [['Rabia', 'Mordedura'], ['Leptospirosis', 'Orina y agua'], ['Fiebre Q', 'Aerosoles'], ['Leishmaniosis', 'Flebotomos'], ['Triquinosis', 'Carne de cerdo o jabalí'], ['Listeriosis', 'Lácteos sin pasteurizar']] },
      { t: 'Mosquito y enfermedad', p: [['Anopheles', 'Malaria'], ['Aedes', 'Dengue'], ['Culex', 'Nilo Occidental']] }],
    order: [{ t: 'Ciclo del Nilo Occidental', i: ['Ave infectada (reservorio)', 'Mosquito Culex pica y se infecta', 'El mosquito pica a otra ave', 'Ocasionalmente pica a una persona o caballo (accidentales)'] }],
    prac: ['zoonosisGen', 'vf9'],
    links: [
      { t: 'OMS · Zoonosis (nota descriptiva)', u: 'https://www.who.int/es/news-room/fact-sheets/detail/zoonoses', d: 'La fuente de la definición y las cifras.' },
      { t: 'AESAN · Zoonosis', u: 'https://www.aesan.gob.es/seguridad-alimentaria/control-oficial/plan-nacional-control-oficial/control-seguridad-alimentaria/zoonosis', d: 'Control oficial de las zoonosis alimentarias en España.' },
      { t: 'ISGlobal · El mosquito, el animal más letal del mundo', u: 'https://www.isglobal.org/-/mosquito-el-animal-mas-letal-del-mundo', d: 'Enlace de la diapositiva de enfermedades transmitidas por mosquitos.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMAS 10-11 · MICROBIOLOGÍA APLICADA Y BIOTECNOLOGÍA AMBIENTAL        */
  /* ===================================================================== */
  T.push({
    id: 'biotecnologia', group: 't10', title: 'Temas 10-11 · Microbiología aplicada y biotecnología microbiana ambiental', short: 'Temas 10-11 · Biotecnología ambiental',
    src: 'Diapositivas de los Temas 10 y 11 «Microbiología aplicada y biotecnología microbiana ambiental»',
    intro: R`Cómo se usan los microorganismos para resolver problemas ambientales: <strong>biominería</strong>, <strong>biorremediación</strong> (uranio, hidrocarburos, plásticos), <strong>tratamiento de aguas residuales</strong> (de pretratamiento a cuaternario), <strong>compostaje</strong>, <strong>biofertilizantes</strong> y control biológico, <strong>biogás</strong>, <strong>biodeterioro</strong> y biocorrosión, contaminantes emergentes y <strong>biosensores</strong>.`,
    sheet: R`
# Biotecnología microbiana ambiental
- Microorganismos o sus enzimas para **prevenir, reducir o tratar** problemas ambientales
- Pros: procesos naturales, recuperar recursos, menos reactivos · contras: depende del ambiente, lenta, posibles metabolitos tóxicos
# Biominería (biolixiviación)
- Acidófilos quimiolitótrofos: ***Acidithiobacillus ferrooxidans*** (Fe²⁺ y S), *A. thiooxidans* (S, ácido), *Leptospirillum* (Fe²⁺)
1. Bacterias oxidan Fe²⁺ → Fe³⁺ · 2. El Fe³⁺ oxida químicamente los sulfuros · 3. Se libera el metal (Cu²⁺) · 4. Las bacterias regeneran el Fe³⁺
# Biorremediación
- Organismos (sobre todo microbios) para **eliminar, transformar o inmovilizar** contaminantes
- **Atenuación natural** (sin intervenir) · **bioestimulación** (nutrientes, O₂ a los autóctonos) · **bioaumentación** (añadir degradadores) · fitorremediación asistida
- **In situ** / **ex situ** · factores: pH, T, O₂, nutrientes, **biodisponibilidad**, toxicidad
! **Biodegradación** = proceso metabólico · **biorremediación** = estrategia (puede ser inmovilizar metales)
- **Uranio**: *Shewanella oneidensis*, *Geobacter* reducen **U(VI) → U(IV)** (menos soluble) · biosorción, bioacumulación, biomineralización · no quita la radiactividad; puede reoxidarse
- **Hidrocarburos**: aportar N y P · biosurfactantes · *Alcanivorax borkumensis*, *Pseudomonas*, *Rhodococcus* · Deepwater Horizon (2010)
- **Plásticos**: *Ideonella sakaiensis* (**PETasa + MHETasa**) · *Thermobifida* (cutinasas) · PE y PP muy resistentes · fragmentar ≠ mineralizar
- **PHA**: bioplásticos de reserva bacteriana (*Cupriavidus necator*) · no todo bioplástico es biodegradable
- Etapas: **biodeterioro → despolimerización → asimilación → mineralización** (aerobia: CO₂ + H₂O; metanogénica: CO₂ + CH₄)
# EDAR
| Etapa | Qué hace |
|---|---|
| Pretratamiento | Desbaste, desarenado, desengrasado |
| **Primario** (físico) | Decantación: −50–70 % sólidos, −25–40 % DBO₅ |
| **Secundario** (biológico) | **Fangos activos** (flóculos, aireación) o biopelículas (filtros percoladores); anaerobio → biogás |
| **Terciario** | N y P (**PAO**), filtración, carbón activo, membranas, desinfección (cloro, UV, ozono) |
| **Cuaternario** | Microcontaminantes: fármacos, **PFAS**, microplásticos · carbón activado, ozono, membranas · Directiva 2024/3019 |
- Aguas negras (inodoro), grises (duchas, lavadoras), industriales (pretratamiento)
- Reutilización: riego (Clase A, Reglamento 2020/741), usos urbanos, industria, recarga de acuíferos, potable indirecta
# Compostaje
- **Aerobio** y controlado → compost · fases: **mesófila** (20–40 °C) → **termófila** (45–70 °C, higieniza) → enfriamiento → **maduración**
# Biofertilizantes y biocontrol
| Mecanismo | Quién |
|---|---|
| Fijación de N₂ | *Rhizobium*, *Bradyrhizobium*, *Azotobacter* |
| Solubilizar P | *Bacillus*, *Pseudomonas* |
| Movilizar K | *Bacillus*, *Paenibacillus* |
| Micorrizas | *Rhizophagus*, *Funneliformis* |
- **PGPR**: fitohormonas, sideróforos, nutrientes
- Plagas: ***Bacillus thuringiensis*** (proteínas **Cry**), *Beauveria bassiana*, *Metarhizium*, **baculovirus**
- Enfermedades: ***Trichoderma*** (micoparasitismo), *B. subtilis*, *P. fluorescens* (sideróforos), *Streptomyces* · competencia, antibiosis, enzimas líticas, **resistencia sistémica inducida**
# Biogás (digestión anaerobia)
1. **Hidrólisis** → 2. **Acidogénesis** → 3. **Acetogénesis** (sintróficas) → 4. **Metanogénesis** (arqueas)
- Biogás = **CH₄ + CO₂** (+ H₂S, vapor) · subproducto: **digestato** (fertilizante)
# Biodeterioro
- Alteración no deseada de materiales: químico (ácidos), físico (hifas, humedad), **biocorrosión**
- **MIC**: biopelículas que cambian el pH y producen sulfuros · **sulfatorreductoras** (*Desulfovibrio*; FeS negro, picaduras), productoras de ácido, oxidantes de Fe y S
- Piedra: comunidades **endolíticas** · **bioconsolidación**: bacterias que precipitan **CaCO₃** (Granada)
# Biosensores
- Elemento biológico + **transductor** + procesador · bioluminiscencia, fluorescencia, electroquímica, respiración
- ***Aliivibrio fischeri***: toxicidad por **inhibición de su luz** · *E. coli* modificada: metales (arsénico)
`,
    theory: [
      { t: 'Biotecnología microbiana ambiental y biominería', h: R`
<p><strong>Biotecnología microbiana ambiental:</strong> el uso de microorganismos (bacterias, hongos) o de sus enzimas para <strong>prevenir, reducir o tratar</strong> problemas ambientales.</p>
<ul>
<li><strong>Biorremediación:</strong> transformar contaminantes en suelos, aguas y sedimentos.</li>
<li><strong>Tratamiento de aguas residuales:</strong> eliminar materia orgánica y nutrientes.</li>
<li><strong>Valorización de residuos:</strong> compostaje y digestión anaerobia.</li>
<li><strong>Biofertilizantes:</strong> fijadores de N y solubilizadores de P.</li>
<li><strong>Bioenergía:</strong> biogás.</li>
</ul>
<p><strong>Ventajas:</strong> aprovecha procesos naturales, recupera recursos y gasta menos reactivos. <strong>Limitaciones:</strong> depende de las condiciones ambientales, es lenta y puede formar metabolitos tóxicos.</p>
<h3>Biominería: biolixiviación</h3>
<p>Uso de microorganismos para solubilizar y recuperar metales de los minerales. Lo hacen bacterias y arqueas <strong>acidófilas y quimiolitótrofas</strong>:</p>
<ul>
<li><em>Acidithiobacillus ferrooxidans</em>: oxida Fe²⁺ y compuestos reducidos de azufre.</li>
<li><em>A. thiooxidans</em>: oxida azufre reducido y genera acidez.</li>
<li><em>Leptospirillum</em>: oxida Fe²⁺.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 560 230" role="img" aria-label="Ciclo de la biolixiviación: las bacterias oxidan Fe2+ a Fe3+; el Fe3+ oxida químicamente el mineral sulfurado y libera el metal soluble, como Cu2+, volviendo a Fe2+; las bacterias lo regeneran">
${ARW}
<g font-size="14" fill="currentColor" text-anchor="middle">
<rect x="30" y="85" width="120" height="50" rx="10" class="fl2" fill-opacity=".25"/><text x="90" y="115" font-weight="700">Fe²⁺</text>
<rect x="250" y="85" width="120" height="50" rx="10" class="fl3" fill-opacity=".3"/><text x="310" y="115" font-weight="700">Fe³⁺</text>
<rect x="420" y="20" width="125" height="50" rx="10" class="flsurf2"/><text x="482" y="50">sulfuro (CuS…)</text>
<rect x="420" y="155" width="125" height="50" rx="10" class="fl1" fill-opacity=".25"/><text x="482" y="185" font-weight="700">Cu²⁺ soluble</text>
<text x="200" y="70" font-size="12">bacterias (A. ferrooxidans)</text>
<text x="200" y="175" font-size="12">reacción química</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="2">
<path d="M150 100 Q200 80 250 100" marker-end="url(#mah)" class="stac"/>
<path d="M370 100 L420 55" marker-end="url(#mah)"/><path d="M482 70 L482 155" marker-end="url(#mah)"/>
<path d="M250 125 Q200 150 150 125" marker-end="url(#mah)"/>
</g>
</svg><figcaption>Las bacterias regeneran continuamente el Fe³⁺ que ataca el mineral (repasa el ciclo del hierro, Tema 5).</figcaption></figure>
<ol>
<li>Oxidación microbiana de Fe²⁺ a Fe³⁺.</li>
<li>El Fe³⁺ oxida químicamente ciertos minerales sulfurados.</li>
<li>Se liberan metales solubles, como Cu²⁺.</li>
<li>Los microbios regeneran el Fe³⁺ y el proceso continúa.</li>
</ol>` },
      { t: 'Biorremediación', h: R`
<p><strong>Biorremediación:</strong> uso de organismos vivos, sobre todo microorganismos, para <strong>eliminar, transformar o inmovilizar</strong> contaminantes.</p>
<div class="tw"><table class="t"><thead><tr><th>Estrategia</th><th>Qué se hace</th></tr></thead><tbody>
<tr><td><strong>Atenuación natural</strong></td><td>Dejar actuar los procesos naturales, sin intervención activa</td></tr>
<tr><td><strong>Bioestimulación</strong></td><td>Añadir nutrientes, oxígeno u otros para favorecer a la microbiota degradadora <strong>autóctona</strong></td></tr>
<tr><td><strong>Bioaumentación</strong></td><td><strong>Añadir microorganismos</strong> degradadores</td></tr>
<tr><td><strong>Fitorremediación asistida</strong></td><td>Plantas y sus microorganismos asociados para tratar suelos</td></tr>
</tbody></table></div>
<p><strong>In situ</strong> (en el propio lugar) o <strong>ex situ</strong> (se extrae el material y se trata en condiciones controladas). Factores: pH, temperatura, oxígeno, nutrientes, <strong>biodisponibilidad</strong> y toxicidad del contaminante.</p>
<div class="mnemo"><p>Bio<strong>estimulación</strong> = dar de comer a los que ya están. Bio<strong>aumentación</strong> = aumentar la plantilla con microbios de fuera.</p></div>
<div class="key"><p><strong>Biodegradación</strong> y <strong>biorremediación</strong> no son lo mismo: la biodegradación es un <strong>proceso metabólico</strong>; la biorremediación es una <strong>estrategia de tratamiento</strong> que puede aprovecharlo y también otros procesos, como inmovilizar metales.</p></div>
<h3>Uranio</h3>
<ul>
<li><strong>Objetivo:</strong> reducir la movilidad y biodisponibilidad del uranio.</li>
<li><em>Shewanella oneidensis</em> y <em>Geobacter sulfurreducens</em>: reducen <strong>U(VI) a U(IV)</strong>, menos soluble. Algunas <em>Desulfovibrio</em> también lo inmovilizan. <em>Deinococcus radiodurans</em> (resistente a la radiación) se estudia para estas aplicaciones.</li>
<li><strong>Mecanismos:</strong> biorreducción, <strong>biosorción</strong> (unión a la superficie celular), <strong>bioacumulación</strong> (dentro de la célula) y <strong>biomineralización</strong> (minerales poco solubles).</li>
<li><strong>Limitaciones:</strong> la inmovilización <strong>no elimina la radiactividad</strong>; el U(IV) puede reoxidarse y volver a moverse; hay que controlar la geoquímica a largo plazo.</li>
</ul>
<h3>Hidrocarburos</h3>
<ul>
<li>Bioestimulación con <strong>N y P</strong> cuando son limitantes; bioaumentación con degradadores; <strong>biosurfactantes</strong> que emulsionan y hacen disponibles los hidrocarburos.</li>
<li>Ejemplos: <em>Alcanivorax borkumensis</em>, <em>Pseudomonas</em>, <em>Rhodococcus</em>.</li>
<li>Aplicación: derrames de petróleo, como el de <strong>Deepwater Horizon</strong> (golfo de México, 2010).</li>
</ul>
<h3>Plásticos</h3>
<ul>
<li><em>Ideonella sakaiensis</em> degrada el <strong>PET</strong> con las enzimas <strong>PETasa y MHETasa</strong>; <em>Thermobifida</em> produce <strong>cutinasas</strong> que hidrolizan ciertos poliésteres; otros hongos y bacterias tienen enzimas extracelulares.</li>
<li><strong>Bioplásticos microbianos:</strong> los <strong>polihidroxialcanoatos (PHA)</strong> son poliésteres que algunas bacterias acumulan como reserva de carbono y energía; <em>Cupriavidus necator</em> es el modelo para producirlos; se degradan con PHA-despolimerasas. <strong>No todos los bioplásticos son biodegradables ni todos los biodegradables son de origen biológico.</strong></li>
<li><strong>Limitaciones:</strong> depende del polímero, su cristalinidad, la temperatura y el ambiente; el <strong>polietileno y el polipropileno</strong> resisten mucho; <strong>fragmentar no es mineralizar</strong>.</li>
</ul>
<h3>Etapas de la biodegradación de un plástico</h3>
<ol>
<li><strong>Biodeterioro:</strong> adhesión y biopelícula; cambios superficiales del polímero.</li>
<li><strong>Despolimerización</strong> (biofragmentación): enzimas extracelulares liberan oligómeros y monómeros.</li>
<li><strong>Asimilación:</strong> los productos entran en el metabolismo (fuente de carbono y a veces energía).</li>
<li><strong>Mineralización:</strong> el carbono orgánico pasa a inorgánico: con O₂, <strong>CO₂, H₂O y biomasa</strong>; en condiciones metanogénicas, <strong>CO₂, CH₄ y biomasa</strong>.</li>
</ol>
<h3>Contaminantes emergentes</h3>
<p>Sustancias cuya presencia preocupa y cuyo control y regulación pueden ser insuficientes: fármacos y antibióticos, productos de higiene, hormonas y disruptores endocrinos, pesticidas y productos industriales. Se transforman por biodegradación aerobia y anaerobia, <strong>cometabolismo</strong> (Tema 7) y enzimas oxidativas e hidrolíticas. Problemas: bajas concentraciones, mezclas complejas, resistencia a la biodegradación y posibles productos tóxicos.</p>` },
      { t: 'Tratamiento de aguas residuales', h: R`
<p><strong>Objetivo:</strong> reducir materia orgánica, nutrientes, sólidos y otros contaminantes. Las <strong>EDAR</strong> combinan procesos físicos, químicos y biológicos según el agua y los requisitos de vertido o reutilización.</p>
<ul>
<li><strong>Aguas negras:</strong> con excretas (inodoros). <strong>Grises:</strong> duchas, lavabos, lavadoras. <strong>Industriales:</strong> pueden llevar contaminantes orgánicos, metales y tóxicos; a veces necesitan <strong>pretratamientos</strong> (neutralización, precipitación, separación, oxidación) para no inhibir a los microbios.</li>
</ul>
<figure class="fig"><svg class="wide" viewBox="0 0 680 150" role="img" aria-label="Línea de agua de una depuradora: pretratamiento, tratamiento primario físico, tratamiento secundario biológico, terciario y cuaternario, hasta el agua tratada">
${ARW}
<g font-size="13" fill="currentColor" text-anchor="middle">
<rect x="10" y="40" width="110" height="60" rx="9" class="flsurf2"/><text x="65" y="66" font-weight="700">Pretratamiento</text><text x="65" y="84" font-size="10">desbaste, arena, grasa</text>
<rect x="145" y="40" width="110" height="60" rx="9" class="fl1" fill-opacity=".2"/><text x="200" y="66" font-weight="700">Primario</text><text x="200" y="84" font-size="11">decantación (físico)</text>
<rect x="280" y="40" width="110" height="60" rx="9" class="fl2" fill-opacity=".3"/><text x="335" y="66" font-weight="700">Secundario</text><text x="335" y="84" font-size="11">biológico: fangos</text>
<rect x="415" y="40" width="110" height="60" rx="9" class="fl3" fill-opacity=".3"/><text x="470" y="66" font-weight="700">Terciario</text><text x="470" y="84" font-size="11">N, P, desinfección</text>
<rect x="550" y="40" width="120" height="60" rx="9" class="fl3" fill-opacity=".5"/><text x="610" y="66" font-weight="700">Cuaternario</text><text x="610" y="84" font-size="11">microcontaminantes</text>
</g>
<g stroke="currentColor" stroke-width="2"><line x1="120" y1="70" x2="143" y2="70" marker-end="url(#mah)"/><line x1="255" y1="70" x2="278" y2="70" marker-end="url(#mah)"/><line x1="390" y1="70" x2="413" y2="70" marker-end="url(#mah)"/><line x1="525" y1="70" x2="548" y2="70" marker-end="url(#mah)"/></g>
</svg><figcaption>La línea de agua de una EDAR.</figcaption></figure>
<ol>
<li><strong>Pretratamiento:</strong> desbaste y tamizado (residuos gruesos), desarenado (arenas) y desengrasado (grasas y aceites).</li>
<li><strong>Primario (físico):</strong> decantación de sólidos sedimentables y flotantes; elimina el <strong>50–70 % de los sólidos</strong> en suspensión y el <strong>25–40 % de la DBO₅</strong>.</li>
<li><strong>Secundario (biológico):</strong> elimina la materia orgánica biodegradable con comunidades microbianas.
<ul><li><strong>Aerobio:</strong> los heterótrofos usan la materia orgánica como fuente de C y energía, consumen O₂ y la pasan a CO₂, H₂O y biomasa. <strong>Fangos activos:</strong> microbios en <strong>flóculos</strong> mantenidos en suspensión por aireación. <strong>Biopelículas:</strong> sobre soportes en <strong>filtros percoladores</strong> y biorreactores.</li>
<li><strong>Anaerobio y anóxico:</strong> bacterias fermentadoras y arqueas metanógenas; biogás.</li>
<li>Eficacia: reducción de DBO₅ y DQO, sólidos y, según el sistema, nutrientes.</li></ul></li>
<li><strong>Terciario o avanzado</strong> (opcional): eliminación de <strong>N y P</strong> (biológica y/o química), filtración, carbón activo, intercambio iónico, membranas (ultrafiltración, nanofiltración, ósmosis inversa) y <strong>desinfección</strong> (cloro, UV, ozono). Eliminación biológica de P con bacterias <strong>PAO</strong>: acumulan polifosfato y el P sale del sistema al retirar el exceso de fangos (Tema 5).</li>
<li><strong>Cuaternario:</strong> elimina <strong>microcontaminantes</strong> en trazas que escapan a lo anterior: fármacos, <strong>PFAS</strong>, microplásticos y otros persistentes. Tecnologías: carbón activado, oxidación avanzada (ozonización, fotocatálisis) y membranas. Lo exige la <strong>Directiva (UE) 2024/3019</strong>.</li>
</ol>
<div class="mnemo"><p>Primario = <strong>física</strong> (que caiga lo que pesa); secundario = <strong>bichos</strong> (biológico); terciario = <strong>afinar</strong> (N, P, desinfectar); cuaternario = <strong>trazas</strong> (fármacos, PFAS).</p></div>
<h3>Destino del agua tratada</h3>
<ul>
<li>Vertido a medios receptores sensibles (ríos, costas, humedales protegidos).</li>
<li><strong>Riego agrícola</strong> (incluso cultivos que se comen crudos: Clase A del Reglamento (UE) 2020/741), pastos e industriales.</li>
<li>Usos urbanos y recreativos (parques, baldeo, incendios, golf).</li>
<li>Usos industriales (refrigeración, calderas, limpieza).</li>
<li><strong>Recarga de acuíferos</strong> (frenar la intrusión salina, caudales ecológicos).</li>
<li>Reutilización potable indirecta: el efluente se vierte a un embalse o acuífero y, tras un tiempo, lo capta una ETAP.</li>
</ul>` },
      { t: 'Compostaje, biofertilizantes y control biológico', h: R`
<h3>Compostaje</h3>
<p>Proceso biológico <strong>predominantemente aerobio</strong> y controlado que transforma residuos orgánicos en un material estabilizado: el <strong>compost</strong>.</p>
<div data-w="plot" data-id="compost"></div>
<ol>
<li><strong>Mesófila</strong> (≈ 20–40 °C): bacterias y hongos mesófilos degradan lo fácil.</li>
<li><strong>Termófila</strong> (≈ 45–70 °C): actividad intensa; <strong>reduce los patógenos</strong>.</li>
<li><strong>Enfriamiento:</strong> baja la temperatura y vuelven los mesófilos.</li>
<li><strong>Maduración:</strong> se estabiliza la materia orgánica y se transforman los compuestos más resistentes.</li>
</ol>
<p>Valoriza residuos agrícolas, ganaderos y urbanos, recicla nutrientes y mejora el suelo. Mal controlado da malos olores, emisiones y un producto mal higienizado.</p>
<h3>Biofertilizantes</h3>
<p>Preparados con <strong>microorganismos vivos</strong> que mejoran la disponibilidad y absorción de nutrientes por las plantas. Reducen los fertilizantes químicos y la contaminación de suelo y agua (menos eutrofización). Su eficacia depende del suelo, el ambiente, la planta y de que el microbio se establezca.</p>
<div class="tw"><table class="t"><thead><tr><th>Mecanismo</th><th>Microorganismos</th><th>Función</th></tr></thead><tbody>
<tr><td>Fijación biológica de N₂</td><td><em>Rhizobium</em>, <em>Bradyrhizobium</em>, <em>Azotobacter</em></td><td>N₂ → formas aprovechables</td></tr>
<tr><td>Solubilización de fosfatos</td><td><em>Bacillus</em>, <em>Pseudomonas</em></td><td>Fosfatos insolubles → disponibles</td></tr>
<tr><td>Movilización de potasio</td><td><em>Bacillus</em>, <em>Paenibacillus</em></td><td>Liberan K de los minerales</td></tr>
<tr><td>Asociación micorrícica</td><td><em>Rhizophagus</em>, <em>Funneliformis</em></td><td>Más agua y nutrientes, sobre todo P</td></tr>
</tbody></table></div>
<p><strong>Promotores del crecimiento vegetal:</strong> <em>Rhizobium</em> (nódulos en leguminosas), <strong>PGPR</strong> (rizobacterias promotoras: fitohormonas, <strong>sideróforos</strong> y movilización de nutrientes) y hongos micorrícicos (amplían el suelo explorado con sus hifas).</p>
<h3>Control biológico de plagas</h3>
<p>Organismos vivos o sus productos para reducir plagas: menos insecticidas, menos impacto y mucha especificidad.</p>
<ul>
<li><strong><em>Bacillus thuringiensis</em> (Bt):</strong> produce proteínas insecticidas <strong>Cry</strong>.</li>
<li><strong><em>Beauveria bassiana</em></strong> y <strong><em>Metarhizium anisopliae</em></strong>: hongos entomopatógenos que atraviesan la cutícula del insecto.</li>
<li><strong>Baculovirus:</strong> virus de insectos muy específicos.</li>
</ul>
<h3>Control biológico de enfermedades vegetales</h3>
<p><em>Trichoderma</em> (micoparasitismo, competencia, enzimas líticas), <em>Bacillus subtilis</em> (antimicrobianos), <em>Pseudomonas fluorescens</em> (sideróforos y antimicrobianos) y <em>Streptomyces</em> (antifúngicos y antibacterianos).</p>
<div class="tw"><table class="t"><thead><tr><th>Mecanismo</th><th>Fundamento</th></tr></thead><tbody>
<tr><td>Competencia</td><td>Por nutrientes y espacio con el patógeno</td></tr>
<tr><td>Antibiosis</td><td>Sustancias que inhiben a otros microorganismos</td></tr>
<tr><td>Micoparasitismo</td><td>Ataque directo a hongos fitopatógenos</td></tr>
<tr><td>Enzimas líticas</td><td>Quitinasas y glucanasas que degradan al patógeno</td></tr>
<tr><td>Resistencia sistémica inducida</td><td>Activan las defensas de la propia planta</td></tr>
</tbody></table></div>` },
      { t: 'Biogás: digestión anaerobia', h: R`
<p><strong>Biogás:</strong> mezcla de gases combustibles de la descomposición de materia orgánica <strong>sin oxígeno</strong>: sobre todo <strong>CH₄ y CO₂</strong>, con trazas de H₂S, vapor de agua y N₂. Se obtiene de lodos de EDAR, estiércol y purines, residuos agroalimentarios… y deja un subproducto, el <strong>digestato</strong>, rico en nutrientes, que se usa como fertilizante o enmienda.</p>
<figure class="fig"><svg class="wide" viewBox="0 0 680 140" role="img" aria-label="Cuatro etapas de la digestión anaerobia: hidrólisis por bacterias hidrolíticas, acidogénesis por fermentativas, acetogénesis por acetogénicas y sintróficas, y metanogénesis por arqueas metanógenas que producen CH4">
${ARW}
<g font-size="13" fill="currentColor" text-anchor="middle">
<rect x="10" y="30" width="145" height="74" rx="9" class="flsurf2"/><text x="82" y="54" font-weight="700">1 · Hidrólisis</text><text x="82" y="72" font-size="11">hidrolíticas</text><text x="82" y="88" font-size="11">azúcares, aa, ác. grasos</text>
<rect x="180" y="30" width="145" height="74" rx="9" class="fl1" fill-opacity=".2"/><text x="252" y="54" font-weight="700">2 · Acidogénesis</text><text x="252" y="72" font-size="11">fermentativas</text><text x="252" y="88" font-size="11">ácidos, alcoholes, H₂, CO₂</text>
<rect x="350" y="30" width="145" height="74" rx="9" class="fl2" fill-opacity=".3"/><text x="422" y="54" font-weight="700">3 · Acetogénesis</text><text x="422" y="72" font-size="11">acetogénicas, sintróficas</text><text x="422" y="88" font-size="11">acetato, H₂, CO₂</text>
<rect x="520" y="30" width="150" height="74" rx="9" class="fl3" fill-opacity=".4"/><text x="595" y="54" font-weight="700">4 · Metanogénesis</text><text x="595" y="72" font-size="11">arqueas metanógenas</text><text x="595" y="88" font-size="11">CH₄ + CO₂</text>
</g>
<g stroke="currentColor" stroke-width="2"><line x1="155" y1="67" x2="178" y2="67" marker-end="url(#mah)"/><line x1="325" y1="67" x2="348" y2="67" marker-end="url(#mah)"/><line x1="495" y1="67" x2="518" y2="67" marker-end="url(#mah)"/></g>
</svg><figcaption>Las cuatro etapas de la digestión anaerobia.</figcaption></figure>
<div class="mnemo"><p>«<strong>H-A-A-M</strong>» (como «ham» de jamón): <strong>H</strong>idrólisis, <strong>A</strong>cidogénesis, <strong>A</strong>cetogénesis, <strong>M</strong>etanogénesis. Las tres primeras son de bacterias; la última, de arqueas. La acetogénesis es sintrófica (Tema 7): solo funciona si las metanógenas consumen el H₂.</p></div>
<p><strong>Aplicaciones:</strong> tratar residuos ganaderos y agroindustriales, estabilizar lodos de depuradora, producir electricidad, calor y <strong>biometano</strong>, y aprovechar el digestato en agricultura si cumple los requisitos.</p>` },
      { t: 'Biodeterioro y biocorrosión', h: R`
<p><strong>Biodeterioro:</strong> alteración <strong>no deseada</strong> de las propiedades de un material por la actividad de organismos vivos, sobre todo microorganismos (bacterias heterótrofas y quimiolitótrofas, hongos y levaduras, cianobacterias y microalgas en superficies con luz).</p>
<ul>
<li>Colonización y <strong>biopelículas</strong>.</li>
<li><strong>Químico:</strong> ácidos orgánicos e inorgánicos, enzimas, metabolitos.</li>
<li><strong>Físico:</strong> penetración de hifas, acumulación de biomasa y retención de humedad.</li>
<li><strong>Biocorrosión</strong> de metales.</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Material</th><th>Qué pasa</th></tr></thead><tbody>
<tr><td>Piedra y monumentos</td><td>Hongos, bacterias, algas y cianobacterias: alteraciones de color y químicas</td></tr>
<tr><td>Metales</td><td>Corrosión influida por microbios (sulfatorreductoras)</td></tr>
<tr><td>Madera, papel y textiles</td><td>Degradación de la celulosa (<em>Aspergillus</em>, <em>Penicillium</em>)</td></tr>
<tr><td>Pinturas y revestimientos</td><td>Biopelículas, manchas y degradación</td></tr>
</tbody></table></div>
<p>Prevención: controlar la humedad, limpiar y mantener, y biocidas o tratamientos físicos solo cuando estén justificados.</p>
<h3>Corrosión influida microbiológicamente (MIC)</h3>
<p>Inicio o aceleración de la corrosión de infraestructuras metálicas y de hormigón por el metabolismo microbiano. Causa pérdidas multimillonarias en tuberías de agua, gas y petróleo, depósitos y estructuras, sobre todo enterradas o con poco oxígeno (aunque también con él).</p>
<ul>
<li><strong>Mecanismo:</strong> las bacterias forman <strong>biopelículas</strong> y dentro cambian el pH, consumen O₂ o generan metabolitos corrosivos (sulfuros, ácido sulfhídrico, ácido sulfúrico) en contacto con el material.</li>
<li><strong>Sulfatorreductoras</strong> (BSR/SRB, <em>Desulfovibrio</em>): anaerobias; producen sulfuros; dejan depósitos negros de <strong>FeS</strong> y picaduras en el acero.</li>
<li><strong>Productoras de ácido</strong> (APB): degradan metales y recubrimientos.</li>
<li><strong>Oxidantes del hierro y del azufre:</strong> tubérculos de corrosión y ácido sulfúrico (alcantarillado y hormigón).</li>
<li>Afecta a redes de agua y saneamiento, oleoductos, gaseoductos, tanques, torres de refrigeración, pilotes y estructuras marinas o enterradas.</li>
</ul>
<h3>Piedra y hormigón</h3>
<p>Caliza, arenisca, granito, basalto y hormigón pierden integridad por la actividad microbiana; la favorecen la porosidad, la rugosidad y la luz. Las <strong>comunidades endolíticas</strong> viven dentro de las rocas (quimioorganótrofos, quimiolitótrofos, arqueas, hongos, algas, cianobacterias) y aguantan radiación, desecación y escasez de nutrientes.</p>
<div class="eco"><p><strong>Bioconsolidación:</strong> aplicar bacterias beneficiosas que <strong>precipitan carbonato cálcico</strong> (CaCO₃) en los poros y fisuras de la piedra, aumentando su cohesión (investigación de la Universidad de Granada en ornamentos de edificios históricos).</p></div>` },
      { t: 'Biosensores microbianos', h: R`
<p><strong>Biosensor microbiano:</strong> dispositivo que usa microorganismos vivos como elemento de reconocimiento para detectar y medir sustancias del ambiente.</p>
<ul>
<li><strong>Elemento biológico:</strong> microorganismos naturales o modificados que responden a una sustancia.</li>
<li><strong>Transductor:</strong> convierte la respuesta biológica en una señal medible.</li>
<li><strong>Sistema de procesamiento:</strong> interpreta la señal (presencia o concentración).</li>
</ul>
<div class="tw"><table class="t"><thead><tr><th>Respuesta</th><th>Fundamento</th></tr></thead><tbody>
<tr><td>Bioluminiscencia</td><td>Emisión o disminución de luz ante el contaminante</td></tr>
<tr><td>Fluorescencia</td><td>Proteínas fluorescentes ante ciertas sustancias</td></tr>
<tr><td>Electroquímica</td><td>Cambios de corriente por la actividad metabólica</td></tr>
<tr><td>Respiratoria</td><td>Cambios en el consumo de O₂</td></tr>
</tbody></table></div>
<ul>
<li><strong><em>Aliivibrio fischeri</em>:</strong> evalúa la toxicidad por la <strong>inhibición de su bioluminiscencia</strong>.</li>
<li><strong><em>E. coli</em> modificada genéticamente:</strong> detecta metales pesados (arsénico) y contaminantes orgánicos.</li>
<li><strong><em>Pseudomonas</em>:</strong> compuestos orgánicos.</li>
</ul>
<p>Aplicaciones ambientales: metales, pesticidas e hidrocarburos, toxicidad de aguas y suelos, calidad de aguas residuales y seguimiento de la biorremediación. También sanitarias, alimentarias, industriales (fermentaciones) y agrícolas.</p>` },
    ],
    plots: {
      compost: { fns: [{ f: t => t < 3 ? 20 + t * 10 : t < 12 ? 50 + 15 * Math.sin((t - 3) / 9 * Math.PI) : t < 20 ? 50 - (t - 12) * 3 : 26 - (t - 20) * 0.1, lbl: 'temperatura de la pila' }],
        x: [0, 40], y: [10, 75], xstep: 5, h: 260, xl: 'tiempo (días, orientativo)', yl: 'T (°C)', ha: [45],
        alt: 'Temperatura de una pila de compost: sube rápido en la fase mesófila, supera los 45 °C y llega a unos 65 °C en la termófila, baja en el enfriamiento y se estabiliza en la maduración' },
    },
    map: { t: 'Biotecnología ambiental', c: [
      { t: 'Biominería', c: [{ t: 'Acidithiobacillus' }, { t: 'Fe²⁺ → Fe³⁺ ataca sulfuros' }] },
      { t: 'Biorremediación', c: [{ t: 'Atenuación, bioestimulación, bioaumentación' }, { t: 'Uranio: U(VI) → U(IV)' }, { t: 'Hidrocarburos: Alcanivorax' }, { t: 'Plásticos: Ideonella, PHA' }] },
      { t: 'EDAR', c: [{ t: 'Primario: físico' }, { t: 'Secundario: fangos activos' }, { t: 'Terciario: N, P, PAO' }, { t: 'Cuaternario: fármacos, PFAS' }] },
      { t: 'Suelo y agricultura', c: [{ t: 'Compostaje' }, { t: 'Biofertilizantes' }, { t: 'Bt, Trichoderma' }] },
      { t: 'Biogás', c: [{ t: 'Hidrólisis → metanogénesis' }, { t: 'Digestato' }] },
      { t: 'Biodeterioro', c: [{ t: 'MIC: sulfatorreductoras' }, { t: 'Bioconsolidación: CaCO₃' }] },
      { t: 'Biosensores', c: [{ t: 'Aliivibrio fischeri' }, { t: 'E. coli: arsénico' }] },
    ] },
    cards: [
      { f: 'Biotecnología microbiana ambiental', b: 'Uso de microorganismos o sus enzimas para prevenir, reducir o tratar problemas ambientales.' },
      { f: 'Biolixiviación', b: 'Solubilizar metales de minerales con microbios: las bacterias oxidan Fe²⁺ a Fe³⁺, que oxida los sulfuros y libera el metal (Cu²⁺).' },
      { f: 'Bacterias de la biominería', b: 'Acidófilas quimiolitótrofas: Acidithiobacillus ferrooxidans, A. thiooxidans, Leptospirillum.' },
      { f: 'Biorremediación', b: 'Uso de organismos vivos para eliminar, transformar o inmovilizar contaminantes.' },
      { f: 'Bioestimulación frente a bioaumentación', b: 'Bioestimulación: nutrientes u O₂ para los degradadores autóctonos. Bioaumentación: añadir microorganismos degradadores.' },
      { f: 'Biodegradación frente a biorremediación', b: 'Biodegradación: proceso metabólico. Biorremediación: estrategia de tratamiento que puede incluir inmovilizar metales.' },
      { f: 'Biorremediación del uranio', b: 'Shewanella y Geobacter reducen U(VI) a U(IV), menos soluble. No elimina la radiactividad y puede reoxidarse.' },
      { f: 'Bacteria clave en derrames de petróleo', b: 'Alcanivorax borkumensis (también Pseudomonas y Rhodococcus); se aportan N y P y biosurfactantes.' },
      { f: 'Enzimas de Ideonella sakaiensis', b: 'PETasa y MHETasa: degradan el PET.' },
      { f: 'PHA', b: 'Polihidroxialcanoatos: poliésteres de reserva bacteriana (Cupriavidus necator), bioplásticos biodegradables.' },
      { f: 'Etapas de la biodegradación de un plástico', b: 'Biodeterioro → despolimerización → asimilación → mineralización.' },
      { f: 'Tratamiento primario de una EDAR', b: 'Físico: decantación; elimina 50–70 % de sólidos y 25–40 % de la DBO₅.' },
      { f: 'Fangos activos', b: 'Tratamiento secundario aerobio: microbios en flóculos mantenidos en suspensión por aireación.' },
      { f: 'Tratamiento terciario', b: 'Eliminación de N y P (PAO), filtración, carbón activo, membranas y desinfección (cloro, UV, ozono).' },
      { f: 'Tratamiento cuaternario', b: 'Elimina microcontaminantes (fármacos, PFAS, microplásticos) con carbón activado, ozono o membranas; Directiva 2024/3019.' },
      { f: 'Aguas negras, grises e industriales', b: 'Negras: inodoro. Grises: duchas, lavabos, lavadoras. Industriales: procesos productivos.' },
      { f: 'Fases del compostaje', b: 'Mesófila (20–40 °C) → termófila (45–70 °C, higieniza) → enfriamiento → maduración.' },
      { f: 'Biofertilizante', b: 'Preparado con microorganismos vivos que mejoran la disponibilidad y absorción de nutrientes.' },
      { f: 'PGPR', b: 'Rizobacterias promotoras del crecimiento vegetal: fitohormonas, sideróforos y movilización de nutrientes.' },
      { f: 'Bacillus thuringiensis', b: 'Bacteria entomopatógena que produce proteínas insecticidas Cry.' },
      { f: 'Trichoderma', b: 'Hongo de biocontrol: micoparasitismo, competencia y enzimas líticas contra hongos fitopatógenos.' },
      { f: 'Resistencia sistémica inducida', b: 'Mecanismo de biocontrol: el microorganismo activa las defensas de la planta.' },
      { f: 'Etapas de la digestión anaerobia', b: 'Hidrólisis → acidogénesis → acetogénesis → metanogénesis (arqueas).', m: '«H-A-A-M»' },
      { f: 'Composición del biogás', b: 'CH₄ y CO₂, con trazas de H₂S, vapor de agua y N₂. Subproducto: digestato.' },
      { f: 'Biodeterioro', b: 'Alteración no deseada de un material por la actividad de organismos vivos.' },
      { f: 'Bacterias sulfatorreductoras en la corrosión', b: 'Anaerobias (Desulfovibrio) que producen sulfuros: depósitos negros de FeS y picaduras en el acero.' },
      { f: 'Comunidades endolíticas', b: 'Microorganismos que viven dentro de las rocas.' },
      { f: 'Bioconsolidación', b: 'Bacterias que precipitan CaCO₃ en los poros de la piedra y la refuerzan.' },
      { f: 'Partes de un biosensor', b: 'Elemento biológico, transductor y sistema de procesamiento.' },
      { f: 'Aliivibrio fischeri como biosensor', b: 'Mide la toxicidad por la inhibición de su bioluminiscencia.' },
    ],
    quiz: [
      { q: 'En la biolixiviación, las bacterias…', o: ['reducen Cu²⁺', 'oxidan Fe²⁺ a Fe³⁺, que ataca los sulfuros', 'producen CH₄', 'fijan N₂'], a: 1 },
      { q: 'Añadir nitrógeno y fósforo a un suelo con gasóleo para estimular a sus bacterias es…', o: ['bioaumentación', 'bioestimulación', 'atenuación natural', 'biosorción'], a: 1 },
      { q: 'Geobacter inmoviliza el uranio…', o: ['oxidando U(IV) a U(VI)', 'reduciendo U(VI) a U(IV)', 'eliminando su radiactividad', 'volatilizándolo'], a: 1 },
      { q: 'La bacteria que degrada el PET es…', o: ['Alcanivorax', 'Ideonella sakaiensis', 'Cupriavidus necator', 'Bacillus thuringiensis'], a: 1 },
      { q: 'Los fangos activos pertenecen al tratamiento…', o: ['primario', 'secundario', 'terciario', 'cuaternario'], a: 1 },
      { q: 'Los fármacos y PFAS se eliminan en el tratamiento…', o: ['primario', 'secundario', 'terciario', 'cuaternario'], a: 3 },
      { q: 'La fase del compostaje que reduce los patógenos es la…', o: ['mesófila', 'termófila', 'de enfriamiento', 'de maduración'], a: 1 },
      { q: 'Las proteínas Cry las produce…', o: ['Trichoderma', 'Bacillus thuringiensis', 'Beauveria bassiana', 'Pseudomonas fluorescens'], a: 1 },
      { q: 'La última etapa de la digestión anaerobia la hacen…', o: ['bacterias hidrolíticas', 'bacterias acetogénicas', 'arqueas metanógenas', 'hongos'], a: 2 },
      { q: 'Depósitos negros de FeS y picaduras en tuberías de acero apuntan a…', o: ['bacterias sulfatorreductoras', 'cianobacterias', 'hongos', 'Bacillus thuringiensis'], a: 0 },
      { q: 'Aliivibrio fischeri mide la toxicidad por…', o: ['su fluorescencia', 'la inhibición de su bioluminiscencia', 'su consumo de CH₄', 'su crecimiento en placa'], a: 1 },
      { q: '¿Qué afirmación es correcta?', o: ['Todo bioplástico es biodegradable', 'Fragmentar un plástico es mineralizarlo', 'El polietileno resiste mucho a la biodegradación', 'Los PHA no son biodegradables'], a: 2 },
    ],
    order: [{ t: 'Línea de agua de una EDAR', i: ['Pretratamiento', 'Tratamiento primario', 'Tratamiento secundario', 'Tratamiento terciario', 'Tratamiento cuaternario'] },
      { t: 'Digestión anaerobia', i: ['Hidrólisis', 'Acidogénesis', 'Acetogénesis', 'Metanogénesis'] },
      { t: 'Compostaje', i: ['Mesófila', 'Termófila', 'Enfriamiento', 'Maduración'] },
      { t: 'Biodegradación de un plástico', i: ['Biodeterioro', 'Despolimerización', 'Asimilación', 'Mineralización'] }],
    match: [{ t: 'Microorganismo y aplicación', p: [['Acidithiobacillus ferrooxidans', 'Biominería'], ['Geobacter', 'Uranio'], ['Alcanivorax borkumensis', 'Petróleo'], ['Ideonella sakaiensis', 'PET'], ['Bacillus thuringiensis', 'Plagas'], ['Aliivibrio fischeri', 'Biosensor de toxicidad'], ['Desulfovibrio', 'Biocorrosión']] }],
    prac: ['biotecGen', 'vf10'],
    links: [{ t: 'MITECO · Línea de agua de una depuradora', u: 'https://www.miteco.gob.es/es/agua/temas/saneamiento-depuracion/sistemas-tratamiento/linea_de_agua.html', d: 'El enlace de la diapositiva del tratamiento terciario.' },
      { t: 'Vídeo: tratamiento secundario', u: 'https://www.youtube.com/watch?v=13-hJQmbOK0', d: 'El vídeo enlazado en la diapositiva del tratamiento biológico.' }],
  });

  /* ===================================================================== */
  /*  GENERADORES DE PREGUNTAS (pestaña Práctica)                           */
  /* ===================================================================== */
  const distinct = arr => arr.filter((x, i) => arr.indexOf(x) === i);
  const mc = (correct, wrongs) => {
    const w = U.shuffle(distinct(wrongs).filter(x => x !== correct)).slice(0, 3);
    const sh = U.shuffle([correct].concat(w));
    return { o: sh, a: sh.indexOf(correct) };
  };
  // Saca los elementos en orden aleatorio sin repetir hasta agotar la lista.
  const bag = list => { let q = []; return () => { if (!q.length) q = U.shuffle(list.slice()); return q.pop(); }; };
  // Lista de [descripción, respuesta, explicación] con un conjunto fijo de opciones
  const mkPick = (t, d, opts, list, pre) => {
    const next = bag(list);
    return { t: t, d: d, make() {
      const [q, ans, why] = next();
      const m = mc(ans, opts.filter(x => x !== ans));
      return { q: (pre || '') + q, kind: 'mc', o: m.o, a: m.a, s: [ans + '. ' + why] };
    } };
  };

  /* ---------- Verdadero o falso ---------- */
  const VF = {
    1: [
      ['Pasteur acabó con la generación espontánea con matraces de cuello de cisne.', true, 'La infusión estaba en contacto con el aire, pero los microbios quedaban retenidos en el cuello curvo.'],
      ['Koch introdujo el agar como solidificante.', false, 'Koch usó patata y gelatina; el agar lo introdujo Hesse y la placa, Petri.'],
      ['Según Koch, una colonia bacteriana es un cultivo puro.', true, 'Lo dedujo al diseñar la siembra por estrías.'],
      ['La dilución al límite permite aislar cualquier bacteria de una muestra.', false, 'Solo aísla el tipo más abundante y es una técnica larga.'],
      ['Ehrlich es el padre de la quimioterapia y desarrolló el Salvarsán.', true, 'En 1910, contra la sífilis, con la idea de la toxicidad selectiva.'],
      ['Winogradsky descubrió la quimioautotrofia.', true, 'Y aisló la primera bacteria fijadora de N₂, Clostridium pasteurianum (1890).'],
      ['Beijerinck acuñó el término «virus filtrable».', false, 'Ese término es de Ivanovski (1892); Beijerinck acuñó «virus» y habló de contagium vivum fluidum.'],
      ['Los viroides se descubrieron antes que los priones.', true, 'Viroides: Diener, 1967. Priones: Prusiner, 1981.'],
      ['Los hongos son heterótrofos por ingestión.', false, 'Son heterótrofos por absorción. Por ingestión (fagocitosis) se nutren los protozoos.'],
      ['Los hongos mucosos forman esporas y se alimentan por fagocitosis.', true, 'Por eso se parecen a la vez a hongos y a protozoos.'],
      ['Los zigomicetos tienen hifas septadas.', false, 'Las tienen cenocíticas, como los oomicetos.'],
      ['Euglena carece de pared celular.', true, 'Las diatomeas, en cambio, tienen pared de sílice.'],
      ['El ARNr 16S se usa como cronómetro evolutivo en eucariotas.', false, 'En eucariotas se usa el 18S; el 16S es para procariotas.'],
      ['El ARNr 16S cambia un 1–2 % cada 50 millones de años.', true, 'Por eso sirve para medir distancias evolutivas largas.'],
      ['Los viroides codifican proteínas propias.', false, 'No codifican proteínas: son ARN circular desnudo de 200–400 nt.'],
      ['PrPᶜ y PrPˢᶜ tienen la misma secuencia de aminoácidos.', true, 'Se diferencian en el plegamiento.'],
      ['Una especie bacteriana es un conjunto de cepas.', true, 'Formada por la cepa tipo y las cepas lo bastante parecidas a ella.'],
      ['La genomoespecie exige ≥ 97 % de hibridación ADN-ADN.', false, 'Exige ≥ 70 % y ΔTm ≤ 5 °C. El 97 % es la similitud del ARNr 16S en la especie polifásica.'],
      ['Las arqueas nunca tienen ciclo de Calvin.', true, 'Las quimiolitótrofas fijan CO₂ por otras rutas.'],
      ['Los Firmicutes son Gram positivos con alto contenido en G+C.', false, 'Son de bajo G+C. Los de alto G+C son las Actinobacteria.'],
      ['Nitrosomonas es una Betaproteobacteria.', true, 'Nitrobacter, en cambio, es Alphaproteobacteria.'],
      ['Los Planctomycetes se dividen por gemación y no tienen peptidoglicano.', true, 'Es uno de sus rasgos más llamativos.'],
    ],
    2: [
      ['La microbiología ambiental estudia los procesos a escala del microambiente.', false, 'Esa es la ecología microbiana; la microbiología ambiental trabaja a macroescala.'],
      ['Solo está identificado un 0,1 % de los microorganismos.', true, 'Y hay 10⁶ veces más microorganismos que estrellas en el universo.'],
      ['Los microorganismos son el mayor sumidero biológico de carbono.', true, 'Además controlan la fijación de N₂ y el metabolismo del metano.'],
      ['Un gremio es un conjunto de individuos de la misma especie.', false, 'Eso es una población. Un gremio reúne poblaciones distintas con una función parecida.'],
      ['Los extremófilos solo existen en el dominio Archaea.', false, 'Los hay en los tres dominios (p. ej., el alga Cyanidioschyzon o los tardígrados).'],
      ['Los mesófilos crecen entre 10 y 45 °C.', true, 'Psicrófilos 0–10, termófilos 45–80, hipertermófilos 80–120.'],
      ['Los psicrófilos tienen membranas ricas en ácidos grasos saturados.', false, 'Las tienen ricas en poliinsaturados, para mantener la fluidez con el frío.'],
      ['Los hipertermófilos tienen mucho G+C y ADN girasa inversa.', true, 'Así aumenta el punto de fusión de su ADN.'],
      ['Un barófilo extremo no crece a presión atmosférica.', true, 'Tiene un requisito absoluto de presión (óptima > 600–700 atm).'],
      ['Un barotolerante crece mejor a 400 atm que a presión atmosférica.', false, 'Tolera la presión, pero su óptima es la atmosférica.'],
      ['Un anaerobio aerotolerante crece mejor en presencia de O₂.', false, 'No usa el O₂ (es fermentativo): crece igual con o sin él.'],
      ['Los anaerobios facultativos pueden respirar o fermentar.', true, 'Sin O₂ no lo necesitan, pero con O₂ crecen mejor.'],
      ['El superóxido y el peróxido de hidrógeno son formas tóxicas del oxígeno.', true, 'Se forman al reducir el O₂ hasta agua.'],
      ['Con aw < 0,60 no hay crecimiento microbiano.', true, 'Pero los microorganismos pueden sobrevivir mucho tiempo (miel, chocolate).'],
      ['Los osmófilos necesitan mucho NaCl.', false, 'Los osmófilos toleran mucho azúcar; los que necesitan NaCl son los halófilos.'],
      ['Un halófilo extremo necesita 15–30 % de NaCl.', true, 'Moderado 6–15 %; discreto 1–6 %.'],
      ['Las proteínas de los halófilos tienen muchos residuos ácidos en superficie.', true, 'Sobre todo ácido aspártico, que evita la agregación.'],
      ['El pH interno de un acidófilo es igual al del medio.', false, 'El pH interno no se iguala al del medio: lo mantienen cerca de la neutralidad.'],
      ['Deinococcus radiodurans tiene mucho hierro y poco manganeso.', false, 'Es al revés: mucho manganeso y poco hierro.'],
      ['La co-resistencia puede unir la resistencia a metales y a antibióticos.', true, 'Es uno de los mecanismos de los metalotolerantes.'],
    ],
    3: [
      ['Las estructuras ergásticas se pueden regenerar.', true, 'Flagelos, fimbrias, pelos, cápsulas y pared celular.'],
      ['La membrana citoplasmática es una estructura ergástica.', false, 'Es protoplástica: no se puede regenerar.'],
      ['Swimming y swarming son lo mismo.', false, 'Swimming es individual en líquido; swarming, grupal sobre sólido.'],
      ['El twitching se debe a las fimbrias tipo IV.', true, 'Se extienden, se enganchan y se retraen.'],
      ['El anillo L del flagelo está en la membrana plasmática.', false, 'Está en la membrana externa (LPS). En la membrana plasmática está el anillo MS.'],
      ['El giro antihorario de los flagelos de E. coli produce una carrera recta.', true, 'El horario deshace el haz y provoca una voltereta.'],
      ['Los cilios eucariotas giran como una hélice.', false, 'Baten adelante y atrás; el que gira como una hélice es el flagelo bacteriano.'],
      ['Las fimbrias son largas y escasas y transfieren ADN.', false, 'Eso son los pelos. Las fimbrias son cortas, numerosas y sirven para adherirse.'],
      ['Agrobacterium tumefaciens transfiere ADN a células vegetales con el pelo T.', true, 'Es un T4SS no conjugativo (efector).'],
      ['La capa S es un material laxo y desestructurado.', false, 'Es muy ordenada y cristalina. El glicocálix sí es laxo y no estructurado.'],
      ['La cápsula de Bacillus anthracis es polipeptídica.', true, 'De ácido poli-D-glutámico.'],
      ['En la tinción de Gram, las Gram positivas se ven moradas.', true, 'Retienen el complejo cristal violeta-yodo.'],
      ['El alcohol es el colorante de contraste de la tinción de Gram.', false, 'El alcohol es el decolorante; el de contraste es la safranina.'],
      ['El peptidoglicano ocupa el 90 % de la pared en las Gram negativas.', false, 'Es el 10 %; el 90 % corresponde a las Gram positivas.'],
      ['Los ácidos teicoicos dan carga negativa a la pared Gram positiva.', true, 'También regulan el Mg²⁺ y las autolisinas.'],
      ['El lípido A del LPS es la parte con actividad endotóxica.', true, 'Desencadena reacciones inflamatorias y tóxicas.'],
      ['Las micobacterias se tiñen bien con la tinción de Gram.', false, 'Se tiñen mal: se usa Ziehl-Neelsen, por los ácidos micólicos.'],
      ['Todas las arqueas tienen pared celular.', false, 'Thermoplasma y Ferroplasma no tienen.'],
      ['Un esferoplasto conserva la membrana externa.', true, 'Procede de una Gram −; el protoplasto, de una Gram +.'],
      ['Los β-lactámicos inhiben el entrecruzamiento del peptidoglicano.', true, 'Actúan sobre bacterias en crecimiento y provocan lisis osmótica.'],
      ['Las membranas bacterianas suelen tener colesterol.', false, 'No tienen esteroles, salvo los micoplasmas, que lo toman del hospedador.'],
      ['Los hopanoides aumentan la fluidez de la membrana.', false, 'La estabilizan y reducen su fluidez.'],
      ['Los lípidos de arqueas tienen enlaces éter.', true, 'Con cadenas isoprenoides; las bacterias tienen enlaces éster.'],
      ['La difusión facilitada gasta ATP.', false, 'Es pasiva: no gasta energía, aunque usa transportadores.'],
      ['En el sistema PTS el azúcar entra fosforilado gracias al PEP.', true, 'Es la translocación de grupo.'],
      ['El transporte en masa (endocitosis) es típico de las bacterias.', false, 'Es propio de eucariotas como protozoos y hongos.'],
      ['Las bacterias tienen mitocondrias pequeñas.', false, 'No tienen orgánulos membranosos: la cadena respiratoria está en la membrana plasmática.'],
      ['El ARNr 16S está en la subunidad 30S.', true, 'La 50S tiene los ARNr 23S y 5S.'],
      ['La cianoficina es una reserva de fósforo.', false, 'Es una reserva de nitrógeno (arginina + aspártico). El fósforo se guarda como polifosfato.'],
      ['Los magnetosomas tienen membrana.', true, 'Derivada de la membrana citoplasmática; contienen magnetita.'],
    ],
  };
  const mkVF = (list, t) => {
    const next = bag(list);
    return { t: t || 'Verdadero o falso', d: 'Al responder verás por qué.', make() {
      const [q, v, why] = next();
      return { q: q, kind: 'mc', vf: true, o: ['Verdadero', 'Falso'], a: v ? 0 : 1, s: [(v ? 'Verdadero. ' : 'Falso. ') + why] };
    } };
  };
  G.vf1 = mkVF(VF[1], 'Verdadero o falso (Tema 1)');
  G.vf2 = mkVF(VF[2], 'Verdadero o falso (Tema 2)');
  G.vf3 = mkVF(VF[3], 'Verdadero o falso (Tema 3)');
  G.vf = mkVF([].concat(VF[1], VF[2], VF[3]), 'Verdadero o falso (Temas 1–3)');

  /* ---------- ¿Qué dominio? ---------- */
  const DOM = ['Bacteria', 'Archaea', 'Eukarya', 'Bacteria y Archaea', 'Archaea y Eukarya'];
  G.dominio = mkPick('¿Qué dominio?', 'Una característica: ¿de quién es?', DOM, [
    ['Lípidos de membrana con enlace éter e isoprenoides.', 'Archaea', 'Es el rasgo más exclusivo de las arqueas.'],
    ['Pared con peptidoglicano (ácido murámico).', 'Bacteria', 'Las arqueas no lo tienen; algunas tienen pseudomureína.'],
    ['Formilmetionina como ARNt iniciador.', 'Bacteria', 'Arqueas y eucariotas usan metionina.'],
    ['Tres ARN polimerasas.', 'Eukarya', 'Bacterias y arqueas tienen una.'],
    ['Inhibidos por cloranfenicol, kanamicina y estreptomicina.', 'Bacteria', 'Son antibióticos que actúan sobre el ribosoma bacteriano.'],
    ['Sensibles a la toxina diftérica.', 'Archaea y Eukarya', 'La toxina ribosila el EF2, que solo tienen arqueas y eucariotas.'],
    ['Pseudouridina en el brazo común del ARNt.', 'Archaea', 'Bacterias y eucariotas llevan ribotimidina.'],
    ['Ribosomas 70S y ausencia de membrana nuclear.', 'Bacteria y Archaea', 'Son los dos dominios procariotas.'],
    ['Histonas, pero ninguna membrana nuclear.', 'Archaea', 'Tiene ADN girasas e histonas; los eucariotas sí tienen núcleo.'],
    ['Nunca tienen ciclo de Calvin.', 'Archaea', 'Las autótrofas fijan CO₂ por otras rutas.'],
    ['Esteroles en la membrana y ribosomas 80S.', 'Eukarya', 'Las bacterias no tienen esteroles, salvo los micoplasmas que los toman del hospedador.'],
    ['Metionina como ARNt iniciador.', 'Archaea y Eukarya', 'Las bacterias usan formilmetionina.'],
    ['Intrones abundantes en sus genes.', 'Eukarya', 'En arqueas son raros (ARNt, ARNr) y en bacterias no hay.'],
    ['Pared de pseudomureína en algunos metanógenos.', 'Archaea', 'Methanobacteriales.'],
  ]);

  /* ---------- ¿Qué grupo de microorganismo? ---------- */
  const GRP = ['Bacteria', 'Arquea', 'Hongo', 'Hongo mucoso', 'Protozoo', 'Microalga', 'Virus', 'Viroide', 'Prión', 'Satélite'];
  G.grupo = mkPick('¿Qué microorganismo es?', 'Una descripción y cuatro candidatos.', GRP, [
    ['Eucariota con pared de quitina, heterótrofo por absorción.', 'Hongo', 'Mohos, levaduras y setas.'],
    ['Eucariota unicelular sin pared, móvil y heterótrofo por ingestión.', 'Protozoo', 'Flagelados, amebas, ciliados y esporozoos.'],
    ['Eucariota fotosintético con clorofila y fotosíntesis oxigénica.', 'Microalga', 'Verdes, euglenoides, dinoflagelados, diatomeas, pardas y rojas.'],
    ['Eucariota que forma esporas pero se alimenta por fagocitosis y se desplaza sobre superficies.', 'Hongo mucoso', 'Dictyostelium (celular) o Physarum (acelular).'],
    ['Procariota con pared de peptidoglicano.', 'Bacteria', 'El peptidoglicano (mureína) es exclusivo de bacterias.'],
    ['Procariota sin peptidoglicano, a menudo de ambientes extremos.', 'Arquea', 'Pared de capa S, pseudomureína o ninguna.'],
    ['Partícula con un solo tipo de ácido nucleico en una cápside, sin metabolismo propio.', 'Virus', 'Parásito intracelular obligado.'],
    ['ARN circular de 200–400 nt, sin cápside, que no codifica proteínas.', 'Viroide', 'Patógeno de plantas.'],
    ['Proteína mal plegada que transmite su forma a la proteína normal.', 'Prión', 'Encefalopatías espongiformes.'],
    ['ARN de 500–2000 nt encapsidado que necesita un virus auxiliar.', 'Satélite', 'Asociado a virus ARN de plantas.'],
  ]);

  /* ---------- ¿Quién fue? ---------- */
  const SCI = ['Pasteur', 'Koch', 'Hesse', 'Petri', 'Lister', 'Ehrlich', 'Fleming', 'Winogradsky', 'Jenner', 'Ivanovski', 'Beijerinck', 'Spallanzani', 'Prusiner', 'Diener', 'Semmelweis', 'Woese', 'Gram'];
  G.cientifico = mkPick('¿Quién fue?', 'Un hito de la historia de la microbiología.', SCI, [
    ['Matraces de cuello de cisne contra la generación espontánea (1860).', 'Pasteur', 'Los microbios quedaban retenidos en el cuello.'],
    ['Acuñó los términos aerobio y anaerobio.', 'Pasteur', 'Estudiando la fermentación butírica.'],
    ['Siembra por estrías; una colonia es un cultivo puro.', 'Koch', 'También usó patata y gelatina.'],
    ['Postulados para relacionar un microbio con una enfermedad (1882).', 'Koch', 'A partir de su trabajo con el carbunco.'],
    ['Agar-agar como solidificante.', 'Hesse', 'Sustituyó a la gelatina.'],
    ['La placa de cultivo que lleva su nombre.', 'Petri', 'Julius Richard Petri.'],
    ['Asepsia en cirugía con fenol.', 'Lister', 'También aisló bacterias por dilución al límite.'],
    ['Toxicidad selectiva y Salvarsán (1910).', 'Ehrlich', 'Padre de la quimioterapia.'],
    ['Placa contaminada por Penicillium notatum.', 'Fleming', 'Origen de la penicilina.'],
    ['Quimioautotrofia y Clostridium pasteurianum.', 'Winogradsky', 'Padre de la ecología microbiana.'],
    ['Inmunización con pústulas de viruela de la vaca (1796).', 'Jenner', 'Padre de la inmunología.'],
    ['«Virus filtrable» (1892).', 'Ivanovski', 'La infección pasaba filtros que retienen bacterias.'],
    ['Contagium vivum fluidum y el término virus (1898).', 'Beijerinck', 'Consideró que el agente filtrado era vivo.'],
    ['Infusiones hervidas y cerradas sin «infusorios» (1765).', 'Spallanzani', 'Le objetaron que había alterado el aire.'],
    ['Descubrimiento de los priones (1981).', 'Prusiner', 'Agentes infecciosos de naturaleza proteica.'],
    ['Descubrimiento de los viroides (1967).', 'Diener', 'ARN circular sin cápside.'],
    ['Fiebre puerperal transmitida por médicos y matronas (1847).', 'Semmelweis', 'Precursor de la teoría germinal.'],
    ['Usó el ARNr para reconocer el dominio Archaea.', 'Woese', 'Carl Woese.'],
    ['Tinción diferencial de bacterias (1884).', 'Gram', 'Hans Christian Gram.'],
  ]);

  /* ---------- Clasifica el extremófilo (con números al azar) ---------- */
  G.extremo = { t: 'Clasifica el microorganismo', d: 'Con valores generados al azar: temperatura, pH, sal, presión o actividad de agua.', make() {
    const k = U.int(0, 4);
    if (k === 0) {
      const T = U.pick([-5, 4, 8, 15, 25, 37, 42, 50, 60, 70, 75, 85, 95, 105, 113]);
      const c = T < 0 ? 'Criófilo' : T <= 10 ? 'Psicrófilo' : T <= 45 ? 'Mesófilo' : T <= 80 ? 'Termófilo' : 'Hipertermófilo';
      const m = mc(c, ['Criófilo', 'Psicrófilo', 'Mesófilo', 'Termófilo', 'Hipertermófilo']);
      return { q: 'Un microorganismo crece de forma óptima a ' + T + ' °C. Es…', kind: 'mc', o: m.o, a: m.a, s: [c + '. Intervalos: criófilos < 0 °C; psicrófilos 0–10; mesófilos 10–45; termófilos 45–80; hipertermófilos 80–120 °C.'] };
    }
    if (k === 1) {
      const p = U.pick([1, 2, 3, 4, 6, 7, 7.5, 9, 10, 11]);
      const c = p <= 5 ? 'Acidófilo' : p <= 8 ? 'Neutrófilo' : 'Basófilo';
      const m = mc(c, ['Acidófilo', 'Neutrófilo', 'Basófilo', 'Halófilo']);
      return { q: 'Su pH óptimo de crecimiento es ' + String(p).replace('.', ',') + '. Es…', kind: 'mc', o: m.o, a: m.a, s: [c + '. Acidófilos 0,5–5; neutrófilos 5,5–8; basófilos 8,5–11,5.'] };
    }
    if (k === 2) {
      const n = U.pick([0.5, 2, 3.5, 5, 8, 10, 12, 18, 20, 25, 28]);
      const c = n < 1 ? 'No halófilo' : n <= 6 ? 'Halófilo discreto' : n <= 15 ? 'Halófilo moderado' : 'Halófilo extremo';
      const m = mc(c, ['No halófilo', 'Halófilo discreto', 'Halófilo moderado', 'Halófilo extremo']);
      return { q: 'Necesita un ' + String(n).replace('.', ',') + ' % de NaCl para crecer de forma óptima. Es…', kind: 'mc', o: m.o, a: m.a, s: [c + '. Discreto 1–6 %; moderado 6–15 %; extremo 15–30 %. (Agua de mar ≈ 3,5 %; Mar Muerto ≈ 28 %.)'] };
    }
    if (k === 3) {
      const cases = [
        ['Su presión óptima es la atmosférica, pero tolera hasta unas 400 atm.', 'Barotolerante', 'Tolera la presión, pero no crece mejor con ella.'],
        ['Crece mejor a unas 450 atm, aunque también crece a presión atmosférica.', 'Barófilo moderado', 'Crece mejor bajo presión (óptima > 400 atm).'],
        ['Su óptima está en unas 700 atm y no crece a presión atmosférica.', 'Barófilo extremo', 'Requisito absoluto de presión (> 600–700 atm).'],
      ];
      const [q, c, why] = U.pick(cases);
      const m = mc(c, ['Barotolerante', 'Barófilo moderado', 'Barófilo extremo', 'Mesófilo']);
      return { q: q + ' Es…', kind: 'mc', o: m.o, a: m.a, s: [c + '. ' + why] };
    }
    const aw = U.pick([0.99, 0.95, 0.9, 0.88, 0.8, 0.7, 0.5]);
    const c = aw >= 0.98 ? 'Casi todos los patógenos' : aw >= 0.93 ? 'Muchos patógenos' : aw >= 0.85 ? 'Solo Staphylococcus aureus (y hongos)' : aw >= 0.6 ? 'Solo osmófilos o halófilos' : 'Ningún microorganismo crece';
    const m = mc(c, ['Casi todos los patógenos', 'Muchos patógenos', 'Solo Staphylococcus aureus (y hongos)', 'Solo osmófilos o halófilos', 'Ningún microorganismo crece']);
    return { q: 'Un alimento tiene una actividad de agua de ' + String(aw).replace('.', ',') + '. ¿Qué bacterias o microorganismos pueden crecer?', kind: 'mc', o: m.o, a: m.a, s: [c + '. ≈ 0,98: casi todos; 0,93–0,98: muchos patógenos; 0,85–0,93: solo S. aureus entre las bacterias; 0,60–0,85: osmófilos o halófilos; < 0,60: nada crece.'] };
  } };

  /* ---------- Oxígeno ---------- */
  const OX = ['Aerobio obligado', 'Anaerobio facultativo', 'Microaerófilo', 'Anaerobio aerotolerante', 'Anaerobio obligado'];
  G.oxigeno = mkPick('¿Qué relación tiene con el oxígeno?', 'Piensa en dónde crecería en un tubo de tioglicolato.', OX, [
    ['En el tubo crece solo en la parte de arriba.', 'Aerobio obligado', 'Necesita O₂ para la respiración aerobia.'],
    ['En el tubo crece solo en el fondo.', 'Anaerobio obligado', 'El O₂ le resulta letal.'],
    ['Crece en todo el tubo, pero más en la parte de arriba.', 'Anaerobio facultativo', 'Con O₂ respira y obtiene más energía; sin él fermenta o respira de forma anaerobia.'],
    ['Crece en una banda justo por debajo de la superficie.', 'Microaerófilo', 'Necesita O₂, pero a niveles bajos.'],
    ['Crece por igual en todo el tubo.', 'Anaerobio aerotolerante', 'No usa el O₂ (fermenta), pero lo tolera.'],
    ['Puede respirar con O₂, respirar de forma anaerobia o fermentar.', 'Anaerobio facultativo', 'Es el más versátil.'],
    ['Solo fermenta, pero el O₂ no le hace daño.', 'Anaerobio aerotolerante', 'Por eso crece igual en todo el tubo.'],
    ['Solo obtiene energía por respiración aerobia y muere sin O₂.', 'Aerobio obligado', 'Crece solo arriba.'],
    ['Respira O₂, pero el O₂ atmosférico (21 %) le resulta excesivo.', 'Microaerófilo', 'Como Campylobacter y Helicobacter (Epsilonproteobacteria).'],
  ]);

  /* ---------- ¿Gram + o Gram −? ---------- */
  const GR = ['Gram positiva', 'Gram negativa', 'Las dos', 'Ninguna: es de arqueas'];
  G.gram = mkPick('¿Gram positiva o Gram negativa?', 'Un rasgo de la envoltura.', GR, [
    ['Tiene ácidos teicoicos y lipoteicoicos.', 'Gram positiva', 'Dan carga negativa a la pared.'],
    ['Tiene lipopolisacárido (LPS) con lípido A.', 'Gram negativa', 'Forma parte de la membrana externa.'],
    ['El peptidoglicano es el 90 % de su pared.', 'Gram positiva', 'En la Gram − es solo el 10 %.'],
    ['Tiene membrana externa con porinas.', 'Gram negativa', 'Las porinas dejan pasar moléculas hidrófilas pequeñas.'],
    ['Tras la tinción de Gram se ve morada.', 'Gram positiva', 'Retiene el complejo cristal violeta-yodo.'],
    ['Tras la tinción de Gram se ve rosa.', 'Gram negativa', 'El alcohol la decolora y toma la safranina.'],
    ['Tiene un periplasma con proteínas de unión libres que ocupa el 20–40 % del volumen.', 'Gram negativa', 'En la Gram + la proteína de unión del ABC está anclada a la membrana.'],
    ['Al quitarle la pared se obtiene un protoplasto.', 'Gram positiva', 'De una Gram − se obtiene un esferoplasto.'],
    ['Su flagelo tiene anillos L y P.', 'Gram negativa', 'El L está en la membrana externa y el P en el peptidoglicano.'],
    ['Tiene membrana plasmática con fosfolípidos de enlace éster.', 'Las dos', 'Todas las bacterias tienen enlaces éster.'],
    ['Su pared tiene peptidoglicano con NAG y NAM.', 'Las dos', 'Cambia la cantidad, no la composición.'],
    ['Tiene pseudomureína o una capa S como única pared.', 'Ninguna: es de arqueas', 'Las arqueas no tienen peptidoglicano.'],
    ['Lipoproteína de Braun en la membrana externa.', 'Gram negativa', 'La une al peptidoglicano.'],
    ['Fimbrias Spa ensambladas por sortasas.', 'Gram positiva', 'Corynebacterium, Streptococcus.'],
  ]);

  /* ---------- ¿Qué estructura es? ---------- */
  const EST = ['Flagelo', 'Fimbria', 'Pelo', 'Cápsula', 'Capa mucosa', 'Capa S', 'Prosteca', 'Carboxisoma', 'Vacuola de gas', 'Magnetosoma', 'Clorosoma', 'Ficobilisoma', 'Gránulo de PHB', 'Cianoficina', 'Polifosfato', 'Glóbulo de azufre'];
  G.estructura = mkPick('¿Qué estructura es?', 'Superficie, apéndices e inclusiones.', EST, [
    ['Filamento de flagelina con gancho y cuerpo basal que gira como una hélice.', 'Flagelo', 'Movido por la fuerza protón-motriz.'],
    ['Apéndice corto y numeroso que sirve para adherirse.', 'Fimbria', 'Tipo I, P, curli, tipo IV…'],
    ['Apéndice largo y escaso que permite la conjugación.', 'Pelo', 'Pelos F y P (T4SS).'],
    ['Cubierta de polisacáridos bien organizada y firmemente unida.', 'Cápsula', 'Resiste la fagocitosis y el complemento.'],
    ['Cubierta laxa, sin límites definidos, que se desprende con facilidad.', 'Capa mucosa', 'Difícil de teñir; favorece biopelículas.'],
    ['Malla cristalina de proteínas o glucoproteínas.', 'Capa S', 'Muy frecuente en arqueas.'],
    ['Prolongación semirrígida de la envoltura para captar nutrientes en medios oligotróficos.', 'Prosteca', 'Aumenta la superficie celular.'],
    ['Cuerpo granular lleno de RuBisCO que concentra CO₂.', 'Carboxisoma', 'En bacterias autótrofas.'],
    ['Envuelta proteica (GvpA, GvpC) permeable a los gases que permite flotar.', 'Vacuola de gas', 'Fotótrofas acuáticas y arqueas.'],
    ['Cristales de magnetita rodeados de membrana.', 'Magnetosoma', 'Orientación en el campo magnético.'],
    ['Antena fotosintética bajo la membrana, sin anclarse a ella, en bacterias verdes.', 'Clorosoma', 'Contiene pigmentos.'],
    ['Complejo de ficobiliproteínas asociado a los tilacoides de las cianobacterias.', 'Ficobilisoma', 'Capta luz.'],
    ['Gránulo de reserva de carbono que se tiñe con negro Sudán.', 'Gránulo de PHB', 'Poli-β-hidroxibutirato.'],
    ['Reserva de nitrógeno de arginina y aspártico.', 'Cianoficina', 'En los acinetos de las cianobacterias.'],
    ['Gránulo metacromático de reserva de fósforo.', 'Polifosfato', 'Con un núcleo de lípidos y proteínas.'],
    ['Acumulación de S⁰ en bacterias que oxidan SH₂.', 'Glóbulo de azufre', 'Típica de las púrpuras del azufre.'],
  ]);

  /* ---------- Transporte ---------- */
  const TR = ['Difusión simple', 'Difusión facilitada', 'Transporte activo primario (ABC)', 'Transporte activo secundario', 'Translocación de grupo (PTS)'];
  G.transporte = mkPick('¿Qué tipo de transporte?', 'Mira si gasta energía y de dónde la saca.', TR, [
    ['El O₂ atraviesa la bicapa a favor de gradiente.', 'Difusión simple', 'Gases pequeños y moléculas no polares.'],
    ['El agua pasa por acuaporinas a favor de gradiente.', 'Difusión facilitada', 'Usa un canal, pero no gasta energía.'],
    ['Un transportador saturable mueve glicerol a favor de gradiente sin gastar energía.', 'Difusión facilitada', 'Especificidad y cinética de Michaelis-Menten.'],
    ['Una proteína captadora periplásmica entrega maltosa a una proteína transmembrana que hidroliza ATP.', 'Transporte activo primario (ABC)', 'Proteína captadora + transmembrana + dominio de unión a ATP.'],
    ['La lactosa entra en E. coli junto con un H⁺ por la permeasa LacY.', 'Transporte activo secundario', 'Simporte con el gradiente de protones.'],
    ['Un sustrato entra junto con Na⁺ y luego el Na⁺ se expulsa por un antiportador.', 'Transporte activo secundario', 'Aprovecha el gradiente de Na⁺.'],
    ['La glucosa entra y sale del transportador ya fosforilada; el fosfato lo da el PEP.', 'Translocación de grupo (PTS)', 'La sustancia se modifica al entrar.'],
    ['El complejo Fe³⁺–enterobactina pasa del periplasma al citoplasma gastando ATP.', 'Transporte activo primario (ABC)', 'La última etapa de la captación de hierro usa un ABC.'],
  ]);

  /* ---------- Datos numéricos ---------- */
  const mkDatos = (list, t) => {
    const next = bag(list);
    return { t: t, d: 'Los números que más se olvidan.', make() {
      const [q, c, w, why] = next();
      const m = mc(c, w);
      return { q: q, kind: 'mc', o: m.o, a: m.a, s: [why || ('Respuesta: ' + c + '.')] };
    } };
  };
  G.datos = mkDatos([
    ['Tasa de cambio del ARNr 16S', '1–2 % cada 50 millones de años', ['1–2 % cada millón de años', '50 % cada 1–2 millones de años', 'No cambia'], 'Por eso sirve como cronómetro.'],
    ['Similitud de ARNr 16S en una especie polifásica', '> 97 %', ['> 70 %', '> 50 %', '100 %'], 'Más homología ADN-ADN y consistencia fenotípica.'],
    ['Hibridación ADN-ADN de una genomoespecie', '≥ 70 %', ['≥ 97 %', '≥ 50 %', '≥ 5 %'], 'Con ΔTm ≤ 5 °C.'],
    ['Tamaño de los viroides', '200–400 nt', ['500–2000 nt', '20–40 nt', '2000–4000 nt'], 'Los satélites tienen 500–2000 nt.'],
    ['Tamaño de los satélites', '500–2000 nt', ['200–400 nt', '50–100 nt', 'Más de 10 000 nt'], 'Necesitan un virus auxiliar.'],
    ['Aminoácidos de la PrPˢᶜ', '254', ['141', '25', '2540'], 'El fragmento resistente a proteasa tiene 141 aa.'],
    ['Diámetro de una levadura', '≈ 8 µm', ['≈ 1 µm', '≈ 80 µm', '≈ 0,8 µm'], 'Un bacilo típico mide ≈ 1 × 1–5 µm.'],
    ['Número de microorganismos en la Tierra', '≈ 10³⁰', ['≈ 10¹⁰', '≈ 10⁶', '≈ 10⁶⁰'], 'Y solo un 0,1 % identificados.'],
    ['Antigüedad de los microorganismos', '> 3000 millones de años', ['≈ 300 millones de años', '≈ 30 millones de años', '≈ 3000 años'], ''],
    ['Velocidad de natación con flagelos', '20–90 µm/s', ['2–9 µm/s', '200–900 µm/s', '0,2–0,9 µm/s'], 'El twitching va a 4–5 µm/s.'],
    ['Tamaño de Epulopiscium fishelsoni', '200–500 µm', ['1–5 µm', '20–50 µm', '2–5 mm'], 'Más grande que un paramecio (60–80 µm).'],
    ['Grosor del filamento flagelar', '≈ 14 nm', ['≈ 14 µm', '≈ 1,4 nm', '≈ 140 nm'], 'Hecho de flagelina.'],
    ['Peptidoglicano en la pared Gram +', '≈ 90 %', ['≈ 10 %', '≈ 50 %', '≈ 20–40 %'], 'En la Gram −, ≈ 10 %.'],
    ['Volumen celular ocupado por el periplasma', '20–40 %', ['≈ 90 %', '≈ 1 %', '≈ 60–80 %'], 'En Gram negativas.'],
    ['Año de la tinción de Gram', '1884', ['1676', '1928', '1765'], 'Hans Christian Gram.'],
    ['Dosis instantánea que resiste D. radiodurans', 'Hasta 2200 Gy', ['Hasta 22 Gy', 'Hasta 10 Gy', 'Hasta 220 000 Gy'], '10 Gy son letales para una persona.'],
    ['Salinidad del Mar Muerto', '≈ 28 %', ['≈ 3,5 %', '≈ 8 %', '≈ 60 %'], 'Ambiente de halófilos extremos.'],
    ['Proteínas distintas en una membrana bacteriana', 'Más de 200', ['Unas 5', 'Unas 20', 'Más de 20 000'], 'Transporte, energía, señales, enzimas.'],
    ['Temperatura óptima de Aquificae', '65–85 °C', ['20–37 °C', '0–10 °C', '100–120 °C'], 'Termófilos quimiolitótrofos que usan H₂.'],
  ], 'Datos numéricos');

  /* ===================================================================== */
  /*  GENERADORES · TEMAS 5 A 11                                            */
  /* ===================================================================== */
  const sup = v => String(v).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  const sci = (x, d) => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); const m = x / Math.pow(10, e); const sup = String(e).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '-' ? '⁻' : c)).join(''); return (e >= -2 && e <= 3) ? String(+x.toPrecision(3)).replace('.', ',') : m.toFixed(d == null ? 1 : d).replace('.', ',') + ' × 10' + sup; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const dec = (x, n) => x.toFixed(n == null ? 2 : n).replace('.', ',');

  /* ---------- Tema 5: tipo metabólico ---------- */
  const METAB = ['Fotolitoautótrofo', 'Fotoorganoheterótrofo', 'Quimiolitoautótrofo', 'Quimiolitoheterótrofo', 'Quimioorganoheterótrofo', 'Fotolitoheterótrofo', 'Quimioorganoautótrofo'];
  G.tipoMetab = mkPick('¿Qué tipo metabólico es?', 'Energía + electrones + carbono.', METAB, [
    ['Cianobacteria: luz, H₂O como donador de electrones y CO₂.', 'Fotolitoautótrofo', 'Luz (foto), inorgánico (lito), CO₂ (auto).'],
    ['Bacteria verde del azufre: luz, H₂S y CO₂.', 'Fotolitoautótrofo', 'Luz, H₂S inorgánico y CO₂.'],
    ['Rhodopseudomonas palustris: luz y compuestos orgánicos como donador y fuente de carbono.', 'Fotoorganoheterótrofo', 'Luz, orgánico como donador y carbono orgánico.'],
    ['Nitrosomonas: oxida NH₃ para obtener energía y fija CO₂.', 'Quimiolitoautótrofo', 'Reacción química, NH₃ inorgánico, CO₂.'],
    ['Acidithiobacillus ferrooxidans: oxida Fe²⁺ y fija CO₂.', 'Quimiolitoautótrofo', 'Fe²⁺ es inorgánico y el carbono viene del CO₂.'],
    ['Paracoccus pantotrophus: obtiene energía oxidando H₂ y toma el carbono de compuestos orgánicos.', 'Quimiolitoheterótrofo', 'Donador inorgánico (H₂) y carbono orgánico.'],
    ['Escherichia coli creciendo con glucosa.', 'Quimioorganoheterótrofo', 'La glucosa le da energía, electrones y carbono.'],
    ['Lactobacillus fermentando lactosa.', 'Quimioorganoheterótrofo', 'Todo sale de un compuesto orgánico.'],
    ['Bacteria púrpura del azufre (Chromatiaceae) que usa luz y H₂S, con carbono orgánico.', 'Fotolitoheterótrofo', 'Luz, H₂S inorgánico y carbono orgánico.'],
    ['Arqueas ANME: oxidan metano y fijan CO₂.', 'Quimioorganoautótrofo', 'Donador orgánico (CH₄) y carbono del CO₂: muy poco frecuente.'],
  ]);

  /* ---------- Tema 5: ciclos ---------- */
  const PROC = ['Fijación de N₂', 'Nitrificación', 'Desnitrificación', 'Anammox', 'DNRA', 'Amonificación', 'Metanogénesis', 'Metanotrofía', 'Reducción de sulfato', 'Oxidación de azufre', 'Oxidación de hierro', 'Reducción de hierro', 'Homoacetogénesis'];
  G.cicloGen = mkPick('Ciclos biogeoquímicos', 'Transformación o microorganismo → proceso.', PROC, [
    ['N₂ → NH₄⁺ (Rhizobium, Azotobacter)', 'Fijación de N₂', 'Solo la hacen procariotas.'],
    ['NH₄⁺ → NO₂⁻ → NO₃⁻ con O₂', 'Nitrificación', 'Nitrosomonas y luego Nitrobacter; solo en aerobiosis.'],
    ['NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ sin O₂', 'Desnitrificación', 'Pseudomonas, Paracoccus; devuelve N a la atmósfera.'],
    ['NH₄⁺ + NO₂⁻ → N₂ sin O₂ (Brocadiae)', 'Anammox', 'Solo bacterias; útil en depuradoras.'],
    ['NO₃⁻ → NO₂⁻ → NH₄⁺ sin O₂', 'DNRA', 'Conserva el nitrógeno en el ecosistema.'],
    ['N orgánico de estiércol y orina → NH₄⁺', 'Amonificación', 'La hacen diversos descomponedores.'],
    ['CO₂ + H₂ o acetato → CH₄ (arqueas)', 'Metanogénesis', 'En anaerobiosis: arrozales, humedales, rumen.'],
    ['CH₄ → CO₂ en la interfaz agua-sedimento', 'Metanotrofía', 'Las metanótrofas aerobias filtran el metano.'],
    ['SO₄²⁻ → H₂S (Desulfovibrio)', 'Reducción de sulfato', 'Anaerobias estrictas; corrosión y sulfuros metálicos.'],
    ['H₂S → S⁰ → SO₄²⁻ (Thiobacillus)', 'Oxidación de azufre', 'Acidifica el medio.'],
    ['Fe²⁺ → Fe³⁺ (Gallionella, Leptospirillum)', 'Oxidación de hierro', 'El Fe³⁺ precipita: lodos y corrosión.'],
    ['Fe³⁺ → Fe²⁺ como aceptor (Geobacter, Shewanella)', 'Reducción de hierro', 'El Fe²⁺ es más soluble.'],
    ['CO₂ + H₂ → acetato', 'Homoacetogénesis', 'Bacterias homoacetógenas en anaerobiosis.'],
  ]);

  /* ---------- Tema 6: crecimiento con números al azar ---------- */
  G.creci = { t: 'Cálculos de crecimiento', d: 'N = N₀·2ⁿ, n = t/g y log N = log N₀ + 0,301·n, con números al azar.', make() {
    const g = pick([15, 20, 25, 30, 40, 45, 60]), N0 = pick([1, 2, 5, 10, 20, 50, 100, 1000]);
    if (Math.random() < 0.5) {
      const n = U.int(3, 12), t = n * g, N = N0 * Math.pow(2, n);
      const wrong = [N0 * 2 * n, N0 * Math.pow(2, n - 1), N0 * Math.pow(2, n + 1), N0 * n * n].map(x => sci(x, 2));
      const k = mc(sci(N, 2), wrong);
      return { q: 'Partes de ' + N0 + ' bacteria' + (N0 > 1 ? 's' : '') + ' con un tiempo de generación de ' + g + ' min. ¿Cuántas habrá a los ' + t + ' min (fase exponencial)?', kind: 'mc', o: k.o, a: k.a,
        s: ['n = t / g = ' + t + ' / ' + g + ' = ' + n + ' generaciones.', 'N = N₀ · 2ⁿ = ' + N0 + ' · 2' + sup(n) + ' = ' + sci(N, 2) + '.'] };
    }
    const n = U.int(2, 10), t = n * g, m0 = pick([1, 2, 5]), e0 = U.int(3, 7), N0b = m0 * Math.pow(10, e0), Nb = N0b * Math.pow(2, n), logN0 = Math.log10(N0b), logN = Math.log10(Nb);
    const k = mc(g + ' min', [g / 2 + ' min', g * 2 + ' min', t / (n + 1) === Math.round(t / (n + 1)) ? t / (n + 1) + ' min' : (g + 5) + ' min', (g + 10) + ' min']);
    return { q: 'Un cultivo pasa de ' + sci(N0b, 1) + ' a ' + sci(Nb, 2) + ' células/ml en ' + t + ' min de fase exponencial. ¿Cuál es el tiempo de generación?', kind: 'mc', o: k.o, a: k.a,
      s: ['log N₀ = ' + dec(logN0, 3) + ' · log N = ' + dec(logN, 3) + '.', 'n = (log N − log N₀) / 0,301 = (' + dec(logN, 3) + ' − ' + dec(logN0, 3) + ') / 0,301 = ' + n + '.', 'g = t / n = ' + t + ' / ' + n + ' = ' + g + ' min.'] };
  } };
  G.ufcGen = { t: 'Recuento en placa', d: 'ufc/ml = n / (D × V), con colonias al azar.', make() {
    const n = U.int(30, 300), e = U.int(3, 8), V = pick([0.1, 1]);
    const val = n / (Math.pow(10, -e) * V);
    const k = mc(sci(val, 2) + ' ufc/ml', [sci(val * 10, 2) + ' ufc/ml', sci(val / 10, 2) + ' ufc/ml', sci(n * Math.pow(10, -e), 2) + ' ufc/ml', sci(val * 100, 2) + ' ufc/ml']);
    return { q: 'Cuentas ' + n + ' colonias en la placa de la dilución 10' + sup(-e) + ' sembrando ' + dec(V, V < 1 ? 1 : 0) + ' ml. ¿Cuántas ufc/ml tenía la muestra?', kind: 'mc', o: k.o, a: k.a,
      s: ['ufc/ml = n / (D × V) = ' + n + ' / (10' + sup(-e) + ' × ' + dec(V, V < 1 ? 1 : 0) + ') = ' + sci(val, 2) + ' ufc/ml.', 'Vale porque la placa tiene entre 30 y 300 colonias.'] };
  } };
  G.valorD = { t: 'Valor D', d: 'Reducciones decimales y tiempo de tratamiento, con números al azar.', make() {
    const D = pick([0.2, 0.5, 1, 1.5, 2, 3]), a = U.int(3, 8), b = pick([-6, -3, 0, 1]);
    const red = a - b, t = red * D;
    const f = x => dec(x, x % 1 ? 1 : 0) + ' min';
    const k = mc(f(t), [f(D * a), f(t + D), f(t * 10), f(red / D)]);
    return { q: 'Hay 10' + sup(a) + ' esporas con D = ' + dec(D, D % 1 ? 1 : 0) + ' min a esa temperatura. ¿Cuánto tiempo hace falta para llegar a 10' + sup(b) + '?', kind: 'mc', o: k.o, a: k.a,
      s: ['Reducciones decimales = ' + a + ' − (' + String(b).replace('-', '−') + ') = ' + red + '.', 'Tiempo = ' + red + ' × D = ' + red + ' × ' + dec(D, D % 1 ? 1 : 0) + ' = ' + f(t) + '.'] };
  } };
  G.metodoGen = mkPick('¿Qué método de control?', 'Elige según el material y el objetivo.', ['Autoclave 121 °C', 'Autoclave 115 °C', 'Filtración 0,22 µm', 'Radiación gamma', 'Calor seco (horno)', 'Flameado', 'UV + etanol 70 %', 'UHT', 'Óxido de etileno'], [
    ['Medio de cultivo sin azúcares', 'Autoclave 121 °C', '121 °C 15–20 min: esteriliza, incluidas esporas.'],
    ['Medio de cultivo con glucosa', 'Autoclave 115 °C', '30 min a 115 °C para no caramelizar la glucosa.'],
    ['Solución de antibiótico que se degrada con el calor', 'Filtración 0,22 µm', 'Retiene las bacterias sin calentar.'],
    ['Placas de Petri de plástico ya envasadas', 'Radiación gamma', 'Muy penetrante; el plástico se fundiría en el autoclave.'],
    ['Pipetas de vidrio que deben quedar secas', 'Calor seco (horno)', '160–170 °C 2–3 h; no deja humedad.'],
    ['Asa de siembra', 'Flameado', 'Al rojo vivo, segundos.'],
    ['Interior de una cabina de seguridad biológica', 'UV + etanol 70 %', 'Es una superficie: basta desinfectar.'],
    ['Leche que debe durar meses sin nevera', 'UHT', '135–150 °C 2–5 s: esterilización comercial.'],
    ['Catéteres termolábiles ya envasados', 'Óxido de etileno', 'Gas alquilante muy penetrante a 37–63 °C.'],
    ['Especias para exportar', 'Radiación gamma', 'Producto seco que no se puede calentar ni mojar.'],
  ]);

  /* ---------- Tema 6: antibióticos ---------- */
  const DIANAS = ['Pared (PBP)', 'Pared (D-Ala-D-Ala)', 'Membrana y LPS', 'Ribosoma 30S', 'Ribosoma 50S', 'ADN girasa', 'ARN polimerasa', 'Síntesis de ácido fólico'];
  G.dianaGen = mkPick('¿Dónde actúa?', 'Antibiótico → diana.', DIANAS, [
    ['Penicilina', 'Pared (PBP)', 'β-lactámico: bloquea las transpeptidasas (PBP).'],
    ['Amoxicilina', 'Pared (PBP)', 'β-lactámico semisintético.'],
    ['Ceftriaxona', 'Pared (PBP)', 'Cefalosporina (β-lactámico).'],
    ['Meropenem', 'Pared (PBP)', 'Carbapenémico (β-lactámico de último recurso).'],
    ['Vancomicina', 'Pared (D-Ala-D-Ala)', 'Glucopéptido que se une a los precursores del peptidoglicano.'],
    ['Colistina (polimixina)', 'Membrana y LPS', 'Desorganiza las membranas como un detergente.'],
    ['Estreptomicina', 'Ribosoma 30S', 'Aminoglucósido: errores de lectura (bactericida).'],
    ['Tetraciclina', 'Ribosoma 30S', 'Impide la entrada del aminoacil-ARNt (bacteriostático).'],
    ['Eritromicina', 'Ribosoma 50S', 'Macrólido: bloquea la translocación.'],
    ['Cloranfenicol', 'Ribosoma 50S', 'Inhibe la peptidil transferasa.'],
    ['Linezolid', 'Ribosoma 50S', 'Oxazolidinona: impide el inicio de la traducción.'],
    ['Ciprofloxacino', 'ADN girasa', 'Quinolona: roturas del ADN.'],
    ['Ácido nalidíxico', 'ADN girasa', 'Quinolona.'],
    ['Rifampicina', 'ARN polimerasa', 'Bloquea el inicio de la transcripción.'],
    ['Sulfametoxazol', 'Síntesis de ácido fólico', 'Sulfamida: análogo del PABA.'],
    ['Trimetoprim', 'Síntesis de ácido fólico', 'Inhibe la dihidrofolato reductasa.'],
  ]);
  G.resistGen = mkPick('Resistencia', 'Situación → concepto.', ['Reducción de la permeabilidad', 'Modificación de la diana', 'Inactivación enzimática', 'Bomba de eflujo', 'Resistencia intrínseca', 'Tolerancia / persistencia', 'Conjugación', 'Transformación', 'Transducción', 'Corresistencia', 'Resistencia cruzada'], [
    ['Una β-lactamasa hidroliza el anillo de la amoxicilina.', 'Inactivación enzimática', 'Degrada el antibiótico.'],
    ['MRSA tiene PBP alteradas que no se unen a los β-lactámicos.', 'Modificación de la diana', 'Diana distinta.'],
    ['P. aeruginosa tiene menos porinas y la penicilina no entra.', 'Reducción de la permeabilidad', 'No llega a la diana.'],
    ['Una bomba saca la tetraciclina antes de que actúe.', 'Bomba de eflujo', 'Algunas expulsan muchos compuestos (multirresistencia).'],
    ['La vancomicina no cruza la membrana externa de ninguna Gram negativa.', 'Resistencia intrínseca', 'Propia de la especie por su estructura.'],
    ['Células latentes de una biopelícula sobreviven, pero su descendencia es sensible y su CMI no cambia.', 'Tolerancia / persistencia', 'No es resistencia genética.'],
    ['Un plásmido R pasa de Klebsiella a E. coli por un pilus.', 'Conjugación', 'La vía principal de diseminación.'],
    ['Una bacteria competente capta ADN libre de otra muerta.', 'Transformación', 'Solo en bacterias competentes.'],
    ['Un fago empaqueta por error ADN de su hospedador y lo lleva a otra bacteria.', 'Transducción', 'Limitada por la especificidad del fago.'],
    ['El cobre del pienso selecciona plásmidos que también llevan resistencia a tetraciclinas.', 'Corresistencia', 'Genes distintos que viajan juntos.'],
    ['La misma bomba expulsa un amonio cuaternario y un antibiótico.', 'Resistencia cruzada', 'Un mecanismo para varios compuestos.'],
  ]);

  /* ---------- Tema 7: interacciones ---------- */
  G.interacGen = mkPick('¿Qué interacción es?', 'Mira los signos y si es obligada.', ['Mutualismo', 'Cooperación', 'Sintrofía', 'Comensalismo', 'Competencia', 'Amensalismo', 'Depredación', 'Parasitismo', 'Neutralismo'], [
    ['Liquen: el hongo da agua y soporte y el alga azúcares; ninguno vive solo en la roca.', 'Mutualismo', '++ obligada y específica.'],
    ['Rhizobium fija N₂ en los nódulos y la leguminosa le da carbono.', 'Mutualismo', '++ obligada.'],
    ['Nitrosomonas pasa NH₄⁺ a NO₂⁻ y Nitrobacter lo usa; cada una puede crecer sola.', 'Cooperación', '++ no obligada.'],
    ['En el digestor, una bacteria solo degrada un ácido graso si otra le consume el H₂.', 'Sintrofía', 'Cooperación que se vuelve obligada.'],
    ['Un aerobio consume el O₂ y permite crecer a un anaerobio, sin ganar nada.', 'Comensalismo', '+0.'],
    ['Mycobacterium vaccae oxida ciclohexano y Pseudomonas usa el producto.', 'Comensalismo', '+0 (cometabolismo).'],
    ['Dos bacterias consumen el mismo sustrato limitante.', 'Competencia', '−−.'],
    ['Streptomyces produce un antibiótico que inhibe a sus vecinos.', 'Amensalismo', '−0.'],
    ['Bdellovibrio invade y consume otras bacterias.', 'Depredación', '+−.'],
    ['Un bacteriófago se multiplica dentro de una bacteria.', 'Parasitismo', '+− obligado.'],
    ['Dos poblaciones separadas que no se afectan.', 'Neutralismo', '00, poco frecuente.'],
  ]);

  /* ---------- Tema 8: ambientes ---------- */
  G.ambienteGen = mkPick('¿Qué ambiente o concepto?', 'Rasgo → ambiente.', ['Rizosfera', 'Filosfera', 'Subsuelo profundo', 'Zona fótica', 'Zona mesopelágica', 'Fuente hidrotermal', 'Epilimnio', 'Hipolimnio', 'Zona séptica', 'Plastisfera', 'Bioaerosol'], [
    ['Zona del suelo que rodea las raíces y recibe sus exudados.', 'Rizosfera', 'Efecto rizosfera.'],
    ['Microbios en hojas y tallos.', 'Filosfera', 'Depende de la humedad, la radiación y los nutrientes.'],
    ['Más de 300 m bajo tierra: sulfatorreductores, metanógenos y homoacetógenos.', 'Subsuelo profundo', 'Escasez de nutrientes y energía.'],
    ['0–200 m de mar con mucha producción de cianobacterias y microalgas.', 'Zona fótica', 'Hay luz para la fotosíntesis.'],
    ['200–1000 m de mar: heterótrofos degradan la materia orgánica que cae.', 'Zona mesopelágica', 'La luz va desapareciendo.'],
    ['Fluidos calientes con H₂S y producción primaria por quimiosíntesis.', 'Fuente hidrotermal', 'Oxidadores de azufre.'],
    ['Capa superior de un lago en verano: cálida, iluminada y oxigenada.', 'Epilimnio', 'Encima de la termoclina.'],
    ['Capa profunda de un lago en verano: fría y puede quedarse sin O₂.', 'Hipolimnio', 'Debajo de la termoclina.'],
    ['Tramo de río tras un vertido donde se agota el O₂ y dominan los anaerobios.', 'Zona séptica', 'Entre la degradación y la recuperación.'],
    ['Biopelícula sobre un microplástico.', 'Plastisfera', 'Puede transportar patógenos y genes de resistencia.'],
    ['Partícula en el aire con esporas fúngicas.', 'Bioaerosol', 'Su permanencia depende del tamaño aerodinámico.'],
  ]);

  /* ---------- Tema 9: zoonosis ---------- */
  G.zoonosisGen = mkPick('Zoonosis', 'Animal y vía → enfermedad.', ['Rabia', 'Leptospirosis', 'Fiebre Q', 'Psitacosis', 'Brucelosis', 'Campilobacteriosis', 'Salmonelosis', 'Fiebre del Nilo Occidental', 'Leishmaniosis', 'Triquinosis', 'Anisakiasis', 'Hantavirosis', 'Toxoplasmosis', 'Hidatidosis'], [
    ['Mordedura de un zorro o un murciélago; saliva.', 'Rabia', 'España libre desde 1978.'],
    ['Baño en agua contaminada con orina de roedores.', 'Leptospirosis', 'Bacteriana.'],
    ['Aerosoles de una granja de cabras.', 'Fiebre Q', 'Bacteriana, por inhalación.'],
    ['Heces secas de loros y palomas.', 'Psitacosis', 'Inhalación.'],
    ['Queso de leche de cabra sin pasteurizar.', 'Brucelosis', 'También por contacto directo.'],
    ['Pollo poco hecho.', 'Campilobacteriosis', 'Reservorio: aves de corral.'],
    ['Huevos contaminados.', 'Salmonelosis', 'Salmonella no tifoidea.'],
    ['Picadura de Culex en Doñana; reservorio en aves.', 'Fiebre del Nilo Occidental', 'Flavivirus.'],
    ['Picadura de flebotomo; reservorio en perros.', 'Leishmaniosis', 'Parasitaria.'],
    ['Carne de jabalí sin control veterinario.', 'Triquinosis', 'Parasitaria.'],
    ['Boquerones en vinagre sin congelar.', 'Anisakiasis', 'Pescado crudo.'],
    ['Polvo con orina y heces de roedores en un cobertizo.', 'Hantavirosis', 'Vírica, por inhalación.'],
    ['Heces de gato o carne poco hecha.', 'Toxoplasmosis', 'Parasitaria.'],
    ['Huevos del parásito en heces de perro.', 'Hidatidosis', 'Parasitaria (equinococosis).'],
  ]);

  /* ---------- Temas 10-11: biotecnología ---------- */
  G.biotecGen = mkPick('Biotecnología ambiental', 'Caso → técnica o etapa.', ['Biolixiviación', 'Bioestimulación', 'Bioaumentación', 'Atenuación natural', 'Biorreducción', 'Tratamiento primario', 'Tratamiento secundario', 'Tratamiento terciario', 'Tratamiento cuaternario', 'Compostaje', 'Biofertilizante', 'Control biológico', 'Digestión anaerobia', 'Biocorrosión', 'Bioconsolidación', 'Biosensor'], [
    ['Acidithiobacillus regenera Fe³⁺ para sacar cobre de un mineral.', 'Biolixiviación', 'Biominería.'],
    ['Añadir N y P a una playa con petróleo para activar a sus bacterias.', 'Bioestimulación', 'Se favorece a los autóctonos.'],
    ['Inocular Alcanivorax en un derrame.', 'Bioaumentación', 'Se añaden degradadores.'],
    ['Dejar que el suelo se recupere solo, vigilándolo.', 'Atenuación natural', 'Sin intervención activa.'],
    ['Geobacter pasa U(VI) a U(IV) en un acuífero.', 'Biorreducción', 'Inmoviliza el uranio.'],
    ['Decantación que quita el 50–70 % de los sólidos.', 'Tratamiento primario', 'Físico.'],
    ['Fangos activos con flóculos aireados.', 'Tratamiento secundario', 'Biológico.'],
    ['Eliminar fósforo con bacterias PAO y desinfectar con UV.', 'Tratamiento terciario', 'Nutrientes y desinfección.'],
    ['Ozono y carbón activo contra fármacos y PFAS.', 'Tratamiento cuaternario', 'Directiva (UE) 2024/3019.'],
    ['Pila aerobia de residuos que llega a 65 °C.', 'Compostaje', 'Fase termófila: higieniza.'],
    ['Inóculo de Rhizobium para sembrar garbanzos.', 'Biofertilizante', 'Fijación de N₂.'],
    ['Bacillus thuringiensis contra orugas.', 'Control biológico', 'Proteínas Cry.'],
    ['Digestor de purines que produce CH₄ y digestato.', 'Digestión anaerobia', 'Biogás.'],
    ['Picaduras y FeS negro en una tubería enterrada.', 'Biocorrosión', 'Bacterias sulfatorreductoras.'],
    ['Bacterias que precipitan CaCO₃ en una fachada histórica.', 'Bioconsolidación', 'Refuerzan la piedra.'],
    ['Aliivibrio fischeri que pierde luz ante un tóxico.', 'Biosensor', 'Bioluminiscencia.'],
  ]);

  /* ---------- Verdadero o falso, Temas 5 a 11 ---------- */
  G.vf5 = mkVF([
    ['Un quimiolitoautótrofo obtiene energía de compuestos inorgánicos y carbono del CO₂.', true, 'Como Nitrosomonas.'],
    ['La fermentación obtiene ATP por fosforilación oxidativa.', false, 'Solo por fosforilación a nivel de sustrato; no hay cadena.'],
    ['En la respiración anaerobia el aceptor final no es el O₂.', true, 'NO₃⁻, SO₄²⁻, Fe³⁺, fumarato…'],
    ['La fotosíntesis anoxigénica usa H₂O como donador.', false, 'Usa H₂S, H₂ u otros; la oxigénica usa H₂O.'],
    ['Cuanto mayor es la diferencia de potencial entre donador y aceptor, más energía se libera.', true, 'Por eso la respiración aerobia da tanto ATP.'],
    ['La nitrificación ocurre sin oxígeno.', false, 'Solo en aerobiosis.'],
    ['El anammox lo realizan solo bacterias.', true, 'Grupo Brocadiae.'],
    ['El ciclo del fósforo tiene una fase gaseosa importante.', false, 'No tiene fase gaseosa: es sedimentario.'],
    ['Las arqueas metanógenas producen CH₄ en anaerobiosis.', true, 'En arrozales, humedales, rumen y vertederos.'],
    ['Los eucariotas pueden fijar nitrógeno atmosférico.', false, 'Solo los procariotas.'],
  ], 'Verdadero o falso (Tema 5)');
  G.vf6 = mkVF([
    ['En escala logarítmica la fase exponencial es una recta.', true, 'Cada generación suma 0,301 al log.'],
    ['El frío mata a las bacterias de la leche.', false, 'Alarga la latencia y el tiempo de generación.'],
    ['La turbidimetría distingue células vivas de muertas.', false, 'No; tampoco el recuento directo al microscopio.'],
    ['Solo valen las placas con 30–300 colonias.', true, 'Con menos el error es grande; con más se fusionan.'],
    ['En un quimiostato en estado estacionario, µ = D.', true, 'La velocidad de crecimiento iguala a la de dilución.'],
    ['El valor D es el tiempo que mata el 99 % de la población.', false, 'El 90 % (un orden de magnitud).'],
    ['Hervir a 100 °C esteriliza porque mata las endosporas.', false, 'Las endosporas sobreviven: por eso se usa el autoclave.'],
    ['El etanol al 70 % es más eficaz que al 96 %.', true, 'El agua es necesaria para desnaturalizar las proteínas.'],
    ['La UV atraviesa el vidrio de los frascos.', false, 'Es poco penetrante: solo superficies, aire y agua clara.'],
    ['Los antibióticos no actúan sobre los virus.', true, 'No tienen pared, ribosomas ni metabolismo propio.'],
    ['Las tetraciclinas actúan sobre la subunidad 50S.', false, 'Sobre la 30S; los macrólidos y el cloranfenicol, sobre la 50S.'],
    ['El antibiótico crea las mutaciones de resistencia.', false, 'Las selecciona: aparecen al azar antes (Luria y Delbrück).'],
    ['Concentraciones muy bajas de antibiótico pueden seleccionar resistentes.', true, 'Por encima de la CMS, que puede ser 230 veces menor que la CMI.'],
    ['Hay genes de resistencia en permafrost de 30 000 años.', true, 'La resistencia es antigua y ambiental.'],
  ], 'Verdadero o falso (Tema 6)');
  G.vf7 = mkVF([
    ['Un gremio es el conjunto de poblaciones metabólicamente parecidas que usan los mismos recursos.', true, 'Como los oxidadores de amonio.'],
    ['En muchos ambientes más del 50 % de los microorganismos crecen en placa.', false, 'Menos del 1 %.'],
    ['El ITS es el código de barras de los hongos.', true, 'Resuelve a nivel de especie; base UNITE.'],
    ['La secuenciación del 16S dice si una bacteria está activa.', false, 'El ADN no dice si la célula está viva ni activa.'],
    ['El mutualismo es una interacción obligada.', true, 'Y muy específica.'],
    ['En la cooperación los dos socios no pueden vivir por separado.', false, 'Sí pueden: es no obligada.'],
    ['El cometabolismo es útil en biorremediación.', true, 'Se transforman contaminantes sin obtener energía de ellos.'],
    ['El amensalismo beneficia a ambos.', false, 'Es −/0: uno inhibe al otro.'],
  ], 'Verdadero o falso (Tema 7)');
  G.vf8 = mkVF([
    ['Un gramo de suelo tiene 10⁸–10⁹ células.', true, 'Y solo un 10 % caracterizado.'],
    ['El horizonte C es el de mayor actividad microbiana.', false, 'Es el A (superficial).'],
    ['En las fuentes hidrotermales la producción primaria es por quimiosíntesis.', true, 'Independiente de la luz.'],
    ['El epilimnio es la capa fría del fondo del lago.', false, 'Es la superficial, cálida y oxigenada; la del fondo es el hipolimnio.'],
    ['La DBO₅ se incuba 5 días a 20 °C en oscuridad.', true, 'Mide indirectamente la materia orgánica.'],
    ['El aire es un medio de crecimiento microbiano importante.', false, 'Es sobre todo un medio de dispersión.'],
    ['Ideonella sakaiensis degrada el PET.', true, 'Con PETasa y MHETasa.'],
  ], 'Verdadero o falso (Tema 8)');
  G.vf9 = mkVF([
    ['Las zoonosis se transmiten entre humanos y animales vertebrados.', true, 'De forma natural.'],
    ['El sarampión que vuelve es una enfermedad emergente.', false, 'Es reemergente.'],
    ['En el Nilo Occidental las personas son hospedadores accidentales.', true, 'Y terminales.'],
    ['El vector del Nilo Occidental es Anopheles.', false, 'Es Culex; Anopheles transmite la malaria.'],
    ['España está libre de rabia desde 1978.', true, 'Aunque hay que vigilar los casos importados.'],
    ['La pérdida de biodiversidad reduce el riesgo de zoonosis.', false, 'Lo aumenta: se pierde el efecto dilución.'],
    ['La brucelosis está en la lista A de vigilancia del RD 1940/2004.', true, 'Se vigila siempre.'],
  ], 'Verdadero o falso (Tema 9)');
  G.vf10 = mkVF([
    ['La biorremediación y la biodegradación son exactamente lo mismo.', false, 'Biodegradación es un proceso; biorremediación, una estrategia.'],
    ['La bioaumentación consiste en añadir microorganismos degradadores.', true, 'La bioestimulación, en ayudar a los autóctonos.'],
    ['Inmovilizar uranio con Geobacter elimina su radiactividad.', false, 'Solo reduce su movilidad; puede reoxidarse.'],
    ['El tratamiento secundario de una EDAR es biológico.', true, 'Fangos activos o biopelículas.'],
    ['El compostaje es un proceso anaerobio.', false, 'Es predominantemente aerobio.'],
    ['La metanogénesis es la última etapa de la digestión anaerobia.', true, 'La hacen arqueas.'],
    ['Las bacterias sulfatorreductoras participan en la biocorrosión.', true, 'Producen sulfuros: FeS y picaduras.'],
    ['Todos los bioplásticos son biodegradables.', false, 'No todos.'],
  ], 'Verdadero o falso (Temas 10-11)');

  /* ===================================================================== */
  Cuaderno.register({
    id: 'micro', title: 'Microbiología',
    groups: { general: 'Visión de conjunto', t1: 'Tema 1 · Introducción y diversidad', t2: 'Tema 2 · Microorganismos y ambiente', t3: 'Tema 3 · La célula procariota', t5: 'Tema 5 · Metabolismo y ciclos biogeoquímicos', t6: 'Tema 6 · Crecimiento y control', t7: 'Tema 7 · Ecología microbiana', t8: 'Tema 8 · Microorganismos en el entorno', t9: 'Tema 9 · Zoonosis', t10: 'Temas 10-11 · Biotecnología ambiental' },
    pracHint: 'Preguntas generadas al azar: salen en distinto orden cada vez. Al responder verás la explicación.',
    topics: T, gens: G,
  });
})();
