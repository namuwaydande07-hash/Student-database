import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getDatabase,
    ref,
    push,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyAc3-b3Tr306kYEXsqQp87MleTwhWgwS90",
    authDomain: "database-4ed9b.firebaseapp.com",
    databaseURL: "https://database-4ed9b-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "database-4ed9b",
    storageBucket: "database-4ed9b.firebasestorage.app",
    messagingSenderId: "225013505325",
    appId: "1:225013505325:web:d37e898ed06285f9cb47a4"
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