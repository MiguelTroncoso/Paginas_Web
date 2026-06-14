# Miguel Troncoso Servicios Tecnologicos

Web estatica de portafolio y servicios tecnologicos.

## Archivos principales

- `index.html`: contenido y estructura de la pagina.
- `styles.css`: paleta, layout responsive y estilos.
- `script.js`: menu movil, navegacion activa y formulario por WhatsApp.
- `assets/logo-miguel-troncoso.svg`: logo editable.
- `assets/hero-tech-services.png`: imagen generada para la portada.
- `robots.txt`: permisos para buscadores.
- `_headers`, `.htaccess`, `vercel.json`: cabeceras de seguridad segun hosting.
- `.well-known/security.txt`: contacto publico para reportes de seguridad.

## Personalizacion rapida

1. El correo configurado es `migxel.troncoso94@gmail.com`.
2. El WhatsApp configurado es `+56 9 3116 4257`.
3. El formulario abre WhatsApp con el mensaje armado automaticamente.
4. Ajusta servicios, textos o proyectos directamente en `index.html`.
5. Para publicar, sube todos los archivos a tu hosting o abre `index.html` en el navegador.

Imagen de portada generada con la herramienta integrada de imagegen.

## SEO

- La pagina incluye title, description, Open Graph, Twitter Card, idioma `es-CL`, datos de contacto y marcado Schema.org.
- Cuando tengas dominio final, agrega una URL canonica absoluta y sitemap con ese dominio real. No conviene publicar un canonical falso.

## Seguridad

- No guardes claves, tokens, paneles privados ni credenciales en HTML, CSS o JS.
- El codigo frontend siempre puede verse desde el navegador; la seguridad real consiste en no exponer secretos y proteger el servidor/API.
- Sube el sitio sin `.git`, `.env`, backups ni archivos de desarrollo.
- Las cabeceras incluidas bloquean iframes, objetos embebidos, permisos sensibles, sniffing de contenido y reducen exposicion entre origenes cuando el hosting las respeta.
