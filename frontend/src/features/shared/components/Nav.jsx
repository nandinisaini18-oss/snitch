import React from 'react'
import { useNavigate } from 'react-router'
import { useSelector } from 'react-redux'

const Nav = () => {
  const navigate = useNavigate()
  const user = useSelector(state => state.auth.user)

  return (
    <div>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        {/* Logo */}
                        <div className="flex-shrink-0 cursor-pointer" onClick={() => navigate('/')}>
                            <span className="text-3xl font-black tracking-tighter text-stone-900">SNITCH</span>
                        </div>
                        
                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex gap-8">
                            <a href="#" className="text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors">NEW ARRIVALS</a>
                            <a href="#" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">BEST SELLERS</a>
                            <a href="#" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">CLOTHING</a>
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-4">
                            {user && (
                                <button 
                                    onClick={() => navigate('/cart')}
                                    className="p-2 text-stone-900 hover:bg-stone-100 rounded-full transition-colors relative"
                                    aria-label="Cart"
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </header>
    </div>
  )
}

export default Nav
