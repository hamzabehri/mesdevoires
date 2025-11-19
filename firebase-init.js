// ===============================
// 🔥 Firebase SDK v10 (Modular)
// ===============================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    doc,
    setDoc,
    getDoc,
    query,
    where
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-storage.js";


// ===============================
// 🔧 Firebase Configuration
// ===============================
const firebaseConfig = {
  apiKey: "AIzaSyCzNqCBwqUbRtMpaN9VfrHaBqj-V3nUIGE",
  authDomain: "madame-fatma-project.firebaseapp.com",
  projectId: "madame-fatma-project",
  storageBucket: "madame-fatma-project.appspot.com",   // ✅ تم إصلاحه
  messagingSenderId: "67619861030",
  appId: "1:67619861030:web:62a967c8a2e356b35e6ce7",
  measurementId: "G-9SL83Q129N"
};

// ===============================
// 🚀 Initialize Firebase
// ===============================
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);


// ===============================
// 📤 رفع الملفات إلى Firebase Storage
// ===============================
export async function uploadFile(file, year, subject, title) {
    try {
        const filePath = `${year}/${subject}/${title}_${file.name}`;
        const storageRef = ref(storage, filePath);

        await uploadBytes(storageRef, file);

        const url = await getDownloadURL(storageRef);
        return url; // ⬅ الرابط النهائي للتحميل
    } catch (err) {
        console.error("❌ خطأ أثناء رفع الملف:", err);
        return null;
    }
}


// ===============================
// 📝 حفظ بيانات الملف في Firestore
// ===============================
export async function saveContentInfo(url, year, subject, title, uploader) {
    try {
        await addDoc(collection(db, "contents"), {
            title,
            year,
            subject,
            url,
            uploader,
            createdAt: new Date()
        });

        return true;
    } catch (err) {
        console.error("❌ خطأ أثناء حفظ البيانات:", err);
        return false;
    }
}


// ===============================
// 🔐 تسجيل الدخول للمعلم أو التلميذ
// ===============================
export async function login(email, password) {
    return await signInWithEmailAndPassword(auth, email, password);
}

// ===============================
// 🚪 تسجيل الخروج
// ===============================
export async function logout() {
    return await signOut(auth);
}
