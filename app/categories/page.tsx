"use client"

import Link from "next/link"
import { Product } from "@/types/product"
import { useProducts } from "@/hooks/useProducts"

const getCategoryIcon = (categoryName: string) => {
  const name = categoryName.toLowerCase()
  
  if (name.includes("laptop")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  }
  if (name.includes("mouse")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="7"/><line x1="12" y1="2" x2="12" y2="10"/></svg>
  }
  if (name.includes("wearable") || name.includes("watch")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/></svg>
  }
  if (name.includes("headset") || name.includes("audio")) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
  }
  
  return <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
}

export default function CategoriesPage() {
  const { data: products, isLoading } = useProducts()
  const categories = Array.from(new Set(products?.map((p: Product) => p.category) || []))

  if (isLoading) {
    return <div className="text-center py-40 font-bold text-2xl text-blue-600 animate-pulse bg-[#f8fafc] min-h-screen">Loading Categories...</div>
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] w-full pt-36 pb-24 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-[#0f172a] mb-4 tracking-tight">
            Browse by <span className="text-blue-600">Category</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg">Select a category to view our curated collection.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Link key={index} href={`/products?category=${category}`}>
              <div className="group relative overflow-hidden bg-white border border-gray-100 p-12 rounded-[2rem] flex flex-col items-center justify-center cursor-pointer transition-all duration-500 hover:border-blue-200 hover:shadow-[0_20px_50px_-12px_rgba(37,99,235,0.1)] hover:-translate-y-2">
                
                <div className="w-24 h-24 rounded-[1.5rem] bg-[#f8fafc] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-500 shadow-sm border border-gray-50">
                  <span className="text-blue-600 group-hover:text-white transition-colors duration-500">
                    {getCategoryIcon(category)}
                  </span>
                </div>
                
                <span className="relative z-10 text-2xl font-bold text-[#0f172a] capitalize tracking-wide group-hover:text-blue-600 transition-colors">
                  {category}
                </span>
                
                <div className="mt-6 flex items-center text-blue-600 text-sm font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 uppercase tracking-widest">
                  Explore <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}