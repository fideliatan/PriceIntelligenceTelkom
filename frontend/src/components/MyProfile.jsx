import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./MyProfile.css";

const InputField = ({ label, type="text", placeholder, value, onChange, editable, name }) => (
  <div className="form-group">
    <label>{label}</label>
    <div className="input-edit">
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {editable && <button className="icon-btn">✏️</button>}
    </div>
  </div>
);

const PasswordField = ({ label, placeholder, show, setShow, note = "" }) => (
  <div className="form-group">
    <label>{label}</label>
    <div className={note ? "input-with-note" : "input-edit"}>
      <div className="input-edit">
        <input type={show ? "text" : "password"} placeholder={placeholder} />
        <button
          className="icon-btn"
          type="button"
          onClick={() => setShow(!show)}
        >
          {show ? "🙈" : "👁"}
        </button>
      </div>
      {note && <small>{note}</small>}
    </div>
  </div>
);

const MyProfile = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userData, setUserData] = useState({ username: "", email: "", telepon: "", regional: "", wilayah: "", password: ""});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("authToken");
      if (!token) {
        navigate("/");
        return;
      }
      try {
        const res = await fetch("http://localhost:5000/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (!res.ok) {
          console.error("Failed to fetch profile:", res.status);
          return; // ❌ don’t immediately navigate back
        }

        const data = await res.json();
        if (data?.email) {
          setUserData({
            username: data.email.split("@")[0],
            email: data.email,
            telepon: data.telepon,
            regional: data.regional,
            wilayah: data.wilayah,
            password: ""
          });
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/");
  };

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  return (
    <div
      className={`profile-container ${sidebarOpen ? "" : "sidebar-collapsed"}`}
      style={{ backgroundImage: `url("/Background2.png")` }}
    >
      <Sidebar
        sidebarOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className={`main-content ${sidebarOpen ? "sidebar-open" : "sidebar-collapsed"}`}>
        <div className="logos">
          <img src="/Telkom_Indonesia_2013.svg.png" alt="Telkom Indonesia" className="logo" />
          <img src="/Logo_BUMN_Untuk_Indonesia_2020.svg.png" alt="BUMN" className="logo bumn" />
        </div>

        <div className="frame-box">
          <div className="title-container">
            <h2 className="title">Profil Saya</h2>
            <div className="title-underline"></div>
          </div>

          <div className="profile-form">
            <InputField label="Username" name="username" placeholder="Username" value={userData.username} onChange={handleChange} editable />
            <InputField label="Email" type="email" name="email" placeholder="Email" value={userData.email} onChange={handleChange} editable />
            <InputField label="Nomor Telepon" name="telepon" placeholder="Nomor Telepon" value={userData.telepon} onChange={handleChange} editable />
            <InputField label="Regional" name="regional" placeholder="Regional" value={userData.regional} onChange={handleChange} editable />
            <InputField label="Wilayah Telkom" name="wilayah" placeholder="Wilayah Telkom" value={userData.wilayah} onChange={handleChange} editable />
            <hr className="section-divider" />

            <PasswordField label="Kata Sandi" placeholder="Kata Sandi" show={showPassword} setShow={setShowPassword} />
            <PasswordField
              label="Kata Sandi Baru"
              placeholder="Kata Sandi Baru"
              show={showNewPassword}
              setShow={setShowNewPassword}
              note="*Kata sandi baru harus lebih dari 8 karakter, 1 huruf kapital dan 1 angka"
            />
            <PasswordField
              label="Konfirmasi Kata Sandi Baru"
              placeholder="Konfirmasi Kata Sandi Baru"
              show={showConfirmPassword}
              setShow={setShowConfirmPassword}
            />
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
      </main>
    </div>
  );
};

export default MyProfile;
