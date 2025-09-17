"use client";

import Loading from "@/app/loading";
import TestFieldsUserReg from "@/app/tools/testFieldsUserReg";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Register({ showRegister, setShowRegister, handleLogInButton }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showRegistered, setShowRegistered] = useState(false);
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setError("");
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!TestFieldsUserReg(username, email, password, confirmPassword, setError)) {
      return;
    }
    const userId = uuidv4();
    setLoading(true);

    try {
      const resUserExists = await fetch("/api/users/userExists", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      });

      const { user } = await resUserExists.json();

      if (user) {
        setLoading(false);
        setError("Email is already in use for another user");
        return;
      }

      const res = await fetch("/api/users/userAdd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          username,
          email,
          password,
        }),
      });
      if (!res.ok) {
        setError("Registration failed. Please try again later.");
        setLoading(false);
        return;
      }

      resetForm();
      setLoading(false);
      setShowRegistered(true);
    } catch (error) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
      console.log(error);
    }
  };

  return (
    <div className={`modal-container register ${showRegister ? "show" : ""} ${error ? "error" : ""}`}>
      <button
        className="exit-button"
        onClick={() => {
          setShowRegister(false);
          resetForm();
        }}
      >
        X
      </button>
      <img
        src="/logo2.png"
        alt="Logo"
      />
      <p className="cred-label">Register</p>
      {!showRegistered && !loading && (
        <form
          className="input-container"
          onSubmit={handleSubmit}
        >
          <label htmlFor="username">Full name:</label>
          <input
            onFocus={() => setError("")}
            id="username"
            type="text"
            placeholder=""
            onChange={e => {
              setUsername(e.target.value);
              setError("");
            }}
            value={username}
          />
          <label htmlFor="email">Email:</label>
          <input
            onFocus={() => setError("")}
            id="email"
            type="email"
            placeholder=""
            onChange={e => {
              setEmail(e.target.value);
              setError("");
            }}
            value={email}
          />
          <label htmlFor="password">Password:</label>
          <input
            onFocus={() => setError("")}
            id="password"
            type="password"
            placeholder=""
            onChange={e => {
              setPassword(e.target.value);
              setError("");
            }}
            value={password}
          />
          <label htmlFor="confirm-password">Confirm password:</label>
          <input
            onFocus={() => setError("")}
            id="confirm-password"
            type="password"
            placeholder=""
            onChange={e => {
              setConfirmPassword(e.target.value);
              setError("");
            }}
            value={confirmPassword}
          />
          {error && <div className="bg-red-500 text-white w-auto text-sm py-2 px-3 rounded-md mt-2 text-center">{error}</div>}
          <div className="orange-buttons">
            <button
              className="default-button"
              onClick={e => {
                handleLogInButton(e);
                resetForm();
              }}
            >
              Log In
            </button>
            <button className="orange-button">Register</button>
          </div>
        </form>
      )}
      {loading ? (
        <div className="loading-modal">
          <Loading />
        </div>
      ) : null}
      {showRegistered && !loading && (
        <div className="logged-in-msg-cont">
          <p className="logged-in-msg reg">You have been registered!</p>
          <button
            type="button"
            className="orange-button ok"
            onClick={() => {
              setShowRegistered(false);
              handleLogInButton();
            }}
          >
            Log In
          </button>
        </div>
      )}
    </div>
  );
}
