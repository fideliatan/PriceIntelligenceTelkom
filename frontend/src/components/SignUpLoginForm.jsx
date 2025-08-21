import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUpLoginForm.css";

const wilayahOptions = {
  "Telkom Regional I – Sumatera": [
    "Witel Aceh","Witel Riau","Witel Sumbagsel","Witel Sumbar Jambi","Witel Lampung Bengkulu","Witel Sumut"
  ],
  "Telkom Regional II – Jakarta & Jabar": [
    "Witel Jakarta Inner","Witel Jakarta Centrum","Witel Jakarta Outer","Witel Banten","Witel Priangan Barat","Witel Bekasi Karawang","Witel Bandung","Witel Priangan Timur"
  ],
  "Telkom Regional III – Jateng, Jatim & Balnus": [
    "Witel Semarang Jateng Utara","Witel Yogya Jateng Timur","Witel Bali","Witel Jatim Barat","Witel Nusa Tenggara","Witel Jawa Timur","Witel Suramadu"
  ],
  "Telkom Regional IV– Kalimantan": [
    "Witel Kaltimtara","Witel Balikpapan","Witel Kalselteng","Witel Kalbar"
  ],
  "Telkom Regional V – KTI": [
    "Witel Sulbagsel","Witel Sulbagteng","Witel Sumalut","Witel Papua","Witel Papua Barat"
  ]
};

export default function SignUpLoginForm() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [formData, setFormData] = useState({
    nama: "", email: "", telepon: "", regional: "", wilayah: "",
    password: "", confirmPassword: ""
  });
  const [isFormValid, setIsFormValid] = useState(false);

  const emailValid = formData.email.endsWith("@gmail.com");
  const passwordValid = /[A-Z]/.test(formData.password) && /[0-9]/.test(formData.password);
  const passwordsMatch = formData.password === formData.confirmPassword;

  const handleChange = e => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  useEffect(() => {
    setIsFormValid(isLogin
      ? emailValid && passwordValid
      : formData.nama && emailValid && formData.telepon && formData.regional && formData.wilayah &&
        passwordValid && passwordsMatch
    );
  }, [formData, isLogin]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!isLogin && !passwordsMatch) return alert("Password tidak sama");

    const url = `http://localhost:5000/${isLogin ? "login" : "signup"}`;
    const body = isLogin
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const res = await fetch(url, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        if (isLogin) {
          localStorage.setItem("authToken", data.token);
          localStorage.setItem("nama", data.user.nama);
          console.log("Token:", data.token);
          console.log("User:", data.user);
          navigate("/profile");
        } else setIsLogin(true);
      }
    } catch {
      alert("Terjadi kesalahan pada server");
    }
  };

  const getInputClass = (field, extra=false) => {
    const val = formData[field];
    const invalid = !val || (field==="email"&&!emailValid) || (field==="password"&&!passwordValid) || (field==="confirmPassword"&&!passwordsMatch);
    return `input-field${invalid&&extra?" invalid":""}`;
  };

  return (
    <div className="signup-login-background" style={{ backgroundImage: "url('/Background.png')" }}>
      <div className="logo-container">
        <img src="/Telkom_Indonesia_2013.svg.png" alt="Telkom" style={{ height: 45 }} />
        <img src="/Logo_BUMN_Untuk_Indonesia_2020.svg.png" alt="BUMN" style={{ height: 28 }} />
      </div>

      <div className="form-container">
        <h2 className="form-header">Welcome Account Manager !<br />{isLogin ? "Login" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit} className="signup-login-form">
          {!isLogin && <>
            <input type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} required className={getInputClass("nama", true)} />
            <input type="text" name="telepon" placeholder="Nomor Telepon" value={formData.telepon} onChange={handleChange} required className={getInputClass("telepon", true)} />
            <select name="regional" value={formData.regional} onChange={e => {handleChange(e); setFormData(p=>({...p,wilayah:""}))}} required className="input-field">
              <option value="">Pilih Regional</option>
              {Object.keys(wilayahOptions).map(r => <option key={r}>{r}</option>)}
            </select>
            <select name="wilayah" value={formData.wilayah} onChange={handleChange} required disabled={!formData.regional} className={getInputClass("wilayah", true)}>
              <option value="">Pilih Wilayah Telkom</option>
              {formData.regional && wilayahOptions[formData.regional].map(w => <option key={w}>{w}</option>)}
            </select>
          </>}

          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className={getInputClass("email", true)} />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required className={getInputClass("password", true)} />
          {!isLogin && <input type="password" name="confirmPassword" placeholder="Konfirmasi Password" value={formData.confirmPassword} onChange={handleChange} required className={getInputClass("confirmPassword", true)} />}
          {!isLogin && <small className="password-hint">* Password harus mengandung minimal 1 huruf kapital dan 1 angka</small>}

          <button type="submit" disabled={!isFormValid}
            className="submit-button"
            style={{backgroundColor: hovered?"#ff1a1a":"#d50000", opacity: isFormValid?1:0.6, cursor: isFormValid?"pointer":"not-allowed"}}
            onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="toggle-text">
          {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
          <button onClick={()=>setIsLogin(!isLogin)} className="toggle-button">
            {isLogin ? "Daftar" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
