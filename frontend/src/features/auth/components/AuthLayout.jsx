import React from 'react'

const AuthLayout = ({ children, imageSide }) => {
  return (
    <div className="min-h-screen flex">
      {/* ── Brand Panel ─────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-stone-950 items-center justify-center overflow-hidden">
        <img 
          src="https://i.pinimg.com/736x/3d/38/e8/3d38e8823cd153a9272e90f9b5ef7df2.jpg"
          alt="Fashion Model" 
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
        
        <div className="absolute bottom-12 left-12 right-12 z-10 flex flex-col gap-4">
          <span className="text-5xl font-black tracking-tight text-white select-none">
            SNITCH
          </span>
          <p className="text-sm tracking-[0.2em] uppercase text-stone-300 font-light max-w-sm">
            Elevate your wardrobe with our latest curated collections.
          </p>
        </div>
      </div>

      {/* ── Form Panel ──────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  )
}

export default AuthLayout
