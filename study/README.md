# Study

Web de estudio en <https://jacobperezwibe.site/study/>. Es una sola página sin dependencias de compilación:
se edita el contenido, se hace push y GitHub Pages la publica.

```
study/
├─ index.html              estilos, colores por asignatura y arranque
├─ md.js                   mini-markdown para chuletas, apuntes y soluciones
├─ app.js                  motor: rutas, chuletas, tarjetas, tests, ejercicios, mapas, widgets, soluciones protegidas
├─ subjects/<id>.js        contenido de cada asignatura (llama a Cuaderno.register)
├─ subjects/<id>.vault.js  soluciones cifradas (opcional)
├─ tools/vault.js          cifra y descifra las soluciones
├─ subjects/radio-tools.js herramientas interactivas de RAT y ARM (OFDM, Viterbi, MIMO…), se cargan al usarlas
├─ tools/radio/check.js    comprueba fórmulas, tablas y tests de rat.js y arm.js
├─ rat-arm/                redirige a #rat (era el cuaderno RAT & ARM, ahora dos asignaturas)
└─ vendor/                 KaTeX (fórmulas)
```

`/ambientales/` redirige aquí (era la dirección antigua). El progreso se guarda en `localStorage`
con la clave `cuaderno-v1`, así que se conserva tras el cambio de nombre.

## Añadir una asignatura o un tema

1. Nueva entrada en `SUBJECTS` (al principio de `app.js`): `id`, `title`, `file`, `outline`, `blurb`.
2. Color de la asignatura en `index.html` (busca `rmds` y copia sus reglas: color claro y color oscuro).
3. `subjects/<id>.js` con `Cuaderno.register({ id, title, groups, topics })`. El esquema de un tema está
   comentado al principio de `subjects/mates.js`.

Una entrada de `SUBJECTS` con `href` en lugar de `file` es un cuaderno aparte: la tarjeta enlaza a esa
carpeta. Ahora mismo no hay ninguno.

**Cada tema lleva siempre su chuleta** (campo `sheet`): lo imprescindible del tema en una hoja,
con todo lo que hay que saberse. Aparece en la pestaña *Chuleta* de cada tema y todas juntas en
*Todas las chuletas* de cada asignatura, listas para imprimir.

Una asignatura puede traer sus propios widgets: `Cuaderno.widget('tipo', (el, cfg, subj) => { … })`
antes de `Cuaderno.register`, y en la teoría `<div data-w="tipo" data-id="clave">` con la
configuración en `t.widgets.clave`. Así lo hace `subjects/geo.js` (atlas, clave de identificación,
test de fotos y diagrama QAP).

### Fotos de Geología

Las fotos de minerales y rocas no están en el repositorio: el navegador las pide a Wikipedia y
Wikimedia Commons al abrir la ficha (solo imágenes de Commons, con autor y licencia debajo) y las
guarda 10 días en `localStorage` (`geo-fotos-v1`). Cada mineral o roca de `MIN`/`ROCK` en
`subjects/geo.js` tiene:

- `w`: título del artículo de Wikipedia (en inglés; `es:Título` para la española).
- `q`: búsqueda en Commons si el artículo da menos de 3 fotos (`q: false` la desactiva).
- `kw`: palabras que debe contener el nombre del archivo para aceptarlo (filtra mapas, dibujos…).

Si una foto sale mal, basta con cambiar esos campos: la caché va por `w|q|kw`, así que se vuelven
a pedir solas. Sin conexión, la clave y los tests siguen funcionando con las descripciones.

### DVRS (semanas 2–4 y Toolkit)

La semana 1 de `subjects/dvrs.js` se edita a mano. El Toolkit y las semanas 2–4 se generan desde
`tools/dvrs/c_*.py` (texto en mini-markdown, sin escapar comillas invertidas ni `$`):

```sh
python3 study/tools/dvrs/build.py   # reescribe el bloque GENERATED de subjects/dvrs.js
node study/tools/dvrs/check.js      # avisa de fórmulas sueltas o tablas rotas
```

### RAT y ARM

`subjects/rat.js` (Tecnologías de Acceso Radio) y `subjects/arm.js` (Arquitecturas de Redes Móviles) se
editan a mano, como `mates.js`. El contenido va en inglés, como las diapositivas y los exámenes; la teoría
es HTML con fórmulas `$…$`. Cada asignatura empieza con un tema *La asignatura* (evaluación y qué pide el
examen), cada tema abre con una caja `<div class="exam">` (*En el examen*) y cada ejercicio de explicar
termina con *What the grader looks for*. Las preguntas de repaso oficiales van en `ex` con `set: 'Repaso Tema N'`.

Las herramientas interactivas viven en `subjects/radio-tools.js` (compartido) y se insertan en la teoría con
`<div data-w="rt" data-id="ofdm"></div>`. Las que hay: `db wave pathloss fading reuse ptx ofdm numerology
papr hamming viterbi amc cqi dci diversity beam mimo2 rohc`. Cajas extra: `exam`, `real`, `both`, y
`<p class="th-src">` para citar las diapositivas.

```sh
node study/tools/radio/check.js   # dibuja cada fórmula con KaTeX y revisa tablas, tests e ids
```

**Laboratorio de la Práctica 1** (`subjects/p1-lab.js`): simulador OFDM / SC-FDM en el navegador que repite las
pruebas 1C P1–P6, MC P1–P9 y SC P1–P3 de la práctica y dibuja las figuras de MATLAB (mapas, perfil de potencia,
H(f), símbolos en el tiempo, histograma y PAPR, espectro, estima de canal, constelaciones, SER/BER), con un modo
*Quiz me* que oculta el nombre de la prueba. Se inserta con `<div data-w="p1lab" data-id="1C|MC|SC"></div>` (el
widget `p1lab` está en `rat.js` y carga el archivo la primera vez). Parámetros de cada prueba en `BASE`/`TESTS`.
Modelo: cada camino con amplitud fija (perfil exponencial) y fase que gira con su Doppler; estima LS en los pilotos,
interpolación en frecuencia dentro de cada RB y en el tiempo entre símbolos piloto ('linear' no extrapola: mantiene el
borde); ruido calibrado para que MC P3 dé SER ≈ 1,2·10⁻² como en las guías. Para probar el motor en Node:
`window.P1Lab._sim.simulate(window.P1Lab._sim.params('MC', 4))`.

## Mini-markdown (`md.js`)

Se usa en `sheet` (cada `#` abre una caja) y, con `Cuaderno.md\`…\``, en cualquier texto.

| Escribes | Sale |
|---|---|
| `# Título` | caja nueva en la chuleta · subtítulo en los apuntes |
| `## Subtítulo` | subtítulo pequeño |
| `- elemento` / `1. paso` | listas (2 espacios de sangría = sublista) |
| `término :: definición` | lista de definiciones |
| `\| a \| b \|` + `\|---\|---\|` | tabla con cabecera |
| `> …` `! …` `? …` `~ …` `+ …` | idea clave, ojo, truco, nota, ejemplo |
| ```` ```py ```` … ```` ``` ```` | bloque de código con colores y botón *Copiar* (`py`, `sh`, `txt`) |
| `**negrita**`, `*cursiva*`, `` `código` ``, `$x^2$`, `$$…$$` | en línea (`\*` = asterisco) |

Dentro de un `` R`…` `` de JavaScript la comilla invertida se escribe `` \` ``. Un `$` suelto se
interpreta como fórmula: si hace falta el carácter, escríbelo como `&#36;` (en el código no hace falta).

## Soluciones protegidas con contraseña

El repositorio es público, así que las soluciones completas se publican **cifradas**
(AES-256-GCM con una clave derivada de la contraseña con PBKDF2-SHA256, 600 000 iteraciones).
La web las descifra en el navegador cuando alguien escribe la contraseña; sin ella solo se ve
texto cifrado.

- Dónde aparecen: en un ejercicio con `lock: 'clave'` (y `lockT: 'Título'`), o en la teoría con
  `<div data-w="locked" data-id="clave" data-t="Título"></div>`.
- Qué contienen: un JSON `{ "clave": "markdown o html" }` dentro de `subjects/<id>.vault.js`.

Para cambiar o añadir soluciones:

```sh
mkdir -p study/private                                         # está en .gitignore
node study/tools/vault.js unlock rmds study/private/rmds.json  # pide la contraseña
# … editar study/private/rmds.json …
node study/tools/vault.js lock rmds study/private/rmds.json    # vuelve a cifrar
git add study/subjects/rmds.vault.js                           # solo se sube lo cifrado
```

`node study/tools/vault.js keys rmds` lista las claves. Para cambiar la contraseña, descifra con
la antigua y cifra con la nueva. **No subas nunca el JSON en claro.**
