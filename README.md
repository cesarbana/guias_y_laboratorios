# Guías y laboratorios · Matemáticas, Estadística y Geometría (6.° a 11.°)

Sitio estático (HTML, CSS y JavaScript, sin instalación) con el material de estudio por grado:
guías, laboratorios, bancos de ejercicios, simulacros y tomos completos.

- `index.html`: página única; navega por grado y área con rutas como `#/grado-9/mat`.
- `assets/data.js`: catálogo de materiales (los archivos viven en Google Drive).
- `assets/app.js` y `assets/style.css`: lógica y estilos.

## Publicación (GitHub Pages)
Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.

## Enlaces y privacidad
Los botones abren archivos de Google Drive. Para que cualquier estudiante pueda verlos, las carpetas deben estar compartidas como «Cualquier persona con el enlace · Lector». Solo se enlazan versiones de estudiante; los archivos del docente no están compartidos.

## Contenido interactivo
- **Simulacros en pantalla** (Geometría 6.°–11.°): `assets/sim/simN.js` + figuras en `assets/sim/N/`. Ruta `#/simulacro/N`.
- **Laboratorios con deslizadores** (2 por grado, Geometría): definidos en `assets/labs.js`. Ruta `#/lab/N/id`. Para agregar uno, copia un objeto de `LABS` (parámetros `P`, dibujo `draw`, lecturas `out`, pregunta `q`).
- **Práctica rápida** (Matemáticas y Estadística 6.°–11.°): `assets/practica.js` genera ejercicios con números al azar (la respuesta se calcula en el código). Ruta `#/practica/N/area`.
- Laboratorios de Matemáticas y Estadística: un laboratorio por grado y área (campo `a` en `LABS`).
- **Fichas de repaso** (`assets/fichas.js`): idea clave y ejemplo para cada unidad de las tres áreas; se despliegan en la tarjeta de la unidad.
- **Resultados en Google Sheets** (opcional): ver `docs/resultados.md` y `assets/config.js`.
- Ahora hay 42 laboratorios en total (7 por grado).
- **Banco ampliado** (`assets/practica2.js`–`practica4.js`): problemas contextualizados y de varios pasos (niveles 1–4) para Matemáticas y Estadística 6.°–11.°; algunos incluyen tablas de datos.
- **Simulacro en pantalla de Matemáticas y Estadística** (`#/simulacro/N/mat` y `#/simulacro/N/est`): 20 problemas de dificultad creciente, nuevos cada vez; resultado por competencia y nivel, con el tiempo empleado.
- **Simulacro de versión fija** (`#/simulacro/N/area/fijo`): semilla fija, siempre las mismas 20 preguntas; sirve para aplicar la misma prueba a todo el curso y comparar.
- `assets/practica5.js`: preguntas de nivel básico para 9.°–11.° y el generador de la versión fija.

## Ampliación del 23-dic (todos los grados)
- Ahora hay 60 laboratorios: Geometría, Matemáticas y Estadística en cada grado de 6.° a 11.° (12 de Matemáticas y 6 de Estadística nuevos).
- **Constructor de simulacros del docente** (`#/constructor`): se generan 24 propuestas por grado y área, se marcan las preguntas deseadas (con «↻ Cambiar» para otra versión) y se crea un enlace `#/examen/grado/area/código/título`. Quien abre el enlace ve exactamente esas preguntas, en modo examen.
- Salvedad: el enlace no es un examen seguro (las respuestas pueden deducirse del código de la página) y los resultados solo se guardan si se activa Google Sheets (`docs/resultados.md`).

## Ruta adaptativa, repaso espaciado, panel del docente y modo sin internet
- **Repaso espaciado** (`#/repaso`): las preguntas falladas vuelven a los 1, 2, 5 y 10 días. Todo se guarda en el navegador.
- **Tu ruta de hoy** (inicio): sugiere el repaso pendiente y la competencia más débil.
- **Panel del docente** (`#/panel`): preguntas más falladas, promedio por grado/área, estudiantes y últimos intentos. Datos en Supabase (tablas `gl_resultados`, `gl_claves`; funciones `gl_enviar` y `gl_panel`; RLS activado sin políticas, solo se accede por esas funciones). La clave del docente se guarda como hash SHA-256 en `gl_claves`. Los estudiantes se identifican por el nombre/curso que escriben.
- **Sin internet** (PWA): `manifest.webmanifest` + `sw.js` guardan el sitio la primera vez. Si se agregan archivos nuevos, regenerar la lista en `sw.js` y subir la versión `V`.

## Insignias, rachas y reto del día
- `#/logros`: 13 insignias (primer paso, rachas de 3 y 7 días, 100/500 preguntas, laboratorios explorados, retos, repaso, remontada…) y racha de estudio. Aviso emergente al ganar una.
- `#/reto`: 3 preguntas nuevas cada día, iguales para todo el grado; cuenta para la insignia «Reto del día ×3».
- Todo se guarda en el navegador (`mat:bg`); no se envía a ningún servidor.

## Pistas graduales y laboratorios (tercera tanda)
- En el modo Práctica cada pregunta tiene hasta 2 pistas: una general según la competencia y otra con el primer paso de la solución (se omite si revelaría la respuesta). No hay pistas en modo Examen.
- Ahora hay 72 laboratorios (Geometría 18, Matemáticas 28, Estadística 24 aprox. por grado).
- Revisión automática usada: `chk.js` (400 simulacros por celda), `chk2.js` (ítems del constructor deterministas) y un recorrido de las 67 rutas del sitio sin errores.

## Navegación, usabilidad y modo sin internet
- Barra de secciones en todas las páginas (Inicio, Reto del día, Repaso con contador, Logros, Docentes) con la sección actual marcada; botón «Instalar app» cuando el navegador lo permite.
- Aviso visible sin conexión; al volver, los resultados pendientes se envían solos (cola `mat:out`). Los enlaces a Drive avisan que necesitan internet.
- Accesibilidad: foco visible, enlace «Saltar al contenido», foco al cambiar de página, botones de al menos 44 px, tema claro/oscuro, respeta «reducir movimiento».
- Prueba hecha: con la red cortada se abren inicio, grados, laboratorios, prácticas y simulacros (110 archivos en caché). Lo único que no funciona sin internet son los archivos de Drive.

## Cuarta tanda de plantillas de práctica
- `assets/practica6.js`: 4 plantillas nuevas por grado y área (6.°–11.°), 48 en total. Quinta tanda: `assets/practica7.js` (otras 48, con temas nuevos como pictogramas, volumen, semejanza, integrales y distribución normal).
- `Q()` ahora genera distractores alternativos con el mismo formato (fracciones, %, $, °), lo que eliminó casi todas las preguntas descartadas del generador.

## Errores comunes y insignias en el panel
- `assets/errores.js`: un «error común» con su corrección en cada una de las 129 fichas de unidad.
- Las insignias ganadas se envían a Supabase (`gl_insignias`, función `gl_logro`) y se ven en `#/panel`, junto con el conteo por estudiante.
- `assets/pasos.js`: ejemplo resuelto paso a paso (problema, 3 pasos y respuesta) en cada una de las 129 fichas.

## Glosario y laboratorios (quinta tanda)
- `#/glosario`: 96 términos (16 por grado) con buscador y filtro por grado (`assets/glosario.js`).
- 11 laboratorios nuevos (ahora 83): ángulos complementarios, polígonos regulares, Pitágoras con áreas, semejanza (k, k², k³), arco y sector, elipse, fracciones en la recta, desfase del seno, suma de Riemann, suma de dos dados y simulación de urna.

## Geometría con práctica generada y 101 laboratorios (sexta tanda)
- `assets/practica8.js`: 48 plantillas de Geometría (8 por grado). Ahora Geometría tiene, igual que Matemáticas y Estadística, **práctica rápida**, **simulacro nuevo cada vez** y **simulacro de versión fija** (`#/practica/N/geo`, `#/simulacro/N/geo`, `#/simulacro/N/geo/fijo`), repaso espaciado y constructor del docente. `#/simulacro/N` (sin área) sigue siendo el simulacro fijo del banco de la guía.
- 18 laboratorios nuevos (101 en total): simetría, traslación, cilindro, homotecia, ley del seno, esfera, multiplicar con arreglos, plano cartesiano, cuadrado de un binomio, rectas paralelas y perpendiculares, logaritmo, límite de sen x/x, gráfico de barras, media y mediana, ruleta, percentiles, recta de regresión y promedio de dados (límite central).

## Séptima tanda: más Geometría y Estadística
- `assets/practica9.js`: 24 plantillas más de Geometría (ahora 16 por grado, 96 en total).
- 12 laboratorios nuevos (113 en total): figura en L, trapecio, pirámide, cono, ley del coseno, parábola con foco y directriz, frecuencias, comparar dispersión, principio multiplicativo, diagrama de caja, asimetría y pruebas diagnósticas (Bayes). Geometría y Estadística quedan con 6 laboratorios por grado.
- Las fichas de repaso (con error común y paso a paso) ya cubren todas las unidades de las tres materias.

## Seguridad y disponibilidad
- Sitio estático en GitHub Pages: no tiene servidor propio que atacar; si GitHub funciona, el sitio funciona. Con el modo sin internet (PWA) los estudiantes siguen practicando aunque falle la red.
- Los resultados viven en tablas de Supabase con RLS activado y **sin políticas**: nadie puede leerlas desde internet. Solo se entra por tres funciones (`gl_enviar`, `gl_logro`, `gl_panel`).
- `gl_enviar` valida grado (6–11), área (mat/est/geo), puntajes coherentes y tamaños, y limita envíos (60 por estudiante y 3000 en total por hora). `gl_logro` limita insignias.
- `gl_panel` exige la clave del docente (guardada como hash) y se bloquea 10 minutos después de 10 intentos fallidos.
- Si Supabase falla o está pausado, los resultados quedan en cola en el navegador y se envían al reconectar.
- Recomendado: activar verificación en dos pasos en GitHub y Supabase; no guardar apellidos ni documentos de estudiantes (solo nombre y curso).

## Copia de seguridad
- En `#/panel` el botón **Descargar copia (CSV)** baja dos archivos (resultados e insignias) separados con `;`, listos para Excel o Google Sheets. Los datos salen por `gl_exportar`, que pide la clave del docente y comparte el bloqueo por intentos fallidos. Las celdas que empiezan con `=`, `+`, `-` o `@` se neutralizan para evitar fórmulas maliciosas.

## Octava tanda
- `assets/pasos2.js`: segundo ejemplo resuelto («Otro ejemplo resuelto») en las 69 unidades de Geometría y Estadística.
- Panel docente: botón para **borrar los datos de un estudiante** (doble confirmación; función `gl_borrar`, protegida con la clave y el bloqueo por intentos).
- Página `#/ayuda`: guía corta de uso para estudiantes y docentes, enlazada en la barra de navegación.

## Novena tanda
- `assets/practica10.js`: 24 plantillas más de Estadística (4 por grado).
- `assets/pasos2.js`: ahora incluye también las 66 unidades de Matemáticas; las 135 unidades del sitio tienen «Otro ejemplo resuelto».
- `assets/practica11.js`: 24 plantillas más de Geometría. Totales verificados: Matemáticas 109, Estadística 136 y Geometría 96 plantillas (341 en total).

## Revisión de calidad (diciembre 2026)
- Modo oscuro: corregidos glosario, tarjetas de inicio, insignias y fichas (contraste); verificación automática (axe, WCAG AA) sin fallos en 13 pantallas, claro y oscuro.
- Laboratorios: el texto de los dibujos nunca baja de ~10 px en celular; contorno para legibilidad.
- Usabilidad: pie de página al fondo, zonas táctiles mayores, aviso de insignia compacto, «Reiniciar avance» pide confirmación, barra superior sin recortes.
