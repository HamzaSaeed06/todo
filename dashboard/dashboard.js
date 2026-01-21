import { auth, signOut, onAuthStateChanged } from "../src/firebase.js";

onAuthStateChanged(auth, (user) => {
  console.log(user.uid);
  if (!user) window.location.href = "../auth/login.html";
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "../auth/login.html";
});
