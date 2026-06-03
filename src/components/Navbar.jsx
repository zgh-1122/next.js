"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  // Active link check karne ke liye helper function (Next.js Version)
  const isActive = (path) => pathname === path ? 'active-link' : '';

  return (
    <nav className="navbar-container">
      <div className="navbar-inner">
        
        {/* Left Side: Brand Logo */}
        <div className="navbar-brand">
          <Link href="/">VisaSync <span>Global</span></Link>
        </div>

        {/* Right Side: Navigation Links Line */}
        <div className="navbar-links">
          <Link href="/" className={isActive('/')}>Home</Link>
          <Link href="/visas" className={isActive('/visas')}>Visas Offered</Link>
          <Link href="/stories" className={isActive('/stories')}>Success Stories</Link>
          <Link href="/journey" className={isActive('/journey')}>Our Journey</Link>
          <Link href="/contact" className={isActive('/contact')}>Contact Us</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;