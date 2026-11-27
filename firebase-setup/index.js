// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import {
    getDatabase,
    ref,
    child,
    get,
    push,
    set,
    onValue,
    serverTimestamp,
  } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDO-U_2ofJ_uNx-3QZVDK7ocXvFecy4Mj4",
    authDomain: "gdes-208-demo.firebaseapp.com",
    projectId: "gdes-208-demo",
    storageBucket: "gdes-208-demo.firebasestorage.app",
    messagingSenderId: "1001507912134",
    appId: "1:1001507912134:web:b60dadcfffd0aa7f5cdac7"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const database = getDatabase();

  const comments = ref(database, '/comments');

  console.log(comments);

  onValue(
    comments,
    (snapshot) => {

        const chat = document.getElementById("chat");

        chat.replaceChildren();

        snapshot.forEach(childSnapshot => {

            const childKey = childSnapshot.key;
            const childData = childSnapshot.val();

            console.log(childData.name);

            chat.innerHTML += `<li>
                ${childData.name}: ${childData.comment}
                </li>`;
        });

    }
  )

  const add = document.getElementById("add");

  add.addEventListener("click", function() {

    const name = document.getElementById("name");
    const comment = document.getElementById("comment");

    const newMessage = push(comments);

    set(newMessage, {
        name: name.value,
        comment: comment.value,
        date: serverTimestamp()
    });
  });