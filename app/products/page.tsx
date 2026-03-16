"use client"

import Link from "next/link"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { useProducts } from "@/hooks/useProducts"
import { useCategories } from "@/hooks/useCategories"
import { Suspense, useState } from "react"
import { Product } from "@/types/product"
import { SearchBar } from "@/components/ui/SearchBar"

function ProductsContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category") || undefined
  
  const [searchQuery, setSearchQuery] = useState("")
  
  const { data: products, isLoading: isLoadingProducts } = useProducts(categoryParam, searchQuery)
  const { data: categories } = useCategories()

  return (
    <div className="max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            {categoryParam ? <span className="capitalize">{categoryParam}</span> : "All"} <span className="text-blue-600">Products</span>
          </h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div className="flex flex-wrap gap-3">
          <Link 
            href="/products" 
            className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${!categoryParam ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'}`}
          >
            All
          </Link>
          {categories?.map((cat) => (
            <Link 
              key={cat}
              href={`/products?category=${cat}`}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all capitalize ${categoryParam === cat ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'}`}
            >
              {cat}
            </Link>
          ))}
        </div>

        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {isLoadingProducts ? (
        <div className="text-center py-20 text-gray-500 font-semibold animate-pulse">Loading products...</div>
      ) : products?.length === 0 ? (
        <div className="text-center py-20 text-gray-500 font-semibold bg-white rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-xl">No products "{searchQuery}" found matching :(</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products?.map((p: Product) => (
            <Link key={p.id} href={`/products/${p.id}`} className="group block">
              <div className="bg-white rounded-2xl p-5 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 h-full flex flex-col border border-gray-200">
                <div className="h-56 w-full flex items-center justify-center relative mb-6 bg-gray-50 rounded-xl p-4 overflow-hidden group-hover:bg-blue-50/50 transition-colors duration-500">
                  <Image 
                    src={p.image} 
                    alt={p.title} 
                    width={180} 
                    height={180} 
                    className="object-contain group-hover:scale-110 transition-transform duration-500 mix-blend-multiply" 
                  />
                  {p.rating && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1.5 border border-gray-100">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      <span className="text-xs font-bold text-gray-700">{p.rating.rate}</span>
                    </div>
                  )}
                </div>
                <div className="grow flex flex-col px-1">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2">{p.category}</span>
                  <h3 className="text-base font-bold text-gray-800 line-clamp-2 mb-4 group-hover:text-blue-600 transition-colors">{p.title}</h3>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-extrabold text-gray-900">${p.price}</span>
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-36 pb-24 px-4 md:px-6">
      <Suspense fallback={<div className="text-center py-20 animate-pulse text-gray-500 font-semibold">Loading...</div>}>
        <ProductsContent />
      </Suspense>
    </div>
  )
}