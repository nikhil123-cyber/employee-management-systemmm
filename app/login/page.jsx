
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  
useEffect(() => {
  const checkSession = async () => {
    try {
      const response = await fetch("/api/session");

      if (response.ok) {
        router.replace("/");
      }
      setCheckingSession(false);
    } catch (error) {
      console.error("Session check failed:", error);
    }
  };

  checkSession();
}, [router]);


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true); 

  function setLoginCookie() {
    if (keepLoggedIn) {
      document.cookie =
        "loggedIn=true; max-age=604800; path=/; SameSite=Lax";
    } else {
      document.cookie =
        "loggedIn=true;  path=/; SameSite=Lax";
    }
  }

 async function handleLogin(e) {
    e.preventDefault();

    const response = await fetch("/api/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email,
    password,
    rememberMe: keepLoggedIn,
  }),
});

const data = await response.json();

if (!response.ok) {
  alert(data.message);
  return;
}
localStorage.setItem("loggedInUser", data.user.name);


  

router.replace("/");
  }
   if (checkingSession) {                  
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-200">
        <p className="text-slate-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-200 px-4">
       <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">

  
      <div className="mb-8 text-center">
      <h1 className="text-3xl font-bold text-slate-800">
           Welcome Back
             </h1>

        <p className="mt-2 text-sm text-slate-500">
           Sign in to your account
              </p>
              </div>
     
      <form onSubmit={handleLogin}>
        

       <div>
    <label className="mb-2 block text-sm font-medium text-slate-700">
     Email Address
    </label>

   <input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    className="w-full rounded-lg border border-slate-300 px-4
     py-3 outline-none transition focus:border-blue-500 
     focus:ring-2 focus:ring-blue-100"
    />
  </div>


    <div className="mt-4">
  <label className="mb-2 block text-sm font-medium text-slate-700">
    Password
  </label>

  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      placeholder="Enter password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
      className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2"
    >
      {showPassword ? "🙈" : "👁️"}
    </button>
  </div>
</div>

<label className="flex items-center gap-2">
  <input
    type="checkbox"
    checked={keepLoggedIn}
    onChange={(e) => setKeepLoggedIn(e.target.checked)}
    className="accent-blue-600"
  />
  Keep me logged in
</label>
      
     <button
      type="submit"
      className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
         >
        Login
        </button>


      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Don't have an account?{" "}
           <Link
           href="/register"
        className="font-semibold text-blue-600 hover:text-blue-700"
          >
    Register
  </Link>
</p>




    </div>
     </div>
  );
}
