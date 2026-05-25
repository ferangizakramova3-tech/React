import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../FireBase/FireBase";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleRegister() {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", result.user.uid), {
      email: result.user.email,
      role: "customer",
    });

    navigate("/login");
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <div className="card shadow border-0" style={{ width: "100%", maxWidth: "420px" }}>
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-1">Ro'yxatdan o'tish</h2>
            <p className="text-muted mb-0">Yangi akkaunt yarating</p>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              placeholder="Email kiriting"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control form-control-lg"
              type="email"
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

          <button
            onClick={handleRegister}
            className="btn btn-success btn-lg w-100"
          >
            Register
          </button>

          <button
            onClick={() => navigate("/login")}
            className="btn btn-link w-100 mt-3"
          >
            Akkauntingiz bormi? Kirish
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
