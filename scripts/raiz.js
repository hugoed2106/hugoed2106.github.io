import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCM8fjWstKNjL4l4AbG3Z16xiYVl6s-XAA",
    authDomain: "poemas-jg.firebaseapp.com",
    projectId: "poemas-jg",
    storageBucket: "poemas-jg.firebasestorage.app",
    messagingSenderId: "619654028698",
    appId: "1:619654028698:web:2d59e97d07a7efd643ee23"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app, "default");

// Vista previa de los poemas favoritos, desde Firestore.
async function cargarVistasPrevias() {
    const vistas = document.querySelectorAll("[data-poema]");
    try {
        const consulta = query(
            collection(db, "poemas-publicados"),
            where("titulo", "in", ["Marchita", "Bosque Irreal"])
        );
        const snap = await getDocs(consulta);
        const porTitulo = {};
        snap.forEach((doc) => {
            porTitulo[doc.data().titulo] = doc.data().poema || "";
        });
        vistas.forEach((vista) => {
            const texto = porTitulo[vista.dataset.poema] || "";
            vista.textContent = texto
                ? texto.trim().split("\n").filter((linea) => linea.trim()).slice(0, 4).join("\n") + "…"
                : "Vista previa no disponible.";
        });
    } catch {
        vistas.forEach((vista) => {
            vista.textContent = "Vista previa no disponible.";
        });
    }
}

cargarVistasPrevias();
