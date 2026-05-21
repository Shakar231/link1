import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {

  getFirestore,
  doc,
  setDoc,
  getDoc,
  onSnapshot

}
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {

  apiKey:
    "AIzaSyBuaVqa3OpM8QLIFYAUzjFUmoMjPBMakzA",

  authDomain:
    "screenshare-dd723.firebaseapp.com",

  projectId:
    "screenshare-dd723"

};

const app =
  initializeApp(
    firebaseConfig
  );

const db =
  getFirestore(app);

export {

  db,
  doc,
  setDoc,
  getDoc,
  onSnapshot

};