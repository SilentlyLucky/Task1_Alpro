"use client"

import { useCart } from "@/context/CartContext"
import { useToast } from "@/context/ToastContext"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart()
  const { show } = useToast()
  const [showModal, setShowModal] = useState(false)

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

  const handleCheckout = () => {
    if (items.length === 0) return
    setShowModal(true)
  }

  const confirmPurchase = () => {
    clearCart()
    setShowModal(false)
    show("Pembayaran Berhasil! Pesanan segera diproses.")
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 min-h-screen">
      <h1 className="text-4xl md:text-5xl font-black mb-12 text-[#212529]">
        Your <span className="text-[#0d6efd]">Cart</span>
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-32 bg-white rounded-3xl shadow-sm border border-gray-100">
          <p className="text-3xl font-bold text-gray-400">Your cart is empty la!</p>
          <Link href="/products" className="inline-block mt-8 bg-[#0d6efd] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 transition-all">
            Shopping time
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-8 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm items-center transition-transform hover:-translate-y-1 hover:shadow-md">
                <Link href={`/products/${item.id}`} className="bg-[#f4f7fb] rounded-2xl p-4 w-full sm:w-auto flex justify-center">
                  <Image src={item.image} alt={item.title} width={100} height={100} className="h-28 object-contain cursor-pointer hover:scale-110 transition-transform duration-300 drop-shadow-md" />
                </Link>
                <div className="flex-1 text-center sm:text-left">
                  <Link href={`/products/${item.id}`}>
                    <h3 className="font-bold text-xl line-clamp-2 hover:text-[#0d6efd] text-[#212529] cursor-pointer transition-colors">{item.title}</h3>
                  </Link>
                  <p className="text-[#60a5fa] font-black text-2xl mt-2">${item.price}</p>
                </div>
                <div className="flex flex-col sm:items-end gap-6 w-full sm:w-auto">
                  <div className="flex items-center justify-center bg-[#f4f7fb] border border-gray-200 rounded-xl overflow-hidden h-12 w-full sm:w-auto">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-10 h-full flex items-center justify-center hover:bg-gray-200 font-black text-xl text-[#212529] transition-colors">-</button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                      className="w-14 h-full text-center font-black bg-transparent text-[#212529] focus:outline-none"
                    />
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-10 h-full flex items-center justify-center hover:bg-gray-200 font-black text-xl text-[#212529] transition-colors">+</button>
                  </div>
                  <div className="flex justify-between sm:justify-end items-center w-full gap-6">
                    <p className="font-black text-xl text-[#212529]">${(item.price * item.quantity).toFixed(2)}</p>
                    <button onClick={() => removeItem(item.id)} className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white w-10 h-10 rounded-full flex items-center justify-center font-black transition-colors">
                      X
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border-2 border-gray-100 text-[#212529] p-8 rounded-3xl h-fit sticky top-32 shadow-xl">
            <h2 className="text-2xl font-black mb-8 border-b-2 border-gray-100 pb-6 text-[#212529]">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center text-gray-500 font-bold">
                <span>Subtotal</span>
                <span className="text-[#212529]">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-500 font-bold">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
            </div>
            <div className="flex justify-between items-center mb-10 border-t-2 border-gray-100 pt-6">
              <span className="font-bold text-xl text-[#212529]">Total</span>
              <span className="font-black text-4xl text-[#0d6efd]">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-[#0d6efd] hover:bg-[#0b5ed7] text-white py-5 rounded-2xl font-black text-xl shadow-lg hover:shadow-blue-500/30 transition-all hover:-translate-y-1"
            >
              Payment
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#212529]/60 backdrop-blur-sm px-4">
          <div className="bg-white text-[#212529] p-10 rounded-3xl w-full max-w-xl shadow-2xl animate-in zoom-in-95 duration-300">
            <h2 className="text-4xl font-black mb-8 text-center text-[#212529]">Checkout <span className="text-[#0d6efd]">Recap</span></h2>
            <div className="max-h-[40vh] overflow-y-auto space-y-4 pr-4 mb-8 hide-scrollbar">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center bg-[#f4f7fb] p-4 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-50">
                      <Image src={item.image} alt={item.title} width={40} height={40} className="object-contain h-10 w-10" />
                    </div>
                    <div>
                      <span className="font-bold block line-clamp-1">{item.title}</span>
                      <span className="text-sm font-bold text-gray-400">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-black text-lg text-[#0d6efd]">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mb-10 bg-[#f4f7fb] p-6 rounded-2xl border border-gray-200">
              <span className="text-xl font-bold">Grand Total</span>
              <span className="text-3xl font-black text-[#0d6efd]">${total.toFixed(2)}</span>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setShowModal(false)} className="flex-1 py-4 font-bold border-2 border-gray-200 text-gray-500 rounded-2xl hover:border-gray-300 hover:text-[#212529] hover:bg-gray-50 transition-all">
                CANCEL
              </button>
              <button onClick={confirmPurchase} className="flex-1 py-4 font-bold bg-[#0d6efd] text-white rounded-2xl hover:bg-[#0b5ed7] hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 transition-all">
                PAY NOW
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}