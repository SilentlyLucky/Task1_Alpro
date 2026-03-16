"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 pt-16 pb-8 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-black tracking-widest flex items-center group">
              <span className="text-gray-900 group-hover:text-blue-600 transition-colors duration-300">ALPRO</span>
              <span className="text-blue-600 group-hover:text-gray-900 transition-colors duration-300">SHOP</span>
            </Link>
            <p className="text-gray-500 font-medium leading-relaxed max-w-sm">
              We provide you premium technology with cheap price. No scam :X
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-gray-900 font-bold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-500 hover:text-blue-600 font-medium transition-colors">Home</Link></li>
              <li><Link href="/products" className="text-gray-500 hover:text-blue-600 font-medium transition-colors">Products</Link></li>
              <li><Link href="/categories" className="text-gray-500 hover:text-blue-600 font-medium transition-colors">Categories</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-gray-900 font-bold text-lg">Connect With Me</h4>
            <div className="flex flex-col gap-3">
              <a 
                href="https://github.com/SilentlyLucky" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-blue-600 font-medium transition-colors group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                <span>GitHub</span>
              </a>
              <a 
                href="https://linkedin.com/in/steven-alvin-christian" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-500 hover:text-blue-600 font-medium transition-colors group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                <span>LinkedIn</span>
              </a>
              <a 
                href="mailto:stevenalvinch@gmail.com" 
                className="flex items-center gap-3 text-gray-500 hover:text-blue-600 font-medium transition-colors group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span>Email Me</span>
              </a>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm font-medium">
            © 2026 Steven Alvin Christian. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm font-medium flex items-center gap-1">
            Bontang Pride <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </p>
        </div>
      </div>
    </footer>
  )
}