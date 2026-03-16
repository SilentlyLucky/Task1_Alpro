"use client"

import Link from "next/link"
import Image from "next/image"
import { useProducts } from "@/hooks/useProducts"

const getCategoryIcon = (categoryName: string) => {
  const name = categoryName.toLowerCase()
  
  if (name.includes("laptop")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  }
  if (name.includes("mouse")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="7"/><line x1="12" y1="2" x2="12" y2="10"/></svg>
  }
  if (name.includes("wearable") || name.includes("watch")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/></svg>
  }
  if (name.includes("headset") || name.includes("audio")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
  }
  
  return <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
}

export default function HomePage() {
  const { data } = useProducts()
  const featuredProducts = data?.slice(0, 4) || []
  const categoriesPreview = Array.from(new Set(data?.map((p) => p.category) || [])).slice(0, 4)

  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50 text-slate-800 pt-36 pb-10 px-4 md:px-6">
      
      <section className="relative w-full max-w-7xl mx-auto bg-linear-to-br from-slate-100 to-slate-200 rounded-4x1 overflow-hidden shadow-lg border border-slate-300/50">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-160 h-160 bg-blue-200/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-120 h-120 bg-blue-100/50 rounded-full blur-3xl"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 p-10 md:p-16 lg:p-20 relative z-10 items-center">
          <div className="flex flex-col justify-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50/80 backdrop-blur-sm border border-blue-100 w-max shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span className="text-xs font-bold tracking-widest text-blue-600 uppercase">Steven Alvin Christian</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.15] tracking-tight text-slate-900">
              Algoritma <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-blue-400">
                Pemrograman
              </span>
            </h1>
            
            <p className="text-slate-600 text-lg max-w-md leading-relaxed font-medium">
              We sell products for Hackers!
            </p>
            
            <div className="pt-2">
              <Link href="/products" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 hover:shadow-blue-600/40">
                Explore Now
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center relative">
            {featuredProducts[0] && (
              <div className="relative w-full max-w-md aspect-square bg-white/60 rounded-4x1 border border-white/50 p-8 flex items-center justify-center backdrop-blur-md shadow-sm group">
                <Image 
                  src={featuredProducts[0].image} 
                  alt="Hero Product" 
                  width={400} 
                  height={400} 
                  className="object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500" 
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto w-full -mt-8 relative z-20 px-6">
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-wrap items-center justify-around gap-8">
          <div className="text-center">
            <p className="text-4xl font-bold text-slate-900">4+</p>
            <p className="text-xs text-slate-500 mt-2 font-bold tracking-widest uppercase">Products</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-slate-100"></div>
          <div className="text-center">
            <p className="text-4xl font-bold text-slate-900">800K+</p>
            <p className="text-xs text-slate-500 mt-2 font-bold tracking-widest uppercase">Active Users</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-slate-100"></div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600">100K</p>
            <p className="text-xs text-blue-500 mt-2 font-bold tracking-widest uppercase">Reviews</p>
          </div>
        </div>
      </section>

      {categoriesPreview.length > 0 && (
        <section className="max-w-7xl mx-auto px-2 pt-24 pb-8 w-full">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Top Categories
              </h2>
            </div>
            <Link href="/categories" className="text-blue-600 hover:text-blue-800 font-bold text-sm transition-colors flex items-center gap-1">
              View All
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categoriesPreview.map((cat, idx) => (
              <Link key={idx} href={`/products?category=${cat}`} className="group block">
                <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 flex flex-col items-center justify-center text-center hover:-translate-y-1">
                  <div className="w-16 h-16 rounded-xl bg-slate-50 group-hover:bg-blue-50 flex items-center justify-center mb-5 transition-colors duration-300">
                    <span className="text-slate-600 group-hover:text-blue-600 transition-colors duration-300">
                      {getCategoryIcon(cat)}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 group-hover:text-blue-600 capitalize text-base tracking-wide transition-colors">{cat}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-2 py-16 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Top Products
            </h2>
          </div>
          <Link href="/products" className="text-blue-600 hover:text-blue-800 font-bold text-sm transition-colors flex items-center gap-1">
            View All
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`} className="group block">
              <div className="bg-white rounded-2xl p-5 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 h-full flex flex-col border border-slate-200">
                <div className="h-56 w-full flex items-center justify-center relative mb-6 bg-slate-50 rounded-xl p-4 overflow-hidden group-hover:bg-blue-50/50 transition-colors duration-500">
                  <Image 
                    src={p.image} 
                    alt={p.title} 
                    width={180} 
                    height={180} 
                    className="object-contain group-hover:scale-110 transition-transform duration-500 mix-blend-multiply" 
                  />
                  {p.rating && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1.5 border border-slate-100">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      <span className="text-xs font-bold text-slate-700">{p.rating.rate}</span>
                    </div>
                  )}
                </div>
                <div className="grow flex flex-col px-1">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2">{p.category}</span>
                  <h3 className="text-base font-bold text-slate-800 line-clamp-2 mb-4 group-hover:text-blue-600 transition-colors">{p.title}</h3>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-extrabold text-slate-900">${p.price}</span>
                    <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}