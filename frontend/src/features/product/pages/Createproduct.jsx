import React, { useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router'
import { useProduct } from '../hooks/useProduct'

/* ── Icons ───────────────────────────────────────────────────────── */
const UploadIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
  </svg>
)

const TrashIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
  </svg>
)

const TagIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
  </svg>
)

/* ── InputField (inline, same style as auth) ─────────────────────── */
const Field = ({ id, label, type = 'text', value, onChange, onBlur, placeholder, error, required, disabled, children, rightSlot }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-stone-500">
      {label}{required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
    <div className="relative">
      {children ?? (
        <input
          id={id} name={id} type={type} value={value}
          onChange={onChange} onBlur={onBlur} placeholder={placeholder}
          disabled={disabled} aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-none border-b-2 bg-transparent px-0 py-3 text-sm text-stone-900 placeholder:text-stone-300 outline-none transition-all duration-200 focus:border-stone-900 disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-red-400' : 'border-stone-200'} ${rightSlot ? 'pr-10' : ''}`}
        />
      )}
      {rightSlot && <div className="absolute right-0 top-1/2 -translate-y-1/2">{rightSlot}</div>}
    </div>
    {error && <p id={`${id}-error`} role="alert" className="text-xs text-red-500 mt-0.5">{error}</p>}
  </div>
)

/* ── Validators ──────────────────────────────────────────────────── */
const validate = {
  title: (v) => !v?.trim() ? 'Title is required' : v.trim().length < 3 ? 'Title must be at least 3 characters' : '',
  description: (v) => !v?.trim() ? 'Description is required' : '',
  amount: (v) => !v ? 'Price is required' : isNaN(v) || Number(v) <= 0 ? 'Enter a valid price' : '',
  currency: (v) => !v ? 'Currency is required' : '',
}

const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'AED', 'CAD', 'AUD']

/* ── Component ───────────────────────────────────────────────────── */
const Createproduct = () => {
  const navigate = useNavigate()
  const { handleCreateProduct } = useProduct()
  const fileRef = useRef(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    amount: '',
    currency: 'USD',
  })
  const [touched, setTouched] = useState({})
  const [images, setImages] = useState([])          // [{file, preview}]
  const [imageError, setImageError] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [success, setSuccess] = useState(null)      // the created product
  const [dragOver, setDragOver] = useState(false)

  /* derived errors */
  const errors = {
    title: touched.title ? validate.title(form.title) : '',
    description: touched.description ? validate.description(form.description) : '',
    amount: touched.amount ? validate.amount(form.amount) : '',
    currency: touched.currency ? validate.currency(form.currency) : '',
  }

  const isFormValid =
    Object.keys(validate).every((k) => validate[k](form[k]) === '') &&
    images.length > 0 &&
    !loading

  /* ── Handlers ──────────────────────────────────────────────────── */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setApiError('')
  }, [])

  const handleBlur = useCallback((e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
  }, [])

  const addFiles = (fileList) => {
    setImageError('')
    const valid = Array.from(fileList).filter((f) => f.type.startsWith('image/'))
    if (!valid.length) { setImageError('Please select valid image files.'); return }
    const next = [
      ...images,
      ...valid.map((file) => ({ file, preview: URL.createObjectURL(file) })),
    ].slice(0, 5) // max 5 images
    setImages(next)
  }

  const handleFileInput = (e) => { addFiles(e.target.files); e.target.value = '' }
  const handleDrop = (e) => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files) }
  const removeImage = (i) => setImages((imgs) => imgs.filter((_, idx) => idx !== i))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ title: true, description: true, amount: true, currency: true })
    if (!isFormValid) {
      if (!images.length) setImageError('At least one product image is required.')
      return
    }

    setLoading(true)
    setApiError('')
    setSuccess(null)

    try {
      const fd = new FormData()
      fd.append('title', form.title.trim())
      fd.append('description', form.description.trim())
      fd.append('priceAmount', form.amount)
      fd.append('priceCurrency', form.currency)
      images.forEach(({ file }) => fd.append('image', file))

      const product = await handleCreateProduct(fd)
      setSuccess(product)
      setForm({ title: '', description: '', amount: '', currency: 'USD' })
      setImages([])
      setTouched({})
    } catch (err) {
      setApiError(err?.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  /* ── Render ──────────────────────────────────────────────────────── */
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

      {/* ── Form Panel ────────────────────────────────────────────── */}
      <div className="flex-1 flex items-start justify-center bg-white px-6 py-12 sm:px-12 overflow-y-auto">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden mb-8 text-center">
            <span className="text-3xl font-black tracking-tight text-stone-900">SNITCH</span>
            <div className="mx-auto mt-1 h-px w-8 bg-stone-300" />
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Create Product</h1>
            <p className="mt-1 text-sm text-stone-500">Add a new item to the Snitch catalogue.</p>
          </div>

          {/* ── Success banner ───────────────────────────────────── */}
          {success && (
            <div role="status" className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <svg className="h-5 w-5 flex-shrink-0 text-emerald-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-emerald-800">Product created successfully!</p>
                  <p className="mt-1 text-xs text-emerald-600 truncate">ID: {success._id}</p>
                  {success.image?.[0]?.url && (
                    <img
                      src={success.image[0].url}
                      alt={success.title}
                      className="mt-3 h-28 w-full object-cover rounded-md"
                    />
                  )}
                  <div className="mt-3 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <TagIcon />
                      {success.price?.currency} {Number(success.price?.amount).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="flex-1 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
                >
                  Add Another
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/seller/products')}
                  className="flex-1 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition-colors"
                >
                  View Products
                </button>
              </div>
            </div>
          )}

          {/* ── Error banner ─────────────────────────────────────── */}
          {apiError && (
            <div role="alert" className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z" />
              </svg>
              {apiError}
            </div>
          )}

          {/* ── Form ─────────────────────────────────────────────── */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">

            {/* Title */}
            <Field
              id="title" label="Product Title" value={form.title}
              onChange={handleChange} onBlur={handleBlur}
              placeholder="e.g. Oversized Graphic Tee"
              error={errors.title} required disabled={loading}
            />

            {/* Description */}
            <Field id="description" label="Description" error={errors.description} required>
              <textarea
                id="description" name="description" value={form.description}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="Describe the product — material, fit, style…"
                disabled={loading} rows={3}
                aria-invalid={!!errors.description}
                aria-describedby={errors.description ? 'description-error' : undefined}
                className={`w-full resize-none rounded-none border-b-2 bg-transparent px-0 py-3 text-sm text-stone-900 placeholder:text-stone-300 outline-none transition-all duration-200 focus:border-stone-900 disabled:cursor-not-allowed disabled:opacity-50 ${errors.description ? 'border-red-400' : 'border-stone-200'}`}
              />
            </Field>

            {/* Price row */}
            <div className="grid grid-cols-2 gap-4">
              <Field
                id="amount" label="Price" type="number" value={form.amount}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="1000" error={errors.amount} required disabled={loading}
              />

              {/* Currency */}
              <Field id="currency" label="Currency" error={errors.currency} required>
                <select
                  id="currency" name="currency" value={form.currency}
                  onChange={handleChange} onBlur={handleBlur} disabled={loading}
                  className={`w-full appearance-none rounded-none border-b-2 bg-transparent px-0 py-3 text-sm text-stone-900 outline-none transition-all duration-200 focus:border-stone-900 disabled:cursor-not-allowed disabled:opacity-50 ${errors.currency ? 'border-red-400' : 'border-stone-200'}`}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
            </div>

            {/* Image upload */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Product Images<span className="ml-0.5 text-red-500">*</span>
                <span className="ml-2 font-normal normal-case tracking-normal text-stone-400">(up to 5)</span>
              </span>

              {/* Drop zone */}
              <div
                onClick={() => !loading && fileRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                role="button"
                tabIndex={0}
                aria-label="Upload product images"
                onKeyDown={(e) => e.key === 'Enter' && fileRef.current?.click()}
                className={`mt-1 flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed py-8 cursor-pointer transition-all duration-200
                  ${dragOver ? 'border-stone-600 bg-stone-50' : 'border-stone-200 hover:border-stone-400 hover:bg-stone-50'}
                  ${loading ? 'opacity-50 cursor-not-allowed' : ''}
                  ${imageError ? 'border-red-300' : ''}`}
              >
                <div className="text-stone-400">
                  <UploadIcon />
                </div>
                <p className="text-sm text-stone-500 font-medium">
                  {dragOver ? 'Drop images here' : 'Click or drag images here'}
                </p>
                <p className="text-xs text-stone-400">PNG, JPG, WEBP — max 5 files</p>
              </div>
              <input
                ref={fileRef} type="file" accept="image/*" multiple
                onChange={handleFileInput} className="hidden" disabled={loading}
              />
              {imageError && <p role="alert" className="text-xs text-red-500 mt-0.5">{imageError}</p>}

              {/* Previews */}
              {images.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {images.map(({ preview }, i) => (
                    <div key={i} className="group relative aspect-square rounded-lg overflow-hidden border border-stone-200">
                      <img src={preview} alt={`preview-${i}`} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        aria-label={`Remove image ${i + 1}`}
                        className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity text-white"
                      >
                        <TrashIcon />
                      </button>
                      {i === 0 && (
                        <span className="absolute bottom-1 left-1 rounded bg-stone-900/80 px-1.5 py-0.5 text-[10px] font-semibold text-white tracking-wide">
                          Cover
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="create-product-submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white tracking-wide transition-all duration-200 hover:bg-stone-800 hover:shadow-lg active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-stone-900 disabled:hover:shadow-none"
            >
              {loading ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Creating product…
                </>
              ) : (
                'Create Product'
              )}
            </button>

            {/* Back link */}
            <p className="text-center text-sm text-stone-500">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="font-semibold text-stone-900 underline underline-offset-2 hover:text-stone-600 transition-colors"
              >
                ← Go back
              </button>
            </p>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Createproduct
