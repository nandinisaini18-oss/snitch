import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { useProduct } from '../hooks/useProduct'

const Home = () => {
    const navigate = useNavigate()
    const { handleGetAllProducts } = useProduct()
    const products = useSelector(state => state.product.products) || []
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                await handleGetAllProducts()
            } catch (error) {
                console.error("Failed to fetch products:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    return (
        <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
            {/* ── Navbar ──────────────────────────────────────────────── */}
            

            {/* ── Products Grid Section ───────────────────────────────── */}
            <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="flex flex-col items-center mb-12 text-center">
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-stone-900">Latest Drops</h2>
                    <div className="mt-4 h-1 w-12 bg-stone-900" />
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 animate-pulse">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                            <div key={n} className="flex flex-col gap-3">
                                <div className="aspect-[3/4] w-full bg-stone-200 rounded-sm"></div>
                                <div className="h-5 bg-stone-200 rounded w-3/4"></div>
                                <div className="h-4 bg-stone-200 rounded w-1/4"></div>
                            </div>
                        ))}
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-20 text-stone-500">
                        <p className="text-lg">No products available at the moment.</p>
                        <p className="text-sm mt-2">Check back later for our new collections.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
                        {products.map(product => (
                            <div 
                            onClick={() => navigate(`/${product._id}`)}
                            key={product._id} className="group flex flex-col cursor-pointer">
                                {/* Image Container */}
                                <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 rounded-sm">
                                    {product.image && product.image.length > 0 ? (
                                        <img 
                                            src={product.image[0].url} 
                                            alt={product.title} 
                                            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-stone-400 text-sm">
                                            No Image
                                        </div>
                                    )}
                                    
                                    {/* Hover Add to Cart Button (Desktop) */}
                                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-stone-900/95 p-4 text-center text-sm font-semibold tracking-wide text-white uppercase transition-transform duration-300 group-hover:translate-y-0 backdrop-blur-sm hidden md:block">
                                        Quick Add
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="mt-4 flex flex-col gap-1">
                                    <h3 className="text-sm font-bold text-stone-900 uppercase tracking-tight truncate" title={product.title}>
                                        {product.title}
                                    </h3>
                                    <p className="text-sm font-medium text-stone-600">
                                        {product.price?.currency === 'USD' ? '$' : product.price?.currency === 'INR' ? '₹' : product.price?.currency} 
                                        {product.price?.amount || 'N/A'}
                                    </p>
                                    
                                    {/* Mobile Add to Cart */}
                                    <button className="mt-2 md:hidden w-full border border-stone-900 py-2 text-xs font-bold uppercase tracking-widest text-stone-900 hover:bg-stone-900 hover:text-white transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            
            {/* ── Footer ──────────────────────────────────────────────── */}
            <footer className="bg-stone-950 text-stone-300 py-12 md:py-16">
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
        </div>
    )
}

export default Home
