# Amigo invisible 🎄

Página navideña para que cada persona del grupo apunte su lista de deseos y su presupuesto.
Los datos se guardan en Firebase (Firestore) y todo el grupo ve lo mismo en tiempo real.

- `index.html` – la página
- `firebase.js` – conexión con Firestore
- `config.js` – **aquí va la configuración de tu proyecto de Firebase**
- `firestore.rules` – reglas de seguridad para pegar en Firebase
- `artifact/` – versión para Claude (no hace falta para GitHub Pages)

## 1. Crear Firebase (unos 10 min, gratis)

1. Entra en https://console.firebase.google.com y pulsa **Crear un proyecto** (puedes desactivar Google Analytics).
2. Menú **Compilación → Firestore Database → Crear base de datos**. Elige una ubicación en Europa (p. ej. `eur3`) y modo **producción**.
3. En la pestaña **Reglas**, borra lo que haya, pega el contenido de `firestore.rules` y pulsa **Publicar**.
4. Ve a **⚙️ Configuración del proyecto → General → Tus apps** y pulsa el icono **</>** (app web). Ponle un nombre y regístrala (sin Hosting).
5. Copia los valores de `firebaseConfig` que te enseña y pégalos en `config.js`.
   Estos valores no son secretos: están pensados para ir en la página; lo que protege los datos son las reglas.

## 2. Activar GitHub Pages

1. GitHub Pages en un repositorio privado necesita GitHub Pro. Con cuenta gratuita, haz el repo público:
   **Settings → General → Danger Zone → Change visibility → Public**.
2. **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, rama `main` (o la rama donde esté esto) y carpeta `/ (root)`. Guarda.
3. En un minuto o dos la página estará en `https://<tu-usuario>.github.io/listadeseos/`. Mándale ese enlace al grupo.

## Ojo

Cualquiera con el enlace puede añadir, cambiar o borrar listas: está pensado para un grupo de confianza.
Las reglas solo impiden que se guarden datos con una forma rara o demasiado grandes.
