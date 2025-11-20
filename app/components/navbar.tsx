"use client";

import { useState } from "react";
import NavButton from "./navbutton";
import { CiMenuBurger } from "react-icons/ci";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-orange-400 p-2 flex items-center justify-between relative font-medium">
      <div>
        <img src="/logo.png" alt="Logo" className="w-14 h-16  sm:w-10 sm:h-10 ml-2" />
      </div>
      {/* Desktop  */}
      <div className="hidden sm:flex gap-4 text-xl absolute left-1/2 -translate-x-1/2">
        <Link href="/#">
          <NavButton text="Home" />
        </Link>
        <Link href="/products">
          <NavButton text="Products" />
        </Link>
        <Link href="/#"><NavButton text="Contact Us" /></Link>
      </div>
      <div className="hidden sm:flex  ml-auto pr-4">
        <Link href="/signup">
          <NavButton text="  Sign Up / Sign In" />
        </Link>
      </div>

      {/* mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="block sm:hidden text-2xl mr-4"
      >
        <CiMenuBurger />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-orange-400 flex flex-col items-center space-y-2 py-2 sm:hidden shadow-md z-50">
          <Link href="/#"><NavButton text="Home" /> </Link>
          <Link href="/products"><NavButton text="Products" /></Link>
          <Link href="/#"> <NavButton text="Contact Us" /></Link>
          <Link href="/signup"><NavButton text="  Sign Up/ Sign In" /></Link>
        </div>
      )}
    </nav>
  );
}

