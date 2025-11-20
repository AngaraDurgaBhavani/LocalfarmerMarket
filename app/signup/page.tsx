
'use client';
import { useRouter } from "next/navigation"
import React, { useState } from "react";

export default function LoginForm() {
  const router = useRouter();

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setIsLoading(true);

    if (!isLoginMode && formData.password.length < 10) {
      setMessage("Password must be at least 10 characters long.");
      setIsLoading(false);
      return;
    }

    if (!isLoginMode && formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      setIsLoading(false);
      return;
    }


    const endpoint = isLoginMode
      ? formData.role === "admin"
        ? "/api/admin/signin"
        : "/api/user/signin"
      : formData.role === "admin"
        ? "/api/admin/signup"
        : "/api/user/signup";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }),
      });

      const data = await res.json();


      setMessage(data.message || (isLoginMode ? "Login successful!" : "Signup complete!"));


if (isLoginMode) {
  if (formData.role === "admin") {
    router.push("/admindashboard");
  } else {
    router.push("/products");
  }
}

    } catch (err) {
      console.error(err);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-[url('/le1.jpg')] bg-cover">
      <div className="w-[430px]  p-8 rounded-2xl shadow-lg bg-white/10 backdrop-filter backdrop-blur-lg bg-opacity-10  ">

        <div className="flex justify-center mb-4">
          <h2 className="text-3xl font-semibold text-center text-gray-100">
            {isLoginMode ? "Login" : "Sign Up"}
          </h2>
        </div>

        <div className="relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden">
          <button
            type="button"
            className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? "text-white" : "text-gray-100"
              }`}
            onClick={() => setIsLoginMode(true)}
          >
            Login
          </button>
          <button
            type="button"
            className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? "text-white" : "text-gray-100"
              }`}
            onClick={() => setIsLoginMode(false)}
          >
            Signup
          </button>
          <div
            className={`absolute top-0 h-full w-1/2 rounded-full bg-white/35  transition-all ${isLoginMode ? "left-0" : "left-1/2"
              }`}
          ></div>
        </div>


        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginMode && (
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-900 placeholder-gray-400 text-white"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-900 placeholder-gray-400 text-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-900 placeholder-gray-400 text-white"
          />

          {!isLoginMode && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-green-900 placeholder-gray-400 text-white"
            />
          )}


          <div>
            <label className="block mb-1 text-base text-gray-600">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border rounded-md p-2  border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-900 text-gray-700 bg-white/20  backdrop-filter backdrop-blur-lg bg-opacity-10"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {isLoginMode && (
            <div className="text-right">
              <a href="#" className="text-cyan-600 hover:underline">
                Forgot password?
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full p-3 rounded-full text-lg font-medium text-white bg-white/20  backdrop-filter backdrop-blur-lg bg-opacity-10  hover:opacity-90 transition ${isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
          >
            {isLoading ? "Processing..." : isLoginMode ? "Login" : "Signup"}
          </button>

          {message && (
            <p className="text-center text-base text-red-500 mt-2">{message}</p>
          )}

          <p className="text-center text-gray-600">
            {isLoginMode
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsLoginMode(!isLoginMode);
                setMessage("");
              }}
              className="text-cyan-600 hover:underline"
            >
              {isLoginMode ? "Signup now" : "Login"}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}


























