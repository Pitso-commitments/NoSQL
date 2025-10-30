import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC0S_3ixW4Diwngm02PCmDbBSdMG2WkKBs",
  authDomain: "myweb-46cb8.firebaseapp.com",
  projectId: "myweb-46cb8",
  storageBucket: "myweb-46cb8.firebasestorage.app",
  messagingSenderId: "524608550037",
  appId: "1:524608550037:web:28cb717186fb49645b179c"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

export default db;