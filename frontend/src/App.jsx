import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SignUpLoginForm from "./components/SignUpLoginForm";
import MyProfile from "./components/MyProfile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignUpLoginForm />} />
        <Route path="/profile" element={<MyProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
