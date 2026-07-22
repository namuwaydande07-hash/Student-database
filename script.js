// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getDatabase,
    ref,
    push,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBzHYlVRTwEFVCx8FN52jfxEYAE-fMUIOU",
    authDomain: "scholarship-management-web.firebaseapp.com",
    databaseURL: "https://scholarship-management-web-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "scholarship-management-web",
    storageBucket: "scholarship-management-web.firebasestorage.app",
    messagingSenderId: "161728013187",
    appId: "1:161728013187:web:b9d3ab05607e9a4de20cb6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ==========================
// Save Data
// ==========================
window.saveData = async function () {

    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobNo = document.getElementById("mobNo").value.trim();
    const city = document.getElementById("city").value.trim();

    if (!name || !age || !email || !mobNo || !city) {
        alert("Please fill all fields.");
        return;
    }

    try {

        const studentRef = ref(db, "Students");

        await push(studentRef, {
            name,
            age,
            email,
            mobNo,
            city
        });

        alert("Data Saved Successfully");

        document.getElementById("name").value = "";
        document.getElementById("age").value = "";
        document.getElementById("email").value = "";
        document.getElementById("mobNo").value = "";
        document.getElementById("city").value = "";

    } catch (err) {
        console.error(err);
        alert(err.message);
    }
};

// ==========================
// Load Data
// ==========================
window.loadData = function () {

    const studentRef = ref(db, "Students");

    onValue(studentRef, (snapshot) => {

        let output = "";

        if (!snapshot.exists()) {
            output = "<h3>No Data Found</h3>";
        } else {

            snapshot.forEach((childSnapshot) => {

                const data = childSnapshot.val();

                output += `
                    <div style="border:1px solid #ccc;padding:10px;margin:10px;border-radius:8px;">
                        <p><strong>Name:</strong> ${data.name}</p>
                        <p><strong>Age:</strong> ${data.age}</p>
                        <p><strong>Email:</strong> ${data.email}</p>
                        <p><strong>Mobile No:</strong> ${data.mobNo}</p>
                        <p><strong>City:</strong> ${data.city}</p>
                    </div>
                `;
            });
        }

        document.getElementById("output").innerHTML = output;

    }, (error) => {
        console.error(error);
        alert(error.message);
    });
};

// Automatically load data when page opens
window.onload = function () {
    loadData();
};
