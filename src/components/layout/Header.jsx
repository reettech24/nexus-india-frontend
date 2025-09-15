"use client";
import Link from "next/link";
import { FiSearch, FiMenu, FiX } from "react-icons/fi"; 
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="header">
      {/* Logo */}
      <div className="logo">
        <img src="/nexus-logo.png" alt="Nexus India" />
      </div>

      {/* Hamburger Icon */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX size={25} color="white" /> : <FiMenu size={25} color="white" />}
      </div>

      {/* Menu Links */}
      <ul className={`menu ${isOpen ? "open" : ""}`}>
        <li><Link href="#">About us</Link></li>
        <li><Link href="#">Services</Link></li>
        <li><Link href="#">Industries</Link></li>
        <li><Link href="#">Women Empowerment</Link></li>
        <li><Link href="#">Animal Welfare</Link></li>
        <li><Link href="#">Startups</Link></li>
        <li><Link href="#">Contact Us</Link></li>
        <li className="search"><FiSearch size={20} /></li>
        <li>
          <button className="header-btn">Sign-In / Sign-Up</button>
        </li>
      </ul>
    </nav>
  );
}
