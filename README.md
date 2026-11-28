# Leo Arévalo · Sitio web

Sitio estático de Leo Arévalo, *ingeniería del bienestar*. Son seis páginas en HTML, CSS y JavaScript. No hace falta compilar nada ni instalar dependencias.

## Páginas

| Archivo | Página |
| --- | --- |
| `index.html` | Inicio |
| `sobre-mi.html` | Sobre mí |
| `servicios.html` | Servicios |
| `terminos.html` | Términos y condiciones |
| `privacidad.html` | Aviso de privacidad |
| `404.html` | Página no encontrada |

## Estructura

```
├── index.html, sobre-mi.html, servicios.html, terminos.html, privacidad.html, 404.html
├── assets/
│   ├── img/   logos, fotos, collage e imagen del iPad
│   └── js/
│       ├── vue.global.prod.js   Vue 3 (incluido, sin CDN)
│       └── dc-shim.js           conecta la lógica de cada página con Vue
├── .replit                      configuración para Replit
└── .nojekyll                    para GitHub Pages
```

Cada página contiene:

- Sus estilos en el `<head>`.
- Su plantilla en `<script type="text/x-template" id="tpl">`.
- Su lógica en una clase `Component`, con `state`, `setState`, `renderVals()` y `componentDidMount()`.

La tipografía Sora se carga desde Google Fonts.

## Verlo en tu computadora

```bash
python3 -m http.server 8080
# abre http://localhost:8080
```

Si abres los archivos con doble clic (`file://`), algunas funciones del navegador pueden fallar. Mejor usa un servidor local.

## Subir a GitHub

```bash
git init
git add .
git commit -m "Sitio web Leo Arévalo"
git branch -M main
git remote add origin https://github.com/USUARIO/leo-arevalo-web.git
git push -u origin main
```

Para publicarlo con **GitHub Pages**: *Settings → Pages → Deploy from a branch → main / (root)*.

## Pasarlo a Replit

1. En Replit elige **Create Repl → Import from GitHub** y pega la URL del repositorio.
2. Presiona **Run**. El archivo `.replit` levanta un servidor en el puerto 8080.
3. Para publicarlo, entra a **Deploy → Static** y usa `.` como carpeta pública. Ya viene configurado así.

## Pendientes antes de publicar

- El enlace de **Login** apunta a `#login` y todavía no lleva a ningún lado.
- Los formularios (guía gratuita y agenda) solo muestran la confirmación en pantalla. Todavía no envían datos a ningún lado; hay que conectarlos a un servicio de correo o CRM.
- En las páginas legales siguen los textos entre corchetes del original, como `[FECHA]`.
