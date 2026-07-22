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
    appId: "1:161728013187:web:b9d3ab05607e9a4de20cb6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Save Data
window.saveData = async function() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let mobNo = document.getElementById("mobNo").value;
    let city = document.getElementById("city").value;

    try {

        const studentRef = ref(db, "Students");

        await push(studentRef, {
            name: name,
            age: age,
            email: email,
            mobNo: mobNo,
            city: city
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

// Load Data
window.loadData = function() {

    const studentRef = ref(db, "Students");

    onValue(studentRef, (snapshot) => {

        let output = "";

        snapshot.forEach((child) => {

            let data = child.val();

            output += `
        <p>
          <b>Name:</b> ${data.name}<br>
          <b>Age:</b> ${data.age}<br>
          <b>Email:</b> ${data.email}<br>
          <b>Mobile No.:</b> ${data.mobNo}<br>
          <b>City:</b> ${data.city}<br>
        </p>
        <hr>
      `;
        });

        document.getElementById("output").innerHTML = output;
    });
};
