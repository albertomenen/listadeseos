// Conecta la página con Firestore y ofrece una interfaz pequeña:
// db.collection(ruta).onSnapshot(cb, err) y db.doc(ruta).set/update/delete/onSnapshot
import { firebaseConfig } from './config.js';

const V = 'https://www.gstatic.com/firebasejs/10.14.1/';

async function start() {
  if (!firebaseConfig.projectId || !firebaseConfig.apiKey) return null;
  const { initializeApp } = await import(V + 'firebase-app.js');
  const fs = await import(V + 'firebase-firestore.js');
  const store = fs.getFirestore(initializeApp(firebaseConfig));

  const wrapDoc = s => ({ id: s.id, exists: s.exists(), data: () => s.data() });
  return {
    collection: path => ({
      onSnapshot: (cb, err) => fs.onSnapshot(fs.collection(store, path),
        snap => cb({ docs: snap.docs.map(wrapDoc) }), err)
    }),
    doc: path => {
      const ref = fs.doc(store, path);
      return {
        set: data => fs.setDoc(ref, data),
        update: data => fs.updateDoc(ref, data),
        delete: () => fs.deleteDoc(ref),
        onSnapshot: (cb, err) => fs.onSnapshot(ref, s => cb(wrapDoc(s)), err)
      };
    }
  };
}

start().then(db => window.__setDB(db), err => { console.error(err); window.__setDB(null); });
