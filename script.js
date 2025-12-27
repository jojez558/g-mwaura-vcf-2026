// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getCountFromServer
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// REPLACE WITH YOUR FIREBASE CONFIG

const firebaseConfig = {
  apiKey: "AIzaSyCaXN_YszzzEKedVR7oQ1mNIFORVszaRxo",
  authDomain: "gmwaura-vcf-2026.firebaseapp.com",
  projectId: "gmwaura-vcf-2026",
  storageBucket: "gmwaura-vcf-2026.firebasestorage.app",
  messagingSenderId: "356934812466",
  appId: "1:356934812466:web:ced04dcdb664e54d744d2b",
  measurementId: "G-VP5HPNE3JT"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const form = document.getElementById("contactForm");
const currentCount = document.getElementById("currentCount");
const statusText = document.getElementById("status");

// update live count
async function loadCount() {
  const coll = collection(db, "contacts2026");
  const snapshot = await getCountFromServer(coll);
  currentCount.textContent = snapshot.data().count;
}

loadCount();

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("fullname").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const agree = document.getElementById("agree").checked;

  if (!agree) {
    alert("You must agree to the terms first.");
    return;
  }

  if (phone.length < 7) {
    alert("Enter a valid phone number");
    return;
  }

  await addDoc(collection(db, "contacts2026"), {
    name,
    phone,
    time: new Date()
  });

  statusText.classList.remove("hidden");
  form.reset();
  loadCount();
});
