import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { collection, doc, getDocs, query, setDoc, where } from "firebase/firestore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../FireBase/FireBase";

type UserItem = {
  id: string;
  email: string;
  password?: string;
  role: "admin" | "customer";
};

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

async function handleEnter() {
  try {
    setError("");

    const result = await signInWithEmailAndPassword(auth, email, password);
    const userId = result.user.uid;

    const q = query(
      collection(db, "users"),
      where("email", "==", result.user.email)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      await setDoc(doc(db, "users", userId), {
        email: result.user.email,
        role: "customer",
      });

      navigate("/customer");
      return;
    }

    const userData = snapshot.docs[0].data() as UserItem;

    if (userData.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/customer");
    }
  } catch (error) {
    console.error("Login xatolik:", error);
    setError("Email yoki parol noto'g'ri!");
  }
}

async function handleGoogleLogin() {
  try {
    setError("");

    const googleProvider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, googleProvider);

    const userEmail = result.user.email;
    const userId = result.user.uid;

    if (!userEmail) {
      setError("Google email topilmadi");
      return;
    }

    const q = query(
      collection(db, "users"),
      where("email", "==", userEmail)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {

      await setDoc(doc(db, "users", userId), {
        email: userEmail,
        role: "customer",
      });

      navigate("/customer");
      return;
    }

    const userData = snapshot.docs[0].data() as UserItem;

    if (userData.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/customer");
    }
  } catch (error) {
    console.error("Xatolik yuz berdi:", error);
    setError("Google orqali kirishda xatolik yuz berdi");
  }
}

return (
  <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
    <div className="card shadow border-0" style={{ width: "100%", maxWidth: "420px" }}>
      <div className="card-body p-4">
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-1">Kirish</h2>
          <p className="text-muted mb-0">Akkauntingizga kiring</p>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            placeholder="Email kiriting"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-control form-control-lg"
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Parol</label>
          <input
            placeholder="Parol kiriting"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-control form-control-lg"
          />
        </div>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <button onClick={handleEnter} className="btn btn-primary btn-lg w-100">
          Kirish
        </button>

        <div className="d-flex align-items-center my-3">
          <div className=" border-top"></div>
          <span className="px-3 text-muted small">yoki</span>
          <div className=" border-top"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="btn btn-outline-danger btn-lg w-100 d-flex align-items-center justify-content-center gap-2"
        >
          <span className="fw-bold">G</span>
          Google bilan kirish
        </button>
      </div>
    </div>
  </div>
);

}

export default Login;
