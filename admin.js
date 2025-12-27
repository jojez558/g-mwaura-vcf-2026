import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔹 Firebase Config same as script.js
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

const table = document.getElementById("contactsTable");
const exportBtn = document.getElementById("exportBtn");

async function loadContacts() {
  const collRef = collection(db, "contacts2026");
  const snapshot = await getDocs(collRef);
  table.innerHTML = "";
  snapshot.forEach(doc => {
    const data = doc.data();
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="border border-gray-500 px-2 py-1">${data.name}</td>
      <td class="border border-gray-500 px-2 py-1">${data.phone}</td>
      <td class="border border-gray-500 px-2 py-1">${new Date(data.time.seconds * 1000).toLocaleString()}</td>
    `;
    table.appendChild(tr);
  });
}
loadContacts();

// Export to CSV
exportBtn.addEventListener("click", () => {
  const rows = [["Name", "Phone", "Time"]];
  table.querySelectorAll("tr").forEach((tr, i) => {
    if (i === 0) return; // skip header
    const cols = tr.querySelectorAll("td");
    rows.push(Array.from(cols).map(td => td.innerText));
  });
  const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "contacts2026.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
