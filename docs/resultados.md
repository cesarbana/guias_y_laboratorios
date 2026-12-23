# Guardar los resultados de los estudiantes (opcional y gratis)

1. Entra a https://script.google.com con tu cuenta de Google → **Nuevo proyecto**.
2. Borra el código de ejemplo y pega el contenido de `docs/apps-script.gs`.
3. **Implementar → Nueva implementación → Tipo: Aplicación web.**
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
4. Autoriza los permisos (la primera vez Google muestra un aviso; es tu propio script).
5. Copia la **URL de la aplicación web** y pégala en `assets/config.js`: `window.CFG={endpoint:"https://script.google.com/macros/s/…/exec"}`.
6. Sube el cambio. Desde ese momento, los estudiantes verán un campo «Tu nombre y curso» y cada práctica o simulacro agregará una fila en la hoja **Resultados Guías y laboratorios** (se crea sola en tu Drive).

Recomendación de privacidad: pide solo nombre y curso (o un código), nunca datos de contacto. Cualquier persona con la URL puede enviar filas; para uso en clase es suficiente, no para calificaciones oficiales.
