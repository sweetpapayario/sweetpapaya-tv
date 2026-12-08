# Sweet Papaya TV

Promo loop for the in-store TV (Plaza Río). The TV opens this page in Chrome and plays the ads managed in the POS: **Dirección → TV** (start/stop, order, on/off, dates, duration, random transitions).

- Data: Firestore `tv_pub/estado` + `tv_pub/img_<id>` (test data: `t_tv_pub`, open this page with `?pruebas`). The page checks every 20 s.
- Fallback: while the POS has no TV data yet (or can't be read), it plays `playlist.json` below.

- **TV address:** https://sweetpapayario.github.io/sweetpapaya-tv/ · short: **is.gd/sptv14** (test data: is.gd/sptv14p)
- **Check status on the TV:** press Up or Down on the remote. Or open `?debug=1` on any device.

## Files

| File | What it is |
|---|---|
| `index.html` | The player. Written for the TV's Chrome 83 / Android 7.1 |
| `playlist.json` | Which promos play, for how long, and between which dates and hours |
| `promos/` | Promo images (JPG) |
| `assets/` | Logo and the small video that keeps the screen awake |
| `sw.js` | Offline copy, so the loop survives a Wi-Fi drop |

## playlist.json fields (fallback only)

| Field | Required | Example | Meaning |
|---|---|---|---|
| `nombre` | yes | `"Shot de Jengibre"` | Name shown in the status overlay |
| `archivo` | yes | `"promos/SP_x_v2.jpg"` | Image path. **Every new version gets a new file name** (never overwrite) |
| `orientacion` | yes | `"girada"` or `"vertical"` | `girada` = file already rotated right (1920×1080). `vertical` = upright 1080×1920 master; the player rotates it |
| `segundos` | no | `8` | Time on screen. Default: `config.segundos_por_defecto` |
| `desde` / `hasta` | no | `"2026-12-01"` | First and last day it plays (both included) |
| `dias` | no | `["lun","mar","mie","jue","vie"]` | Days it plays |
| `horas` | no | `"07:00-12:00"` | Time window it plays |
| `activo` | no | `false` | Pause without deleting |

Dates and hours use the TV's clock: keep it on automatic time (Mexico City zone).
