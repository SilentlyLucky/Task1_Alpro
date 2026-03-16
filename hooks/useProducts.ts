"use client"

import { useQuery } from "@tanstack/react-query"
import { ProductAPI } from "@/lib/api/product"
import { Product } from "@/types/product"

export function useProducts(category?: string, searchQuery?: string) {
  return useQuery({
    queryKey: ["products", category],
    queryFn: () =>
      category ? ProductAPI.getByCategory(category) : ProductAPI.getAll(),
    select: (data: Product[]) => {
      if (!searchQuery) return data
      return data.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    },
  })
}