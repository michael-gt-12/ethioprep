import React from "react";
import Link from "next/link";
import { GraduationCap, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/60 backdrop-blur-md mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Branding */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-amber-500 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-slate-900 rounded-[6px] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <span className="font-display font-bold text-lg text-white">
                Ethio<span className="text-emerald-400">Prep</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Ethiopia's dedicated platform for secondary school students preparing for the
              Ethiopian University Entrance Examination (EUEE). Free practice, instant
              explanations, and adaptive mastery tracking.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-500">
              <span>Built with passion in Adama & Addis Ababa</span>
              <span>•</span>
              <span className="text-emerald-400 font-medium">ASTU & EUEE Aligned</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Subjects
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/subjects" className="hover:text-emerald-400 transition-colors">
                  Physics (ፊዚክስ)
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:text-emerald-400 transition-colors">
                  Mathematics (ሂሳብ)
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:text-emerald-400 transition-colors">
                  English (እንግሊዝኛ)
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:text-emerald-400 transition-colors">
                  Chemistry (ኬሚስትሪ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Platform */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link href="/auth/sign-in" className="hover:text-emerald-400 transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/auth/sign-up" className="hover:text-emerald-400 transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-emerald-400 transition-colors">
                  Teacher Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} EthioPrep Platform. All rights reserved.</p>
          <div className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Empowering Ethiopian students toward university success</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
