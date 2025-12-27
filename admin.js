import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase config same as script.js
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_APP.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const tableBody = document.querySelector("#contactsTable tbody");
const searchInput = document.getElementById("searchInput");
const exportBtn = document.getElementById("exportBtn");

let contactsData = [];

async function loadContacts() {
  const snapshot = await getDocs(collection(db, "contacts2026"));
  contactsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  displayContacts(contactsData);
}

function displayContacts(data) {
  tableBody.innerHTML = "";
  data.forEach(c => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="p-2 border-b">${c.name}</td>
                    <td class="p-2 border-b">${c.phone}</td>
                    <td class="p-2 border-b">${new Date(c.time.seconds * 1000).toLocaleString()}</td>`;
    tableBody.appendChild(tr);
  });
}

searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  const filtered = contactsData.filter(c => c.name.toLowerCase().includes(term) || c.phone.includes(term));
  displayContacts(filtered);
});

exportBtn.addEventListener("click", () => {
  let csv = "Full Name,Phone,Submitted At\n";
  contactsData.forEach(c => {
    csv += `"${c.name}","${c.phone}","${new Date(c.time.seconds * 1000).toLocaleString()}"\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "contacts2026.csv";
  a.click();
});

loadContacts();
