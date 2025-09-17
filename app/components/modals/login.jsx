"use client";
import Loading from "@/app/loading";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Login({ showLogin, setShowLogin, handleSignUpButton }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showLoggedIn, setShowLoggedIn] = useState(false);
  const router = useRouter();
  const path = usePathname();

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const { signIn } = await import("next-auth/react");

    if (!email || !password) {
      setError("Please fill out all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (!res || res.error || !res.ok) {
        setLoading(false);
        setError("Incorrect credentials");
        return;
      }
      resetForm();
      setLoading(false);
      setShowLoggedIn(true);
      path === "/" ? router.replace("/profile") : null;
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  return (
    <div className={`modal-container login ${showLogin ? "show" : ""} ${error ? "error" : ""}`}>
      <button
        className="exit-button"
        onClick={() => {
          setShowLogin(false);
          resetForm();
        }}
      >
        X
      </button>

      <img
        src="/logo2.png"
        alt="Logo"
      />
      <p className="cred-label">Login</p>
      {!showLoggedIn && !loading && (
        <form
          className="input-container"
          onSubmit={handleSubmit}
        >
          <label htmlFor="emailInput">Email:</label>
          <input
            id="emailInput"
            onChange={e => {
              setEmail(e.target.value.toLowerCase().replace(/\s+$/, ""));
              setError("");
            }}
            type="email"
            placeholder=""
            value={email}
          />
          <label htmlFor="password">Password:</label>
          <input
            id="passInput"
            onChange={e => {
              setPassword(e.target.value);
              setError("");
            }}
            type="password"
            placeholder=""
            value={password}
          />
          {error && <div className="bg-red-500 text-white w-auto text-sm py-3 px-3 rounded-md mt-2 text-center error">{error}</div>}
          <div className="orange-buttons">
            <button
            type="button"
              className="default-button"
              onClick={e => {
                handleSignUpButton(e);
                resetForm();
              }}
            >
              Register
            </button>
            <button className="orange-button">Log In</button>
          </div>
        </form>
      )}
      {loading ? (
        <div className="loading-modal">
          <Loading />
        </div>
      ) : null}
      {showLoggedIn && !loading && (
        <div className="logged-in-msg-cont">
          <p className="logged-in-msg">You have been logged in!</p>
          <button
            className="orange-button ok"
            onClick={() => {
              setShowLogin(false);
            }}
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}
