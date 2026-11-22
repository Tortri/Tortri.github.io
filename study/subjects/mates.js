/* =========================================================================
   MATEMÁTICAS · contenido
   -------------------------------------------------------------------------
   ESQUEMA DE UN TEMA (igual en todas las asignaturas):
   {
     id: 'limites',             // sin espacios; aparece en el enlace: #mates.limites
     group: 'temario',          // clave de `groups` (agrupa temas en el índice)
     title, short,              // título largo y corto (índice)
     src: 'de dónde sale',  intro: 'texto',
     theory: [{ t: 'Apartado', h: 'HTML con $fórmulas$' }],
        // en h: <div class="key|mnemo|ojo|ej|note">…</div>, tablas <div class="tw"><table class="t">,
        // figuras SVG, y widgets <div data-w="plot|approx|calib|beer|conv|interf|gen" data-id="clave"></div>
     sheet: R`…`,               // CHULETA (obligatoria en cada tema): lo imprescindible en una hoja, en mini-markdown
        // (ver md.js): # caja · - lista · término :: definición · | tabla | · > clave · ! ojo · ? truco · $fórmulas$
     plots:   { clave: {fns:[{f:x=>…, lbl}], x:[a,b], y:[c,d], va:[], ha:[], ob:[[m,n]], pts:[[x,y,abierto,etiqueta]], params:[{k,lbl,min,max,step,v}], brk:[x] } },
     widgets: { clave: {...} },
     map:  { t: 'raíz', n: 'nota', c: [{ t, n, c: [...] }] },
     cards: [{ f: 'pregunta', b: 'respuesta', m: 'truco' }],
     quiz:  [{ q, o: ['opción', ...], a: índiceCorrecto, w: 'explicación' }],
     match: [{ t: 'título', p: [['izquierda', 'derecha'], ...] }],
     order: [{ t: 'título', i: ['paso 1', 'paso 2', ...] }],   // en el orden correcto
     ex:    [{ id, set: 'Relación 1', n: '1a', t: 'título', lvl: 1..3, q, hint, s: ['paso', ...], a: 'resultado', plot: {...} }],
     prac:  ['idGenerador'],   // generadores en G (abajo)
     links: [{ t, u, d }],
     pending: true, pendingText    // tema aún no dado
   }
   Fórmulas: $...$ en línea, $$...$$ en bloque. Se escriben con R`...` (String.raw)
   para no duplicar las barras invertidas. No escribir el carácter $ seguido de { .
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const U = Cuaderno.util;
  const T = [];   // temas
  const G = {};   // generadores de ejercicios
  // Caja «Regla» dentro de un paso de ejercicio: rl('Nombre', R`fórmula`) + R`aplicación…`
  const rl = (n, f) => '<div class="ex-rule"><span class="lbl">Regla · ' + n + '</span>' + f + '</div>';
  // Reglas que se repiten en muchos ejercicios
  const RL = {
    dom: rl('Dominio', R`Se quitan los valores que anulan un denominador, los que dejan negativo lo de dentro de una raíz de índice par y los que dejan el argumento de un logaritmo $\le0$.`),
    sim: rl('Simetría', R`<strong>Par</strong> si $f(-x)=f(x)$ (simétrica respecto al eje Y); <strong>impar</strong> si $f(-x)=-f(x)$ (simétrica respecto al origen). Basta un contraejemplo numérico para ver que no es ninguna.`),
    cortes: rl('Cortes con los ejes', R`Eje X: se resuelve $f(x)=0$ y solo valen las soluciones del dominio. Eje Y: el punto $(0,f(0))$, si $0\in\Dom f$.`),
    signo: rl('Signo', R`Se marcan en la recta los ceros y los puntos fuera del dominio, y en cada intervalo se multiplican los signos de los factores: un número par de factores negativos da $+$, impar da $-$.`),
    per: rl('Periodicidad', R`$f$ es periódica de período $T$ si $f(x+T)=f(x)$ para todo $x$. Polinomios, racionales, exponenciales y logaritmos no lo son.`),
    mono: rl('Monotonía con la derivada', R`$f'>0$ en un intervalo ⇒ $f$ crece; $f'<0$ ⇒ decrece. Máximo donde $f'$ pasa de $+$ a $-$; mínimo donde pasa de $-$ a $+$.`),
    av: rl('Asíntota vertical', R`$x=a$ es asíntota vertical si $\lim_{x\to a^\pm}f(x)=\pm\infty$; se buscan donde se anula un denominador (y no el numerador) o en el borde del dominio de un logaritmo.`),
    ah: rl('Asíntota horizontal', R`$y=L$ si $\lim_{x\to\pm\infty}f(x)=L$ (número). En una racional: grado de arriba menor ⇒ $y=0$; grados iguales ⇒ $y=$ cociente de los coeficientes principales.`),
    ao: rl('Asíntota oblicua', R`$y=mx+n$ con $m=\lim\limits_{x\to\pm\infty}\dfrac{f(x)}{x}$ y $n=\lim\limits_{x\to\pm\infty}\big(f(x)-mx\big)$. En una racional aparece si el grado de arriba es uno más que el de abajo, y es el cociente de la división.`),
    inv: rl('Función inversa', R`Se escribe $y=f(x)$, se despeja $x$ y se intercambian $x$ e $y$. Existe si $f$ es inyectiva, y $\Dom f^{-1}=\Rec f$.`),
    comp: rl('Composición', R`$(f\circ g)(x)=f\big(g(x)\big)$: primero $g$, luego $f$. Dominio: $x\in\Dom g$ y además $g(x)\in\Dom f$.`),
    trozos: rl('Funciones a trozos', R`Cada fórmula solo vale en su intervalo: una solución que cae fuera del intervalo de su trozo no cuenta.`),
    malthus: rl('Modelo de Malthus', R`$N(t)=N_0e^{rt}$, con $N_0=N(0)$. Para despejar $r$: $e^{M}=k\iff M=\ln k$.`),
    cociente: rl('Derivada de un cociente', R`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$`),
    producto: rl('Derivada de un producto', R`$(uv)'=u'v+uv'$`),
    cadena: rl('Regla de la cadena', R`$\big(f(u)\big)'=f'(u)\cdot u'$: derivada de fuera (con lo de dentro sin tocar) por derivada de dentro.`),
    pot: rl('Derivada de una potencia', R`$(x^n)'=nx^{n-1}$; con la cadena, $(u^n)'=n\,u^{n-1}u'$. La derivada de una constante es $0$.`),
    tang: rl('Recta tangente', R`En $x=a$: $\;y=f(a)+f'(a)\,(x-a)$. Hace falta el punto $f(a)$ y la pendiente $f'(a)$.`),
    deriv: rl('Derivabilidad en un punto', R`$f$ es derivable en $a$ si es continua en $a$ y las derivadas laterales coinciden: $f'(a^-)=f'(a^+)$. Si no es continua, no es derivable.`),
    cont: rl('Continuidad en un punto', R`$f$ es continua en $a$ si $\lim\limits_{x\to a^-}f(x)=\lim\limits_{x\to a^+}f(x)=f(a)$.`),
    segunda: rl('Curvatura', R`$f''>0$ ⇒ convexa ($\cup$); $f''<0$ ⇒ cóncava ($\cap$). Punto de inflexión donde $f''$ cambia de signo.`),
    opt: rl('Optimización', R`Función a optimizar → ligadura para dejarla con una variable → $f'=0$ → comprobar con $f''$ (o con el signo de $f'$ y los bordes).`),
    lh: rl("Regla de L'Hôpital", R`Si $\lim\frac fg$ da $\frac00$ o $\frac\infty\infty$: $\;\lim\dfrac fg=\lim\dfrac{f'}{g'}$ (derivando arriba y abajo por separado).`),
    l00: rl('Indeterminación 0/0 con polinomios', R`Si al sustituir $x=a$ sale $\frac00$, $a$ es raíz de arriba y de abajo: se factoriza (Ruffini con $a$), se tacha $(x-a)$ y se vuelve a sustituir.`),
    conj: rl('Multiplicar por el conjugado', R`Con raíces: $(\sqrt A-\sqrt B)(\sqrt A+\sqrt B)=A-B$ (suma por diferencia). Se multiplica y divide por el conjugado para quitar la raíz de donde molesta.`),
    linf: rl('Límites de cocientes en el infinito', R`Se divide arriba y abajo entre la mayor potencia de $x$ del denominador; $\frac{k}{x^n}\to0$. Atajo: manda el término de mayor grado de arriba y de abajo.`),
    jer: rl('Jerarquía de infinitos', R`Cuando $x\to+\infty$: $\;\ln x\ll x^n\ll a^x$ ($a>1$) $\ll x^x$. El más fuerte manda.`),
    e1: rl('Indeterminación 1 elevado a infinito', R`Si $f\to1$ y $g\to\infty$: $\;\lim f^g=e^{\lim g\,(f-1)}$.`),
    lat: rl('Límites laterales', R`$\dfrac{k}{0^+}=\pm\infty$ según el signo de $k$; $\;\dfrac{k}{0^-}$ da el signo contrario. Si los laterales son distintos, el límite no existe.`),
  };
  const sg = (cells) => cells.map(c => c === '+' ? '<td class="p">+</td>' : c === '-' ? '<td class="n">−</td>' : '<td>' + c + '</td>').join('');

  /* ===================================================================== */
  /*  BASES 1 · ÁLGEBRA                                                     */
  /* ===================================================================== */
  T.push({
    id: 'algebra', group: 'bases', title: 'Álgebra básica', short: 'Álgebra básica',
    sheet: R`
# Fracciones
- Sumar y restar: común denominador (mcm) · multiplicar: en línea · dividir: en cruz, $\frac ab:\frac cd=\frac{ad}{bc}$
- Solo se tachan **factores**, nunca sumandos: $\frac{x+3}{x}\neq3$
- $\frac{a+b}{c}=\frac ac+\frac bc$ sí · $\frac{c}{a+b}\neq\frac ca+\frac cb$
- Orden: paréntesis → potencias y raíces → · y : → + y −
# Potencias y raíces
| $a^m a^n=a^{m+n}$ | $\frac{a^m}{a^n}=a^{m-n}$ |
| $(a^m)^n=a^{mn}$ | $(ab)^n=a^nb^n$ |
| $a^0=1$ | $a^{-n}=\frac1{a^n}$ |
| $a^{m/n}=\sqrt[n]{a^m}$ | $\sqrt{x^2}=\lvert x\rvert$ |
- Extraer factores: $\sqrt{12}=2\sqrt3$ · índice par: radicando $\ge0$
- Racionalizar: $\frac{6}{\sqrt3}=2\sqrt3$; con suma o resta, **conjugado**: $(\sqrt a-\sqrt b)(\sqrt a+\sqrt b)=a-b$
! $(a+b)^2\neq a^2+b^2$ · $-2^2=-4$ pero $(-2)^2=4$
# Productos notables
$$(a\pm b)^2=a^2\pm2ab+b^2\qquad(a+b)(a-b)=a^2-b^2$$
- Leídos al revés, factorizan: $x^2-9=(x-3)(x+3)$, $x^2-6x+9=(x-3)^2$
# Factorizar: F-I-F-R
1. **F**actor común: $x^3-4x=x(x^2-4)$
2. **I**dentidades notables
3. **F**órmula de 2.º grado: $ax^2+bx+c=a(x-x_1)(x-x_2)$ (¡no olvides la $a$!)
4. **R**uffini: raíces enteras entre los divisores del término independiente
> Teorema del resto: $P(a)=0\iff(x-a)$ es factor. Un límite $\frac00$ en $x=a$ significa que arriba y abajo comparten $(x-a)$.
# Fracciones algebraicas
- Simplificar: factorizar y tachar: $\frac{x^2-1}{x^2-2x+1}=\frac{x+1}{x-1}$ $(x\neq1)$
- Sumar: factorizar denominadores, mcm y operar
! La expresión simplificada «existe» donde la original no: es la discontinuidad evitable del Tema 2
`,
    src: 'Repaso desde cero (nivel de bachillerato) con ejemplos sacados de las relaciones',
    intro: R`Fracciones, potencias, raíces y, sobre todo, <strong>factorizar polinomios</strong>: es la herramienta que más vas a usar para resolver límites $\frac00$, calcular dominios y estudiar signos.`,
    theory: [
      { t: 'Fracciones', h: R`
<p>Una fracción $\frac{a}{b}$ (con $b\neq0$) se <strong>simplifica</strong> dividiendo arriba y abajo por el máximo común divisor: $\frac{18}{24}=\frac34$.</p>
<div class="tw"><table class="t"><thead><tr><th>Operación</th><th>Regla</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Sumar y restar</td><td>Común denominador (mcm) y se operan los numeradores</td><td>$\frac23-\frac54=\frac{8}{12}-\frac{15}{12}=-\frac{7}{12}$</td></tr>
<tr><td>Multiplicar</td><td>En línea</td><td>$\frac23\cdot\frac94=\frac{18}{12}=\frac32$</td></tr>
<tr><td>Dividir</td><td>En cruz</td><td>$\frac23:\frac49=\frac{2\cdot9}{3\cdot4}=\frac32$</td></tr>
<tr><td>Fracción de fracciones</td><td>Extremos entre medios</td><td>$\dfrac{a/b}{c/d}=\dfrac{a\,d}{b\,c}$</td></tr>
</tbody></table></div>
<div class="ojo"><p>$\frac{a+b}{c}=\frac ac+\frac bc$ sí es cierto, pero $\frac{c}{a+b}\neq\frac ca+\frac cb$. Y solo se tachan <strong>factores</strong> (cosas que multiplican), nunca sumandos: $\frac{x+3}{x}\neq3$.</p></div>
<p><strong>Orden de las operaciones:</strong> paréntesis → potencias y raíces → multiplicaciones y divisiones → sumas y restas.</p>` },
      { t: 'Potencias', h: R`
<p>$a^n=a\cdot a\cdots a$ ($n$ veces). Estas propiedades valen para cualquier exponente (entero, fraccionario o real) si $a>0$:</p>
<div class="tw"><table class="t"><tbody>
<tr><td>$a^m\cdot a^n=a^{m+n}$</td><td>$\dfrac{a^m}{a^n}=a^{m-n}$</td><td>$(a^m)^n=a^{m\cdot n}$</td></tr>
<tr><td>$(a\,b)^n=a^n\,b^n$</td><td>$a^0=1$</td><td>$a^{-n}=\dfrac1{a^n}$</td></tr>
<tr><td colspan="3">$a^{m/n}=\sqrt[n]{a^m}$ &nbsp; (el denominador del exponente es el índice de la raíz)</td></tr>
</tbody></table></div>
<p>Ejemplos: $8^{2/3}=(\sqrt[3]8)^2=2^2=4$; &nbsp; $16^{-3/4}=\dfrac{1}{(\sqrt[4]{16})^3}=\dfrac1{2^3}=\dfrac18$.</p>
<div class="ojo"><p>$(a+b)^2\neq a^2+b^2$. Y cuidado con el signo: $-2^2=-4$, pero $(-2)^2=4$.</p></div>` },
      { t: 'Raíces', h: R`
<p>Una raíz es una potencia de exponente fraccionario: $\sqrt x=x^{1/2}$, $\sqrt[3]x=x^{1/3}$. Las raíces de índice <strong>par</strong> solo existen (en $\R$) si el radicando es $\ge0$; las de índice impar existen siempre.</p>
<ul>
<li>$\sqrt{a\,b}=\sqrt a\,\sqrt b$ y $\sqrt{a/b}=\sqrt a/\sqrt b$ (con $a,b\ge0$).</li>
<li>Extraer factores: $\sqrt{12}=\sqrt{4\cdot3}=2\sqrt3$.</li>
<li>$\sqrt{x^2}=|x|$, no $x$. Esto es clave en los límites cuando $x\to-\infty$.</li>
<li><strong>Racionalizar</strong> (quitar la raíz del denominador): $\frac{6}{\sqrt3}=\frac{6\sqrt3}{3}=2\sqrt3$. Si hay una suma o resta, se multiplica por el <strong>conjugado</strong>: $(\sqrt a-\sqrt b)(\sqrt a+\sqrt b)=a-b$.</li>
</ul>
<div class="key"><p>El conjugado vuelve a salir en el Tema 2: es la forma de resolver límites $\infty-\infty$ y $\frac00$ que tienen raíces.</p></div>` },
      { t: 'Productos notables', h: R`
<p>$$(a+b)^2=a^2+2ab+b^2\qquad (a-b)^2=a^2-2ab+b^2\qquad (a+b)(a-b)=a^2-b^2$$</p>
<div class="mnemo"><p>«Cuadrado del primero, más (o menos) el doble del primero por el segundo, más el cuadrado del segundo». Y «suma por diferencia, diferencia de cuadrados».</p></div>
<p>Leídos al revés sirven para <strong>factorizar</strong>: $x^2-9=(x-3)(x+3)$ y $x^2-6x+9=(x-3)^2$.</p>` },
      { t: 'Factorizar polinomios', h: R`
<p>Factorizar es escribir un polinomio como producto. Prueba las herramientas en este orden:</p>
<ol>
<li><strong>Factor común:</strong> $x^3-4x=x(x^2-4)$.</li>
<li><strong>Identidades notables:</strong> $x^2-4=(x-2)(x+2)$.</li>
<li><strong>Ecuación de 2º grado:</strong> si $ax^2+bx+c=0$ tiene raíces $x_1$ y $x_2$, entonces $ax^2+bx+c=a(x-x_1)(x-x_2)$. Ejemplo: $2x^2-x-3$ tiene raíces $\frac32$ y $-1$, así que $2x^2-x-3=2(x-\frac32)(x+1)=(2x-3)(x+1)$.</li>
<li><strong>Ruffini</strong> (grado 3 o más): las raíces enteras están entre los divisores del término independiente.</li>
</ol>
<p>Ejemplo (denominador del ejercicio 1a de la Relación 1): $P(x)=x^3+2x^2-5x-6$. Divisores de $-6$: $\pm1,\pm2,\pm3,\pm6$. Como $P(-1)=-1+2+5-6=0$, dividimos entre $(x+1)$:</p>
<div class="tw"><table class="t ruf"><tbody>
<tr><td></td><td>1</td><td>2</td><td>−5</td><td>−6</td></tr>
<tr><td>−1</td><td></td><td>−1</td><td>−1</td><td>6</td></tr>
<tr><td></td><td>1</td><td>1</td><td>−6</td><td>0</td></tr>
</tbody></table></div>
<p>Queda $x^2+x-6$, con raíces $2$ y $-3$. Por tanto $x^3+2x^2-5x-6=(x+1)(x-2)(x+3)$.</p>
<div class="key"><p><strong>Teorema del resto:</strong> si $P(a)=0$, entonces $(x-a)$ es un factor de $P(x)$. Por eso, cuando un límite da $\frac00$ en $x=a$, numerador y denominador comparten el factor $(x-a)$ y se puede simplificar.</p></div>
<div class="mnemo"><p>Orden para factorizar: <strong>F-I-F-R</strong> = Factor común, Identidades, Fórmula de 2º grado, Ruffini.</p></div>` },
      { t: 'Fracciones algebraicas', h: R`
<p>Para <strong>simplificar</strong>: factoriza numerador y denominador y tacha los factores comunes.</p>
<p>$$\frac{x^2-1}{x^2-2x+1}=\frac{(x-1)(x+1)}{(x-1)^2}=\frac{x+1}{x-1}\qquad(x\neq1)$$</p>
<p>Para <strong>sumar o restar</strong>: factoriza los denominadores, busca el mcm y opera como con números.</p>
<div class="ojo"><p>Al tachar un factor, la expresión simplificada «parece» definida donde ese factor valía 0, pero la original no lo está. En el Tema 2 eso se llama <em>discontinuidad evitable</em> (un «agujero» en la gráfica).</p></div>` },
    ],
    map: { t: 'Álgebra básica', n: R`Las herramientas que se usan sin explicar en el resto de la asignatura.`, c: [
      { t: 'Fracciones', c: [
        { t: 'Simplificar: dividir por el mcd' },
        { t: 'Sumar: común denominador (mcm)' },
        { t: 'Dividir: en cruz' },
        { t: 'Solo se tachan factores', n: R`$\frac{x+3}{x}\neq3$: el $x$ de arriba está sumando, no multiplicando.` }] },
      { t: 'Potencias', c: [
        { t: 'Producto: se suman exponentes' },
        { t: 'Cociente: se restan' },
        { t: 'Exponente negativo = inverso', n: R`$a^{-n}=\frac1{a^n}$` },
        { t: 'Exponente fraccionario = raíz', n: R`$a^{m/n}=\sqrt[n]{a^m}$` }] },
      { t: 'Raíces', c: [
        { t: 'Índice par: radicando ≥ 0', n: 'Esto da las condiciones de dominio con raíces.' },
        { t: '√(x²) = |x|', n: R`Importante en límites cuando $x\to-\infty$.` },
        { t: 'Racionalizar con el conjugado', n: R`$(\sqrt a-\sqrt b)(\sqrt a+\sqrt b)=a-b$. Reaparece en límites $\infty-\infty$.` }] },
      { t: 'Polinomios', c: [
        { t: 'Productos notables' },
        { t: 'Factorizar', c: [
          { t: 'Factor común' }, { t: 'Identidades notables' },
          { t: 'Raíces de 2º grado', n: R`$ax^2+bx+c=a(x-x_1)(x-x_2)$` },
          { t: 'Ruffini', n: 'Raíces enteras: divisores del término independiente.' }] },
        { t: 'Teorema del resto', n: R`$P(a)=0\iff(x-a)$ es factor.` }] },
      { t: 'Fracciones algebraicas', c: [
        { t: 'Simplificar factorizando', n: R`Es exactamente lo que se hace en un límite $\frac00$.` },
        { t: 'El punto tachado sigue fuera del dominio' }] },
    ] },
    cards: [
      { f: R`$a^m\cdot a^n=$`, b: R`$a^{m+n}$` },
      { f: R`$\dfrac{a^m}{a^n}=$`, b: R`$a^{m-n}$` },
      { f: R`$(a^m)^n=$`, b: R`$a^{m\cdot n}$` },
      { f: R`$a^{-n}=$`, b: R`$\dfrac{1}{a^n}$`, m: 'Exponente negativo = «darle la vuelta» a la base.' },
      { f: R`$a^{m/n}=$`, b: R`$\sqrt[n]{a^m}$`, m: 'El de abajo es el índice: la raíz está abajo, como las raíces de un árbol.' },
      { f: R`$a^0=$ (con $a\neq0$)`, b: R`$1$` },
      { f: R`$(a+b)^2=$`, b: R`$a^2+2ab+b^2$` },
      { f: R`$(a+b)(a-b)=$`, b: R`$a^2-b^2$`, m: 'Suma por diferencia, diferencia de cuadrados.' },
      { f: R`$\sqrt{x^2}=$`, b: R`$|x|$ (valor absoluto)` },
      { f: R`¿Cómo se racionaliza $\dfrac{1}{\sqrt a-\sqrt b}$?`, b: R`Multiplicando arriba y abajo por el conjugado $\sqrt a+\sqrt b$; abajo queda $a-b$.` },
      { f: 'Teorema del resto', b: R`El resto de dividir $P(x)$ entre $(x-a)$ es $P(a)$. Si $P(a)=0$, $(x-a)$ es un factor.` },
      { f: R`¿Qué raíces enteras puede tener $x^3+2x^2-5x-6$?`, b: R`Los divisores de $-6$: $\pm1,\pm2,\pm3,\pm6$.` },
      { f: R`Si $ax^2+bx+c$ tiene raíces $x_1$ y $x_2$, su factorización es…`, b: R`$a(x-x_1)(x-x_2)$. ¡No olvides la $a$!` },
      { f: 'Orden para factorizar un polinomio', b: 'Factor común → identidades notables → fórmula de 2º grado → Ruffini.', m: 'F-I-F-R.' },
      { f: R`$\dfrac ab:\dfrac cd=$`, b: R`$\dfrac{a\,d}{b\,c}$ (en cruz)` },
    ],
    quiz: [
      { q: R`¿Cuánto vale $8^{2/3}$?`, o: ['$4$', R`$\frac{16}{3}$`, R`$\frac32$`, '$2$'], a: 0, w: R`$8^{2/3}=(\sqrt[3]8)^2=2^2=4$.` },
      { q: '¿Cuál es correcta?', o: [R`$(x+3)^2=x^2+9$`, R`$(x+3)^2=x^2+6x+9$`, R`$(x+3)^2=x^2+3x+9$`, R`$(x+3)^2=2x+6$`], a: 1, w: 'Falta el doble producto si solo elevas cada término.' },
      { q: R`$\dfrac{x+3}{x}$ es igual a…`, o: ['$3$', R`$1+\frac3x$`, '$x+3$', R`$\frac{3}{x}$`], a: 1, w: R`Solo se tachan factores. Se puede separar: $\frac xx+\frac3x=1+\frac3x$.` },
      { q: R`$2^{-3}=$`, o: ['$-8$', '$-6$', R`$\frac18$`, R`$\frac16$`], a: 2 },
      { q: R`Si $P(2)=0$, entonces…`, o: [R`$(x+2)$ es factor de $P$`, R`$(x-2)$ es factor de $P$`, R`$P$ no tiene raíces`, R`$P(x)=x-2$`], a: 1, w: 'Teorema del resto.' },
      { q: R`$\sqrt{(-5)^2}=$`, o: ['$-5$', '$5$', '$25$', 'No existe'], a: 1, w: R`$\sqrt{x^2}=|x|$, así que $\sqrt{25}=5$.` },
      { q: R`Factorización de $x^2-5x+6$`, o: [R`$(x-2)(x-3)$`, R`$(x+2)(x+3)$`, R`$(x-1)(x-6)$`, R`$(x+1)(x-6)$`], a: 0, w: 'Las raíces son 2 y 3 (suman 5 y multiplican 6).' },
      { q: R`Para racionalizar $\dfrac{2}{\sqrt5-\sqrt3}$ se multiplica arriba y abajo por…`, o: [R`$\sqrt5$`, R`$\sqrt5-\sqrt3$`, R`$\sqrt5+\sqrt3$`, R`$\sqrt3$`], a: 2 },
    ],
    ex: [
      { id: 'a1', set: 'Bases', n: '1', lvl: 1, t: 'Suma de fracciones', q: R`Calcula $\dfrac23-\dfrac54+\dfrac16$.`,
        s: [rl('Sumar y restar fracciones', R`Se pasan todas al mismo denominador (el mcm) y se suman los numeradores: $\dfrac ad\pm\dfrac bd=\dfrac{a\pm b}{d}$.`) + R`$3=3$, $\;4=2^2$, $\;6=2\cdot3$. El mcm coge cada factor con su mayor exponente: $\text{mcm}(3,4,6)=2^2\cdot3=12$.`,
          R`Cada fracción se multiplica arriba y abajo por lo que le falta para llegar a 12: $\dfrac23=\dfrac{2\cdot4}{3\cdot4}=\dfrac8{12}$, $\;\dfrac54=\dfrac{5\cdot3}{4\cdot3}=\dfrac{15}{12}$, $\;\dfrac16=\dfrac{1\cdot2}{6\cdot2}=\dfrac2{12}$.`,
          R`Se operan los numeradores: $\dfrac{8}{12}-\dfrac{15}{12}+\dfrac{2}{12}=\dfrac{8-15+2}{12}=\dfrac{-5}{12}$.`,
          R`Simplificar: $\text{mcd}(5,12)=1$, ya es irreducible. $\dfrac{-5}{12}=-\dfrac5{12}$.`], a: R`$-\dfrac{5}{12}$` },
      { id: 'a2', set: 'Bases', n: '2', lvl: 1, t: 'Producto y cociente', q: R`Calcula $\left(\dfrac34:\dfrac98\right)\cdot\left(-\dfrac25\right)$.`,
        s: [rl('Dividir fracciones (en cruz)', R`$\dfrac ab:\dfrac cd=\dfrac{a\cdot d}{b\cdot c}$`) + R`Primero el paréntesis: $\dfrac34:\dfrac98=\dfrac{3\cdot8}{4\cdot9}=\dfrac{24}{36}$.`,
          R`Simplificar: $\text{mcd}(24,36)=12$, así que $\dfrac{24}{36}=\dfrac{24:12}{36:12}=\dfrac23$.`,
          rl('Multiplicar fracciones (en línea)', R`$\dfrac ab\cdot\dfrac cd=\dfrac{a\cdot c}{b\cdot d}$; y signo: $(+)\cdot(-)=(-)$.`) + R`$\dfrac23\cdot\left(-\dfrac25\right)=-\dfrac{2\cdot2}{3\cdot5}=-\dfrac{4}{15}$.`,
          R`$\text{mcd}(4,15)=1$: ya es irreducible.`], a: R`$-\dfrac{4}{15}$` },
      { id: 'a3', set: 'Bases', n: '3', lvl: 1, t: 'Potencias', q: R`Simplifica $\dfrac{x^3\cdot x^{-5}}{x^{-4}}$.`,
        s: [rl('Producto de potencias de igual base', R`$x^a\cdot x^b=x^{a+b}$`) + R`Numerador: $x^3\cdot x^{-5}=x^{3+(-5)}=x^{-2}$.`,
          rl('Cociente de potencias de igual base', R`$\dfrac{x^a}{x^b}=x^{a-b}$`) + R`$\dfrac{x^{-2}}{x^{-4}}=x^{-2-(-4)}=x^{-2+4}=x^{2}$.`], a: R`$x^2$` },
      { id: 'a4', set: 'Bases', n: '4', lvl: 2, t: 'Raíces como potencias', q: R`Escribe como una sola potencia de $x$: $\dfrac{\sqrt x\cdot\sqrt[3]{x^2}}{x}$.`,
        s: [rl('Raíz como potencia', R`$\sqrt[n]{x^m}=x^{m/n}$ (el índice va abajo)`) + R`$\sqrt x=\sqrt[2]{x^1}=x^{1/2}$ y $\sqrt[3]{x^2}=x^{2/3}$.`,
          rl('Producto de potencias', R`$x^a\cdot x^b=x^{a+b}$`) + R`$x^{1/2}\cdot x^{2/3}=x^{\frac12+\frac23}$. Con denominador común 6: $\dfrac12+\dfrac23=\dfrac36+\dfrac46=\dfrac76$. Queda $x^{7/6}$.`,
          rl('Cociente de potencias', R`$\dfrac{x^a}{x^b}=x^{a-b}$, con $x=x^1$`) + R`$\dfrac{x^{7/6}}{x^1}=x^{\frac76-1}=x^{\frac76-\frac66}=x^{1/6}$.`,
          R`Volviendo a raíz: $x^{1/6}=\sqrt[6]{x}$.`], a: R`$x^{1/6}=\sqrt[6]x$` },
      { id: 'a5', set: 'Bases', n: '5', lvl: 1, t: 'Exponentes fraccionarios', q: R`Calcula $16^{-3/4}$ y $27^{2/3}$.`,
        s: [rl('Exponente negativo', R`$a^{-n}=\dfrac{1}{a^n}$`) + R`$16^{-3/4}=\dfrac{1}{16^{3/4}}$.`,
          rl('Exponente fraccionario', R`$a^{m/n}=\left(\sqrt[n]{a}\right)^m$ (primero la raíz, que da números más pequeños)`) + R`$16^{3/4}=\left(\sqrt[4]{16}\right)^3$. Como $2^4=16$, $\sqrt[4]{16}=2$, y $2^3=8$.`,
          R`Así $16^{-3/4}=\dfrac18$.`,
          R`Igual con el segundo: $27^{2/3}=\left(\sqrt[3]{27}\right)^2$. Como $3^3=27$, $\sqrt[3]{27}=3$, y $3^2=9$.`], a: R`$\dfrac18$ y $9$` },
      { id: 'a6', set: 'Bases', n: '6', lvl: 2, t: 'Racionalizar', q: R`Racionaliza $\dfrac{6}{\sqrt3}$ y $\dfrac{2}{\sqrt5-\sqrt3}$.`,
        s: [rl('Racionalizar una raíz sola', R`Se multiplica arriba y abajo por la misma raíz, porque $\sqrt a\cdot\sqrt a=a$.`) + R`$\dfrac{6}{\sqrt3}=\dfrac{6\cdot\sqrt3}{\sqrt3\cdot\sqrt3}=\dfrac{6\sqrt3}{3}$.`,
          R`Simplificar $6$ entre $3$: $\dfrac{6\sqrt3}{3}=2\sqrt3$.`,
          rl('Racionalizar con el conjugado', R`Si abajo hay $\sqrt a-\sqrt b$, se multiplica por $\sqrt a+\sqrt b$, porque $(\sqrt a-\sqrt b)(\sqrt a+\sqrt b)=a-b$ (suma por diferencia).`) + R`$\dfrac{2}{\sqrt5-\sqrt3}=\dfrac{2(\sqrt5+\sqrt3)}{(\sqrt5-\sqrt3)(\sqrt5+\sqrt3)}$.`,
          R`Denominador: $(\sqrt5)^2-(\sqrt3)^2=5-3=2$. Queda $\dfrac{2(\sqrt5+\sqrt3)}{2}$.`,
          R`Se tacha el $2$: $\sqrt5+\sqrt3$.`], a: R`$2\sqrt3$ y $\sqrt5+\sqrt3$` },
      { id: 'a7', set: 'Bases', n: '7', lvl: 1, t: 'Productos notables', q: R`Desarrolla $(2x-3)^2$ y $(x+5)(x-5)$.`,
        s: [rl('Cuadrado de una resta', R`$(a-b)^2=a^2-2ab+b^2$`) + R`Aquí $a=2x$ y $b=3$: $(2x)^2-2\cdot(2x)\cdot3+3^2$.`,
          R`Cada término: $(2x)^2=2^2x^2=4x^2$; $\;2\cdot2x\cdot3=12x$; $\;3^2=9$. Resultado: $4x^2-12x+9$.`,
          rl('Suma por diferencia', R`$(a+b)(a-b)=a^2-b^2$`) + R`Con $a=x$, $b=5$: $(x+5)(x-5)=x^2-5^2=x^2-25$.`], a: R`$4x^2-12x+9$ y $x^2-25$` },
      { id: 'a8', set: 'Bases', n: '8', lvl: 2, t: 'Factorizar', q: R`Factoriza $x^3-4x$, $\;x^2-6x+9\;$ y $\;2x^2-x-3$.`,
        s: [rl('Factor común', R`$ab+ac=a(b+c)$`) + R`Los dos términos tienen $x$: $x^3-4x=x(x^2-4)$.`,
          rl('Diferencia de cuadrados', R`$a^2-b^2=(a-b)(a+b)$`) + R`$x^2-4=x^2-2^2=(x-2)(x+2)$. Así $x^3-4x=x(x-2)(x+2)$.`,
          rl('Cuadrado de una resta (al revés)', R`$a^2-2ab+b^2=(a-b)^2$`) + R`En $x^2-6x+9$: $a^2=x^2\Rightarrow a=x$; $b^2=9\Rightarrow b=3$; comprobamos el término central $2ab=2\cdot x\cdot3=6x$ ✓. Así $x^2-6x+9=(x-3)^2$.`,
          rl('Factorizar un polinomio de 2º grado', R`Si $ax^2+bx+c=0$ tiene raíces $x_1,x_2$, entonces $ax^2+bx+c=a(x-x_1)(x-x_2)$. Las raíces: $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$.`) + R`$2x^2-x-3$: $a=2$, $b=-1$, $c=-3$. $\;b^2-4ac=1-4\cdot2\cdot(-3)=1+24=25$.`,
          R`$x=\dfrac{1\pm\sqrt{25}}{4}=\dfrac{1\pm5}{4}$: $\;x_1=\dfrac64=\dfrac32$ y $x_2=\dfrac{-4}4=-1$.`,
          R`$2x^2-x-3=2\left(x-\tfrac32\right)(x+1)$. Metiendo el $2$ en el primer paréntesis: $2\left(x-\tfrac32\right)=2x-3$. Queda $(2x-3)(x+1)$.`,
          R`Comprobación: $(2x-3)(x+1)=2x^2+2x-3x-3=2x^2-x-3$ ✓.`], a: R`$x(x-2)(x+2)$; $\;(x-3)^2$; $\;(2x-3)(x+1)$` },
      { id: 'a9', set: 'Bases', n: '9', lvl: 2, t: 'Ruffini', q: R`Factoriza $x^3+2x^2-5x-6$ (es el denominador del ejercicio 1a de la Relación 1).`,
        hint: R`Prueba los divisores de $-6$ hasta que uno anule el polinomio.`,
        s: [rl('Raíces enteras', R`Si un polinomio con coeficientes enteros tiene una raíz entera, esta divide al término independiente. Y si $P(a)=0$, entonces $(x-a)$ es un factor.`) + R`Divisores de $-6$: $\pm1,\pm2,\pm3,\pm6$.`,
          R`$P(1)=1+2-5-6=-8\neq0$. $\;P(-1)=(-1)^3+2(-1)^2-5(-1)-6=-1+2+5-6=0$ ✓. Así que $(x+1)$ es un factor.`,
          rl('Ruffini', R`Se baja el primer coeficiente; se multiplica por la raíz y se suma al siguiente, y así hasta el final. Los números de abajo son el cociente y el último es el resto.`) + R`Con $-1$ y coeficientes $1,\ 2,\ -5,\ -6$: baja $1$; $\;1\cdot(-1)=-1$, $2-1=1$; $\;1\cdot(-1)=-1$, $-5-1=-6$; $\;-6\cdot(-1)=6$, $-6+6=0$ (resto).`,
          R`Cociente $1,\ 1,\ -6$: $\;x^3+2x^2-5x-6=(x+1)(x^2+x-6)$.`,
          rl('Ecuación de 2º grado', R`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`) + R`$x^2+x-6=0$: $\;x=\dfrac{-1\pm\sqrt{1+24}}{2}=\dfrac{-1\pm5}{2}$, es decir $x=2$ y $x=-3$. Así $x^2+x-6=(x-2)(x+3)$.`,
          R`Juntando: $(x+1)(x-2)(x+3)$.`], a: R`$(x+1)(x-2)(x+3)$` },
      { id: 'a10', set: 'Bases', n: '10', lvl: 1, t: 'Factor común y 2º grado', q: R`Factoriza $x^3-x^2-6x$ (denominador del límite 25 de la Relación 2).`,
        s: [rl('Factor común', R`$ab+ac=a(b+c)$`) + R`Los tres términos tienen $x$: $x^3-x^2-6x=x(x^2-x-6)$.`,
          rl('Ecuación de 2º grado', R`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`) + R`$x^2-x-6=0$ ($a=1$, $b=-1$, $c=-6$): $\;b^2-4ac=1+24=25$, $\;x=\dfrac{1\pm5}{2}$, es decir $x=3$ y $x=-2$.`,
          rl('Factorizar con las raíces', R`$ax^2+bx+c=a(x-x_1)(x-x_2)$`) + R`$x^2-x-6=(x-3)(x+2)$. Total: $x(x-3)(x+2)$.`], a: R`$x(x-3)(x+2)$` },
      { id: 'a11', set: 'Bases', n: '11', lvl: 2, t: 'Simplificar una fracción algebraica', q: R`Simplifica $\dfrac{x^2+5x+6}{x^3+2x^2-5x-6}$ e indica para qué valores es válida.`,
        s: [rl('Simplificar fracciones algebraicas', R`Se factorizan numerador y denominador y se tachan los factores <strong>iguales</strong> (nunca sumandos sueltos).`) + R`Numerador: $x^2+5x+6=0\Rightarrow x=\dfrac{-5\pm\sqrt{25-24}}{2}=\dfrac{-5\pm1}{2}$, es decir $x=-2$ y $x=-3$. Así $x^2+5x+6=(x+2)(x+3)$.`,
          R`Denominador (ejercicio 9, por Ruffini): $(x+1)(x-2)(x+3)$.`,
          R`$\dfrac{(x+2)(x+3)}{(x+1)(x-2)(x+3)}$: se tacha $(x+3)$ y queda $\dfrac{x+2}{(x+1)(x-2)}$.`,
          rl('Dominio de una fracción', R`Una fracción no existe donde se anula su denominador.`) + R`La original no existe en $x=-1$, $x=2$ ni $x=-3$; la simplificada sí existe en $x=-3$, así que solo son iguales para $x\neq-3,-1,2$.`], a: R`$\dfrac{x+2}{(x+1)(x-2)}$, con $x\neq-3,-1,2$` },
      { id: 'a12', set: 'Bases', n: '12', lvl: 1, t: 'Más simplificaciones', q: R`Simplifica $\dfrac{x^2-1}{x^2-2x+1}$ y $\dfrac{x-1}{x^2-1}$.`,
        s: [rl('Diferencia de cuadrados', R`$a^2-b^2=(a-b)(a+b)$`) + R`$x^2-1=x^2-1^2=(x-1)(x+1)$.`,
          rl('Cuadrado de una resta', R`$a^2-2ab+b^2=(a-b)^2$`) + R`$x^2-2x+1=x^2-2\cdot x\cdot1+1^2=(x-1)^2=(x-1)(x-1)$.`,
          R`$\dfrac{(x-1)(x+1)}{(x-1)(x-1)}$: se tacha un $(x-1)$ y queda $\dfrac{x+1}{x-1}$ $\;(x\neq1)$.`,
          R`Segunda: $\dfrac{x-1}{x^2-1}=\dfrac{x-1}{(x-1)(x+1)}$. Al tachar $(x-1)$ arriba queda un $1$ (no un $0$): $\dfrac{1}{x+1}$ $\;(x\neq\pm1)$. Este es el límite 24 de la Relación 2.`], a: R`$\dfrac{x+1}{x-1}$ y $\dfrac{1}{x+1}$` },
      { id: 'a13', set: 'Bases', n: '13', lvl: 2, t: 'Restar fracciones algebraicas', q: R`Opera y simplifica $\dfrac{1}{x-1}-\dfrac{2}{x^2-1}$.`,
        s: [rl('Restar fracciones algebraicas', R`Igual que con números: denominador común (mcm de los denominadores factorizados) y se restan los numeradores.`) + R`$x^2-1=(x-1)(x+1)$ (diferencia de cuadrados), así que el mcm es $(x-1)(x+1)$.`,
          R`A la primera le falta $(x+1)$: $\dfrac{1}{x-1}=\dfrac{1\cdot(x+1)}{(x-1)(x+1)}$. La segunda ya lo tiene.`,
          R`$\dfrac{x+1}{(x-1)(x+1)}-\dfrac{2}{(x-1)(x+1)}=\dfrac{(x+1)-2}{(x-1)(x+1)}=\dfrac{x-1}{(x-1)(x+1)}$.`,
          R`Se tacha el factor $(x-1)$: $\dfrac{1}{x+1}$, válido para $x\neq\pm1$.`], a: R`$\dfrac{1}{x+1}$` },
    ],
    prac: ['frac', 'pot', 'ruffini', 'fact2'],
    links: [
      { t: 'Khan Academy · Álgebra 1 (español)', u: 'https://es.khanacademy.org/math/algebra', d: 'Vídeos cortos y ejercicios con corrección automática de fracciones, potencias, raíces y polinomios.' },
      { t: 'Khan Academy · Álgebra 2 (español)', u: 'https://es.khanacademy.org/math/algebra2', d: 'Factorización de polinomios, división y teorema del resto.' },
      { t: 'Vídeos: Ruffini y factorización', u: 'https://www.youtube.com/results?search_query=factorizar+polinomios+ruffini+explicacion', d: 'Búsqueda de vídeos en español (unicoos, Matemáticas con Juan…).' },
    ],
  });

  /* ===================================================================== */
  /*  BASES 2 · ECUACIONES E INECUACIONES                                   */
  /* ===================================================================== */
  T.push({
    id: 'ecuaciones', group: 'bases', title: 'Ecuaciones e inecuaciones', short: 'Ecuaciones',
    sheet: R`
# Segundo grado
$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}\qquad\Delta=b^2-4ac$$
- $\Delta>0$ dos soluciones · $\Delta=0$ una doble · $\Delta<0$ ninguna real
- Incompletas: $ax^2+bx=0\Rightarrow x(ax+b)=0$ · $ax^2+c=0\Rightarrow x=\pm\sqrt{-c/a}$
> $A\cdot B=0\iff A=0$ o $B=0$: factoriza antes de resolver
! Nunca dividas entre $x$: pierdes $x=0$ ($x^2=3x\Rightarrow x(x-3)=0$)
# Otras ecuaciones
- Bicuadrada: $t=x^2$ y luego $x=\pm\sqrt t$ (solo $t\ge0$)
- Racional: multiplicar por el mcm y comprobar que no anula ningún denominador
- Irracional: aislar la raíz, elevar al cuadrado y **comprobar** (aparecen soluciones falsas)
- Valor absoluto: $|A|=k\iff A=k$ o $A=-k$ ($k\ge0$)
# Sistemas lineales
| Tipo | Soluciones | Qué se ve |
|---|---|---|
| Compatible determinado | una | cada incógnita con su valor |
| Compatible indeterminado | infinitas | queda $0=0$: depende de un parámetro |
| Incompatible | ninguna | contradicción tipo $0=6$ |
# Intervalos
- $(a,b)$ extremos fuera · $[a,b]$ dentro · con $\pm\infty$ siempre paréntesis
- $x\ge3\to[3,+\infty)$ · $\R\setminus\{a\}$: todos menos $a$ · $A\cup B$: unión
# Inecuaciones: tabla de signos
1. Todo a un lado: $\frac{P}{Q}$ comparado con $0$
2. Factorizar: puntos críticos = ceros de cada factor
3. Signo de cada factor en cada intervalo → multiplicar
4. Ceros del numerador entran con $\ge$ o $\le$; los del denominador **nunca**
- Multiplicar o dividir por un negativo **invierte** la desigualdad
- $|x-a|<r\iff a-r<x<a+r$ (entre) · $|x-a|>r\iff x<a-r$ o $x>a+r$ (fuera)
? Parábola con $a>0$ (∪): negativa solo entre las raíces
`,
    src: 'Repaso desde cero, con los casos que aparecen en las relaciones',
    intro: R`Resolver ecuaciones e inecuaciones es la mitad del trabajo al calcular dominios, cortes con los ejes, el signo de una función y los parámetros que hacen continua una función.`,
    theory: [
      { t: 'Primer y segundo grado', h: R`
<p><strong>Primer grado:</strong> se aísla la $x$. <strong>Segundo grado</strong> $ax^2+bx+c=0$:</p>
<p>$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$</p>
<p>El <strong>discriminante</strong> $\Delta=b^2-4ac$ dice cuántas soluciones hay: $\Delta>0$ dos, $\Delta=0$ una (doble), $\Delta<0$ ninguna real.</p>
<ul><li>Incompleta sin término independiente: $ax^2+bx=0\Rightarrow x(ax+b)=0$.</li>
<li>Incompleta sin término en $x$: $ax^2+c=0\Rightarrow x=\pm\sqrt{-c/a}$.</li></ul>
<div class="key"><p>Un producto vale cero si y solo si algún factor vale cero: $A\cdot B=0\iff A=0$ o $B=0$. Por eso conviene <strong>factorizar</strong> antes de resolver.</p></div>
<div class="ojo"><p>Nunca dividas entre $x$ para simplificar una ecuación: pierdes la solución $x=0$. En $x^2=3x$, factoriza: $x(x-3)=0\Rightarrow x=0$ o $x=3$.</p></div>` },
      { t: 'Otras ecuaciones', h: R`
<ul>
<li><strong>Bicuadradas</strong> $ax^4+bx^2+c=0$: cambio $t=x^2$, se resuelve en $t$ y se deshace ($x=\pm\sqrt t$, solo con $t\ge0$).</li>
<li><strong>Racionales:</strong> se multiplica por el mcm de los denominadores. Después hay que <strong>comprobar</strong> que ninguna solución anula un denominador.</li>
<li><strong>Irracionales:</strong> se aísla la raíz, se eleva al cuadrado y se <strong>comprueba</strong> cada solución (elevar al cuadrado puede crear soluciones falsas).</li>
<li><strong>Con valor absoluto:</strong> $|A|=k$ (con $k\ge0$) $\iff A=k$ o $A=-k$.</li>
<li><strong>Exponenciales y logarítmicas:</strong> en el tema siguiente.</li>
</ul>` },
      { t: 'Sistemas lineales', h: R`
<p>Métodos: sustitución, igualación o reducción (sumar ecuaciones multiplicadas por números para eliminar una incógnita).</p>
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Soluciones</th><th>Qué se ve al resolver</th></tr></thead><tbody>
<tr><td>Compatible determinado</td><td>Una</td><td>Cada incógnita queda con un valor</td></tr>
<tr><td>Compatible indeterminado</td><td>Infinitas</td><td>Una ecuación «sobra»: queda algo como $0=0$; la solución depende de un parámetro</td></tr>
<tr><td>Incompatible</td><td>Ninguna</td><td>Sale una contradicción como $0=6$</td></tr>
</tbody></table></div>
<div class="note"><p>Los tres tipos aparecen en la Relación 2 (Modelos aplicados): el ejercicio 1 es compatible determinado, el 2 incompatible y el 3 indeterminado.</p></div>` },
      { t: 'Intervalos', h: R`
<div class="tw"><table class="t"><thead><tr><th>Notación</th><th>Significa</th></tr></thead><tbody>
<tr><td>$(a,b)$</td><td>$a<x<b$ (extremos fuera)</td></tr>
<tr><td>$[a,b]$</td><td>$a\le x\le b$ (extremos dentro)</td></tr>
<tr><td>$[a,b)$</td><td>$a\le x<b$</td></tr>
<tr><td>$(a,+\infty)$</td><td>$x>a$</td></tr>
<tr><td>$(-\infty,a]$</td><td>$x\le a$</td></tr>
<tr><td>$A\cup B$</td><td>unión: está en $A$ o en $B$</td></tr>
<tr><td>$\R\setminus\{a\}$</td><td>todos los reales menos $a$</td></tr>
</tbody></table></div>
<p>Con $\pm\infty$ siempre se usa paréntesis.</p>` },
      { t: 'Inecuaciones y estudio del signo', h: R`
<p>Se resuelven como ecuaciones, con una regla extra: <strong>al multiplicar o dividir por un número negativo, la desigualdad se invierte</strong> ($-2x<6\iff x>-3$).</p>
<h3>Método de la tabla de signos (polinomios y cocientes)</h3>
<ol>
<li>Pasa todo a un lado: $\frac{P(x)}{Q(x)}\ \ge,\ >,\ \le,\ <\ 0$.</li>
<li>Factoriza numerador y denominador.</li>
<li>Puntos críticos: los ceros de cada factor.</li>
<li>Tabla: signo de cada factor en cada intervalo; el signo total sale multiplicando.</li>
<li>Elige los intervalos. Los ceros del numerador entran si la desigualdad es $\ge$ o $\le$; los del denominador <strong>nunca</strong>.</li>
</ol>
<div class="ej"><p>$\dfrac{x+2}{x-1}\ge0$. Puntos críticos: $-2$ (numerador) y $1$ (denominador).</p>
<div class="tw"><table class="t sg"><thead><tr><th></th><th>$(-\infty,-2)$</th><th>$(-2,1)$</th><th>$(1,+\infty)$</th></tr></thead><tbody>
<tr><td>$x+2$</td>${sg(['-', '+', '+'])}</tr>
<tr><td>$x-1$</td>${sg(['-', '-', '+'])}</tr>
<tr><td>cociente</td>${sg(['+', '-', '+'])}</tr>
</tbody></table></div>
<p>Solución: $(-\infty,-2]\cup(1,+\infty)$. El $-2$ entra (anula el numerador y vale $\ge$); el $1$ no (anula el denominador).</p></div>
<p><strong>Valor absoluto como distancia:</strong> $|x-a|<r\iff a-r<x<a+r$ (estar a menos de $r$ de $a$); $\ |x-a|>r\iff x<a-r$ o $x>a+r$.</p>
<div class="mnemo"><p>Signo de $ax^2+bx+c$ con $a>0$: la parábola sonríe (∪), así que es <strong>negativa solo entre las raíces</strong> y positiva fuera.</p></div>
<div class="key"><p>Estudiar el signo de una función es resolver una inecuación con tabla de signos. Se usa en dominios con raíces, en el signo de las funciones y para saber si un límite $\frac k0$ es $+\infty$ o $-\infty$.</p></div>` },
    ],
    map: { t: 'Ecuaciones e inecuaciones', c: [
      { t: 'Ecuaciones', c: [
        { t: '1er grado: aislar x' },
        { t: '2º grado: fórmula', n: R`$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$; el discriminante decide cuántas hay.` },
        { t: 'Producto = 0', n: R`$A\cdot B=0\iff A=0$ o $B=0$. ¡Factoriza antes!` },
        { t: 'Bicuadradas: t = x²' },
        { t: 'Racionales: comprobar denominadores' },
        { t: 'Irracionales: comprobar soluciones', n: 'Elevar al cuadrado puede crear soluciones falsas.' },
        { t: 'Valor absoluto: A = ±k' }] },
      { t: 'Sistemas', c: [
        { t: 'Compatible determinado: 1 solución' },
        { t: 'Compatible indeterminado: infinitas' },
        { t: 'Incompatible: ninguna', n: 'Sale una contradicción como 0 = 6 (Relación 2 · Modelos, ejercicio 2).' }] },
      { t: 'Inecuaciones', c: [
        { t: 'Intervalos y uniones' },
        { t: 'Negativo: se invierte la desigualdad' },
        { t: 'Tabla de signos', n: 'Factorizar → puntos críticos → signo por intervalos → elegir. Los ceros del denominador nunca entran.' },
        { t: '|x − a| < r: entre a − r y a + r' }] },
      { t: 'Para qué sirven', c: [
        { t: 'Dominio (raíces, logaritmos)' }, { t: 'Cortes con los ejes' }, { t: 'Signo de una función' }, { t: 'Parámetros de continuidad' }] },
    ] },
    cards: [
      { f: 'Fórmula de la ecuación de 2º grado', b: R`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$` },
      { f: R`¿Qué indica el discriminante $\Delta=b^2-4ac$?`, b: R`$\Delta>0$: dos soluciones; $\Delta=0$: una doble; $\Delta<0$: ninguna real.` },
      { f: R`$A\cdot B=0\iff$`, b: R`$A=0$ o $B=0$` },
      { f: '¿Qué pasa con la desigualdad al multiplicar por un número negativo?', b: R`Se invierte: $-2x<6\iff x>-3$.` },
      { f: R`$|x-a|<r$ equivale a…`, b: R`$a-r<x<a+r$`, m: '«Menor que» = «entre»: una sola pieza.' },
      { f: R`$|x-a|>r$ equivale a…`, b: R`$x<a-r$ o $x>a+r$`, m: '«Mayor que» = «fuera»: dos piezas.' },
      { f: 'En una inecuación con fracciones, ¿se incluyen los ceros del denominador?', b: 'Nunca: ahí la expresión no existe.' },
      { f: '¿Por qué hay que comprobar las soluciones de una ecuación con raíces?', b: 'Al elevar al cuadrado pueden aparecer soluciones falsas.' },
      { f: R`Intervalo de $x\ge3$`, b: R`$[3,+\infty)$; con $\infty$ siempre paréntesis.` },
      { f: 'Tipos de sistemas de ecuaciones', b: 'Compatible determinado (1 solución), compatible indeterminado (infinitas) e incompatible (ninguna).' },
      { f: R`Signo de $ax^2+bx+c$ con $a>0$ y raíces $x_1<x_2$`, b: R`Negativo entre las raíces, positivo fuera.`, m: 'Parábola sonriente ∪: solo está por debajo del eje entre las raíces.' },
    ],
    quiz: [
      { q: R`Soluciones de $x^2=3x$`, o: ['$x=3$', R`$x=0$ y $x=3$`, R`$x=\pm\sqrt3$`, '$x=0$'], a: 1, w: R`$x^2-3x=0\Rightarrow x(x-3)=0$. Si divides entre $x$ pierdes $x=0$.` },
      { q: R`Solución de $-2x<6$`, o: ['$x<-3$', '$x>-3$', '$x<3$', '$x>3$'], a: 1, w: 'Al dividir entre −2 se invierte la desigualdad.' },
      { q: R`Solución de $|x-3|<2$`, o: [R`$(1,5)$`, R`$(-\infty,1)\cup(5,+\infty)$`, R`$(-5,-1)$`, R`$(1,3)$`], a: 0 },
      { q: R`Solución de $x^2-5x+6\le0$`, o: [R`$[2,3]$`, R`$(-\infty,2]\cup[3,+\infty)$`, R`$(2,3)$`, R`$\R$`], a: 0, w: 'Parábola hacia arriba: negativa entre las raíces 2 y 3.' },
      { q: R`¿Cuántas soluciones reales tiene $x^2+x+1=0$?`, o: ['Dos', 'Una', 'Ninguna', 'Infinitas'], a: 2, w: R`$\Delta=1-4=-3<0$.` },
      { q: R`Solución de $\dfrac{x+2}{x-1}\ge0$`, o: [R`$(-\infty,-2]\cup(1,+\infty)$`, R`$(-\infty,-2]\cup[1,+\infty)$`, R`$[-2,1)$`, R`$(-2,1)$`], a: 0, w: 'El 1 anula el denominador: nunca entra.' },
      { q: R`Solución de $\sqrt{x+7}=x+1$`, o: [R`$x=2$ y $x=-3$`, '$x=2$', '$x=-3$', 'No tiene'], a: 1, w: R`Al elevar al cuadrado salen $2$ y $-3$, pero $x=-3$ da $\sqrt4=2\neq-2$.` },
      { q: R`El sistema $a-b=1$, $b-a=5$ es…`, o: ['compatible determinado', 'compatible indeterminado', 'incompatible', R`$a=3$, $b=2$`], a: 2, w: R`Sumando las dos ecuaciones: $0=6$. Es el ejercicio 2 de Modelos (Relación 2).` },
    ],
    order: [{ t: 'Inecuación con fracciones', i: [R`Pasar todo a un lado: $\frac{P(x)}{Q(x)}\ge0$`, 'Factorizar numerador y denominador', 'Calcular los puntos críticos (ceros de cada factor)', 'Hacer la tabla de signos por intervalos', 'Elegir los intervalos y decidir los extremos'] }],
    ex: [
      { id: 'e1', set: 'Bases', n: '1', lvl: 1, t: 'Segundo grado', q: R`Resuelve $2x^2-x-3=0$.`,
        s: [rl('Fórmula de la ecuación de 2º grado', R`$ax^2+bx+c=0\;\Rightarrow\;x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$, con $\Delta=b^2-4ac$`) + R`Identificamos: $a=2$, $b=-1$, $c=-3$.`,
          R`Discriminante: $\Delta=(-1)^2-4\cdot2\cdot(-3)=1+24=25>0$: dos soluciones, y $\sqrt{25}=5$.`,
          R`$x=\dfrac{-(-1)\pm5}{2\cdot2}=\dfrac{1\pm5}{4}$.`,
          R`Con $+$: $x=\dfrac{6}{4}=\dfrac32$ (simplificando entre 2). Con $-$: $x=\dfrac{-4}{4}=-1$.`], a: R`$x=\dfrac32$ y $x=-1$` },
      { id: 'e2', set: 'Bases', n: '2', lvl: 1, t: 'Bicuadrada', q: R`Resuelve $x^4-5x^2+4=0$.`,
        s: [rl('Ecuación bicuadrada', R`$ax^4+bx^2+c=0$: con el cambio $t=x^2$ (y $x^4=t^2$) queda una de 2º grado en $t$; al final $x=\pm\sqrt t$ para cada $t\ge0$.`) + R`$t=x^2$: $\;t^2-5t+4=0$.`,
          R`$\Delta=25-16=9$, $\;t=\dfrac{5\pm3}{2}$: $\;t=\dfrac82=4$ y $t=\dfrac22=1$.`,
          R`Deshacemos el cambio: $x^2=4\Rightarrow x=\pm\sqrt4=\pm2$; $\;x^2=1\Rightarrow x=\pm1$.`,
          R`Comprobación con $x=2$: $16-20+4=0$ ✓.`], a: R`$x=-2,\,-1,\,1,\,2$` },
      { id: 'e3', set: 'Bases', n: '3', lvl: 2, t: 'Con una raíz', q: R`Resuelve $\sqrt{x+7}=x+1$.`,
        s: [rl('Ecuaciones con raíces', R`Se aísla la raíz y se elevan los dos miembros al cuadrado. Al elevar pueden aparecer soluciones falsas, así que <strong>siempre</strong> se comprueban en la ecuación original.`) + R`La raíz ya está sola. Elevamos: $\left(\sqrt{x+7}\right)^2=(x+1)^2$.`,
          rl('Cuadrado de una suma', R`$(a+b)^2=a^2+2ab+b^2$`) + R`$x+7=x^2+2x+1$.`,
          R`Pasamos todo a un lado: $0=x^2+2x+1-x-7=x^2+x-6$.`,
          R`$x=\dfrac{-1\pm\sqrt{1+24}}{2}=\dfrac{-1\pm5}{2}$: $\;x=2$ o $x=-3$.`,
          R`Comprobamos $x=2$: $\sqrt{2+7}=\sqrt9=3$ y $2+1=3$ ✓.`,
          R`Comprobamos $x=-3$: $\sqrt{-3+7}=\sqrt4=2$, pero $-3+1=-2$ ✗ (la raíz nunca da negativo): solución falsa.`], a: R`$x=2$` },
      { id: 'e4', set: 'Bases', n: '4', lvl: 2, t: 'Racional', q: R`Resuelve $\dfrac{x^2}{x-2}=\dfrac{4}{x-2}$.`,
        s: [rl('Ecuaciones racionales', R`Se multiplica todo por el denominador común para quitarlo, y al final se descartan las soluciones que anulan algún denominador.`) + R`Multiplicamos por $(x-2)$: $x^2=4$.`,
          R`$x^2=4\Rightarrow x=\pm\sqrt4=\pm2$.`,
          R`$x=2$ anula el denominador ($2-2=0$): no vale. $x=-2$: $\dfrac{4}{-4}=\dfrac{4}{-4}$ ✓.`], a: R`$x=-2$` },
      { id: 'e5', set: 'Bases', n: '5', lvl: 1, t: 'Valor absoluto', q: R`Resuelve $|2x-1|=5$.`,
        s: [rl('Ecuación con valor absoluto', R`$|A|=k$ (con $k\ge0$) $\iff A=k$ o $A=-k$`) + R`Caso 1: $2x-1=5\Rightarrow2x=6\Rightarrow x=3$.`,
          R`Caso 2: $2x-1=-5\Rightarrow2x=-4\Rightarrow x=-2$.`,
          R`Comprobación: $|2\cdot3-1|=|5|=5$ ✓ y $|2\cdot(-2)-1|=|-5|=5$ ✓.`], a: R`$x=3$ y $x=-2$` },
      { id: 'e6', set: 'Bases', n: '6', lvl: 2, t: 'Sistema', q: R`Resuelve el sistema $\;9a-3b=37,\;\;36a-6b=38\;$ (aparece en el ejercicio 5 de Modelos).`,
        s: [rl('Método de reducción', R`Se multiplica una ecuación por un número para que una incógnita tenga el mismo coeficiente en las dos, y se restan para eliminarla.`) + R`Multiplicamos la primera por 2: $18a-6b=74$. Ahora $b$ lleva $-6$ en las dos.`,
          R`Restamos a la segunda: $(36a-6b)-(18a-6b)=38-74$, es decir $36a-18a-6b+6b=-36$, $\;18a=-36$.`,
          R`$a=\dfrac{-36}{18}=-2$.`,
          R`Sustituimos en la primera: $9\cdot(-2)-3b=37\Rightarrow-18-3b=37\Rightarrow-3b=37+18=55\Rightarrow b=-\dfrac{55}{3}$.`,
          R`Comprobación en la segunda: $36\cdot(-2)-6\cdot\left(-\frac{55}3\right)=-72+110=38$ ✓.`], a: R`$a=-2$, $\;b=-\dfrac{55}{3}$` },
      { id: 'e7', set: 'Bases', n: '7', lvl: 1, t: 'Inecuación de 2º grado', q: R`Resuelve $x^2-5x+6\le0$.`,
        s: [rl('Inecuación de 2º grado', R`Se buscan las raíces. Si $a>0$ la parábola mira hacia arriba: es negativa <strong>entre</strong> las raíces y positiva fuera. (Si $a<0$, al revés.)`) + R`Raíces de $x^2-5x+6=0$: $x=\dfrac{5\pm\sqrt{25-24}}{2}=\dfrac{5\pm1}2$, es decir $x=2$ y $x=3$.`,
          R`$a=1>0$: la parábola es $\le0$ entre las raíces, y como es $\le$, las raíces entran.`,
          R`Comprobación con un punto de dentro, $x=2{,}5$: $6{,}25-12{,}5+6=-0{,}25\le0$ ✓.`], a: R`$[2,3]$` },
      { id: 'e8', set: 'Bases', n: '8', lvl: 1, t: 'Para un dominio', q: R`Resuelve $x^2+3x+2\ge0$ (aparece en el dominio del ejercicio 1c de la Relación 1).`,
        s: [rl('Inecuación de 2º grado', R`Con $a>0$: negativa entre las raíces y positiva fuera.`) + R`Raíces: $x=\dfrac{-3\pm\sqrt{9-8}}{2}=\dfrac{-3\pm1}{2}$, es decir $x=-1$ y $x=-2$.`,
          R`$a=1>0$: es $\ge0$ <strong>fuera</strong> de las raíces, y con $\ge$ las raíces entran.`,
          R`Comprobación: $x=0$ (fuera): $2\ge0$ ✓; $x=-1{,}5$ (dentro): $2{,}25-4{,}5+2=-0{,}25<0$, no entra ✓.`], a: R`$(-\infty,-2]\cup[-1,+\infty)$` },
      { id: 'e9', set: 'Bases', n: '9', lvl: 2, t: 'Inecuación racional', q: R`Resuelve $\dfrac{x+2}{x-1}\ge0$.`,
        s: [rl('Inecuación racional', R`Nunca se multiplica por el denominador (puede ser negativo). Se buscan los ceros de arriba y de abajo, se hace la tabla de signos y se aplica la regla de los signos: $\frac{+}{+}=\frac--=+$, $\;\frac{+}{-}=\frac-+=-$.`) + R`Puntos críticos: $x+2=0\Rightarrow x=-2$ (numerador) y $x-1=0\Rightarrow x=1$ (denominador).`,
          R`<div class="tw"><table class="t sg"><thead><tr><th></th><th>$(-\infty,-2)$</th><th>$(-2,1)$</th><th>$(1,+\infty)$</th></tr></thead><tbody><tr><td>$x+2$</td>${sg(['-', '+', '+'])}</tr><tr><td>$x-1$</td>${sg(['-', '-', '+'])}</tr><tr><td>cociente</td>${sg(['+', '-', '+'])}</tr></tbody></table></div>`,
          R`Queremos $\ge0$: los intervalos con $+$. El $-2$ entra (el cociente vale $0$), el $1$ nunca (divide entre $0$).`], a: R`$(-\infty,-2]\cup(1,+\infty)$` },
      { id: 'e10', set: 'Bases', n: '10', lvl: 2, t: 'Signo de una función', q: R`Estudia el signo de $f(x)=\dfrac{x+2}{(x+1)(x-2)}$ (es la función del ejercicio 1a de la Relación 1, ya simplificada).`,
        s: [rl('Signo de un producto o cociente', R`Se halla el signo de cada factor en cada intervalo y se multiplican los signos: un número par de $-$ da $+$, impar da $-$.`) + R`Puntos críticos (ceros de cada factor): $x+2=0\Rightarrow x=-2$; $\;x+1=0\Rightarrow x=-1$; $\;x-2=0\Rightarrow x=2$.`,
          R`Cada factor $x-a$ es negativo a la izquierda de $a$ y positivo a la derecha:`,
          R`<div class="tw"><table class="t sg"><thead><tr><th></th><th>$(-\infty,-2)$</th><th>$(-2,-1)$</th><th>$(-1,2)$</th><th>$(2,+\infty)$</th></tr></thead><tbody><tr><td>$x+2$</td>${sg(['-', '+', '+', '+'])}</tr><tr><td>$x+1$</td>${sg(['-', '-', '+', '+'])}</tr><tr><td>$x-2$</td>${sg(['-', '-', '-', '+'])}</tr><tr><td>$f$</td>${sg(['-', '+', '-', '+'])}</tr></tbody></table></div>`,
          R`Ejemplo de la cuenta: en $(-2,-1)$ hay $\frac{(+)}{(-)(-)}=\frac{+}{+}=+$.`,
          R`En $x=-2$ se anula el numerador: $f(-2)=0$. En $x=-1$ y $x=2$ no existe.`],
        a: R`$f<0$ en $(-\infty,-2)\cup(-1,2)$; $\;f>0$ en $(-2,-1)\cup(2,+\infty)$; $\;f(-2)=0$` },
      { id: 'e11', set: 'Bases', n: '11', lvl: 1, t: 'Valor absoluto (inecuaciones)', q: R`Resuelve $|x-3|<2$ y $|x+1|\ge4$.`,
        s: [rl('Valor absoluto menor que', R`$|A|<k\iff -k<A<k$ (la distancia a 0 es pequeña: «entre»)`) + R`$-2<x-3<2$. Sumamos 3 en los tres lados: $3-2<x<3+2$, es decir $1<x<5$.`,
          rl('Valor absoluto mayor que', R`$|A|\ge k\iff A\ge k$ o $A\le-k$ (la distancia es grande: «fuera»)`) + R`$x+1\ge4\Rightarrow x\ge3$; $\;$ o $\;x+1\le-4\Rightarrow x\le-5$.`],
        a: R`$(1,5)$ y $(-\infty,-5]\cup[3,+\infty)$` },
      { id: 'e12', set: 'Bases', n: '12', lvl: 2, t: 'Otra racional', q: R`Resuelve $\dfrac{x^2-4}{x}<0$.`,
        s: [rl('Diferencia de cuadrados', R`$a^2-b^2=(a-b)(a+b)$`) + R`Factorizamos: $x^2-4=(x-2)(x+2)$, así que $\dfrac{(x-2)(x+2)}{x}$.`,
          rl('Inecuación racional', R`Tabla de signos con todos los ceros de arriba y de abajo.`) + R`Puntos críticos: $-2$, $0$ y $2$.`,
          R`<div class="tw"><table class="t sg"><thead><tr><th></th><th>$(-\infty,-2)$</th><th>$(-2,0)$</th><th>$(0,2)$</th><th>$(2,+\infty)$</th></tr></thead><tbody><tr><td>$x+2$</td>${sg(['-', '+', '+', '+'])}</tr><tr><td>$x-2$</td>${sg(['-', '-', '-', '+'])}</tr><tr><td>$x$</td>${sg(['-', '-', '+', '+'])}</tr><tr><td>cociente</td>${sg(['-', '+', '-', '+'])}</tr></tbody></table></div>`,
          R`Queremos $<0$: los intervalos con $-$. Desigualdad estricta: ningún extremo entra (en $\pm2$ vale $0$, y en $0$ no existe).`], a: R`$(-\infty,-2)\cup(0,2)$` },
    ],
    prac: ['grado2', 'ineqCuad', 'ineqRac', 'absIneq'],
    links: [
      { t: 'Khan Academy · Álgebra 1 (español)', u: 'https://es.khanacademy.org/math/algebra', d: 'Ecuaciones, inecuaciones y sistemas con ejercicios autocorregidos.' },
      { t: 'Vídeos: inecuaciones con tabla de signos', u: 'https://www.youtube.com/results?search_query=inecuaciones+racionales+tabla+de+signos', d: 'Búsqueda de vídeos en español.' },
    ],
  });

  /* ===================================================================== */
  /*  BASES 3 · EXPONENCIALES Y LOGARITMOS                                  */
  /* ===================================================================== */
  T.push({
    id: 'explog', group: 'bases', title: 'Exponenciales y logaritmos', short: 'Exponenciales y logaritmos',
    sheet: R`
# Exponencial $a^x$
- $a>0$, $a\neq1$ · dominio $\R$ · recorrido $(0,+\infty)$: nunca 0 ni negativa
- Pasa por $(0,1)$ · crece si $a>1$, decrece si $0<a<1$ · asíntota $y=0$
- $e=\lim\left(1+\frac1n\right)^n\approx2{,}71828$
# Logaritmo = exponente
$$\log_a x=y\iff a^y=x\qquad(x>0)$$
- $\log_a1=0$ · $\log_a a=1$ · $\log_a a^k=k$ · $a^{\log_a x}=x$
- $\log=\log_{10}$ (Relación 1) · $\ln=\log_e$
- Dominio $(0,+\infty)$ · recorrido $\R$ · pasa por $(1,0)$ · asíntota $x=0$ ($\ln x\to-\infty$ en $0^+$)
- Inversa de $a^x$: $e^{\ln x}=x$, $\ln e^x=x$; gráficas simétricas respecto a $y=x$
? «¿A qué elevo la base para obtener $x$?»: $\log_2 32=5$
# Propiedades
| Producto | $\log(xy)=\log x+\log y$ |
| Cociente | $\log\frac xy=\log x-\log y$ |
| Potencia | $\log x^n=n\log x$ |
| Raíz | $\log\sqrt[n]x=\frac1n\log x$ |
| Cambio de base | $\log_a x=\frac{\ln x}{\ln a}$ |
! $\log(x+y)\neq\log x+\log y$ · $\frac{\log x}{\log y}\neq\log\frac xy$
# Ecuaciones
- Exponencial: aislar y tomar $\ln$: $Ae^{kx}=B\Rightarrow x=\frac1k\ln\frac BA$
- Misma base: igualar exponentes ($3^{x+1}=3^4\Rightarrow x=3$)
- Logarítmica: juntar en un logaritmo, deshacer con la exponencial y **comprobar** que los argumentos son $>0$
# Aplicaciones
- Malthus $N=N_0e^{rt}$: $r=\frac1t\ln\frac{N}{N_0}$ · duplicación $T_2=\frac{\ln2}{r}$
- pH $=-\log[\mathrm{H^+}]$ · absorbancia $A=-\log T$
- En $+\infty$: $\ln x\ll x^p\ll e^x$
`,
    src: 'Repaso desde cero, enlazado con Malthus (Relación 1) y con la absorbancia (TIA)',
    intro: R`Aparecen en el modelo de Malthus, en el modelo logístico, en el número $e$ de los límites… y en química: el pH y la absorbancia $A=-\log T$ son logaritmos.`,
    theory: [
      { t: 'La función exponencial', h: R`
<p>$f(x)=a^x$ con $a>0$ y $a\neq1$:</p>
<ul>
<li>Dominio $\R$; recorrido $(0,+\infty)$: <strong>nunca vale 0 ni es negativa</strong>.</li>
<li>Pasa por $(0,1)$ porque $a^0=1$.</li>
<li>Creciente si $a>1$; decreciente si $0<a<1$.</li>
<li>Asíntota horizontal $y=0$ (por la izquierda si $a>1$).</li>
</ul>
<p>El número $e\approx2{,}71828$ es la base «natural»: $e=\lim_{n\to\infty}\left(1+\frac1n\right)^n$ (Tema 2). Mueve el control para ver cómo cambia $a^x$:</p>
<div data-w="plot" data-id="expa"></div>` },
      { t: 'Logaritmos: qué son', h: R`
<p>$$\log_a x=y\iff a^y=x\qquad(a>0,\ a\neq1,\ x>0)$$</p>
<p><strong>El logaritmo es un exponente:</strong> $\log_2 8=3$ porque $2^3=8$; $\;\log_{10}0{,}001=-3$; $\;\ln e^5=5$.</p>
<p>Notación: $\log x=\log_{10}x$ (decimal) y $\ln x=\log_e x$ (neperiano). En la Relación 1 se indica que $\log$ es en base 10.</p>
<p>Valores fijos: $\log_a1=0$, $\;\log_a a=1$, $\;\log_a a^k=k$, $\;a^{\log_a x}=x$.</p>
<div class="mnemo"><p>El logaritmo pregunta: «¿a qué tengo que elevar la base para obtener $x$?». $\log_2 32$ → ¿2 elevado a qué da 32? → 5.</p></div>` },
      { t: 'Propiedades de los logaritmos', h: R`
<div class="tw"><table class="t"><tbody>
<tr><td>Producto</td><td>$\log(x\,y)=\log x+\log y$</td></tr>
<tr><td>Cociente</td><td>$\log\dfrac xy=\log x-\log y$</td></tr>
<tr><td>Potencia</td><td>$\log x^n=n\log x$</td></tr>
<tr><td>Raíz</td><td>$\log\sqrt[n]x=\dfrac1n\log x$</td></tr>
<tr><td>Cambio de base</td><td>$\log_a x=\dfrac{\ln x}{\ln a}$</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Los logaritmos «bajan un escalón» las operaciones: producto → suma, cociente → resta, potencia → producto.</p></div>
<div class="ojo"><p>$\log(x+y)\neq\log x+\log y$ y $\dfrac{\log x}{\log y}\neq\log\dfrac xy$. Ninguna propiedad dice qué hacer con el logaritmo de una suma.</p></div>` },
      { t: 'La función logaritmo', h: R`
<ul>
<li>$f(x)=\log_a x$: dominio $(0,+\infty)$, recorrido $\R$, pasa por $(1,0)$.</li>
<li>Creciente si $a>1$. Asíntota vertical $x=0$: $\lim_{x\to0^+}\ln x=-\infty$.</li>
<li>Es la <strong>inversa</strong> de $a^x$: $e^{\ln x}=x$ y $\ln(e^x)=x$. Sus gráficas son simétricas respecto a la recta $y=x$.</li>
</ul>
<div data-w="plot" data-id="lnexp"></div>
<p>Crecimiento comparado cuando $x\to+\infty$: $\ln x$ crece muy despacio y $e^x$ muy deprisa. Lo verás en los límites como «jerarquía de infinitos»: $\ln x\ll x^p\ll e^x$.</p>` },
      { t: 'Ecuaciones exponenciales y logarítmicas', h: R`
<p><strong>Exponenciales:</strong> se aísla la potencia y se toman logaritmos.</p>
<p>$$A\,e^{kx}=B\ \Rightarrow\ e^{kx}=\frac BA\ \Rightarrow\ kx=\ln\frac BA\ \Rightarrow\ x=\frac1k\ln\frac BA$$</p>
<p>Si los dos lados se pueden escribir con la misma base, se igualan los exponentes: $3^{x+1}=81=3^4\Rightarrow x=3$.</p>
<p><strong>Logarítmicas:</strong> se juntan en un solo logaritmo con las propiedades y se deshace con la exponencial: $\log x+\log(x-3)=1\Rightarrow\log[x(x-3)]=1\Rightarrow x(x-3)=10$. Después hay que <strong>comprobar</strong> que los argumentos son positivos.</p>` },
      { t: 'Aplicaciones', h: R`
<ul>
<li><strong>Malthus</strong> $N(t)=N_0e^{rt}$: la tasa es $r=\frac1t\ln\frac{N(t)}{N_0}$ y el tiempo de duplicación $T_2=\frac{\ln2}{r}$.</li>
<li><strong>pH</strong> $=-\log[\mathrm{H^+}]$.</li>
<li><strong>Absorbancia</strong> $A=-\log T=\log\frac{P_0}{P}$ (TIA, práctica de UV-Vis).</li>
</ul>
<div class="key"><p>Cuando una magnitud cambia en proporción a sí misma aparece $e^{rt}$; para despejar el tiempo o la tasa se usa $\ln$.</p></div>` },
    ],
    plots: {
      expa: { fns: p => [{ f: x => Math.pow(p.a, x), lbl: 'aˣ' }, { f: x => Math.exp(x), lbl: 'eˣ', c: 2, dash: true }], x: [-4, 4], y: [-1, 8], params: [{ k: 'a', lbl: 'Base $a$', min: 0.2, max: 4, step: 0.05, v: 2 }], ha: [0], alt: 'Exponencial de base a comparada con e elevado a x' },
      lnexp: { fns: [{ f: x => Math.exp(x), lbl: 'eˣ' }, { f: x => Math.log(x), lbl: 'ln x', c: 2 }, { f: x => x, lbl: 'y = x', c: 3, dash: true }], x: [-4, 6], y: [-4, 6], alt: 'e elevado a x y logaritmo neperiano, simétricas respecto a y = x' },
    },
    map: { t: 'Exponenciales y logaritmos', c: [
      { t: 'Exponencial aˣ', c: [
        { t: 'Dominio ℝ, recorrido (0, +∞)' }, { t: 'Pasa por (0, 1)' },
        { t: 'a > 1 crece; 0 < a < 1 decrece' }, { t: 'Asíntota y = 0' },
        { t: 'e ≈ 2,718', n: R`$e=\lim_{n\to\infty}(1+\frac1n)^n$` }] },
      { t: 'Logaritmo', c: [
        { t: 'Es un exponente', n: R`$\log_a x=y\iff a^y=x$` },
        { t: 'log = base 10; ln = base e' },
        { t: 'Dominio (0, +∞)' }, { t: 'Pasa por (1, 0)' }, { t: 'Asíntota x = 0' }] },
      { t: 'Son inversas', n: R`$e^{\ln x}=x$, $\ln(e^x)=x$; gráficas simétricas respecto a $y=x$.` },
      { t: 'Propiedades', c: [
        { t: 'Producto → suma' }, { t: 'Cociente → resta' }, { t: 'Potencia → producto' },
        { t: 'Cambio de base', n: R`$\log_a x=\frac{\ln x}{\ln a}$` },
        { t: 'log(x + y): ¡no tiene propiedad!' }] },
      { t: 'Ecuaciones', c: [
        { t: 'Exponenciales: tomar ln' }, { t: 'Misma base: igualar exponentes' }, { t: 'Logarítmicas: juntar y exponenciar; comprobar' }] },
      { t: 'Aplicaciones', c: [
        { t: 'Malthus N₀e^{rt}', n: R`$r=\frac1t\ln\frac{N}{N_0}$; duplicación $T_2=\frac{\ln2}{r}$.` },
        { t: 'Modelo logístico (Tema 2)' }, { t: 'pH = −log[H⁺]' }, { t: 'Absorbancia A = −log T (TIA)' }] },
    ] },
    cards: [
      { f: R`$\log_a x=y$ significa…`, b: R`$a^y=x$: el logaritmo es el exponente.` },
      { f: R`$\log_a1=\ ?\quad\log_a a=\ ?$`, b: '0 y 1' },
      { f: R`$\log(x\,y)=$`, b: R`$\log x+\log y$` },
      { f: R`$\log\dfrac xy=$`, b: R`$\log x-\log y$` },
      { f: R`$\log x^n=$`, b: R`$n\log x$` },
      { f: R`Cambio de base: $\log_a x=$`, b: R`$\dfrac{\ln x}{\ln a}$` },
      { f: R`Dominio de $\ln x$`, b: R`$(0,+\infty)$, con asíntota vertical $x=0$.` },
      { f: R`Recorrido de $e^x$`, b: R`$(0,+\infty)$: nunca es 0 ni negativa.` },
      { f: R`$e^{\ln x}=\ ?\quad\ln(e^x)=\ ?$`, b: R`$x$ en los dos casos: son funciones inversas.` },
      { f: R`Despeja $x$ en $A\,e^{kx}=B$`, b: R`$x=\dfrac1k\ln\dfrac BA$` },
      { f: 'Tiempo de duplicación en el modelo de Malthus', b: R`$T_2=\dfrac{\ln2}{r}$` },
      { f: R`Valor aproximado de $e$`, b: R`$e\approx2{,}718281828\ldots$`, m: '2,7 y después «1828» dos veces seguidas: 2,7 1828 1828.' },
      { f: R`En la Relación 1, ¿qué significa $\log$?`, b: R`Logaritmo en base 10. El de base $e$ se escribe $\ln$.` },
    ],
    quiz: [
      { q: R`$\log_2 32=$`, o: ['$5$', '$16$', '$6$', R`$\frac15$`], a: 0 },
      { q: R`$\log_4 8=$`, o: ['$2$', R`$\frac32$`, R`$\frac23$`, R`$\frac12$`], a: 1, w: R`$4^{3/2}=(\sqrt4)^3=8$.` },
      { q: R`$\ln(e^3\cdot e^{-5})=$`, o: ['$-2$', '$8$', '$-15$', R`$e^{-2}$`], a: 0 },
      { q: '¿Cuál es FALSA?', o: [R`$\log(xy)=\log x+\log y$`, R`$\log(x+y)=\log x+\log y$`, R`$\log x^3=3\log x$`, R`$\log\frac1x=-\log x$`], a: 1 },
      { q: R`Solución de $e^{2x}=5$`, o: [R`$x=\frac{\ln5}{2}$`, R`$x=\ln\frac52$`, R`$x=\frac52$`, R`$x=2\ln5$`], a: 0 },
      { q: R`Dominio de $f(x)=\ln(x-3)$`, o: ['$x>3$', R`$x\ge3$`, '$x>0$', R`$\R$`], a: 0 },
      { q: R`Solución de $\log x+\log(x-3)=1$`, o: [R`$x=5$ y $x=-2$`, '$x=5$', '$x=-2$', 'No tiene'], a: 1, w: R`$x=-2$ haría negativos los argumentos.` },
      { q: R`Si una muestra transmite el 10 % de la luz ($T=0{,}1$), su absorbancia $A=-\log T$ es…`, o: ['$1$', R`$0{,}1$`, '$-1$', '$10$'], a: 0 },
    ],
    ex: [
      { id: 'l1', set: 'Bases', n: '1', lvl: 1, t: 'Calcular logaritmos', q: R`Calcula sin calculadora: $\log_2 32$, $\;\log_3\frac19$, $\;\log_{10}0{,}001$, $\;\ln e^3$, $\;\log_4 8$.`,
        s: [rl('Definición de logaritmo', R`$\log_a x=y\iff a^y=x$: el logaritmo es el <strong>exponente</strong> al que hay que elevar la base para obtener $x$.`) + R`$2^5=2\cdot2\cdot2\cdot2\cdot2=32\Rightarrow\log_2 32=5$.`,
          rl('Exponente negativo', R`$a^{-n}=\dfrac1{a^n}$`) + R`$\frac19=\frac1{3^2}=3^{-2}\Rightarrow\log_3\frac19=-2$.`,
          R`$0{,}001=\dfrac{1}{1000}=\dfrac1{10^3}=10^{-3}\Rightarrow\log_{10}0{,}001=-3$.`,
          rl('Logaritmo de una potencia de la base', R`$\log_a a^k=k$ (y $\ln=\log_e$)`) + R`$\ln e^3=3$.`,
          R`Escribimos 8 y 4 como potencias de 2: $8=2^3$ y $4=2^2\Rightarrow2=4^{1/2}$. Entonces $8=\left(4^{1/2}\right)^3=4^{3/2}$, y $\log_4 8=\frac32$.`,
          R`(Con cambio de base: $\log_48=\dfrac{\log_28}{\log_24}=\dfrac32$.)`], a: R`$5,\ -2,\ -3,\ 3,\ \frac32$` },
      { id: 'l2', set: 'Bases', n: '2', lvl: 1, t: 'Desarrollar', q: R`Desarrolla $\ln\dfrac{x^2\sqrt y}{z}$.`,
        s: [rl('Logaritmo de un cociente', R`$\ln\dfrac AB=\ln A-\ln B$`) + R`$\ln\dfrac{x^2\sqrt y}{z}=\ln(x^2\sqrt y)-\ln z$.`,
          rl('Logaritmo de un producto', R`$\ln(AB)=\ln A+\ln B$`) + R`$\ln(x^2\sqrt y)=\ln x^2+\ln\sqrt y$.`,
          rl('Logaritmo de una potencia', R`$\ln A^k=k\ln A$, y $\sqrt y=y^{1/2}$`) + R`$\ln x^2=2\ln x$ y $\ln\sqrt y=\ln y^{1/2}=\frac12\ln y$.`,
          R`Juntando: $2\ln x+\frac12\ln y-\ln z$.`], a: R`$2\ln x+\frac12\ln y-\ln z$` },
      { id: 'l3', set: 'Bases', n: '3', lvl: 1, t: 'Agrupar', q: R`Escribe como un solo logaritmo: $2\ln x-\ln(x+1)+\ln3$.`,
        s: [rl('Potencia (al revés)', R`$k\ln A=\ln A^k$`) + R`$2\ln x=\ln x^2$.`,
          rl('Producto (al revés)', R`$\ln A+\ln B=\ln(AB)$`) + R`$\ln x^2+\ln3=\ln(3x^2)$.`,
          rl('Cociente (al revés)', R`$\ln A-\ln B=\ln\dfrac AB$`) + R`$\ln(3x^2)-\ln(x+1)=\ln\dfrac{3x^2}{x+1}$.`], a: R`$\ln\dfrac{3x^2}{x+1}$` },
      { id: 'l4', set: 'Bases', n: '4', lvl: 1, t: 'Misma base', q: R`Resuelve $3^{x+1}=81$.`,
        s: [rl('Igualar bases', R`Si $a^M=a^N$ (con $a>0$, $a\neq1$), entonces $M=N$.`) + R`$81=9\cdot9=3^2\cdot3^2=3^4$, así que $3^{x+1}=3^4$.`,
          R`Igualamos exponentes: $x+1=4\Rightarrow x=4-1=3$.`,
          R`Comprobación: $3^{3+1}=3^4=81$ ✓.`], a: R`$x=3$` },
      { id: 'l5', set: 'Bases', n: '5', lvl: 1, t: 'Tomar logaritmos', q: R`Resuelve $e^{2x}=5$ y $2e^{0{,}3t}=10$.`,
        s: [rl('Despejar un exponente', R`Si $e^{M}=k$ (con $k>0$), tomando $\ln$ en los dos lados: $M=\ln k$, porque $\ln e^M=M$.`) + R`$e^{2x}=5\Rightarrow2x=\ln5$.`,
          R`$x=\dfrac{\ln5}{2}\approx\dfrac{1{,}609}{2}\approx0{,}805$.`,
          R`En la segunda, primero se aísla la exponencial dividiendo entre 2: $e^{0{,}3t}=\dfrac{10}2=5$.`,
          R`$0{,}3t=\ln5\Rightarrow t=\dfrac{\ln5}{0{,}3}\approx\dfrac{1{,}609}{0{,}3}\approx5{,}365$.`], a: R`$x\approx0{,}805$; $\;t\approx5{,}365$` },
      { id: 'l6', set: 'Bases', n: '6', lvl: 2, t: 'Logarítmica', q: R`Resuelve $\log x+\log(x-3)=1$ (base 10).`,
        s: [rl('Logaritmo de un producto (al revés)', R`$\log A+\log B=\log(AB)$`) + R`$\log[x(x-3)]=1$.`,
          rl('Definición de logaritmo', R`$\log A=k\iff A=10^k$`) + R`$x(x-3)=10^1=10$.`,
          R`Operamos: $x^2-3x=10\Rightarrow x^2-3x-10=0$. $\;x=\dfrac{3\pm\sqrt{9+40}}{2}=\dfrac{3\pm7}{2}$: $\;x=5$ o $x=-2$.`,
          R`Los logaritmos solo existen con argumento positivo. Con $x=-2$: $\log(-2)$ no existe: se descarta. Con $x=5$: $\log5+\log2=\log10=1$ ✓.`], a: R`$x=5$` },
      { id: 'l7', set: 'Bases', n: '7', lvl: 2, t: 'Otra logarítmica', q: R`Resuelve $\ln(x+1)-\ln x=\ln2$.`,
        s: [rl('Logaritmo de un cociente (al revés)', R`$\ln A-\ln B=\ln\dfrac AB$`) + R`$\ln\dfrac{x+1}{x}=\ln2$.`,
          rl('Igualdad de logaritmos', R`$\ln A=\ln B\iff A=B$ (con $A,B>0$)`) + R`$\dfrac{x+1}{x}=2$.`,
          R`Multiplicamos por $x$: $x+1=2x\Rightarrow1=2x-x\Rightarrow x=1$.`,
          R`Argumentos positivos: $x+1=2>0$ y $x=1>0$ ✓. Comprobación: $\ln2-\ln1=\ln2-0=\ln2$ ✓.`], a: R`$x=1$` },
      { id: 'l8', set: 'Bases', n: '8', lvl: 1, t: 'Tiempo de duplicación', q: R`Un cultivo crece según $N(t)=N_0e^{rt}$ con $r=0{,}35\ \text{h}^{-1}$. ¿Cuánto tarda en duplicarse?`,
        s: [R`Duplicarse en un tiempo $T$ significa $N(T)=2N_0$: $\;N_0e^{rT}=2N_0$.`,
          R`Dividimos entre $N_0$ (se va): $e^{rT}=2$.`,
          rl('Despejar un exponente', R`$e^M=k\iff M=\ln k$`) + R`$rT=\ln2\Rightarrow T=\dfrac{\ln2}{r}=\dfrac{\ln2}{0{,}35}\approx\dfrac{0{,}693}{0{,}35}\approx1{,}98$ h.`,
          R`Fíjate: el tiempo de duplicación $\frac{\ln2}{r}$ no depende de $N_0$.`], a: R`$\approx1{,}98$ horas` },
      { id: 'l9', set: 'Bases', n: '9', lvl: 2, t: 'Malthus con datos', q: R`Si $N(0)=200$ y $N(4)=1000$ siguiendo Malthus, calcula $r$ y cuándo habrá $5000$ individuos.`,
        s: [rl('Modelo de Malthus', R`$N(t)=N_0e^{rt}$, con $N_0=N(0)$`) + R`$N_0=200$, así que $N(t)=200\,e^{rt}$.`,
          R`Con $N(4)=1000$: $200\,e^{4r}=1000\Rightarrow e^{4r}=\dfrac{1000}{200}=5$.`,
          rl('Despejar un exponente', R`$e^M=k\iff M=\ln k$`) + R`$4r=\ln5\Rightarrow r=\dfrac{\ln5}{4}\approx\dfrac{1{,}609}{4}\approx0{,}402$.`,
          R`$5000$ individuos: $200\,e^{rt}=5000\Rightarrow e^{rt}=25\Rightarrow rt=\ln25$.`,
          rl('Logaritmo de una potencia', R`$\ln A^k=k\ln A$`) + R`$\ln25=\ln5^2=2\ln5$. Entonces $t=\dfrac{2\ln5}{r}=\dfrac{2\ln5}{\ln5/4}=2\cdot4=8$.`], a: R`$r\approx0{,}402$; habrá 5000 en $t=8$` },
      { id: 'l10', set: 'Bases', n: '10', lvl: 1, t: 'Absorbancia', q: R`Una disolución transmite el 25 % de la luz. ¿Cuál es su absorbancia? ¿Y si transmite el 1 %?`,
        s: [rl('Absorbancia', R`$A=-\log T$, con la transmitancia $T$ en tanto por uno (25 % → $0{,}25$)`) + R`$A=-\log0{,}25$.`,
          rl('Logaritmo de un cociente', R`$\log\frac ab=\log a-\log b$`) + R`$0{,}25=\frac14$: $\;\log\frac14=\log1-\log4=0-\log4\approx-0{,}602$. Entonces $A\approx0{,}602$.`,
          R`Con el 1 %: $T=0{,}01=10^{-2}$, y $A=-\log10^{-2}=-(-2)=2$.`], a: R`$A\approx0{,}60$ y $A=2$` },
      { id: 'l11', set: 'Bases', n: '11', lvl: 1, t: 'pH', q: R`Calcula el pH si $[\mathrm{H^+}]=3{,}2\cdot10^{-5}$ M.`,
        s: [rl('pH', R`$\text{pH}=-\log[\mathrm{H^+}]$`) + R`$\text{pH}=-\log(3{,}2\cdot10^{-5})$.`,
          rl('Logaritmo de un producto y de una potencia de 10', R`$\log(AB)=\log A+\log B$ y $\log10^k=k$`) + R`$\log(3{,}2\cdot10^{-5})=\log3{,}2+\log10^{-5}=\log3{,}2-5\approx0{,}505-5=-4{,}495$.`,
          R`$\text{pH}=-(-4{,}495)\approx4{,}49$ (ácido, menor que 7).`], a: R`$\text{pH}\approx4{,}49$` },
    ],
    prac: ['logVal', 'logProp', 'expEq', 'malthus'],
    links: [
      { t: 'Khan Academy · Logaritmos (español)', u: 'https://es.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:logs', d: 'Definición, propiedades y ecuaciones, con práctica autocorregida.' },
      { t: 'Ejercicios de logaritmos (matematicasonline.es)', u: 'https://www.matematicasonline.es/cuartoeso/ejercicios/Logaritmos.pdf', d: 'Hoja de ejercicios con soluciones, nivel 4º ESO.' },
      { t: 'Calculadora gráfica GeoGebra', u: 'https://www.geogebra.org/graphing?lang=es', d: 'Dibuja a^x y log_a(x) con un deslizador para la base.' },
    ],
  });

  /* ===================================================================== */
  /*  BASES 4 · TRIGONOMETRÍA (repaso rápido)                              */
  /* ===================================================================== */
  T.push({
    id: 'trigo', group: 'bases', title: 'Trigonometría', short: 'Trigonometría (repaso)',
    sheet: R`
# Radianes
- $\pi\text{ rad}=180^\circ$ · de grados a radianes: $\times\frac{\pi}{180}$
- 30° $=\frac\pi6$ · 45° $=\frac\pi4$ · 60° $=\frac\pi3$ · 90° $=\frac\pi2$ · 270° $=\frac{3\pi}2$ · 360° $=2\pi$
# Valores notables
| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ | $1$ |
| $\cos$ | $1$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ | $0$ |
| $\tan$ | $0$ | $\frac{\sqrt3}3$ | $1$ | $\sqrt3$ | no existe |
- $\sin^2x+\cos^2x=1$
? Seno: $\frac{\sqrt0}2,\frac{\sqrt1}2,\frac{\sqrt2}2,\frac{\sqrt3}2,\frac{\sqrt4}2$; el coseno, al revés
? Cuadrantes: «**T**odos **S**abemos **T**rigonometría **C**ompleta» (I todas +, II seno, III tangente, IV coseno)
# Gráficas
| | Recorrido | Período | Simetría | Ceros |
|---|---|---|---|---|
| $\sin x$ | $[-1,1]$ | $2\pi$ | impar | $k\pi$ |
| $\cos x$ | $[-1,1]$ | $2\pi$ | par | $\frac\pi2+k\pi$ |
| $\tan x$ | $\R$ | $\pi$ | impar | $k\pi$ |
- Dominio de $\tan$: $\R\setminus\{\frac\pi2+k\pi\}$
- Período de $\sin kx$ y $\cos kx$: $\frac{2\pi}{\lvert k\rvert}$ · de $\tan kx$: $\frac{\pi}{\lvert k\rvert}$
# Ecuaciones ($k\in\Z$)
- $\sin x=0\iff x=k\pi$ · $\cos x=0\iff x=\frac\pi2+k\pi$
- $\cos x=c\Rightarrow x=\pm\arccos c+2k\pi$
- $\sin x=c\Rightarrow x=\arcsin c+2k\pi$ o $x=\pi-\arcsin c+2k\pi$
# Inversas
| | Dominio | Recorrido | Rasgos |
|---|---|---|---|
| $\arcsin$ | $[-1,1]$ | $[-\frac\pi2,\frac\pi2]$ | creciente, impar |
| $\arccos$ | $[-1,1]$ | $[0,\pi]$ | decreciente |
| $\arctan$ | $\R$ | $(-\frac\pi2,\frac\pi2)$ | creciente, asíntotas $y=\pm\frac\pi2$ |
`,
    src: 'Repaso rápido para los ejercicios 1f–1i, 4, 10, 11 y 12 de la Relación 1',
    intro: R`Lo justo para estudiar $\sin$, $\cos$, $\tan$ y sus inversas. En los apuntes se escribe $\sin$ (en muchos libros españoles, $\operatorname{sen}$).`,
    theory: [
      { t: 'Radianes', h: R`
<p>En análisis los ángulos se miden en radianes: $\pi\text{ rad}=180^\circ$. Para pasar de grados a radianes se multiplica por $\frac{\pi}{180}$.</p>
<div class="tw"><table class="t"><thead><tr><th>Grados</th><td>0°</td><td>30°</td><td>45°</td><td>60°</td><td>90°</td><td>180°</td><td>270°</td><td>360°</td></tr></thead><tbody>
<tr><th>Radianes</th><td>$0$</td><td>$\frac\pi6$</td><td>$\frac\pi4$</td><td>$\frac\pi3$</td><td>$\frac\pi2$</td><td>$\pi$</td><td>$\frac{3\pi}2$</td><td>$2\pi$</td></tr>
</tbody></table></div>` },
      { t: 'Seno, coseno y tangente', h: R`
<figure class="fig"><svg viewBox="0 0 330 260" role="img" aria-label="Circunferencia unidad: el punto del ángulo x tiene coordenadas (cos x, sin x)">
<line x1="12" y1="130" x2="262" y2="130" stroke="currentColor" stroke-opacity=".45"/>
<line x1="130" y1="12" x2="130" y2="248" stroke="currentColor" stroke-opacity=".45"/>
<circle cx="130" cy="130" r="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
<line x1="130" y1="130" x2="194.3" y2="53.4" stroke="currentColor" stroke-width="1.5"/>
<line x1="194.3" y1="53.4" x2="194.3" y2="130" class="ac" stroke="currentColor" stroke-width="3"/>
<line x1="130" y1="130" x2="194.3" y2="130" stroke="currentColor" stroke-width="3"/>
<circle cx="194.3" cy="53.4" r="4.5" fill="currentColor"/>
<path d="M152,130 A22,22 0 0 0 144.1,113.1" fill="none" stroke="currentColor" stroke-width="1.2"/>
<text x="158" y="124" font-size="12" fill="currentColor">x</text>
<text x="200" y="96" font-size="12" class="ac" fill="currentColor">sin x</text>
<text x="146" y="147" font-size="12" fill="currentColor">cos x</text>
<text x="200" y="46" font-size="12" fill="currentColor">P = (cos x, sin x)</text>
<text x="233" y="146" font-size="11" fill="currentColor">1</text>
</svg><figcaption>En la circunferencia de radio 1, el punto del ángulo $x$ es $(\cos x,\sin x)$. La tangente es $\tan x=\frac{\sin x}{\cos x}$.</figcaption></figure>
<p>Identidad fundamental: $\sin^2x+\cos^2x=1$.</p>
<div class="tw"><table class="t"><thead><tr><th>$x$</th><th>$0$</th><th>$\frac\pi6$</th><th>$\frac\pi4$</th><th>$\frac\pi3$</th><th>$\frac\pi2$</th></tr></thead><tbody>
<tr><td>$\sin x$</td><td>$0$</td><td>$\frac12$</td><td>$\frac{\sqrt2}2$</td><td>$\frac{\sqrt3}2$</td><td>$1$</td></tr>
<tr><td>$\cos x$</td><td>$1$</td><td>$\frac{\sqrt3}2$</td><td>$\frac{\sqrt2}2$</td><td>$\frac12$</td><td>$0$</td></tr>
<tr><td>$\tan x$</td><td>$0$</td><td>$\frac{\sqrt3}3$</td><td>$1$</td><td>$\sqrt3$</td><td>no existe</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Seno de 0°, 30°, 45°, 60°, 90°: $\frac{\sqrt0}2,\frac{\sqrt1}2,\frac{\sqrt2}2,\frac{\sqrt3}2,\frac{\sqrt4}2$. El coseno es la misma lista al revés.</p></div>
<div class="mnemo"><p>Signos por cuadrantes (I, II, III, IV): «<strong>T</strong>odos <strong>S</strong>abemos <strong>T</strong>rigonometría <strong>C</strong>ompleta» → en el I todas positivas, en el II el seno, en el III la tangente y en el IV el coseno.</p></div>` },
      { t: 'Gráficas, período y paridad', h: R`
<div class="tw"><table class="t"><thead><tr><th></th><th>Dominio</th><th>Recorrido</th><th>Período</th><th>Simetría</th><th>Ceros</th></tr></thead><tbody>
<tr><td>$\sin x$</td><td>$\R$</td><td>$[-1,1]$</td><td>$2\pi$</td><td>impar</td><td>$k\pi$</td></tr>
<tr><td>$\cos x$</td><td>$\R$</td><td>$[-1,1]$</td><td>$2\pi$</td><td>par</td><td>$\frac\pi2+k\pi$</td></tr>
<tr><td>$\tan x$</td><td>$\R\setminus\{\frac\pi2+k\pi\}$</td><td>$\R$</td><td>$\pi$</td><td>impar</td><td>$k\pi$</td></tr>
</tbody></table></div>
<p>Período de $\sin(kx)$ y $\cos(kx)$: $\frac{2\pi}{|k|}$. Período de $\tan(kx)$: $\frac{\pi}{|k|}$.</p>
<div data-w="plot" data-id="sincos"></div>
<div data-w="plot" data-id="tan"></div>` },
      { t: 'Ecuaciones trigonométricas básicas', h: R`
<p>Con $k\in\Z$:</p>
<ul>
<li>$\sin x=0\iff x=k\pi$; $\quad\cos x=0\iff x=\frac\pi2+k\pi$.</li>
<li>$\cos x=\frac12\iff x=\pm\frac\pi3+2k\pi$; $\quad\cos x=-\frac12\iff x=\pm\frac{2\pi}3+2k\pi$.</li>
<li>En general: $\cos x=c\Rightarrow x=\pm\arccos c+2k\pi$; $\;\sin x=c\Rightarrow x=\arcsin c+2k\pi$ o $x=\pi-\arcsin c+2k\pi$.</li>
</ul>` },
      { t: 'Inversas: arcsin, arccos, arctan', h: R`
<p>Para poder invertirlas se restringe el dominio a un trozo donde sean inyectivas:</p>
<div class="tw"><table class="t"><thead><tr><th></th><th>Dominio</th><th>Recorrido</th><th>Monotonía</th><th>Simetría</th></tr></thead><tbody>
<tr><td>$\arcsin x$</td><td>$[-1,1]$</td><td>$[-\frac\pi2,\frac\pi2]$</td><td>creciente</td><td>impar</td></tr>
<tr><td>$\arccos x$</td><td>$[-1,1]$</td><td>$[0,\pi]$</td><td>decreciente</td><td>ninguna</td></tr>
<tr><td>$\arctan x$</td><td>$\R$</td><td>$(-\frac\pi2,\frac\pi2)$</td><td>creciente</td><td>impar; asíntotas $y=\pm\frac\pi2$</td></tr>
</tbody></table></div>
<div data-w="plot" data-id="arcs"></div>` },
    ],
    plots: {
      sincos: { fns: [{ f: Math.sin, lbl: 'sin x' }, { f: Math.cos, lbl: 'cos x', c: 2 }], x: [-2 * Math.PI, 2 * Math.PI], y: [-1.6, 1.6], xpi: true, h: 280, alt: 'Seno y coseno' },
      tan: { fns: [{ f: Math.tan, lbl: 'tan x' }], x: [-2 * Math.PI, 2 * Math.PI], y: [-5, 5], xpi: true, va: [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI], h: 280, alt: 'Tangente con sus asíntotas verticales' },
      arcs: { fns: [{ f: Math.asin, lbl: 'arcsin x' }, { f: Math.acos, lbl: 'arccos x', c: 2 }, { f: Math.atan, lbl: 'arctan x', c: 3 }], x: [-4, 4], y: [-2, 3.5], ha: [Math.PI / 2, -Math.PI / 2], h: 300, alt: 'Arcoseno, arcocoseno y arcotangente' },
    },
    map: { t: 'Trigonometría', c: [
      { t: 'Radianes: π = 180°' },
      { t: 'Circunferencia unidad', c: [
        { t: 'P = (cos x, sin x)' }, { t: 'sin² x + cos² x = 1' }, { t: 'tan x = sin x / cos x' },
        { t: 'Signos por cuadrante', n: '«Todos Sabemos Trigonometría Completa».' }] },
      { t: 'Valores notables', n: R`Seno: $\frac{\sqrt0}2,\frac{\sqrt1}2,\frac{\sqrt2}2,\frac{\sqrt3}2,\frac{\sqrt4}2$.` },
      { t: 'Funciones', c: [
        { t: 'sin: impar, período 2π' }, { t: 'cos: par, período 2π' },
        { t: 'tan: impar, período π, asíntotas', n: R`Asíntotas verticales en $x=\frac\pi2+k\pi$.` },
        { t: 'sin(kx): período 2π/|k|' }] },
      { t: 'Ecuaciones', c: [{ t: 'sin x = 0 ⇔ x = kπ' }, { t: 'cos x = 0 ⇔ x = π/2 + kπ' }] },
      { t: 'Inversas', c: [{ t: 'arcsin: [−1, 1] → [−π/2, π/2]' }, { t: 'arccos: [−1, 1] → [0, π]' }, { t: 'arctan: ℝ → (−π/2, π/2)' }] },
    ] },
    cards: [
      { f: R`$180^\circ$ en radianes`, b: R`$\pi$` },
      { f: R`$\sin^2x+\cos^2x=$`, b: '$1$' },
      { f: R`$\sin\frac\pi6,\ \sin\frac\pi4,\ \sin\frac\pi3$`, b: R`$\frac12,\ \frac{\sqrt2}2,\ \frac{\sqrt3}2$`, m: '√0/2, √1/2, √2/2, √3/2, √4/2 para 0°, 30°, 45°, 60°, 90°.' },
      { f: R`Período de $\sin(kx)$`, b: R`$\dfrac{2\pi}{|k|}$` },
      { f: R`Período de $\tan x$`, b: R`$\pi$` },
      { f: R`¿$\cos x$ es par o impar?`, b: R`Par: $\cos(-x)=\cos x$. Seno y tangente son impares.` },
      { f: R`Ceros de $\cos x$`, b: R`$x=\frac\pi2+k\pi$` },
      { f: R`Recorrido de $\arcsin x$`, b: R`$[-\frac\pi2,\frac\pi2]$` },
      { f: R`Recorrido de $\arccos x$`, b: R`$[0,\pi]$` },
      { f: R`Asíntotas de $\arctan x$`, b: R`Horizontales: $y=\pm\frac\pi2$.` },
      { f: R`Dominio de $\tan x$`, b: R`$\R\setminus\{\frac\pi2+k\pi\}$` },
      { f: 'Signos de las razones por cuadrante', b: 'I: todas +; II: seno +; III: tangente +; IV: coseno +.', m: '«Todos Sabemos Trigonometría Completa».' },
    ],
    quiz: [
      { q: R`$150^\circ$ en radianes es…`, o: [R`$\frac{5\pi}6$`, R`$\frac{3\pi}4$`, R`$\frac{2\pi}3$`, R`$\frac{5\pi}{3}$`], a: 0 },
      { q: R`$\cos\frac{2\pi}3=$`, o: [R`$\frac12$`, R`$-\frac12$`, R`$\frac{\sqrt3}2$`, R`$-\frac{\sqrt3}2$`], a: 1, w: 'Segundo cuadrante: el coseno es negativo.' },
      { q: R`Período de $\cos\frac x2$`, o: [R`$\pi$`, R`$2\pi$`, R`$4\pi$`, R`$\frac\pi2$`], a: 2, w: R`$\frac{2\pi}{1/2}=4\pi$.` },
      { q: R`Soluciones de $\cos x=\frac12$ en $[0,2\pi)$`, o: [R`$\frac\pi3$ y $\frac{5\pi}3$`, R`$\frac\pi6$ y $\frac{5\pi}6$`, R`$\frac\pi3$ y $\frac{2\pi}3$`, R`solo $\frac\pi3$`], a: 0 },
      { q: R`$\arctan1=$`, o: [R`$\frac\pi4$`, R`$\frac\pi2$`, R`$1$`, R`$\frac\pi3$`], a: 0 },
      { q: R`¿Cuál es impar?`, o: [R`$\cos x$`, R`$\sin x$`, R`$x^2$`, R`$\cos x+1$`], a: 1 },
    ],
    ex: [
      { id: 't1', set: 'Bases', n: '1', lvl: 1, t: 'Grados y radianes', q: R`Pasa $150^\circ$ a radianes y $\frac{5\pi}4$ a grados.`,
        s: [rl('Grados ↔ radianes', R`$180^\circ=\pi$ rad. Grados → radianes: $\cdot\dfrac{\pi}{180}$. Radianes → grados: $\cdot\dfrac{180}{\pi}$.`) + R`$150\cdot\dfrac{\pi}{180}=\dfrac{150\pi}{180}$.`,
          R`Simplificamos $\frac{150}{180}$ entre 30: $\dfrac{5}{6}$. Queda $\dfrac{5\pi}{6}$ rad.`,
          R`$\dfrac{5\pi}4\cdot\dfrac{180}{\pi}=\dfrac{5\cdot180}{4}$ (el $\pi$ se tacha) $=5\cdot45=225^\circ$.`], a: R`$\frac{5\pi}6$ rad y $225^\circ$` },
      { id: 't2', set: 'Bases', n: '2', lvl: 1, t: 'Valores', q: R`Calcula $\sin\frac{5\pi}6$, $\;\cos\frac{2\pi}3$ y $\;\tan\frac{3\pi}4$.`,
        s: [rl('Reducción al primer cuadrante (II cuadrante)', R`$\sin(\pi-\alpha)=\sin\alpha$, $\;\cos(\pi-\alpha)=-\cos\alpha$, $\;\tan(\pi-\alpha)=-\tan\alpha$. En el II cuadrante solo el seno es positivo.`) + R`$\frac{5\pi}6=\pi-\frac\pi6$: $\;\sin\frac{5\pi}6=\sin\frac\pi6=\frac12$.`,
          R`$\frac{2\pi}3=\pi-\frac\pi3$: $\;\cos\frac{2\pi}3=-\cos\frac\pi3=-\frac12$.`,
          R`$\frac{3\pi}4=\pi-\frac\pi4$: $\;\tan\frac{3\pi}4=-\tan\frac\pi4=-1$.`], a: R`$\frac12,\ -\frac12,\ -1$` },
      { id: 't3', set: 'Bases', n: '3', lvl: 1, t: 'Ecuación básica', q: R`Resuelve $\cos x=\frac12$ en $[0,2\pi)$ y da la solución general.`,
        s: [rl('Ecuación «coseno = k»', R`Si $\cos\alpha=k$, las soluciones son $x=\pm\alpha+2k\pi$: el coseno vale lo mismo en $\alpha$ y en $-\alpha$ (simétrico respecto al eje X).`) + R`Ángulo conocido: $\cos\frac\pi3=\frac12$, así que $\alpha=\frac\pi3$.`,
          R`El coseno es positivo en los cuadrantes I y IV. En $[0,2\pi)$: $x=\frac\pi3$ y $x=2\pi-\frac\pi3=\frac{6\pi}3-\frac\pi3=\frac{5\pi}3$.`,
          R`General: $x=\pm\frac\pi3+2k\pi$, $k\in\Z$ (el coseno tiene período $2\pi$).`], a: R`$\frac\pi3,\ \frac{5\pi}3$; $\;x=\pm\frac\pi3+2k\pi$` },
      { id: 't4', set: 'Bases', n: '4', lvl: 2, t: 'Para el dominio de 1i', q: R`Resuelve $4\cos^2x-1=0$.`,
        s: [R`Despejamos: $4\cos^2x=1\Rightarrow\cos^2x=\frac14$.`,
          R`Raíz cuadrada con los dos signos: $\cos x=\pm\sqrt{\tfrac14}=\pm\frac12$.`,
          rl('Ecuación «coseno = k»', R`$\cos\alpha=k\Rightarrow x=\pm\alpha+2k\pi$`) + R`$\cos x=\frac12$: $\alpha=\frac\pi3$, $\;x=\pm\frac\pi3+2k\pi$.`,
          R`$\cos x=-\frac12$: $\cos\frac{2\pi}3=-\frac12$ (reducción: $-\cos\frac\pi3$), así que $x=\pm\frac{2\pi}3+2k\pi$.`,
          R`Las cuatro familias están separadas por $\pi$: $\frac{2\pi}3=-\frac\pi3+\pi$ y $-\frac{2\pi}3=\frac\pi3-\pi$. Juntas: $x=\pm\frac\pi3+k\pi$.`], a: R`$x=\pm\frac\pi3+k\pi$, $k\in\Z$` },
      { id: 't5', set: 'Bases', n: '5', lvl: 1, t: 'Períodos', q: R`Calcula el período de $\sin2x$, $\;\cos\frac x3$ y $\;\tan4x$.`,
        s: [rl('Período de seno, coseno y tangente', R`$\sin$ y $\cos$ tienen período $2\pi$, la $\tan$ tiene $\pi$. Multiplicar la $x$ por $b$ divide el período entre $|b|$: $T=\dfrac{2\pi}{|b|}$ (o $\dfrac{\pi}{|b|}$ para la tangente).`) + R`$\sin2x$: $b=2$, $\;T=\frac{2\pi}{2}=\pi$.`,
          R`$\cos\frac x3$: $b=\frac13$, $\;T=\dfrac{2\pi}{1/3}=2\pi\cdot3=6\pi$.`,
          R`$\tan4x$: $b=4$, $\;T=\dfrac{\pi}{4}$.`], a: R`$\pi$, $\;6\pi$, $\;\frac\pi4$` },
      { id: 't6', set: 'Bases', n: '6', lvl: 1, t: 'Funciones inversas', q: R`Calcula $\arcsin\frac12$, $\;\arccos(-1)$, $\;\arctan1$ y $\;\arccos\frac{\sqrt2}2$.`,
        s: [rl('Funciones trigonométricas inversas', R`$\arcsin y$ es el ángulo de $\left[-\frac\pi2,\frac\pi2\right]$ cuyo seno es $y$; $\;\arccos y$, el de $[0,\pi]$ cuyo coseno es $y$; $\;\arctan y$, el de $\left(-\frac\pi2,\frac\pi2\right)$ cuya tangente es $y$.`) + R`$\sin\frac\pi6=\frac12$ y $\frac\pi6\in\left[-\frac\pi2,\frac\pi2\right]$: $\;\arcsin\frac12=\frac\pi6$.`,
          R`$\cos\pi=-1$ y $\pi\in[0,\pi]$: $\;\arccos(-1)=\pi$.`,
          R`$\tan\frac\pi4=\frac{\sin\pi/4}{\cos\pi/4}=1$ y $\frac\pi4\in\left(-\frac\pi2,\frac\pi2\right)$: $\;\arctan1=\frac\pi4$.`,
          R`$\cos\frac\pi4=\frac{\sqrt2}2$ y $\frac\pi4\in[0,\pi]$: $\;\arccos\frac{\sqrt2}2=\frac\pi4$.`], a: R`$\frac\pi6,\ \pi,\ \frac\pi4,\ \frac\pi4$` },
    ],
    prac: ['gradRad', 'trigVal'],
    links: [
      { t: 'Khan Academy · Trigonometría (español)', u: 'https://es.khanacademy.org/math/trigonometry', d: 'Circunferencia unidad, gráficas e inversas.' },
      { t: 'GeoGebra: dibuja sin(kx) con un deslizador', u: 'https://www.geogebra.org/graphing?lang=es', d: 'Escribe sin(k x) y mueve k para ver cómo cambia el período.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 1 · FUNCIONES (Relación 1)                                       */
  /* ===================================================================== */
  const r1c = x => Math.sqrt(x * x + 3 * x + 2) - Math.sqrt(x * x - 3 * x + 2);
  T.push({
    id: 'funciones', group: 'temario', title: 'Tema 1 · Funciones', short: 'Tema 1 · Funciones',
    sheet: R`
# Dominio
| Si aparece | Condición |
|---|---|
| $\frac PQ$ | $Q\neq0$ |
| raíz de índice par $\sqrt{g}$ | $g\ge0$ ($g>0$ si está en un denominador) |
| $\log g$ | $g>0$ |
| $\tan g$ | $\cos g\neq0$ |
| $\arcsin g$, $\arccos g$ | $-1\le g\le1$ |
| polinomio, $e^g$, $\sin$, $\cos$, $\arctan$, raíz impar | ninguna |
- Varias condiciones → **intersección** · se calcula **antes** de simplificar
# Cortes, signo y monotonía
- Eje X: $f(x)=0$ · eje Y: $(0,f(0))$, como mucho uno
- El signo solo cambia en ceros o en puntos fuera del dominio (tabla de signos)
- Si $g$ crece: $g+k$, $kg$ ($k>0$), $e^g$ y $\ln g$ crecen; $-g$ y $\frac1g$ decrecen
- Composición: misma monotonía → creciente; distinta → decreciente
# Simetría y período
- **Par** $f(-x)=f(x)$: simétrica respecto al eje Y ($x^2$, $\cos x$, $|x|$)
- **Impar** $f(-x)=-f(x)$: respecto al origen ($x^3$, $\sin x$, $\frac1x$)
? Se multiplican como signos: par = +, impar = −. Cualquier función de $x^2$ es par
- Periódica: $f(x+T)=f(x)$ · $\sin kx$: $\frac{2\pi}{\lvert k\rvert}$ · $\sin(x^2)$ **no** es periódica
# Operaciones, composición e inversa
- $f\pm g$, $fg$: $\Dom f\cap\Dom g$ · $\frac fg$: además $g\neq0$
- $(f\circ g)(x)=f(g(x))$: primero $g$ · dominio: $x\in\Dom g$ y $g(x)\in\Dom f$ · $f\circ g\neq g\circ f$
- Inversa (solo si $f$ es inyectiva): $y=f(x)$ → despejar $x$ → intercambiar $x\leftrightarrow y$
- $\Dom f^{-1}=\Rec f$ · gráficas simétricas respecto a $y=x$ · $e^x\leftrightarrow\ln x$
- A trozos: cada fórmula en su intervalo; estudiar aparte los puntos de cambio
# Catálogo
| Función | Dominio | Recorrido | Rasgo |
|---|---|---|---|
| $mx+n$ | $\R$ | $\R$ | pendiente $m$ |
| $ax^2+bx+c$ | $\R$ | desde el vértice | $x_v=-\frac b{2a}$, ∪ si $a>0$ |
| $\frac1x$ | $\R\setminus\{0\}$ | $\R\setminus\{0\}$ | impar, asíntotas $x=0$ e $y=0$ |
| $\sqrt x$ | $[0,\infty)$ | $[0,\infty)$ | creciente |
| $a^x$ | $\R$ | $(0,\infty)$ | por $(0,1)$, asíntota $y=0$ |
| $\log_a x$ | $(0,\infty)$ | $\R$ | por $(1,0)$, asíntota $x=0$ |
# Modelo de Malthus
$$N(t)=N_0e^{rt}\qquad r=r_n-r_m$$
- $e^r$: crecimiento intrínseco · $r>0$ crece, $r<0$ decrece
> ¿Datos malthusianos? Calcula $r$ con dos y predice el tercero; o comprueba que $\frac{N(t+h)}{N(t)}$ es constante
`,
    src: 'Temario de la asignatura (Tema 1) y Relación 1 completa (16 ejercicios)',
    intro: R`Dominio, recorrido, funciones elementales, crecimiento, simetría, periodicidad, operaciones, composición e inversa, y el modelo de Malthus. Las asíntotas se calculan en el Tema 2 y la monotonía con derivadas en el Tema 3; aquí se leen de la gráfica.`,
    theory: [
      { t: 'Qué es una función', h: R`
<p>Una función $f$ asigna a cada $x$ de un conjunto (el <strong>dominio</strong>) un <strong>único</strong> valor $f(x)$. Su gráfica son los puntos $(x,f(x))$: una recta vertical la corta como mucho una vez.</p>
<ul><li><strong>Dominio</strong> $\Dom f$: los $x$ para los que se puede calcular $f(x)$.</li>
<li><strong>Recorrido</strong> (o imagen) $\Rec f$: los valores que toma $f$.</li></ul>` },
      { t: 'Cómo calcular el dominio', h: R`
<div class="tw"><table class="t"><thead><tr><th>Si aparece…</th><th>Condición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Polinomio</td><td>ninguna</td><td>$x^3-2x$: $\R$</td></tr>
<tr><td>Cociente $\frac PQ$</td><td>$Q(x)\neq0$</td><td>$\frac1{x-2}$: $\R\setminus\{2\}$</td></tr>
<tr><td>Raíz de índice par $\sqrt{g}$</td><td>$g(x)\ge0$</td><td>$\sqrt{x-1}$: $[1,+\infty)$</td></tr>
<tr><td>Raíz par en un denominador</td><td>$g(x)>0$</td><td>$\frac1{\sqrt{x}}$: $(0,+\infty)$</td></tr>
<tr><td>Logaritmo $\log g$</td><td>$g(x)>0$</td><td>$\ln(x+3)$: $(-3,+\infty)$</td></tr>
<tr><td>$\tan g$</td><td>$\cos g\neq0$</td><td>$\tan x$: $x\neq\frac\pi2+k\pi$</td></tr>
<tr><td>$\arcsin g$, $\arccos g$</td><td>$-1\le g\le1$</td><td>$\arcsin(2x)$: $[-\frac12,\frac12]$</td></tr>
<tr><td>$e^g$, $\sin$, $\cos$, $\arctan$, raíz impar</td><td>ninguna</td><td>$\sqrt[3]{x-2}$: $\R$</td></tr>
</tbody></table></div>
<p>Si hay varias condiciones, el dominio es la <strong>intersección</strong> de todas.</p>` },
      { t: 'Cortes, signo y monotonía', h: R`
<ul>
<li><strong>Eje X:</strong> resolver $f(x)=0$. <strong>Eje Y:</strong> calcular $f(0)$ si $0\in\Dom f$ (como mucho hay un corte con el eje Y).</li>
<li><strong>Signo:</strong> tabla de signos (ver «Ecuaciones e inecuaciones»). En una función continua, el signo solo puede cambiar en un cero o en un punto fuera del dominio.</li>
<li><strong>Monotonía:</strong> $f$ es creciente en un intervalo si $x_1<x_2\Rightarrow f(x_1)<f(x_2)$, y decreciente si $f(x_1)>f(x_2)$. Donde cambia hay un máximo o un mínimo relativo. Con derivadas (Tema 3) se estudia el signo de $f'$; de momento se usa la gráfica y estas reglas:</li>
</ul>
<div class="key"><ul style="margin:0">
<li>Si $g$ crece: $g+k$ y $k\cdot g$ (con $k>0$) crecen; $-g$ decrece.</li>
<li>$e^{g}$ y $\ln g$ tienen la misma monotonía que $g$; $\frac1g$ tiene la contraria (en tramos donde $g$ no cambia de signo).</li>
<li>Composición: creciente∘creciente y decreciente∘decreciente son crecientes; si se mezclan, decreciente.</li>
</ul></div>` },
      { t: 'Simetría y periodicidad', h: R`
<ul>
<li><strong>Par:</strong> $f(-x)=f(x)$ → simétrica respecto al eje Y. Ejemplos: $x^2$, $\cos x$, $|x|$.</li>
<li><strong>Impar:</strong> $f(-x)=-f(x)$ → simétrica respecto al origen. Ejemplos: $x^3$, $\sin x$, $\frac1x$.</li>
<li>Cómo comprobarlo: calcula $f(-x)$ y compáralo con $f(x)$ y con $-f(x)$. Para descartar basta un contraejemplo numérico.</li>
<li>Reglas: par·par = par; impar·impar = par; par·impar = impar. Y cualquier función de $x^2$ (o de $|x|$) es par: $\sin(x^2)$ es par.</li>
</ul>
<div class="mnemo"><p>Se multiplica como los signos: par = +, impar = −. Así (impar)·(impar) = (−)(−) = + = par.</p></div>
<p><strong>Periódica</strong> de período $T$: $f(x+T)=f(x)$ para todo $x$. $\sin$ y $\cos$: $2\pi$; $\tan$: $\pi$; $\sin(kx)$: $\frac{2\pi}{|k|}$. Funciones como $\sin(x^2)$ o $\frac{1}{\cos x\,(x^2+1)}$ <strong>no</strong> son periódicas: el $x^2$ rompe la repetición.</p>` },
      { t: 'Operaciones y composición', h: R`
<ul>
<li>$(f\pm g)(x)=f(x)\pm g(x)$ y $(f\cdot g)(x)=f(x)\,g(x)$: dominio $\Dom f\cap\Dom g$.</li>
<li>$\left(\frac fg\right)(x)=\frac{f(x)}{g(x)}$: dominio $\Dom f\cap\Dom g$ quitando los ceros de $g$.</li>
<li><strong>Composición</strong> $(f\circ g)(x)=f(g(x))$: primero se aplica $g$ y al resultado $f$. Dominio: $x\in\Dom g$ y $g(x)\in\Dom f$. En general $f\circ g\neq g\circ f$.</li>
</ul>
<div class="mnemo"><p>$f\circ g$ se lee «$f$ después de $g$»: se calcula de dentro hacia fuera.</p></div>
<div class="ojo"><p>El dominio se calcula <strong>antes</strong> de simplificar. Si $g$ no existe en un punto, tampoco $f+g$, $f\cdot g$, $f/g$ ni $f\circ g$, aunque la expresión simplificada sí «funcione» ahí.</p></div>` },
      { t: 'Función inversa', h: R`
<ul>
<li>$f^{-1}$ deshace lo que hace $f$: $f^{-1}(f(x))=x$. Solo existe si $f$ es <strong>inyectiva</strong> (cada valor se alcanza una sola vez; una recta horizontal corta la gráfica como mucho una vez).</li>
<li>Cálculo: (1) escribe $y=f(x)$; (2) despeja $x$; (3) intercambia $x$ e $y$.</li>
<li>$\Dom f^{-1}=\Rec f$ y $\Rec f^{-1}=\Dom f$. Las gráficas son simétricas respecto a la recta $y=x$.</li>
<li>Parejas conocidas: $e^x\leftrightarrow\ln x$; $\;x^3\leftrightarrow\sqrt[3]x$; $\;\dfrac{ax+b}{cx+d}\leftrightarrow\dfrac{-dx+b}{cx-a}$.</li>
</ul>
<div data-w="plot" data-id="inv"></div>` },
      { t: 'Funciones a trozos', h: R`
<p>Cada fórmula vale solo en su intervalo. El dominio es la unión de los intervalos (¡puede haber huecos!, como en el ejercicio 5c). Se estudia cada trozo por separado y después los puntos de cambio, que es donde suele haber saltos.</p>
<p>El valor absoluto es una función a trozos: $|x|=x$ si $x\ge0$ y $|x|=-x$ si $x<0$.</p>` },
      { t: 'Catálogo de funciones elementales', h: R`
<div class="tw"><table class="t"><thead><tr><th>Función</th><th>Dominio</th><th>Recorrido</th><th>Rasgos</th></tr></thead><tbody>
<tr><td>Lineal $mx+n$</td><td>$\R$</td><td>$\R$ ($m\neq0$)</td><td>Recta de pendiente $m$; crece si $m>0$</td></tr>
<tr><td>Cuadrática $ax^2+bx+c$</td><td>$\R$</td><td>desde/hasta el vértice</td><td>Parábola; vértice en $x_v=-\frac{b}{2a}$; ∪ si $a>0$</td></tr>
<tr><td>$\frac1x$</td><td>$\R\setminus\{0\}$</td><td>$\R\setminus\{0\}$</td><td>Hipérbola, impar, asíntotas $x=0$ e $y=0$</td></tr>
<tr><td>$\sqrt x$</td><td>$[0,+\infty)$</td><td>$[0,+\infty)$</td><td>Creciente</td></tr>
<tr><td>$a^x$</td><td>$\R$</td><td>$(0,+\infty)$</td><td>Pasa por $(0,1)$; asíntota $y=0$</td></tr>
<tr><td>$\log_a x$</td><td>$(0,+\infty)$</td><td>$\R$</td><td>Pasa por $(1,0)$; asíntota $x=0$</td></tr>
<tr><td>$\sin x$, $\cos x$</td><td>$\R$</td><td>$[-1,1]$</td><td>Período $2\pi$</td></tr>
<tr><td>$\tan x$</td><td>$x\neq\frac\pi2+k\pi$</td><td>$\R$</td><td>Período $\pi$</td></tr>
<tr><td>$|x|$</td><td>$\R$</td><td>$[0,+\infty)$</td><td>Par, en forma de V</td></tr>
</tbody></table></div>
<p>Juega con los coeficientes de la parábola:</p>
<div data-w="plot" data-id="parab"></div>` },
      { t: 'Modelo de Malthus', h: R`
<p>La tasa de crecimiento depende solo del número de individuos y de las tasas de natalidad $r_n$ y mortalidad $r_m$. Con $r=r_n-r_m$:</p>
<p>$$N(t)=N_0\,e^{rt},\qquad N_0=N(0)$$</p>
<ul><li>$e^r$ es el <strong>crecimiento intrínseco</strong>: el factor por el que se multiplica la población en cada unidad de tiempo.</li>
<li>$r>0$ (más natalidad que mortalidad): $e^r>1$ y la población crece exponencialmente. $r<0$: decrece exponencialmente.</li></ul>
<div class="key"><p>¿Son unos datos malthusianos? Calcula $r$ con dos de ellos y comprueba si el modelo predice el tercero. Equivalente: en intervalos de tiempo iguales, el cociente $\frac{N(t+h)}{N(t)}$ debe ser siempre el mismo.</p></div>
<div data-w="plot" data-id="malthus"></div>` },
    ],
    plots: {
      inv: { fns: [{ f: x => x * x * x, lbl: 'f(x) = x³' }, { f: x => Math.cbrt(x), lbl: 'f⁻¹(x) = ∛x', c: 2 }, { f: x => x, lbl: 'y = x', c: 3, dash: true }], x: [-3, 3], y: [-3, 3], h: 320, alt: 'x al cubo y su inversa, simétricas respecto a y = x' },
      parab: { fns: p => [{ f: x => p.a * x * x + p.b * x + p.c, lbl: 'f(x)' }], x: [-6, 6], y: [-8, 8], params: [{ k: 'a', lbl: '$a$', min: -2, max: 2, step: 0.1, v: 1 }, { k: 'b', lbl: '$b$', min: -5, max: 5, step: 0.5, v: -2 }, { k: 'c', lbl: '$c$', min: -6, max: 6, step: 0.5, v: -3 }], alt: 'Parábola con coeficientes ajustables' },
      malthus: { fns: p => [{ f: t => p.N0 * Math.exp(p.r * t), lbl: 'N(t)' }], x: [0, 10], y: p => [0, Math.max(200, p.N0 * Math.exp(Math.max(p.r, 0) * 10) * 1.05)], params: [{ k: 'N0', lbl: '$N_0$', min: 10, max: 200, step: 10, v: 100 }, { k: 'r', lbl: '$r$', min: -0.5, max: 0.5, step: 0.01, v: 0.2 }], xl: 't', alt: 'Modelo de Malthus con N0 y r ajustables' },
    },
    map: { t: 'Funciones', n: 'Pulsa cada rama para ver la regla o el ejemplo.', c: [
      { t: 'Dominio', c: [
        { t: 'Denominador ≠ 0' }, { t: 'Raíz par: radicando ≥ 0' }, { t: 'Logaritmo: argumento > 0' }, { t: 'tan: cos ≠ 0' },
        { t: 'Varias condiciones: intersección' }] },
      { t: 'Recorrido (imagen)' },
      { t: 'Gráfica', c: [
        { t: 'Cortes con los ejes', n: R`Eje X: $f(x)=0$. Eje Y: $f(0)$.` },
        { t: 'Signo', n: 'Tabla de signos con ceros y puntos fuera del dominio.' },
        { t: 'Monotonía y extremos', n: 'Con la gráfica o reglas de composición; con derivadas en el Tema 3.' },
        { t: 'Asíntotas (Tema 2)' }] },
      { t: 'Simetría', c: [
        { t: 'Par: f(−x) = f(x)', n: 'Simétrica respecto al eje Y. Ej.: x², cos x, sin(x²).' },
        { t: 'Impar: f(−x) = −f(x)', n: 'Simétrica respecto al origen. Ej.: x³, sin x, x|x|.' },
        { t: 'Reglas de los signos', n: 'par·par = par, impar·impar = par, par·impar = impar.' }] },
      { t: 'Periodicidad', c: [{ t: 'sin, cos: 2π' }, { t: 'tan: π' }, { t: 'sin(kx): 2π/|k|' }, { t: 'x² rompe la periodicidad' }] },
      { t: 'Operaciones', c: [
        { t: 'Suma, producto: intersección' }, { t: 'Cociente: además g ≠ 0' },
        { t: 'Composición f∘g', n: R`$f(g(x))$; dominio: $x\in\Dom g$ y $g(x)\in\Dom f$.` },
        { t: 'Inversa', n: 'Inyectiva → despejar x → intercambiar. Simétrica respecto a y = x.' }] },
      { t: 'Funciones elementales', c: [{ t: 'Lineal y cuadrática' }, { t: 'Racionales (1/x)' }, { t: 'Exponencial y logarítmica' }, { t: 'Trigonométricas e inversas' }, { t: 'A trozos y valor absoluto' }] },
      { t: 'Modelos', c: [{ t: 'Malthus N₀e^{rt}', n: R`$r=r_n-r_m$; crece si $r>0$.` }, { t: 'Logístico (Tema 2)' }] },
    ] },
    cards: [
      { f: R`Dominio de un cociente $\dfrac{P}{Q}$`, b: R`Donde $Q(x)\neq0$.` },
      { f: R`Dominio de $\sqrt{g(x)}$`, b: R`Donde $g(x)\ge0$.` },
      { f: R`Dominio de $\ln g(x)$`, b: R`Donde $g(x)>0$.` },
      { f: R`Dominio de $\dfrac{1}{\sqrt{g(x)}}$`, b: R`Donde $g(x)>0$ (estricto).` },
      { f: 'Función par', b: R`$f(-x)=f(x)$: simétrica respecto al eje Y.`, m: 'Par como x²: el espejo es el eje Y.' },
      { f: 'Función impar', b: R`$f(-x)=-f(x)$: simétrica respecto al origen.`, m: 'Impar como x³: gira 180° alrededor del origen.' },
      { f: 'par · impar =', b: 'impar', m: 'Multiplica como los signos: par = +, impar = −.' },
      { f: R`¿Es periódica $\sin(x^2)$?`, b: 'No. Es par, pero el x² rompe la periodicidad (los ceros √(kπ) se van juntando).' },
      { f: R`Período de $\sin2x$`, b: R`$\pi$` },
      { f: R`Dominio de $f\circ g$`, b: R`$x\in\Dom g$ y $g(x)\in\Dom f$.` },
      { f: R`¿Qué significa $f\circ g$?`, b: R`$f(g(x))$: primero $g$, después $f$.`, m: '«f después de g»: de dentro hacia fuera.' },
      { f: 'Pasos para calcular la inversa', b: R`1) $y=f(x)$; 2) despejar $x$; 3) intercambiar $x\leftrightarrow y$.` },
      { f: R`$\Dom f^{-1}=$`, b: R`$\Rec f$` },
      { f: R`Relación entre las gráficas de $f$ y $f^{-1}$`, b: R`Simétricas respecto a la recta $y=x$.` },
      { f: R`Vértice de $ax^2+bx+c$`, b: R`$x_v=-\dfrac{b}{2a}$` },
      { f: 'Modelo de Malthus', b: R`$N(t)=N_0e^{rt}$ con $r=r_n-r_m$ (natalidad − mortalidad).` },
      { f: '¿Cuándo crece una población malthusiana?', b: R`Si $r>0$ (es decir, $e^r>1$). Decrece si $r<0$.` },
      { f: 'Corte con el eje Y', b: R`$(0,f(0))$ si $0\in\Dom f$; como mucho uno.` },
    ],
    quiz: [
      { q: R`Dominio de $f(x)=\dfrac1{x^2-4}$`, o: [R`$\R\setminus\{2\}$`, R`$\R\setminus\{-2,2\}$`, R`$(-2,2)$`, R`$\R$`], a: 1 },
      { q: R`Dominio de $\sqrt{x^2+3x+2}$`, o: [R`$(-\infty,-2]\cup[-1,+\infty)$`, R`$[-2,-1]$`, R`$\R$`, R`$(-2,-1)$`], a: 0 },
      { q: R`$f(x)=x|x|$ es…`, o: ['par', 'impar', 'ni par ni impar', 'periódica'], a: 1, w: R`$f(-x)=(-x)|-x|=-x|x|=-f(x)$.` },
      { q: R`$g(x)=\cos(-3x)$ es…`, o: ['impar', 'par', 'ni par ni impar', 'no está definida en 0'], a: 1 },
      { q: R`Período de $\cos\frac x2$`, o: [R`$\pi$`, R`$2\pi$`, R`$4\pi$`, R`$\frac\pi2$`], a: 2 },
      { q: R`Si $f(x)=x^2$ y $g(x)=x+1$, $(f\circ g)(x)=$`, o: [R`$x^2+1$`, R`$(x+1)^2$`, R`$x^3+x^2$`, R`$2x+1$`], a: 1 },
      { q: R`La inversa de $f(x)=e^x$ es…`, o: [R`$\frac1{e^x}$`, R`$\ln x$`, R`$e^{-x}$`, R`$\log_{10}x$`], a: 1 },
      { q: R`Recorrido de $f(x)=e^{2x}$`, o: [R`$\R$`, R`$(0,+\infty)$`, R`$[1,+\infty)$`, R`$(-\infty,0)$`], a: 1 },
      { q: R`$r(x)=\dfrac{x|x|}{1+|x|}$ es…`, o: ['par', 'impar', 'ni par ni impar', 'constante'], a: 1 },
      { q: R`Para que exista $f^{-1}$, $f$ debe ser…`, o: ['par', 'continua', 'inyectiva', 'periódica'], a: 2 },
      { q: R`Datos: $N(0)=100$, $N(2)=400$, $N(6)=1200$. ¿Son malthusianos?`, o: [R`Sí, con $r=\ln2$`, R`No: con $r=\ln2$ debería ser $N(6)=6400$`, R`Sí, con $r=\ln3$`, 'No se puede saber'], a: 1 },
      { q: R`$\Dom(f/g)$ es…`, o: [R`$\Dom f\cap\Dom g$`, R`$\Dom f\cap\Dom g$ sin los ceros de $g$`, R`$\Dom f\cup\Dom g$`, R`$\Dom g$`], a: 1 },
    ],
    order: [{ t: 'Estudio de una función (orden recomendado)', i: ['Dominio', 'Simetría y periodicidad', 'Cortes con los ejes', 'Signo (tabla de signos)', 'Asíntotas (Tema 2)', 'Monotonía y extremos', 'Dibujar la gráfica'] }],
    match: [{ t: 'Función y propiedad', p: [[R`$e^x$`, R`Recorrido $(0,+\infty)$`], [R`$\ln x$`, R`Asíntota vertical $x=0$`], [R`$\tan x$`, R`Período $\pi$`], [R`$\arctan x$`, R`Asíntotas $y=\pm\frac\pi2$`], [R`$\frac1x$`, 'Impar, hipérbola'], [R`$\cos x$`, R`Par, período $2\pi$`]] }],
    ex: [
      { id: '1a', set: 'Relación 1', n: '1a', lvl: 3, t: 'Estudio de una función racional',
        q: R`Estudia dominio, cortes con los ejes, signo, monotonía, simetría y periodicidad de $f(x)=\dfrac{x^2+5x+6}{x^3+2x^2-5x-6}$ y esboza su gráfica.`,
        hint: R`Factoriza primero numerador y denominador (Ruffini con $x=-1$ en el denominador).`,
        s: [rl('Ecuación de 2º grado', R`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$, y $ax^2+bx+c=a(x-x_1)(x-x_2)$`) + R`<strong>Factorizar el numerador.</strong> $x^2+5x+6=0$: $\;x=\dfrac{-5\pm\sqrt{25-24}}{2}=\dfrac{-5\pm1}{2}$, es decir $x=-2$ y $x=-3$. Así $x^2+5x+6=(x+2)(x+3)$.`,
          rl('Ruffini', R`Si $P(a)=0$, se divide $P$ entre $(x-a)$; las raíces enteras dividen al término independiente.`) + R`<strong>Factorizar el denominador.</strong> $P(-1)=-1+2+5-6=0$, así que $(x+1)$ es factor. Ruffini con $-1$ sobre $1,\,2,\,-5,\,-6$ da $1,\,1,\,-6$ y resto $0$: $\;(x+1)(x^2+x-6)$. Y $x^2+x-6=0\Rightarrow x=\frac{-1\pm5}2=2,\,-3$. Total: $(x+1)(x-2)(x+3)$.`,
          RL.dom + R`<strong>Dominio.</strong> El denominador $(x+1)(x-2)(x+3)$ se anula en $x=-1$, $2$, $-3$: $\;\Dom f=\R\setminus\{-3,-1,2\}$.`,
          R`<strong>Simplificar.</strong> $f(x)=\dfrac{(x+2)(x+3)}{(x+1)(x-2)(x+3)}=\dfrac{x+2}{(x+1)(x-2)}$ para $x\neq-3$ (en $x=-3$ la original no existe).`,
          RL.cortes + R`Eje X: $x+2=0\Rightarrow x=-2$ ✓ (está en el dominio) $\Rightarrow(-2,0)$. El $-3$ anulaba el numerador original, pero no está en el dominio. Eje Y: $f(0)=\dfrac{0+0+6}{0+0-0-6}=\dfrac6{-6}=-1\Rightarrow(0,-1)$.`,
          RL.signo + R`Puntos: $-3$, $-2$, $-1$, $2$. Con $f=\frac{x+2}{(x+1)(x-2)}$:`,
          R`<div class="tw"><table class="t sg"><thead><tr><th></th><th>$(-\infty,-3)$</th><th>$(-3,-2)$</th><th>$(-2,-1)$</th><th>$(-1,2)$</th><th>$(2,+\infty)$</th></tr></thead><tbody><tr><td>$x+2$</td>${sg(['-', '-', '+', '+', '+'])}</tr><tr><td>$x+1$</td>${sg(['-', '-', '-', '+', '+'])}</tr><tr><td>$x-2$</td>${sg(['-', '-', '-', '-', '+'])}</tr><tr><td>$f$</td>${sg(['-', '-', '+', '-', '+'])}</tr></tbody></table></div>`,
          RL.sim + R`$f(4)=\dfrac{6}{5\cdot2}=\dfrac35$ y $f(-4)=\dfrac{-2}{(-3)(-6)}=-\dfrac{2}{18}=-\dfrac19$. Como $-\frac19\neq\frac35$ y $-\frac19\neq-\frac35$: ni par ni impar. (Además el dominio no es simétrico: está el $-2$… y falta el $2$.)`,
          RL.per + R`Es racional: no es periódica.`,
          RL.cociente + R`<strong>Monotonía</strong> (Tema 3). Con $f=\dfrac{x+2}{x^2-x-2}$: $\;u=x+2$, $u'=1$; $\;v=x^2-x-2$, $v'=2x-1$.`,
          R`$f'(x)=\dfrac{1\cdot(x^2-x-2)-(x+2)(2x-1)}{(x^2-x-2)^2}$. Desarrollamos $(x+2)(2x-1)=2x^2-x+4x-2=2x^2+3x-2$.`,
          R`Numerador: $x^2-x-2-2x^2-3x+2=-x^2-4x=-x(x+4)$. Así $f'(x)=\dfrac{-x(x+4)}{(x+1)^2(x-2)^2}$.`,
          RL.mono + R`El denominador es un cuadrado ($>0$). $-x(x+4)$ es una parábola hacia abajo con raíces $-4$ y $0$: positiva entre ellas. Crece en $(-4,-3)\cup(-3,-1)\cup(-1,0)$; decrece en $(-\infty,-4)\cup(0,2)\cup(2,+\infty)$.`,
          R`Mínimo relativo en $x=-4$: $f(-4)=-\frac19$. Máximo relativo en $x=0$: $f(0)=-1$.`,
          RL.av + R`En $x=-1$: $f\to\frac{1}{0\cdot(-3)}$, $\infty$. En $x=2$: $\frac{4}{3\cdot0}$, $\infty$. Verticales $x=-1$ y $x=2$.`,
          RL.ah + R`Grado de arriba 1 < grado de abajo 2: $y=0$.`,
          R`<strong>Agujero en $x=-3$</strong>: el límite existe, $\lim_{x\to-3}\frac{x+2}{(x+1)(x-2)}=\frac{-1}{(-2)(-5)}=-\frac1{10}$, pero $f(-3)$ no: discontinuidad evitable en $\left(-3,-\frac1{10}\right)$.`],
        a: R`$\Dom f=\R\setminus\{-3,-1,2\}$; corta en $(-2,0)$ y $(0,-1)$; sin simetría; agujero en $x=-3$.`,
        plot: { fns: [{ f: x => (x * x + 5 * x + 6) / (x ** 3 + 2 * x * x - 5 * x - 6), lbl: 'f(x)' }], x: [-7, 6], y: [-3, 3], va: [-1, 2], ha: [0], pts: [[-3, -0.1, true, 'agujero'], [-4, -1 / 9, false, 'mín'], [0, -1, false, 'máx'], [-2, 0, false]] } },
      { id: '1b', set: 'Relación 1', n: '1b', lvl: 3, t: 'Racional con asíntota oblicua',
        q: R`Estudia $f(x)=\dfrac{5x^3+6}{2x^2-4x}$ (dominio, cortes, signo, monotonía, simetría, periodicidad) y esboza su gráfica.`,
        s: [RL.dom + R`<strong>Dominio.</strong> Factor común: $2x^2-4x=2x(x-2)$, que vale $0$ si $x=0$ o $x=2$. $\;\Dom f=\R\setminus\{0,2\}$.`,
          RL.cortes + R`Eje X: $5x^3+6=0\Rightarrow x^3=-\frac65\Rightarrow x=-\sqrt[3]{6/5}\approx-1{,}063$ (la raíz cúbica de un negativo existe). Eje Y: no hay, porque $0\notin\Dom f$.`,
          RL.signo + R`Numerador $5x^3+6$: negativo si $x<-1{,}063$, positivo después. Denominador $2x(x-2)$: parábola hacia arriba, negativa entre $0$ y $2$.`,
          R`<div class="tw"><table class="t sg"><thead><tr><th></th><th>$(-\infty;-1{,}063)$</th><th>$(-1{,}063;0)$</th><th>$(0,2)$</th><th>$(2,+\infty)$</th></tr></thead><tbody><tr><td>$5x^3+6$</td>${sg(['-', '+', '+', '+'])}</tr><tr><td>$2x(x-2)$</td>${sg(['+', '+', '-', '+'])}</tr><tr><td>$f$</td>${sg(['-', '+', '-', '+'])}</tr></tbody></table></div>`,
          RL.sim + R`$f(-x)=\dfrac{5(-x)^3+6}{2(-x)^2-4(-x)}=\dfrac{-5x^3+6}{2x^2+4x}$, que no es $f(x)$ ni $-f(x)$. Además el dominio no es simétrico (falta el $2$ pero no el $-2$). Ninguna. Racional: no periódica.`,
          RL.cociente + R`<strong>Monotonía.</strong> $u=5x^3+6$, $u'=15x^2$; $\;v=2x^2-4x$, $v'=4x-4$.`,
          R`Numerador de $f'$: $15x^2(2x^2-4x)-(5x^3+6)(4x-4)=(30x^4-60x^3)-(20x^4-20x^3+24x-24)=10x^4-40x^3-24x+24$.`,
          R`$f'(x)=\dfrac{10x^4-40x^3-24x+24}{(2x^2-4x)^2}$. El denominador es positivo; el numerador (grado 4, sin raíces sencillas) se anula numéricamente en $x\approx0{,}637$ y $x\approx4{,}108$.`,
          RL.mono + R`Crece en $(-\infty,0)\cup(0;0{,}637)$ y en $(4{,}108;+\infty)$; decrece en $(0{,}637;2)\cup(2;4{,}108)$. Máximo relativo $\approx(0{,}637;\,-4{,}20)$ y mínimo relativo $\approx(4{,}108;\,20{,}36)$.`,
          RL.av + R`En $x=0$ y $x=2$ el numerador vale $6$ y $46$ (no $0$): asíntotas verticales $x=0$ y $x=2$.`,
          RL.ao + R`Grado 3 arriba y 2 abajo: oblicua. División: $\frac{5x^3}{2x^2}=\frac52x$; $\;\frac52x(2x^2-4x)=5x^3-10x^2$; resto parcial $10x^2+6$. $\;\frac{10x^2}{2x^2}=5$; $\;5(2x^2-4x)=10x^2-20x$; resto $20x+6$.`,
          R`$5x^3+6=(2x^2-4x)\left(\tfrac52x+5\right)+20x+6$, así que $f(x)=\frac52x+5+\frac{20x+6}{2x^2-4x}$ y el último término $\to0$. Oblicua: $y=\frac52x+5$.`],
        a: R`$\Dom f=\R\setminus\{0,2\}$; corte en $x\approx-1{,}063$; asíntotas $x=0$, $x=2$ e $y=\frac52x+5$.`,
        plot: { fns: [{ f: x => (5 * x ** 3 + 6) / (2 * x * x - 4 * x), lbl: 'f(x)' }], x: [-6, 8], y: [-30, 45], va: [0, 2], ob: [[2.5, 5]], pts: [[0.6373, -4.1996, false, 'máx'], [4.1076, 20.36, false, 'mín'], [-1.0627, 0, false]] } },
      { id: '1c', set: 'Relación 1', n: '1c', lvl: 3, t: 'Diferencia de raíces',
        q: R`Estudia $f(x)=\sqrt{x^2+3x+2}-\sqrt{x^2-3x+2}$.`,
        hint: R`Cada raíz pone una condición; el dominio es la intersección. Para la simetría, calcula $f(-x)$.`,
        s: [RL.dom + R`<strong>Primera raíz:</strong> $x^2+3x+2\ge0$. Raíces $x=\frac{-3\pm1}2=-1,\,-2$; parábola hacia arriba, $\ge0$ fuera: $x\le-2$ o $x\ge-1$.`,
          R`<strong>Segunda raíz:</strong> $x^2-3x+2\ge0$. Raíces $x=\frac{3\pm1}2=1,\,2$; $\ge0$ fuera: $x\le1$ o $x\ge2$.`,
          R`<strong>Intersección</strong> (las dos a la vez): $\Dom f=(-\infty,-2]\cup[-1,1]\cup[2,+\infty)$.`,
          RL.sim + R`$f(-x)=\sqrt{x^2-3x+2}-\sqrt{x^2+3x+2}=-\left(\sqrt{x^2+3x+2}-\sqrt{x^2-3x+2}\right)=-f(x)$, y el dominio es simétrico: <strong>impar</strong>. No es periódica.`,
          RL.cortes + R`$f(x)=0\iff\sqrt{x^2+3x+2}=\sqrt{x^2-3x+2}$. Elevando al cuadrado: $x^2+3x+2=x^2-3x+2\iff6x=0\iff x=0$. Único corte: $(0,0)$ (también es el corte con el eje Y).`,
          R`<strong>Signo.</strong> La raíz cuadrada es creciente, así que $f(x)>0\iff x^2+3x+2>x^2-3x+2\iff6x>0\iff x>0$. Negativa si $x<0$, positiva si $x>0$ (dentro del dominio).`,
          RL.cadena + R`<strong>Monotonía.</strong> $\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$: $\;f'(x)=\dfrac{2x+3}{2\sqrt{x^2+3x+2}}-\dfrac{2x-3}{2\sqrt{x^2-3x+2}}$.`,
          RL.mono + R`Evaluando, $f'(0)=\frac{3}{2\sqrt2}+\frac{3}{2\sqrt2}>0$ y $f'$ no se anula en $(-1,1)$: creciente en $[-1,1]$. En $x=3$: $f'(3)\approx-0{,}05<0$, y no se anula en $(2,+\infty)$: decreciente. Por ser impar, $f'$ es par: también decrece en $(-\infty,-2]$.`,
          R`Valores en los bordes: $f(1)=\sqrt6-0=\sqrt6$, $\;f(2)=\sqrt{12}-0=2\sqrt3$, y por imparidad $f(-1)=-\sqrt6$, $f(-2)=-2\sqrt3$.`,
          RL.conj + R`<strong>Asíntotas.</strong> $f(x)=\dfrac{(x^2+3x+2)-(x^2-3x+2)}{\sqrt{x^2+3x+2}+\sqrt{x^2-3x+2}}=\dfrac{6x}{\sqrt{x^2+3x+2}+\sqrt{x^2-3x+2}}$.`,
          RL.linf + R`Para $x\to+\infty$, cada raíz se comporta como $\sqrt{x^2}=x$: $\;\dfrac{6x}{x+x}=\dfrac{6x}{2x}=3$. Horizontal $y=3$ en $+\infty$ y, por ser impar, $y=-3$ en $-\infty$.`],
        a: R`Impar; $\Dom f=(-\infty,-2]\cup[-1,1]\cup[2,+\infty)$; corte $(0,0)$; asíntotas $y=\pm3$.`,
        plot: { fns: [{ f: r1c, lbl: 'f(x)' }], x: [-8, 8], y: [-4, 4], ha: [3, -3], pts: [[0, 0, false], [-2, -2 * Math.sqrt(3), false], [-1, -Math.sqrt(6), false], [1, Math.sqrt(6), false], [2, 2 * Math.sqrt(3), false]] } },
      { id: '1d', set: 'Relación 1', n: '1d', lvl: 3, t: 'Inversa de la anterior',
        q: R`Estudia $f(x)=\dfrac{1}{\sqrt{x^2+3x+2}-\sqrt{x^2-3x+2}}$.`,
        hint: 'Es 1 dividido entre la función del apartado 1c: aprovecha lo que ya sabes de ella.',
        s: [R`Llamamos $g$ a la función de 1c: $f=\dfrac1g$.`,
          RL.dom + R`El de $g$ quitando donde $g=0$ (denominador), que es $x=0$: $\;(-\infty,-2]\cup[-1,0)\cup(0,1]\cup[2,+\infty)$.`,
          RL.sim + R`$f(-x)=\dfrac1{g(-x)}=\dfrac{1}{-g(x)}=-f(x)$: <strong>impar</strong>.`,
          RL.cortes + R`$\frac1g=0$ nunca (un cociente solo vale 0 si el numerador es 0, y aquí es 1). Y $x=0$ no está en el dominio. Sin cortes.`,
          R`<strong>Signo.</strong> $\frac1g$ tiene el mismo signo que $g$: negativa si $x<0$, positiva si $x>0$.`,
          rl('Monotonía de 1/g', R`Si $g$ no cambia de signo en un intervalo, $\frac1g$ tiene la monotonía contraria: $\left(\frac1g\right)'=-\dfrac{g'}{g^2}$, con el signo opuesto a $g'$.`) + R`$g$ crece en $[-1,1]$ → $f$ decrece en $[-1,0)$ y en $(0,1]$. $g$ decrece en $(-\infty,-2]$ y $[2,+\infty)$ → $f$ crece ahí.`,
          RL.av + R`$x\to0^+$: $g\to0^+$, $f=\frac1{0^+}\to+\infty$; $\;x\to0^-$: $f\to-\infty$. Vertical $x=0$.`,
          RL.ah + R`$g\to3$ en $+\infty$, así que $f\to\frac13$; y $f\to-\frac13$ en $-\infty$.`,
          R`Valores: $f(\pm1)=\pm\frac1{\sqrt6}=\pm\frac{\sqrt6}{6}\approx\pm0{,}41$; $\;f(\pm2)=\pm\frac1{2\sqrt3}=\pm\frac{\sqrt3}{6}\approx\pm0{,}29$.`],
        a: R`Impar; sin cortes; asíntotas $x=0$ e $y=\pm\frac13$.`,
        plot: { fns: [{ f: x => 1 / r1c(x), lbl: 'f(x)' }], x: [-8, 8], y: [-2, 2], va: [0], ha: [1 / 3, -1 / 3], pts: [[-2, -1 / (2 * Math.sqrt(3)), false], [2, 1 / (2 * Math.sqrt(3)), false], [-1, -1 / Math.sqrt(6), false], [1, 1 / Math.sqrt(6), false]] } },
      { id: '1e', set: 'Relación 1', n: '1e', lvl: 2, t: 'Una campana',
        q: R`Estudia $f(x)=\dfrac{2}{e^{x^2+1}}$.`,
        s: [rl('Exponente negativo', R`$\dfrac1{a^n}=a^{-n}$`) + R`Reescribimos: $f(x)=2e^{-(x^2+1)}$.`,
          RL.dom + R`$e^{x^2+1}>0$ siempre (la exponencial nunca vale 0): $\Dom f=\R$.`,
          RL.sim + R`$f(-x)=2e^{-((-x)^2+1)}=2e^{-(x^2+1)}=f(x)$: <strong>par</strong>. No periódica.`,
          RL.cortes + R`Eje X: $2e^{-(x^2+1)}=0$ no tiene solución. Eje Y: $f(0)=2e^{-1}=\frac2e\approx0{,}736$.`,
          R`<strong>Signo:</strong> $2>0$ y $e^{(\cdot)}>0$: positiva en todo $\R$.`,
          RL.cadena + R`<strong>Monotonía.</strong> $(e^u)'=e^u\,u'$ con $u=-(x^2+1)$, $u'=-2x$: $\;f'(x)=2e^{-(x^2+1)}\cdot(-2x)=-4x\,e^{-(x^2+1)}$.`,
          RL.mono + R`La exponencial es positiva, así que el signo de $f'$ es el de $-4x$: $+$ si $x<0$, $-$ si $x>0$. Crece en $(-\infty,0)$, decrece en $(0,+\infty)$: máximo absoluto en $\left(0,\frac2e\right)$.`,
          RL.ah + R`$x\to\pm\infty$: $-(x^2+1)\to-\infty$ y $e^{-\infty}=0$, así que $f\to0$: $y=0$.`,
          R`<strong>Recorrido:</strong> va de $0$ (sin tocarlo) hasta el máximo $\frac2e$: $\left(0,\frac2e\right]$.`],
        a: R`Par, positiva, máximo $(0,\frac2e)$, asíntota $y=0$.`,
        plot: { fns: [{ f: x => 2 / Math.exp(x * x + 1), lbl: 'f(x)' }], x: [-4, 4], y: [-0.2, 1], ha: [0], pts: [[0, 2 / Math.E, false, 'máx']] } },
      { id: '1f', set: 'Relación 1', n: '1f', lvl: 3, t: 'Coseno en el denominador',
        q: R`Estudia $f(x)=\dfrac{1}{\cos(x)\,(x^2+1)}$.`,
        s: [RL.dom + R`$x^2+1\ge1$ nunca es 0, así que solo hay que pedir $\cos x\neq0$. El coseno se anula en $\frac\pi2+k\pi$: $\;\Dom f=\R\setminus\left\{\frac\pi2+k\pi,\ k\in\Z\right\}$.`,
          RL.sim + R`$\cos(-x)=\cos x$ (el coseno es par) y $(-x)^2+1=x^2+1$: $f(-x)=f(x)$, <strong>par</strong>.`,
          RL.cortes + R`Eje X: el numerador es $1\neq0$: ninguno. Eje Y: $f(0)=\dfrac{1}{\cos0\cdot1}=\dfrac11=1$.`,
          R`<strong>Signo:</strong> $x^2+1>0$, así que el signo es el de $\cos x$: positiva en $\left(-\frac\pi2+2k\pi,\frac\pi2+2k\pi\right)$ y negativa en $\left(\frac\pi2+2k\pi,\frac{3\pi}2+2k\pi\right)$.`,
          RL.per + R`$f(x+2\pi)=\dfrac{1}{\cos x\,\big((x+2\pi)^2+1\big)}\neq f(x)$, porque $x^2+1$ cambia: no es periódica. Las ramas se aplastan al alejarse de 0.`,
          RL.av + R`En cada $x=\frac\pi2+k\pi$ el denominador $\to0$ y el numerador es 1: asíntota vertical.`,
          RL.cociente + R`<strong>Monotonía.</strong> $f=\frac1v$ con $v=\cos x\,(x^2+1)$; por el producto, $v'=-\sin x\,(x^2+1)+2x\cos x$. $\;f'=-\dfrac{v'}{v^2}=\dfrac{\sin x\,(x^2+1)-2x\cos x}{\cos^2x\,(x^2+1)^2}$.`,
          RL.mono + R`En $\left(-\frac\pi2,\frac\pi2\right)$, $f'=0$ en $x=0$ y, numéricamente, en $x\approx\pm0{,}768$. Máximo relativo en $(0,1)$ y mínimos en $x\approx\pm0{,}768$, con $f\approx0{,}874$.`],
        a: R`Par, no periódica, $\Dom f=\R\setminus\{\frac\pi2+k\pi\}$, $f(0)=1$.`,
        plot: { fns: [{ f: x => 1 / (Math.cos(x) * (x * x + 1)), lbl: 'f(x)' }], x: [-3 * Math.PI, 3 * Math.PI], y: [-2.5, 2.5], xpi: true, va: [-2.5 * Math.PI, -1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI, 2.5 * Math.PI], pts: [[0, 1, false]] } },
      { id: '1g', set: 'Relación 1', n: '1g', lvl: 3, t: 'Seno y coseno de x²',
        q: R`Estudia $f(x)=\dfrac{\sin(x^2)}{\cos(x^2+1)}$.`,
        s: [RL.dom + R`$\cos(x^2+1)\neq0\iff x^2+1\neq\frac\pi2+k\pi\iff x^2\neq\frac\pi2-1+k\pi$.`,
          R`Como $x^2\ge0$, solo cuentan los $k$ con $\frac\pi2-1+k\pi\ge0$, es decir $k\ge0$. Se excluyen $x=\pm\sqrt{\frac\pi2-1+k\pi}$: $\;\pm0{,}756;\ \pm1{,}927;\ \pm2{,}618;\dots$`,
          RL.sim + R`$(-x)^2=x^2$, así que $f(-x)=f(x)$: <strong>par</strong>. No es periódica (los puntos excluidos están cada vez más juntos).`,
          RL.cortes + R`$\sin(x^2)=0\iff x^2=k\pi$ ($k\ge0$) $\iff x=\pm\sqrt{k\pi}$: $\;x=0,\ \pm1{,}772,\ \pm2{,}507,\dots$ Eje Y: $f(0)=\frac{\sin0}{\cos1}=0$, el $(0,0)$.`,
          RL.cociente + R`<strong>Monotonía.</strong> $u=\sin(x^2)$, $u'=2x\cos(x^2)$; $\;v=\cos(x^2+1)$, $v'=-2x\sin(x^2+1)$ (cadena).`,
          R`$f'=\dfrac{2x\cos(x^2)\cos(x^2+1)+2x\sin(x^2)\sin(x^2+1)}{\cos^2(x^2+1)}=\dfrac{2x\big[\cos(x^2)\cos(x^2+1)+\sin(x^2)\sin(x^2+1)\big]}{\cos^2(x^2+1)}$.`,
          rl('Coseno de una resta', R`$\cos A\cos B+\sin A\sin B=\cos(A-B)$`) + R`El corchete es $\cos\big(x^2-(x^2+1)\big)=\cos(-1)=\cos1\approx0{,}54>0$. Así $f'(x)=\dfrac{2x\cos1}{\cos^2(x^2+1)}$.`,
          RL.mono + R`El signo de $f'$ es el de $x$: decreciente en cada intervalo del dominio con $x<0$ y creciente en cada uno con $x>0$. En $(0,0)$ hay un mínimo relativo.`,
          R`<strong>Signo</strong> para $x>0$ (y simétrico): positiva en $(0;\,0{,}756)$, negativa en $(0{,}756;\,1{,}772)$, positiva en $(1{,}772;\,1{,}927)$… cambia en cada cero y en cada asíntota, cada vez más rápido.`],
        a: R`Par, no periódica; ceros en $\pm\sqrt{k\pi}$; asíntotas verticales en $\pm\sqrt{\frac\pi2-1+k\pi}$; decrece si $x<0$ y crece si $x>0$.`,
        plot: { fns: [{ f: x => Math.sin(x * x) / Math.cos(x * x + 1), lbl: 'f(x)' }], x: [-3.4, 3.4], y: [-4, 4], va: [-3.1616, -2.6180, -1.9268, -0.7555, 0.7555, 1.9268, 2.6180, 3.1616] } },
      { id: '1h', set: 'Relación 1', n: '1h', lvl: 3, t: 'Coseno amortiguado',
        q: R`Estudia $f(x)=\cos(x^2-2)\,e^{-x^2}$.`,
        s: [RL.dom + R`Producto de un coseno y una exponencial, que existen siempre: $\Dom f=\R$.`,
          RL.sim + R`Todo depende de $x^2$: $f(-x)=f(x)$, <strong>par</strong>. No periódica ($e^{-x^2}$ no se repite).`,
          RL.cortes + R`Eje Y: $f(0)=\cos(-2)\cdot e^0=\cos2\approx-0{,}416$.`,
          R`Eje X: $e^{-x^2}>0$, así que $f=0\iff\cos(x^2-2)=0\iff x^2-2=\frac\pi2+k\pi\iff x^2=2+\frac\pi2+k\pi$.`,
          R`Hace falta $x^2\ge0$: sirve $k\ge-1$ ($k=-1$ da $2-\frac\pi2\approx0{,}43$). $\;x=\pm\sqrt{2-\frac\pi2}\approx\pm0{,}655$, $\;\pm\sqrt{2+\frac\pi2}\approx\pm1{,}890$, $\;\pm\sqrt{2+\frac{3\pi}2}\approx\pm2{,}591$…`,
          R`<strong>Signo:</strong> el de $\cos(x^2-2)$. Negativa en $(-0{,}655;\,0{,}655)$ (en $0$ vale $\cos2<0$), positiva en $(0{,}655;\,1{,}890)$, y alternando (simétrico en $x<0$).`,
          rl('Asíntota por acotación', R`Si $|f(x)|\le g(x)$ y $g\to0$, entonces $f\to0$. Y $|\cos(\cdot)|\le1$.`) + R`$|f(x)|\le e^{-x^2}\to0$ cuando $x\to\pm\infty$: asíntota horizontal $y=0$.`,
          RL.producto + R`<strong>Extremos.</strong> $\big(\cos(x^2-2)\big)'=-2x\sin(x^2-2)$ y $\big(e^{-x^2}\big)'=-2x\,e^{-x^2}$. $\;f'=-2x\sin(x^2-2)e^{-x^2}-2x\cos(x^2-2)e^{-x^2}=-2x\,e^{-x^2}\big[\sin(x^2-2)+\cos(x^2-2)\big]$.`,
          R`$f'=0$ si $x=0$ o si $\sin u=-\cos u$ ($u=x^2-2$), es decir $\tan u=-1$: $u=-\frac\pi4+k\pi$, $x^2=2-\frac\pi4+k\pi$. Con $k=0$: $x=\pm\sqrt{2-\frac\pi4}\approx\pm1{,}102$.`,
          R`Mínimo absoluto en $(0;\,-0{,}416)$ y máximos en $x\approx\pm1{,}102$, con $f=\cos\left(-\frac\pi4\right)e^{-1{,}215}\approx0{,}21$. Los siguientes extremos ($x\approx\pm2{,}09$…) son casi planos por el factor $e^{-x^2}$.`],
        a: R`Par, $f(0)=\cos2$, ceros en $\pm\sqrt{2+\frac\pi2+k\pi}$ ($k\ge-1$), asíntota $y=0$.`,
        plot: { fns: [{ f: x => Math.cos(x * x - 2) * Math.exp(-x * x), lbl: 'f(x)' }], x: [-3.5, 3.5], y: [-0.55, 0.35], ha: [0], ystep: 0.1, pts: [[0, Math.cos(2), false, 'mín'], [1.1021, 0.2099, false], [-1.1021, 0.2099, false]] } },
      { id: '1i', set: 'Relación 1', n: '1i', lvl: 2, t: 'Período π',
        q: R`Estudia $f(x)=\dfrac{1}{4\cos^2(x)-1}$.`,
        s: [RL.dom + R`$4\cos^2x-1=0\iff\cos^2x=\frac14\iff\cos x=\pm\frac12\iff x=\pm\frac\pi3+k\pi$ (ejercicio 4 de Trigonometría). $\;\Dom f=\R\setminus\left\{\pm\frac\pi3+k\pi\right\}$.`,
          RL.sim + R`$\cos(-x)=\cos x$, así que $f(-x)=f(x)$: <strong>par</strong>.`,
          RL.per + R`$\cos(x+\pi)=-\cos x$, y al elevar al cuadrado $\cos^2(x+\pi)=(-\cos x)^2=\cos^2x$. Así $f(x+\pi)=f(x)$: período $\pi$.`,
          RL.cortes + R`Eje X: numerador $1$, ninguno. Eje Y: $f(0)=\dfrac{1}{4\cdot1-1}=\dfrac13$.`,
          R`<strong>Signo.</strong> $4\cos^2x-1>0\iff\cos^2x>\frac14\iff|\cos x|>\frac12$: positiva en $\left(-\frac\pi3+k\pi,\frac\pi3+k\pi\right)$ y negativa en $\left(\frac\pi3+k\pi,\frac{2\pi}3+k\pi\right)$.`,
          RL.cadena + R`<strong>Monotonía.</strong> $f=(4\cos^2x-1)^{-1}$: $\;f'=-(4\cos^2x-1)^{-2}\cdot4\cdot2\cos x\cdot(-\sin x)=\dfrac{8\sin x\cos x}{(4\cos^2x-1)^2}=\dfrac{4\sin2x}{(4\cos^2x-1)^2}$ (porque $2\sin x\cos x=\sin2x$).`,
          RL.mono + R`En un período $[0,\pi]$: $\sin2x>0$ en $\left(0,\frac\pi2\right)$ y $<0$ en $\left(\frac\pi2,\pi\right)$. Crece en $\left(0,\frac\pi3\right)\cup\left(\frac\pi3,\frac\pi2\right)$ y decrece en $\left(\frac\pi2,\frac{2\pi}3\right)\cup\left(\frac{2\pi}3,\pi\right)$.`,
          R`Mínimo relativo $\left(0,\frac13\right)$ y máximo relativo $\left(\frac\pi2,\frac1{0-1}\right)=\left(\frac\pi2,-1\right)$.`,
          RL.av + R`En $x=\pm\frac\pi3+k\pi$. <strong>Recorrido:</strong> las ramas positivas van de $\frac13$ a $+\infty$ y las negativas de $-\infty$ a $-1$: $(-\infty,-1]\cup\left[\frac13,+\infty\right)$.`],
        a: R`Par, período $\pi$, $\Dom f=\R\setminus\{\pm\frac\pi3+k\pi\}$, recorrido $(-\infty,-1]\cup[\frac13,+\infty)$.`,
        plot: { fns: [{ f: x => 1 / (4 * Math.cos(x) ** 2 - 1), lbl: 'f(x)' }], x: [-2 * Math.PI, 2 * Math.PI], y: [-4, 4], xpi: true, va: [-5 * Math.PI / 3, -4 * Math.PI / 3, -2 * Math.PI / 3, -Math.PI / 3, Math.PI / 3, 2 * Math.PI / 3, 4 * Math.PI / 3, 5 * Math.PI / 3], pts: [[0, 1 / 3, false], [Math.PI / 2, -1, false], [-Math.PI / 2, -1, false]] } },
      { id: '2', set: 'Relación 1', n: '2', lvl: 2, t: 'Composición',
        q: R`Dadas $f(x)=x^2-1$ y $g(x)=\sqrt{2x-1}$, calcula (si es posible) $f\circ g$ y $g\circ f$.`,
        s: [RL.dom + R`$\Dom f=\R$ (polinomio). $\;\Dom g$: $2x-1\ge0\iff x\ge\frac12$.`,
          RL.comp + R`$(f\circ g)(x)=f\big(g(x)\big)=f\left(\sqrt{2x-1}\right)=\left(\sqrt{2x-1}\right)^2-1$.`,
          rl('Raíz al cuadrado', R`$\left(\sqrt A\right)^2=A$ si $A\ge0$`) + R`$=2x-1-1=2x-2$.`,
          R`Dominio de $f\circ g$: hay que poder calcular $g$ primero, así que $x\ge\frac12$ (y $g(x)\in\Dom f=\R$ siempre). Aunque $2x-2$ exista en todo $\R$, $\;\Dom(f\circ g)=\left[\frac12,+\infty\right)$.`,
          R`$(g\circ f)(x)=g\big(f(x)\big)=g(x^2-1)=\sqrt{2(x^2-1)-1}=\sqrt{2x^2-2-1}=\sqrt{2x^2-3}$.`,
          R`Dominio: $2x^2-3\ge0\iff x^2\ge\frac32\iff|x|\ge\sqrt{\tfrac32}$. Racionalizando: $\sqrt{\tfrac32}=\frac{\sqrt3}{\sqrt2}=\frac{\sqrt3\sqrt2}{2}=\frac{\sqrt6}2\approx1{,}22$.`],
        a: R`$(f\circ g)(x)=2x-2$ en $[\frac12,+\infty)$; $\;(g\circ f)(x)=\sqrt{2x^2-3}$ en $(-\infty,-\frac{\sqrt6}2]\cup[\frac{\sqrt6}2,+\infty)$.` },
      { id: '3a', set: 'Relación 1', n: '3a', lvl: 1, t: 'Inversa', q: R`Calcula, si es posible, la inversa de $f(x)=\dfrac{3}{2-2x}$.`,
        s: [RL.inv + R`$y=\dfrac{3}{2-2x}$. Multiplicamos en cruz: $y(2-2x)=3\Rightarrow2-2x=\dfrac3y$.`,
          R`Despejamos $x$: $-2x=\dfrac3y-2\Rightarrow x=\dfrac{2-\frac3y}{2}=1-\dfrac{3}{2y}$.`,
          R`Intercambiamos $x$ e $y$: $f^{-1}(x)=1-\dfrac{3}{2x}=\dfrac{2x}{2x}-\dfrac3{2x}=\dfrac{2x-3}{2x}$.`,
          R`Comprobación: $\Dom f=\R\setminus\{1\}$ y $\Rec f=\R\setminus\{0\}$ (un cociente con numerador 3 nunca vale 0), que es $\Dom f^{-1}$ ✓. Y $f(0)=\frac32$, $f^{-1}\left(\frac32\right)=\frac{3-3}{3}=0$ ✓.`], a: R`$f^{-1}(x)=\dfrac{2x-3}{2x}$, $\;x\neq0$` },
      { id: '3b', set: 'Relación 1', n: '3b', lvl: 1, t: 'Inversa', q: R`Calcula, si es posible, la inversa de $f(x)=\dfrac{7-x}{x}$.`,
        s: [rl('Separar una fracción', R`$\dfrac{a-b}{c}=\dfrac ac-\dfrac bc$`) + R`$y=\dfrac{7-x}{x}=\dfrac7x-\dfrac xx=\dfrac7x-1$. Así la $x$ aparece una sola vez.`,
          RL.inv + R`$y+1=\dfrac7x\Rightarrow x(y+1)=7\Rightarrow x=\dfrac{7}{y+1}$.`,
          R`Intercambiamos: $f^{-1}(x)=\dfrac{7}{x+1}$, con $x\neq-1$ (que es justo el valor que $f$ nunca toma: $\frac7x-1=-1$ pediría $\frac7x=0$).`,
          R`Comprobación: $f(1)=6$ y $f^{-1}(6)=\frac77=1$ ✓.`], a: R`$f^{-1}(x)=\dfrac{7}{x+1}$, $\;x\neq-1$` },
      { id: '3c', set: 'Relación 1', n: '3c', lvl: 1, t: 'Inversa', q: R`Calcula, si es posible, la inversa de $f(x)=(x-2)^{1/3}$.`,
        s: [rl('Exponente fraccionario', R`$a^{1/n}=\sqrt[n]a$`) + R`$y=(x-2)^{1/3}=\sqrt[3]{x-2}$.`,
          RL.inv + R`Elevamos al cubo para quitar la raíz: $y^3=x-2\Rightarrow x=y^3+2$.`,
          R`Intercambiamos: $f^{-1}(x)=x^3+2$.`,
          R`Comprobación: $f^{-1}\big(f(x)\big)=\left(\sqrt[3]{x-2}\right)^3+2=x-2+2=x$ ✓. Las gráficas son simétricas respecto a $y=x$.`,
          R`La raíz cúbica existe para todo $\R$ (aunque GeoGebra, si escribes $(x-2)^{(1/3)}$, solo dibuja $x\ge2$; usa cbrt(x−2)).`], a: R`$f^{-1}(x)=x^3+2$`,
        plot: { fns: [{ f: x => Math.cbrt(x - 2), lbl: 'f(x)' }, { f: x => x ** 3 + 2, lbl: 'f⁻¹(x)', c: 2 }, { f: x => x, lbl: 'y = x', c: 3, dash: true }], x: [-4, 6], y: [-4, 6] } },
      { id: '3d', set: 'Relación 1', n: '3d', lvl: 2, t: 'Inversa', q: R`Calcula, si es posible, la inversa de $f(x)=\dfrac{3-x}{4+5x}$.`,
        s: [RL.inv + R`$y=\dfrac{3-x}{4+5x}$. Multiplicamos en cruz: $y(4+5x)=3-x$.`,
          R`Desarrollamos: $4y+5xy=3-x$. Pasamos los términos con $x$ a la izquierda y el resto a la derecha: $5xy+x=3-4y$.`,
          R`Factor común $x$: $x(5y+1)=3-4y\Rightarrow x=\dfrac{3-4y}{5y+1}$.`,
          R`Intercambiamos: $f^{-1}(x)=\dfrac{3-4x}{5x+1}$, con $5x+1\neq0$, es decir $x\neq-\frac15$.`,
          R`Comprobación: $f(0)=\frac34$ y $f^{-1}\left(\frac34\right)=\dfrac{3-3}{\frac{15}4+1}=0$ ✓.`], a: R`$f^{-1}(x)=\dfrac{3-4x}{5x+1}$, $\;x\neq-\frac15$` },
      { id: '4', set: 'Relación 1', n: '4', lvl: 1, t: 'Periodicidad y simetría', q: R`Calcula la periodicidad y la simetría de $f(x)=\sin2x$ y $g(x)=\sin x^2$.`,
        s: [RL.per + R`$f(x+\pi)=\sin\big(2(x+\pi)\big)=\sin(2x+2\pi)=\sin2x$, porque el seno tiene período $2\pi$. Período de $f$: $\pi$ (también sale de $\frac{2\pi}{2}$).`,
          RL.sim + R`$f(-x)=\sin(-2x)=-\sin2x=-f(x)$, porque el seno es impar: $f$ es <strong>impar</strong>.`,
          R`$g(-x)=\sin\big((-x)^2\big)=\sin(x^2)=g(x)$: $g$ es <strong>par</strong>.`,
          R`$g$ no es periódica: sus ceros $x^2=k\pi\Rightarrow x=\pm\sqrt{k\pi}$ ($0;\ 1{,}77;\ 2{,}51;\ 3{,}07\dots$) están cada vez más juntos, así que la gráfica no se repite con un paso fijo.`], a: R`$\sin2x$: impar, período $\pi$. $\;\sin x^2$: par, no periódica.`,
        plot: { fns: [{ f: x => Math.sin(2 * x), lbl: 'sin 2x' }, { f: x => Math.sin(x * x), lbl: 'sin x²', c: 2 }], x: [-2 * Math.PI, 2 * Math.PI], y: [-1.5, 1.5], xpi: true, h: 280 } },
      { id: '5a', set: 'Relación 1', n: '5a', lvl: 2, t: 'A trozos', q: R`Estudia $f(x)=\begin{cases}1+x & \text{si } x\le0\\ x^3 & \text{si } x>0\end{cases}$`,
        s: [RL.dom + R`$x\le0$ y $x>0$ cubren toda la recta: $\Dom f=\R$.`,
          RL.trozos + R`<strong>Eje X.</strong> Trozo 1: $1+x=0\Rightarrow x=-1$, y $-1\le0$ ✓. Trozo 2: $x^3=0\Rightarrow x=0$, pero $0$ no es $>0$ ✗. Corte: $(-1,0)$.`,
          R`<strong>Eje Y.</strong> $x=0$ cae en el primer trozo: $f(0)=1+0=1$. Corte $(0,1)$.`,
          R`<strong>Signo.</strong> Trozo 1: $1+x<0$ si $x<-1$ y $>0$ en $(-1,0]$. Trozo 2: $x^3>0$ si $x>0$. Negativa en $(-\infty,-1)$, positiva en $(-1,+\infty)$.`,
          R`<strong>Monotonía.</strong> $1+x$ (pendiente $1$) y $x^3$ son crecientes en sus trozos. Pero en $x=0$ salta hacia abajo: $f(0)=1$ y justo a la derecha $x^3\to0$ (por ejemplo $f(0{,}5)=0{,}125<1$). Creciente en $(-\infty,0]$ y en $(0,+\infty)$ por separado, no en todo $\R$.`,
          RL.sim + R`$f(1)=1$ y $f(-1)=0$: ni par ni impar. No periódica.`],
        a: R`Corta en $(-1,0)$ y $(0,1)$; salto en $x=0$.`,
        plot: { fns: [{ f: x => x <= 0 ? 1 + x : x ** 3, lbl: 'f(x)' }], x: [-3, 2], y: [-2, 3], brk: [0], pts: [[0, 1, false], [0, 0, true]] } },
      { id: '5b', set: 'Relación 1', n: '5b', lvl: 2, t: 'A trozos', q: R`Estudia $g(x)=\begin{cases}2x-1 & \text{si } x<1\\ 5+x & \text{si } x\ge1\end{cases}$`,
        s: [RL.dom + R`$x<1$ y $x\ge1$ lo cubren todo: $\Dom g=\R$.`,
          RL.trozos + R`<strong>Eje X.</strong> $2x-1=0\Rightarrow x=\frac12$, y $\frac12<1$ ✓. $\;5+x=0\Rightarrow x=-5$, pero $-5$ no es $\ge1$ ✗. Corte $\left(\frac12,0\right)$.`,
          R`<strong>Eje Y.</strong> $0<1$, primer trozo: $g(0)=2\cdot0-1=-1$. Corte $(0,-1)$.`,
          R`<strong>Signo.</strong> $2x-1<0$ si $x<\frac12$; positivo en $\left(\frac12,1\right)$; y $5+x\ge6>0$ en $[1,+\infty)$. Negativa en $\left(-\infty,\frac12\right)$, positiva en $\left(\frac12,+\infty\right)$.`,
          R`<strong>Monotonía.</strong> Las dos son rectas de pendiente positiva ($2$ y $1$). En $x=1$: a la izquierda $2x-1\to1$ y $g(1)=6$, salta hacia arriba. Así que $g$ es creciente en todo $\R$.`,
          R`<strong>Recorrido.</strong> Primer trozo: $(-\infty,1)$; segundo: $[6,+\infty)$. Total $(-\infty,1)\cup[6,+\infty)$. Ni par ni impar ($g(1)=6$, $g(-1)=-3$).`],
        a: R`Corta en $(\frac12,0)$ y $(0,-1)$; creciente; salto en $x=1$.`,
        plot: { fns: [{ f: x => x < 1 ? 2 * x - 1 : 5 + x, lbl: 'g(x)' }], x: [-3, 4], y: [-6, 10], brk: [1], pts: [[1, 1, true], [1, 6, false]] } },
      { id: '5c', set: 'Relación 1', n: '5c', lvl: 2, t: 'A trozos con un hueco', q: R`Estudia $h(x)=\begin{cases}x-1 & \text{si } x<1\\ x^2 & \text{si } 1\le x\le2\\ 1 & \text{si } x>4\end{cases}$`,
        s: [RL.dom + R`Unión de los intervalos de los trozos: $(-\infty,1)\cup[1,2]\cup(4,+\infty)=(-\infty,2]\cup(4,+\infty)$. ¡Entre 2 y 4 (incluido el 4) no está definida!`,
          RL.trozos + R`<strong>Eje X.</strong> $x-1=0\Rightarrow x=1$, pero no es $<1$ ✗. $\;x^2=0\Rightarrow x=0\notin[1,2]$ ✗. El tercer trozo vale $1\neq0$. No corta el eje X.`,
          R`<strong>Eje Y.</strong> $0<1$: $h(0)=0-1=-1$.`,
          R`<strong>Signo.</strong> $x-1<0$ en $(-\infty,1)$; $x^2\ge1>0$ en $[1,2]$; $1>0$ en $(4,+\infty)$. Negativa en $(-\infty,1)$, positiva en $[1,2]\cup(4,+\infty)$.`,
          R`<strong>Monotonía.</strong> $x-1$ crece; $x^2$ crece en $[1,2]$ (de $1$ a $4$). En $x=1$: por la izquierda $x-1\to0$ y $h(1)=1$, salto hacia arriba. Creciente en $(-\infty,2]$; constante en $(4,+\infty)$.`,
          RL.sim + R`El dominio no es simétrico: ni par ni impar.`],
        a: R`$\Dom h=(-\infty,2]\cup(4,+\infty)$; no corta el eje X; $h(0)=-1$.`,
        plot: { fns: [{ f: x => x < 1 ? x - 1 : (x <= 2 ? x * x : (x > 4 ? 1 : NaN)), lbl: 'h(x)' }], x: [-2, 7], y: [-3, 5], brk: [1], pts: [[1, 0, true], [1, 1, false], [2, 4, false], [4, 1, true]] } },
      { id: '5d', set: 'Relación 1', n: '5d', lvl: 2, t: 'A trozos sin el 0', q: R`Estudia $r(x)=\begin{cases}0 & \text{si } x<-1\\ x+1 & \text{si } -1\le x<0\\ -x & \text{si } 0<x\le1\\ 0 & \text{si } x>1\end{cases}$`,
        s: [RL.dom + R`$(-\infty,-1)\cup[-1,0)\cup(0,1]\cup(1,+\infty)=\R\setminus\{0\}$: ningún trozo incluye el 0.`,
          RL.trozos + R`<strong>Eje X.</strong> Vale $0$ en todo $(-\infty,-1)$ y $(1,+\infty)$. $\;x+1=0\Rightarrow x=-1\in[-1,0)$ ✓. $\;-x=0\Rightarrow x=0$, que no está en $(0,1]$ ✗. Ceros: $(-\infty,-1]\cup(1,+\infty)$.`,
          R`<strong>Eje Y.</strong> $0\notin\Dom r$: no corta.`,
          R`<strong>Signo.</strong> $x+1>0$ en $(-1,0)$; $-x<0$ en $(0,1]$. Positiva en $(-1,0)$, negativa en $(0,1]$, cero en el resto.`,
          R`<strong>Monotonía.</strong> Constante en $(-\infty,-1)$; $x+1$ (pendiente $1$) creciente en $[-1,0)$; $-x$ (pendiente $-1$) decreciente en $(0,1]$; constante en $(1,+\infty)$.`,
          RL.sim + R`$r(1)=-1$ pero $r(-1)=0$, que no es ni $-1$ ni $1$: ninguna.`],
        a: R`$\Dom r=\R\setminus\{0\}$; ni par ni impar.`,
        plot: { fns: [{ f: x => x < -1 ? 0 : (x < 0 ? x + 1 : (x === 0 ? NaN : (x <= 1 ? -x : 0))), lbl: 'r(x)' }], x: [-3, 3], y: [-1.5, 1.5], brk: [0, 1], pts: [[-1, 0, false], [0, 1, true], [0, 0, true], [1, -1, false], [1, 0, true]] } },
      { id: '6', set: 'Relación 1', n: '6', lvl: 1, t: 'Exponencial', q: R`Estudia $f(x)=e^{2x}$ y represéntala.`,
        s: [RL.dom + R`La exponencial existe para todo exponente: $\Dom f=\R$. Recorrido: $e^{(\cdot)}$ toma todos los valores positivos, $(0,+\infty)$.`,
          RL.cortes + R`Eje X: $e^{2x}=0$ no tiene solución. Eje Y: $f(0)=e^0=1$, el $(0,1)$.`,
          R`<strong>Signo:</strong> positiva siempre.`,
          RL.cadena + R`<strong>Monotonía.</strong> $f'(x)=e^{2x}\cdot2>0$: creciente en todo $\R$.`,
          RL.ah + R`$x\to-\infty$: $2x\to-\infty$ y $e^{-\infty}=0$: asíntota $y=0$ por la izquierda. $x\to+\infty$: $f\to+\infty$.`,
          RL.sim + R`$f(-1)=e^{-2}\approx0{,}14$ y $f(1)=e^2\approx7{,}39$: ni par ni impar. No periódica.`,
          R`Comparada con $e^x$: $e^{2x}=(e^x)^2$, crece el doble de rápido (la gráfica de $e^x$ comprimida horizontalmente a la mitad).`], a: R`Creciente, positiva, pasa por $(0,1)$, asíntota $y=0$ en $-\infty$.`,
        plot: { fns: [{ f: x => Math.exp(2 * x), lbl: 'e^{2x}' }, { f: x => Math.exp(x), lbl: 'eˣ (referencia)', c: 2, dash: true }], x: [-3, 2], y: [-1, 8], ha: [0], pts: [[0, 1, false]] } },
      { id: '7', set: 'Relación 1', n: '7', lvl: 1, t: 'Logaritmo decimal', q: R`Estudia $f(x)=\log x-5$ (base 10) y represéntala.`,
        s: [RL.dom + R`$\log x$ pide $x>0$: $\Dom f=(0,+\infty)$. Recorrido: el logaritmo toma todos los valores reales, así que $\R$.`,
          RL.cortes + R`Eje X: $\log x-5=0\Rightarrow\log x=5$.`,
          rl('Definición de logaritmo', R`$\log x=k\iff x=10^k$`) + R`$x=10^5=100\,000$. Eje Y: no hay ($0\notin\Dom f$).`,
          R`<strong>Signo.</strong> $\log$ es creciente: $\log x<5\iff x<10^5$. Negativa en $(0;10^5)$ y positiva en $(10^5;+\infty)$.`,
          R`<strong>Monotonía.</strong> $f'(x)=\dfrac{1}{x\ln10}>0$ para $x>0$: creciente.`,
          RL.av + R`$\lim_{x\to0^+}\log x=-\infty$, así que $f\to-\infty$: asíntota $x=0$. Es la gráfica de $\log x$ bajada 5 unidades.`,
          R`Si se leyera como $\log(x-5)$: dominio $x-5>0\iff x>5$; corte $x-5=1\Rightarrow x=6$; asíntota $x=5$.`], a: R`Dominio $(0,+\infty)$; corta en $x=10^5$; creciente; asíntota $x=0$.`,
        plot: { fns: [{ f: x => Math.log10(x) - 5, lbl: 'f(x)' }], x: [0, 300000], y: [-7, 1], va: [0], pts: [[100000, 0, false, '10⁵']] } },
      { id: '8', set: 'Relación 1', n: '8', lvl: 2, t: 'Operaciones', q: R`Dadas $f(x)=2x^3-\dfrac{3}{x^2}$ y $g(x)=\dfrac{2+x^2}{x^3-3}$, calcula $f+g$, $f\cdot g$ y $\dfrac fg$ con sus dominios.`,
        s: [rl('Restar con denominador común', R`$a-\dfrac bc=\dfrac{ac-b}{c}$`) + R`$f(x)=\dfrac{2x^3\cdot x^2-3}{x^2}=\dfrac{2x^5-3}{x^2}$.`,
          RL.dom + R`$\Dom f$: $x^2\neq0\Rightarrow\R\setminus\{0\}$. $\;\Dom g$: $x^3-3\neq0\iff x\neq\sqrt[3]3$.`,
          rl('Suma de fracciones', R`$\dfrac ab+\dfrac cd=\dfrac{ad+bc}{bd}$`) + R`$(f+g)(x)=\dfrac{(2x^5-3)(x^3-3)+(2+x^2)x^2}{x^2(x^3-3)}$.`,
          R`Desarrollamos: $(2x^5-3)(x^3-3)=2x^8-6x^5-3x^3+9$ y $(2+x^2)x^2=2x^2+x^4$. Suma: $2x^8-6x^5+x^4-3x^3+2x^2+9$. Denominador: $x^5-3x^2$.`,
          rl('Producto de fracciones', R`$\dfrac ab\cdot\dfrac cd=\dfrac{ac}{bd}$`) + R`$(f\cdot g)(x)=\dfrac{(2x^5-3)(x^2+2)}{x^2(x^3-3)}$. Numerador: $2x^7+4x^5-3x^2-6$. Así $\dfrac{2x^7+4x^5-3x^2-6}{x^5-3x^2}$.`,
          rl('Cociente de fracciones', R`$\dfrac{a/b}{c/d}=\dfrac ab\cdot\dfrac dc$`) + R`$\left(\dfrac fg\right)(x)=\dfrac{2x^5-3}{x^2}\cdot\dfrac{x^3-3}{x^2+2}=\dfrac{(2x^5-3)(x^3-3)}{x^2(x^2+2)}$.`,
          R`<strong>Dominios.</strong> $f+g$ y $f\cdot g$: hacen falta las dos, $\R\setminus\{0,\sqrt[3]3\}$. $\;f/g$: además $g(x)\neq0$, pero $2+x^2\ge2$ nunca es 0. También $\R\setminus\{0,\sqrt[3]3\}$: aunque la expresión final «funcione» en $\sqrt[3]3$, $g$ no existe ahí.`],
        a: R`Las tres con dominio $\R\setminus\{0,\sqrt[3]3\}$.` },
      { id: '9', set: 'Relación 1', n: '9', lvl: 2, t: 'Composiciones', q: R`Dadas $f(x)=\dfrac1{1+x}$ y $g(x)=\dfrac1x-1$, calcula $f\circ g$, $g\circ f$ y $g\circ g$ con sus dominios.`,
        s: [RL.comp + R`$(f\circ g)(x)=f\big(g(x)\big)=\dfrac{1}{1+g(x)}=\dfrac{1}{1+\frac1x-1}=\dfrac{1}{\frac1x}$.`,
          rl('Dividir entre una fracción', R`$\dfrac{1}{1/x}=x$`) + R`$(f\circ g)(x)=x$. Dominio: $x\in\Dom g\Rightarrow x\neq0$; y $g(x)\in\Dom f\Rightarrow g(x)\neq-1\iff\frac1x\neq0$, que siempre se cumple. $\;\Dom=\R\setminus\{0\}$.`,
          R`$(g\circ f)(x)=\dfrac{1}{f(x)}-1=\dfrac{1}{\frac1{1+x}}-1=(1+x)-1=x$. Dominio: $x\neq-1$ (para $f$) y $f(x)\neq0$ (para $g$), que siempre se cumple. $\;\Dom=\R\setminus\{-1\}$.`,
          R`$(g\circ g)(x)=\dfrac{1}{g(x)}-1=\dfrac{1}{\frac1x-1}-1$. Primero $\frac1x-1=\frac{1-x}{x}$, así que $\dfrac{1}{\frac{1-x}x}=\dfrac{x}{1-x}$.`,
          R`$\dfrac{x}{1-x}-1=\dfrac{x-(1-x)}{1-x}=\dfrac{2x-1}{1-x}$. Dominio: $x\neq0$ y $g(x)\neq0\iff\frac1x\neq1\iff x\neq1$.`,
          R`Curiosidad: $f\circ g$ y $g\circ f$ dan $x$ porque $f$ y $g$ son inversas una de la otra.`],
        a: R`$f\circ g=x$ en $\R\setminus\{0\}$; $\;g\circ f=x$ en $\R\setminus\{-1\}$; $\;g\circ g=\dfrac{2x-1}{1-x}$ en $\R\setminus\{0,1\}$.` },
      { id: '10', set: 'Relación 1', n: '10', lvl: 1, t: 'Simetrías', q: R`Analiza la simetría de (a) $\sin(x^2)$, (b) $|x|(x+1)^2$, (c) $\cos(-3x)$, (d) $\dfrac{x|x|}{1+|x|}$.`,
        s: [RL.sim + R`(a) $\sin\big((-x)^2\big)=\sin(x^2)$: <strong>par</strong>.`,
          R`(b) $g(-x)=|-x|(-x+1)^2=|x|(1-x)^2$, que no es $\pm g(x)$ en general. Contraejemplo: $g(1)=1\cdot4=4$ y $g(-1)=1\cdot0=0$: <strong>ni par ni impar</strong>.`,
          rl('El coseno es par', R`$\cos(-a)=\cos a$`) + R`(c) $h(-x)=\cos\big(-3(-x)\big)=\cos(3x)=\cos(-3x)=h(x)$: <strong>par</strong>.`,
          rl('Valor absoluto', R`$|-a|=|a|$`) + R`(d) $r(-x)=\dfrac{(-x)\,|-x|}{1+|-x|}=\dfrac{-x|x|}{1+|x|}=-r(x)$: <strong>impar</strong>.`],
        a: 'par, ni par ni impar, par, impar' },
      { id: '11', set: 'Relación 1', n: '11', lvl: 1, t: 'Coseno y tangente', q: R`Estudia $f(x)=\cos x$ y $g(x)=\tan x=\dfrac{\sin x}{\cos x}$.`,
        s: [R`<strong>Coseno.</strong> Dominio $\R$, recorrido $[-1,1]$.`,
          RL.sim + R`$\cos(-x)=\cos x$: par. Período $2\pi$.`,
          RL.cortes + R`Eje X: $\cos x=0\iff x=\frac\pi2+k\pi$. Eje Y: $\cos0=1$, el $(0,1)$.`,
          RL.mono + R`$(\cos x)'=-\sin x$: negativa en $(0,\pi)$ y positiva en $(\pi,2\pi)$. Decrece en $(2k\pi,\pi+2k\pi)$ y crece en $(\pi+2k\pi,2\pi+2k\pi)$: máximos $(2k\pi,1)$, mínimos $(\pi+2k\pi,-1)$.`,
          RL.dom + R`<strong>Tangente.</strong> $\cos x\neq0$: $\R\setminus\left\{\frac\pi2+k\pi\right\}$. Recorrido $\R$.`,
          R`$\tan(-x)=\dfrac{\sin(-x)}{\cos(-x)}=\dfrac{-\sin x}{\cos x}=-\tan x$: impar. Período $\pi$. Ceros donde $\sin x=0$: $x=k\pi$.`,
          RL.cociente + R`$(\tan x)'=\dfrac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}=\dfrac{\cos^2x+\sin^2x}{\cos^2x}=\dfrac1{\cos^2x}>0$: creciente en cada $\left(-\frac\pi2+k\pi,\frac\pi2+k\pi\right)$.`,
          RL.av + R`En $x=\frac\pi2+k\pi$: $\sin\to\pm1$ y $\cos\to0$.`], a: R`$\cos$: par, $2\pi$, $[-1,1]$. $\;\tan$: impar, $\pi$, asíntotas en $\frac\pi2+k\pi$.`,
        plot: { fns: [{ f: Math.cos, lbl: 'cos x' }, { f: Math.tan, lbl: 'tan x', c: 2 }], x: [-2 * Math.PI, 2 * Math.PI], y: [-4, 4], xpi: true, va: [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI] } },
      { id: '12', set: 'Relación 1', n: '12', lvl: 1, t: 'Inversas trigonométricas', q: R`Estudia las funciones inversas de las trigonométricas.`,
        s: [rl('Inversa de una función no inyectiva', R`Para invertir $\sin$, $\cos$ y $\tan$ se restringen a un intervalo donde sean inyectivas. La inversa intercambia dominio y recorrido.`) + R`$\sin$ restringido a $\left[-\frac\pi2,\frac\pi2\right]$ (creciente) $\Rightarrow\arcsin:[-1,1]\to\left[-\frac\pi2,\frac\pi2\right]$, creciente, impar, $\arcsin0=0$.`,
          R`$\cos$ restringido a $[0,\pi]$ (decreciente) $\Rightarrow\arccos:[-1,1]\to[0,\pi]$, decreciente, $\arccos0=\frac\pi2$. Sin simetría: $\arccos(-x)=\pi-\arccos x$.`,
          R`$\tan$ restringida a $\left(-\frac\pi2,\frac\pi2\right)$ $\Rightarrow\arctan:\R\to\left(-\frac\pi2,\frac\pi2\right)$, creciente, impar. Las asíntotas verticales de la tangente se convierten en las horizontales $y=\pm\frac\pi2$.`], a: 'Ver tabla del tema «Trigonometría».',
        plot: { fns: [{ f: Math.asin, lbl: 'arcsin x' }, { f: Math.acos, lbl: 'arccos x', c: 2 }, { f: Math.atan, lbl: 'arctan x', c: 3 }], x: [-4, 4], y: [-2, 3.5], ha: [Math.PI / 2, -Math.PI / 2] } },
      { id: '13', set: 'Relación 1', n: '13', lvl: 2, t: '¿Es malthusiana?', q: R`Una población sigue $N(t)=N_0e^{rt}$ según una toma de datos: $N(0)=100$, $N(2)=400$, $N(6)=1200$. ¿Tiene un comportamiento malthusiano?`,
        s: [RL.malthus + R`Con $N(0)$: $N_0e^{0}=N_0=100$.`,
          R`Con $N(2)$: $100e^{2r}=400\Rightarrow e^{2r}=4\Rightarrow2r=\ln4$.`,
          rl('Logaritmo de una potencia', R`$\ln a^k=k\ln a$`) + R`$\ln4=\ln2^2=2\ln2$, así que $2r=2\ln2\Rightarrow r=\ln2\approx0{,}693$.`,
          R`Predicción para $t=6$: $N(6)=100e^{6\ln2}=100\left(e^{\ln2}\right)^6=100\cdot2^6=6400$ (porque $e^{\ln2}=2$).`,
          R`El dato real es $1200\neq6400$: <strong>no</strong> es malthusiana. (Con $N(2)$ y $N(6)$: $400e^{4r}=1200$, $e^{4r}=3$, $r=\frac{\ln3}4\approx0{,}275$, incoherente con $r=0{,}693$.)`], a: 'No sigue el modelo de Malthus.',
        plot: { fns: [{ f: t => 100 * Math.pow(2, t), lbl: 'modelo con r = ln 2' }], x: [0, 7], y: [0, 7000], pts: [[0, 100, false], [2, 400, false], [6, 1200, false, 'dato real'], [6, 6400, true, 'predicción']] } },
      { id: '14', set: 'Relación 1', n: '14', lvl: 1, t: 'Calcular r', q: R`Una población sigue $N(t)=N_0e^{rt}$ con $N(0)=100$ y $N(2)=250$. Calcula $r$ y $N(3)$.`,
        s: [RL.malthus + R`$N_0=100$. Con $N(2)$: $100e^{2r}=250\Rightarrow e^{2r}=\dfrac{250}{100}=2{,}5$.`,
          R`$2r=\ln2{,}5\Rightarrow r=\dfrac{\ln2{,}5}{2}\approx\dfrac{0{,}916}{2}\approx0{,}458$.`,
          rl('Potencia de una potencia', R`$e^{ab}=\left(e^a\right)^b$`) + R`$N(3)=100e^{3r}=100\left(e^{2r}\right)^{3/2}=100\cdot2{,}5^{3/2}$.`,
          R`$2{,}5^{3/2}=2{,}5\sqrt{2{,}5}\approx2{,}5\cdot1{,}581\approx3{,}953$. Así $N(3)\approx395{,}3$.`], a: R`$r\approx0{,}458$; $\;N(3)\approx395$ individuos` },
      { id: '15', set: 'Relación 1', n: '15', lvl: 1, t: 'Bacterias', q: R`Un cultivo con 10 millones de bacterias duplica su población en una hora (modelo de Malthus). ¿Cuántas habrá a las 5 horas?`,
        s: [RL.malthus + R`$N_0=10^7$. Duplicar en 1 hora: $N(1)=2\cdot10^7$, es decir $10^7e^{r}=2\cdot10^7\Rightarrow e^r=2\Rightarrow r=\ln2$.`,
          R`$N(5)=10^7e^{5\ln2}=10^7\left(e^{\ln2}\right)^5=10^7\cdot2^5$.`,
          R`$2^5=32$: $\;N(5)=32\cdot10^7=3{,}2\cdot10^8$. (Lógico: 5 duplicaciones.)`], a: '320 millones de bacterias' },
    ],
    prac: ['dominio', 'paridad', 'inversa', 'compos', 'periodo', 'malthus'],
    links: [
      { t: 'Calculadora gráfica GeoGebra', u: 'https://www.geogebra.org/graphing?lang=es', d: 'La que recomienda la Relación 1. Escribe la función tal cual y comprueba dominio, cortes y simetrías.' },
      { t: 'Desmos', u: 'https://www.desmos.com/calculator?lang=es', d: 'Alternativa muy cómoda en el móvil; permite deslizadores para parámetros.' },
      { t: 'Khan Academy · Precálculo (español)', u: 'https://es.khanacademy.org/math/precalculus', d: 'Composición, inversas y funciones a trozos con ejercicios.' },
      { t: 'Vídeos: estudio completo de una función', u: 'https://www.youtube.com/results?search_query=representacion+grafica+de+funciones+dominio+cortes+signo+simetria', d: 'Búsqueda de vídeos en español.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 2 · LÍMITES Y CONTINUIDAD (Relación 2)                           */
  /* ===================================================================== */
  const L = 'Relación 2 · Límites', A = 'Relación 2 · Asíntotas', M = 'Relación 2 · Modelos';
  const lim = (id, lvl, expr, steps, ans) => ({ id: 'L' + id, set: L, n: String(id), lvl, q: R`Calcula $\displaystyle ` + expr + '$.', s: steps, a: ans });
  T.push({
    id: 'limites', group: 'temario', title: 'Tema 2 · Límites y continuidad', short: 'Tema 2 · Límites',
    sheet: R`
# El límite
- $\lim_{x\to a}f=L$: valores cerca de $a$ (lo que pase en $a$ no importa)
> Existe si y solo si los dos laterales existen y son iguales
- $\frac k0$ ($k\neq0$) **no** es indeterminación: da $\pm\infty$ (signo con los laterales)
- $\frac k\infty=0$ · $e^{-\infty}=0$ · $\ln 0^+=-\infty$
- Jerarquía en $+\infty$: $\ln x\ll x^p\ll a^x$ ($a>1$)
# Indeterminaciones
$$\tfrac00\quad\tfrac\infty\infty\quad\infty-\infty\quad0\cdot\infty\quad1^\infty\quad\infty^0\quad0^0$$
| Tipo | Técnica |
|---|---|
| $\frac00$ con polinomios | factorizar y tachar $(x-a)$ |
| $\frac00$ o $\infty-\infty$ con raíces | conjugado |
| $\infty-\infty$ con fracciones | restarlas |
| $\frac\infty\infty$ | comparar grados |
| $1^\infty$ | $\lim f^g=e^{\lim g(f-1)}$ |
| $0\cdot\infty$ | pasar a cociente |
# Cocientes en $\pm\infty$
- Arriba menor → $0$ · empate → $\frac{a_n}{b_m}$ (cociente de los «jefes») · arriba mayor → $\pm\infty$
- $\lim\left(1+\frac ax\right)^{bx}=e^{ab}$
! Con raíces y $x\to-\infty$: $\sqrt{x^2}=|x|=-x$
# Continuidad en $a$
1. Existe $f(a)$
2. Existe $\lim_{x\to a}f$
3. Coinciden
? «Existe, existe y coincide». A trozos: en cada punto de cambio, izquierda = derecha = valor → una ecuación por punto
| Discontinuidad | Qué pasa |
|---|---|
| Evitable | límite finito, pero $f(a)$ no existe o es distinto (agujero) |
| Salto finito | laterales finitos y distintos |
| Salto infinito | algún lateral es $\pm\infty$ (asíntota vertical) |
| Esencial | algún lateral no existe ($\sin\frac1x$ en 0) |
# Asíntotas
- **Vertical** $x=a$: algún lateral da $\pm\infty$ (ceros del denominador que no se simplifican, bordes del dominio)
- **Horizontal** $y=L$: $\lim_{x\to\pm\infty}f=L$ finito
- **Oblicua** $y=mx+n$: $m=\lim\frac{f(x)}x$ (finito, $\neq0$), $n=\lim(f(x)-mx)$
! En un mismo lado, horizontal u oblicua, no las dos. La gráfica puede cortar la horizontal; la vertical, nunca
# Poblaciones
- Malthus $N_0e^{rt}\to+\infty$ si $r>0$: crecimiento ilimitado
- Logístico $N(t)=\dfrac{N_0N_{\max}}{N_0+(N_{\max}-N_0)e^{-rt}}$: $N(0)=N_0$ y $N\to N_{\max}$
`,
    src: 'Temario (Tema 2) y Relación 2: Límites (25), Asíntotas (7) y Modelos aplicados (12)',
    intro: R`Límite en un punto y en el infinito, cómo resolver indeterminaciones, continuidad y tipos de discontinuidad, asíntotas y los modelos de Malthus y logístico.`,
    theory: [
      { t: 'La idea de límite', h: R`
<p>$\lim_{x\to a}f(x)=L$ significa que, cuando $x$ se acerca a $a$ (sin llegar a valer $a$), $f(x)$ se acerca a $L$. <strong>Lo que pasa exactamente en $a$ no importa.</strong></p>
<p>Límites laterales: $\lim_{x\to a^-}f(x)$ (acercándose por la izquierda, $x<a$) y $\lim_{x\to a^+}f(x)$ (por la derecha, $x>a$).</p>
<div class="key"><p>El límite existe si y solo si existen los dos laterales y son iguales.</p></div>
<p>Ejemplo: $f(x)=\dfrac{x^2-1}{x-1}$ no existe en $x=1$, pero sus valores se acercan a $2$ por los dos lados:</p>
<div data-w="approx" data-id="ap1"></div>` },
      { t: 'Límites infinitos y en el infinito', h: R`
<ul>
<li>$\lim_{x\to a}f(x)=\pm\infty$: la función se dispara (hay una <strong>asíntota vertical</strong>). Suele salir $\frac{k}{0}$ con $k\neq0$; el signo se decide mirando los laterales. $\frac1x$: por la derecha $+\infty$, por la izquierda $-\infty$. $\frac1{x^2}$: $+\infty$ por los dos lados.</li>
<li>$\lim_{x\to\pm\infty}f(x)=L$ (finito): hay una <strong>asíntota horizontal</strong> $y=L$.</li>
</ul>
<p><strong>Operaciones con infinitos</strong> (no son indeterminaciones): $\infty+\infty=\infty$; $\;k\cdot\infty=\pm\infty$ ($k\neq0$); $\;\frac{k}{\infty}=0$; $\;\frac{k}{0^\pm}=\pm\infty$; $\;e^{+\infty}=+\infty$; $\;e^{-\infty}=0$; $\;\ln(+\infty)=+\infty$; $\;\ln(0^+)=-\infty$.</p>
<p><strong>Jerarquía de infinitos</strong> cuando $x\to+\infty$: $\ln x\ll x^p\ll a^x$ ($a>1$). Por eso $\frac{x}{2^x}\to0$, $\frac{\ln x}{x}\to0$ y $x\,e^{-x}\to0$.</p>
<div class="mnemo"><p>«Logaritmo < potencia < exponencial»: la exponencial siempre gana y el logaritmo siempre pierde.</p></div>` },
      { t: 'Indeterminaciones y cómo resolverlas', h: R`
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Ejemplo</th><th>Técnica</th></tr></thead><tbody>
<tr><td>$\frac k0$ ($k\neq0$)</td><td>$\frac{x}{|x-2|}$ en $x\to2$</td><td><strong>No es indeterminación:</strong> da $\pm\infty$. Mira los laterales para el signo.</td></tr>
<tr><td>$\frac\infty\infty$</td><td>$\frac{2x^2+3x}{x^3-x^2+4}$</td><td>Comparar grados o dividir entre la mayor potencia.</td></tr>
<tr><td>$\frac00$</td><td>$\frac{x^2-1}{x-1}$ en $x\to1$</td><td>Factorizar y simplificar; si hay raíces, conjugado.</td></tr>
<tr><td>$\infty-\infty$</td><td>$x-\sqrt{x^2+2x}$</td><td>Con raíces: conjugado. Con fracciones: restarlas.</td></tr>
<tr><td>$1^\infty$</td><td>$\left(1+\frac{1}{2^x}\right)^x$</td><td>Número $e$: $\lim f^g=e^{\lim g\,(f-1)}$.</td></tr>
<tr><td>$0\cdot\infty$</td><td>$x\,e^{-x}$</td><td>Reescribir como cociente.</td></tr>
</tbody></table></div>
<div class="mnemo"><p>Las 7 indeterminaciones: $\frac00,\ \frac\infty\infty,\ \infty-\infty,\ 0\cdot\infty,\ 1^\infty,\ \infty^0,\ 0^0$. «Algo entre cero» <strong>no</strong> es una de ellas.</p></div>` },
      { t: 'Cocientes de polinomios en el infinito', h: R`
<p>Para $\displaystyle\lim_{x\to\pm\infty}\frac{a_nx^n+\cdots}{b_mx^m+\cdots}$ solo importan los términos de mayor grado:</p>
<ul><li>$n<m$: el límite es $0$.</li>
<li>$n=m$: el límite es $\frac{a_n}{b_m}$ (cociente de los coeficientes principales).</li>
<li>$n>m$: el límite es $\pm\infty$; el signo sale de los coeficientes principales y de si $x\to+\infty$ o $-\infty$.</li></ul>
<div class="mnemo"><p>Arriba menor → 0. Empate → cociente de los «jefes». Arriba mayor → ∞.</p></div>
<div class="ojo"><p>Con raíces y $x\to-\infty$: $\sqrt{x^2}=|x|=-x$. Por eso $\displaystyle\lim_{x\to-\infty}\frac{2x}{\sqrt{1+x^2}}=-2$, no $2$.</p></div>` },
      { t: 'El número e', h: R`
<p>$$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2{,}71828$$</p>
<div class="tw"><table class="t"><thead><tr><th>$n$</th><td>1</td><td>10</td><td>100</td><td>1000</td><td>$10^6$</td></tr></thead><tbody>
<tr><th>$\left(1+\frac1n\right)^n$</th><td class="num">2</td><td class="num">2,5937</td><td class="num">2,7048</td><td class="num">2,7169</td><td class="num">2,71828</td></tr></tbody></table></div>
<p>Casos que hay que saber:</p>
<ul><li>$\lim_{x\to\infty}\left(1+\frac{a}{x}\right)^{bx}=e^{ab}$.</li>
<li>En general, si $f\to1$ y $g\to\infty$: $\lim f^g=e^{\lim g\,(f-1)}$.</li></ul>
<div class="ej"><p>$\displaystyle\lim_{x\to\infty}\left(\frac{x+2}{x-1}\right)^x$: es $1^\infty$. $f-1=\frac{x+2}{x-1}-1=\frac{3}{x-1}$, y $g\,(f-1)=\frac{3x}{x-1}\to3$. El límite es $e^3$.</p></div>` },
      { t: 'Continuidad', h: R`
<p>$f$ es continua en $x=a$ si se cumplen las tres condiciones:</p>
<ol><li>existe $f(a)$;</li><li>existe $\lim_{x\to a}f(x)$ (laterales iguales y finitos);</li><li>$\lim_{x\to a}f(x)=f(a)$.</li></ol>
<div class="mnemo"><p>«Existe, existe y coincide». Intuitivamente: se dibuja sin levantar el lápiz.</p></div>
<p>Polinomios, exponenciales, $\sin$ y $\cos$ son continuas en todo $\R$; racionales, logaritmos, raíces y $\tan$, en su dominio.</p>
<h3>Funciones a trozos con parámetros</h3>
<p>Cada trozo es continuo en su intervalo, así que solo hay que estudiar los puntos de cambio. En cada uno: <strong>límite por la izquierda = límite por la derecha = valor</strong>. Cada punto da una ecuación; se resuelve el sistema.</p>` },
      { t: 'Tipos de discontinuidad', h: R`
<div class="tw"><table class="t"><thead><tr><th>Tipo</th><th>Qué pasa</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Evitable</td><td>El límite existe (finito) pero $f(a)$ no existe o es distinto</td><td>$\frac{x^2-1}{x-1}$ en $x=1$ (agujero)</td></tr>
<tr><td>De salto finito</td><td>Laterales finitos y distintos</td><td>$\frac{x-1}{|x-1|}$ en $x=1$: salta de $-1$ a $1$</td></tr>
<tr><td>De salto infinito (asintótica)</td><td>Algún lateral es $\pm\infty$</td><td>$\frac1x$ en $x=0$</td></tr>
<tr><td>Esencial</td><td>Algún lateral no existe</td><td>$\sin\frac1x$ en $x=0$</td></tr>
</tbody></table></div>
<div data-w="plot" data-id="salto"></div>` },
      { t: 'Asíntotas', h: R`
<ul>
<li><strong>Vertical</strong> $x=a$: algún lateral $\lim_{x\to a^\pm}f(x)$ es $\pm\infty$. Candidatos: ceros del denominador que no se simplifican y bordes del dominio (como $x=0$ en $\ln x$).</li>
<li><strong>Horizontal</strong> $y=L$: $\lim_{x\to+\infty}f(x)=L$ o $\lim_{x\to-\infty}f(x)=L$ (finito). Puede ser distinta en cada lado.</li>
<li><strong>Oblicua</strong> $y=mx+n$: $\;m=\lim\limits_{x\to\pm\infty}\dfrac{f(x)}{x}$ (finito y $\neq0$), $\;n=\lim\limits_{x\to\pm\infty}\big[f(x)-mx\big]$. En una racional aparece cuando el grado de arriba es uno más que el de abajo; al dividir, el cociente es la asíntota.</li>
</ul>
<div class="key"><p>En un mismo lado no puede haber horizontal y oblicua a la vez. Una función <strong>sí</strong> puede cortar a su asíntota horizontal u oblicua; a una vertical, nunca.</p></div>
<div data-w="plot" data-id="oblicua"></div>` },
      { t: 'Modelos de población: Malthus y logístico', h: R`
<ul>
<li><strong>Malthus:</strong> $N(t)=N_0e^{rt}$. Si $r>0$, $\lim_{t\to\infty}N(t)=+\infty$: crecimiento ilimitado, poco realista a largo plazo.</li>
<li><strong>Logístico:</strong> $N(t)=\dfrac{N_0N_{\max}}{N_0+(N_{\max}-N_0)e^{-rt}}$. Cumple $N(0)=N_0$ y $\lim_{t\to\infty}N(t)=N_{\max}$ (la capacidad máxima del medio). Al principio crece casi como Malthus y después se frena.</li>
</ul>
<p>La <strong>tendencia</strong> de una población es $\lim_{t\to+\infty}N(t)$. Compara los dos modelos:</p>
<div data-w="plot" data-id="logistico"></div>` },
    ],
    plots: {
      salto: { fns: [{ f: x => (x - 1) / Math.abs(x - 1), lbl: '(x−1)/|x−1|' }], x: [-2, 4], y: [-2, 2], brk: [1], pts: [[1, 1, true], [1, -1, true]], h: 240, alt: 'Discontinuidad de salto finito en x = 1' },
      oblicua: { fns: [{ f: x => (x * x + 2) / x, lbl: 'f(x) = (x² + 2)/x' }], x: [-8, 8], y: [-10, 10], va: [0], ob: [[1, 0]], alt: 'Función con asíntota vertical x = 0 y oblicua y = x' },
      logistico: { fns: p => [{ f: t => p.N0 * Math.exp(p.r * t), lbl: 'Malthus' }, { f: t => p.N0 * p.K / (p.N0 + (p.K - p.N0) * Math.exp(-p.r * t)), lbl: 'logístico', c: 2 }], x: [0, 40], y: p => [0, p.K * 1.35], ha: [], params: [{ k: 'N0', lbl: '$N_0$', min: 5, max: 300, step: 5, v: 10 }, { k: 'r', lbl: '$r$', min: 0.05, max: 0.8, step: 0.01, v: 0.22 }, { k: 'K', lbl: '$N_{\\max}$', min: 200, max: 2000, step: 50, v: 1000 }], xl: 't (años)', alt: 'Malthus frente al modelo logístico' },
    },
    widgets: { ap1: { f: x => (x * x - 1) / (x - 1), a: 1, lbl: 'f(x)', cap: R`Por la izquierda y por la derecha, $f(x)\to2$: $\lim_{x\to1}f(x)=2$ aunque $f(1)$ no exista.` } },
    map: { t: 'Límites y continuidad', c: [
      { t: 'Límite en un punto', c: [
        { t: 'Laterales: x → a⁻ y x → a⁺' }, { t: 'Existe ⇔ laterales iguales' },
        { t: 'k/0 → ±∞', n: 'No es indeterminación. El signo sale de los laterales. Da una asíntota vertical.' }] },
      { t: 'Límite en ±∞', c: [
        { t: 'Regla de los grados', n: 'Arriba menor → 0; empate → cociente de jefes; arriba mayor → ±∞.' },
        { t: 'Jerarquía: ln < potencia < exponencial' },
        { t: 'Con raíces y −∞: √(x²) = −x' }] },
      { t: 'Indeterminaciones', c: [
        { t: '0/0', n: 'Polinomios: factorizar y simplificar. Raíces: conjugado.' },
        { t: '∞/∞', n: 'Grados o dividir entre la mayor potencia.' },
        { t: '∞ − ∞', n: 'Conjugado (raíces) o restar fracciones.' },
        { t: '1^∞', n: R`$\lim f^g=e^{\lim g(f-1)}$` },
        { t: '0·∞', n: 'Reescribir como cociente.' }] },
      { t: 'Continuidad', c: [
        { t: 'Existe, existe y coincide' },
        { t: 'A trozos: estudiar los cambios', n: 'En cada punto de cambio: lateral izquierdo = lateral derecho = valor.' },
        { t: 'Parámetros: plantear un sistema', n: 'Puede ser compatible determinado, indeterminado o incompatible.' }] },
      { t: 'Discontinuidades', c: [{ t: 'Evitable (agujero)' }, { t: 'Salto finito' }, { t: 'Salto infinito (asintótica)' }, { t: 'Esencial' }] },
      { t: 'Asíntotas', c: [
        { t: 'Vertical x = a', n: 'Algún lateral infinito.' },
        { t: 'Horizontal y = L', n: R`$\lim_{x\to\pm\infty}f=L$ finito.` },
        { t: 'Oblicua y = mx + n', n: R`$m=\lim\frac{f(x)}{x}$, $n=\lim(f(x)-mx)$.` }] },
      { t: 'Modelos', c: [
        { t: 'Malthus: → ∞ si r > 0' },
        { t: 'Logístico: → N_max', n: R`$N(0)=N_0$ y $\lim_{t\to\infty}N=N_{\max}$.` },
        { t: 'Tendencia = límite en +∞' }] },
    ] },
    cards: [
      { f: R`¿Cuándo existe $\lim_{x\to a}f(x)$?`, b: 'Cuando existen los dos límites laterales y son iguales.' },
      { f: R`¿Qué da $\frac k0$ con $k\neq0$?`, b: R`$\pm\infty$; no es indeterminación. El signo se ve con los laterales.` },
      { f: 'Las 7 indeterminaciones', b: R`$\frac00,\ \frac\infty\infty,\ \infty-\infty,\ 0\cdot\infty,\ 1^\infty,\ \infty^0,\ 0^0$` },
      { f: R`Técnica para $\frac00$ con polinomios`, b: R`Factorizar y simplificar el factor $(x-a)$.` },
      { f: R`Técnica para $\frac00$ o $\infty-\infty$ con raíces`, b: 'Multiplicar y dividir por el conjugado.' },
      { f: R`Regla de los grados para $\frac PQ$ en $\pm\infty$`, b: 'grado P < grado Q → 0; iguales → cociente de coeficientes principales; mayor → ±∞.', m: 'Arriba menor → 0; empate → cociente de jefes; arriba mayor → ∞.' },
      { f: R`Indeterminación $1^\infty$: fórmula`, b: R`$\lim f^g=e^{\lim g\,(f-1)}$` },
      { f: R`$\lim_{x\to\infty}\left(1+\frac ax\right)^{bx}=$`, b: R`$e^{ab}$` },
      { f: 'Jerarquía de infinitos', b: R`$\ln x\ll x^p\ll a^x$ (con $a>1$)`, m: 'La exponencial siempre gana; el logaritmo siempre pierde.' },
      { f: R`Continuidad en $a$: las 3 condiciones`, b: R`Existe $f(a)$; existe $\lim_{x\to a}f$; y son iguales.`, m: '«Existe, existe y coincide».' },
      { f: 'Discontinuidad evitable', b: R`El límite existe (finito) pero $f(a)$ no existe o es distinto.` },
      { f: 'Discontinuidad de salto finito', b: 'Laterales finitos y distintos.' },
      { f: 'Discontinuidad de salto infinito', b: R`Algún lateral es $\pm\infty$: hay asíntota vertical.` },
      { f: 'Asíntota oblicua: fórmulas', b: R`$m=\lim\frac{f(x)}{x}$, $\;n=\lim\big(f(x)-mx\big)$` },
      { f: '¿Puede una función cortar su asíntota horizontal?', b: R`Sí. Por ejemplo $\frac{x^2}{x^2+3x+2}$ corta $y=1$ en $x=-\frac23$. A una vertical, nunca.` },
      { f: R`$\sqrt{x^2}$ cuando $x\to-\infty$`, b: R`$|x|=-x$` },
      { f: R`Modelo logístico: $N(0)$ y $\lim_{t\to\infty}N(t)$`, b: R`$N_0$ y $N_{\max}$` },
      { f: R`$\lim_{x\to0^+}\ln x$`, b: R`$-\infty$` },
    ],
    quiz: [
      { q: R`$\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}=$`, o: ['$0$', '$4$', 'No existe', R`$\infty$`], a: 1, w: R`$\frac{(x-2)(x+2)}{x-2}=x+2\to4$.` },
      { q: R`$\displaystyle\lim_{x\to+\infty}\frac{3x^2-1}{5x^2+x}=$`, o: ['$0$', R`$\frac35$`, R`$+\infty$`, '$3$'], a: 1 },
      { q: R`$\displaystyle\lim_{x\to0}\frac1x$`, o: [R`$+\infty$`, '$0$', R`No existe (laterales $\pm\infty$)`, R`$-\infty$`], a: 2 },
      { q: '¿Cuál NO es una indeterminación?', o: [R`$\frac00$`, R`$1^\infty$`, R`$\frac50$`, R`$\infty-\infty$`], a: 2 },
      { q: R`$\displaystyle\lim_{x\to\infty}\left(1+\frac2x\right)^{3x}=$`, o: [R`$e^6$`, R`$e^{2/3}$`, '$1$', R`$e^5$`], a: 0 },
      { q: R`$f(x)=\frac{x^2-1}{x-1}$ en $x=1$ tiene una discontinuidad…`, o: ['evitable', 'de salto finito', 'asintótica', 'esencial'], a: 0 },
      { q: R`Asíntota oblicua de $f(x)=\frac{x^2+2}{x}$`, o: [R`$y=x$`, R`$y=x+2$`, R`$y=2x$`, 'No tiene'], a: 0 },
      { q: R`$\displaystyle\lim_{x\to-\infty}\frac{2x}{\sqrt{1+x^2}}=$`, o: ['$2$', '$-2$', '$0$', R`$-\infty$`], a: 1, w: R`Con $x<0$, $\sqrt{x^2}=-x$.` },
      { q: R`$\displaystyle\lim_{x\to+\infty}\frac{x}{2^x}=$`, o: [R`$+\infty$`, '$1$', '$0$', 'No existe'], a: 2, w: 'La exponencial gana a la potencia.' },
      { q: 'Para que una función a trozos sea continua en un punto de cambio hay que exigir…', o: [R`solo que exista $f(a)$`, R`que los dos laterales coincidan con $f(a)$`, 'que la derivada exista', R`que $f(a)=0$`], a: 1 },
      { q: 'Una racional con grado del numerador = grado del denominador + 1 tiene…', o: ['asíntota horizontal', 'asíntota oblicua', 'ninguna asíntota', 'dos horizontales'], a: 1 },
      { q: 'En el modelo logístico, la tendencia de la población es…', o: [R`$+\infty$`, R`$N_0$`, R`$N_{\max}$`, '$0$'], a: 2 },
      { q: R`$\displaystyle\lim_{x\to1}\frac{x^3+1}{(x-1)^2}=$`, o: [R`$+\infty$`, R`$-\infty$`, 'No existe', '$2$'], a: 0, w: R`$\frac{2}{0^+}$: el denominador es un cuadrado, positivo por los dos lados.` },
    ],
    match: [{ t: 'Indeterminación y técnica', p: [[R`$\frac00$ con polinomios`, 'Factorizar y simplificar'], [R`$\frac00$ con raíces`, 'Multiplicar por el conjugado'], [R`$\frac\infty\infty$ con polinomios`, 'Comparar grados'], [R`$1^\infty$`, R`Número $e$: $e^{\lim g(f-1)}$`], [R`$\infty-\infty$ con fracciones`, 'Restar con denominador común'], [R`$0\cdot\infty$`, 'Reescribir como cociente']] }],
    order: [
      { t: 'Calcular una asíntota oblicua', i: ['Comprobar que no hay asíntota horizontal en ese lado', R`Calcular $m=\lim\frac{f(x)}{x}$ (finito y $\neq0$)`, R`Calcular $n=\lim[f(x)-mx]$`, R`Escribir $y=mx+n$`] },
      { t: 'Continuidad de una función a trozos con parámetros', i: ['Comprobar que cada trozo es continuo en su intervalo', 'En cada punto de cambio, calcular los límites laterales', 'Calcular el valor de la función en ese punto', 'Igualar lateral izquierdo = lateral derecho = valor', 'Resolver el sistema de ecuaciones'] },
    ],
    ex: [
      lim(1, 1, R`\lim_{x\to1}\frac{x^3+1}{(x-1)^2}`, [rl('Lo primero: sustituir', R`Si al sustituir sale un número, ese es el límite. $\frac{k}{0}$ con $k\neq0$ no es indeterminación: da $\pm\infty$ y hay que mirar el signo.`) + R`$x=1$: numerador $1^3+1=2$; denominador $(1-1)^2=0$. Sale $\frac20$: infinito.`,
        RL.lat + R`$(x-1)^2$ es un cuadrado: positivo por los dos lados, así que tiende a $0^+$. $\;\frac{2}{0^+}=+\infty$ por la izquierda y por la derecha.`], R`$+\infty$`),
      lim(2, 1, R`\lim_{x\to0}\frac{x(x+1)}{3x^2}`, [R`Sustituyendo: $\frac{0\cdot1}{0}=\frac00$, indeterminación.`,
        rl('Simplificar', R`Si arriba y abajo hay el mismo factor, se tacha: $\dfrac{x\cdot A}{x\cdot B}=\dfrac AB$ (para $x\neq0$, que es lo que importa en un límite).`) + R`$3x^2=x\cdot3x$: $\;\dfrac{x(x+1)}{x\cdot3x}=\dfrac{x+1}{3x}$.`,
        RL.lat + R`Ahora sale $\frac10$. Si $x\to0^+$: $\frac{1}{0^+}=+\infty$. Si $x\to0^-$: $\frac{1}{0^-}=-\infty$. Los laterales son distintos.`], 'No existe (laterales $+\\infty$ y $-\\infty$)'),
      lim(3, 1, R`\lim_{x\to0}\frac{x^2}{x^3}`, [rl('Cociente de potencias', R`$\dfrac{x^a}{x^b}=x^{a-b}$`) + R`$\dfrac{x^2}{x^3}=x^{2-3}=x^{-1}=\dfrac1x$.`,
        RL.lat + R`$x\to0^+$: $\frac1{0^+}=+\infty$; $\;x\to0^-$: $\frac1{0^-}=-\infty$.`], 'No existe'),
      lim(4, 1, R`\lim_{x\to-1}\frac{1-x}{1+x}`, [R`Sustituyendo: $\frac{1-(-1)}{1+(-1)}=\frac20$: infinito.`,
        RL.lat + R`Si $x\to-1^+$ ($x$ un poco mayor que $-1$, p. ej. $-0{,}99$): $1+x\to0^+$ y $\frac{2}{0^+}=+\infty$. Si $x\to-1^-$ (p. ej. $-1{,}01$): $1+x\to0^-$ y $\frac2{0^-}=-\infty$.`], 'No existe'),
      lim(5, 1, R`\lim_{x\to2}\frac{x}{|x-2|}`, [R`Sustituyendo: $\frac{2}{|0|}=\frac20$: infinito.`,
        RL.lat + R`El valor absoluto nunca es negativo: $|x-2|\to0^+$ por los dos lados. $\;\frac{2}{0^+}=+\infty$.`], R`$+\infty$`),
      lim(6, 1, R`\lim_{x\to+\infty}\frac{4-x^3}{x^2-1}`, [R`Sustituyendo $x\to+\infty$: $\frac{-\infty}{\infty}$, indeterminación.`,
        RL.linf + R`Dividimos entre $x^2$: $\dfrac{\frac4{x^2}-x}{1-\frac1{x^2}}\to\dfrac{0-\infty}{1-0}=-\infty$.`,
        R`Con el atajo: se comporta como $\dfrac{-x^3}{x^2}=-x\to-\infty$ (grado de arriba mayor: infinito, con el signo de $\frac{-1}{1}$).`], R`$-\infty$`),
      lim(7, 1, R`\lim_{x\to-\infty}\frac{x^2}{1-x^2}`, [RL.linf + R`Dividimos entre $x^2$: $\dfrac{1}{\frac1{x^2}-1}\to\dfrac{1}{0-1}=-1$.`,
        R`(Mismo grado: cociente de coeficientes principales, $\frac{1}{-1}=-1$.)`], '$-1$'),
      lim(8, 1, R`\lim_{x\to+\infty}\frac{2x^2+3x}{x^3-x^2+4}`, [RL.linf + R`Dividimos entre $x^3$: $\dfrac{\frac2x+\frac3{x^2}}{1-\frac1x+\frac4{x^3}}\to\dfrac{0+0}{1-0+0}=0$.`,
        R`(Grado de arriba 2 < grado de abajo 3: da $0$.)`], '$0$'),
      lim(9, 1, R`\lim_{x\to+\infty}\frac{x^2+3}{x^3+2}`, [RL.linf + R`Dividimos entre $x^3$: $\dfrac{\frac1x+\frac3{x^3}}{1+\frac2{x^3}}\to\dfrac{0}{1}=0$ (grado de arriba menor).`], '$0$'),
      lim(10, 1, R`\lim_{x\to+\infty}\frac{3-x^3}{x^3-40}`, [RL.linf + R`Dividimos entre $x^3$: $\dfrac{\frac3{x^3}-1}{1-\frac{40}{x^3}}\to\dfrac{0-1}{1-0}=-1$ (mismo grado: $\frac{-1}{1}$).`], '$-1$'),
      lim(11, 2, R`\lim_{x\to+\infty}\left(x-\sqrt{x^2+2x}\right)`, [R`Sustituyendo: $\infty-\infty$, indeterminación con una raíz.`,
        RL.conj + R`Multiplicamos y dividimos por $x+\sqrt{x^2+2x}$: $\;\dfrac{\left(x-\sqrt{x^2+2x}\right)\left(x+\sqrt{x^2+2x}\right)}{x+\sqrt{x^2+2x}}=\dfrac{x^2-(x^2+2x)}{x+\sqrt{x^2+2x}}$.`,
        R`Numerador: $x^2-x^2-2x=-2x$. Queda $\dfrac{-2x}{x+\sqrt{x^2+2x}}$, que es $\frac\infty\infty$.`,
        RL.linf + R`Dividimos entre $x$. Para $x>0$: $\frac{\sqrt{x^2+2x}}{x}=\sqrt{\frac{x^2+2x}{x^2}}=\sqrt{1+\frac2x}$. Así $\dfrac{-2}{1+\sqrt{1+\frac2x}}\to\dfrac{-2}{1+1}=-1$.`], '$-1$'),
      lim(12, 2, R`\lim_{x\to-\infty}\frac{2x}{\sqrt{1+x^2}}`, [rl('Sacar x de una raíz', R`$\sqrt{x^2}=|x|$: si $x>0$ es $x$, pero si $x<0$ es $-x$.`) + R`$\sqrt{1+x^2}=\sqrt{x^2\left(\frac1{x^2}+1\right)}=|x|\sqrt{\frac1{x^2}+1}$, y como $x\to-\infty$, $|x|=-x$.`,
        R`$\dfrac{2x}{-x\sqrt{\frac1{x^2}+1}}$: se tacha la $x$ y queda $\dfrac{-2}{\sqrt{\frac1{x^2}+1}}$.`,
        R`$\frac1{x^2}\to0$: $\;\dfrac{-2}{\sqrt{0+1}}=-2$. (Tiene sentido: arriba $2x<0$ y abajo la raíz $>0$.)`], '$-2$'),
      lim(13, 2, R`\lim_{x\to+\infty}\frac{2}{\sqrt{1+x}-\sqrt{x}}`, [R`El denominador es $\infty-\infty$.`,
        RL.conj + R`$\dfrac{2\left(\sqrt{1+x}+\sqrt x\right)}{\left(\sqrt{1+x}-\sqrt x\right)\left(\sqrt{1+x}+\sqrt x\right)}=\dfrac{2\left(\sqrt{1+x}+\sqrt x\right)}{(1+x)-x}$.`,
        R`Denominador: $1+x-x=1$. Queda $2\left(\sqrt{1+x}+\sqrt x\right)\to2(\infty+\infty)=+\infty$.`], R`$+\infty$`),
      lim(14, 2, R`\lim_{x\to+\infty}\left(\sqrt{x^2+1}-x\right)`, [R`$\infty-\infty$ con raíz.`,
        RL.conj + R`$\dfrac{\left(\sqrt{x^2+1}-x\right)\left(\sqrt{x^2+1}+x\right)}{\sqrt{x^2+1}+x}=\dfrac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\dfrac{1}{\sqrt{x^2+1}+x}$.`,
        R`El denominador $\to\infty+\infty=\infty$: $\;\frac1\infty=0$.`], '$0$'),
      lim(15, 2, R`\lim_{x\to+\infty}\frac{\sqrt{x+x^2}}{x+2}`, [R`$\frac\infty\infty$.`,
        rl('Sacar x de una raíz', R`$\sqrt{x^2\cdot A}=|x|\sqrt A$, y con $x>0$, $|x|=x$.`) + R`$\sqrt{x^2+x}=\sqrt{x^2\left(1+\frac1x\right)}=x\sqrt{1+\frac1x}$. Abajo, factor común: $x+2=x\left(1+\frac2x\right)$.`,
        R`$\dfrac{x\sqrt{1+\frac1x}}{x\left(1+\frac2x\right)}=\dfrac{\sqrt{1+\frac1x}}{1+\frac2x}\to\dfrac{\sqrt1}{1}=1$.`], '$1$'),
      lim(16, 2, R`\lim_{x\to1}\frac{\sqrt x-1}{x^2-1}`, [R`Sustituyendo: $\frac{1-1}{1-1}=\frac00$.`,
        rl('Diferencia de cuadrados', R`$a^2-b^2=(a-b)(a+b)$. También con raíces: $x-1=(\sqrt x)^2-1^2=(\sqrt x-1)(\sqrt x+1)$.`) + R`$x^2-1=(x-1)(x+1)=(\sqrt x-1)(\sqrt x+1)(x+1)$.`,
        R`$\dfrac{\sqrt x-1}{(\sqrt x-1)(\sqrt x+1)(x+1)}$: se tacha $(\sqrt x-1)$ y queda $\dfrac{1}{(\sqrt x+1)(x+1)}$.`,
        R`Sustituyendo $x=1$: $\dfrac1{(1+1)(1+1)}=\dfrac14$.`], R`$\frac14$`),
      lim(17, 2, R`\lim_{x\to0}\frac{\sqrt{x+9}-3}{\sqrt{x+4}-2}`, [R`Sustituyendo: $\frac{3-3}{2-2}=\frac00$, con raíces arriba y abajo.`,
        RL.conj + R`Numerador: $\sqrt{x+9}-3=\dfrac{(x+9)-9}{\sqrt{x+9}+3}=\dfrac{x}{\sqrt{x+9}+3}$. Denominador: $\sqrt{x+4}-2=\dfrac{(x+4)-4}{\sqrt{x+4}+2}=\dfrac{x}{\sqrt{x+4}+2}$.`,
        R`Cociente: $\dfrac{x}{\sqrt{x+9}+3}\cdot\dfrac{\sqrt{x+4}+2}{x}$. Se tachan las $x$: $\dfrac{\sqrt{x+4}+2}{\sqrt{x+9}+3}$.`,
        R`Sustituyendo $x=0$: $\dfrac{2+2}{3+3}=\dfrac46=\dfrac23$.`], R`$\frac23$`),
      lim(18, 2, R`\lim_{x\to1}\frac{x^2-1}{|x-1|}`, [rl('Valor absoluto', R`$|A|=A$ si $A\ge0$ y $|A|=-A$ si $A<0$. Con valor absoluto, se separan los laterales.`) + R`Factorizamos: $\dfrac{(x-1)(x+1)}{|x-1|}$.`,
        R`$x\to1^+$: $x-1>0$, $|x-1|=x-1$. $\;\dfrac{(x-1)(x+1)}{x-1}=x+1\to2$.`,
        R`$x\to1^-$: $x-1<0$, $|x-1|=-(x-1)$. $\;\dfrac{(x-1)(x+1)}{-(x-1)}=-(x+1)\to-2$.`,
        R`Laterales distintos ($2\neq-2$): no existe.`], 'No existe (laterales $2$ y $-2$)'),
      lim(19, 1, R`\lim_{x\to1}\frac{x-1}{|x-1|}`, [rl('Valor absoluto', R`$|A|=A$ si $A\ge0$; $\;|A|=-A$ si $A<0$`) + R`$x\to1^+$: $|x-1|=x-1$, $\;\frac{x-1}{x-1}=1$.`,
        R`$x\to1^-$: $|x-1|=-(x-1)$, $\;\frac{x-1}{-(x-1)}=-1$.`, R`$1\neq-1$: no existe.`], 'No existe (salto de $-1$ a $1$)'),
      lim(20, 2, R`\lim_{x\to3}\left(\frac{1}{|x-3|}-\frac{1}{x-3}\right)`, [rl('Valor absoluto', R`$|A|=A$ si $A\ge0$; $\;|A|=-A$ si $A<0$`) + R`$x\to3^+$: $|x-3|=x-3$, así que $\frac1{x-3}-\frac1{x-3}=0$ (vale $0$ todo el rato), límite $0$.`,
        R`$x\to3^-$: $|x-3|=-(x-3)=3-x$, y $-\frac1{x-3}=\frac1{3-x}$. Queda $\frac1{3-x}+\frac1{3-x}=\frac{2}{3-x}$.`,
        RL.lat + R`$3-x\to0^+$: $\frac{2}{0^+}=+\infty$.`], 'No existe ($0$ por la derecha, $+\\infty$ por la izquierda)'),
      lim(21, 3, R`\lim_{x\to+\infty}\left(1+\frac{1}{2^x}\right)^x`, [R`$2^x\to\infty$, así que la base $\to1+0=1$, y el exponente $\to\infty$: $1^\infty$.`,
        RL.e1 + R`$f=1+\frac1{2^x}$, $g=x$: $\;g(f-1)=x\left(1+\frac1{2^x}-1\right)=\dfrac{x}{2^x}$.`,
        RL.jer + R`La exponencial $2^x$ gana a la potencia $x$: $\frac{x}{2^x}\to0$.`,
        R`El límite es $e^0=1$.`], '$1$'),
      lim(22, 3, R`\lim_{x\to-\infty}\left(1+e^x\right)^x`, [R`Si $x\to-\infty$, $e^x\to0$: base $\to1$ y exponente $\to-\infty$. Es $1^\infty$.`,
        RL.e1 + R`$g(f-1)=x\left(1+e^x-1\right)=x\,e^x$.`,
        R`$x\,e^x$ con $x\to-\infty$ es $(-\infty)\cdot0$. Con $t=-x\to+\infty$: $x\,e^x=-\dfrac{t}{e^t}\to0$ (la exponencial gana).`,
        R`El límite es $e^0=1$.`], '$1$'),
      lim(23, 1, R`\lim_{x\to2}\frac{2x-4}{x^2+x-6}`, [R`Sustituyendo: $\frac{4-4}{4+2-6}=\frac00$.`,
        RL.l00 + R`Arriba, factor común: $2x-4=2(x-2)$. Abajo: $x^2+x-6=0\Rightarrow x=\frac{-1\pm5}2=2,\,-3$, así que $(x-2)(x+3)$.`,
        R`$\dfrac{2(x-2)}{(x-2)(x+3)}=\dfrac{2}{x+3}$. Sustituyendo: $\dfrac{2}{2+3}=\dfrac25$.`], R`$\frac25$`),
      lim(24, 1, R`\lim_{x\to1}\frac{x-1}{x^2-1}`, [R`Sustituyendo: $\frac00$.`,
        RL.l00 + R`$x^2-1=(x-1)(x+1)$ (diferencia de cuadrados). $\;\dfrac{x-1}{(x-1)(x+1)}=\dfrac1{x+1}$.`,
        R`Sustituyendo: $\dfrac1{1+1}=\dfrac12$.`], R`$\frac12$`),
      lim(25, 2, R`\lim_{x\to3}\frac{x^2-4x+3}{x^3-x^2-6x}`, [R`Sustituyendo: arriba $9-12+3=0$; abajo $27-9-18=0$. $\frac00$.`,
        RL.l00 + R`Arriba: $x^2-4x+3=0\Rightarrow x=\frac{4\pm2}2=3,\,1$: $(x-1)(x-3)$. Abajo, factor común y 2º grado: $x(x^2-x-6)=x(x-3)(x+2)$.`,
        R`$\dfrac{(x-1)(x-3)}{x(x-3)(x+2)}=\dfrac{x-1}{x(x+2)}$.`,
        R`Sustituyendo $x=3$: $\dfrac{3-1}{3\cdot5}=\dfrac{2}{15}$.`], R`$\frac{2}{15}$`),
      // Asíntotas
      { id: 'A1', set: A, n: '1', lvl: 2, t: 'Racional sencilla', q: R`Calcula las asíntotas de $f(x)=\dfrac{5x}{x-1}$ y represéntala (dominio, cortes y signo).`,
        s: [RL.dom + R`$x-1=0\iff x=1$: $\Dom f=\R\setminus\{1\}$.`,
          RL.cortes + R`$5x=0\iff x=0$; y $f(0)=0$. Único corte: $(0,0)$.`,
          RL.signo + R`Factores $5x$ (cambia en $0$) y $x-1$ (cambia en $1$): $\frac{-}{-}=+$ en $(-\infty,0)$; $\;\frac{+}{-}=-$ en $(0,1)$; $\;\frac++=+$ en $(1,+\infty)$.`,
          RL.av + R`En $x=1$: $\frac{5}{0}$. $\;x\to1^-$: $\frac{5}{0^-}=-\infty$; $\;x\to1^+$: $\frac{5}{0^+}=+\infty$. Vertical $x=1$.`,
          RL.ah + R`Mismo grado (1 y 1): $y=\frac51=5$, en los dos lados.`,
          R`Si hay horizontal en un lado, no hay oblicua en ese lado.`], a: R`$x=1$ e $y=5$`,
        plot: { fns: [{ f: x => 5 * x / (x - 1), lbl: 'f(x)' }], x: [-8, 10], y: [-10, 20], va: [1], ha: [5], pts: [[0, 0, false]] } },
      { id: 'A2', set: A, n: '2', lvl: 2, t: 'Oblicua y = x', q: R`Calcula las asíntotas de $f(x)=\dfrac{x^2+2}{x}$ y represéntala.`,
        s: [RL.dom + R`$\Dom f=\R\setminus\{0\}$.`,
          RL.cortes + R`$x^2+2=0$ no tiene solución real ($x^2\ge0$). Eje Y: $0\notin\Dom f$. No corta los ejes.`,
          R`<strong>Signo:</strong> $x^2+2>0$, así que el signo es el de $x$. <strong>Simetría:</strong> $f(-x)=\frac{x^2+2}{-x}=-f(x)$, impar.`,
          RL.av + R`$x\to0^-$: $\frac{2}{0^-}=-\infty$; $\;x\to0^+$: $\frac{2}{0^+}=+\infty$. Vertical $x=0$.`,
          RL.ah + R`Grado de arriba (2) mayor: $f\to\pm\infty$, no hay horizontal.`,
          RL.ao + R`Separando: $f(x)=\frac{x^2}x+\frac2x=x+\frac2x$. $\;m=\lim\frac{f(x)}{x}=\lim\left(1+\frac{2}{x^2}\right)=1$; $\;n=\lim\big(f(x)-x\big)=\lim\frac2x=0$. Oblicua $y=x$.`], a: R`$x=0$ e $y=x$`,
        plot: { fns: [{ f: x => (x * x + 2) / x, lbl: 'f(x)' }], x: [-8, 8], y: [-10, 10], va: [0], ob: [[1, 0]] } },
      { id: 'A3', set: A, n: '3', lvl: 2, t: 'Oblicua y = 2x + 2', q: R`Calcula las asíntotas de $f(x)=2x+\dfrac{2x}{x-1}$ y represéntala.`,
        s: [rl('Sumar con denominador común', R`$a+\dfrac bc=\dfrac{ac+b}{c}$`) + R`$f(x)=\dfrac{2x(x-1)+2x}{x-1}=\dfrac{2x^2-2x+2x}{x-1}=\dfrac{2x^2}{x-1}$.`,
          RL.dom + R`$\Dom f=\R\setminus\{1\}$.`,
          RL.cortes + R`$2x^2=0\iff x=0$: corte $(0,0)$. Como $x^2$ no cambia de signo, la gráfica toca el eje sin cruzarlo.`,
          R`<strong>Signo:</strong> $2x^2\ge0$, así que el signo es el de $x-1$: negativa si $x<1$ (salvo $x=0$, donde vale 0), positiva si $x>1$.`,
          RL.av + R`$x\to1^-$: $\frac{2}{0^-}=-\infty$; $\;x\to1^+$: $+\infty$. Vertical $x=1$.`,
          RL.ao + R`$m=\lim\dfrac{2x^2}{x(x-1)}=\lim\dfrac{2x^2}{x^2-x}=2$ (mismo grado).`,
          R`$n=\lim\left(\dfrac{2x^2}{x-1}-2x\right)=\lim\dfrac{2x^2-2x(x-1)}{x-1}=\lim\dfrac{2x}{x-1}=2$. Oblicua $y=2x+2$.`], a: R`$x=1$ e $y=2x+2$`,
        plot: { fns: [{ f: x => 2 * x * x / (x - 1), lbl: 'f(x)' }], x: [-6, 8], y: [-20, 30], va: [1], ob: [[2, 2]], pts: [[0, 0, false]] } },
      { id: 'A4', set: A, n: '4', lvl: 2, t: 'Oblicua y = x − 1', q: R`Calcula las asíntotas de $f(x)=x-1+\dfrac{1}{x-2}$ y represéntala.`,
        s: [RL.dom + R`$\Dom f=\R\setminus\{2\}$.`,
          RL.cortes + R`Eje Y: $f(0)=0-1+\frac1{-2}=-\frac32$.`,
          R`Eje X: juntando, $f(x)=\dfrac{(x-1)(x-2)+1}{x-2}=\dfrac{x^2-3x+2+1}{x-2}=\dfrac{x^2-3x+3}{x-2}$. $\;x^2-3x+3=0$: $\Delta=9-12=-3<0$, sin solución. No corta el eje X.`,
          R`<strong>Signo:</strong> el numerador no se anula y en $x=0$ vale $3>0$: siempre positivo. El signo es el de $x-2$.`,
          RL.av + R`$x\to2^-$: $\frac1{0^-}\to-\infty$; $\;x\to2^+$: $+\infty$. Vertical $x=2$.`,
          RL.ao + R`$f(x)-(x-1)=\frac1{x-2}\to0$: la recta $y=x-1$ es la oblicua ($m=1$, $n=-1$).`], a: R`$x=2$ e $y=x-1$`,
        plot: { fns: [{ f: x => x - 1 + 1 / (x - 2), lbl: 'f(x)' }], x: [-5, 9], y: [-8, 10], va: [2], ob: [[1, -1]], pts: [[0, -1.5, false]] } },
      { id: 'A5', set: A, n: '5', lvl: 3, t: 'Grado 4 entre grado 2', q: R`Calcula las asíntotas de $f(x)=\dfrac{x^4-2x^2}{x^2-1}$ y represéntala.`,
        s: [RL.dom + R`$x^2-1=0\iff x=\pm1$: $\Dom f=\R\setminus\{-1,1\}$.`,
          RL.sim + R`Solo hay potencias pares: $f(-x)=f(x)$, par.`,
          RL.cortes + R`Factor común: $x^4-2x^2=x^2(x^2-2)=0\iff x=0$ o $x=\pm\sqrt2$. Eje Y: $(0,0)$.`,
          RL.signo + R`$x^2\ge0$; $x^2-2>0\iff|x|>\sqrt2$; $x^2-1>0\iff|x|>1$. Positiva si $|x|>\sqrt2$ ($\frac++$); negativa si $1<|x|<\sqrt2$ ($\frac-+$); positiva si $|x|<1$, $x\neq0$ ($\frac{-}{-}$).`,
          RL.av + R`En $x=1$ el numerador vale $1-2=-1$. $\;x\to1^+$: $x^2-1\to0^+$, $\frac{-1}{0^+}=-\infty$. $\;x\to1^-$: $\frac{-1}{0^-}=+\infty$. Por simetría, lo mismo (al revés) en $x=-1$.`,
          RL.ao + R`Grado 4 arriba y 2 abajo (dos más): $\frac{f(x)}{x}\sim\frac{x^4}{x^3}=x\to\infty$. Ni horizontal ni oblicua.`,
          R`Dividiendo: $x^4-2x^2=(x^2-1)(x^2-1)-1$, así que $f(x)=x^2-1-\frac{1}{x^2-1}$: lejos del origen se parece a la parábola $y=x^2-1$.`], a: R`Solo verticales: $x=-1$ y $x=1$`,
        plot: { fns: [{ f: x => (x ** 4 - 2 * x * x) / (x * x - 1), lbl: 'f(x)' }, { f: x => x * x - 1, lbl: 'y = x² − 1', c: 2, dash: true }], x: [-4, 4], y: [-6, 10], va: [-1, 1], pts: [[0, 0, false], [Math.SQRT2, 0, false], [-Math.SQRT2, 0, false]] } },
      { id: 'A6', set: A, n: '6', lvl: 2, t: 'Corta su asíntota', q: R`Calcula las asíntotas de $f(x)=\dfrac{x^2}{x^2+3x+2}$ y represéntala.`,
        s: [RL.dom + R`$x^2+3x+2=0\Rightarrow x=\frac{-3\pm1}2=-1,\,-2$, así que $(x+1)(x+2)$. $\;\Dom f=\R\setminus\{-2,-1\}$.`,
          RL.cortes + R`$x^2=0\iff x=0$: corte $(0,0)$.`,
          RL.signo + R`$x^2\ge0$, así que el signo es el de $(x+1)(x+2)$: negativo entre $-2$ y $-1$. Positiva en $(-\infty,-2)\cup(-1,0)\cup(0,+\infty)$; negativa en $(-2,-1)$.`,
          RL.av + R`En $x=-2$ el numerador vale $4$. $\;x\to-2^-$: $(x+1)(x+2)=(-)(0^-)=0^+$, $+\infty$; $\;x\to-2^+$: $(-)(0^+)=0^-$, $-\infty$. En $x=-1$ (numerador 1): $x\to-1^-$, $(0^-)(+)=0^-$, $-\infty$; $\;x\to-1^+$: $+\infty$.`,
          RL.ah + R`Mismo grado: $y=\frac11=1$.`,
          R`¿Corta la asíntota? $f(x)=1\iff x^2=x^2+3x+2\iff0=3x+2\iff x=-\frac23$. Sí, en $\left(-\frac23,1\right)$: una función puede cortar su asíntota horizontal.`], a: R`$x=-2$, $x=-1$ e $y=1$`,
        plot: { fns: [{ f: x => x * x / (x * x + 3 * x + 2), lbl: 'f(x)' }], x: [-7, 5], y: [-8, 8], va: [-2, -1], ha: [1], pts: [[0, 0, false], [-2 / 3, 1, false, 'corta y = 1']] } },
      { id: 'A7', set: A, n: '7', lvl: 3, t: 'Raíz con dos oblicuas', q: R`Calcula las asíntotas de $f(x)=\sqrt{x^2+x+1}$ y represéntala.`,
        s: [RL.dom + R`$x^2+x+1\ge0$: $\Delta=1-4=-3<0$ y $a>0$, así que siempre es positivo. $\;\Dom f=\R$.`,
          RL.cortes + R`Eje Y: $f(0)=\sqrt1=1$. Eje X: la raíz solo vale 0 si el radicando es 0, que no pasa. Siempre positiva.`,
          RL.av + R`No hay: está definida y es continua en todo $\R$. Tampoco horizontales: $f\to+\infty$ en los dos lados.`,
          RL.ao + R`<strong>En $+\infty$.</strong> $\sqrt{x^2+x+1}=x\sqrt{1+\frac1x+\frac1{x^2}}$ (con $x>0$), así que $m=\lim\sqrt{1+\frac1x+\frac1{x^2}}=1$.`,
          RL.conj + R`$n=\lim\left(\sqrt{x^2+x+1}-x\right)=\lim\dfrac{x^2+x+1-x^2}{\sqrt{x^2+x+1}+x}=\lim\dfrac{x+1}{\sqrt{x^2+x+1}+x}$. Dividiendo entre $x$: $\dfrac{1+\frac1x}{\sqrt{1+\cdots}+1}\to\dfrac12$. Asíntota $y=x+\frac12$.`,
          R`<strong>En $-\infty$.</strong> Ahora $\sqrt{x^2}=|x|=-x$: $\sqrt{x^2+x+1}=-x\sqrt{1+\frac1x+\frac1{x^2}}$, y $m=\lim\frac{-x\sqrt{\cdots}}{x}=-1$.`,
          R`$n=\lim\left(\sqrt{x^2+x+1}+x\right)=\lim\dfrac{x^2+x+1-x^2}{\sqrt{x^2+x+1}-x}=\lim\dfrac{x+1}{\sqrt{x^2+x+1}-x}$. Dividiendo entre $-x>0$: $\dfrac{-1-\frac1x}{\sqrt{\cdots}+1}\to-\dfrac12$. Asíntota $y=-x-\frac12$.`,
          RL.cadena + R`<strong>Mínimo.</strong> $f'(x)=\dfrac{2x+1}{2\sqrt{x^2+x+1}}=0\iff x=-\frac12$; $f'<0$ antes y $>0$ después. $f\left(-\frac12\right)=\sqrt{\frac14-\frac12+1}=\sqrt{\frac34}=\frac{\sqrt3}2$.`], a: R`$y=x+\frac12$ (en $+\infty$) e $y=-x-\frac12$ (en $-\infty$)`,
        plot: { fns: [{ f: x => Math.sqrt(x * x + x + 1), lbl: 'f(x)' }], x: [-6, 6], y: [-1, 7], ob: [[1, 0.5], [-1, -0.5]], pts: [[0, 1, false], [-0.5, Math.sqrt(3) / 2, false, 'mín']] } },
      // Modelos aplicados
      { id: 'M1', set: M, n: '1', lvl: 2, t: 'Continuidad con dos parámetros', q: R`$g(t)=\begin{cases}\dfrac{e^t-2a+bt-1}{t-1} & t<0\\ t+2 & 0\le t<1\\ t^2-8-4a+7b & t\ge1\end{cases}$. Calcula $a$ y $b$ para que $g$ sea continua.`,
        s: [R`Cada trozo es continuo en su intervalo (en el primero $t-1\neq0$ porque $t<0$). Solo hay que estudiar los puntos de cambio, $t=0$ y $t=1$.`,
          RL.cont + R`<strong>En $t=0$.</strong> Por la izquierda, sustituyendo: $\dfrac{e^0-2a+b\cdot0-1}{0-1}=\dfrac{1-2a-1}{-1}=\dfrac{-2a}{-1}=2a$. Por la derecha y el valor: $g(0)=0+2=2$.`,
          R`$2a=2\Rightarrow a=1$.`,
          R`<strong>En $t=1$.</strong> Por la izquierda: $\lim_{t\to1^-}(t+2)=3$. Valor: $g(1)=1-8-4a+7b=-7-4a+7b$, y con $a=1$: $-11+7b$.`,
          R`$-11+7b=3\Rightarrow7b=14\Rightarrow b=2$.`], a: R`$a=1$, $\;b=2$` },
      { id: 'M2', set: M, n: '2', lvl: 2, t: 'Un sistema sin solución', q: R`$g(t)=\begin{cases}t^2+a-b & t<0\\ 2t+1 & 0\le t<1\\ t^2-3+b-a & t\ge1\end{cases}$. Calcula $a$ y $b$ para que $g$ sea continua.`,
        s: [RL.cont + R`<strong>En $t=0$:</strong> $\lim_{t\to0^-}(t^2+a-b)=a-b$ y $g(0)=2\cdot0+1=1$. Condición: $a-b=1$.`,
          R`<strong>En $t=1$:</strong> $\lim_{t\to1^-}(2t+1)=3$ y $g(1)=1-3+b-a=b-a-2$. Condición: $b-a-2=3\Rightarrow b-a=5\Rightarrow a-b=-5$.`,
          rl('Sistema incompatible', R`Si dos ecuaciones piden valores distintos a la misma expresión, no hay solución.`) + R`$a-b$ no puede valer a la vez $1$ y $-5$.`], a: R`No existen $a$ y $b$: la función no puede ser continua.` },
      { id: 'M3', set: M, n: '3', lvl: 3, t: 'Cuatro parámetros', q: R`$V(t)=\begin{cases}\dfrac{a\cos(ct)}{t-1} & t\le0\\ t^2+(b+4)t-8d+b & 0<t<2\\ -11+4t+2a+d & t\ge2\end{cases}$. Calcula $a$, $b$, $c$ y $d$ para que $V$ sea continua.`,
        s: [RL.cont + R`<strong>En $t=0$:</strong> $V(0)=\dfrac{a\cos0}{0-1}=\dfrac{a\cdot1}{-1}=-a$. Por la derecha: $0+0-8d+b=b-8d$. Igualando: $-a=b-8d\Rightarrow a+b-8d=0$.`,
          R`<strong>En $t=2$:</strong> por la izquierda $4+2(b+4)-8d+b=4+2b+8-8d+b=12+3b-8d$. Valor: $V(2)=-11+8+2a+d=-3+2a+d$.`,
          R`Igualando: $12+3b-8d=-3+2a+d\Rightarrow2a-3b+9d=15$.`,
          R`$c$ no aparece en ninguna ecuación (en $t=0$, $\cos(c\cdot0)=\cos0=1$): $c$ puede ser cualquier número.`,
          rl('Sistema compatible indeterminado', R`Menos ecuaciones que incógnitas: infinitas soluciones, que se escriben en función de una incógnita (parámetro).`) + R`De la primera: $a=8d-b$. Sustituyendo en la segunda: $2(8d-b)-3b+9d=15\Rightarrow16d-2b-3b+9d=15\Rightarrow25d-5b=15$.`,
          R`$5b=25d-15\Rightarrow b=5d-3$. Y $a=8d-(5d-3)=3d+3$.`,
          R`Ejemplo: $d=0\Rightarrow a=3,\ b=-3$. Comprobación: $3+(-3)-0=0$ ✓ y $6+9+0=15$ ✓.`], a: R`Infinitas soluciones: $a=3+3d$, $\;b=5d-3$, con $c$ y $d$ cualesquiera.` },
      { id: 'M4', set: M, n: '4', lvl: 3, t: 'Con el número e', q: R`$g(t)=\begin{cases}\left(\dfrac{5t+4}{t^2+4}\right)^{a/t} & -\frac45\le t<0\\ 2t+1 & 0\le t<1\\ t^2-3+2a+b & t\ge1\end{cases}$. Calcula $a$ y $b$ para que sea continua.`,
        s: [R`<strong>En $t=0$.</strong> Por la izquierda, la base $\to\frac{0+4}{0+4}=1$ y el exponente $\frac at\to\infty$: $1^\infty$ (si $a\neq0$).`,
          RL.e1 + R`$f-1=\dfrac{5t+4}{t^2+4}-1=\dfrac{5t+4-t^2-4}{t^2+4}=\dfrac{5t-t^2}{t^2+4}=\dfrac{t(5-t)}{t^2+4}$.`,
          R`$g\,(f-1)=\dfrac at\cdot\dfrac{t(5-t)}{t^2+4}=\dfrac{a(5-t)}{t^2+4}$ (se tacha la $t$) $\to\dfrac{5a}{4}$. Límite: $e^{5a/4}$.`,
          RL.cont + R`$g(0)=2\cdot0+1=1$: $\;e^{5a/4}=1=e^0\Rightarrow\frac{5a}4=0\Rightarrow a=0$. (Con $a=0$ la función es $1^0=1$, que también tiende a 1 ✓.)`,
          R`<strong>En $t=1$:</strong> $\lim_{t\to1^-}(2t+1)=3$ y $g(1)=1-3+2a+b=-2+b$ (con $a=0$). $\;-2+b=3\Rightarrow b=5$.`], a: R`$a=0$, $\;b=5$` },
      { id: 'M5', set: M, n: '5', lvl: 2, t: 'Temperatura y medicamento', q: R`$T(x)=\begin{cases}37 & x\le1\\ 9ax^2-3bx & 1<x<2\\ 38 & x\ge2\end{cases}$. Calcula $a$ y $b$ para que la temperatura cambie de forma continua.`,
        s: [RL.cont + R`En $x=1$: $T(1)=37$ y $\lim_{x\to1^+}(9ax^2-3bx)=9a-3b$. Condición: $9a-3b=37$.`,
          R`En $x=2$: $\lim_{x\to2^-}=9a\cdot4-3b\cdot2=36a-6b$ y $T(2)=38$. Condición: $36a-6b=38$.`,
          rl('Método de reducción', R`Se multiplica una ecuación para igualar los coeficientes de una incógnita y se restan.`) + R`Primera por 2: $18a-6b=74$. Restando a la segunda: $(36a-6b)-(18a-6b)=38-74\Rightarrow18a=-36\Rightarrow a=-2$.`,
          R`Sustituyendo: $9(-2)-3b=37\Rightarrow-18-3b=37\Rightarrow-3b=55\Rightarrow b=-\frac{55}{3}$.`], a: R`$a=-2$, $\;b=-\frac{55}{3}\approx-18{,}33$` },
      { id: 'M6', set: M, n: '6', lvl: 1, t: 'Seno a trozos', q: R`$f(x)=\begin{cases}a+\sin(bx) & x\le0\\ \dfrac{x}{x+1} & x>0\end{cases}$. ¿Qué valores de $a$ y $b$ la hacen continua?`,
        s: [R`Cada trozo es continuo en su intervalo ($x+1\neq0$ si $x>0$). Solo falta $x=0$.`,
          RL.cont + R`$f(0)=a+\sin(b\cdot0)=a+\sin0=a$. Por la derecha: $\lim_{x\to0^+}\frac{x}{x+1}=\frac01=0$.`,
          R`Hace falta $a=0$; $b$ no interviene (multiplica a $0$).`], a: R`$a=0$ y $b$ cualquier número real` },
      { id: 'M7', set: M, n: '7', lvl: 2, t: 'Altura a lo largo de la vida', q: R`$H(t)=170+\dfrac{190t-1560}{(t+1)^2+12}$ (cm, $t$ en años). (a) ¿A qué edad mide un metro? (b) ¿Qué altura alcanzaría con una vida muy larga?`,
        s: [R`Comprobación inicial: $H(0)=170+\frac{-1560}{1+12}=170-120=50$ cm al nacer.`,
          R`(a) $H(t)=100\Rightarrow\dfrac{190t-1560}{(t+1)^2+12}=100-170=-70$.`,
          R`Multiplicando en cruz y desarrollando $(t+1)^2+12=t^2+2t+13$: $\;190t-1560=-70t^2-140t-910$.`,
          R`Todo a un lado: $70t^2+330t-650=0$, y dividiendo entre 10: $7t^2+33t-65=0$.`,
          rl('Ecuación de 2º grado', R`$t=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`) + R`$\Delta=33^2+4\cdot7\cdot65=1089+1820=2909$. $\;t=\dfrac{-33\pm\sqrt{2909}}{14}=\dfrac{-33\pm53{,}94}{14}$: $t\approx1{,}50$ (la negativa no vale, es una edad).`,
          RL.linf + R`(b) En la fracción, grado de arriba 1 < grado de abajo 2: $\to0$. $\;\lim_{t\to\infty}H(t)=170+0=170$ cm.`], a: R`(a) Con unos 1,5 años. (b) 170 cm.`,
        plot: { fns: [{ f: t => 170 + (190 * t - 1560) / ((t + 1) ** 2 + 12), lbl: 'H(t)' }], x: [0, 40], y: [0, 200], ha: [170], pts: [[1.4954, 100, false, '1 m'], [0, 50, false]], xl: 't (años)' } },
      { id: 'M8', set: M, n: '8', lvl: 1, t: 'Tendencia de una población', q: R`$N(t)=N_0\dfrac{e^{2t}}{e^{2t}-2}$. ¿Cuál es la tendencia de la población?`,
        s: [R`$t\to\infty$: $\frac\infty\infty$.`,
          rl('Dividir entre la exponencial dominante', R`Se divide arriba y abajo entre $e^{kt}$; $\;\dfrac{1}{e^{kt}}=e^{-kt}\to0$.`) + R`$\dfrac{e^{2t}/e^{2t}}{(e^{2t}-2)/e^{2t}}=\dfrac{1}{1-2e^{-2t}}$, así que $N(t)=N_0\dfrac{1}{1-2e^{-2t}}$.`,
          R`$e^{-2t}\to0$: $\;N(t)\to N_0\cdot\frac1{1-0}=N_0$.`,
          R`Nota: el modelo solo tiene sentido (población positiva) para $e^{2t}>2$, es decir $2t>\ln2$, $t>\frac{\ln2}{2}\approx0{,}35$; a partir de ahí la población disminuye hacia $N_0$.`], a: R`Tiende a estabilizarse en $N_0$.` },
      { id: 'M9', set: M, n: '9', lvl: 1, t: 'Barra que se enfría', q: R`$T(x,t)=K_1e^{-a_1t}\sin(b_1x)+K_2e^{-a_2t}\sin(b_2x)$ con $a_1,a_2,b_1,b_2>0$. ¿A qué valor tiende la temperatura en un punto $x$?`,
        s: [R`Para $x$ fijo, $\sin(b_1x)$ y $\sin(b_2x)$ son números fijos entre $-1$ y $1$.`,
          R`$a_1,a_2>0$: $\;e^{-a_1t}\to e^{-\infty}=0$ y $e^{-a_2t}\to0$.`,
          rl('Acotada por algo que tiende a 0', R`$\text{(acotado)}\cdot(\to0)\to0$`) + R`Cada sumando es $K\cdot(\to0)\cdot\text{(entre }-1\text{ y }1)\to0$, y la suma $0+0=0$.`], a: 'A 0 en todos los puntos.' },
      { id: 'M10', set: M, n: '10', lvl: 2, t: 'Población con oscilaciones', q: R`$N(t)=5\left(\sin\frac{100}{t}+1\right)\dfrac{e^{2t}}{10+e^{2t}}$. Calcula $\lim_{t\to+\infty}N(t)$.`,
        s: [rl('Límite de un producto', R`$\lim(fg)=\lim f\cdot\lim g$ si los dos existen (y no sale $0\cdot\infty$).`) + R`Primer factor: $\frac{100}{t}\to0$ y $\sin0=0$ (el seno es continuo), así que $5\left(\sin\frac{100}t+1\right)\to5(0+1)=5$.`,
          rl('Dividir entre la exponencial dominante', R`$\dfrac{1}{e^{kt}}=e^{-kt}\to0$`) + R`Segundo factor: $\dfrac{e^{2t}}{10+e^{2t}}=\dfrac{1}{10e^{-2t}+1}\to\dfrac{1}{0+1}=1$.`,
          R`Producto: $5\cdot1=5$.`], a: '$5$' },
      { id: 'M11', set: M, n: '11', lvl: 2, t: 'Calcular un parámetro', q: R`$N(t)=K\dfrac{t^2+1}{t^2+R}$ ($t\ge0$, $K,R>0$). Calcula la tendencia. Si la tendencia es 100 y $N(0)=10$, ¿cuánto vale $R$?`,
        s: [RL.linf + R`$\dfrac{t^2+1}{t^2+R}$: mismo grado, cociente de coeficientes $\frac11=1$. $\;\lim_{t\to\infty}N(t)=K\cdot1=K$.`,
          R`Tendencia 100 $\Rightarrow K=100$.`,
          R`$N(0)=K\cdot\dfrac{0+1}{0+R}=\dfrac{100}{R}$. Con $N(0)=10$: $\frac{100}R=10\Rightarrow R=\frac{100}{10}=10$.`], a: R`Tendencia $K$; $\;K=100$ y $R=10$.` },
      { id: 'M12', set: M, n: '12', lvl: 3, t: 'Modelo logístico en una isla', q: R`$N(t)=\dfrac{N_0N_{\max}}{N_0+(N_{\max}-N_0)e^{-rt}}$. (a) Comprueba que $N(0)=N_0$ y que $\lim_{t\to\infty}N(t)=N_{\max}$. (b) Con $N_0=10$ y $N_{\max}=1000$, halla $r$ para que en 5 años se triplique la población. ¿Cuánto tarda después en volver a triplicarse? ¿Cuántos individuos hay a los 20 años?`,
        s: [R`(a) $e^0=1$: $N(0)=\dfrac{N_0N_{\max}}{N_0+N_{\max}-N_0}=\dfrac{N_0N_{\max}}{N_{\max}}=N_0$ ✓.`,
          R`Si $t\to\infty$, $e^{-rt}\to0$ (con $r>0$): $N\to\dfrac{N_0N_{\max}}{N_0+0}=N_{\max}$ ✓.`,
          R`(b) $N(t)=\dfrac{10\cdot1000}{10+990e^{-rt}}=\dfrac{10\,000}{10+990e^{-rt}}$. Triplicarse en 5 años: $N(5)=30$.`,
          R`$\dfrac{10\,000}{10+990e^{-5r}}=30\Rightarrow10+990e^{-5r}=\dfrac{10\,000}{30}=\dfrac{1000}3\Rightarrow990e^{-5r}=\dfrac{1000}3-\dfrac{30}3=\dfrac{970}{3}$.`,
          R`$e^{-5r}=\dfrac{970}{3\cdot990}=\dfrac{970}{2970}=\dfrac{97}{297}$.`,
          rl('Despejar un exponente', R`$e^M=k\iff M=\ln k$; y $-\ln\frac ab=\ln\frac ba$`) + R`$-5r=\ln\frac{97}{297}\Rightarrow r=\frac15\ln\frac{297}{97}\approx\frac{1{,}119}{5}\approx0{,}2238$.`,
          R`Triplicarse otra vez (de 30 a 90): $\dfrac{10\,000}{10+990e^{-rt}}=90\Rightarrow990e^{-rt}=\dfrac{1000}9-10=\dfrac{910}{9}\Rightarrow e^{-rt}=\dfrac{910}{8910}=\dfrac{91}{891}$.`,
          R`$t=\dfrac{\ln(891/91)}{r}\approx\dfrac{2{,}281}{0{,}2238}\approx10{,}19$ años. Es decir, unos $5{,}19$ años después de los primeros 5 (más que 5: el crecimiento se va frenando).`,
          R`$N(20)=\dfrac{10\,000}{10+990e^{-20r}}$, con $e^{-20r}=\left(e^{-5r}\right)^4=\left(\frac{97}{297}\right)^4\approx0{,}01138$: $\;\dfrac{10\,000}{10+11{,}26}\approx470$ individuos.`], a: R`$r\approx0{,}224$; $\approx5{,}2$ años más; $\approx470$ individuos a los 20 años.`,
        plot: { fns: [{ f: t => 10000 / (10 + 990 * Math.exp(-0.2238042 * t)), lbl: 'N(t)' }], x: [0, 50], y: [0, 1100], ha: [1000], pts: [[5, 30, false, '30'], [10.194, 90, false, '90'], [20, 470.3, false, '≈470']], xl: 't (años)' } },
    ],
    prac: ['limInf', 'lim00', 'limConj', 'limE', 'contParam', 'asintVH', 'asintOb'],
    links: [
      { t: 'Khan Academy · Límites y continuidad (español)', u: 'https://es.khanacademy.org/math/calculus-1/cs1-limits-and-continuity', d: 'Unidad completa con vídeos y práctica autocorregida.' },
      { t: 'Límites resueltos · Matemáticas 1º de grado (Universidad de Zaragoza)', u: 'https://ocw.unizar.es/ciencias-experimentales/matematicas-primer-curso-grado-ciencia-tecnologia-alimentos/bloques/bloque1/ejercicios/tema2_resueltos_limites.pdf', d: 'Ejercicios resueltos de nivel universitario muy parecidos a los de la Relación 2.' },
      { t: 'Calculadora gráfica GeoGebra', u: 'https://www.geogebra.org/graphing?lang=es', d: 'Dibuja la función y sus asíntotas para comprobar tus resultados.' },
      { t: 'Vídeos: indeterminaciones (0/0, ∞/∞, ∞−∞, 1^∞)', u: 'https://www.youtube.com/results?search_query=limites+indeterminaciones+explicacion+unicoos', d: 'Búsqueda de vídeos en español.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMA 3 · DERIVACIÓN (apuntes de Irene, Relación 3 y Cálculo de der.)  */
  /* ===================================================================== */
  const D = 'Relación 3 · Cálculo de derivadas', TG = 'Relación 3 · Rectas tangentes', RF = 'Relación 3 · Estudio de funciones',
    RC = 'Relación 3 · Continuidad y derivabilidad', RO = 'Relación 3 · Optimización';
  const arr = c => '<td>' + (c === '+' ? '↗' : c === '-' ? '↘' : c) + '</td>';
  const mono = (ivs, rows, fr, lbl) => '<div class="tw"><table class="t sg"><thead><tr><th></th>' + ivs.map(i => '<th>$' + i + '$</th>').join('') + '</tr></thead><tbody>' +
    rows.map(([l, cells]) => '<tr><td>' + l + '</td>' + sg(cells) + '</tr>').join('') +
    (fr ? '<tr><td>' + (lbl || '$f$') + '</td>' + fr.map(arr).join('') + '</tr>' : '') + '</tbody></table></div>';
  const der = (id, lvl, f, steps, ans) => ({ id: 'D' + id, set: D, n: String(id), lvl, q: R`Calcula la derivada de $f(x)=` + f + '$.', s: steps, a: ans });
  const S3 = Math.sqrt(3);
  T.push({
    id: 'derivadas', group: 'temario', title: 'Tema 3 · Derivación', short: 'Tema 3 · Derivadas',
    sheet: R`
# La derivada
$$f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$$
- **Tasa de variación media** en $[a,b]$: $\frac{f(b)-f(a)}{b-a}$ = pendiente de la secante
- **Tasa instantánea** $f'(x_0)$ = pendiente de la tangente (velocidad, ritmo de cambio)
- Unidades de $f'$: unidades de $f$ entre unidades de $x$ (litros/hora, ppm/año…)
# Recta tangente en $x_0$
$$y=f(x_0)+f'(x_0)\,(x-x_0)$$
? Dos números: el punto $f(x_0)$ y la pendiente $f'(x_0)$
# Derivabilidad en un punto
- Laterales: $f'_-(x_0)$ (por la izquierda) y $f'_+(x_0)$ (por la derecha)
> Derivable en $x_0$ $\iff$ existen los dos laterales y son iguales
- Derivable $\Rightarrow$ continua. **Al revés no**: $|x|$ es continua en $0$ pero tiene un pico ($f'_-=-1$, $f'_+=1$)
! Si no es continua, ya no es derivable: **primero continuidad**
- A trozos: en cada punto de cambio, continua + derivadas de los trozos iguales a cada lado
# Derivadas inmediatas (con la regla de la cadena, $u=u(x)$)
| $f$ | $f'$ |
|---|---|
| $k$ | $0$ |
| $u^n$ | $n\,u^{n-1}u'$ |
| $\sqrt u$ | $\dfrac{u'}{2\sqrt u}$ |
| $e^u$ | $e^u\,u'$ |
| $a^u$ | $a^u\ln a\;u'$ |
| $\ln u$ | $\dfrac{u'}{u}$ |
| $\log_a u$ | $\dfrac{u'}{u\ln a}$ |
| $\sin u$ | $\cos u\;u'$ |
| $\cos u$ | $-\sin u\;u'$ |
| $\tan u$ | $\dfrac{u'}{\cos^2u}=(1+\tan^2u)\,u'$ |
| $\arcsin u$ | $\dfrac{u'}{\sqrt{1-u^2}}$ |
| $\arccos u$ | $-\dfrac{u'}{\sqrt{1-u^2}}$ |
| $\arctan u$ | $\dfrac{u'}{1+u^2}$ |
# Reglas
- $(kf)'=kf'$ · $(f\pm g)'=f'\pm g'$
- Producto: $(fg)'=f'g+fg'$
- Cociente: $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$
- Cadena: $\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$ («derivada de fuera × derivada de dentro»)
- $f^g$: $f^g=e^{g\ln f}\Rightarrow(f^g)'=f^g\left(g'\ln f+g\dfrac{f'}{f}\right)$
! $x^x$ no es $x\cdot x^{x-1}$: $(x^x)'=x^x(\ln x+1)$
# Monotonía y extremos
- $f'>0$ en $I$ → **crece** · $f'<0$ → **decrece**
- Punto crítico: $f'(x_0)=0$ o $f$ no derivable en $x_0$
- Máximo: $f'$ pasa de $+$ a $-$ · Mínimo: de $-$ a $+$ · Sin cambio de signo: no hay extremo ($x^3$ en $0$)
- Con la segunda: $f'(x_0)=0$ y $f''(x_0)<0$ → máximo; $f''(x_0)>0$ → mínimo
# Curvatura
- $f''>0$ → **convexa** $\cup$ · $f''<0$ → **cóncava** $\cap$
- Punto de inflexión: cambia la curvatura ($f''$ cambia de signo)
? Convexa = sonrisa (∪, $+$); cóncava = tristeza (∩, $-$)
# Representar una función
1. Dominio, continuidad, cortes con los ejes, simetría, signo, periodicidad
2. Asíntotas (verticales, horizontales, oblicuas)
3. Monotonía: signo de $f'$ → máximos y mínimos
4. Curvatura: signo de $f''$ → inflexión
5. Tabla con todo y dibujar
# Optimización
1. Dibujo y variables
2. Función a optimizar (coste, área, superficie…)
3. Ligadura → despejar → función de **una** variable
4. $f'=0$ y comprobar ($f''$ o signo de $f'$, y los bordes)
5. Responder con unidades
# L'Hôpital
- Si sale $\frac00$ o $\frac\infty\infty$: $\lim\frac fg=\lim\frac{f'}{g'}$ (se puede repetir)
- $\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$ · $\lim_{x\to0}\frac{\sin x}x=1$
`,
    src: 'Apuntes del Tema 3 (Derivación, primera parte), Relación 3 (19 ejercicios), Relación 3 · Cálculo de derivadas y formulario de derivadas',
    intro: R`Qué es la derivada (tasa de variación y pendiente de la tangente), derivabilidad en un punto y a trozos, tabla de derivadas y reglas, y sus aplicaciones: crecimiento, máximos y mínimos, curvatura, representación gráfica, L'Hôpital y problemas de optimización.`,
    theory: [
      { t: 'Qué es la derivada: tasa de variación', h: R`
<p><strong>Ejemplo del depósito.</strong> Una cañería vierte agua en un depósito; $V(t)$ es el volumen (litros) en el instante $t$ (horas). Entre $t=a$ y $t=b$ han entrado $V(b)-V(a)$ litros, así que en promedio han entrado</p>
$$\frac{V(b)-V(a)}{b-a}\ \text{litros/hora}\qquad\text{(tasa de variación media)}$$
<p>Si acercamos $b$ a $a$ cada vez más, obtenemos cuánto entra <em>justo en el instante</em> $a$:</p>
$$V'(a)=\lim_{t\to a}\frac{V(t)-V(a)}{t-a}=\lim_{h\to0}\frac{V(a+h)-V(a)}{h}\qquad\text{(tasa de variación instantánea)}$$
<p><strong>Ejemplo del coche.</strong> Si $x(t)$ es la distancia recorrida (m) en el instante $t$ (s), la tasa media entre $0$ y $1$ es la velocidad media en ese segundo, y $x'(t)$ es la <strong>velocidad en el instante</strong> $t$ (m/s).</p>
<div class="key"><p>La derivada mide <strong>lo rápido que cambia</strong> $f$ en un punto. Sus unidades son las de $f$ divididas entre las de $x$.</p></div>` },
      { t: 'Interpretación geométrica: la recta tangente', h: R`
<ul><li>La tasa media entre $(a,f(a))$ y $(b,f(b))$ es la <strong>pendiente de la recta secante</strong> que pasa por esos dos puntos: positiva si $f(b)>f(a)$, negativa si $f(b)<f(a)$.</li>
<li>La tasa instantánea $f'(x_0)$ es la <strong>pendiente de la recta tangente</strong> a la gráfica en $(x_0,f(x_0))$: la recta que mejor aproxima la gráfica cerca de $x_0$.</li></ul>
$$\boxed{\,y=f(x_0)+f'(x_0)\,(x-x_0)\,}$$
<p>Mueve $h$ hacia $0$: la secante se convierte en la tangente (discontinua). Mueve $x_0$ para ver la tangente en otros puntos.</p>
<div data-w="plot" data-id="secante"></div>
<div class="ej"><p><strong>Recta tangente a $f(x)=x^3-3x^2+5x+1$ en $x=1$.</strong> $f(1)=1-3+5+1=4$. Con la definición:</p>
<p>$$f'(1)=\lim_{x\to1}\frac{x^3-3x^2+5x+1-4}{x-1}=\lim_{x\to1}\frac{x^3-3x^2+5x-3}{x-1}=\Big[\tfrac00\Big]$$ Por Ruffini, $x^3-3x^2+5x-3=(x-1)(x^2-2x+3)$, así que $f'(1)=\lim_{x\to1}(x^2-2x+3)=2$.</p>
<p>Tangente: $y=2(x-1)+4$, es decir, $y=2x+2$. (Con las reglas: $f'(x)=3x^2-6x+5$ y $f'(1)=2$.)</p></div>` },
      { t: 'Derivabilidad en un punto', h: R`
<p>$f$ es <strong>derivable en $x_0$</strong> si existe (y es finito) el límite $\displaystyle f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$.</p>
<p>Derivadas laterales: $\displaystyle f'_+(x_0)=\lim_{x\to x_0^+}\frac{f(x)-f(x_0)}{x-x_0}$ (por la derecha) y $\displaystyle f'_-(x_0)=\lim_{x\to x_0^-}\frac{f(x)-f(x_0)}{x-x_0}$ (por la izquierda).</p>
<div class="key"><p><strong>Teorema.</strong> $f$ es derivable en $x_0$ si y solo si es derivable por la derecha y por la izquierda y $f'_+(x_0)=f'_-(x_0)$.</p></div>
<div class="ej"><p>$f(x)=\begin{cases}x^2 & x\le0\\ x & x>0\end{cases}$. $\;f'_+(0)=\lim_{x\to0^+}\frac{x-0}{x}=1$ y $f'_-(0)=\lim_{x\to0^-}\frac{x^2}{x}=\lim x=0$. Son distintas: <strong>no es derivable en $0$</strong> (hay un pico).</p>
<p>$f(x)=\begin{cases}x^2 & x\ge0\\ x^3 & x<0\end{cases}$. $\;f'_+(0)=\lim_{x\to0^+}\frac{x^2}{x}=0$ y $f'_-(0)=\lim_{x\to0^-}\frac{x^3}{x}=0$. Son iguales: <strong>sí es derivable en $0$</strong>, con $f'(0)=0$.</p></div>
<div class="key"><p><strong>Teorema.</strong> Si $f$ es derivable en $x_0$, entonces es continua en $x_0$. Por tanto, si <strong>no</strong> es continua, tampoco es derivable.</p></div>
<div class="ojo"><p>El recíproco es falso: $f(x)=|x|$ es continua en $0$, pero $f'_+(0)=\lim_{x\to0^+}\frac{x}{x}=1$ y $f'_-(0)=\lim_{x\to0^-}\frac{-x}{x}=-1$. No es derivable: la gráfica tiene un <strong>pico</strong> (acercándose por la izquierda la pendiente es negativa y por la derecha positiva).</p></div>
<div data-w="plot" data-id="pico"></div>` },
      { t: 'La función derivada desde la definición', h: R`
<p>Si calculamos $f'(x_0)$ para un $x_0$ cualquiera, obtenemos una nueva función, la <strong>función derivada</strong> $f'(x)$.</p>
<div class="ej"><p>$f(x)=x^2-1$: $\displaystyle f'(x_0)=\lim_{x\to x_0}\frac{x^2-1-x_0^2+1}{x-x_0}=\lim_{x\to x_0}\frac{(x-x_0)(x+x_0)}{x-x_0}=2x_0$. Así $f'(x)=2x$, $\;f'(1)=2$ y $f'(2)=4$.</p></div>
<div class="ej"><p>$f(x)=x+2x^2$: $\displaystyle f'(x_0)=\lim_{x\to x_0}\frac{2x^2-2x_0^2+x-x_0}{x-x_0}=\lim_{x\to x_0}\frac{(x-x_0)\big(2(x+x_0)+1\big)}{x-x_0}=4x_0+1$. Así $f'(x)=4x+1$.</p></div>
<p>Igual se demuestran las derivadas inmediatas: $(a)'=0$ (el cociente vale $\frac{a-a}{x-x_0}=0$), $(ax)'=a$, y $(x^n)'=nx^{n-1}$ usando $x^n-x_0^n=(x-x_0)(x^{n-1}+x^{n-2}x_0+\dots+x_0^{n-1})$.</p>
<div class="note"><p>En los ejercicios no se usa la definición salvo que lo pidan o en los puntos de cambio de una función a trozos; lo normal es usar la tabla y las reglas.</p></div>` },
      { t: 'Derivadas inmediatas', h: R`
<div class="tw"><table class="t"><thead><tr><th>Función</th><th>Derivada</th><th>Con la cadena ($u=u(x)$)</th></tr></thead><tbody>
<tr><td>$k$ (constante)</td><td>$0$</td><td>—</td></tr>
<tr><td>$ax$</td><td>$a$</td><td>—</td></tr>
<tr><td>$x^n$ ($n$ cualquiera)</td><td>$nx^{n-1}$</td><td>$n\,u^{n-1}\,u'$</td></tr>
<tr><td>$x^{p/q}=\sqrt[q]{x^p}$</td><td>$\frac pq\,x^{\frac pq-1}$</td><td>$\frac pq\,u^{\frac pq-1}\,u'$</td></tr>
<tr><td>$\sqrt x$</td><td>$\dfrac1{2\sqrt x}$</td><td>$\dfrac{u'}{2\sqrt u}$</td></tr>
<tr><td>$\frac1x$</td><td>$-\dfrac1{x^2}$</td><td>$-\dfrac{u'}{u^2}$</td></tr>
<tr><td>$e^x$</td><td>$e^x$</td><td>$e^u\,u'$</td></tr>
<tr><td>$a^x$ ($a>0$)</td><td>$a^x\ln a$</td><td>$a^u\ln a\;u'$</td></tr>
<tr><td>$\ln x$</td><td>$\dfrac1x$</td><td>$\dfrac{u'}u$</td></tr>
<tr><td>$\log_a x$</td><td>$\dfrac{1}{x\ln a}=\dfrac1x\log_a e$</td><td>$\dfrac{u'}{u\ln a}$</td></tr>
<tr><td>$\sin x$</td><td>$\cos x$</td><td>$\cos u\;u'$</td></tr>
<tr><td>$\cos x$</td><td>$-\sin x$</td><td>$-\sin u\;u'$</td></tr>
<tr><td>$\tan x$</td><td>$\dfrac1{\cos^2x}=1+\tan^2x$</td><td>$\dfrac{u'}{\cos^2u}$</td></tr>
<tr><td>$\cot x$</td><td>$-\dfrac1{\sin^2x}=-1-\cot^2x$</td><td>$-\dfrac{u'}{\sin^2u}$</td></tr>
<tr><td>$\arcsin x$</td><td>$\dfrac1{\sqrt{1-x^2}}$</td><td>$\dfrac{u'}{\sqrt{1-u^2}}$</td></tr>
<tr><td>$\arccos x$</td><td>$-\dfrac1{\sqrt{1-x^2}}$</td><td>$-\dfrac{u'}{\sqrt{1-u^2}}$</td></tr>
<tr><td>$\arctan x$</td><td>$\dfrac1{1+x^2}$</td><td>$\dfrac{u'}{1+u^2}$</td></tr>
<tr><td>$\operatorname{arccot} x$</td><td>$-\dfrac1{1+x^2}$</td><td>$-\dfrac{u'}{1+u^2}$</td></tr>
</tbody></table></div>
<p>Ejemplo de raíz como potencia: $f(x)=\sqrt[3]{x}=x^{1/3}\Rightarrow f'(x)=\frac13x^{-2/3}=\dfrac{1}{3\sqrt[3]{x^2}}$.</p>
<p>La de la tangente sale del cociente: $\left(\frac{\sin x}{\cos x}\right)'=\frac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}=\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac1{\cos^2x}$.</p>
<div class="ojo"><p>$\arcsin$ y $\arccos$ solo están definidas en $[-1,1]$, y sus derivadas en $(-1,1)$.</p></div>
<div class="mnemo"><p>Seno → coseno → <strong>menos</strong> seno: al derivar el coseno aparece el signo menos. Y todas las «co» ($\cos$, $\cot$, $\arccos$, $\operatorname{arccot}$) llevan un menos en la derivada.</p></div>` },
      { t: 'Reglas de derivación', h: R`
<div class="tw"><table class="t"><thead><tr><th>Regla</th><th>Fórmula</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Por una constante</td><td>$(kf)'=k\,f'$</td><td>$(3x^2)'=3\cdot2x=6x$</td></tr>
<tr><td>Suma y resta</td><td>$(f\pm g)'=f'\pm g'$</td><td>$(e^x+\ln x)'=e^x+\frac1x$</td></tr>
<tr><td>Producto</td><td>$(fg)'=f'g+fg'$</td><td>$\big(e^x(x^2+1)\big)'=e^x(x^2+1)+e^x\cdot2x=e^x(x+1)^2$</td></tr>
<tr><td>Cociente</td><td>$\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$</td><td>$\left(\dfrac{\ln x}{x+1}\right)'=\dfrac{\frac1x(x+1)-\ln x}{(x+1)^2}=\dfrac{x+1-x\ln x}{x(x+1)^2}$</td></tr>
<tr><td>Cadena</td><td>$\big(g(f(x))\big)'=g'(f(x))\,f'(x)$</td><td>$\left(e^{x^2}\right)'=e^{x^2}\cdot2x$</td></tr>
<tr><td>Exponencial $f^g$</td><td>$(f^g)'=f^g\left(g'\ln f+g\dfrac{f'}{f}\right)$</td><td>$(x^x)'=x^x\left(\ln x+x\cdot\frac1x\right)=x^x(\ln x+1)$</td></tr>
</tbody></table></div>
<div class="key"><p><strong>Regla de la cadena:</strong> se deriva la función «de fuera» dejando dentro lo que hay, y se multiplica por la derivada de «lo de dentro». Si hay varias capas, una derivada por capa.</p></div>
<p>Para $f^g$ (base y exponente variables) se escribe $f^g=e^{\ln f^{\,g}}=e^{g\ln f}$ y se deriva como $e^u$ con $u=g\ln f$.</p>
<div class="ojo"><p>$x^x$ no es una potencia ($x^n$) ni una exponencial ($a^x$): hay que usar el truco de $e^{g\ln f}$.</p></div>` },
      { t: 'Ejemplos resueltos', h: R`
<ul>
<li>$f(x)=\dfrac{e^x+\cos x}{\sin x}$: $\;f'(x)=\dfrac{(e^x-\sin x)\sin x-(e^x+\cos x)\cos x}{\sin^2x}=\dfrac{e^x(\sin x-\cos x)-1}{\sin^2x}$ (porque $\sin^2x+\cos^2x=1$).</li>
<li>$h(x)=(\cos x)^2$: fuera $u^2$, dentro $\cos x$. $\;h'(x)=2\cos x\cdot(-\sin x)=-2\sin x\cos x$.</li>
<li>$h(x)=\cos(x^2)$: fuera $\cos u$, dentro $x^2$. $\;h'(x)=-\sin(x^2)\cdot2x$.</li>
<li>$h(x)=e^{x^3+x^2+x+1}$: $\;h'(x)=e^{x^3+x^2+x+1}(3x^2+2x+1)$.</li>
<li>$h(x)=\sqrt{2x+\ln x}$: $\;h'(x)=\dfrac{2+\frac1x}{2\sqrt{2x+\ln x}}$.</li>
<li>$h(x)=\tan(x^3)$: $\;h'(x)=\dfrac{3x^2}{\cos^2(x^3)}$.</li>
<li>$f(x)=\sin(2-x^2)\cos(3x)$: producto y dos cadenas. $\;f'(x)=-2x\cos(2-x^2)\cos(3x)-3\sin(2-x^2)\sin(3x)$.</li>
<li>$h(x)=2^{-x^3+x^2-2}$: $\;h'(x)=2^{-x^3+x^2-2}\ln2\cdot(-3x^2+2x)$.</li>
</ul>` },
      { t: 'Funciones a trozos con parámetros', h: R`
<p>Para estudiar continuidad y derivabilidad de una función a trozos:</p>
<ol><li>Cada trozo es continuo y derivable en su intervalo abierto (si es polinomio, exponencial…; cuidado con denominadores, raíces y logaritmos).</li>
<li>En cada <strong>punto de cambio</strong>, continuidad: lateral izquierdo = lateral derecho = valor.</li>
<li>Si es continua ahí, derivabilidad: las derivadas laterales (las de cada trozo evaluadas en el punto) deben coincidir.</li></ol>
<div class="ej"><p><strong>$f(x)=\begin{cases}3-ax^2 & x\le1\\ \frac2{ax} & x>1\end{cases}$</strong> ($a\neq0$).</p>
<p><em>Continuidad en $x=1$:</em> $f(1)=\lim_{x\to1^-}f=3-a$ y $\lim_{x\to1^+}\frac2{ax}=\frac2a$. Igualando: $3-a=\frac2a\iff a^2-3a+2=0\iff a=1$ o $a=2$. Para otro $a$, es continua en $\R\setminus\{1\}$.</p>
<p><em>Derivabilidad en $x=1$</em> (solo si $a=1$ o $a=2$): $f'(x)=-2ax$ para $x<1$ y $f'(x)=-\frac{2}{ax^2}$ para $x>1$, así que $f'_-(1)=-2a$ y $f'_+(1)=-\frac2a$.</p>
<ul><li>$a=1$: $-2=-2$ ✓. Derivable en todo $\R$.</li><li>$a=2$: $-4\neq-1$ ✗. Continua pero no derivable en $x=1$ (pico).</li></ul></div>
<div class="ojo"><p>Usar las derivadas de cada trozo para calcular $f'_\pm$ solo vale si la función es <strong>continua</strong> en el punto. Si no lo es, ya sabemos que no es derivable.</p></div>` },
      { t: 'Monotonía, máximos y mínimos', h: R`
<p>$x_0$ es un <strong>máximo relativo</strong> (local) de $f$ si hay un intervalo $I\ni x_0$ con $f(x)\le f(x_0)$ para todo $x\in I$; <strong>mínimo relativo</strong> si $f(x)\ge f(x_0)$.</p>
<p>La <strong>primera derivada estudia la monotonía</strong>. Si $f$ es derivable en un intervalo $I$:</p>
<ul><li>$f'>0$ en $I$ ⇒ $f$ es <strong>creciente</strong> en $I$ (tangentes con pendiente positiva).</li>
<li>$f'<0$ en $I$ ⇒ $f$ es <strong>decreciente</strong> en $I$.</li>
<li>Si $x_0$ es máximo o mínimo y $f$ es derivable en $x_0$, entonces $f'(x_0)=0$ (tangente horizontal).</li></ul>
<p><strong>Punto crítico:</strong> $x_0$ con $f'(x_0)=0$ o donde $f$ no es derivable. Los extremos se buscan entre ellos.</p>
<div class="key"><p><strong>Método:</strong> calcular $f'$, factorizarla, hallar sus ceros y los puntos fuera del dominio, y hacer la <strong>tabla de signos</strong> de $f'$. Donde $f'$ pasa de $+$ a $-$ hay un máximo; de $-$ a $+$, un mínimo.</p></div>
<div class="ojo"><p>$f'(x_0)=0$ no basta: $f(x)=x^3$ tiene $f'(0)=0$ pero crece a los dos lados (no cambia el signo de $f'$). Y los puntos que no están en el dominio también separan intervalos en la tabla, aunque no sean extremos.</p></div>
<p>Ejemplo $f(x)=x^3-3x$: $f'(x)=3(x-1)(x+1)$.</p>
${mono([R`(-\infty,-1)`, R`(-1,1)`, R`(1,+\infty)`], [[R`$f'$`, ['+', '-', '+']]], ['+', '-', '+'])}
<p>Máximo en $(-1,2)$ y mínimo en $(1,-2)$. En la gráfica: donde $f'$ está por encima del eje, $f$ sube; donde $f''$ es positiva, $f$ es convexa.</p>
<div data-w="plot" data-id="monot"></div>` },
      { t: 'Curvatura: concavidad, convexidad e inflexión', h: R`
<p>La <strong>segunda derivada</strong> mide cómo cambia $f'$: si la pendiente va aumentando o disminuyendo (la «aceleración» de $f$).</p>
<ul><li>$f''>0$ ⇒ las pendientes aumentan: $f$ es <strong>convexa</strong> ($\cup$).</li>
<li>$f''<0$ ⇒ las pendientes disminuyen: $f$ es <strong>cóncava</strong> ($\cap$).</li>
<li>Donde la curvatura cambia (de cóncava a convexa o al revés) hay un <strong>punto de inflexión</strong>. Ahí $f''(x_0)=0$ (si existe), pero hay que comprobar que $f''$ cambia de signo.</li></ul>
<div class="mnemo"><p>Convexa: cara sonriente $\cup$, signo $+$. Cóncava: cara triste $\cap$, signo $-$. Así lo usan los apuntes; algunos libros lo llaman al revés, así que en el examen di también «$\cup$» o «$\cap$».</p></div>
<div class="key"><p><strong>Criterio de la segunda derivada.</strong> Si $f'(x_0)=0$: $\;f''(x_0)<0$ ⇒ <strong>máximo</strong> (está en una $\cap$); $\;f''(x_0)>0$ ⇒ <strong>mínimo</strong> (en una $\cup$); $\;f''(x_0)=0$ ⇒ no decide (usa la tabla de $f'$).</p></div>
<div class="tw"><table class="t"><thead><tr><th></th><th>$f''>0$ (convexa $\cup$)</th><th>$f''<0$ (cóncava $\cap$)</th></tr></thead><tbody>
<tr><td>$f'>0$</td><td>crece cada vez más deprisa</td><td>crece cada vez más despacio</td></tr>
<tr><td>$f'<0$</td><td>decrece cada vez más despacio</td><td>decrece cada vez más deprisa</td></tr>
<tr><td>$f'=0$</td><td>mínimo</td><td>máximo</td></tr>
</tbody></table></div>
<p>En $f(x)=x^3-3x$: $f''(x)=6x$, cóncava en $(-\infty,0)$, convexa en $(0,+\infty)$ e inflexión en $(0,0)$.</p>` },
      { t: 'Representación gráfica de funciones', h: R`
<ol><li><strong>Propiedades globales:</strong> dominio, continuidad, cortes con los ejes, simetrías, signo y periodicidad.</li>
<li><strong>Asíntotas:</strong> verticales, horizontales y oblicuas (Tema 2).</li>
<li><strong>Monotonía:</strong> signo de $f'$ → crecimiento, máximos y mínimos.</li>
<li><strong>Curvatura:</strong> signo de $f''$ → cóncava, convexa e inflexión.</li>
<li>Se junta todo y se dibuja: primero asíntotas y puntos notables, luego la curva respetando la tabla.</li></ol>
<div class="ej"><p><strong>Ejemplo: $f(x)=\dfrac{e^x}{x-1}$.</strong></p>
<ul><li><em>Dominio:</em> $\R\setminus\{1\}$. Ni par ni impar; no periódica.</li>
<li><em>Cortes:</em> eje Y, $f(0)=-1$: $(0,-1)$. Eje X: $e^x=0$ no tiene solución, no corta.</li>
<li><em>Signo:</em> $e^x>0$, así que el de $x-1$: negativa en $(-\infty,1)$, positiva en $(1,+\infty)$.</li>
<li><em>Asíntotas:</em> vertical $x=1$ ($\frac e{0^-}=-\infty$ por la izquierda, $+\infty$ por la derecha). Horizontal $y=0$ en $-\infty$ ($\frac{0}{-\infty}$). En $+\infty$ gana la exponencial: $\frac{e^x}{x-1}\to+\infty$ y $\frac{f(x)}x\to+\infty$, sin horizontal ni oblicua.</li>
<li><em>Monotonía:</em> $f'(x)=\dfrac{e^x(x-1)-e^x}{(x-1)^2}=\dfrac{e^x(x-2)}{(x-1)^2}$, que se anula en $x=2$.</li></ul>
${mono([R`(-\infty,1)`, R`(1,2)`, R`(2,+\infty)`], [[R`$f'$`, ['-', '-', '+']]], ['-', '-', '+'])}
<ul><li>Decrece en $(-\infty,1)\cup(1,2)$, crece en $(2,+\infty)$. Mínimo relativo en $(2,e^2)\approx(2;\,7{,}39)$.</li>
<li><em>Curvatura:</em> $f''(x)=\dfrac{e^x(x^2-4x+5)}{(x-1)^3}$. $x^2-4x+5$ no tiene raíces reales ($\Delta=-4$), siempre positivo: el signo es el de $(x-1)^3$. Cóncava en $(-\infty,1)$, convexa en $(1,+\infty)$. Sin inflexión.</li></ul>
<div data-w="plot" data-id="repr"></div></div>` },
      { t: "Regla de L'Hôpital", h: R`
<p>Está en el temario oficial del Tema 3 (aunque no en esta primera parte de los apuntes) y hace falta en el ejercicio 13 de la Relación 3.</p>
<div class="key"><p>Si $\lim\frac{f(x)}{g(x)}$ da $\frac00$ o $\frac\infty\infty$ y existe $\lim\frac{f'(x)}{g'(x)}$, entonces $$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}.$$ Se derivan numerador y denominador <strong>por separado</strong> (no es la regla del cociente). Se puede aplicar varias veces.</p></div>
<ul><li>$\displaystyle\lim_{x\to0}\frac{\sin x}{x}=\Big[\tfrac00\Big]=\lim_{x\to0}\frac{\cos x}{1}=1$.</li>
<li>$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\Big[\tfrac00\Big]=\lim_{x\to0}\frac{\sin x}{2x}=\Big[\tfrac00\Big]=\lim_{x\to0}\frac{\cos x}{2}=\frac12$.</li>
<li>$\displaystyle\lim_{x\to+\infty}\frac{x}{e^x}=\Big[\tfrac\infty\infty\Big]=\lim_{x\to+\infty}\frac1{e^x}=0$ (la jerarquía de infinitos del Tema 2).</li></ul>
<div class="ojo"><p>Otras indeterminaciones ($0\cdot\infty$, $\infty-\infty$, $1^\infty$) hay que pasarlas antes a cociente. Y si no hay indeterminación, L'Hôpital da resultados falsos.</p></div>` },
      { t: 'Problemas de optimización', h: R`
<ol><li>Dibuja la figura y pon nombre a las variables.</li>
<li>Escribe la <strong>función a optimizar</strong> (coste, área, superficie, volumen…).</li>
<li>Usa la <strong>ligadura</strong> (el dato fijo: volumen, perímetro…) para despejar una variable y dejar una función de <strong>una sola variable</strong>.</li>
<li>Deriva, iguala a $0$ y resuelve. Comprueba que es máximo o mínimo ($f''$ o tabla de signos) y mira los extremos del intervalo si los hay.</li>
<li>Responde a lo que piden, con unidades.</li></ol>
<div class="ej"><p><strong>Depósito de base cuadrada de 1 m³ (ejercicio 17).</strong> Lado $x$, altura $y$. Ligadura: $x^2y=1\Rightarrow y=\frac1{x^2}$. Coste: base $10x^2$ y cuatro laterales $5\cdot4xy$: $\;C(x)=10x^2+\dfrac{20}{x}$, $x>0$.</p>
<p>$C'(x)=20x-\dfrac{20}{x^2}=0\iff x^3=1\iff x=1$. $\;C''(x)=20+\dfrac{40}{x^3}>0$: mínimo. Es un cubo de 1 m de lado y cuesta 30 €.</p>
<div data-w="plot" data-id="opt"></div></div>
<div class="mnemo"><p>«Dibujo, función, ligadura, derivada, comprobación».</p></div>` },
    ],
    plots: {
      secante: { fns: p => {
        const f = x => x * x * x / 4 - x + 1, fp = x => 3 * x * x / 4 - 1, a = p.a, b = p.a + p.h, m = (f(b) - f(a)) / (b - a);
        return [{ f, lbl: 'f(x)' }, { f: x => f(a) + m * (x - a), lbl: 'secante', c: 2 }, { f: x => f(a) + fp(a) * (x - a), lbl: 'tangente', c: 3, dash: true }];
      }, pts: p => { const f = x => x * x * x / 4 - x + 1; return [[p.a, f(p.a), false, 'x₀'], [p.a + p.h, f(p.a + p.h), true]]; },
      x: [-3.5, 3.5], y: [-3, 5], params: [{ k: 'a', lbl: '$x_0$', min: -2.5, max: 2.5, step: 0.05, v: 0.5 }, { k: 'h', lbl: '$h$', min: 0.02, max: 2.5, step: 0.01, v: 2 }],
      cap: R`Pendiente de la secante: $\frac{f(x_0+h)-f(x_0)}{h}$. Cuando $h\to0$ tiende a $f'(x_0)$, la pendiente de la tangente.`, alt: 'Secante que se convierte en tangente' },
      pico: { fns: [{ f: x => Math.abs(x), lbl: '|x|' }], x: [-3, 3], y: [-1, 3], h: 240, pts: [[0, 0, false, 'pico']], alt: 'Valor absoluto: continua pero no derivable en 0' },
      monot: { fns: [{ f: x => x ** 3 - 3 * x, lbl: 'f(x) = x³ − 3x' }, { f: x => 3 * x * x - 3, lbl: "f'(x) = 3x² − 3", c: 2, dash: true }, { f: x => 6 * x, lbl: "f''(x) = 6x", c: 3, dash: true }],
        x: [-3, 3], y: [-5, 7], pts: [[-1, 2, false, 'máx'], [1, -2, false, 'mín'], [0, 0, false, 'inflexión']], alt: 'Una función con su primera y segunda derivada' },
      repr: { fns: [{ f: x => Math.exp(x) / (x - 1), lbl: 'f(x) = eˣ/(x − 1)' }], x: [-5, 5], y: [-6, 16], va: [1], ha: [0], pts: [[0, -1, false], [2, Math.E ** 2, false, 'mín (2, e²)']], alt: 'Gráfica de e^x/(x−1)' },
      opt: { fns: [{ f: x => 10 * x * x + 20 / x, lbl: 'C(x) = 10x² + 20/x' }], x: [0, 3], y: [0, 100], pts: [[1, 30, false, 'mínimo: 30 €']], xl: 'x (m)', alt: 'Coste del depósito en función del lado' },
    },
    map: { t: 'Derivación', c: [
      { t: 'Qué es', c: [
        { t: 'Tasa media = pendiente de la secante', n: R`$\frac{f(b)-f(a)}{b-a}$` },
        { t: 'Tasa instantánea = derivada', n: R`$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$` },
        { t: 'Recta tangente', n: R`$y=f(x_0)+f'(x_0)(x-x_0)$` }] },
      { t: 'Derivabilidad', c: [
        { t: 'Laterales iguales', n: R`$f'_-(x_0)=f'_+(x_0)$` },
        { t: 'Derivable ⇒ continua', n: 'Al revés no: |x| tiene un pico en 0.' },
        { t: 'A trozos', n: 'Primero continuidad en cada cambio; después, derivadas laterales.' }] },
      { t: 'Cálculo', c: [
        { t: 'Tabla de inmediatas' }, { t: 'Producto y cociente' },
        { t: 'Regla de la cadena', n: 'Derivada de fuera × derivada de dentro.' },
        { t: 'f^g = e^{g ln f}' }] },
      { t: "f' → monotonía", c: [
        { t: "f' > 0 crece; f' < 0 decrece" },
        { t: 'Puntos críticos', n: "f' = 0 o no derivable." },
        { t: 'Máx: + → −; mín: − → +' }] },
      { t: "f'' → curvatura", c: [
        { t: "f'' > 0 convexa ∪; f'' < 0 cóncava ∩" },
        { t: 'Inflexión: cambia la curvatura' },
        { t: "f' = 0 y f'' < 0 → máx; f'' > 0 → mín" }] },
      { t: 'Aplicaciones', c: [
        { t: 'Representación gráfica', n: 'Dominio, cortes, simetría, signo, asíntotas, monotonía, curvatura.' },
        { t: 'Optimización', n: 'Función + ligadura → una variable → derivar.' },
        { t: "L'Hôpital", n: R`$\frac00$ o $\frac\infty\infty$: derivar arriba y abajo por separado.` },
        { t: 'Ritmos de cambio', n: 'Velocidad, tasa de variación de un contaminante…' }] },
    ] },
    cards: [
      { f: R`Definición de $f'(x_0)$`, b: R`$\displaystyle\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$` },
      { f: 'Tasa de variación media en [a, b]', b: R`$\frac{f(b)-f(a)}{b-a}$: pendiente de la secante.` },
      { f: 'Ecuación de la recta tangente en x₀', b: R`$y=f(x_0)+f'(x_0)(x-x_0)$` },
      { f: '¿Cuándo es derivable f en x₀?', b: R`Cuando existen las derivadas laterales y son iguales: $f'_-(x_0)=f'_+(x_0)$.` },
      { f: '¿Derivable implica continua? ¿Y al revés?', b: R`Derivable ⇒ continua, sí. Continua ⇒ derivable, no: $|x|$ en $0$.` },
      { f: R`$(x^n)'$`, b: R`$nx^{n-1}$` },
      { f: R`$(\sqrt u)'$`, b: R`$\dfrac{u'}{2\sqrt u}$` },
      { f: R`$(a^u)'$`, b: R`$a^u\ln a\cdot u'$`, m: R`Con $a=e$: $\ln e=1$, por eso $(e^u)'=e^u u'$.` },
      { f: R`$(\ln u)'$ y $(\log_a u)'$`, b: R`$\dfrac{u'}{u}$ y $\dfrac{u'}{u\ln a}$` },
      { f: R`$(\sin u)'$ y $(\cos u)'$`, b: R`$\cos u\cdot u'$ y $-\sin u\cdot u'$` },
      { f: R`$(\tan x)'$`, b: R`$\dfrac1{\cos^2x}=1+\tan^2x$` },
      { f: R`$(\arctan x)'$`, b: R`$\dfrac1{1+x^2}$` },
      { f: R`$(\arcsin x)'$ y $(\arccos x)'$`, b: R`$\dfrac1{\sqrt{1-x^2}}$ y $-\dfrac1{\sqrt{1-x^2}}$` },
      { f: 'Regla del producto', b: R`$(fg)'=f'g+fg'$` },
      { f: 'Regla del cociente', b: R`$\left(\frac fg\right)'=\dfrac{f'g-fg'}{g^2}$`, m: '«La de arriba derivada por la de abajo, menos la de arriba por la de abajo derivada, entre la de abajo al cuadrado».' },
      { f: 'Regla de la cadena', b: R`$\big(g(f(x))\big)'=g'(f(x))\,f'(x)$`, m: 'Derivada de fuera (con lo de dentro sin tocar) × derivada de dentro.' },
      { f: R`Derivada de $f(x)^{g(x)}$`, b: R`$f^g\left(g'\ln f+g\frac{f'}f\right)$, escribiendo $f^g=e^{g\ln f}$.` },
      { f: R`$(x^x)'$`, b: R`$x^x(\ln x+1)$` },
      { f: 'Punto crítico', b: R`$x_0$ con $f'(x_0)=0$ o donde $f$ no es derivable.` },
      { f: R`¿Qué significa $f'>0$ en un intervalo?`, b: 'Que f es creciente en ese intervalo.' },
      { f: 'Cómo distinguir máximo y mínimo con la primera derivada', b: R`$f'$ pasa de $+$ a $-$: máximo. De $-$ a $+$: mínimo. Sin cambio: no hay extremo.` },
      { f: 'Criterio de la segunda derivada', b: R`Si $f'(x_0)=0$: $f''(x_0)<0$ máximo; $f''(x_0)>0$ mínimo; $=0$ no decide.` },
      { f: R`$f''>0$ / $f''<0$`, b: R`Convexa $\cup$ / cóncava $\cap$.`, m: 'Sonrisa positiva, tristeza negativa.' },
      { f: 'Punto de inflexión', b: R`Donde $f$ cambia de curvatura ($f''$ cambia de signo).` },
      { f: "Regla de L'Hôpital", b: R`Si sale $\frac00$ o $\frac\infty\infty$: $\lim\frac fg=\lim\frac{f'}{g'}$ (derivando arriba y abajo por separado).` },
      { f: R`$\lim_{x\to0}\frac{1-\cos x}{x^2}$`, b: R`$\frac12$ (L'Hôpital dos veces)` },
      { f: 'Pasos de un problema de optimización', b: 'Dibujo y variables → función a optimizar → ligadura para dejar una variable → derivar e igualar a 0 → comprobar y responder.' },
    ],
    quiz: [
      { q: R`La pendiente de la recta tangente a $f$ en $x_0$ es…`, o: [R`$f(x_0)$`, R`$f'(x_0)$`, R`$\frac{f(x_0)}{x_0}$`, R`$f''(x_0)$`], a: 1 },
      { q: R`Tangente a $f(x)=x^2$ en $x_0=3$`, o: [R`$y=6x-9$`, R`$y=6x+9$`, R`$y=2x+3$`, R`$y=9x-6$`], a: 0, w: R`$f(3)=9$, $f'(3)=6$: $y=9+6(x-3)=6x-9$.` },
      { q: R`$f(x)=|x|$ en $x=0$ es…`, o: ['continua y derivable', 'continua pero no derivable', 'derivable pero no continua', 'ni continua ni derivable'], a: 1, w: R`Laterales de la derivada: $-1$ y $1$.` },
      { q: 'Si una función no es continua en x₀…', o: ['puede ser derivable en x₀', 'no es derivable en x₀', 'tiene un máximo en x₀', R`$f'(x_0)=0$`], a: 1 },
      { q: R`$\left(e^{3x^2}\right)'=$`, o: [R`$e^{3x^2}$`, R`$6x\,e^{3x^2}$`, R`$3x^2e^{3x^2-1}$`, R`$6x\,e^{6x}$`], a: 1 },
      { q: R`$\big(\ln(x^2+1)\big)'=$`, o: [R`$\frac1{x^2+1}$`, R`$\frac{2x}{x^2+1}$`, R`$\frac{2}{x^2+1}$`, R`$2x\ln(x^2+1)$`], a: 1 },
      { q: R`$(x\,e^x)'=$`, o: [R`$e^x$`, R`$x\,e^x$`, R`$e^x(1+x)$`, R`$e^{x}+x$`], a: 2, w: 'Regla del producto.' },
      { q: R`$(2^x)'=$`, o: [R`$x\,2^{x-1}$`, R`$2^x$`, R`$2^x\ln2$`, R`$\frac{2^x}{\ln2}$`], a: 2 },
      { q: R`$(\cos 3x)'=$`, o: [R`$3\sin3x$`, R`$-3\sin3x$`, R`$-\sin3x$`, R`$\sin 3x$`], a: 1 },
      { q: R`Si $f'(x)>0$ en $(a,b)$, entonces en $(a,b)$ la función…`, o: ['es convexa', 'es creciente', 'tiene un máximo', 'es positiva'], a: 1, w: 'El signo de f′ da la monotonía, no el signo de f.' },
      { q: R`$f'(2)=0$ y $f''(2)=-3$. En $x=2$ hay…`, o: ['un mínimo', 'un máximo', 'un punto de inflexión', 'no se puede saber'], a: 1 },
      { q: R`$f(x)=x^3$ en $x=0$:`, o: ['tiene un mínimo', 'tiene un máximo', R`$f'(0)=0$ pero no hay extremo`, 'no es derivable'], a: 2 },
      { q: R`Si $f''>0$ en un intervalo, la función es…`, o: [R`convexa ($\cup$)`, R`cóncava ($\cap$)`, 'creciente', 'decreciente'], a: 0 },
      { q: R`$\displaystyle\lim_{x\to0}\frac{\sin x}{x}=$`, o: ['$0$', '$1$', R`$\infty$`, 'No existe'], a: 1, w: R`L'Hôpital: $\frac{\cos x}{1}\to1$.` },
      { q: R`$M(t)=0{,}05t^2+0{,}1t+3{,}4$ ppm. Ritmo de cambio en $t=1$ año:`, o: ['3,55 ppm', '0,2 ppm/año', '0,15 ppm/año', '0,1 ppm/año'], a: 1, w: R`$M'(t)=0{,}1t+0{,}1$, $M'(1)=0{,}2$.` },
      { q: R`En un problema de optimización, la ligadura sirve para…`, o: ['comprobar que es un mínimo', 'dejar la función en una sola variable', 'calcular la segunda derivada', 'nada, se puede ignorar'], a: 1 },
    ],
    match: [
      { t: 'Función y derivada', p: [[R`$\sqrt x$`, R`$\frac{1}{2\sqrt x}$`], [R`$\ln x$`, R`$\frac1x$`], [R`$a^x$`, R`$a^x\ln a$`], [R`$\tan x$`, R`$\frac1{\cos^2x}$`], [R`$\arctan x$`, R`$\frac{1}{1+x^2}$`], [R`$\cos x$`, R`$-\sin x$`]] },
      { t: 'Signo y significado', p: [[R`$f'>0$`, 'creciente'], [R`$f'<0$`, 'decreciente'], [R`$f''>0$`, R`convexa $\cup$`], [R`$f''<0$`, R`cóncava $\cap$`], [R`$f'$ cambia de $+$ a $-$`, 'máximo'], [R`$f''$ cambia de signo`, 'inflexión']] },
    ],
    order: [
      { t: 'Estudiar la monotonía de una función', i: ['Calcular el dominio', R`Derivar: $f'(x)$`, R`Factorizar $f'$ y hallar sus ceros`, 'Poner en la recta los ceros y los puntos fuera del dominio', R`Tabla de signos de $f'$`, 'Leer crecimiento, decrecimiento, máximos y mínimos', 'Calcular el valor de f en los extremos'] },
      { t: 'Problema de optimización', i: ['Dibujar y nombrar las variables', 'Escribir la función a optimizar', 'Usar la ligadura para dejar una variable', 'Derivar e igualar a 0', 'Comprobar que es máximo o mínimo', 'Responder con unidades'] },
      { t: 'Derivabilidad de una función a trozos', i: ['Ver que cada trozo es derivable en su intervalo', 'Estudiar la continuidad en cada punto de cambio', 'Si es continua, calcular las derivadas laterales', 'Comparar: iguales → derivable; distintas → pico'] },
    ],
    ex: [
      // Cálculo de derivadas (hoja aparte)
      der(1, 1, R`3x+\dfrac{x^3}{2}+(\pi+2)^3`, [
        rl('Derivada de una suma', R`$(f+g)'=f'+g'$: se deriva cada sumando por separado.`) + R`Tres sumandos: $3x$, $\;\frac{x^3}2$ y $(\pi+2)^3$.`,
        rl('Constante por función', R`$(k\,f)'=k\,f'$, y $(x)'=1$`) + R`$(3x)'=3\cdot1=3$.`,
        RL.pot + R`$\left(\dfrac{x^3}{2}\right)'=\dfrac12\cdot3x^{2}=\dfrac{3x^2}{2}$.`,
        R`$(\pi+2)^3$ no lleva $x$: es un número (≈ 140,6). Derivada de una constante: $0$.`,
        R`$f'(x)=3+\dfrac{3x^2}{2}+0=3+\dfrac{3x^2}{2}$.`], R`$f'(x)=3+\frac32x^2$`),
      der(2, 1, R`\dfrac x3+\dfrac3x`, [
        rl('Exponente negativo', R`$\dfrac1{x^n}=x^{-n}$`) + R`Reescribimos: $\frac x3=\frac13x$ y $\frac3x=3x^{-1}$.`,
        RL.pot + R`$\left(\frac13x\right)'=\frac13$. $\;\left(3x^{-1}\right)'=3\cdot(-1)x^{-1-1}=-3x^{-2}$.`,
        R`Volviendo a fracción: $-3x^{-2}=-\dfrac3{x^2}$. Así $f'(x)=\dfrac13-\dfrac3{x^2}$.`,
        R`(Con denominador común, si se quiere: $\dfrac{x^2-9}{3x^2}$.)`], R`$f'(x)=\frac13-\frac{3}{x^2}$`),
      der(3, 1, R`\sqrt{2x}+\sqrt{4x}`, [
        rl('Derivada de una raíz', R`$\left(\sqrt u\right)'=\dfrac{u'}{2\sqrt u}$`) + R`Primer sumando: $u=2x$, $u'=2$: $\;\left(\sqrt{2x}\right)'=\dfrac{2}{2\sqrt{2x}}=\dfrac{1}{\sqrt{2x}}$.`,
        rl('Raíz de un producto', R`$\sqrt{ab}=\sqrt a\sqrt b$`) + R`Segundo: $\sqrt{4x}=\sqrt4\sqrt x=2\sqrt x$. Entonces $\left(2\sqrt x\right)'=2\cdot\dfrac{1}{2\sqrt x}=\dfrac{1}{\sqrt x}$.`,
        R`$f'(x)=\dfrac1{\sqrt{2x}}+\dfrac1{\sqrt x}$.`,
        R`Otra forma: $\dfrac1{\sqrt{2x}}=\dfrac{1}{\sqrt2\sqrt x}=\dfrac{\sqrt2}{2\sqrt x}$ (racionalizando), y $\dfrac{1}{\sqrt x}=\dfrac{2}{2\sqrt x}$. Suma: $\dfrac{\sqrt2+2}{2\sqrt x}$.`], R`$f'(x)=\frac{1}{\sqrt{2x}}+\frac{1}{\sqrt x}$`),
      der(4, 2, R`\dfrac{3x-1}{x+2}+\dfrac{x}{x^2+1}`, [
        RL.cociente + R`Primer sumando: $u=3x-1$, $u'=3$; $\;v=x+2$, $v'=1$.`,
        R`$\dfrac{3(x+2)-(3x-1)\cdot1}{(x+2)^2}=\dfrac{3x+6-3x+1}{(x+2)^2}=\dfrac{7}{(x+2)^2}$.`,
        R`Segundo sumando: $u=x$, $u'=1$; $\;v=x^2+1$, $v'=2x$.`,
        R`$\dfrac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\dfrac{x^2+1-2x^2}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$.`,
        R`Suma de las dos derivadas.`], R`$f'(x)=\frac{7}{(x+2)^2}+\frac{1-x^2}{(x^2+1)^2}$`),
      der(5, 2, R`x(1-2x)^3`, [
        RL.producto + R`$u=x$, $u'=1$; $\;v=(1-2x)^3$.`,
        RL.cadena + R`$v'=3(1-2x)^2\cdot(1-2x)'=3(1-2x)^2\cdot(-2)=-6(1-2x)^2$.`,
        R`$f'(x)=1\cdot(1-2x)^3+x\cdot\big(-6(1-2x)^2\big)=(1-2x)^3-6x(1-2x)^2$.`,
        rl('Factor común', R`$ab+ac=a(b+c)$`) + R`Los dos términos tienen $(1-2x)^2$: $\;(1-2x)^2\big[(1-2x)-6x\big]=(1-2x)^2(1-8x)$.`], R`$f'(x)=(1-2x)^2(1-8x)$`),
      der(6, 2, R`\dfrac{1}{2x+3}-\dfrac{1}{(2x+3)^2}`, [
        rl('Exponente negativo', R`$\dfrac{1}{u^n}=u^{-n}$`) + R`$f(x)=(2x+3)^{-1}-(2x+3)^{-2}$.`,
        RL.pot + R`Con $u=2x+3$, $u'=2$: $\;\big((2x+3)^{-1}\big)'=-1\cdot(2x+3)^{-2}\cdot2=-\dfrac{2}{(2x+3)^2}$.`,
        R`$\big((2x+3)^{-2}\big)'=-2(2x+3)^{-3}\cdot2=-\dfrac{4}{(2x+3)^3}$, y como se resta: $-\left(-\dfrac4{(2x+3)^3}\right)=+\dfrac4{(2x+3)^3}$.`,
        R`$f'(x)=-\dfrac{2}{(2x+3)^2}+\dfrac{4}{(2x+3)^3}$. Denominador común $(2x+3)^3$: la primera se multiplica arriba y abajo por $(2x+3)$.`,
        R`$\dfrac{-2(2x+3)+4}{(2x+3)^3}=\dfrac{-4x-6+4}{(2x+3)^3}=\dfrac{-4x-2}{(2x+3)^3}=-\dfrac{2(2x+1)}{(2x+3)^3}$.`], R`$f'(x)=-\frac{2(2x+1)}{(2x+3)^3}$`),
      der(7, 2, R`x\sqrt{6-x}`, [
        RL.producto + R`$u=x$, $u'=1$; $\;v=\sqrt{6-x}$.`,
        rl('Derivada de una raíz', R`$\left(\sqrt w\right)'=\dfrac{w'}{2\sqrt w}$`) + R`$w=6-x$, $w'=-1$: $\;v'=\dfrac{-1}{2\sqrt{6-x}}$.`,
        R`$f'(x)=1\cdot\sqrt{6-x}+x\cdot\dfrac{-1}{2\sqrt{6-x}}=\sqrt{6-x}-\dfrac{x}{2\sqrt{6-x}}$.`,
        rl('Denominador común con una raíz', R`$\sqrt w=\dfrac{2\sqrt w\cdot\sqrt w}{2\sqrt w}=\dfrac{2w}{2\sqrt w}$`) + R`$\sqrt{6-x}=\dfrac{2(6-x)}{2\sqrt{6-x}}$, así que $f'(x)=\dfrac{2(6-x)-x}{2\sqrt{6-x}}=\dfrac{12-2x-x}{2\sqrt{6-x}}=\dfrac{12-3x}{2\sqrt{6-x}}$.`,
        R`Factor común 3 arriba: $\dfrac{3(4-x)}{2\sqrt{6-x}}$.`], R`$f'(x)=\frac{3(4-x)}{2\sqrt{6-x}}$`),
      der(8, 1, R`2^x+\ln x`, [
        rl('Derivada de una exponencial de base a', R`$(a^x)'=a^x\ln a$`) + R`$(2^x)'=2^x\ln2$.`,
        rl('Derivada del logaritmo', R`$(\ln x)'=\dfrac1x$`) + R`$(\ln x)'=\dfrac1x$.`,
        R`$f'(x)=2^x\ln2+\dfrac1x$.`], R`$f'(x)=2^x\ln2+\frac1x$`),
      der(9, 2, R`\dfrac{3^{2x+1}}{\ln 3}`, [
        rl('Constante por función', R`$\left(\dfrac{f}{k}\right)'=\dfrac{f'}{k}$ (dividir entre un número es multiplicar por $\frac1k$)`) + R`$\ln3\approx1{,}0986$ es un número: $f'(x)=\dfrac{1}{\ln3}\cdot\left(3^{2x+1}\right)'$.`,
        rl('Exponencial de base a con la cadena', R`$(a^u)'=a^u\ln a\cdot u'$`) + R`$u=2x+1$, $u'=2$: $\;\left(3^{2x+1}\right)'=3^{2x+1}\ln3\cdot2$.`,
        R`$f'(x)=\dfrac{2\cdot3^{2x+1}\ln3}{\ln3}$, y el $\ln3$ se tacha: $f'(x)=2\cdot3^{2x+1}$.`], R`$f'(x)=2\cdot3^{2x+1}$`),
      der(10, 2, R`\sin(2-x^2)\cos(3x)`, [
        RL.producto + R`$u=\sin(2-x^2)$, $\;v=\cos(3x)$.`,
        rl('Seno con la cadena', R`$(\sin w)'=\cos w\cdot w'$`) + R`$w=2-x^2$, $w'=-2x$: $\;u'=\cos(2-x^2)\cdot(-2x)=-2x\cos(2-x^2)$.`,
        rl('Coseno con la cadena', R`$(\cos w)'=-\sin w\cdot w'$`) + R`$w=3x$, $w'=3$: $\;v'=-\sin(3x)\cdot3=-3\sin(3x)$.`,
        R`$f'=u'v+uv'=-2x\cos(2-x^2)\cos(3x)+\sin(2-x^2)\cdot\big(-3\sin(3x)\big)$.`], R`$f'(x)=-2x\cos(2-x^2)\cos(3x)-3\sin(2-x^2)\sin(3x)$`),
      der(11, 2, R`\cos\left(\dfrac{\pi x}{2}\right)\sin(\pi x)`, [
        RL.producto + R`$u=\cos\frac{\pi x}{2}$, $\;v=\sin(\pi x)$.`,
        rl('Coseno con la cadena', R`$(\cos w)'=-\sin w\cdot w'$`) + R`$w=\frac{\pi x}2=\frac\pi2x$, $w'=\frac\pi2$ ($\pi$ es un número): $\;u'=-\frac\pi2\sin\frac{\pi x}2$.`,
        rl('Seno con la cadena', R`$(\sin w)'=\cos w\cdot w'$`) + R`$w=\pi x$, $w'=\pi$: $\;v'=\pi\cos(\pi x)$.`,
        R`$f'=u'v+uv'=-\frac\pi2\sin\frac{\pi x}{2}\sin(\pi x)+\cos\frac{\pi x}{2}\cdot\pi\cos(\pi x)$.`], R`$f'(x)=-\frac\pi2\sin\frac{\pi x}{2}\sin(\pi x)+\pi\cos\frac{\pi x}{2}\cos(\pi x)$`),
      der(12, 2, R`\ln(x^2-2x+1)`, [
        rl('Logaritmo con la cadena', R`$(\ln u)'=\dfrac{u'}{u}$`) + R`$u=x^2-2x+1$, $u'=2x-2$: $\;f'(x)=\dfrac{2x-2}{x^2-2x+1}$.`,
        rl('Cuadrado de una resta', R`$x^2-2x+1=(x-1)^2$`) + R`Arriba, factor común: $2x-2=2(x-1)$. $\;\dfrac{2(x-1)}{(x-1)^2}=\dfrac{2(x-1)}{(x-1)(x-1)}$.`,
        R`Se tacha un $(x-1)$: $\dfrac{2}{x-1}$ ($x\neq1$).`,
        rl('Logaritmo de una potencia', R`$\ln A^k=k\ln A$`) + R`Comprobación por otro camino: $\ln(x-1)^2=2\ln|x-1|$, cuya derivada es $2\cdot\frac1{x-1}=\frac2{x-1}$ ✓.`], R`$f'(x)=\frac{2}{x-1}$`),
      der(13, 2, R`2^{-x^3+x^2-3}`, [
        rl('Exponencial de base a con la cadena', R`$(a^u)'=a^u\ln a\cdot u'$`) + R`$u=-x^3+x^2-3$.`,
        RL.pot + R`$u'=-3x^2+2x-0=2x-3x^2$.`,
        R`$f'(x)=2^{-x^3+x^2-3}\cdot\ln2\cdot(2x-3x^2)$. (Se puede sacar factor común $x$: $x(2-3x)$.)`], R`$f'(x)=2^{-x^3+x^2-3}\ln2\,(2x-3x^2)$`),
      { id: 'T1', set: TG, n: '1', lvl: 1, t: 'Campana en a = 1', q: R`Recta tangente a $f(x)=e^{-x^2}$ en $a=1$.`,
        s: [RL.tang + R`<strong>Punto:</strong> $f(1)=e^{-1^2}=e^{-1}=\frac1e$.`,
          rl('Exponencial con la cadena', R`$(e^u)'=e^u\cdot u'$`) + R`$u=-x^2$, $u'=-2x$: $\;f'(x)=e^{-x^2}\cdot(-2x)=-2x\,e^{-x^2}$.`,
          R`<strong>Pendiente:</strong> $f'(1)=-2\cdot1\cdot e^{-1}=-\frac2e$.`,
          R`$y=\frac1e-\frac2e(x-1)=\frac1e-\frac{2x}e+\frac2e=\dfrac{1-2x+2}{e}=\dfrac{3-2x}{e}$.`], a: R`$y=\dfrac{3-2x}{e}$`,
        plot: { fns: [{ f: x => Math.exp(-x * x), lbl: 'f(x)' }, { f: x => (3 - 2 * x) / Math.E, lbl: 'tangente', c: 2, dash: true }], x: [-2.5, 2.5], y: [-0.5, 1.5], h: 260, pts: [[1, 1 / Math.E, false]] } },
      { id: 'T2', set: TG, n: '2', lvl: 1, t: 'Polinomio en a = 1', q: R`Recta tangente a $f(x)=2x^5-x^4-3x^2+x-2$ en $a=1$.`,
        s: [RL.tang + R`<strong>Punto:</strong> $f(1)=2\cdot1-1-3\cdot1+1-2=2-1-3+1-2=-3$.`,
          RL.pot + R`$f'(x)=2\cdot5x^4-4x^3-3\cdot2x+1-0=10x^4-4x^3-6x+1$.`,
          R`<strong>Pendiente:</strong> $f'(1)=10-4-6+1=1$.`,
          R`$y=-3+1\cdot(x-1)=-3+x-1=x-4$.`], a: R`$y=x-4$`,
        plot: { fns: [{ f: x => 2 * x ** 5 - x ** 4 - 3 * x * x + x - 2, lbl: 'f(x)' }, { f: x => x - 4, lbl: 'tangente', c: 2, dash: true }], x: [-1, 2], y: [-6, 4], h: 260, pts: [[1, -3, false]] } },
      { id: 'T3', set: TG, n: '3', lvl: 1, t: 'Logaritmo en a = 2', q: R`Recta tangente a $f(x)=\ln(x+1)$ en $a=2$.`,
        s: [RL.tang + R`<strong>Punto:</strong> $f(2)=\ln(2+1)=\ln3$.`,
          rl('Logaritmo con la cadena', R`$(\ln u)'=\dfrac{u'}u$`) + R`$u=x+1$, $u'=1$: $\;f'(x)=\dfrac1{x+1}$.`,
          R`<strong>Pendiente:</strong> $f'(2)=\dfrac1{3}$.`,
          R`$y=\ln3+\dfrac13(x-2)$. (En forma explícita: $y=\frac13x-\frac23+\ln3\approx0{,}333x+0{,}432$.)`], a: R`$y=\ln3+\dfrac{x-2}{3}$`,
        plot: { fns: [{ f: x => Math.log(x + 1), lbl: 'f(x)' }, { f: x => Math.log(3) + (x - 2) / 3, lbl: 'tangente', c: 2, dash: true }], x: [-1, 6], y: [-2, 3], h: 260, pts: [[2, Math.log(3), false]] } },
      // Relación 3: estudio de funciones
      { id: 'R1', set: RF, n: '1', lvl: 2, t: 'Cúbica con máximo y mínimo', q: R`Intervalos de crecimiento, máximos y mínimos de $f(x)=x^3-\frac{15}{2}x^2+18x-12$. Dibuja la gráfica (dominio, cortes, simetría, asíntotas).`,
        s: [RL.dom + R`Polinomio: $\Dom f=\R$, continua y derivable en todo $\R$.`,
          RL.sim + R`$f(-x)=-x^3-\frac{15}2x^2-18x-12$, que no es $f(x)$ ni $-f(x)$ (mezcla potencias pares e impares): ninguna.`,
          RL.ao + R`Un polinomio de grado 3 no tiene asíntotas: $\frac{f(x)}{x}\sim x^2\to\infty$.`,
          RL.cortes + R`Eje Y: $f(0)=-12$, el $(0,-12)$.`,
          rl('Teorema de Bolzano', R`Si $f$ es continua en $[a,b]$ y $f(a)$, $f(b)$ tienen signos distintos, hay un $c\in(a,b)$ con $f(c)=0$.`) + R`Eje X: multiplicando por 2, $2x^3-15x^2+36x-24=0$, sin raíces racionales. $f(1)=1-7{,}5+18-12=-0{,}5<0$ y $f(2)=8-30+36-12=2>0$: hay un corte en $(1,2)$, $x\approx1{,}089$.`,
          R`Es el único: después del máximo, el valor más bajo es el mínimo $f(3)=\frac32>0$.`,
          RL.pot + R`$f'(x)=3x^2-\frac{15}2\cdot2x+18=3x^2-15x+18$.`,
          R`Factor común 3: $3(x^2-5x+6)$; $\;x^2-5x+6=0\Rightarrow x=\frac{5\pm1}{2}=3,\,2$. $\;f'(x)=3(x-2)(x-3)$.`,
          RL.mono + R`Parábola hacia arriba con raíces $2$ y $3$:`,
          mono([R`(-\infty,2)`, '(2,3)', R`(3,+\infty)`], [[R`$f'$`, ['+', '-', '+']]], ['+', '-', '+']),
          R`Crece en $(-\infty,2)\cup(3,+\infty)$ y decrece en $(2,3)$.`,
          R`<strong>Máximo</strong> en $x=2$: $f(2)=8-\frac{15}2\cdot4+36-12=8-30+36-12=2$. <strong>Mínimo</strong> en $x=3$: $f(3)=27-\frac{15}2\cdot9+54-12=27-67{,}5+54-12=1{,}5$.`,
          RL.segunda + R`Extra: $f''(x)=6x-15=0\iff x=\frac52$; $f\left(\frac52\right)=15{,}625-46{,}875+45-12=1{,}75$. Cóncava en $\left(-\infty,\frac52\right)$, convexa en $\left(\frac52,+\infty\right)$.`],
        a: R`Crece en $(-\infty,2)\cup(3,+\infty)$, decrece en $(2,3)$; máx $(2,2)$, mín $(3,\frac32)$.`,
        plot: { fns: [{ f: x => x ** 3 - 7.5 * x * x + 18 * x - 12, lbl: 'f(x)' }], x: [0.5, 4.2], y: [-5, 6], pts: [[2, 2, false, 'máx'], [3, 1.5, false, 'mín'], [2.5, 1.75, false, 'infl.'], [1.0892, 0, false]] } },
      { id: 'R2', set: RF, n: '2', lvl: 2, t: 'Cúbica con tres raíces', q: R`Intervalos de crecimiento, máximos y mínimos de $f(x)=x^3-2x^2-x+2$. Dibuja la gráfica (dominio, cortes, simetría, asíntotas).`,
        s: [RL.dom + R`Polinomio: $\Dom f=\R$, sin asíntotas. Ni par ni impar (potencias pares e impares).`,
          RL.cortes + R`Eje Y: $f(0)=2$, el $(0,2)$.`,
          rl('Factorizar agrupando', R`Se agrupan términos con un factor común: $ax^3+bx^2+cx+d$ → $x^2(\dots)+(\dots)$.`) + R`Eje X: $x^3-2x^2-x+2=x^2(x-2)-(x-2)=(x-2)(x^2-1)=(x-2)(x-1)(x+1)$. Raíces $x=-1$, $1$, $2$.`,
          RL.pot + R`$f'(x)=3x^2-4x-1$.`,
          rl('Ecuación de 2º grado', R`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`) + R`$\Delta=16+12=28$, $\sqrt{28}=\sqrt{4\cdot7}=2\sqrt7$. $\;x=\dfrac{4\pm2\sqrt7}{6}=\dfrac{2\pm\sqrt7}{3}$ (simplificando entre 2).`,
          R`$x_1=\frac{2-\sqrt7}3\approx-0{,}215$ y $x_2=\frac{2+\sqrt7}3\approx1{,}549$.`,
          RL.mono + R`$f'$ es una parábola hacia arriba: positiva fuera de las raíces.`,
          mono([R`(-\infty,x_1)`, R`(x_1,x_2)`, R`(x_2,+\infty)`], [[R`$f'$`, ['+', '-', '+']]], ['+', '-', '+']),
          R`<strong>Máximo</strong> en $x_1$: $f(x_1)=\frac{20+14\sqrt7}{27}\approx2{,}113$. <strong>Mínimo</strong> en $x_2$: $f(x_2)=\frac{20-14\sqrt7}{27}\approx-0{,}631$.`,
          RL.segunda + R`Extra: $f''(x)=6x-4=0\iff x=\frac23$; $f\left(\frac23\right)=\frac8{27}-\frac89-\frac23+2=\frac{8-24-18+54}{27}=\frac{20}{27}$.`],
        a: R`Crece en $\left(-\infty,\frac{2-\sqrt7}3\right)\cup\left(\frac{2+\sqrt7}3,+\infty\right)$, decrece entre ellos; máx $\approx(-0{,}215;\,2{,}113)$, mín $\approx(1{,}549;\,-0{,}631)$.`,
        plot: { fns: [{ f: x => x ** 3 - 2 * x * x - x + 2, lbl: 'f(x)' }], x: [-2, 3], y: [-4, 4], pts: [[-0.21525, 2.11261, false, 'máx'], [1.54858, -0.63113, false, 'mín'], [-1, 0, false], [1, 0, false], [2, 0, false], [0, 2, false]] } },
      { id: 'R3', set: RF, n: '3', lvl: 2, t: 'Bicuadrada', q: R`Intervalos de crecimiento, máximos y mínimos de $f(x)=x^4-2x^2-3$. Dibuja la gráfica (dominio, cortes, simetría, asíntotas).`,
        s: [RL.dom + R`Polinomio: $\Dom f=\R$, sin asíntotas.`,
          RL.sim + R`Solo potencias pares: $f(-x)=(-x)^4-2(-x)^2-3=f(x)$, <strong>par</strong>.`,
          RL.cortes + R`Eje Y: $(0,-3)$. Eje X (bicuadrada, $t=x^2$): $t^2-2t-3=0\Rightarrow t=\frac{2\pm4}{2}=3,\,-1$. $\;t=-1$ no vale ($x^2\ge0$); $\;x^2=3\Rightarrow x=\pm\sqrt3$.`,
          RL.pot + R`$f'(x)=4x^3-4x$. Factor común $4x$: $4x(x^2-1)=4x(x-1)(x+1)$. Ceros $-1$, $0$, $1$.`,
          RL.mono + R`Tabla de signos de cada factor:`,
          mono([R`(-\infty,-1)`, '(-1,0)', '(0,1)', R`(1,+\infty)`], [[R`$4x$`, ['-', '-', '+', '+']], [R`$x-1$`, ['-', '-', '-', '+']], [R`$x+1$`, ['-', '+', '+', '+']], [R`$f'$`, ['-', '+', '-', '+']]], ['-', '+', '-', '+']),
          R`<strong>Mínimos</strong> en $x=\pm1$: $f(\pm1)=1-2-3=-4$. <strong>Máximo</strong> en $x=0$: $f(0)=-3$.`,
          RL.segunda + R`Extra: $f''(x)=12x^2-4=0\iff x^2=\frac13\iff x=\pm\frac1{\sqrt3}$; $\;f=\frac19-\frac23-3=\frac{1-6-27}{9}=-\frac{32}9$.`],
        a: R`Decrece en $(-\infty,-1)\cup(0,1)$, crece en $(-1,0)\cup(1,+\infty)$; mín $(\pm1,-4)$, máx $(0,-3)$.`,
        plot: { fns: [{ f: x => x ** 4 - 2 * x * x - 3, lbl: 'f(x)' }], x: [-2.4, 2.4], y: [-5, 4], pts: [[-1, -4, false, 'mín'], [1, -4, false, 'mín'], [0, -3, false, 'máx'], [-S3, 0, false], [S3, 0, false]] } },
      { id: 'R4', set: RF, n: '4', lvl: 3, t: 'Racional con un máximo', q: R`Intervalos de crecimiento, máximos y mínimos de $f(x)=\dfrac{4x-12}{(x-2)^2}$. Dibuja la gráfica (dominio, cortes, simetría, asíntotas).`,
        s: [RL.dom + R`$(x-2)^2=0\iff x=2$: $\Dom f=\R\setminus\{2\}$. Ni par ni impar (dominio no simétrico).`,
          RL.cortes + R`Eje X: $4x-12=0\Rightarrow x=3$, el $(3,0)$. Eje Y: $f(0)=\frac{-12}{(-2)^2}=\frac{-12}4=-3$, el $(0,-3)$.`,
          R`<strong>Signo:</strong> $(x-2)^2>0$, así que es el de $4x-12$: negativa si $x<3$ ($x\neq2$), positiva si $x>3$.`,
          RL.av + R`$x\to2$: numerador $\to8-12=-4$, denominador $\to0^+$ por los dos lados (es un cuadrado). $\frac{-4}{0^+}=-\infty$. Vertical $x=2$.`,
          RL.ah + R`Grado 1 arriba, 2 abajo: $y=0$ en los dos lados. Sin oblicua.`,
          RL.cociente + R`$u=4x-12$, $u'=4$; $\;v=(x-2)^2$, $v'=2(x-2)$ (cadena). $\;f'(x)=\dfrac{4(x-2)^2-(4x-12)\cdot2(x-2)}{(x-2)^4}$.`,
          R`Arriba y abajo hay un factor $(x-2)$: se saca factor común arriba y se tacha. $\;\dfrac{(x-2)\big[4(x-2)-2(4x-12)\big]}{(x-2)^4}=\dfrac{4(x-2)-2(4x-12)}{(x-2)^3}$.`,
          R`Corchete: $4x-8-8x+24=16-4x$. $\;f'(x)=\dfrac{16-4x}{(x-2)^3}$.`,
          RL.mono + R`$16-4x=0\iff x=4$. El cubo $(x-2)^3$ tiene el signo de $x-2$:`,
          mono([R`(-\infty,2)`, '(2,4)', R`(4,+\infty)`], [[R`$16-4x$`, ['+', '+', '-']], [R`$(x-2)^3$`, ['-', '+', '+']], [R`$f'$`, ['-', '+', '-']]], ['-', '+', '-']),
          R`Decrece en $(-\infty,2)\cup(4,+\infty)$, crece en $(2,4)$. <strong>Máximo</strong> en $x=4$: $f(4)=\frac{16-12}{2^2}=\frac44=1$. Sin mínimos.`,
          RL.segunda + R`Extra. Cociente otra vez, con $u=16-4x$, $u'=-4$, $v=(x-2)^3$, $v'=3(x-2)^2$: $\;f''=\dfrac{-4(x-2)^3-(16-4x)\cdot3(x-2)^2}{(x-2)^6}=\dfrac{-4(x-2)-3(16-4x)}{(x-2)^4}$ (tachando $(x-2)^2$).`,
          R`Numerador: $-4x+8-48+12x=8x-40=8(x-5)$. $\;f''(x)=\dfrac{8(x-5)}{(x-2)^4}$: cóncava en $(-\infty,2)\cup(2,5)$, convexa en $(5,+\infty)$, inflexión en $\left(5,\frac{20-12}{9}\right)=\left(5,\frac89\right)$.`],
        a: R`Decrece en $(-\infty,2)\cup(4,+\infty)$, crece en $(2,4)$; máx $(4,1)$; asíntotas $x=2$ e $y=0$.`,
        plot: { fns: [{ f: x => (4 * x - 12) / (x - 2) ** 2, lbl: 'f(x)' }], x: [-4, 14], y: [-8, 3], va: [2], ha: [0], pts: [[4, 1, false, 'máx'], [3, 0, false], [0, -3, false], [5, 8 / 9, false, 'infl.']] } },
      { id: 'R5', set: RF, n: '5', lvl: 3, t: 'Impar con oblicua', q: R`Intervalos de crecimiento, máximos y mínimos de $f(x)=\dfrac{x^3}{x^2-1}$. Dibuja la gráfica (dominio, cortes, simetría, asíntotas).`,
        s: [RL.dom + R`$x^2-1=0\iff x=\pm1$: $\Dom f=\R\setminus\{-1,1\}$.`,
          RL.sim + R`$f(-x)=\dfrac{(-x)^3}{(-x)^2-1}=\dfrac{-x^3}{x^2-1}=-f(x)$: <strong>impar</strong>.`,
          RL.cortes + R`$x^3=0\iff x=0$: único corte, $(0,0)$.`,
          RL.av + R`En $x=1$ el numerador vale 1: $x\to1^-$, $\frac1{0^-}=-\infty$; $\;x\to1^+$, $+\infty$. En $x=-1$, lo simétrico. Verticales $x=\pm1$.`,
          RL.ao + R`Grado 3 entre grado 2. División: $x^3=(x^2-1)\cdot x+x$, así que $f(x)=x+\dfrac{x}{x^2-1}$, y la fracción $\to0$. Oblicua $y=x$ (sin horizontal).`,
          RL.cociente + R`$u=x^3$, $u'=3x^2$; $\;v=x^2-1$, $v'=2x$. $\;f'(x)=\dfrac{3x^2(x^2-1)-x^3\cdot2x}{(x^2-1)^2}=\dfrac{3x^4-3x^2-2x^4}{(x^2-1)^2}=\dfrac{x^4-3x^2}{(x^2-1)^2}$.`,
          R`Factor común $x^2$: $f'(x)=\dfrac{x^2(x^2-3)}{(x^2-1)^2}$. Ceros: $x=0$ y $x=\pm\sqrt3$.`,
          RL.mono + R`$x^2\ge0$ y el denominador es un cuadrado ($>0$): el signo es el de $x^2-3$, negativo si $|x|<\sqrt3$.`,
          mono([R`(-\infty,-\sqrt3)`, R`(-\sqrt3,-1)`, '(-1,1)', R`(1,\sqrt3)`, R`(\sqrt3,+\infty)`], [[R`$f'$`, ['+', '-', '-', '-', '+']]], ['+', '-', '-', '-', '+']),
          R`<strong>Máximo</strong> en $x=-\sqrt3$: $f=\dfrac{(-\sqrt3)^3}{3-1}=\dfrac{-3\sqrt3}{2}\approx-2{,}60$. <strong>Mínimo</strong> en $x=\sqrt3$: $\frac{3\sqrt3}2$.`,
          R`En $x=0$, $f'(0)=0$ pero $f'$ no cambia de signo (es $-$ a los dos lados): no hay extremo, es un punto de inflexión con tangente horizontal.`,
          RL.segunda + R`Extra. Más cómodo con $f(x)=x+\frac{x}{x^2-1}$: por el cociente, $\left(\frac{x}{x^2-1}\right)'=\frac{x^2-1-2x^2}{(x^2-1)^2}=-\frac{x^2+1}{(x^2-1)^2}$, así que $f'=1-\frac{x^2+1}{(x^2-1)^2}$.`,
          R`Derivando otra vez: $f''=-\dfrac{2x(x^2-1)^2-(x^2+1)\cdot2(x^2-1)\cdot2x}{(x^2-1)^4}=-\dfrac{2x(x^2-1)-4x(x^2+1)}{(x^2-1)^3}=\dfrac{2x^3+6x}{(x^2-1)^3}=\dfrac{2x(x^2+3)}{(x^2-1)^3}$.`,
          R`$x^2+3>0$: el signo es el de $\frac{x}{(x^2-1)^3}$. Convexa en $(-1,0)\cup(1,+\infty)$, cóncava en $(-\infty,-1)\cup(0,1)$, inflexión en $(0,0)$.`],
        a: R`Crece en $(-\infty,-\sqrt3)\cup(\sqrt3,+\infty)$, decrece en $(-\sqrt3,-1)\cup(-1,1)\cup(1,\sqrt3)$; máx $\left(-\sqrt3,-\frac{3\sqrt3}2\right)$, mín $\left(\sqrt3,\frac{3\sqrt3}2\right)$; asíntotas $x=\pm1$, $y=x$.`,
        plot: { fns: [{ f: x => x ** 3 / (x * x - 1), lbl: 'f(x)' }], x: [-6, 6], y: [-9, 9], va: [-1, 1], ob: [[1, 0]], pts: [[-S3, -1.5 * S3, false, 'máx'], [S3, 1.5 * S3, false, 'mín'], [0, 0, false]] } },
      { id: 'R6', set: RF, n: '6', lvl: 3, t: 'Logaritmo de un cociente', q: R`Estudia $f(x)=\ln\left(\dfrac{x+5}{x-5}\right)$: dominio, cortes, simetría, monotonía (máximos y mínimos) y asíntotas, y dibuja la gráfica.`,
        s: [RL.dom + R`Hace falta $\frac{x+5}{x-5}>0$ (y $x\neq5$).`,
          mono([R`(-\infty,-5)`, '(-5,5)', R`(5,+\infty)`], [[R`$x+5$`, ['-', '+', '+']], [R`$x-5$`, ['-', '-', '+']], ['cociente', ['+', '-', '+']]]),
          R`$\Dom f=(-\infty,-5)\cup(5,+\infty)$.`,
          RL.cortes + R`Eje Y: $0\notin\Dom f$. Eje X: $\ln A=0\iff A=1$: $\frac{x+5}{x-5}=1\iff x+5=x-5\iff5=-5$, imposible. No corta los ejes.`,
          RL.sim + R`$f(-x)=\ln\dfrac{-x+5}{-x-5}=\ln\dfrac{-(x-5)}{-(x+5)}=\ln\dfrac{x-5}{x+5}$, y como $\ln\frac1A=-\ln A$, $\;=-f(x)$: <strong>impar</strong>.`,
          R`<strong>Signo:</strong> $\ln A>0\iff A>1$. Si $x>5$, $x+5>x-5>0$ y el cociente es $>1$: $f>0$. Si $x<-5$, el cociente está entre 0 y 1: $f<0$.`,
          rl('Logaritmo de un cociente', R`$\ln\dfrac AB=\ln A-\ln B$ (simplifica la derivada)`) + R`En el dominio: $f(x)=\ln|x+5|-\ln|x-5|$. $\;f'(x)=\dfrac1{x+5}-\dfrac1{x-5}$.`,
          R`Denominador común: $\dfrac{(x-5)-(x+5)}{(x+5)(x-5)}=\dfrac{-10}{x^2-25}$.`,
          RL.mono + R`En el dominio $|x|>5$, así que $x^2-25>0$ y $f'=\frac{-10}{(+)}<0$: <strong>decreciente</strong> en $(-\infty,-5)$ y en $(5,+\infty)$. No hay máximos ni mínimos.`,
          RL.av + R`$x\to5^+$: $\frac{10}{0^+}\to+\infty$ y $\ln(+\infty)=+\infty$. $\;x\to-5^-$: $x+5\to0^-$, $x-5\to-10$, cociente $\to0^+$ y $\ln0^+=-\infty$. Verticales $x=5$ y $x=-5$.`,
          RL.ah + R`$\frac{x+5}{x-5}\to1$ (mismo grado) y $\ln1=0$: $y=0$ en los dos lados.`,
          RL.segunda + R`Extra: $f'=-10(x^2-25)^{-1}$, así que $f''=-10\cdot(-1)(x^2-25)^{-2}\cdot2x=\dfrac{20x}{(x^2-25)^2}$. Signo de $x$: cóncava en $(-\infty,-5)$, convexa en $(5,+\infty)$.`],
        a: R`Dominio $(-\infty,-5)\cup(5,+\infty)$, impar, sin cortes; decreciente en cada trozo, sin extremos; asíntotas $x=-5$, $x=5$ e $y=0$.`,
        plot: { fns: [{ f: x => Math.log((x + 5) / (x - 5)), lbl: 'f(x)' }], x: [-20, 20], y: [-4, 4], va: [-5, 5], ha: [0] } },
      { id: 'R7', set: RF, n: '7', lvl: 2, t: 'Población de bacterias', q: R`La población (en millones) de un cultivo es $f(x)=\dfrac{2}{e^{x^2+1}}$, donde $x$ es la temperatura. (a) Represéntala: dominio, cortes, simetría, monotonía y asíntotas. (b) ¿Cuál es la tendencia de la población para temperaturas extremadamente altas o bajas?`,
        s: [rl('Exponente negativo', R`$\dfrac1{e^A}=e^{-A}$`) + R`$f(x)=2e^{-(x^2+1)}$.`,
          RL.dom + R`La exponencial existe siempre y nunca es 0: $\Dom f=\R$.`,
          RL.sim + R`Depende de $x^2$: <strong>par</strong>.`,
          RL.cortes + R`Siempre positiva: no corta el eje X. Eje Y: $f(0)=2e^{-1}=\frac2e\approx0{,}736$.`,
          rl('Exponencial con la cadena', R`$(e^u)'=e^u\cdot u'$`) + R`$u=-(x^2+1)=-x^2-1$, $u'=-2x$: $\;f'(x)=2e^{-(x^2+1)}\cdot(-2x)=-4x\,e^{-(x^2+1)}$.`,
          RL.mono + R`$e^{(\cdot)}>0$: el signo es el de $-4x$. Crece en $(-\infty,0)$, decrece en $(0,+\infty)$. <strong>Máximo absoluto</strong> en $\left(0,\frac2e\right)$.`,
          RL.ah + R`$x\to\pm\infty$: $-(x^2+1)\to-\infty$, $e^{-\infty}=0$. Asíntota $y=0$. Ni verticales ni oblicuas.`,
          RL.segunda + R`Extra (producto): $f''(x)=-4e^{-(x^2+1)}+(-4x)(-2x)e^{-(x^2+1)}=4e^{-(x^2+1)}(4x^2-1)$. Inflexiones en $4x^2=1$, $x=\pm\frac12$, con $f=2e^{-5/4}\approx0{,}573$. Es una campana.`,
          R`(b) $\lim_{x\to\pm\infty}f(x)=0$: con temperaturas muy altas o muy bajas la población <strong>tiende a desaparecer</strong>. La máxima, $\frac2e\approx0{,}74$ millones, se da a temperatura $x=0$.`],
        a: R`Campana par con máximo $\left(0,\frac2e\right)$, crece en $(-\infty,0)$ y decrece en $(0,+\infty)$, asíntota $y=0$. (b) La población tiende a 0.`,
        plot: { fns: [{ f: x => 2 * Math.exp(-(x * x + 1)), lbl: 'f(x)' }], x: [-3, 3], y: [-0.1, 0.9], ha: [0], pts: [[0, 2 / Math.E, false, 'máx'], [-0.5, 2 * Math.exp(-1.25), false], [0.5, 2 * Math.exp(-1.25), false]], xl: 'temperatura' } },
      // Relación 3: continuidad, derivabilidad y ritmos de cambio
      { id: 'R8', set: RC, n: '8', lvl: 3, t: 'Temperatura y medicamento', q: R`La temperatura tras ingerir una dosis $x$ es $T(x)=\begin{cases}37 & x\le1\\ ax^2+bx & 1<x<2\\ 38 & x\ge2\end{cases}$. ¿Depende la variación instantánea $T'(x)$ de forma continua de la cantidad de medicamento?`,
        s: [RL.cont + R`La temperatura no salta, así que $T$ debe ser continua. En $x=1$: $T(1)=37$ y $\lim_{x\to1^+}(ax^2+bx)=a+b$: $\;a+b=37$. En $x=2$: $4a+2b=38$.`,
          rl('Método de reducción', R`Se multiplica una ecuación para igualar coeficientes y se restan.`) + R`Primera por 2: $2a+2b=74$. Restando de la segunda: $(4a+2b)-(2a+2b)=38-74\Rightarrow2a=-36\Rightarrow a=-18$. Y $b=37-a=37+18=55$.`,
          RL.pot + R`$T(x)=-18x^2+55x$ en $(1,2)$, cuya derivada es $-36x+55$. Las constantes $37$ y $38$ tienen derivada $0$: $\;T'(x)=\begin{cases}0 & x<1\\ -36x+55 & 1<x<2\\ 0 & x>2\end{cases}$`,
          RL.deriv + R`En $x=1$: $T'(1^-)=0$ y $T'(1^+)=-36+55=19$. En $x=2$: $T'(2^-)=-72+55=-17$ y $T'(2^+)=0$. No coinciden: $T$ no es derivable en $x=1$ ni en $x=2$, y $T'$ da saltos.`,
          R`¿Y con otros $a$, $b$? Para ser derivable en $x=1$ haría falta además $2a+b=0$ (igualar $0$ con $2a\cdot1+b$), que con $a+b=37$ da $a=-37$, $b=74$; pero entonces $T(2)=4(-37)+2\cdot74=-148+148=0\neq38$. Ningún par $(a,b)$ lo consigue.`],
        a: R`No. Con $a=-18$, $b=55$ (los que hacen continua $T$), $T'$ salta en $x=1$ (de 0 a 19) y en $x=2$ (de −17 a 0).`,
        plot: { fns: [{ f: x => x <= 1 ? 37 : x < 2 ? -18 * x * x + 55 * x : 38, lbl: 'T(x)' }], x: [0, 3], y: [35, 43], pts: [[1, 37, false, 'pico'], [2, 38, false, 'pico']], xl: 'dosis x' } },
      { id: 'R9', set: RC, n: '9', lvl: 1, t: 'Monóxido de carbono', q: R`El nivel de CO dentro de $t$ años será $M(t)=0{,}05t^2+0{,}1t+3{,}4$ ppm. ¿Cuál será la tasa de variación con respecto al tiempo dentro de un año?`,
        s: [rl('Tasa de variación instantánea', R`Es la derivada: $M'(t)$, en unidades de $M$ entre unidades de $t$ (ppm/año).`) + R`Hay que calcular $M'(1)$.`,
          RL.pot + R`$M'(t)=0{,}05\cdot2t+0{,}1\cdot1+0=0{,}1t+0{,}1$.`,
          R`$M'(1)=0{,}1\cdot1+0{,}1=0{,}2$.`],
        a: R`$0{,}2$ ppm por año (el nivel sube a ese ritmo dentro de un año).` },
      { id: 'R10', set: RC, n: '10', lvl: 2, t: 'Un parámetro', q: R`$f(x)=\begin{cases}3-ax^2 & x\le1\\ \dfrac{2}{ax} & x>1\end{cases}$. ¿Para qué valores de $a$ es $f$ continua? ¿Y derivable?`,
        s: [R`Hace falta $a\neq0$ para que exista el segundo trozo. Cada trozo es continuo y derivable en su intervalo ($ax\neq0$ si $x>1$). Solo hay que mirar $x=1$.`,
          RL.cont + R`$f(1)=\lim_{x\to1^-}(3-ax^2)=3-a$ y $\lim_{x\to1^+}\frac{2}{ax}=\frac2a$. Igualando: $3-a=\frac2a$.`,
          R`Multiplicando por $a$: $3a-a^2=2\Rightarrow a^2-3a+2=0\Rightarrow a=\frac{3\pm\sqrt{9-8}}2=\frac{3\pm1}{2}$: $a=2$ o $a=1$.`,
          RL.deriv + R`Solo con $a=1$ o $a=2$. Primer trozo: $(3-ax^2)'=-2ax$, en $x=1$: $f'(1^-)=-2a$. Segundo: $\frac2{ax}=\frac2ax^{-1}$, derivada $-\frac2ax^{-2}=-\frac{2}{ax^2}$; en $x=1$: $f'(1^+)=-\frac2a$.`,
          R`Iguales: $-2a=-\frac2a\iff2a^2=2\iff a^2=1\iff a=\pm1$. De los que hacen continua $f$, solo $a=1$.`,
          R`Comprobación: $a=1$ da $-2=-2$ ✓; $a=2$ da $-4\neq-1$ ✗ (continua con un pico).`],
        a: R`Continua en $\R$ si $a=1$ o $a=2$ (si no, en $\R\setminus\{1\}$). Derivable en $\R$ solo si $a=1$.`,
        plot: { fns: p => [{ f: x => x <= 1 ? 3 - p.a * x * x : 2 / (p.a * x), lbl: 'f(x)' }], x: [-2, 4], y: [-4, 4], brk: [1], params: [{ k: 'a', lbl: '$a$', min: 0.5, max: 3, step: 0.5, v: 1 }] } },
      { id: 'R11', set: RC, n: '11', lvl: 2, t: 'Cuatro trozos', q: R`Estudia la continuidad y derivabilidad de $f(x)=\begin{cases}2x+6 & x<-2\\ 2 & -2\le x<0\\ x-2 & 0\le x\le4\\ x^2-7x+14 & x>4\end{cases}$.`,
        s: [R`Todos los trozos son polinomios: continuos y derivables en su intervalo abierto. Hay que mirar $x=-2$, $0$ y $4$.`,
          R`Derivadas de cada trozo: $(2x+6)'=2$; $\;(2)'=0$; $\;(x-2)'=1$; $\;(x^2-7x+14)'=2x-7$.`,
          RL.cont + R`<strong>$x=-2$:</strong> $\lim_{x\to-2^-}(2x+6)=-4+6=2$ y $f(-2)=2$ (segundo trozo): continua.`,
          RL.deriv + R`$f'(-2^-)=2$ y $f'(-2^+)=0$: distintas, <strong>no derivable</strong> (pico).`,
          R`<strong>$x=0$:</strong> $\lim_{x\to0^-}f=2$ y $f(0)=0-2=-2$: salto finito, <strong>no continua</strong>, y por tanto no derivable.`,
          R`<strong>$x=4$:</strong> $f(4)=4-2=2$ y $\lim_{x\to4^+}(x^2-7x+14)=16-28+14=2$: continua. Derivadas: $f'(4^-)=1$ y $f'(4^+)=2\cdot4-7=1$: iguales, <strong>derivable</strong>, con $f'(4)=1$.`],
        a: R`Continua en $\R\setminus\{0\}$; derivable en $\R\setminus\{-2,0\}$.`,
        plot: { fns: [{ f: x => x < -2 ? 2 * x + 6 : x < 0 ? 2 : x <= 4 ? x - 2 : x * x - 7 * x + 14, lbl: 'f(x)' }], x: [-5, 7], y: [-4, 8], brk: [0], pts: [[0, 2, true], [0, -2, false], [-2, 2, false, 'pico']] } },
      { id: 'R12', set: RC, n: '12', lvl: 2, t: 'Dos parámetros', q: R`Estudia la continuidad y derivabilidad de $f(x)=\begin{cases}x^2+1 & x<0\\ ax+b & 0\le x\le3\\ x-5 & x>3\end{cases}$. ¿Resulta derivable en $x=3$?`,
        s: [RL.cont + R`<strong>En $x=0$:</strong> $\lim_{x\to0^-}(x^2+1)=1$ y $f(0)=a\cdot0+b=b$. Hace falta $b=1$.`,
          R`<strong>En $x=3$:</strong> $f(3)=3a+b$ y $\lim_{x\to3^+}(x-5)=-2$. Hace falta $3a+b=-2$; con $b=1$: $3a=-3\Rightarrow a=-1$.`,
          R`Así, $f$ es continua en $\R$ solo si $a=-1$ y $b=1$.`,
          RL.deriv + R`Derivadas de los trozos: $(x^2+1)'=2x$; $\;(ax+b)'=a$; $\;(x-5)'=1$.`,
          R`Con $a=-1$, $b=1$. En $x=0$: $f'(0^-)=2\cdot0=0$ y $f'(0^+)=a=-1$: no derivable. En $x=3$: $f'(3^-)=a=-1$ y $f'(3^+)=1$: <strong>no derivable</strong>.`,
          R`Nota: para que fuese derivable en $x=3$ haría falta $a=1$ y (continuidad) $3\cdot1+b=-2$, $b=-5$; pero entonces no es continua en $x=0$ ($b\neq1$).`],
        a: R`Continua en $\R$ si $a=-1$, $b=1$; entonces es derivable en $\R\setminus\{0,3\}$. No es derivable en $x=3$ (pendientes $-1$ y $1$).`,
        plot: { fns: [{ f: x => x < 0 ? x * x + 1 : x <= 3 ? -x + 1 : x - 5, lbl: 'f(x) con a = −1, b = 1' }], x: [-3, 7], y: [-4, 6], pts: [[0, 1, false, 'pico'], [3, -2, false, 'pico']] } },
      { id: 'R13', set: RC, n: '13', lvl: 3, t: "Con L'Hôpital", q: R`Estudia, según $a$ y $b$, la continuidad de $f(x)=\begin{cases}\dfrac{6-6\cos x}{x^2} & x<0\\ 3x+a-b & 0\le x<100\\ 151a-1+\log x & x\ge100\end{cases}$ ($\log$ en base 10).`,
        s: [R`Cada trozo es continuo en su intervalo ($x^2\neq0$ si $x<0$; $\log x$ existe si $x\ge100$). Hay que mirar $x=0$ y $x=100$.`,
          R`<strong>En $x=0$</strong>, por la izquierda: sustituyendo, $\frac{6-6\cos0}{0}=\frac{6-6}{0}=\frac00$.`,
          RL.lh + R`$(6-6\cos x)'=6\sin x$ y $(x^2)'=2x$: $\;\lim\dfrac{6\sin x}{2x}=\Big[\tfrac00\Big]$. Otra vez: $(6\sin x)'=6\cos x$, $(2x)'=2$: $\;\lim\dfrac{6\cos x}{2}=\dfrac{6}{2}=3$.`,
          RL.cont + R`Por la derecha y valor: $f(0)=0+a-b=a-b$. Continua en $0\iff a-b=3$.`,
          R`<strong>En $x=100$:</strong> por la izquierda $300+a-b$. Valor: $f(100)=151a-1+\log100=151a-1+2=151a+1$ (porque $10^2=100$).`,
          R`Continua $\iff300+a-b=151a+1\iff300-1=151a-a+b\iff150a+b=299$.`,
          R`<strong>Las dos a la vez:</strong> sumando $a-b=3$ y $150a+b=299$ se va la $b$: $151a=302\Rightarrow a=2$, y $b=a-3=-1$.`,
          R`<strong>Resumen:</strong> si $a=2$ y $b=-1$, continua en $\R$. Si $a-b=3$ pero no $150a+b=299$, discontinua (salto finito) solo en $x=100$. Si $150a+b=299$ pero $a-b\neq3$, solo en $x=0$. Si no se cumple ninguna, en $x=0$ y $x=100$.`],
        a: R`Continua en todo $\R$ si y solo si $a=2$ y $b=-1$.` },
      // Relación 3: optimización
      { id: 'R14', set: RO, n: '14', lvl: 3, t: 'Depósito de aguas residuales', q: R`Depósito cubierto de base cuadrada y capacidad 1 000 000 litros. Coste: 10 €/m² el fondo, 4 €/m² los laterales y 17 €/m² la cubierta. Describe la opción más económica.`,
        s: [RL.opt + R`<strong>Variables:</strong> lado de la base $x$, altura $y$ (en m). Unidades: $1\,\text{m}^3=1000$ L, así que $1\,000\,000$ L $=1000$ m³.`,
          R`<strong>Ligadura</strong> (volumen = base × altura): $x^2y=1000\Rightarrow y=\dfrac{1000}{x^2}$.`,
          R`<strong>Función a optimizar</strong> (coste = área × precio): fondo $10x^2$; cubierta $17x^2$; cuatro laterales de área $xy$ cada uno: $4\cdot4xy=16xy$. $\;C=27x^2+16xy$.`,
          R`Sustituyendo $y$: $C(x)=27x^2+16x\cdot\dfrac{1000}{x^2}=27x^2+\dfrac{16\,000}{x}$, con $x>0$.`,
          RL.pot + R`$C(x)=27x^2+16\,000x^{-1}\Rightarrow C'(x)=54x-16\,000x^{-2}=54x-\dfrac{16\,000}{x^2}$.`,
          R`$C'(x)=0\iff54x=\dfrac{16\,000}{x^2}\iff54x^3=16\,000\iff x^3=\dfrac{16\,000}{54}=\dfrac{8000}{27}$ (simplificando entre 2).`,
          R`$x=\sqrt[3]{\dfrac{8000}{27}}=\dfrac{\sqrt[3]{8000}}{\sqrt[3]{27}}=\dfrac{20}{3}\approx6{,}67$ m.`,
          rl('Criterio de la segunda derivada', R`$C'(x_0)=0$ y $C''(x_0)>0$ ⇒ mínimo.`) + R`$C''(x)=54+32\,000x^{-3}=54+\dfrac{32\,000}{x^3}>0$ para $x>0$: mínimo.`,
          R`$y=\dfrac{1000}{(20/3)^2}=\dfrac{1000}{400/9}=\dfrac{9000}{400}=22{,}5$ m.`,
          R`Coste: $27\cdot\frac{400}{9}+16\,000\cdot\frac{3}{20}=3\cdot400+800\cdot3=1200+2400=3600$ €.`],
        a: R`Base de $\frac{20}{3}\approx6{,}67$ m de lado y $22{,}5$ m de altura; cuesta 3600 €.`,
        plot: { fns: [{ f: x => 27 * x * x + 16000 / x, lbl: 'C(x)' }], x: [1, 15], y: [0, 12000], pts: [[20 / 3, 3600, false, 'mín']], xl: 'x (m)' } },
      { id: 'R15', set: RO, n: '15', lvl: 3, t: 'Ventana normanda', q: R`Una ventana es un rectángulo terminado en un semicírculo de diámetro igual a la base. El perímetro exterior mide 8 m. Halla las dimensiones que dejan pasar más luz.`,
        s: [RL.opt + R`<strong>Variables:</strong> radio del semicírculo $r$ (la base mide $2r$) y altura del rectángulo $h$.`,
          rl('Longitudes y áreas del círculo', R`Circunferencia $2\pi r$ (la mitad: $\pi r$); área $\pi r^2$ (la mitad: $\frac{\pi r^2}2$).`) + R`<strong>Ligadura</strong> (perímetro exterior: base + dos lados + semicircunferencia): $2r+2h+\pi r=8$.`,
          R`Despejamos $h$: $2h=8-2r-\pi r=8-(2+\pi)r\Rightarrow h=\dfrac{8-(2+\pi)r}{2}$.`,
          R`<strong>Función</strong> (luz = área): $A=2r\cdot h+\dfrac{\pi r^2}{2}$. Sustituyendo, $2r\cdot\dfrac{8-(2+\pi)r}{2}=r\big(8-(2+\pi)r\big)=8r-2r^2-\pi r^2$.`,
          R`$A(r)=8r-2r^2-\pi r^2+\dfrac{\pi r^2}2=8r-2r^2-\dfrac{\pi}{2}r^2$.`,
          RL.pot + R`$A'(r)=8-4r-\pi r=8-(4+\pi)r=0\iff r=\dfrac{8}{4+\pi}\approx1{,}12$ m.`,
          rl('Criterio de la segunda derivada', R`$A''<0$ ⇒ máximo`) + R`$A''(r)=-4-\pi<0$: máximo.`,
          R`$h=\dfrac{8-(2+\pi)\frac{8}{4+\pi}}{2}=\dfrac{8(4+\pi)-8(2+\pi)}{2(4+\pi)}=\dfrac{8(4+\pi-2-\pi)}{2(4+\pi)}=\dfrac{16}{2(4+\pi)}=\dfrac{8}{4+\pi}$: ¡la altura del rectángulo es igual al radio!`],
        a: R`Base $\frac{16}{4+\pi}\approx2{,}24$ m, altura del rectángulo $\frac{8}{4+\pi}\approx1{,}12$ m (semicírculo de radio 1,12 m).`,
        plot: { fns: [{ f: r => 8 * r - 2 * r * r - Math.PI / 2 * r * r, lbl: 'A(r)' }], x: [0, 1.6], y: [0, 5], pts: [[8 / (4 + Math.PI), 32 / (4 + Math.PI), false, 'máx']], xl: 'r (m)' } },
      { id: 'R16', set: RO, n: '16', lvl: 2, t: 'Lata de un litro', q: R`Una lata cilíndrica con tapa tiene un litro (1 dm³) de capacidad. ¿Qué dimensiones gastan la mínima cantidad de metal?`,
        s: [RL.opt + R`<strong>Variables:</strong> radio $r$ y altura $h$ en dm.`,
          rl('Cilindro', R`Volumen $\pi r^2h$; área de cada tapa $\pi r^2$; área lateral $2\pi r\cdot h$ (un rectángulo de largo la circunferencia).`) + R`<strong>Ligadura:</strong> $\pi r^2h=1\Rightarrow h=\dfrac1{\pi r^2}$.`,
          R`<strong>Función</strong> (metal = superficie total): $S=2\pi r^2+2\pi rh=2\pi r^2+2\pi r\cdot\dfrac{1}{\pi r^2}=2\pi r^2+\dfrac{2}{r}$.`,
          RL.pot + R`$S'(r)=4\pi r-\dfrac{2}{r^2}=0\iff4\pi r^3=2\iff r^3=\dfrac{1}{2\pi}\iff r=\sqrt[3]{\dfrac1{2\pi}}\approx0{,}542$ dm.`,
          R`$S''(r)=4\pi+\dfrac4{r^3}>0$: mínimo.`,
          R`Altura: como $r^3=\frac{1}{2\pi}$, es decir $\pi r^3=\frac12$: $\;h=\dfrac{1}{\pi r^2}=\dfrac{r}{\pi r^3}=\dfrac{r}{1/2}=2r$.`],
        a: R`$r=\sqrt[3]{1/(2\pi)}\approx0{,}54$ dm y $h=2r\approx1{,}08$ dm: la altura igual al diámetro.` },
      { id: 'R17', set: RO, n: '17', lvl: 2, t: 'Depósito de 1 m³', q: R`Depósito de base cuadrada y capacidad 1 m³. La base cuesta 10 €/m² y los laterales 5 €/m². ¿Qué dimensiones hacen mínimo el coste?`,
        s: [RL.opt + R`<strong>Variables:</strong> lado $x$, altura $y$ (m). <strong>Ligadura:</strong> $x^2y=1\Rightarrow y=\frac1{x^2}$.`,
          R`<strong>Coste:</strong> base $10x^2$; cuatro laterales $5\cdot4xy=20xy=20x\cdot\frac1{x^2}=\frac{20}x$. $\;C(x)=10x^2+\dfrac{20}{x}$.`,
          RL.pot + R`$C'(x)=20x-\dfrac{20}{x^2}=0\iff20x^3=20\iff x^3=1\iff x=1$.`,
          R`$C''(x)=20+\dfrac{40}{x^3}$, $\;C''(1)=60>0$: mínimo.`,
          R`$y=\frac{1}{1^2}=1$; coste $C(1)=10+20=30$ €.`],
        a: R`Un cubo de 1 m de lado (coste 30 €).` },
      { id: 'R18', set: RO, n: '18', lvl: 3, t: 'Canalón', q: R`Un canalón se fabrica curvando láminas de 1 m de ancho: fondo semicircular de radio $r$ y bordes verticales de altura $h$. Calcula $r$ y $h$ para el diseño óptimo (máxima capacidad).`,
        s: [RL.opt + R`<strong>Ligadura</strong> (ancho de la lámina = semicircunferencia + dos bordes): $\pi r+2h=1\Rightarrow h=\dfrac{1-\pi r}{2}$.`,
          R`Como $h\ge0$: $1-\pi r\ge0\iff r\le\frac1\pi$. Intervalo: $0\le r\le\frac1\pi$.`,
          R`<strong>Función</strong> (capacidad ∝ área de la sección): rectángulo $2r\cdot h$ + semicírculo $\frac{\pi r^2}{2}$.`,
          R`$A(r)=2r\cdot\dfrac{1-\pi r}{2}+\dfrac{\pi r^2}{2}=r-\pi r^2+\dfrac{\pi r^2}{2}=r-\dfrac{\pi r^2}{2}$.`,
          RL.pot + R`$A'(r)=1-\pi r$, que se anula en $r=\frac1\pi$.`,
          rl('Extremos en un intervalo cerrado', R`El máximo puede estar en un punto con $f'=0$ o en un extremo del intervalo: hay que mirar los dos.`) + R`$A'(r)=1-\pi r>0$ para $r<\frac1\pi$: $A$ crece en todo $\left[0,\frac1\pi\right]$. El máximo está en el borde $r=\frac1\pi$, donde $h=\frac{1-1}2=0$.`,
          R`Área máxima: $A=\frac1\pi-\frac\pi2\cdot\frac1{\pi^2}=\frac1\pi-\frac1{2\pi}=\frac{1}{2\pi}\approx0{,}159$ m².`,
          R`Interpretación: lo mejor es curvar toda la lámina en un semicírculo, sin bordes rectos.`],
        a: R`$r=\frac1\pi\approx0{,}318$ m y $h=0$ (canalón semicircular).`,
        plot: { fns: [{ f: r => r - Math.PI * r * r / 2, lbl: 'A(r)', dom: r => r >= 0 && r <= 1 / Math.PI }], x: [0, 0.4], y: [0, 0.2], pts: [[1 / Math.PI, 1 / (2 * Math.PI), false, 'máx (h = 0)']], xl: 'r (m)' } },
      { id: 'R19', set: RO, n: '19', lvl: 3, t: 'Canal de riego', q: R`Un canal tiene base de $a$ metros y laterales de 1 m que forman un ángulo $\alpha$ con la vertical. Calcula $\alpha$ para que la capacidad (proporcional al área de la sección) sea máxima.`,
        s: [rl('Trigonometría en el triángulo rectángulo', R`Con hipotenusa 1: el cateto contiguo al ángulo mide $\cos\alpha$ y el opuesto $\sin\alpha$.`) + R`Cada lateral (hipotenusa 1) forma $\alpha$ con la vertical: sube $\cos\alpha$ (altura) y se abre $\sin\alpha$ hacia fuera.`,
          rl('Área del trapecio', R`$A=\dfrac{B+b}{2}\cdot h$`) + R`Base menor $a$, base mayor $a+2\sin\alpha$, altura $\cos\alpha$: $\;A(\alpha)=\dfrac{a+a+2\sin\alpha}{2}\cos\alpha=(a+\sin\alpha)\cos\alpha$, con $0\le\alpha\le\frac\pi2$.`,
          RL.producto + R`$u=a+\sin\alpha$, $u'=\cos\alpha$; $\;v=\cos\alpha$, $v'=-\sin\alpha$. $\;A'=\cos\alpha\cos\alpha+(a+\sin\alpha)(-\sin\alpha)=\cos^2\alpha-a\sin\alpha-\sin^2\alpha$.`,
          rl('Identidad fundamental', R`$\cos^2\alpha=1-\sin^2\alpha$`) + R`$A'(\alpha)=1-\sin^2\alpha-a\sin\alpha-\sin^2\alpha=1-2\sin^2\alpha-a\sin\alpha$.`,
          R`$A'=0$ con $s=\sin\alpha$: $\;1-2s^2-as=0\iff2s^2+as-1=0\Rightarrow s=\dfrac{-a\pm\sqrt{a^2+8}}{4}$. La raíz con $-$ es negativa, y en $\left[0,\frac\pi2\right]$ el seno es $\ge0$: $\;s=\dfrac{-a+\sqrt{a^2+8}}{4}$.`,
          R`Es máximo: $A'(0)=1>0$ y $A'\left(\frac\pi2\right)=1-2-a=-1-a<0$, y $A'$ solo se anula una vez: pasa de $+$ a $-$.`,
          R`Por ejemplo, con $a=1$: $s=\frac{-1+\sqrt9}{4}=\frac{2}{4}=\frac12$, $\alpha=\arcsin\frac12=30^\circ$.`],
        a: R`$\alpha=\arcsin\dfrac{\sqrt{a^2+8}-a}{4}$ (si $a=1$, $\alpha=30^\circ$).`,
        plot: { fns: p => [{ f: t => (p.a + Math.sin(t * Math.PI / 180)) * Math.cos(t * Math.PI / 180), lbl: 'A(α)' }], x: [0, 90], y: [0, 3], params: [{ k: 'a', lbl: '$a$', min: 0, max: 2, step: 0.1, v: 1 }], xl: 'α (grados)' } },
    ],
    prac: ['derPunto', 'derRegla', 'tangente', 'extremos'],
    links: [
      { t: 'Khan Academy · Derivadas: definición y reglas básicas (español)', u: 'https://es.khanacademy.org/math/calculus-1/cs1-derivatives-definition-and-basic-rules', d: 'Vídeos y práctica autocorregida.' },
      { t: 'Khan Academy · Aplicaciones de la derivada (español)', u: 'https://es.khanacademy.org/math/calculus-1/cs1-analyzing-functions', d: 'Crecimiento, extremos, concavidad y optimización.' },
      { t: 'Calculadora gráfica GeoGebra', u: 'https://www.geogebra.org/graphing?lang=es', d: 'Escribe f(x) y Derivada(f) para comprobar la tabla de signos.' },
      { t: 'Vídeos: derivadas paso a paso', u: 'https://www.youtube.com/results?search_query=derivadas+regla+de+la+cadena+unicoos', d: 'Búsqueda de vídeos en español.' },
    ],
  });

  /* ===================================================================== */
  /*  TEMAS PENDIENTES                                                      */
  /* ===================================================================== */
  T.push({ id: 'integrales', group: 'temario', title: 'Tema 4 · Integración', short: 'Tema 4 · Integrales', pending: true,
    pendingText: R`<p><strong>Temario:</strong> cálculo de primitivas; integrales inmediatas; cambio de variable; integración por partes; integración de funciones racionales con raíces simples en el denominador; integral definida y regla de Barrow; cálculo de áreas, volúmenes de cuerpos de revolución y algunas longitudes.</p>`,
    links: [{ t: 'Khan Academy · Cálculo integral (español)', u: 'https://es.khanacademy.org/math/integral-calculus', d: 'Primitivas, técnicas de integración y aplicaciones.' }] });
  T.push({ id: 'algebra-lineal', group: 'temario', title: 'Tema 5 · Álgebra lineal', short: 'Tema 5 · Álgebra lineal', pending: true,
    pendingText: R`<p><strong>Temario:</strong> vectores y matrices, operaciones y propiedades; determinantes; repaso de sistemas de ecuaciones lineales: método de Gauss y teorema de Rouché-Frobenius; autovalores y autovectores; teoría de Leslie.</p>`,
    links: [{ t: 'Khan Academy · Álgebra lineal (español)', u: 'https://es.khanacademy.org/math/linear-algebra', d: 'Vectores, matrices, determinantes y autovalores.' }] });

  /* ===================================================================== */
  /*  GENERADORES DE EJERCICIOS (pestaña «Práctica»)                        */
  /*  Cada uno devuelve { q, kind: 'num'|'mc'|'set'|'seq', a, o?, ad?, s, fmt? }   */
  /* ===================================================================== */
  const raw = (n, d) => (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  const pf = (n, d) => { const t = U.fr(n, d); return t.charAt(0) === '-' ? '\\left(' + t + '\\right)' : t; };
  const sgn = v => (v < 0 ? ' - ' + (-v) : ' + ' + v);
  const distinct = arr => arr.filter((x, i) => arr.indexOf(x) === i);
  const mc = (correct, wrongs) => { const o = distinct([correct].concat(wrongs)).slice(0, 4); const sh = U.shuffle(o.slice()); return { o: sh, a: sh.indexOf(correct) }; };

  const simpStep = (n, m) => {
    if (n === 0) return 'El numerador es $0$: el resultado es $0$.';
    const g = U.gcd(Math.abs(n), Math.abs(m));
    return g > 1 ? 'Simplificamos dividiendo arriba y abajo entre $\\text{mcd}(' + Math.abs(n) + ',' + Math.abs(m) + ')=' + g + '$: $' + U.fr(n, m) + '$.'
      : 'Ya es irreducible: $\\text{mcd}(' + Math.abs(n) + ',' + Math.abs(m) + ')=1$.';
  };
  const par = v => (v < 0 ? '(' + v + ')' : String(v));
  const coefX = (k, v) => (k === 1 ? '' : k === -1 ? '-' : k) + v;
  const paren = t => (t.charAt(0) === '-' ? '(' + t + ')' : t);
  const piT = (n, d) => { const t = U.fr(n, d); return t === '0' ? '0' : t === '1' ? '\\pi' : t === '-1' ? '-\\pi' : t + '\\pi'; };
  const RG = {
    eq2: rl('Fórmula de la ecuación de 2º grado', '$ax^2+bx+c=0\\Rightarrow x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$, con $\\Delta=b^2-4ac$'),
    fact: rl('Factorizar con las raíces', '$ax^2+bx+c=a(x-x_1)(x-x_2)$; cada raíz $r$ da un factor $(x-r)$.'),
    logdef: rl('Definición de logaritmo', '$\\log_b v=y\\iff b^y=v$: el logaritmo es el exponente.'),
    expEq: rl('Despejar un exponente', 'Se aísla la exponencial y se toma $\\ln$: $e^{M}=k\\iff M=\\ln k$ (con $k>0$).'),
    grad: rl('Grados ↔ radianes', '$180^\\circ=\\pi$ rad: grados → radianes multiplicando por $\\frac{\\pi}{180}$; radianes → grados por $\\frac{180}{\\pi}$.'),
    period: rl('Período de seno, coseno y tangente', '$\\sin(kx)$ y $\\cos(kx)$: $T=\\dfrac{2\\pi}{|k|}$. $\\;\\tan(kx)$: $T=\\dfrac{\\pi}{|k|}$.'),
  };

  G.frac = { t: 'Operar fracciones', d: 'Escribe el resultado como fracción simplificada, por ejemplo -7/12.', make() {
    let a = U.nz(-9, 9), b = U.int(2, 9), c = U.nz(-9, 9), d = U.int(2, 9);
    let g = U.gcd(a, b); a /= g; b /= g; g = U.gcd(c, d); c /= g; d /= g;
    const op = U.pick(['+', '-', '\\cdot', ':']);
    let n, m; const s = [];
    if (op === '+' || op === '-') {
      const l = b * d / U.gcd(b, d), A = a * l / b, C = c * l / d;
      n = op === '+' ? A + C : A - C; m = l;
      s.push(rl('Sumar y restar fracciones', 'Se pasan al mismo denominador (el mcm) y se operan los numeradores: $\\dfrac ad\\pm\\dfrac bd=\\dfrac{a\\pm b}{d}$.') + 'Denominador común: $\\text{mcm}(' + b + ',' + d + ')=' + l + '$.');
      const conv = (x, y, X) => (y === l ? '$' + U.fr(x, y) + '$ ya tiene denominador $' + l + '$' : '$' + U.fr(x, y) + '=\\dfrac{' + x + '\\cdot' + (l / y) + '}{' + y + '\\cdot' + (l / y) + '}=' + raw(X, l) + '$');
      s.push('Cada fracción se multiplica arriba y abajo por lo que le falta para llegar a $' + l + '$: ' + conv(a, b, A) + ' y ' + conv(c, d, C) + '.');
      s.push('Se operan los numeradores: $\\dfrac{' + A + (op === '+' ? '+' : '-') + par(C) + '}{' + l + '}=' + raw(n, l) + '$.');
      s.push(simpStep(n, l));
    } else if (op === '\\cdot') {
      n = a * c; m = b * d;
      s.push(rl('Multiplicar fracciones (en línea)', '$\\dfrac ab\\cdot\\dfrac cd=\\dfrac{a\\cdot c}{b\\cdot d}$') + '$\\dfrac{' + a + '\\cdot' + par(c) + '}{' + b + '\\cdot' + d + '}=' + raw(n, m) + '$.');
      s.push(simpStep(n, m));
    } else {
      n = a * d; m = b * c;
      s.push(rl('Dividir fracciones (en cruz)', '$\\dfrac ab:\\dfrac cd=\\dfrac{a\\cdot d}{b\\cdot c}$') + '$\\dfrac{' + a + '\\cdot' + d + '}{' + b + '\\cdot' + par(c) + '}=\\dfrac{' + n + '}{' + m + '}$.');
      if (m < 0) { n = -n; m = -m; s.push('El signo del denominador se pasa delante: $' + raw(n, m) + '$.'); }
      s.push(simpStep(n, m));
    }
    return { q: 'Calcula $' + U.fr(a, b) + '\\;' + op + '\\;' + pf(c, d) + '$', kind: 'num', a: n / m, tol: 1e-6, ad: '$' + U.fr(n, m) + '$', s };
  } };

  G.pot = { t: 'Potencias y raíces', d: 'Escribe solo el exponente final (entero o fracción).', make() {
    if (Math.random() < 0.5) {
      const p = U.nz(-6, 6), q = U.nz(-6, 6), r = U.nz(-6, 6), e = p + q - r;
      return { q: 'Simplifica $\\dfrac{x^{' + p + '}\\cdot x^{' + q + '}}{x^{' + r + '}}=x^{\\,?}$', kind: 'num', a: e, tol: 1e-9, ad: '$x^{' + e + '}$',
        s: [rl('Producto de potencias de igual base', '$x^a\\cdot x^b=x^{a+b}$') + 'Numerador: $x^{' + p + '}\\cdot x^{' + q + '}=x^{' + p + '+' + par(q) + '}=x^{' + (p + q) + '}$.',
          rl('Cociente de potencias de igual base', '$\\dfrac{x^a}{x^b}=x^{a-b}$') + '$\\dfrac{x^{' + (p + q) + '}}{x^{' + r + '}}=x^{' + (p + q) + '-' + par(r) + '}=x^{' + e + '}$.'] };
    }
    const n = U.pick([2, 3, 4]); let m = U.int(1, 5); if (m % n === 0) m++;
    const k = U.nz(-3, 3), num = m + k * n;
    const root = (n === 2 ? '\\sqrt{' : '\\sqrt[' + n + ']{') + (m === 1 ? 'x' : 'x^{' + m + '}') + '}';
    return { q: 'Escribe como una potencia de $x$: $' + root + '\\cdot ' + (k === 1 ? 'x' : 'x^{' + k + '}') + '=x^{\\,?}$', kind: 'num', a: num / n, tol: 1e-6, ad: '$x^{' + U.fr(num, n) + '}$',
      s: [rl('Raíz como potencia', '$\\sqrt[n]{x^m}=x^{m/n}$ (el índice va al denominador)') + '$' + root + '=x^{' + m + '/' + n + '}$.',
        rl('Producto de potencias de igual base', '$x^a\\cdot x^b=x^{a+b}$') + '$x^{' + m + '/' + n + '}\\cdot x^{' + k + '}=x^{\\frac{' + m + '}{' + n + '}+' + par(k) + '}$.',
        'Denominador común $' + n + '$: $\\dfrac{' + m + '}{' + n + '}+' + par(k) + '=\\dfrac{' + m + '}{' + n + '}+\\dfrac{' + (k * n) + '}{' + n + '}=\\dfrac{' + num + '}{' + n + '}' + (U.gcd(Math.abs(num), n) > 1 || num === 0 ? '=' + U.fr(num, n) : '') + '$.'] };
  } };

  G.ruffini = { t: 'Factorizar con Ruffini', d: 'Escribe las tres raíces separadas por punto y coma, por ejemplo 2; -1; 3.', make() {
    let r; do { r = [U.int(-4, 4), U.int(-4, 4), U.int(-4, 4)]; } while (new Set(r).size < 3);
    const B = -(r[0] + r[1] + r[2]), C = r[0] * r[1] + r[0] * r[2] + r[1] * r[2], D = -r[0] * r[1] * r[2];
    const P = U.poly([1, B, C, D]);
    const s = [];
    let first;
    if (D === 0) {
      first = 0;
      s.push(rl('Factor común', '$x^3+bx^2+cx=x(x^2+bx+c)$') + 'No hay término independiente: $P(x)=x\\left(' + U.poly([1, B, C]) + '\\right)$, así que $x=0$ es raíz.');
    } else {
      first = r.filter(v => v !== 0).sort((u, v) => Math.abs(u) - Math.abs(v))[0];
      const divs = []; for (let i = 1; i <= Math.abs(D); i++) if (D % i === 0) divs.push(i);
      s.push(rl('Raíces enteras', 'Si un polinomio con coeficientes enteros y primer coeficiente $1$ tiene raíces enteras, dividen al término independiente.') + 'Candidatos: divisores de $' + D + '$: $\\pm' + divs.join(',\\pm') + '$.');
      const f = first;
      s.push('Probamos $x=' + f + '$: $P(' + f + ')=' + par(f) + '^3' + (B ? sgn(B) + '\\cdot' + par(f) + '^2' : '') + (C ? sgn(C) + '\\cdot' + par(f) : '') + sgn(D) + '=' + (f ** 3) + sgn(B * f * f) + sgn(C * f) + sgn(D) + '=0$ ✓. Así que $' + U.lin(f) + '$ es un factor.');
      const q1 = B + f, q0 = C + f * q1;
      s.push(rl('Ruffini', 'Se baja el primer coeficiente; se multiplica por la raíz y se suma al siguiente; el último número es el resto.') + 'Con $' + f + '$ sobre $1,\\ ' + B + ',\\ ' + C + ',\\ ' + D + '$: baja $1$; $\\;1\\cdot' + par(f) + '=' + f + '$, $' + B + '+' + par(f) + '=' + q1 + '$; $\\;' + q1 + '\\cdot' + par(f) + '=' + (q1 * f) + '$, $' + C + '+' + par(q1 * f) + '=' + q0 + '$; $\\;' + q0 + '\\cdot' + par(f) + '=' + (q0 * f) + '$, $' + D + '+' + par(q0 * f) + '=0$ (resto).');
      s.push('Cociente: $' + U.poly([1, q1, q0]) + '$. Así $P(x)=' + U.lin(f) + '\\left(' + U.poly([1, q1, q0]) + '\\right)$.');
    }
    const q1 = B + first, q0 = C + first * q1;
    const others = r.filter(v => v !== first).sort((u, v) => v - u);
    const disc = q1 * q1 - 4 * q0, sd = Math.round(Math.sqrt(disc));
    s.push(RG.eq2 + '$' + U.poly([1, q1, q0]) + '=0$: $\\;\\Delta=' + par(q1) + '^2-4\\cdot' + par(q0) + '=' + disc + '$, $\\;\\sqrt{\\Delta}=' + sd + '$. $\\;x=\\dfrac{' + (-q1) + '\\pm' + sd + '}{2}$: $x=' + others[0] + '$ y $x=' + others[1] + '$.');
    s.push(RG.fact + '$P(x)=' + r.slice().sort((u, v) => (u === 0 ? -1 : v === 0 ? 1 : v - u)).map(v => U.lin(v)).join('') + '$');
    return { q: 'Halla las raíces de $P(x)=' + P + '$', kind: 'set', a: r, tol: 1e-6, ad: '$' + r.slice().sort((u, v) => u - v).join(';\\ ') + '$', s, ph: 'raíz; raíz; raíz' };
  } };

  const solve2Steps = (a, b, c, roots) => {
    const disc = b * b - 4 * a * c, sd = Math.round(Math.sqrt(disc));
    const st = [RG.eq2 + '$a=' + a + '$, $b=' + b + '$, $c=' + c + '$. $\\;\\Delta=' + par(b) + '^2-4\\cdot' + par(a) + '\\cdot' + par(c) + '=' + (b * b) + sgn(-4 * a * c) + '=' + disc + '$.'];
    if (disc === 0) st.push('$\\Delta=0$: solución doble, $x=\\dfrac{' + (-b) + '}{' + (2 * a) + '}=' + roots[0] + '$.');
    else {
      const x1 = (-b + sd) / (2 * a), x2 = (-b - sd) / (2 * a);
      st.push('$\\sqrt{' + disc + '}=' + sd + '$. $\\;x=\\dfrac{' + (-b) + '\\pm' + sd + '}{' + (2 * a) + '}$: $\\;x_1=\\dfrac{' + (-b + sd) + '}{' + (2 * a) + '}=' + x1 + '$ y $x_2=\\dfrac{' + (-b - sd) + '}{' + (2 * a) + '}=' + x2 + '$.');
    }
    return st;
  };
  G.fact2 = { t: 'Factorizar un polinomio de 2º grado', d: 'Escribe las dos raíces separadas por punto y coma.', make() {
    const a = U.pick([1, 1, 2, -1, 3]); let r1 = U.int(-6, 6), r2 = U.int(-6, 6); while (r2 === r1) r2 = U.int(-6, 6);
    const b = -a * (r1 + r2), c = a * r1 * r2;
    return { q: 'Factoriza $' + U.poly([a, b, c]) + '$. ¿Cuáles son sus raíces?', kind: 'set', a: [r1, r2], tol: 1e-6, ad: '$' + r1 + '$ y $' + r2 + '$', ph: 'raíz; raíz',
      s: solve2Steps(a, b, c, [r1, r2]).concat([RG.fact + '$' + U.poly([a, b, c]) + '=' + (a === 1 ? '' : a === -1 ? '-' : a) + U.lin(r1) + U.lin(r2) + '$.']) };
  } };

  G.grado2 = { t: 'Ecuaciones de 2º grado', d: 'Escribe las soluciones separadas por punto y coma (si es doble, una vez).', make() {
    const a = U.pick([1, 2, -1, 3]); const r1 = U.int(-7, 7), r2 = Math.random() < 0.15 ? r1 : U.int(-7, 7);
    const b = -a * (r1 + r2), c = a * r1 * r2;
    const sols = r1 === r2 ? [r1] : [r1, r2];
    return { q: 'Resuelve $' + U.poly([a, b, c]) + '=0$', kind: 'set', a: sols, tol: 1e-6, ad: '$' + sols.join(';\\ ') + '$', ph: 'x₁; x₂',
      s: solve2Steps(a, b, c, sols).concat(['Comprobación con $x=' + r1 + '$: $' + U.poly([a, b, c]).replace(/x/g, '(' + r1 + ')') + '=0$ ✓.']) };
  } };

  const IV = {
    in: (l, r, cl) => (cl ? '[' : '(') + l + ',\\,' + r + (cl ? ']' : ')'),
    out: (l, r, cl) => '(-\\infty,\\,' + l + (cl ? ']' : ')') + '\\cup' + (cl ? '[' : '(') + r + ',\\,+\\infty)',
  };
  const signTable = (heads, rows) => '<div class="tw"><table class="t sg"><thead><tr><th></th>' + heads.map(x => '<th>$' + x + '$</th>').join('') + '</tr></thead><tbody>' + rows.map(([l, c]) => '<tr><td>' + l + '</td>' + sg(c) + '</tr>').join('') + '</tbody></table></div>';
  G.ineqCuad = { t: 'Inecuaciones de 2º grado', make() {
    let p = U.int(-6, 5), q = U.int(p + 1, 7);
    const rel = U.pick(['<', '\\le', '>', '\\ge']);
    const strict = rel === '<' || rel === '>', inside = rel === '<' || rel === '\\le';
    const cor = '$' + (inside ? IV.in(p, q, !strict) : IV.out(p, q, !strict)) + '$';
    const wr = ['$' + IV.in(p, q, strict) + '$', '$' + IV.out(p, q, strict) + '$', '$' + IV.out(p, q, !strict) + '$', '$' + IV.in(p, q, !strict) + '$'];
    const m = mc(cor, wr);
    const P = U.poly([1, -(p + q), p * q]), mid = (p + q) / 2, vm = mid * mid - (p + q) * mid + p * q;
    return { q: 'Resuelve $' + P + rel + '0$', kind: 'mc', o: m.o, a: m.a,
      s: [rl('Inecuación de 2º grado', 'Se hallan las raíces. Con $a>0$ la parábola mira hacia arriba: es negativa <strong>entre</strong> las raíces y positiva <strong>fuera</strong>.') + 'Raíces de $' + P + '=0$: $\\Delta=' + ((q - p) ** 2) + '$, $\\;x=\\dfrac{' + (p + q) + '\\pm' + (q - p) + '}{2}$: $x=' + p + '$ y $x=' + q + '$.',
        'Se pide ' + (inside ? 'negativa' + (strict ? '' : ' o cero') + ': <strong>entre</strong> las raíces.' : 'positiva' + (strict ? '' : ' o cero') + ': <strong>fuera</strong> de las raíces.'),
        (strict ? 'Desigualdad estricta: las raíces (donde vale 0) no entran.' : 'Con igualdad: las raíces (donde vale 0) entran.'),
        'Comprobación con $x=' + U.num(mid, 2) + '$ (entre las raíces): vale $' + U.num(vm, 3) + '<0$ ✓.',
        'Solución: ' + cor] };
  } };

  G.ineqRac = { t: 'Inecuaciones con fracciones', make() {
    let p = U.int(-6, 6), q = U.int(-6, 6); while (q === p) q = U.int(-6, 6);
    const rel = U.pick(['<', '\\le', '>', '\\ge']);
    const strict = rel === '<' || rel === '>', inside = rel === '<' || rel === '\\le';
    const lo = Math.min(p, q), hi = Math.max(p, q);
    const incl = v => !strict && v === p;
    const make = (ins, inc) => ins ? (inc(lo) ? '[' : '(') + lo + ',\\,' + hi + (inc(hi) ? ']' : ')') : '(-\\infty,\\,' + lo + (inc(lo) ? ']' : ')') + '\\cup' + (inc(hi) ? '[' : '(') + hi + ',\\,+\\infty)';
    const cor = '$' + make(inside, incl) + '$';
    const m = mc(cor, U.shuffle([make(!inside, incl), make(inside, () => true), make(inside, () => false), make(!inside, () => true), make(!inside, () => false), make(inside, v => v === q)].map(x => '$' + x + '$')).filter(x => x !== cor));
    const N = U.poly([1, -p]), Dn = U.poly([1, -q]);
    const sgnRow = v => (v === lo ? ['-', '+', '+'] : ['-', '-', '+']);
    return { q: 'Resuelve $\\dfrac{' + N + '}{' + Dn + '}' + rel + '0$', kind: 'mc', o: m.o, a: m.a,
      s: [rl('Inecuación racional', 'No se multiplica por el denominador (puede ser negativo): se hace la tabla de signos con los ceros de arriba y de abajo.') + 'Puntos críticos: $' + N + '=0\\Rightarrow x=' + p + '$ (numerador) y $' + Dn + '=0\\Rightarrow x=' + q + '$ (denominador).',
        signTable(['(-\\infty,' + lo + ')', '(' + lo + ',' + hi + ')', '(' + hi + ',+\\infty)'], [['$' + N + '$', sgnRow(p)], ['$' + Dn + '$', sgnRow(q)], ['cociente', ['+', '-', '+']]]),
        'Se pide ' + (inside ? 'negativo' : 'positivo') + (strict ? '' : ' o cero') + ': ' + (inside ? 'el intervalo del medio.' : 'los dos de fuera.'),
        'El $' + q + '$ nunca entra (anula el denominador)' + (strict ? '; el $' + p + '$ tampoco (desigualdad estricta).' : '; el $' + p + '$ sí (el cociente vale 0 y hay igualdad).'),
        'Solución: ' + cor] };
  } };

  G.absIneq = { t: 'Inecuaciones con valor absoluto', make() {
    const a = U.int(-5, 5), r = U.int(1, 6);
    const rel = U.pick(['<', '\\le', '>', '\\ge']);
    const strict = rel === '<' || rel === '>', inside = rel === '<' || rel === '\\le';
    const cor = '$' + (inside ? IV.in(a - r, a + r, !strict) : IV.out(a - r, a + r, !strict)) + '$';
    const m = mc(cor, ['$' + (inside ? IV.out(a - r, a + r, !strict) : IV.in(a - r, a + r, !strict)) + '$', '$' + (inside ? IV.in(-a - r, -a + r, !strict) : IV.out(-a - r, -a + r, !strict)) + '$', '$' + (inside ? IV.in(a - r, a + r, strict) : IV.out(a - r, a + r, strict)) + '$', '$' + (inside ? IV.out(a - r, a + r, strict) : IV.in(a - r, a + r, strict)) + '$']);
    const inner = a === 0 ? 'x' : (a > 0 ? 'x-' + a : 'x+' + (-a));
    const opp = { '<': '>', '\\le': '\\ge', '>': '<', '\\ge': '\\le' }[rel];
    const s = inside
      ? [rl('Valor absoluto menor que', '$|A|<k\\iff-k<A<k$ (lo mismo con $\\le$): la distancia a $0$ es pequeña, «entre».') + '$-' + r + rel + ' ' + inner + rel + r + '$.',
        a === 0 ? 'Ya está despejada.' : 'Sumamos $' + a + '$ en los tres lados: $' + (-r) + sgn(a) + rel + ' x' + rel + r + sgn(a) + '$, es decir $' + (a - r) + rel + ' x' + rel + (a + r) + '$.']
      : [rl('Valor absoluto mayor que', '$|A|>k\\iff A>k$ o $A<-k$ (lo mismo con $\\ge$): la distancia es grande, «fuera».') + '$' + inner + rel + r + '$ o $' + inner + opp + ' ' + (-r) + '$.',
        'Despejando: $x' + rel + (a + r) + '$ o $x' + opp + (a - r) + '$.'];
    s.push('Solución: ' + cor);
    return { q: 'Resuelve $|' + inner + '|' + rel + r + '$', kind: 'mc', o: m.o, a: m.a, s };
  } };

  G.logVal = { t: 'Calcular logaritmos', d: 'Puede ser negativo o una fracción (por ejemplo 3/2).', make() {
    if (Math.random() < 0.3) {
      const [b, v, n, dd] = U.pick([[4, 8, 3, 2], [8, 4, 2, 3], [9, 27, 3, 2], [27, 9, 2, 3], [4, 2, 1, 2], [8, 2, 1, 3], [16, 8, 3, 4], [25, 125, 3, 2]]);
      const c = [2, 3, 5].find(x => { const e = Math.round(Math.log(b) / Math.log(x)); return e > 0 && x ** e === b; });
      const i = Math.round(Math.log(b) / Math.log(c)), j = Math.round(Math.log(v) / Math.log(c));
      return { q: 'Calcula $\\log_{' + b + '}' + v + '$', kind: 'num', a: n / dd, tol: 1e-6, ad: '$' + U.fr(n, dd) + '$',
        s: [RG.logdef + 'Buscamos $y$ con $' + b + '^y=' + v + '$.',
          'Escribimos las dos como potencias de $' + c + '$: $' + b + '=' + c + '^{' + i + '}$ y $' + v + '=' + c + '^{' + j + '}$.',
          rl('Potencia de una potencia', '$(c^i)^y=c^{iy}$; y si $c^M=c^N$, entonces $M=N$') + '$\\left(' + c + '^{' + i + '}\\right)^y=' + c + '^{' + j + '}\\Rightarrow' + c + '^{' + i + 'y}=' + c + '^{' + j + '}\\Rightarrow' + i + 'y=' + j + '\\Rightarrow y=' + U.fr(j, i) + '$.'] };
    }
    const b = U.pick([2, 3, 5, 10]); const k = U.int(-3, 5);
    let v;
    if (k >= 0) v = String(Math.pow(b, k));
    else v = b === 10 ? '0{,}' + '0'.repeat(-k - 1) + '1' : '\\frac{1}{' + Math.pow(b, -k) + '}';
    const base = b === 10 ? '' : '_{' + b + '}';
    const s = [RG.logdef + '¿' + b + ' elevado a qué da $' + v + '$?'];
    if (k < 0) s.push(rl('Exponente negativo', '$b^{-n}=\\dfrac{1}{b^n}$') + '$' + v + '=\\dfrac{1}{' + Math.pow(b, -k) + '}=\\dfrac{1}{' + b + '^{' + (-k) + '}}=' + b + '^{' + k + '}$.');
    else if (k === 0) s.push('Cualquier número (no nulo) elevado a $0$ da $1$: $' + b + '^0=1$.');
    else s.push('$' + b + '^{' + k + '}=' + (k === 1 ? b : Array(k).fill(b).join('\\cdot') + '=' + v) + '$.');
    s.push('El resultado es el exponente: $' + k + '$.');
    return { q: 'Calcula $\\log' + base + ' ' + v + '$', kind: 'num', a: k, tol: 1e-9, ad: '$' + k + '$', s };
  } };

  G.logProp = { t: 'Propiedades de los logaritmos', d: 'Usa log 2 ≈ 0,3010 y log 3 ≈ 0,4771 (base 10). Da 4 decimales.', make() {
    const l2 = 0.3010, l3 = 0.4771;
    const [tx, val, st, nm] = U.pick([
      ['6', l2 + l3, '\\log6=\\log(2\\cdot3)=\\log2+\\log3', '0{,}3010+0{,}4771'],
      ['12', 2 * l2 + l3, '\\log12=\\log(2^2\\cdot3)=2\\log2+\\log3', '2\\cdot0{,}3010+0{,}4771=0{,}6020+0{,}4771'],
      ['1{,}5', l3 - l2, '\\log1{,}5=\\log\\frac32=\\log3-\\log2', '0{,}4771-0{,}3010'],
      ['5', 1 - l2, '\\log5=\\log\\frac{10}{2}=\\log10-\\log2=1-\\log2', '1-0{,}3010'],
      ['18', l2 + 2 * l3, '\\log18=\\log(2\\cdot3^2)=\\log2+2\\log3', '0{,}3010+2\\cdot0{,}4771=0{,}3010+0{,}9542'],
      ['0{,}2', l2 - 1, '\\log0{,}2=\\log\\frac{2}{10}=\\log2-\\log10=\\log2-1', '0{,}3010-1'],
      ['8', 3 * l2, '\\log8=\\log2^3=3\\log2', '3\\cdot0{,}3010'],
      ['\\sqrt3', l3 / 2, '\\log\\sqrt3=\\log3^{1/2}=\\tfrac12\\log3', '\\tfrac12\\cdot0{,}4771'],
      ['27', 3 * l3, '\\log27=\\log3^3=3\\log3', '3\\cdot0{,}4771'],
      ['\\frac49', 2 * l2 - 2 * l3, '\\log\\frac49=\\log4-\\log9=\\log2^2-\\log3^2=2\\log2-2\\log3', '0{,}6020-0{,}9542'],
    ]);
    return { q: 'Calcula $\\log ' + tx + '$', kind: 'num', a: val, tol: 0.0012, ad: '$' + U.num(val, 4) + '$',
      s: [rl('Propiedades de los logaritmos', '$\\log(AB)=\\log A+\\log B$; $\\;\\log\\frac AB=\\log A-\\log B$; $\\;\\log A^k=k\\log A$; $\\;\\log10=1$') + 'Escribimos el número con 2, 3 y 10: $' + st + '$.',
        'Sustituimos $\\log2\\approx0{,}3010$ y $\\log3\\approx0{,}4771$: $' + nm + '\\approx' + U.num(val, 4) + '$.'] };
  } };

  G.expEq = { t: 'Ecuaciones exponenciales', d: 'Da el resultado con 3 decimales.', make() {
    const A = U.pick([2, 3, 4, 5]), k = U.pick([0.2, 0.5, 2, 3, -0.5, 0.1]), B = U.pick([10, 20, 50, 1, 100]);
    const x = Math.log(B / A) / k;
    const kt = U.num(k, 3), q = U.fr(B, A), L = Math.log(B / A);
    return { q: 'Resuelve $' + A + 'e^{' + kt + 'x}=' + B + '$', kind: 'num', a: x, tol: Math.max(Math.abs(x) * 2e-3, 2e-3), ad: '$x\\approx' + U.num(x, 4) + '$',
      s: [RG.expEq + 'Aislamos la exponencial dividiendo entre $' + A + '$: $e^{' + kt + 'x}=\\dfrac{' + B + '}{' + A + '}' + (q.indexOf('frac') < 0 || U.gcd(B, A) > 1 ? '=' + q : '') + '$.',
        'Tomamos $\\ln$ en los dos lados ($\\ln e^{M}=M$): $' + kt + 'x=\\ln' + (q.indexOf('frac') < 0 ? ' ' + q : '\\left(' + q + '\\right)') + '\\approx' + U.num(L, 4) + '$.',
        'Dividimos entre $' + kt + '$: $x\\approx\\dfrac{' + U.num(L, 4) + '}{' + kt + '}\\approx' + U.num(x, 4) + '$.'] };
  } };

  G.malthus = { t: 'Modelo de Malthus', d: 'Da el resultado con 3 decimales (o redondeado si son individuos).', make() {
    const N0 = U.pick([50, 100, 200, 500]), t1 = U.int(1, 5), f = U.pick([1.5, 2, 2.5, 3, 4]); const N1 = N0 * f;
    const r = Math.log(f) / t1; const v = U.int(0, 2);
    const base = 'Una población sigue $N(t)=N_0e^{rt}$ con $N(0)=' + N0 + '$ y $N(' + t1 + ')=' + U.num(N1, 5) + '$. ';
    const s = [RL.malthus + '$N_0=N(0)=' + N0 + '$. Con el otro dato: $' + N0 + 'e^{' + (t1 === 1 ? '' : t1) + 'r}=' + U.num(N1, 5) + '\\Rightarrow e^{' + (t1 === 1 ? '' : t1) + 'r}=\\dfrac{' + U.num(N1, 5) + '}{' + N0 + '}=' + U.num(f, 3) + '$.',
      'Tomamos $\\ln$: $' + (t1 === 1 ? '' : t1) + 'r=\\ln ' + U.num(f, 3) + '\\approx' + U.num(Math.log(f), 4) + '\\Rightarrow r\\approx' + (t1 === 1 ? '' : '\\dfrac{' + U.num(Math.log(f), 4) + '}{' + t1 + '}\\approx') + U.num(r, 4) + '$.'];
    if (v === 0) return { q: base + 'Calcula $r$.', kind: 'num', a: r, tol: 0.002, ad: '$r\\approx' + U.num(r, 4) + '$', s };
    if (v === 1) { const T2 = Math.log(2) / r; s.push(rl('Tiempo de duplicación', '$N_0e^{rT}=2N_0\\Rightarrow e^{rT}=2\\Rightarrow T=\\dfrac{\\ln2}{r}$') + '$T\\approx\\dfrac{0{,}6931}{' + U.num(r, 4) + '}\\approx' + U.num(T2, 4) + '$.'); return { q: base + '¿Cuánto tarda en duplicarse?', kind: 'num', a: T2, tol: Math.max(T2 * 3e-3, 0.005), ad: '$\\approx' + U.num(T2, 4) + '$', s }; }
    const t2 = t1 + U.int(1, 3); const N2 = N0 * Math.exp(r * t2);
    s.push('Sustituimos $t=' + t2 + '$: $N(' + t2 + ')=' + N0 + 'e^{' + U.num(r, 4) + '\\cdot' + t2 + '}=' + N0 + 'e^{' + U.num(r * t2, 4) + '}\\approx' + N0 + '\\cdot' + U.num(Math.exp(r * t2), 4) + '\\approx' + U.num(N2, 5) + '$.');
    return { q: base + 'Calcula $N(' + t2 + ')$.', kind: 'num', a: N2, tol: Math.max(N2 * 3e-3, 0.6), ad: '$\\approx' + U.num(N2, 5) + '$', s };
  } };

  G.gradRad = { t: 'Grados y radianes', make() {
    const d = U.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360, -45, -60]);
    const g = U.gcd(Math.abs(d), 180);
    if (Math.random() < 0.5) return { q: 'Pasa $' + d + '^\\circ$ a radianes. Escribe el número que multiplica a $\\pi$ (si es $\\frac{7\\pi}{6}$, escribe 7/6).', kind: 'num', a: d / 180, tol: 1e-6, ad: '$' + piT(d, 180) + '$',
      s: [RG.grad + '$' + d + '\\cdot\\dfrac{\\pi}{180}=\\dfrac{' + d + '}{180}\\pi$.', 'Simplificamos entre $\\text{mcd}(' + Math.abs(d) + ',180)=' + g + '$: $\\dfrac{' + d + '}{180}=' + U.fr(d, 180) + '$. Resultado: $' + piT(d, 180) + '$ rad.'] };
    return { q: 'Pasa $' + piT(d, 180) + '$ rad a grados.', kind: 'num', a: d, tol: 1e-6, ad: '$' + d + '^\\circ$',
      s: [RG.grad + '$' + piT(d, 180) + '\\cdot\\dfrac{180}{\\pi}=' + U.fr(d, 180) + '\\cdot180$ (el $\\pi$ se tacha).', '$' + U.fr(d, 180) + '\\cdot180=' + d + '^\\circ$.'] };
  } };

  G.trigVal = { t: 'Valores trigonométricos', make() {
    const angs = [[0, 1], [1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [7, 6], [5, 4], [4, 3], [3, 2], [5, 3], [7, 4], [11, 6]];
    const [p, q] = U.pick(angs); const x = p * Math.PI / q;
    const fn = U.pick(['sin', 'cos', 'tan']);
    const exact = [[0, '0'], [0.5, '\\frac12'], [Math.SQRT2 / 2, '\\frac{\\sqrt2}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt3}{2}'], [1, '1'], [Math.sqrt(3) / 3, '\\frac{\\sqrt3}{3}'], [Math.sqrt(3), '\\sqrt3']];
    let v; if (fn === 'tan' && Math.abs(Math.cos(x)) < 1e-9) v = null; else v = fn === 'sin' ? Math.sin(x) : fn === 'cos' ? Math.cos(x) : Math.tan(x);
    const tex = val => { if (val === null) return 'no existe'; const e = exact.find(([n]) => Math.abs(Math.abs(val) - n) < 1e-9); return '$' + (val < -1e-12 ? '-' : '') + e[1] + '$'; };
    const cor = tex(v);
    const pool = ['$0$', '$\\frac12$', '$-\\frac12$', '$\\frac{\\sqrt2}{2}$', '$-\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt3}{2}$', '$-\\frac{\\sqrt3}{2}$', '$1$', '$-1$', '$\\sqrt3$', '$-\\sqrt3$', '$\\frac{\\sqrt3}{3}$', 'no existe'];
    const m = mc(cor, U.shuffle(pool.filter(o => o !== cor)).slice(0, 3));
    const angT = (pp, qq) => pp === 0 ? '0' : (qq === 1 ? (pp === 1 ? '' : pp) + '\\pi' : '\\frac{' + (pp === 1 ? '' : pp) + '\\pi}{' + qq + '}');
    const ang = angT(p, q);
    const s = [];
    if ((2 * p) % q === 0) {
      const c = Math.round(Math.cos(x)), sn = Math.round(Math.sin(x));
      s.push(rl('Ángulos sobre los ejes', 'En la circunferencia de radio 1, el ángulo $\\alpha$ da el punto $(\\cos\\alpha,\\sin\\alpha)$, y $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$.') + 'El ángulo $' + ang + '$ cae sobre un eje, en el punto $(' + c + ',' + sn + ')$: $\\cos=' + c + '$, $\\sin=' + sn + '$.');
      if (fn === 'tan') s.push(c === 0 ? '$\\tan=\\frac{' + sn + '}{0}$: no existe.' : '$\\tan=\\frac{' + sn + '}{' + c + '}=0$.');
    } else {
      const quad = x < Math.PI / 2 ? 1 : x < Math.PI ? 2 : x < 3 * Math.PI / 2 ? 3 : 4;
      const refP = quad === 1 ? p : quad === 2 ? q - p : quad === 3 ? p - q : 2 * q - p;
      const ref = angT(refP, q);
      const how = { 1: ang, 2: '\\pi-' + ref, 3: '\\pi+' + ref, 4: '2\\pi-' + ref }[quad];
      const sign = { 1: 'todas positivas', 2: 'solo el seno es positivo', 3: 'solo la tangente es positiva', 4: 'solo el coseno es positivo' }[quad];
      s.push(rl('Reducción al primer cuadrante', 'Se escribe el ángulo como $\\pi-\\alpha$ (II), $\\pi+\\alpha$ (III) o $2\\pi-\\alpha$ (IV); el valor es el de $\\alpha$ con el signo del cuadrante: I todas $+$, II seno $+$, III tangente $+$, IV coseno $+$.') + (quad === 1 ? '$' + ang + '$ está en el cuadrante I.' : '$' + ang + '=' + how + '$: cuadrante ' + ['', 'I', 'II', 'III', 'IV'][quad] + ', ángulo de referencia $' + ref + '$.'));
      const refVal = fn === 'sin' ? Math.sin(refP * Math.PI / q) : fn === 'cos' ? Math.cos(refP * Math.PI / q) : Math.tan(refP * Math.PI / q);
      s.push('Valor conocido: $\\' + fn + '\\,' + ref + '=' + tex(refVal).slice(1, -1) + '$. Signo: en el cuadrante ' + ['', 'I', 'II', 'III', 'IV'][quad] + ' ' + sign + '.');
    }
    s.push('Resultado: ' + cor);
    return { q: 'Calcula $\\' + fn + '\\left(' + ang + '\\right)$', kind: 'mc', o: m.o, a: m.a, s };
  } };

  G.dominio = { t: 'Dominio de una función', make() {
    const p = U.int(1, 5), a = U.nz(-5, 5), q = U.int(p + 1, p + 5), pn = -p;
    const T5 = [
      () => ({ f: '\\frac{1}{x^2-' + p * p + '}', c: '\\R\\setminus\\{-' + p + ',\\,' + p + '\\}', w: ['\\R\\setminus\\{' + p + '\\}', '(-' + p + ',\\,' + p + ')', '\\R\\setminus\\{' + p * p + '\\}'], s: ['Denominador $\\neq0$: $x^2-' + p * p + '=0\\iff x^2=' + p * p + '\\iff x=\\pm\\sqrt{' + p * p + '}=\\pm' + p + '$.', 'Se quitan esos dos puntos.'] }),
      () => ({ f: '\\sqrt{x' + sgn(-a) + '}', c: '[' + a + ',\\,+\\infty)', w: ['(' + a + ',\\,+\\infty)', '(-\\infty,\\,' + a + ']', '[' + (-a) + ',\\,+\\infty)'], s: ['Raíz cuadrada: lo de dentro $\\ge0$: $x' + sgn(-a) + '\\ge0$.', 'Despejando: $x\\ge' + a + '$ (el ' + a + ' entra, porque $\\sqrt0=0$ existe).'] }),
      () => ({ f: '\\ln(' + a + '-x)', c: '(-\\infty,\\,' + a + ')', w: ['(-\\infty,\\,' + a + ']', '(' + a + ',\\,+\\infty)', '\\R'], s: ['Logaritmo: argumento $>0$ (estricto): $' + a + '-x>0$.', 'Despejando: $' + a + '>x$, es decir $x<' + a + '$.'] }),
      () => ({ f: '\\frac{1}{\\sqrt{x' + sgn(a) + '}}', c: '(' + (-a) + ',\\,+\\infty)', w: ['[' + (-a) + ',\\,+\\infty)', '(' + a + ',\\,+\\infty)', '\\R\\setminus\\{' + (-a) + '\\}'], s: ['La raíz pide $x' + sgn(a) + '\\ge0$, y como está en el denominador no puede valer $0$: $x' + sgn(a) + '>0$ (estricto).', 'Despejando: $x>' + (-a) + '$.'] }),
      () => ({ f: '\\sqrt{(x' + sgn(-pn) + ')(x' + sgn(-q) + ')}', c: '(-\\infty,\\,' + pn + ']\\cup[' + q + ',\\,+\\infty)', w: ['[' + pn + ',\\,' + q + ']', '(-\\infty,\\,' + pn + ')\\cup(' + q + ',\\,+\\infty)', '\\R'], s: ['Raíz: el producto debe ser $\\ge0$. Ceros: $x=' + pn + '$ y $x=' + q + '$.', 'Es una parábola hacia arriba: $\\ge0$ fuera de las raíces, con las raíces incluidas.'] }),
      () => ({ f: '\\frac{x}{x^2+' + p + '}', c: '\\R', w: ['\\R\\setminus\\{' + p + '\\}', '\\R\\setminus\\{-' + p + ',\\,' + p + '\\}', '(0,\\,+\\infty)'], s: ['Denominador: $x^2+' + p + '=0\\iff x^2=-' + p + '$, imposible ($x^2\\ge0$).', 'Nunca se anula: no hay restricciones.'] }),
      () => ({ f: '\\ln(x^2-' + p * p + ')', c: '(-\\infty,\\,-' + p + ')\\cup(' + p + ',\\,+\\infty)', w: ['(-' + p + ',\\,' + p + ')', '(-\\infty,\\,-' + p + ']\\cup[' + p + ',\\,+\\infty)', '(' + p + ',\\,+\\infty)'], s: ['Logaritmo: argumento $>0$: $x^2-' + p * p + '>0\\iff x^2>' + p * p + '$.', 'Eso es $|x|>' + p + '$: $x<-' + p + '$ o $x>' + p + '$ (estricto, los extremos no entran).'] }),
    ];
    const t = U.pick(T5)();
    const m = mc('$' + t.c + '$', t.w.map(x => '$' + x + '$'));
    return { q: '¿Cuál es el dominio de $f(x)=' + t.f + '$?', kind: 'mc', o: m.o, a: m.a, s: [RL.dom + t.s[0]].concat(t.s.slice(1), ['Dominio: $' + t.c + '$.']) };
  } };

  G.paridad = { t: '¿Par, impar o ninguna?', make() {
    const L = [['x^4-3x^2', 0, '(-x)^4-3(-x)^2=x^4-3x^2=f(x)'], ['x^3+x', 1, '(-x)^3+(-x)=-x^3-x=-f(x)'], ['x|x|', 1, '(-x)|-x|=-x|x|=-f(x)'], ['|x|+\\cos x', 0, '|-x|+\\cos(-x)=|x|+\\cos x=f(x)'],
      ['x^2\\sin x', 1, '(-x)^2\\sin(-x)=x^2(-\\sin x)=-f(x)'], ['e^{x^2}', 0, 'e^{(-x)^2}=e^{x^2}=f(x)'], ['x^2+x', 2, '(-x)^2+(-x)=x^2-x', 'f(1)=2', 'f(-1)=0'], ['\\sin x+\\cos x', 2, '\\sin(-x)+\\cos(-x)=-\\sin x+\\cos x', 'f(\\tfrac\\pi4)=\\sqrt2', 'f(-\\tfrac\\pi4)=0'],
      ['\\ln(1+x^2)', 0, '\\ln(1+(-x)^2)=\\ln(1+x^2)=f(x)'], ['\\frac{x}{1+x^2}', 1, '\\frac{-x}{1+(-x)^2}=-\\frac{x}{1+x^2}=-f(x)'], ['\\cos(3x)', 0, '\\cos(-3x)=\\cos(3x)=f(x)'], ['e^x', 2, 'e^{-x}', 'f(1)=e', 'f(-1)=\\tfrac1e'],
      ['x\\tan x', 0, '(-x)\\tan(-x)=(-x)(-\\tan x)=x\\tan x=f(x)'], ['(x+1)^2', 2, '(-x+1)^2=(1-x)^2', 'f(1)=4', 'f(-1)=0'], ['\\sin(x^3)', 1, '\\sin((-x)^3)=\\sin(-x^3)=-\\sin(x^3)=-f(x)'], ['x^5-2x^3+x', 1, '-x^5+2x^3-x=-f(x)'],
      ['\\frac{1}{x^2-4}', 0, '\\frac{1}{(-x)^2-4}=\\frac{1}{x^2-4}=f(x)'], ['x\\,e^{-x^2}', 1, '(-x)e^{-(-x)^2}=-x\\,e^{-x^2}=-f(x)'], ['\\sqrt{x^2+1}', 0, '\\sqrt{(-x)^2+1}=\\sqrt{x^2+1}=f(x)'], ['x^3+1', 2, '(-x)^3+1=-x^3+1', 'f(1)=2', 'f(-1)=0']];
    const [f, k, fm, c1, c2] = U.pick(L);
    const s = [RL.sim + '$f(-x)=' + fm + '$.'];
    s.push(k === 0 ? 'Coincide con $f(x)$: <strong>par</strong>.' : k === 1 ? 'Es $-f(x)$: <strong>impar</strong>.' : 'No es $f(x)$ ni $-f(x)$. Contraejemplo: $' + c1 + '$ y $' + c2 + '$, que no son iguales ni opuestos: <strong>ni par ni impar</strong>.');
    return { q: '$f(x)=' + f + '$ es…', kind: 'mc', o: ['Par', 'Impar', 'Ni par ni impar'], a: k, s };
  } };

  const linT = (p, q) => U.poly([p, q]);
  G.inversa = { t: 'Inversa de una función racional', make() {
    let a, b, c, d; do { a = U.nz(-5, 5); b = U.int(-6, 6); c = U.nz(-4, 4); d = U.int(-6, 6); } while (a * d - b * c === 0 || b === 0 || d === 0 || a === -d);
    const fr = (n1, n0, d1, d0) => '$\\dfrac{' + linT(n1, n0) + '}{' + linT(d1, d0) + '}$';
    const cor = fr(-d, b, c, -a);
    const m = mc(cor, [fr(c, d, a, b), fr(d, -b, c, -a), fr(-d, b, c, a), fr(d, b, c, a)]);
    const Y = (k, v) => U.poly([k, 0]).replace('x', v);
    return { q: 'La inversa de $f(x)=\\dfrac{' + linT(a, b) + '}{' + linT(c, d) + '}$ es…', kind: 'mc', o: m.o, a: m.a,
      s: [RL.inv + '$y=\\dfrac{' + linT(a, b) + '}{' + linT(c, d) + '}$. Multiplicamos en cruz: $y(' + linT(c, d) + ')=' + linT(a, b) + '$.',
        'Desarrollamos: $' + Y(c, 'xy') + (d < 0 ? ' - ' : ' + ') + (Math.abs(d) === 1 ? '' : Math.abs(d)) + 'y=' + linT(a, b) + '$.',
        'Términos con $x$ a la izquierda y el resto a la derecha: $' + Y(c, 'xy') + (a > 0 ? '-' : '+') + coefX(Math.abs(a), 'x') + '=' + linT(-d, b).replace(/x/g, 'y') + '$.',
        rl('Factor común', '$ab+ac=a(b+c)$') + 'Sacamos $x$: $x(' + linT(c, -a).replace(/x/g, 'y') + ')=' + linT(-d, b).replace(/x/g, 'y') + '\\Rightarrow x=\\dfrac{' + linT(-d, b).replace(/x/g, 'y') + '}{' + linT(c, -a).replace(/x/g, 'y') + '}$.',
        'Intercambiamos $x$ e $y$: $f^{-1}(x)=' + cor.slice(1) + '.'] };
  } };

  G.compos = { t: 'Composición de funciones', d: 'Calcula el número.', make() {
    for (let tries = 0; tries < 50; tries++) {
      const p = U.int(-4, 4), a = U.nz(-3, 3), b = U.int(-4, 4), k = U.int(-3, 3);
      const F = U.pick([
        { t: 'x^2' + (p ? sgn(p) : ''), f: x => x * x + p, sub: v => par(v) + '^2' + (p ? sgn(p) : '') + '=' + (v * v) + (p ? sgn(p) : '') + '=' + (v * v + p) },
        { t: U.poly([2, -p]), f: x => 2 * x - p, sub: v => '2\\cdot' + par(v) + (p ? sgn(-p) : '') + '=' + (2 * v) + (p ? sgn(-p) : '') + '=' + (2 * v - p) },
        { t: '\\frac{1}{' + U.poly([1, p]) + '}', f: x => 1 / (x + p), sub: v => '\\frac{1}{' + v + (p ? sgn(p) : '') + '}=' + U.fr(1, v + p) }]);
      const Gf = U.pick([
        { t: U.poly([a, b]), f: x => a * x + b, sub: v => (a === 1 ? '' : a === -1 ? '-' : a + '\\cdot') + par(v) + (b ? sgn(b) : '') + '=' + (a * v + b) },
        { t: 'x^2' + (b ? sgn(-b) : ''), f: x => x * x - b, sub: v => par(v) + '^2' + (b ? sgn(-b) : '') + '=' + (v * v - b) }]);
      const gk = Gf.f(k), r = F.f(gk);
      if (!isFinite(r)) continue;
      const fg = Math.random() < 0.5;
      const ansT = v => (Number.isInteger(v) ? String(v) : U.fr(1, Math.round(1 / v)));
      if (fg) return { q: 'Si $f(x)=' + F.t + '$ y $g(x)=' + Gf.t + '$, calcula $(f\\circ g)(' + k + ')$.', kind: 'num', a: r, tol: 1e-6, ad: '$' + ansT(r) + '$',
        s: [RL.comp + 'Primero $g$: $g(' + k + ')=' + Gf.sub(k) + '$.', 'Después $f$ sobre ese resultado: $f(' + gk + ')=' + F.sub(gk) + '$.'] };
      const fk = F.f(k); if (!isFinite(fk) || !Number.isInteger(fk)) continue;
      const r2 = Gf.f(fk); if (!isFinite(r2)) continue;
      return { q: 'Si $f(x)=' + F.t + '$ y $g(x)=' + Gf.t + '$, calcula $(g\\circ f)(' + k + ')$.', kind: 'num', a: r2, tol: 1e-6, ad: '$' + ansT(r2) + '$',
        s: [RL.comp + 'Aquí primero $f$: $f(' + k + ')=' + F.sub(k) + '$.', 'Después $g$: $g(' + fk + ')=' + Gf.sub(fk) + '$.'] };
    }
    return G.paridad.make();
  } };

  G.periodo = { t: 'Período', d: 'Escribe el número que multiplica a π (si es 2π/3, escribe 2/3).', make() {
    const fn = U.pick(['\\sin', '\\cos', '\\tan']); const [n, d] = U.pick([[2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [2, 3], [3, 2]]);
    const arg = d === 1 ? n + 'x' : '\\frac{' + (n === 1 ? '' : n) + 'x}{' + d + '}';
    const base = fn === '\\tan' ? 1 : 2; const P = base * d / n;
    return { q: 'Período de $' + fn + '\\left(' + arg + '\\right)$', kind: 'num', a: P, tol: 1e-6, ad: '$' + piT(base * d, n) + '$',
      s: [RG.period + 'Aquí $k=' + U.fr(n, d) + '$.',
        '$T=\\dfrac{' + (base === 2 ? '2\\pi' : '\\pi') + '}{' + U.fr(n, d) + '}' + (d === 1 ? '' : '=' + (base === 2 ? '2\\pi' : '\\pi') + '\\cdot' + U.fr(d, n)) + '=' + piT(base * d, n) + '$.'] };
  } };

  G.limInf = { t: 'Límites en el infinito (cociente de polinomios)', d: 'Escribe un número, «inf» o «-inf».', make() {
    const n = U.int(1, 3), m = U.int(1, 3), a = U.nz(-6, 6), b = U.nz(-6, 6);
    const P = [a].concat(Array.from({ length: n }, () => U.int(-5, 5))), Q = [b].concat(Array.from({ length: m }, () => U.int(-5, 5)));
    const dir = Math.random() < 0.6 ? 1 : -1;
    const lead = (c, e) => U.poly([c].concat(Array(e).fill(0)));
    let ans, ad; const s = [RL.linf + 'Grados: arriba ' + n + ', abajo ' + m + '. Manda el término de mayor grado: $\\dfrac{' + lead(a, n) + '}{' + lead(b, m) + '}$.'];
    if (n < m) { ans = 0; ad = '$0$'; const xp = m - n === 1 ? 'x' : 'x^{' + (m - n) + '}'; s.push('Simplificando: $' + U.fr(a, b) + '\\cdot\\dfrac{1}{' + xp + '}$, y $\\dfrac{1}{' + xp + '}\\to0$.'); }
    else if (n === m) { ans = a / b; ad = '$' + U.fr(a, b) + '$'; s.push('Las $x^{' + n + '}$ se tachan: queda $\\dfrac{' + a + '}{' + b + '}=' + U.fr(a, b) + '$.'); }
    else {
      const sg2 = Math.sign(a / b) * Math.pow(dir, n - m); ans = sg2 > 0 ? Infinity : -Infinity; ad = sg2 > 0 ? '$+\\infty$' : '$-\\infty$';
      s.push('Simplificando: $' + U.fr(a, b) + '\\,' + (n - m === 1 ? 'x' : 'x^{' + (n - m) + '}') + '$.');
      s.push('Con $x\\to' + (dir > 0 ? '+' : '-') + '\\infty$: $' + (n - m === 1 ? 'x' : 'x^{' + (n - m) + '}') + '\\to' + (dir > 0 || (n - m) % 2 === 0 ? '+' : '-') + '\\infty$, y multiplicado por $' + U.fr(a, b) + '$ da ' + ad + '.');
    }
    return { q: 'Calcula $\\displaystyle\\lim_{x\\to' + (dir > 0 ? '+' : '-') + '\\infty}\\frac{' + U.poly(P) + '}{' + U.poly(Q) + '}$', kind: 'num', a: ans, tol: 1e-6, ad, s };
  } };

  G.lim00 = { t: 'Límites 0/0 con polinomios', d: 'Resultado como fracción o entero.', make() {
    let a, b, c; do { a = U.int(-4, 4); b = U.int(-5, 5); c = U.int(-5, 5); } while (c === a || b === c);
    const num = U.poly([1, -(a + b), a * b]), den = U.poly([1, -(a + c), a * c]);
    return { q: 'Calcula $\\displaystyle\\lim_{x\\to' + a + '}\\frac{' + num + '}{' + den + '}$', kind: 'num', a: (a - b) / (a - c), tol: 1e-6, ad: '$' + U.fr(a - b, a - c) + '$',
      s: [RL.l00 + 'Sustituyendo $x=' + a + '$: arriba $' + (a * a) + sgn(-(a + b) * a) + sgn(a * b) + '=0$ y abajo $' + (a * a) + sgn(-(a + c) * a) + sgn(a * c) + '=0$. Sale $\\frac00$.',
        'Arriba: dos números que sumen $' + (a + b) + '$ y multipliquen $' + (a * b) + '$: $' + a + '$ y $' + b + '$, así que $' + num + '=' + U.lin(a) + U.lin(b) + '$. Abajo: suman $' + (a + c) + '$ y multiplican $' + (a * c) + '$: $' + a + '$ y $' + c + '$, así que $' + den + '=' + U.lin(a) + U.lin(c) + '$.',
        'Se tacha $' + U.lin(a) + '$: $\\dfrac{' + U.lin(b).replace(/^\(|\)$/g, '') + '}{' + U.lin(c).replace(/^\(|\)$/g, '') + '}$.',
        'Sustituimos $x=' + a + '$: $\\dfrac{' + a + sgn(-b) + '}{' + a + sgn(-c) + '}=\\dfrac{' + (a - b) + '}{' + (a - c) + '}' + (U.gcd(Math.abs(a - b), Math.abs(a - c)) > 1 || a - c < 0 || Math.abs(a - c) === 1 || a === b ? '=' + U.fr(a - b, a - c) : '') + '$.'] };
  } };

  G.limConj = { t: 'Límites con raíces (conjugado)', d: 'Resultado como fracción o entero.', make() {
    const v = U.int(0, 2);
    if (v === 0) {
      const k = U.int(1, 5), K = k * k;
      return { q: 'Calcula $\\displaystyle\\lim_{x\\to0}\\frac{\\sqrt{x+' + K + '}-' + k + '}{x}$', kind: 'num', a: 1 / (2 * k), tol: 1e-6, ad: '$\\frac{1}{' + 2 * k + '}$',
        s: [RL.conj + 'Sustituyendo: $\\frac{\\sqrt{' + K + '}-' + k + '}{0}=\\frac00$. Multiplicamos arriba y abajo por $\\sqrt{x+' + K + '}+' + k + '$.',
          'Arriba: $\\left(\\sqrt{x+' + K + '}\\right)^2-' + k + '^2=x+' + K + '-' + K + '=x$. Queda $\\dfrac{x}{x\\left(\\sqrt{x+' + K + '}+' + k + '\\right)}$.',
          'Se tacha la $x$: $\\dfrac{1}{\\sqrt{x+' + K + '}+' + k + '}$. Sustituyendo $x=0$: $\\dfrac{1}{' + k + '+' + k + '}=\\dfrac{1}{' + 2 * k + '}$.'] };
    }
    if (v === 1) {
      const b = U.nz(-8, 8);
      return { q: 'Calcula $\\displaystyle\\lim_{x\\to+\\infty}\\left(\\sqrt{x^2' + sgn(b) + 'x}-x\\right)$', kind: 'num', a: b / 2, tol: 1e-6, ad: '$' + U.fr(b, 2) + '$',
        s: [RL.conj + '$\\infty-\\infty$ con raíz: multiplicamos y dividimos por $\\sqrt{x^2' + sgn(b) + 'x}+x$.',
          'Arriba: $(x^2' + sgn(b) + 'x)-x^2=' + coefX(b, 'x') + '$. Queda $\\dfrac{' + coefX(b, 'x') + '}{\\sqrt{x^2' + sgn(b) + 'x}+x}$, que es $\\frac\\infty\\infty$.',
          'Dividimos entre $x$ (con $x>0$, $\\frac{\\sqrt{x^2' + sgn(b) + 'x}}{x}=\\sqrt{1' + sgn(b) + '/x}$): $\\dfrac{' + b + '}{\\sqrt{1' + (b > 0 ? '+' : '-') + '\\frac{' + Math.abs(b) + '}{x}}+1}\\to\\dfrac{' + b + '}{1+1}=' + U.fr(b, 2) + '$.'] };
    }
    const a = U.pick([1, 4, 9, 16, 25]), r = Math.sqrt(a);
    return { q: 'Calcula $\\displaystyle\\lim_{x\\to' + a + '}\\frac{\\sqrt x-' + r + '}{x-' + a + '}$', kind: 'num', a: 1 / (2 * r), tol: 1e-6, ad: '$\\frac{1}{' + 2 * r + '}$',
      s: ['Sustituyendo: $\\frac{' + r + '-' + r + '}{' + a + '-' + a + '}=\\frac00$.',
        rl('Diferencia de cuadrados con raíces', '$x-k^2=(\\sqrt x)^2-k^2=(\\sqrt x-k)(\\sqrt x+k)$') + '$x-' + a + '=(\\sqrt x-' + r + ')(\\sqrt x+' + r + ')$.',
        'Se tacha $(\\sqrt x-' + r + ')$: $\\dfrac{1}{\\sqrt x+' + r + '}$. Sustituyendo: $\\dfrac{1}{' + r + '+' + r + '}=\\dfrac{1}{' + 2 * r + '}$.'] };
  } };

  G.limE = { t: 'Límites con el número e', d: 'Escribe solo el exponente de e (si es e⁶, escribe 6).', make() {
    if (Math.random() < 0.5) {
      const a = U.nz(-4, 4), b = U.nz(-3, 3);
      return { q: 'Calcula $\\displaystyle\\lim_{x\\to\\infty}\\left(1' + (a > 0 ? '+' : '-') + '\\frac{' + Math.abs(a) + '}{x}\\right)^{' + coefX(b, 'x') + '}=e^{\\,?}$', kind: 'num', a: a * b, tol: 1e-6, ad: '$e^{' + a * b + '}$',
        s: [RL.e1 + 'La base $\\to1+0=1$ y el exponente $\\to\\infty$: $1^\\infty$. Aquí $f-1=\\frac{' + a + '}{x}$ y $g=' + coefX(b, 'x') + '$.',
          '$g\\,(f-1)=' + coefX(b, 'x') + '\\cdot\\dfrac{' + a + '}{x}=\\dfrac{' + (a * b) + 'x}{x}=' + a * b + '$ (la $x$ se tacha).',
          'El límite es $e^{' + a * b + '}$.'] };
    }
    let p = U.int(-4, 4), q = U.int(-4, 4); while (p === q) q = U.int(-4, 4);
    const N = U.poly([1, p]), Dn = U.poly([1, q]);
    return { q: 'Calcula $\\displaystyle\\lim_{x\\to\\infty}\\left(\\frac{' + N + '}{' + Dn + '}\\right)^{x}=e^{\\,?}$', kind: 'num', a: p - q, tol: 1e-6, ad: '$e^{' + (p - q) + '}$',
      s: [RL.e1 + 'La base $\\to1$ (mismo grado, coeficientes $\\frac11$) y el exponente $\\to\\infty$: $1^\\infty$.',
        'Restamos con denominador común: $f-1=\\dfrac{' + N + '}{' + Dn + '}-\\dfrac{' + Dn + '}{' + Dn + '}=\\dfrac{(' + N + ')-(' + Dn + ')}{' + Dn + '}=\\dfrac{' + (p - q) + '}{' + Dn + '}$.',
        '$x\\,(f-1)=\\dfrac{' + (p - q) + 'x}{' + Dn + '}\\to' + (p - q) + '$ (mismo grado: $\\frac{' + (p - q) + '}{1}$).',
        'Límite: $e^{' + (p - q) + '}$.'] };
  } };

  G.contParam = { t: 'Continuidad con un parámetro', d: 'Escribe el valor de a.', make() {
    const k = U.pick([1, 2, -1, -2, 3]), a = U.int(-5, 5), c = U.int(-5, 5); const b = k * k + c - a * k;
    const R0 = k * k + c;
    return { q: '¿Qué valor de $a$ hace continua $f(x)=\\begin{cases}ax' + (b ? sgn(b) : '') + ' & x<' + k + '\\\\ x^2' + (c ? sgn(c) : '') + ' & x\\ge' + k + '\\end{cases}$?', kind: 'num', a, tol: 1e-6, ad: '$a=' + a + '$',
      s: [RL.cont + 'Los dos trozos son polinomios (continuos); solo falta $x=' + k + '$.',
        'Por la izquierda: $\\lim_{x\\to' + k + '^-}(ax' + (b ? sgn(b) : '') + ')=a\\cdot' + par(k) + (b ? sgn(b) : '') + '=' + coefX(k, 'a') + (b ? sgn(b) : '') + '$.',
        'Por la derecha y valor: $f(' + k + ')=' + par(k) + '^2' + (c ? sgn(c) : '') + '=' + R0 + '$.',
        'Igualando: $' + coefX(k, 'a') + (b ? sgn(b) : '') + '=' + R0 + '\\Rightarrow ' + coefX(k, 'a') + '=' + R0 + (b ? sgn(-b) : '') + '=' + (R0 - b) + (k === 1 ? '' : '\\Rightarrow a=\\dfrac{' + (R0 - b) + '}{' + k + '}=' + a) + '$.'] };
  } };

  G.asintVH = { t: 'Asíntotas de una hipérbola', d: 'Escribe la x de la vertical y la y de la horizontal separadas por punto y coma, por ejemplo 2; 3.', make() {
    let a, b, c, d; do { a = U.nz(-6, 6); b = U.int(-6, 6); c = U.nz(-3, 3); d = U.int(-6, 6); } while (a * d - b * c === 0);
    return { q: 'Asíntotas de $f(x)=\\dfrac{' + linT(a, b) + '}{' + linT(c, d) + '}$', kind: 'seq', a: [-d / c, a / c], tol: 1e-6, ad: '$x=' + U.fr(-d, c) + '$ e $y=' + U.fr(a, c) + '$', ph: 'x vertical; y horizontal',
      s: [RL.av + 'Denominador: $' + linT(c, d) + '=0\\Rightarrow x=' + U.fr(-d, c) + '$. El numerador ahí vale $' + U.fr(b * c - a * d, c) + '\\neq0$, así que $\\frac{k}{0}=\\pm\\infty$: vertical $x=' + U.fr(-d, c) + '$.',
        RL.ah + 'Mismo grado (1 y 1): cociente de los coeficientes de $x$, $y=\\dfrac{' + a + '}{' + c + '}=' + U.fr(a, c) + '$.'] };
  } };

  G.asintOb = { t: 'Asíntota oblicua', d: 'Escribe m y n separados por punto y coma, por ejemplo 2; -1.', make() {
    const a = U.nz(-3, 3), b = U.int(-5, 5), e = U.nz(-6, 6), d = U.int(-4, 4);
    const n = b + a * d, rem = e + n * d;
    return { q: 'Asíntota oblicua $y=mx+n$ de $f(x)=\\dfrac{' + U.poly([a, b, e]) + '}{' + U.poly([1, -d]) + '}$', kind: 'seq', a: [a, n], tol: 1e-6, ad: '$y=' + U.poly([a, n]) + '$', ph: 'm; n',
      s: [RL.ao + 'Grado 2 entre grado 1: hay oblicua. $\\;m=\\lim\\dfrac{f(x)}{x}=\\lim\\dfrac{' + U.poly([a, b, e]) + '}{' + U.poly([1, -d, 0]) + '}=' + a + '$ (mismo grado: cociente de coeficientes principales).',
        'Para $n=\\lim\\big(f(x)-' + paren(U.poly([a, 0])) + '\\big)$ pasamos $' + U.poly([a, 0]) + '$ al denominador común: $' + U.poly([a, 0]) + '=\\dfrac{' + U.poly([a, 0]) + '\\cdot ' + U.lin(d) + '}{' + U.poly([1, -d]) + '}=\\dfrac{' + U.poly([a, -a * d, 0]) + '}{' + U.poly([1, -d]) + '}$.',
        '$f(x)-' + paren(U.poly([a, 0])) + '=\\dfrac{(' + U.poly([a, b, e]) + ')-(' + U.poly([a, -a * d, 0]) + ')}{' + U.poly([1, -d]) + '}=\\dfrac{' + U.poly([n, e]) + '}{' + U.poly([1, -d]) + '}\\to' + n + '$' + (n === 0 ? ' (arriba queda solo un número: $\\frac{k}{x}\\to0$).' : ' (mismo grado: $\\frac{' + n + '}{1}$).'),
        'Asíntota: $y=' + U.poly([a, n]) + '$. (Con Ruffini sale igual: $f(x)=' + U.poly([a, n]) + (rem ? '+\\frac{' + rem + '}{' + U.poly([1, -d]) + '}' : '') + '$.)'] };
  } };

  /* ---------- Tema 3 · Derivadas ---------- */
  G.derPunto = { t: 'Derivada de un polinomio en un punto', d: 'Escribe el valor de la derivada.', make() {
    const a = U.nz(-3, 3), b = U.int(-5, 5), c = U.int(-6, 6), d = U.int(-9, 9), x0 = U.int(-3, 3);
    const v = 3 * a * x0 * x0 + 2 * b * x0 + c;
    return { q: "Si $f(x)=" + U.poly([a, b, c, d]) + "$, calcula $f'(" + x0 + ")$", kind: 'num', a: v, tol: 1e-9, ad: '$' + v + '$',
      s: [RL.pot + "Término a término: $(" + coefX(a, 'x^3') + ")'=" + (3 * a) + "x^2$" + (b ? ", $\\;(" + coefX(b, 'x^2') + ")'=" + (2 * b) + "x$" : '') + (c ? ", $\\;(" + coefX(c, 'x') + ")'=" + c + "$" : '') + (d ? ", $\\;(" + d + ")'=0$" : '') + '.',
        "$f'(x)=" + U.poly([3 * a, 2 * b, c]) + '$.',
        "Sustituimos $x=" + x0 + "$: $f'(" + x0 + ')=' + (3 * a) + '\\cdot' + par(x0) + '^2' + sgn(2 * b) + '\\cdot' + par(x0) + sgn(c) + '=' + (3 * a * x0 * x0) + sgn(2 * b * x0) + sgn(c) + '=' + v + '$.'] };
  } };

  G.derRegla = { t: 'Regla de la cadena', d: 'Elige la derivada correcta.', make() {
    const k = U.pick([2, 3, 4, 5]), n = U.pick([3, 4, 5]);
    const T3 = [
      () => ({ f: '\\sin(' + k + 'x)', ok: k + '\\cos(' + k + 'x)', bad: ['\\cos(' + k + 'x)', '-' + k + '\\cos(' + k + 'x)', k + '\\sin(' + k + 'x)'], r: rl('Seno con la cadena', "$(\\sin u)'=\\cos u\\cdot u'$"), s: 'Fuera $\\sin u$ → $\\cos u$ (con $u=' + k + 'x$ sin tocar); dentro $u=' + k + "x$ → $u'=" + k + '$.' }),
      () => ({ f: '\\cos(' + k + 'x)', ok: '-' + k + '\\sin(' + k + 'x)', bad: [k + '\\sin(' + k + 'x)', '-\\sin(' + k + 'x)', '\\sin(' + k + 'x)'], r: rl('Coseno con la cadena', "$(\\cos u)'=-\\sin u\\cdot u'$"), s: 'Fuera $\\cos u$ → $-\\sin u$; dentro $u=' + k + "x$ → $u'=" + k + '$.' }),
      () => ({ f: 'e^{' + k + 'x^2}', ok: (2 * k) + 'x\\,e^{' + k + 'x^2}', bad: ['e^{' + k + 'x^2}', k + 'x^2e^{' + k + 'x^2-1}', (2 * k) + 'x\\,e^{' + (2 * k) + 'x}'], r: rl('Exponencial con la cadena', "$(e^u)'=e^u\\cdot u'$"), s: 'Fuera $e^u$ se queda igual; dentro $u=' + k + "x^2$ → $u'=" + (2 * k) + 'x$.' }),
      () => ({ f: '\\ln(x^2+' + k + ')', ok: '\\dfrac{2x}{x^2+' + k + '}', bad: ['\\dfrac{1}{x^2+' + k + '}', '\\dfrac{2}{x^2+' + k + '}', '\\dfrac{2x}{\\ln(x^2+' + k + ')}'], r: rl('Logaritmo con la cadena', "$(\\ln u)'=\\dfrac{u'}{u}$"), s: '$u=x^2+' + k + "$, $u'=2x$: $\\;\\frac{u'}{u}=\\frac{2x}{x^2+" + k + '}$.' }),
      () => ({ f: '(x^2+1)^{' + n + '}', ok: (2 * n) + 'x(x^2+1)^{' + (n - 1) + '}', bad: [n + '(x^2+1)^{' + (n - 1) + '}', n + 'x(x^2+1)^{' + (n - 1) + '}', '2x(x^2+1)^{' + n + '}'], r: rl('Potencia con la cadena', "$(u^n)'=n\\,u^{n-1}\\cdot u'$"), s: '$n=' + n + '$, $u=x^2+1$, $u\'=2x$: $\\;' + n + '(x^2+1)^{' + (n - 1) + '}\\cdot2x$, y $' + n + '\\cdot2=' + (2 * n) + '$.' }),
      () => ({ f: '\\sqrt{x^2+' + k + '}', ok: '\\dfrac{x}{\\sqrt{x^2+' + k + '}}', bad: ['\\dfrac{1}{2\\sqrt{x^2+' + k + '}}', '\\dfrac{2x}{\\sqrt{x^2+' + k + '}}', '\\dfrac{x}{2\\sqrt{x^2+' + k + '}}'], r: rl('Raíz con la cadena', "$(\\sqrt u)'=\\dfrac{u'}{2\\sqrt u}$"), s: "$u'=2x$: $\\;\\frac{2x}{2\\sqrt{x^2+" + k + '}}$, y el $2$ se tacha.' }),
      () => ({ f: k + '^{3x}', ok: '3\\cdot' + k + '^{3x}\\ln ' + k, bad: ['3x\\cdot' + k + '^{3x-1}', k + '^{3x}\\ln ' + k, '\\dfrac{' + k + '^{3x}}{\\ln ' + k + '}'], r: rl('Exponencial de base a con la cadena', "$(a^u)'=a^u\\ln a\\cdot u'$"), s: 'Base $a=' + k + '$, $u=3x$, $u\'=3$.' }),
    ];
    const c = U.pick(T3)(); const m = mc('$' + c.ok + '$', c.bad.map(x => '$' + x + '$'));
    return { q: 'Derivada de $f(x)=' + c.f + '$', kind: 'mc', o: m.o, a: m.a, s: [c.r + c.s, "$f'(x)=" + c.ok + '$'] };
  } };

  G.tangente = { t: 'Recta tangente', d: 'Escribe m y n de y = mx + n separados por punto y coma, por ejemplo 2; -1.', make() {
    const a = U.nz(-2, 2), b = U.int(-4, 4), c = U.int(-5, 5), x0 = U.int(-2, 2);
    const y0 = a * x0 * x0 + b * x0 + c, m = 2 * a * x0 + b, n = y0 - m * x0;
    return { q: 'Recta tangente a $f(x)=' + U.poly([a, b, c]) + '$ en $x_0=' + x0 + '$', kind: 'seq', a: [m, n], tol: 1e-9, ad: '$y=' + U.poly([m, n]) + '$', ph: 'm; n',
      s: [RL.tang + 'Punto: $f(' + x0 + ')=' + a + '\\cdot' + par(x0) + '^2' + sgn(b) + '\\cdot' + par(x0) + sgn(c) + '=' + (a * x0 * x0) + sgn(b * x0) + sgn(c) + '=' + y0 + '$.',
        RL.pot + "$f'(x)=" + U.poly([2 * a, b]) + "$, así que la pendiente es $f'(" + x0 + ')=' + (2 * a) + '\\cdot' + par(x0) + sgn(b) + '=' + m + '$.',
        '$y=' + y0 + (m ? sgn(m) + U.lin(x0) : '') + '$.',
        m && x0 ? 'Quitamos el paréntesis: $' + coefX(m, U.lin(x0)) + '=' + U.poly([m, -m * x0]) + '$, así que $y=' + U.poly([m, -m * x0]) + (y0 ? sgn(y0) + '=' + U.poly([m, n]) : '') + '$.' : 'Es decir, $y=' + U.poly([m, n]) + '$.'] };
  } };

  G.extremos = { t: 'Máximo y mínimo de una cúbica', d: 'Escribe la x del máximo y la x del mínimo separadas por punto y coma, por ejemplo -1; 3.', make() {
    const p = U.int(-4, 2), q = p + 2 * U.int(1, 3), s0 = U.pick([1, -1]), d = U.int(-6, 6);
    // f'(x) = 3·s0·(x − p)(x − q)  →  f(x) = s0·(x³ − 3(p+q)/2·x² + 3pq·x) + d
    const f = U.poly([s0, -s0 * 3 * (p + q) / 2, s0 * 3 * p * q, d]);
    const mx = s0 > 0 ? p : q, mn = s0 > 0 ? q : p;
    const fp = U.poly([3 * s0, -3 * s0 * (p + q), 3 * s0 * p * q]);
    return { q: 'Halla el máximo y el mínimo relativos de $f(x)=' + f + '$', kind: 'seq', a: [mx, mn], tol: 1e-9, ad: 'máximo en $x=' + mx + '$, mínimo en $x=' + mn + '$', ph: 'x máx; x mín',
      s: [RL.pot + "$f'(x)=" + fp + '$.',
        'Factor común $' + (3 * s0) + '$: $' + (3 * s0) + '\\left(' + U.poly([1, -(p + q), p * q]) + '\\right)$. Las raíces suman $' + (p + q) + '$ y multiplican $' + (p * q) + '$: $x=' + p + '$ y $x=' + q + "$. Así $f'(x)=" + (s0 > 0 ? '3' : '-3') + U.lin(p) + U.lin(q) + '$.',
        RL.mono + signTable(['(-\\infty,' + p + ')', '(' + p + ',' + q + ')', '(' + q + ',+\\infty)'], [["$f'$", s0 > 0 ? ['+', '-', '+'] : ['-', '+', '-']]]),
        "Máximo donde $f'$ pasa de $+$ a $-$: $x=" + mx + '$. Mínimo donde pasa de $-$ a $+$: $x=' + mn + '$.'] };
  } };

  /* ===================================================================== */
  Cuaderno.register({
    id: 'mates', title: 'Matemáticas',
    groups: { bases: 'Bases desde cero', temario: 'Temario' },
    topics: T, gens: G,
  });
})();
