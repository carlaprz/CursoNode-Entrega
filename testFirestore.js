import { db } from "./config/firebase.js";
import { collection, getDocs } from "firebase/firestore";

try {
    const snap = await getDocs(collection(db, "products"));
    console.log("Firestore conectado! Documentos:", snap.size);
} catch (err) {
    console.error("ERROR FIRESTORE:", err.code, err.message);
}
