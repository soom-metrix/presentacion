# Kit de la charla «IA en L&D: no automatices el problema equivocado»

Página pública de registro para quienes escanean el QR de la ponencia (Learning Latam Fest 2026).

- `index.html`: la página. Se publica con GitHub Pages (rama `main`, carpeta raíz).
- `apps-script/Codigo.gs`: script que va dentro de la hoja de Google donde se guardan los registros.

## Para activar el guardado

1. Crear una hoja de Google nueva. Abrir Extensiones > Apps Script y pegar `apps-script/Codigo.gs`.
2. Implementar > Nueva implementación > Aplicación web. Ejecutar como: yo. Acceso: cualquier usuario.
3. Copiar la URL que termina en `/exec` y pegarla en `CONFIG.ENDPOINT`, dentro de `index.html`.

Mientras `CONFIG.ENDPOINT` esté vacío, la página avisa que el registro no está activo y no guarda nada.

Este repositorio no contiene datos de las personas registradas; esos datos viven solo en la hoja de Google.
