// import {
//   auth,
//   db,
//   GoogleAuthProvider,
//   GithubAuthProvider,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   fetchSignInMethodsForEmail,
//   doc,
//   setDoc,
//   getDoc,
// } from "../src/firebase.js";

// /* ================= ELEMENTS ================= */
// const signupBtn = document.getElementById("signupBtn");
// const loginBtn  = document.getElementById("loginBtn");
// const googleBtn = document.getElementById("googleBtn");
// const githubBtn = document.getElementById("githubBtn");

// /* ================= HELPERS ================= */
// async function saveUserToFirestore(user, fullName = "") {
//   const ref = doc(db, "users", user.uid);
//   const snap = await getDoc(ref);

//   if (!snap.exists()) {
//     await setDoc(ref, {
//       fullname: fullName || user.displayName || "",
//       email: user.email,
//       provider: user.providerData[0].providerId, // 🔐 store provider
//       role: "user",
//       createdAt: Date.now(),
//     });
//   }
// }

// function showLoader(btn, text) {
//   btn.disabled = true;
//   btn.innerHTML = `<p class='m-0'>Logging in</p>
//   <svg class='loader' viewBox='25 25 50 50' width='20' height='20'>
//     <circle r='20' cy='50' cx='50'></circle>
//   </svg>`;
// }

// function resetBtn(btn, text) {
//   btn.disabled = false;
//   btn.innerHTML = text;
// }

// /* ================= EMAIL SIGNUP ================= */
// signupBtn?.addEventListener("click", async () => {
//   const email    = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value;
//   const fullName = document.getElementById("fullName").value.trim();

//   try {
//     showLoader(signupBtn, "Creating Account");

//     const methods = await fetchSignInMethodsForEmail(auth, email);

//     // email pehle se kisi provider se hai → block
//     if (methods.length > 0) {
//       resetBtn(signupBtn, "Create Account");
//       return Swal.fire(
//         "Account Exists",
//         "This email is already registered. Please login using the original method.",
//         "info"
//       );
//     }

//     const res = await createUserWithEmailAndPassword(auth, email, password);
//     await saveUserToFirestore(res.user, fullName);

//     window.location.href = "../auth/login.html";
//   } catch (err) {
//     resetBtn(signupBtn, "Create Account");
//     Swal.fire("Error", err.message, "error");
//   }
// });

// /* ================= EMAIL LOGIN ================= */
// loginBtn?.addEventListener("click", async () => {
//   const email    = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value;

//   try {
//     showLoader(loginBtn, "Logging in");

//     const methods = await fetchSignInMethodsForEmail(auth, email);

//     // email kisi aur provider se bana hai
//     if (!methods.includes("password")) {
//       resetBtn(loginBtn, "Login");
//       return Swal.fire(
//         "Wrong Login Method",
//         "This account was created using a different login method.",
//         "error"
//       );
//     }

//     const res = await signInWithEmailAndPassword(auth, email, password);
//     await saveUserToFirestore(res.user);

//     window.location.href = "../dashboard/dashboard.html";
//   } catch (err) {
//     resetBtn(loginBtn, "Login");
//     Swal.fire("Error", err.message, "error");
//   }
// });

// /* ================= GOOGLE LOGIN ================= */
// googleBtn?.addEventListener("click", async () => {
//   const provider = new GoogleAuthProvider();

//   try {
//     const result = await signInWithPopup(auth, provider);
//     const user = result.user;

//     const methods = await fetchSignInMethodsForEmail(auth, user.email);

//     // agar pehle se email/password ya github se bana hai
//     if (!methods.includes("google.com")) {
//       await auth.signOut();
//       return Swal.fire(
//         "Wrong Login Method",
//         "This email is already registered. Please login using the original provider.",
//         "info"
//       );
//     }

//     await saveUserToFirestore(user);
//     window.location.href = "../dashboard/dashboard.html";
//   } catch (err) {
//     if (err.code === "auth/account-exists-with-different-credential") {
//       Swal.fire(
//         "Account Exists",
//         "This email is already registered using another provider.",
//         "info"
//       );
//     } else {
//       Swal.fire("Error", err.message, "error");
//     }
//   }
// });

// /* ================= GITHUB LOGIN ================= */
// githubBtn?.addEventListener("click", async () => {
//   const provider = new GithubAuthProvider();
//   provider.addScope("user:email");

//   try {
//     const result = await signInWithPopup(auth, provider);
//     const user = result.user;

//     const methods = await fetchSignInMethodsForEmail(auth, user.email);

//     if (!methods.includes("github.com")) {
//       await auth.signOut();
//       return Swal.fire(
//         "Wrong Login Method",
//         "This email is already registered. Please login using the original provider.",
//         "info"
//       );
//     }

//     await saveUserToFirestore(user);
//     window.location.href = "../dashboard/dashboard.html";
//   } catch (err) {
//     if (err.code === "auth/account-exists-with-different-credential") {
//       Swal.fire(
//         "Account Exists",
//         "This email is already registered using another provider.",
//         "info"
//       );
//     } else {
//       Swal.fire("Error", err.message, "error");
//     }
//   }
// });

// import { auth, createUserWithEmailAndPassword, fetchSignInMethodsForEmail, doc, setDoc, getDoc } from "./firebase.js";

// document.getElementById("signupBtn")?.addEventListener("click", async () => {
//   const fullName = document.getElementById("fullName").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value;

//   if (!fullName || !email || !password) return alert("Please fill all fields");

//   try {
//     const methods = await fetchSignInMethodsForEmail(auth, email);
//     if (methods.length > 0) return alert("Email already exists. Login instead.");

//     const res = await createUserWithEmailAndPassword(auth, email, password);

//     // Save to Firestore
//     const ref = doc(db, "users", res.user.uid);
//     const snap = await getDoc(ref);
//     if (!snap.exists()) {
//       await setDoc(ref, {
//         fullname: fullName,
//         email: email,
//         provider: res.user.providerData[0].providerId,
//         createdAt: Date.now()
//       });
//     }

//     alert("Account created! Redirecting to login...");
//     window.location.href = "./login.html";

//   } catch (err) {
//     alert(err.message);
//   }
// });

// src/signup.js
// import { auth, db, createUserWithEmailAndPassword, fetchSignInMethodsForEmail,  doc, setDoc, getDoc, serverTimestamp } from "./firebase.js";
// import { continueWith } from "./oauth.js";

// const signupBtn = document.getElementById("signupBtn");
// const googleBtn = document.getElementById("googleBtn");
// const githubBtn = document.getElementById("githubBtn");

// // Save user to Firestore
// async function saveUser(user, fullName = "") {
//   const ref = doc(db, "users", user.uid);
//   const snap = await getDoc(ref);
//   if (!snap.exists()) {
//     await setDoc(ref, {
//       fullname: fullName || user.displayName || "",
//       email: user.email,
//       provider: user.providerData.map(p => p.providerId),
//       createdAt: serverTimestamp()
//     });
//   }
// }

// // Email/password signup
// signupBtn?.addEventListener("click", async () => {
//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value;
//   const fullName = document.getElementById("fullName").value.trim();

//   if (!email || !password || !fullName) return alert("Fill all fields");

//   try {
//     const methods = await fetchSignInMethodsForEmail(auth, email);
//     if (methods.length) return alert(`Email exists. Login using: ${methods.join(", ")}`);

//     const res = await createUserWithEmailAndPassword(auth, email, password);
//     await saveUser(res.user, fullName);
//     window.location.href = "./login.html";

//   } catch (err) {
//     alert(err.message);
//   }
// });

// // OAuth signup
// googleBtn?.addEventListener("click", async () => {
//   const user = await continueWith("google");
//   if (user) await saveUser(user);
//   if (user) window.location.href = "../dashboard/dashboard.html";
// });

// githubBtn?.addEventListener("click", async () => {
//   const user = await continueWith("github");
//   if (user) await saveUser(user);
//   if (user) window.location.href = "../dashboard/dashboard.html";
// });

import {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  doc,
  setDoc,
} from "../src/firebase.js";

import { showLoader, resetBtn } from "./ui.js";

// Providers
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

// Buttons
const signupBtn = document.getElementById("signupBtn");
const googleBtn = document.getElementById("googleBtn");
const githubBtn = document.getElementById("githubBtn");

/* =======================
   Error Handling Map
======================= */
const errorMap = {
  "auth/email-already-in-use": {
    message: "This email is already registered",
    type: "error",
  },
  "auth/invalid-email": { message: "Invalid email address", type: "error" },
  "auth/weak-password": {
    message: "Password should be at least 6 characters",
    type: "error",
  },
  "auth/popup-closed-by-user": {
    message: "Popup closed before completing sign-in",
    type: "warning",
  },
  "auth/cancelled-popup-request": {
    message: "Another popup is already open",
    type: "warning",
  },
  "auth/account-exists-with-different-credential": {
    message: "This email exists. Login first using the original provider",
    type: "info",
  },
  "auth/too-many-requests": {
    message: "Too many attempts. Try again later",
    type: "warning",
  },
};

/* ================= Swall Wrapper ================= */
function handleError(err) {
  const code = err.code || "unknown";
  const { message, type } = errorMap[code] || {
    message: err.message || "Something went wrong",
    type: "error",
  };

  Swal.fire({ icon: type, title: "Oops!", text: message });
  return { code, message, type };
}

/* ================= EMAIL SIGNUP ================= */
signupBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password)
    return Swal.fire("Error", "All fields are required", "error");

  try {
    showLoader(signupBtn, "Creating account...");

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredential.user;

    // Firestore me save
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      provider: "password",
      createdAt: Date.now(),
    });

    Swal.fire("Success", "Account created successfully!", "success").then(
      () => {
        window.location.href = "../dashboard/dashboard.html";
      },
    );
  } catch (err) {
    handleError(err);
  } finally {
    resetBtn(signupBtn, "Create Account");
  }
});

/* ================= GOOGLE SIGNUP ================= */
googleBtn.addEventListener("click", async () => {
  try {
    showLoader(googleBtn, "Signing in with Google...");

    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Firestore me save
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      provider: "google",
      createdAt: Date.now(),
    });

    Swal.fire("Success", "Signed in with Google!", "success").then(() => {
      window.location.href = "../dashboard/dashboard.html";
    });
  } catch (err) {
    handleError(err);
  } finally {
    resetBtn(googleBtn, "Sign up with Google");
  }
});

/* ================= GITHUB SIGNUP ================= */
githubBtn.addEventListener("click", async () => {
  try {
    showLoader(githubBtn, "Signing in with GitHub...");

    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;

    // Firestore me save
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      provider: "github",
      createdAt: Date.now(),
    });

    Swal.fire("Success", "Signed in with GitHub!", "success").then(() => {
      window.location.href = "../dashboard/dashboard.html";
    });
  } catch (err) {
    handleError(err);
  } finally {
    resetBtn(githubBtn, "Sign up with GitHub");
  }
});
