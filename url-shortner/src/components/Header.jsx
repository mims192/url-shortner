import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Hamburger from "hamburger-react";
import { UrlState } from "../context";
import useFetch from "../hooks/usefetch";
import { logout } from "../db/apiAuth";

function Header() {
  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  
  const {user,fetchUser}=UrlState()

  const menuRef = useRef(null);

  const {loading,fn:fnlogout}=useFetch(logout)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShow(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="py-2 flex justify-between items-center bg-slate-800 px-4 border-b">
      {/* Logo */}
      <Link to="/">
        <img
          src="/logo.png"
          className="h-14 w-14 rounded-full"
          alt="trimmer logo"
        />
      </Link>

      {/* Right section */}
      {!user ? (
        <button
          className="bg-white rounded p-3"
          onClick={() => navigate("/auth")}
        >
          Login
        </button>
      ) : (
        <div className="relative" ref={menuRef}>
          {/* Hamburger toggler */}
          <Hamburger  toggled={show} toggle={setShow} color="white" />

          {/* Dropdown */}
          {show && (
            <ul className="absolute right-0 mt-2 bg-white text-black rounded-md shadow-lg w-40 overflow-hidden">
              <li className="p-2 border-b cursor-pointer hover:bg-slate-200">
                Profile
              </li>
              <li className="p-2 border-b cursor-pointer hover:bg-slate-200">
                My Links
              </li>
              <li className="p-2 cursor-pointer hover:bg-red-400 duration-200 text-red-600 hover:text-white" onClick={()=>
                fnlogout().then(()=>{navigate('/auth')})
              } >
                Logout
              </li>
            </ul>
          )}
        </div>
      )}
    </nav>
  );
}

export default Header;


