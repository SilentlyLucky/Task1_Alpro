"use client"

import { Product } from "@/types/product"
import Link from "next/link"
import Image from "next/image"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <div className="bg-white border-2 border-transparent rounded-3xl p-6 transition-all duration-300 hover:border-yellow-400 hover:shadow-[0_8px_30px_rgb(13,110,253,0.08)] hover:-translate-y-2 h-full flex flex-col shadow-sm">
        <div className="h-56 w-full flex items-center justify-center relative mb-6 bg-[#f4f7fb] rounded-2xl p-4 overflow-hidden">
          {product.rating && (
            <div className="absolute top-3 right-3 bg-white px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1.5 z-10 border border-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#facc15" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span className="text-xs font-black text-[#212529]">{product.rating.rate}</span>
            </div>
          )}
          <Image 
            src={product.image} 
            alt={product.title} 
            width={180} 
            height={180} 
            className="object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-md" 
          />
        </div>
        <div className="grow flex flex-col justify-end">
          <span className="text-[10px] font-black text-[#0d6efd] uppercase tracking-widest mb-2">{product.category}</span>
          <h3 className="text-lg font-bold text-[#212529] line-clamp-2 mb-4 group-hover:text-[#0d6efd] transition-colors">{product.title}</h3>
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
            <span className="text-xl font-black text-[#60a5fa]">${product.price}</span>
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#0d6efd] group-hover:bg-[#0d6efd] group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}