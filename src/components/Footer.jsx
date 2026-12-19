import React from "react";
import Link from "next/link";
import { FaFacebook, FaPhoneAlt, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { MdMail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-2xl font-black tracking-tighter text-blue-600">StudyNook</span>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              © 2026 StudyNook Inc. All rights reserved.
            </p>
          </div>

          <div className="flex flex-row justify-center items-center gap-6 text-sm font-bold text-slate-600 dark:text-slate-300">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/rooms" className="hover:text-blue-600 transition-colors">Rooms</Link>
            <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
          </div>

          <div className="flex flex-col items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300">
            <a href="mailto:support@studynook.com" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
              <MdMail className="w-4 h-4 text-blue-600" /> support@studynook.com
            </a>
            <a href="tel:+18005550199" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
              <FaPhoneAlt className="w-4 h-4 text-blue-600" /> +1 (800) 555-0199
            </a>
          </div>

          <div className="flex flex-row justify-center items-center gap-3 text-slate-600 dark:text-slate-300">
            <p className="text-sm font-semibold">Social Links:</p>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors" aria-label="Facebook">
              <FaFacebook className="w-5 h-5" />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors" aria-label="X">
              <FaXTwitter className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors" aria-label="LinkedIn">
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors" aria-label="Instagram">
              <BsInstagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
