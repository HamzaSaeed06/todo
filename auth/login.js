// import {
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   fetchSignInMethodsForEmail,
//   linkWithCredential,
//   GoogleAuthProvider,
//   GithubAuthProvider,
//   auth,
// } from "../src/firebase.js";

// // import { auth } from "./firebase.js";
// import { googleProvider, githubProvider } from "./providers.js";

// /* ======================
//    EMAIL LOGIN
// ====================== */
// export async function loginWithEmail(email, password) {
//   return await signInWithEmailAndPassword(auth, email, password);
// }

// /* ======================
//    GOOGLE LOGIN + LINK
// ====================== */
// export async function loginWithGoogle() {
//   try {
//     return await signInWithPopup(auth, googleProvider);
//   } catch (error) {
//     if (error.code === "auth/account-exists-with-different-credential") {
//       const pendingCred = GoogleAuthProvider.credentialFromError(error);
//       alert("Pehle email & password se login karo");
//       return pendingCred;
//     }
//     throw error;
//   }
// }

// /* ======================
//    GITHUB LOGIN + LINK
// ====================== */
// export async function loginWithGithub() {
//   try {
//     return await signInWithPopup(auth, githubProvider);
//   } catch (error) {
//     if (error.code === "auth/account-exists-with-different-credential") {
//       const pendingCred = GithubAuthProvider.credentialFromError(error);
//       alert("Pehle existing account se login karo");
//       return pendingCred;
//     }
//     throw error;
//   }
// }

// import { auth, signInWithEmailAndPassword, fetchSignInMethodsForEmail } from "./firebase.js";
// import { continueWith } from "./oauth.js";

// document.getElementById("loginBtn")?.addEventListener("click", async () => {
//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value;

//   if (!email || !password) return alert("Please fill all fields");

//   try {
//     const methods = await fetchSignInMethodsForEmail(auth, email);
//     if (!methods.includes("password")) return alert(`Login using: ${methods.join(", ")}`);

//     await signInWithEmailAndPassword(auth, email, password);
//     window.location.href = "./dashboard/dashboard.html";

//   } catch (err) {
//     alert(err.message);
//   }
// });

// document.getElementById("googleBtn")?.addEventListener("click", async () => {
//   const user = await continueWith("google");
//   if (user) window.location.href = "./dashboard/dashboard.html";
// });

// document.getElementById("githubBtn")?.addEventListener("click", async () => {
//   const user = await continueWith("github");
//   if (user) window.location.href = "./dashboard/dashboard.html";
// });

import {
  auth,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
} from "../src/firebase.js";

import { showLoader, resetBtn } from "./ui.js";

const loginBtn = document.getElementById("loginBtn");
const googleBtn = document.getElementById("googleBtn");
const githubBtn = document.getElementById("githubBtn");

/* EMAIL LOGIN */
loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password)
    return Swal.fire("Error", "All fields required", "error");

  try {
    showLoader(loginBtn, "Logging in");
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "../dashboard/dashboard.html";
  } catch (err) {
    Swal.fire("Error", err.message, "error");
  } finally {
    resetBtn(loginBtn, "Login");
  }
});

/* GOOGLE LOGIN */
googleBtn.addEventListener("click", async () => {
  try {
    const googleProvider = new GoogleAuthProvider();
    await signInWithPopup(auth, googleProvider);
    window.location.href = "../dashboard/dashboard.html";
  } catch (err) {
    Swal.fire("Error", err.message, "error");
  }
});

/* GITHUB LOGIN */
githubBtn.addEventListener("click", async () => {
  try {
    const githubProvider = new GithubAuthProvider();
    await signInWithPopup(auth, githubProvider);
    window.location.href = "../dashboard/dashboard.html";
  } catch (err) {
    Swal.fire("Error", err.message, "error");
  }
});
