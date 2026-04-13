# 🏀 BasketStats Pro

Plataforma de análisis y seguimiento de estadísticas globales de baloncesto. Muestra datos de **180 jugadores** distribuidos en **6 ligas internacionales** con promedios de la temporada 2024-25.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 📸 Vista previa

| Función | Descripción |
|---------|-------------|
| Tabla interactiva | 180 jugadores con PTS, REB, AST |
| Filtro por liga | NBA, Euroliga, ACB, BSL, VTB, LNB Pro A |
| Búsqueda inteligente | Por nombre, equipo, posición o rangos (`pts > 25`) |
| Ordenamiento | Clic en cualquier cabecera para ordenar asc/desc |

---

## 🗂 Estructura del proyecto

```
basketstast1/
├── index.html          # Página principal (173 líneas)
├── style.css           # Estilos y diseño responsive (510 líneas)
├── script.js           # Lógica: datos, filtros, ordenamiento (437 líneas)
├── README.md           # Este archivo
├── skills-lock.json    # Lock de skills instaladas
├── .agents/            # Skills de IA (ui-ux-pro-max)
│   └── skills/
│       └── ui-ux-pro-max/
└── .vscode/            # Configuración del editor
```

### Archivos principales

| Archivo | Responsabilidad |
|---------|----------------|
| `index.html` | Estructura semántica HTML5. Hero section, toolbar de filtros, tabla de datos y footer con fuentes. Usa **Lucide Icons** y **Google Fonts** (Fira Sans / Fira Code). |
| `style.css` | Variables CSS custom, diseño responsive, paleta deportiva azul/naranja, badges por liga, animaciones de entrada, y estados hover/focus accesibles. |
| `script.js` | Array de 180 jugadores (30 por liga × 6 ligas). Motor de búsqueda inteligente con parser que detecta ligas, posiciones y rangos numéricos (`pts > 20`, `reb < 5`). Sistema de ordenamiento multi-columna. |

---

## ⚙️ Tecnologías y configuración

| Tecnología | Uso |
|-----------|-----|
| **HTML5** | Estructura semántica |
| **CSS3** | Custom Properties, Grid, Flexbox, animaciones |
| **JavaScript** (Vanilla) | Lógica de datos y DOM, sin frameworks |
| **Lucide Icons** | Iconografía SVG vía CDN |
| **Google Fonts** | Fira Sans + Fira Code |

### Dependencias externas (CDN)

```
https://unpkg.com/lucide@latest     → Iconos
https://fonts.googleapis.com/...    → Tipografías
```

> **No se requieren dependencias locales ni `npm install`.** Todo se carga desde CDN.

---

## 🚀 Cómo ejecutar localmente

### Opción 1: Abrir directamente

```bash
# Simplemente abre el archivo en el navegador
open index.html                # macOS
xdg-open index.html            # Linux
start index.html               # Windows
```

### Opción 2: Servidor local (recomendado)

```bash
# Con Python (viene preinstalado en macOS/Linux)
python3 -m http.server 8080
# Abrir: http://localhost:8080

# Con Node.js
npx serve .
# Abrir: http://localhost:3000

# Con VS Code
# Instalar extensión "Live Server" → clic derecho en index.html → "Open with Live Server"
```

---

## 🌐 Despliegue (Deploy)

### GitHub Pages (gratis)

1. **Pushear el código** a GitHub (ver sección más abajo)
2. Ir a **Settings → Pages** en el repositorio
3. En "Source" seleccionar: **Deploy from a branch**
4. Branch: `main` / Folder: `/ (root)`
5. Clic en **Save**
6. En ~1 minuto estará disponible en:
   ```
   https://leonelac.github.io/basketstast1/
   ```

### Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Seguir las instrucciones del CLI
# URL de producción: https://basketstast1.vercel.app
```

### Netlify

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Desplegar
netlify deploy --prod --dir .

# O simplemente arrastra la carpeta en https://app.netlify.com/drop
```

### Cloudflare Pages

1. Conectar repositorio en [Cloudflare Pages](https://pages.cloudflare.com/)
2. Build command: *(dejar vacío)*
3. Output directory: `/`
4. Deploy

---

## 📋 Logs y depuración

### Consola del navegador

```
F12 → Console (o Cmd+Option+J en macOS)
```

Los logs disponibles en la app:

| Evento | Cómo verificarlo |
|--------|-----------------|
| Carga de datos | Verificar que la tabla muestra 180 filas al iniciar |
| Filtros activos | Los chips de filtro aparecen debajo de la barra de búsqueda |
| Errores de iconos | Revisar si Lucide carga correctamente en la consola |
| Conteo de resultados | El contador "X resultados encontrados" se actualiza en tiempo real |

### Depuración en VS Code

1. Abrir el proyecto en VS Code
2. Instalar extensión **"Live Server"**
3. `F5` o `Run → Start Debugging`
4. Seleccionar **"Chrome"** como entorno
5. Usar breakpoints en `script.js` directamente desde VS Code

### Network tab (rendimiento)

```
F12 → Network → Recargar la página
```

Verificar que solo cargan 3 recursos externos:
- `lucide` (iconos)
- `Fira Sans` (fuente)
- `Fira Code` (fuente mono)

---

## 📤 Cómo subir cambios al repositorio

### Primera vez (clonar y configurar)

```bash
git clone https://github.com/LeonelAc/basketstast1.git
cd basketstast1
```

### Subir cambios

```bash
# Ver qué archivos cambiaron
git status

# Agregar todos los cambios
git add .

# Crear un commit con mensaje descriptivo
git commit -m "Descripción de los cambios"

# Subir al repositorio remoto
git push origin main
```

### Flujo completo de ejemplo

```bash
# 1. Editar archivos...
# 2. Verificar cambios
git diff

# 3. Agregar y commitear
git add .
git commit -m "feat: agregar filtro por nacionalidad"

# 4. Subir
git push origin main
```

### Convenciones de commits recomendadas

| Prefijo | Uso |
|---------|-----|
| `feat:` | Nueva funcionalidad |
| `fix:` | Corrección de bug |
| `style:` | Cambios de estilos CSS |
| `docs:` | Cambios en documentación |
| `refactor:` | Refactorización de código |

---

## 🏟 Ligas incluidas

| Liga | País | Jugadores |
|------|------|-----------|
| NBA | Estados Unidos | 30 |
| Euroliga | Europa | 30 |
| ACB | España | 30 |
| BSL | Turquía | 30 |
| VTB United League | Rusia | 30 |
| LNB Pro A | Francia | 30 |

---

## 📝 Licencia

Demo analítica con fines educativos. Datos simulados basados en rendimiento real de la temporada 2024-25.

© 2026 BasketStats Pro
