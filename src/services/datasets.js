// src/services/datasets.js
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "@/firebase";

const DATASETS_COLLECTION = "datasets";

// ✅ Save dataset to Firestore
export async function saveDataset(data) {
  try {
    const docRef = await addDoc(collection(db, DATASETS_COLLECTION), {
      createdAt: new Date(),
      data,
    });
    console.log("Dataset saved with ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error saving dataset:", error);
    throw error;
  }
}

// ✅ Fetch datasets from Firestore
export async function fetchDatasets() {
  try {
    const snapshot = await getDocs(collection(db, DATASETS_COLLECTION));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching datasets:", error);
    throw error;
  }
}
