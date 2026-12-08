# Website — Dominican Finest Apparel

Sitio estático de una página (HTML/CSS/JS, sin build). Construido el 8 dic 2026 por orden de la dueña («Haz la website»).

## Estructura
- `index.html` — página completa: hero con la portada DFE, colección Ciudades Dominicanas (14), Colecciones (Orgullo Dominicano, Frases, Doña Chicha, Maestra, Luna y Zulú, Logo DFE), sección «📚 Nuestros libros» (mini-portadas + botón a libros.html), «Cómo funciona» (3 pasos) y footer con Linktree/sociales/blog. La navegación principal incluye «Libros».
- `libros.html` — página de libros (añadida el 8 dic 2026, orden de la dueña «Haz una página aparte para los libros»), mismo estilo y toggle ES/EN:
  - **Serie Luna y Zulú** (Quisqueyitas Kids): Aprende $9.99, La Navidad $12.99, Pequeños Grandes Valores $11.99 y Descubren República Dominicana $11.99, con botones Payhip verificados y nota «también en Lulu y Amazon».
  - **Serie de Países** (Quisqueyitas Kids): los 20 países a $11.99 en tarjetas con portada; 17 llevan botón de compra Payhip verificado y 3 (México, Colombia, Puerto Rico) enlazan al Linktree como «Ver opciones» porque ENLACES-PAYHIP.md no trae su enlace de Payhip.
  - **Para adultos**: Sopas de Letras para Adultos — Volumen 2 (Dominican Finest Empire) $9.99, botón a la ficha verificada de Lulu.
  - **Fe**: Frases que Sanan: 30 días de fe y esperanza (Frases Que Sanan), nota «Disponible en la Kindle Store de Amazon», sin enlace (no hay URL de Amazon verificada en los archivos).
- `assets/styles.css` — colores de la bandera (azul #002D62, rojo #CE1126) sobre fondo crema limpio; móvil primero. Incluye las clases de libros (`.book-card`, `.book-cover`, `.price`, `.brand-tag`, `.feature-card`, `.mini-covers`, grids de libros/países).
- `assets/script.js` — genera la galería de ciudades, toggle de idioma ES/EN ligero, año dinámico y animación al hacer scroll.
- `assets/books.js` — genera la galería de los 20 países en libros.html y la re-renderiza al cambiar el idioma.
- `assets/img/` — copias web optimizadas (WebP ~640 px) de los 20 diseños + logo + hero (portada). Los originales de 4500 px quedan en `../disenos/`.
- `assets/img/books/` — portadas web (WebP ~520 px, 1.2 MB en total) de los 25 libros: extraídas de la primera página de los PDF interiores (países, Valores), del arte de portada (Aprende, Navidad), de la portada ebook (Frases que Sanan) y de la portada frontal verificada (Sopas Vol. 2).
- `assets/og-image.jpg` — imagen para compartir (el logo).

Todos los botones de compra enlazan a la tienda real: https://www.teepublic.com/user/dominican-finest-apparel
Sin el nombre real de la dueña en ninguna parte (verificado con grep).

## Estado del despliegue — ⏳ BLOQUEADO (8 dic 2026)
- Proyecto previsto en Vercel: **dominican-finest-apparel** (cuenta orgullodominicanodigital@gmail.com, plan Hobby — el mismo de dominican-finest-empire.vercel.app).
- **Bloqueo exacto:** el conector de Vercel está «connected», pero TODAS las operaciones sobre su cuenta (listar proyectos, crear proyecto, subir archivos) devuelven **403: «Not authorized: Trying to access resource under scope "orgullodominicanodigital-5987". You must re-authenticate to this scope»** (team `team_mFxXgVT6wSEFTRbSmbRgUtZG`). Vercel pide re-autorizar el acceso al equipo (`authorize_team_access`), un consentimiento que solo puede aprobar ELLA; el conector no expone esa herramienta al agente. Se refrescó el token y se reintentó: el 403 persiste.
- El sitio quedó **verificado localmente** (servidor local: index, CSS, JS e imágenes responden 200; las 14 ciudades del JS existen; QA visual del hero y de un diseño OK).

## Cuando ella re-autorice Vercel
1. Crear el proyecto `dominican-finest-apparel` (framework: ninguno / static).
2. Subir todos los archivos de esta carpeta (rutas relativas tal cual, incluidos `libros.html`, `assets/books.js` y `assets/img/books/`) y crear el deployment a producción (`target: production`).
3. Verificar que https://dominican-finest-apparel.vercel.app carga (hero, galería, enlaces) y anotar la URL aquí.
