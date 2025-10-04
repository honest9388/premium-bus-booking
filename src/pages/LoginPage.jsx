import React from "react";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { jwtDecode } from "jwt-decode"; // ✅ Named import for ESM

const clientId =
  "1008287945789-9h407huf0spe5r26amuja7nmv6sen8i1.apps.googleusercontent.com";

const LoginPage = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const handleLoginSuccess = (credentialResponse) => {
    try {
      if (!credentialResponse.credential) {
        alert("No credential returned from Google.");
        return;
      }

      // ✅ Decode JWT token
      const decoded = jwtDecode(credentialResponse.credential);

      const userData = {
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
        role: decoded.email === "admin@zamride.com" ? "admin" : "user",
      };

      setUser(userData);

      // Redirect after login
      navigate("/search-trips");
    } catch (error) {
      console.error("Error decoding token:", error);
      alert("Failed to log in. Please try again.");
    }
  };

  const handleLoginError = () => {
    alert("Login failed. Please try again.");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-6">Login / Sign Up</h1>
        <GoogleOAuthProvider clientId={clientId}>
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={handleLoginError}
            useOneTap
          />
        </GoogleOAuthProvider>
      </div>
    </div>
  );
};

export default LoginPage;
