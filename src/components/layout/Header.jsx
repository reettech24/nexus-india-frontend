"use client";
import Link from "next/link";
import { FiSearch, FiMenu, FiX } from "react-icons/fi"; 
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 bg-[#003F46] text-white relative">
      <div className="flex items-center">
        <img src="/nexus-logo.png" alt="Nexus India" className="h-12 w-auto" />
      </div>

      <div
        className="md:hidden cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX size={25} /> : <FiMenu size={25} />}
      </div>

      <ul
        className={`flex flex-col md:flex-row md:items-center gap-6 md:static absolute top-16 left-0 w-full md:w-auto bg-[#003F46] md:bg-transparent px-6 md:px-0 py-4 md:py-0 transition-all duration-300 ${
          isOpen ? "block" : "hidden md:flex"
        }`}
      >
        <li>
          <Link href="#" className="hover:text-[#F9A825]">
            About us
          </Link>
        </li>
        <li>
          <Link href="#" className="hover:text-[#F9A825]">
            Services
          </Link>
        </li>
        <li>
          <Link href="#" className="hover:text-[#F9A825]">
            Industries
          </Link>
        </li>
        <li>
          <Link href="#" className="hover:text-[#F9A825]">
            Women Empowerment
          </Link>
        </li>
        <li>
          <Link href="#" className="hover:text-[#F9A825]">
            Animal Welfare
          </Link>
        </li>
        <li>
          <Link href="#" className="hover:text-[#F9A825]">
            Startups
          </Link>
        </li>
        <li>
          <Link href="#" className="hover:text-[#F9A825]">
            Contact Us
          </Link>
        </li>
        <li className="cursor-pointer">
          <FiSearch size={20} />
        </li>
        <li>
          <button className="bg-[#F9A825] text-white px-4 py-2 rounded-md hover:opacity-90">
            Sign-In / Sign-Up
          </button>
        </li>
      </ul>
    </nav>
  );
}
