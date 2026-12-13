# DevHub Studio
Proyecto original de práctica: biblioteca personal y espacio de aprendizaje. React, Vite, React Router y Supabase. Inspirado en el concepto de DevShelf, no copia de su código.

## Inicio local (Windows / Antigravity)
1. Extrae la carpeta completa y ábrela en Antigravity (File > Open Folder).
2. En la terminal, desde la carpeta con package.json, ejecuta `npm.cmd install`.
3. Ejecuta `npm.cmd run dev` y abre la URL que indique Vite (normalmente http://localhost:5173).
4. Sin variables de entorno se utiliza modo demostración con localStorage. Los datos iniciales y estados son ejemplos editables. No se sincronizan con la nube ni se migran automáticamente al activar Supabase.

## Supabase (opcional; datos reales privados)
1. Crea un proyecto propio en https://supabase.com/dashboard.
2. En SQL Editor, ejecuta el contenido de supabase/schema.sql. Crea la tabla devhub_items y políticas RLS que limitan el acceso a su propietario. No uses una clave service_role ni secret en frontend.
3. Copia .env.example a .env.local y completa VITE_SUPABASE_URL con la Project URL y VITE_SUPABASE_PUBLISHABLE_KEY con la publishable key (o anon key). Las variables VITE_ se incluyen en el navegador; RLS es lo que protege los datos.
4. En Authentication, habilita Email y configura Site URL y Redirect URLs para el localhost y el dominio final. Si se requiere confirmación, confirma tu correo antes de iniciar sesión.
5. Reinicia Vite. Crea tu cuenta o inicia sesión. La biblioteca real comienza vacía y es independiente del modo demo.
6. Verifica crear, editar, completar, guardar favorito, eliminar y recargar. Crea una segunda cuenta para comprobar que no pueda consultar los elementos de la primera. No desactives RLS para resolver errores.

## Publicación
Sube el código fuente a un repositorio público (no .env.local, node_modules, dist ni .vercel). En Vercel importa el repositorio, selecciona Vite, Build Command npm run build, Output Directory dist. Agrega las variables VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY si quieres la versión conectada y configura el dominio en Supabase Auth. Redeploy después de cambios de variables. HashRouter también permite publicar la compilación dist en un alojamiento estático.

## Componentes
main.jsx: rutas, dashboard, formularios, tarjetas y sesión. data.js: datos de ejemplo y validaciones. store.js: persistencia local y operaciones Supabase. styles.css: tema, layout responsive y estilos. supabase/schema.sql: tabla y acceso por usuario.

## Pruebas pendientes
Instalación, compilación y pruebas del navegador con las dependencias reales; conexión, autenticación y políticas RLS en un proyecto Supabase propio.
