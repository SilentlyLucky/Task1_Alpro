"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import { useState } from "react"
import { useProduct } from "@/hooks/useProduct"
import { useCart } from "@/context/CartContext"
import { useToast } from "@/context/ToastContext"

export default function ProductDetailPage() {
  const { id } = useParams()
  const { data } = useProduct(id as string)
  const { addItem } = useCart()
  const { show } = useToast()
  const [isAdding, setIsAdding] = useState(false)
  const [quantity, setQuantity] = useState(1)

  if (!data) return <div className="text-center py-40 font-bold text-2xl text-gray-400">Loading details...</div>

  const handleAddToCart = () => {
    setIsAdding(true)
    addItem({
      id: data.id,
      title: data.title,
      price: data.price,
      image: data.image,
      quantity: quantity,
    })
    show(`${quantity}x ${data.title} added to cart!`)
    setTimeout(() => {
      setIsAdding(false)
      setQuantity(1)
    }, 400)
  }

  const renderStars = (rate: number) => {
    const stars = []
    const fullStars = Math.floor(rate)
    const hasHalf = rate % 1 !== 0

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        )
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 17.8 5.8 21 7 14.1 2 9.3l7-1L12 2"/><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fbbf24" clipPath="inset(0 50% 0 0)"/></svg>
        )
      } else {
        stars.push(
          <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        )
      }
    }
    return stars
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 pt-40">
      <div className="bg-white rounded-4x1 shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="bg-[#f8fafc] p-12 flex items-center justify-center relative">
            <div className="absolute top-6 left-6">
              <span className="bg-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-blue-600 shadow-sm border border-gray-100">
                {data.category}
              </span>
            </div>
            <Image 
              src={data.image}
              alt={data.title}
              width={500}
              height={500}
              className="w-full max-w-md object-contain hover:scale-105 transition-transform duration-500 drop-shadow-xl"
            />
          </div>

          <div className="p-12 lg:p-16 flex flex-col justify-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-[#0a1930] leading-tight mb-4">
              {data.title}
            </h1>
            
            {data.rating && (
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1">
                  {renderStars(data.rating.rate)}
                </div>
                <span className="text-gray-500 font-medium">{data.rating.rate} ({data.rating.count} reviews)</span>
              </div>
            )}
            
            <p className="text-3xl font-black text-blue-600 mb-8">${data.price}</p>
            
            <div className="prose prose-blue mb-10">
              <p className="text-gray-600 leading-relaxed text-lg">{data.description}</p>
            </div>

            <div className="mt-auto border-t border-gray-100 pt-8 flex flex-col sm:flex-row gap-4">
              
              <div className="flex items-center justify-between bg-[#f8fafc] border border-gray-200 rounded-xl h-14 w-full sm:w-36 -shrink-0 px-0 overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="w-10 h-full flex items-center justify-center hover:bg-gray-200 font-black text-xl text-[#212529] transition-colors"
                >
                  -
                </button>
                <input 
                  type="number" 
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-10 h-full text-center font-bold text-lg bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="w-10 h-full flex items-center justify-center hover:bg-gray-200 font-black text-xl text-[#212529] transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 h-14 rounded-xl font-bold text-lg text-white transition-all shadow-md flex items-center justify-center gap-3 ${
                  isAdding 
                    ? "bg-green-500 scale-[0.98]" 
                    : "bg-[#0a1930] hover:bg-blue-600 hover:shadow-xl hover:-translate-y-0.5"
                }`}
              >
                {isAdding ? (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    Added
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                    Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}