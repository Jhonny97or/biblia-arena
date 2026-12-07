# Biblia Arena · Publicación

## Probarlo en tu computadora

Extrae el ZIP completo y abre index.html en Chrome o Edge. En Juegos, pulsa «Practicar diez preguntas» para probar el banco de comprensión. Desde Colección puedes intentar desbloquear una carta. La primera carga lee el texto y los bancos incluidos en el paquete.

## Publicarlo en tu proyecto actual

1. Abre el repositorio de GitHub conectado a tu proyecto de Vercel. Elige Add file → Upload files. Desde la carpeta extraída arrastra todos los archivos y las carpetas, de modo que index.html, build.mjs y vercel.json queden en la raíz. Confirma con Commit changes.
2. En Vercel abre el despliegue de ese commit. La configuración incluida ejecuta node build.mjs y publica dist. Usa Node.js 22 o posterior. La compilación utiliza exclusivamente archivos del paquete. Cuando aparezca Ready, abre el sitio y recarga con Ctrl+F5.
3. Para activar o actualizar cuentas, guardado y ligas, abre el proyecto de Supabase asociado al sitio. En SQL Editor → New query pega todo el archivo INSTALAR_SUPABASE.sql y pulsa Run. El script se puede ejecutar de nuevo y conserva el progreso existente. El paquete utiliza la URL y la clave pública que entrega actualmente el sitio de Biblia Arena.
4. Para comprobar tu instalación online, entra con dos cuentas distintas en dos navegadores. En Competir crea una sala desde el primero. Introduce el código en el segundo y responde las cinco preguntas desde ambos. Abre Ranking. Si cambias de dominio, actualiza Site URL y Redirect URLs en Authentication de Supabase para que la confirmación por correo regrese al sitio correcto.

## Contenido

| Elemento | Incluido |
|---|---:|
| Modalidades principales | 21 |
| Preguntas de conocimiento en español | 14.803 |
| Ejercicios de completar texto o identificar la referencia | 30.753 |
| Ejercicios de estructura de libros | 66 |
| Personajes jugables y consultables | 768 |
| Lugares en español bíblico | 376 |
| Acontecimientos con referencia | 333 |
| Libros | 66 |
| Mundos | 10 |
| Niveles de campaña | 300 |
| Cartas desbloqueables | 500 |
| Logros cuantitativos | 100 |
| Niveles de experiencia | 100 |
| Ligas online | 7 |
| Dificultades | 4 |

La campaña ofrece cinco preguntas por nivel y exige cuatro aciertos para avanzar. Las preguntas de comprensión se distribuyen por mundo. En los últimos niveles de Orígenes también entran ejercicios de texto. Las cartas usan un subconjunto del catálogo de personajes. La cronología ordena acontecimientos por su aparición en un libro bíblico. En Biblioteca puedes leer el pasaje que respalda cada entrada. Algunas formas de nombres reflejan la ortografía de la Reina-Valera de 1909.

Las preguntas y respuestas de comprensión proceden de translationQuestions. Las opciones incorrectas se seleccionaron automáticamente. La revisión comprobó formato, referencias y funcionamiento. No se realizó una revisión editorial individual de las 14.803 preguntas y sus opciones. En algunos pasajes la fuente conserva giros propios de su traducción.

## Pruebas

Se recorrieron las veinte modalidades hasta la pantalla de resultado en Chromium. Se comprobó la composición de los 300 niveles, las cuatro dificultades, el catálogo de cartas y la consulta de personas, lugares, acontecimientos y versículos. En una base PostgreSQL local de prueba con identidades simuladas se creó una sala, se unió otro jugador, se completaron diez turnos y se verificaron los siete umbrales del ranking. El despliegue real y la prueba con cuentas del proyecto corresponden a la instalación.

## Créditos

- Texto bíblico Reina-Valera 1909. Distribución digital de Scrollmapper, https://github.com/scrollmapper/bible_databases. Se incluyen el texto y ejercicios automáticos.
- translationQuestions en español latinoamericano, v36.1, publicado por Door43, https://git.door43.org/Door43-Catalog/es-419_tq. Se seleccionaron preguntas y respuestas, se normalizaron algunos signos y tildes, se asignaron intervalos de versículos y se añadieron opciones de juego. Créditos completos en licencias/manifest.yaml.
- Theographic Bible Metadata de Robert Rouse y colaboradores, https://github.com/robertrouse/theographic-bible-metadata. Se redujeron datos, se vincularon a RV1909 y se adaptaron títulos, nombres y pistas. Las fuentes originales figuran en https://github.com/robertrouse/theographic-bible-metadata/blob/master/docs/data-source-bibliography.md.
- Los datos derivados de translationQuestions y Theographic se distribuyen bajo Creative Commons Atribución-CompartirIgual 4.0, https://creativecommons.org/licenses/by-sa/4.0/. Se incluye el aviso de licencia y la atribución de colaboradores.
- Cliente JavaScript de Supabase v2.49.4, licencia MIT, incluida en licencias/supabase.txt.


## Clave de luz

Desde Inicio o Juegos pulsa Clave de luz. Se incluyen 71 versículos de la RVR1960 de ambos testamentos en la nueva modalidad. La atribución y el emblema de la edición figuran en los créditos del juego. El texto bíblico ha sido tomado de la versión Reina-Valera © 1960 Sociedades Bíblicas en América Latina; © renovado 1988 Sociedades Bíblicas Unidas. Utilizado con permiso. Reina-Valera 1960® es una marca registrada de Sociedades Bíblicas Unidas, y se puede usar solamente bajo licencia.

El tiempo mide minutos y segundos activos de cada intento. Se pausa al abrir un panel, al pausar manualmente y cuando la pestaña queda oculta. Puedes cerrar el navegador y retomar el mismo tablero en el mismo dispositivo. Mi cuaderno conserva las rondas resueltas y pasadas con sus tiempos y dificultad. El historial se guarda en este navegador.

Para actualizar el sitio, descomprime y sube los archivos a la raíz del repositorio, incluida la carpeta clave. La nueva modalidad funciona sin cambios en Supabase. Para probar directamente el juego en Windows abre clave/index.html desde la carpeta extraída.

## Modalidades 22 y 23
La pista mínima: 122 objetivos, 3 categorías, cinco fichas, cuatro pistas disponibles a elección, un intento, historial y ciclo sin repetición hasta agotar la categoría. La escalera bíblica: 199 cartas en siete mazos, dos cartas iniciales, selección de huecos por toque/clic o arrastre, fin de ronda al fallar, referencias al terminar y récords por mazo. Ambos juegos conservan la partida en este navegador, separados de la progresión online. Los mazos ordenan los relatos indicados, no fechas históricas debatidas. Contenido nuevo redactado a partir de referencias bíblicas; no revisado editorialmente de forma independiente.

Para actualizar: subir los archivos y carpetas a la raíz del repositorio existente. Conservar el config.js ya configurado si difiere del incluido. No es necesario ejecutar SQL para estos dos juegos. Mantener node build.mjs y dist. Clave de luz se conserva sin cambios. Esta reconstrucción utiliza como base el ZIP original de Clave de luz recuperado de la biblioteca; no es una copia byte por byte de la entrega posterior.
