import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, where, getCountFromServer } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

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
const modal = document.getElementById("successModal");
const modalText = document.getElementById("successText");
const audio = document.getElementById("successAudio");

// Live counter
async function loadCount() {
  const coll = collection(db, "contacts2026");
  const snapshot = await getCountFromServer(coll);
  currentCount.textContent = snapshot.data().count;
}
loadCount();

// Close modal
window.closeModal = () => {
  modal.classList.remove("show");
  modal.classList.add("hidden");
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("fullname").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const agree = document.getElementById("agree").checked;

  if (!agree) {
    alert("You must agree to the terms first.");
    return;
  }

  // Check duplicates
  const collRef = collection(db, "contacts2026");
  const q = query(collRef, where("phone", "==", phone));
  const qSnap = await getDocs(q);
  if (!qSnap.empty) {
    alert("This number is already saved!");
    return;
  }

  // Save contact
  await addDoc(collRef, { name, phone, time: new Date() });

  // Show success modal + play audio
  modalText.textContent = `Thank you ${name}! Your contact has been saved.`;
  modal.classList.remove("hidden");
  setTimeout(() => modal.classList.add("show"), 50);
  audio.play();

  form.reset();
  loadCount();
});
