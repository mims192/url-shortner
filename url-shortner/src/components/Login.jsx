import React, { useEffect, useState } from "react";
import {useNavigate, useSearchParams} from 'react-router-dom'
import * as Yup from "yup";
import useFetch from "../hooks/usefetch";
import { login } from "../db/apiAuth";
import { UrlState } from "../context";

function Login() {
  const [email, setEmail] = useState("");         // initialize as empty string
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate=useNavigate();
  let [searchParams]=useSearchParams();
  const longlink=searchParams.get("createNew")



  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      const schema = Yup.object().shape({
        email: Yup.string().email("Invalid Email").required("Email is required"),
        password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
      });

      // validate expects an object of values
      await schema.validate({ email, password }, { abortEarly: false });

      // If validation passed, do your API call here
      // Example:
      // await api.login({ email, password })
     await fnlogin()
   
    } catch (err) {
      // Build an errors object from Yup's inner array
      if (err?.inner && err.inner.length) {
        const newErrors = {};
        err.inner.forEach((validationError) => {
          // only set first error per field
          if (!newErrors[validationError.path]) {
            newErrors[validationError.path] = validationError.message;
          }
        });
        setErrors(newErrors);
      } else if (err?.message) {
        // fallback single error
        setErrors({ form: err.message });
      }
    } finally {
      setIsSubmitting(false);
    }

  };

  const {data,error,loading,fn: fnlogin}= useFetch(login,{email,password})
  const {fetchUser}=UrlState()

  useEffect(()=>{
    console.log(data)
    if(error===null && data){
      navigate(`/dashboard?${longlink?`createNew=${longlink}`:""}`)
      fetchUser();
    }
  },[data,error])

  return (
    <div className="p-6">
      <h2 className="text-center text-white text-2xl font-semibold mb-6">
        Welcome Back!
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full p-3 rounded-lg bg-slate-900 text-white border ${
              errors.email ? "border-red-400" : "border-slate-600"
            } focus:border-white focus:outline-none transition`}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full p-3 rounded-lg bg-slate-900 text-white border ${
              errors.password ? "border-red-400" : "border-slate-600"
            } focus:border-white focus:outline-none transition`}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            required
          />
          {errors.password && (
            <p id="password-error" className="mt-1 text-sm text-red-400">
              {errors.password}
            </p>
          )}
        </div>

        {errors.form && (
          <div className="text-sm text-red-400">{errors.form}</div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full p-3 rounded-lg bg-slate-700 text-white font-bold hover:bg-slate-600 active:scale-95 transition shadow-lg disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
