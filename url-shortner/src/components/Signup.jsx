import React, { useState } from 'react'

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username,setUsername]=useState("")

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup data:", { email, password });
  };

  return (
    <div className="p-6">
      <h2 className="text-center text-white text-2xl font-semibold mb-6">
        Create an Account
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
         <input
          type="text"
          placeholder="Username"
          value={username}
          required
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-900 text-white border border-slate-600 
          focus:border-white focus:outline-none transition"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-900 text-white border border-slate-600 
          focus:border-white focus:outline-none transition"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-900 text-white border border-slate-600 
          focus:border-white focus:outline-none transition"
        />

        <button
          type="submit"
          className="w-full p-3 rounded-lg bg-slate-700 text-white font-bold 
          hover:bg-slate-600 active:scale-95 transition shadow-lg"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default Signup;

