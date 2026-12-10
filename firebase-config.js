import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,collection,onSnapshot,doc,setDoc,deleteDoc} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const app=initializeApp({apiKey:"AIzaSyDF9W_E3pNlYMPdvjRK6h0oxGENbS2UpYY",authDomain:"traveloboard-master.firebaseapp.com",projectId:"traveloboard-master",storageBucket:"traveloboard-master.firebasestorage.app",messagingSenderId:"121350312364",appId:"1:121350312364:web:2b9c70d11b2a73a15eaa09"});
const auth=getAuth(app),firestore=getFirestore(app);
const adminUid='kEYAXUQq0HdcqPQ3pb8naOPcNXV2';
const isAdmin=()=>auth.currentUser?.uid===adminUid;
async function uploadImage(file){if(!isAdmin())throw Error('Accès administrateur requis');if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024)throw Error('Image JPG, PNG ou WebP, maximum 5 Mo');const data=new FormData();data.append('file',file);data.append('upload_preset','hotwork_upload');const response=await fetch('https://api.cloudinary.com/v1_1/b1gbrfyv/image/upload',{method:'POST',body:data});const result=await response.json();if(!response.ok||!result.secure_url)throw Error(result.error?.message||'Upload impossible');return result.secure_url}
export {auth,firestore,adminUid,isAdmin,signInWithEmailAndPassword,onAuthStateChanged,signOut,collection,onSnapshot,doc,setDoc,deleteDoc,uploadImage};