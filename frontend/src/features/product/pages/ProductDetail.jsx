import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from "react-router"
import { useProduct } from '../hooks/useProduct'
import { useCart } from '../../cart/hooks/useCart'

const ProductDetail = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { handlegetproductDetails } = useProduct()
  const {handleAddToCart} = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        const data = await handlegetproductDetails(productId)
        if (data) {
          setProduct(data)
        }
      } catch (error) {
        console.error("Failed to fetch product details:", error)
      } finally {
        setLoading(false)
      }
    }
    if (productId) {
      fetchProduct()
    }
  }, [productId])

  console.log(product)

  const handlePrevImage = () => {
    if (!product?.image) return;
    setActiveImage((prev) => (prev === 0 ? product.image.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (!product?.image) return;
    setActiveImage((prev) => (prev === product.image.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 flex flex-col">

      {/* Main Content */}
      <main className="flex-grow mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 animate-pulse">
            <div className="flex flex-col-reverse md:flex-row gap-4 h-full">
              <div className="flex md:flex-col gap-4 overflow-hidden md:w-24 shrink-0">
                <div className="aspect-[3/4] w-20 md:w-full bg-stone-200 rounded-sm"></div>
                <div className="aspect-[3/4] w-20 md:w-full bg-stone-200 rounded-sm hidden md:block"></div>
                <div className="aspect-[3/4] w-20 md:w-full bg-stone-200 rounded-sm hidden md:block"></div>
              </div>
              <div className="aspect-[3/4] bg-stone-200 rounded-sm w-full flex-grow"></div>
            </div>
            <div className="flex flex-col pt-4 md:pt-10 gap-6">
              <div className="h-10 bg-stone-200 rounded w-3/4"></div>
              <div className="h-6 bg-stone-200 rounded w-1/4"></div>
              <div className="h-24 bg-stone-200 rounded w-full mt-4"></div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <div className="h-14 bg-stone-200 rounded w-full"></div>
                <div className="h-14 bg-stone-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        ) : !product ? (
          <div className="text-center py-32">
            <h2 className="text-2xl font-bold uppercase tracking-widest text-stone-900">Product Not Found</h2>
            <p className="mt-4 text-stone-500">The product you're looking for doesn't exist or has been removed.</p>
            <button 
              onClick={() => navigate('/')}
              className="mt-8 border border-stone-900 px-8 py-3 text-sm font-bold uppercase tracking-widest text-stone-900 hover:bg-stone-900 hover:text-white transition-colors"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Gallery */}
            <div className="flex flex-col-reverse md:flex-row gap-4 h-full">
              {/* Thumbnails */}
              {product.image && product.image.length > 1 && (
                <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto md:w-24 shrink-0 pb-2 md:pb-0 hide-scrollbar">
                  {product.image.map((img, idx) => (
                    <button
                      key={img._id || idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative aspect-[3/4] w-20 md:w-full shrink-0 overflow-hidden bg-stone-100 rounded-sm transition-all duration-200 ${activeImage === idx ? 'ring-2 ring-stone-900 ring-offset-2' : 'opacity-70 hover:opacity-100'}`}
                    >
                      <img src={img.url} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
              
              {/* Main Image */}
              <div className="relative aspect-[3/4] w-full bg-stone-100 overflow-hidden rounded-sm flex-grow group">
                {product.image && product.image.length > 0 ? (
                  <>
                    <img 
                      src={product.image[activeImage]?.url || product.image[0].url} 
                      alt={product.title} 
                      className="h-full w-full object-cover object-center animate-fade-in"
                    />
                    {product.image.length > 1 && (
                      <>
                        <button 
                          onClick={handlePrevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-stone-900 p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md"
                          aria-label="Previous image"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                          </svg>
                        </button>
                        <button 
                          onClick={handleNextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-stone-900 p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md"
                          aria-label="Next image"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                          </svg>
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-stone-400">
                    No image available
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col pt-4 md:pt-10">
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-stone-900">
                {product.title}
              </h1>
              
              <div className="mt-4 text-xl font-medium text-stone-700">
                {product.price?.currency === 'USD' ? '$' : product.price?.currency === 'INR' ? '₹' : product.price?.currency} {product.price?.amount || '1,999'}
              </div>

              <div className="mt-8">
                <h3 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-2">Description</h3>
                <p className="text-stone-600 leading-relaxed font-light whitespace-pre-line">
                  {product.description || "No description provided."}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                <button
                onClick={() => {handleAddToCart({
                  productId : product._id
                })}}
                className="flex-1 border border-stone-900 py-4 px-8 text-sm font-bold uppercase tracking-widest text-stone-900 hover:bg-stone-900 hover:text-white transition-colors flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                  Add to Cart
                </button>
                <button className="flex-1 bg-stone-900 py-4 px-8 text-sm font-bold uppercase tracking-widest text-white hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-stone-900/20">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                  Buy Product
                </button>
              </div>
              
              {/* Additional Information Accordions (Static for now) */}
              <div className="mt-12 border-t border-stone-200">
                <div className="py-4 border-b border-stone-200 flex justify-between items-center cursor-pointer group">
                  <span className="text-sm font-bold uppercase tracking-widest text-stone-900 group-hover:text-stone-600 transition-colors">Shipping & Returns</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-stone-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </div>
                <div className="py-4 border-b border-stone-200 flex justify-between items-center cursor-pointer group">
                  <span className="text-sm font-bold uppercase tracking-widest text-stone-900 group-hover:text-stone-600 transition-colors">Fabric & Care</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-stone-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-300 py-12 md:py-16 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-sm">
            <div>
                <span className="text-2xl font-black tracking-tighter text-white block mb-4">SNITCH</span>
                <p className="font-light tracking-wide max-w-xs">Elevating everyday essentials. Premium apparel designed for the modern wardrobe.</p>
            </div>
            <div>
                <h4 className="text-white font-bold tracking-widest uppercase mb-4">Support</h4>
                <ul className="flex flex-col gap-2 font-light">
                    <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold tracking-widest uppercase mb-4">Newsletter</h4>
                <p className="font-light mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                <div className="flex">
                    <input type="email" placeholder="Enter your email address" className="bg-transparent border-b border-stone-600 px-0 py-2 w-full focus:outline-none focus:border-white text-white placeholder:text-stone-500 transition-colors" />
                    <button className="border-b border-stone-600 px-4 py-2 font-bold uppercase tracking-widest hover:text-white hover:border-white transition-colors">SUBSCRIBE</button>
                </div>
            </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-stone-800 text-xs font-light text-center">
            &copy; {new Date().getFullYear()} SNITCH. All rights reserved.
        </div>
      </footer>

      {/* Adding a global style block for the hide-scrollbar class and fade-in animation */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}} />
    </div>
  )
}

export default ProductDetail
