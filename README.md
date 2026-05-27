# Motte React Landingpage

## Starten

```bash
npm install
npm run dev
```

Dann im Browser die angezeigte lokale URL öffnen.

## Build für Veröffentlichung

```bash
npm run build
```

Die fertige Website liegt danach im Ordner `dist`.

## Eigene Bilder einfügen

Lege Bilder in den Ordner `public/` und referenziere sie in `src/main.jsx`, z. B.:

```jsx
<img src="/mein-comic.jpg" alt="Comiczeichnung" className="gallery-img" />
```

Dazu kannst du in `src/styles.css` ergänzen:

```css
.gallery-img { width: 100%; height: 100%; object-fit: cover; border-radius: 22px; }
```
