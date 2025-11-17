// models/product.model.js
import { collection, getDocs, getDoc, doc, addDoc, deleteDoc } from "firebase/firestore";

import { db } from "../config/firebase.js";

const COLLECTION_NAME = "products";

export const getAllProducts = async () => {
    const productsRef = collection(db, COLLECTION_NAME);
    const snapshot = await getDocs(productsRef);

    return snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
    }));
};

export const getProductById = async (id) => {
    const docRef = doc(db, COLLECTION_NAME, id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data(),
    };
};

export const createProduct = async (productData) => {
    const productsRef = collection(db, COLLECTION_NAME);
    const docRef = await addDoc(productsRef, productData);

    const createdDoc = await getDoc(docRef);

    return {
        id: createdDoc.id,
        ...createdDoc.data(),
    };
};

export const updateProduct = async (id, productData) => {
    const docRef = doc(db, COLLECTION_NAME, id);
    await setDoc(docRef, productData, { merge: false }); // reemplaza todo
    return { id, ...productData };
};

export const patchProduct = async (id, productData) => {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, productData); // solo cambia lo enviado
    return { id, ...productData };
};

export const deleteProduct = async (id) => {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
    return true;
};
