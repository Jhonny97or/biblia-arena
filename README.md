# BIBLIA ARENA — paquete integrado de ampliación

Web gratuita, sin pagos ni publicidad. Este paquete conserva el formato de progreso existente y el proyecto actual de Supabase. NO es una versión final verificada de todo el alcance editorial y social acordado.

## Instalación (sobre el repositorio existente)

1. Conserva `config.js` de tu repositorio. Contiene la URL y tu clave PUBLICABLE de Supabase. Este paquete no incluye ese archivo para no sobrescribirlo. No utilices una clave secreta.
2. Ejecuta `competition.sql` en Supabase > SQL Editor > New query > Run. No elimina las tablas existentes. Requiere una instancia que ya tenga las cuentas configuradas. El archivo `supabase.sql` conserva la migración anterior, que no necesitas repetir si ya la ejecutaste.
3. Sube los archivos del ZIP directamente a la raíz del repositorio GitHub (no el ZIP). Reemplaza archivos homónimos excepto tu config.js, que debe permanecer intacto. Confirma un único commit.
4. Vercel: Framework Preset Other; Root Directory la raíz del repositorio; Build Command `node build.mjs`; Output Directory `dist`; Install Command `echo Sin dependencias`. El archivo vercel.json incluye esos parámetros. Usa Node.js 22 o superior. No establezcas variables ARENA_TEST o ARENA_SOURCE_DIR en Vercel.
5. En el despliegue, el script descargará la RV1909 y los datos Theographic de sus repositorios públicos, generará los ejercicios y comprobará los mínimos de contenido. Si la descarga falla, el esquema cambia o los mínimos no se alcanzan, falla la compilación en vez de publicar datos incompletos. Consulta los logs; un despliegue exitoso genera `content-report.json` en la raíz de tu sitio. Los datos no vienen predescargados en este ZIP porque este entorno no tuvo acceso directo a los archivos remotos.
6. Cuando esté Ready, abre tu dirección actual, recarga y comprueba Biblioteca, Colección, Historia, Juegos y Competir. Crea dos cuentas de prueba en navegadores distintos; crea una sala, comparte su código, contesta las cinco preguntas en ambas y verifica Ranking. Comprueba guardado y recuperación de progreso con tus cuentas.

## Alcance real del código

- Importa los 66 libros de RV1909, genera ejercicios de completar texto y localizar referencias. Valida 10.000 ejercicios distintos, 500 registros de personas, 200 de lugares y 300 de acontecimientos como mínimo. No equivalen a 10.000 preguntas originales revisadas editorialmente. Los distractores automáticos y la dificultad requieren revisión pedagógica. La dificultad se distribuye por reglas automáticas.
- Genera 300 niveles de cinco ejercicios distintos, repartidos en diez mundos; 500 cartas seleccionadas del índice de personas; biblioteca consultable de personas, lugares y acontecimientos. El índice conserva nombres/títulos en inglés. Algunos datos son interpretaciones, variantes de nombres o identificaciones inciertas. No usar como cronología histórica definitiva.
- Conserva 20 modalidades existentes (varias aún simplificadas); integra nuevos bancos de ejercicios para algunas. No equivale a 20 motores definitivos completos.
- Conserva 100 niveles de XP, 100 hitos cuantitativos, repaso, desafío diario y guardado manual en nube.
- Agrega una modalidad de duelo privado asíncrono de cinco preguntas, con puntuación en servidor, salas por código, clasificación y siete ligas por umbral. No es un sistema completo de matchmaking, temporadas, amigos, iglesias o torneos. No hay protección completa contra colusión ni contra consulta de respuestas.
- Agrega manifest y service worker básico de caché estática. No hay garantía de funcionamiento offline integral.
- Sin pagos, suscripciones, anuncios ni ventajas pagadas.

## Pruebas realizadas y límites

Se verificó la sintaxis JavaScript y se ejecutó el importador con un conjunto sintético local, que NO se distribuye ni se publica. Se comprobó en Chromium la carga de las pantallas y el inicio de las modalidades con ese conjunto. El modo de completar versículos no tuvo suficientes palabras diferentes en la muestra de prueba. No se pudo obtener el corpus remoto completo, por lo que los conteos de producción son condiciones de validación, no resultados certificados. La migración SQL no se ha ejecutado contra PostgreSQL/Supabase real en este entorno. La integración real y la calidad editorial necesitan pruebas adicionales. Los datos de progreso local no se usan para el ranking competitivo.

## Fuentes y licencias

Texto bíblico: Reina-Valera 1909, dominio público, distribución digital Scrollmapper (https://github.com/scrollmapper/bible_databases). El texto se conserva y se transforma en ejercicios automáticos.

Metadatos: Theographic Bible Metadata, Robert Rouse y colaboradores (https://github.com/robertrouse/theographic-bible-metadata), Creative Commons Atribución-CompartirIgual 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Los datos derivados se distribuyen bajo la misma licencia. Se seleccionan y reducen campos, se enlazan referencias con RV1909 y se generan ejercicios; los nombres originales se conservan. Consultar las fuentes y sus atribuciones en el repositorio original. No implica respaldo de sus autores.
