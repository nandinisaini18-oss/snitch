import React, { useEffect, useState } from 'react'
import { useSelector } from "react-redux"
import { useNavigate } from "react-router"
import { useProduct } from '../hooks/useProduct'

// Icon components for styling
const PlusIcon = () => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
)

const EmptyStateIcon = () => (
  <svg className="h-16 w-16 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
  </svg>
)

const Dashboard = () => {
  const navigate = useNavigate()
  const { handlegetSellerProducts } = useProduct()
  const sellerProducts = useSelector(state => state.product.sellerProducts)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await handlegetSellerProducts()
      } catch (error) {
        console.error("Failed to fetch products:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Page Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-stone-900">Your Products</h2>
            <p className="mt-2 text-sm text-stone-500">
              Manage your catalogue and track your listings.
            </p>
          </div>
          {!loading && sellerProducts?.length > 0 && (
            <div className="text-sm font-medium text-stone-500 bg-white px-3 py-1.5 rounded-full border border-stone-200 shadow-sm inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              {sellerProducts.length} Active {sellerProducts.length === 1 ? 'Product' : 'Products'}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="bg-white rounded-xl h-[400px] border border-stone-100 shadow-sm">
                <div className="h-64 bg-stone-200 rounded-t-xl"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-stone-200 rounded w-3/4"></div>
                  <div className="h-3 bg-stone-200 rounded w-1/2"></div>
                  <div className="h-5 bg-stone-200 rounded w-1/4 pt-2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : sellerProducts?.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-stone-300 py-24 px-6 text-center">
            <EmptyStateIcon />
            <h3 className="mt-4 text-lg font-semibold text-stone-900">No products found</h3>
            <p className="mt-2 text-sm text-stone-500 max-w-sm">
              You haven't listed any products yet. Get started by adding your first item to the catalogue.
            </p>
            <button
              onClick={() => navigate('/seller/create')}
              className="mt-6 flex items-center gap-2 rounded-lg bg-white border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 transition-all hover:bg-stone-50 active:scale-95 shadow-sm"
            >
              <PlusIcon />
              Add Your First Product
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sellerProducts.map(product => (
              <div 
                onClick={() => {navigate(`/seller/product/${product._id}`)}}
                key={product._id} 
                className="group flex flex-col bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                  {product.image && product.image.length > 0 ? (
                    <img 
                      src={product.image[0].url} 
                      alt={product.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-stone-400 text-sm">
                      No Image
                    </div>
                  )}
                  {/* Overlay tags */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <span className="inline-flex items-center rounded bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-stone-900 shadow-sm">
                      {product.price?.currency === 'USD' ? '$' : product.price?.currency === 'INR' ? '₹' : product.price?.currency} {product.price?.amount || 'N/A'}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-1 p-4">
                  <h3 className="text-lg font-bold text-stone-900 truncate" title={product.title}>
                    {product.title}
                  </h3>
                  <p className="mt-1 text-sm text-stone-500 line-clamp-2" title={product.description}>
                    {product.description}
                  </p>
                  
                  {/* Footer of card */}
                  <div className="mt-auto pt-5 flex items-center justify-between text-xs text-stone-400">
                    <span>
                      Listed {new Date(product.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}
                    </span>
                    <button className="text-stone-900 font-semibold hover:underline underline-offset-2">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard
