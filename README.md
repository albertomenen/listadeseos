# Amigo invisible 🎄

Página navideña para que cada persona del grupo apunte su lista de deseos y su presupuesto.
Los datos se guardan en Firebase (Firestore) y todo el grupo ve lo mismo en tiempo real.

- `index.html` – la página
- `firebase.js` – conexión con Firestore
- `config.js` – configuración del proyecto de Firebase
- `firestore.rules` – reglas de seguridad
- `artifact/` – versión para Claude (no se publica)

## Publicación

La página está en https://lista-amigo-invisible-26.web.app (Firebase Hosting, proyecto `lista-amigo-invisible-26`).

Para publicar cambios: `firebase deploy`

## Ojo

Cualquiera con el enlace puede añadir, cambiar o borrar listas: está pensado para un grupo de confianza.
Las reglas solo impiden que se guarden datos con una forma rara o demasiado grandes.
