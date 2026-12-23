# Musika-analisia · Análisis musical

Portal que reúne las webs de análisis musical. En euskera (por defecto) y castellano.
Cada apartado es un sistema de una partitura y cada web es un compás.

**Todo el contenido está en [`webs.json`](webs.json).** Para añadir webs o apartados no hay que tocar nada más.

## Publicarlo

1. Crea en GitHub un repositorio público llamado `urtziiraizoz83.github.io`. Con ese nombre la dirección será `https://urtziiraizoz83.github.io/`. Con cualquier otro nombre también funciona: `https://urtziiraizoz83.github.io/NOMBRE/`.
2. Sube **el contenido** de esta carpeta, con `index.html` en la raíz del repositorio.
3. **Settings → Pages → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` → **Save**.

## Añadir una web a un apartado

En GitHub, abre `webs.json`, pulsa el lápiz, y pega este bloque dentro de `"paginas": [ … ]` del apartado. Separa los bloques con una coma.

```json
{
  "titulo": { "eu": "Izenburua", "es": "Título" },
  "descripcion": { "eu": "Zertarako den.", "es": "Para qué sirve." },
  "url": "https://urtziiraizoz83.github.io/REPOSITORIO/",
  "musica": "C4 E4 G4 C5"
}
```

Al guardar (**Commit changes**), la web se actualiza en uno o dos minutos.

## Añadir un apartado

Pega este bloque dentro de `"secciones": [ … ]`. El orden del archivo es el orden en pantalla, y las letras A, B, C… se ponen solas.

```json
{
  "id": "entzumena",
  "titulo": { "eu": "Entzumena", "es": "Audición" },
  "color": "morado",
  "paginas": []
}
```

## Campos

| Campo | Obligatorio | Qué hace |
|---|---|---|
| `titulo` | sí en apartados | `{ "eu": …, "es": … }` o un solo texto para los dos idiomas. En una web se puede omitir si basta con el título del apartado. |
| `descripcion` | no | Igual que `titulo`. |
| `url` | no | Una dirección, o `{ "eu": …, "es": … }` si la web tiene una para cada idioma. **Sin `url` aparece «Laster / Próximamente».** |
| `musica` | no | Notas del pentagrama. Sin este campo sale un silencio de redonda. |
| `color` (apartado) | no | `azul`, `rojo`, `verde`, `morado`, `naranja`, `turquesa` o un código como `"#8a5a00"`. |
| `id` (apartado) | no | Permite enlazar al apartado: `…/#jolasak`. |
| `idioma` | no | Abre la web en el idioma elegido en el portal (ver abajo). |

### Escribir la música

| Escribes | Sale |
|---|---|
| `C4 F#4 Bb4` | Notas sueltas: Do, Fa♯, Si♭. El número es la octava; `C4` es el Do central. |
| `C4+E4+G4` | Un acorde |
| `3b` o `2#`, al principio | Armadura. Las notas se escriben igualmente con su alteración: `3b Eb4 G4`. |
| `\|` | Barra de compás |
| `(G4 A4 B4)` | Ligadura |

Quedan bien entre 4 y 12 notas, de `B3` a `C6`.

### Que la web se abra en el mismo idioma

Si la web tiene una dirección por idioma, usa las dos en `url`. Si guarda el idioma en `localStorage`, indica la clave:

- Guarda `es` tal cual: `"idioma": { "clave": "armadurak-lang" }`
- Lo guarda con `JSON.stringify`: `"idioma": { "clave": "kuatriadak-lang", "formato": "json" }`
- Es un campo dentro de un objeto: `"idioma": { "clave": "bitarte-katea-config-v2", "campo": "lang" }`

Solo funciona con webs que están en `urtziiraizoz83.github.io`.

Para enlazar al portal directamente en castellano: `…/?lang=es`.

## Si algo falla

Si `webs.json` tiene un error (casi siempre una coma que falta o sobra), el portal lo avisa y suele indicar dónde está.

Para verlo en tu ordenador no basta con abrir `index.html` con doble clic: usa Go Live en VS Code, o `python3 -m http.server` en esta carpeta y abre `http://localhost:8000`.

## Licencias

Old Standard TT, Alegreya Sans y Bravura (símbolos musicales): SIL Open Font License, textos en `fonts/`.
# musika-ataria
