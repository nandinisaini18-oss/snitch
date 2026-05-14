import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from "react-router"
import { useProduct } from '../hooks/useProduct'

/* ── Icons ───────────────────────────────────────────────────────── */
const ArrowLeftIcon = () => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
)

const PlusIcon = () => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
)

const EditIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
  </svg>
)

const CheckIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
)

const CloseIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const TrashIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
  </svg>
)

const UploadIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
  </svg>
)

/* ── Components ──────────────────────────────────────────────────── */
const SellerProductDetails = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { handlegetproductDetails } = useProduct()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [variants, setVariants] = useState([])

  // Modal / Add Variant State
  const [isAddingVariant, setIsAddingVariant] = useState(false)
  const fileRef = useRef(null)
  
  const [newVariant, setNewVariant] = useState({
    stock: 0,
    priceAmount: '',
    priceCurrency: 'INR',
    attributes: [{ key: '', value: '' }],
    imageObj: null
  })

  // Edit Stock State
  const [editingStockIdx, setEditingStockIdx] = useState(null)
  const [editingStockValue, setEditingStockValue] = useState(0)

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        const data = await handlegetproductDetails(productId)
        if (data) {
          setProduct(data)
          setVariants(data.variants || [])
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

  /* ── Variant Management Handlers ───────────────────────────────── */
  
  const handleStockEditClick = (idx, currentStock) => {
    setEditingStockIdx(idx)
    setEditingStockValue(currentStock || 0)
  }

  const handleStockSave = (idx) => {
    // In a real app, make an API call to update stock here
    const updatedVariants = [...variants]
    updatedVariants[idx].stock = editingStockValue
    setVariants(updatedVariants)
    setEditingStockIdx(null)
  }

  const handleStockCancel = () => {
    setEditingStockIdx(null)
  }

  const handleDeleteVariant = (idx) => {
    // In a real app, make an API call to delete variant here
    setVariants(variants.filter((_, i) => i !== idx))
  }

  /* ── Add Variant Handlers ──────────────────────────────────────── */

  const handleAttributeChange = (idx, field, value) => {
    const updatedAttrs = [...newVariant.attributes]
    updatedAttrs[idx][field] = value
    setNewVariant({ ...newVariant, attributes: updatedAttrs })
  }

  const addAttributeField = () => {
    setNewVariant({
      ...newVariant,
      attributes: [...newVariant.attributes, { key: '', value: '' }]
    })
  }

  const removeAttributeField = (idx) => {
    const updatedAttrs = newVariant.attributes.filter((_, i) => i !== idx)
    setNewVariant({ ...newVariant, attributes: updatedAttrs })
  }

  const handleVariantImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setNewVariant({
        ...newVariant,
        imageObj: { file, preview: URL.createObjectURL(file) }
      })
    }
    e.target.value = ''
  }

  const handleAddVariantSubmit = (e) => {
    e.preventDefault()
    
    // Convert attributes array to an object Map
    const attrsObj = {}
    newVariant.attributes.forEach(attr => {
      if (attr.key.trim() && attr.value.trim()) {
        attrsObj[attr.key.trim()] = attr.value.trim()
      }
    })

    const constructedVariant = {
      stock: Number(newVariant.stock),
      price: {
        amount: newVariant.priceAmount || product?.price?.amount || '0',
        currency: newVariant.priceCurrency
      },
      attributes: attrsObj,
      // For UI demonstration, push preview URL
      image: newVariant.imageObj ? [{ url: newVariant.imageObj.preview }] : [] 
    }

    // In a real app, make an API call to save new variant here
    setVariants([...variants, constructedVariant])
    
    // Reset Form
    setIsAddingVariant(false)
    setNewVariant({
      stock: 0,
      priceAmount: '',
      priceCurrency: 'INR',
      attributes: [{ key: '', value: '' }],
      imageObj: null
    })
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-stone-300 border-t-stone-900"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        <p className="text-stone-500">Product not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50 pb-20 pt-8">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Header / Back Button */}
        <button
          onClick={() => navigate('/seller/dashboard')}
          className="group mb-8 flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
        >
          <span className="transition-transform group-hover:-translate-x-1"><ArrowLeftIcon /></span>
          Back to Dashboard
        </button>

        {/* Product Overview Card */}
        <div className="mb-10 flex flex-col gap-6 rounded-2xl bg-white p-6 shadow-sm border border-stone-100 sm:flex-row sm:items-center">
          <div className="h-32 w-32 flex-shrink-0 overflow-hidden rounded-xl bg-stone-100 border border-stone-200">
            {product.image?.[0]?.url ? (
              <img src={product.image[0].url} alt={product.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-stone-400">No Image</div>
            )}
          </div>
          <div className="flex flex-1 flex-col">
            <h1 className="text-2xl font-bold tracking-tight text-stone-900">{product.title}</h1>
            <p className="mt-2 text-sm text-stone-500 line-clamp-2">{product.description}</p>
            <div className="mt-4 flex items-center gap-4">
              <span className="inline-flex items-center rounded-md bg-stone-100 px-2.5 py-1 text-sm font-medium text-stone-800">
                Base Price: {product.price?.currency} {product.price?.amount || 'N/A'}
              </span>
              <span className="text-sm text-stone-400">ID: {product._id}</span>
            </div>
          </div>
        </div>

        {/* Variants Section */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-stone-900">Manage Variants</h2>
          <button
            onClick={() => setIsAddingVariant(true)}
            className="flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-800 focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
          >
            <PlusIcon />
            Add Variant
          </button>
        </div>

        {variants.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-200 bg-white py-16 text-center">
            <div className="rounded-full bg-stone-50 p-4 mb-4">
              <svg className="h-8 w-8 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H6.911a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-stone-900">No variants yet</h3>
            <p className="mt-1 text-sm text-stone-500">Get started by creating a new product variant.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {variants.map((variant, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all hover:shadow-md">
                
                {/* Delete button (hover) */}
                <button
                  onClick={() => handleDeleteVariant(idx)}
                  className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-500 opacity-0 shadow backdrop-blur transition-opacity hover:bg-red-50 group-hover:opacity-100"
                  title="Delete Variant"
                >
                  <TrashIcon />
                </button>

                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100 border-b border-stone-100">
                  {variant.image?.[0]?.url ? (
                    <img src={variant.image[0].url} alt="Variant" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-stone-400">No Image</div>
                  )}
                </div>
                
                <div className="p-5">
                  {/* Attributes */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {variant.attributes && Object.entries(variant.attributes).map(([key, val]) => (
                      <span key={key} className="inline-flex rounded-md bg-stone-100 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-stone-600">
                        {key}: <span className="ml-1 text-stone-900">{val}</span>
                      </span>
                    ))}
                    {(!variant.attributes || Object.keys(variant.attributes).length === 0) && (
                      <span className="text-xs text-stone-400 italic">No attributes</span>
                    )}
                  </div>
                  
                  <div className="flex items-end justify-between border-t border-stone-100 pt-4">
                    {/* Price */}
                    <div>
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-widest">Price</p>
                      <p className="mt-1 text-lg font-bold text-stone-900">
                        {variant.price?.currency || 'INR'} {variant.price?.amount || product?.price?.amount || '0'}
                      </p>
                    </div>

                    {/* Stock */}
                    <div className="text-right">
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-widest mb-1">Stock</p>
                      {editingStockIdx === idx ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            min="0"
                            value={editingStockValue}
                            onChange={(e) => setEditingStockValue(Number(e.target.value))}
                            className="w-16 rounded border border-stone-300 px-2 py-1 text-sm text-stone-900 outline-none focus:border-stone-900"
                            autoFocus
                          />
                          <button onClick={() => handleStockSave(idx)} className="rounded p-1 text-emerald-600 hover:bg-emerald-50">
                            <CheckIcon />
                          </button>
                          <button onClick={handleStockCancel} className="rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600">
                            <CloseIcon />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2 group/stock cursor-pointer" onClick={() => handleStockEditClick(idx, variant.stock)}>
                          <span className={`text-lg font-bold ${variant.stock > 0 ? 'text-stone-900' : 'text-red-500'}`}>
                            {variant.stock || 0}
                          </span>
                          <span className="text-stone-300 transition-colors group-hover/stock:text-stone-600">
                            <EditIcon />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Add Variant Modal ──────────────────────────────────────── */}
      {isAddingVariant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
              <h3 className="text-lg font-bold text-stone-900">Create New Variant</h3>
              <button
                onClick={() => setIsAddingVariant(false)}
                className="rounded-full p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-600 transition-colors"
              >
                <CloseIcon />
              </button>
            </div>

            <form onSubmit={handleAddVariantSubmit} className="p-6">
              
              <div className="mb-6 flex gap-6">
                {/* Image Upload Area */}
                <div className="flex-shrink-0">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-stone-500">Image</p>
                  <div 
                    onClick={() => fileRef.current?.click()}
                    className="group relative flex h-28 w-28 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-stone-200 bg-stone-50 transition-colors hover:border-stone-400 hover:bg-stone-100"
                  >
                    {newVariant.imageObj ? (
                      <>
                        <img src={newVariant.imageObj.preview} alt="Preview" className="h-full w-full object-cover" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 text-white">
                          <EditIcon />
                        </div>
                      </>
                    ) : (
                      <div className="text-stone-400 group-hover:text-stone-500 flex flex-col items-center">
                        <UploadIcon />
                        <span className="mt-1 text-[10px] font-medium uppercase tracking-wider">Upload</span>
                      </div>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleVariantImageUpload} className="hidden" />
                </div>

                {/* Price & Stock */}
                <div className="flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-stone-500">Stock Quantity</label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={newVariant.stock}
                      onChange={(e) => setNewVariant({ ...newVariant, stock: e.target.value })}
                      className="w-full rounded-none border-b-2 border-stone-200 bg-transparent px-0 py-2 text-sm text-stone-900 outline-none transition-colors focus:border-stone-900"
                    />
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-stone-500">Price</label>
                      <input
                        type="number"
                        placeholder={product?.price?.amount || "Amount"}
                        value={newVariant.priceAmount}
                        onChange={(e) => setNewVariant({ ...newVariant, priceAmount: e.target.value })}
                        className="w-full rounded-none border-b-2 border-stone-200 bg-transparent px-0 py-2 text-sm text-stone-900 outline-none transition-colors focus:border-stone-900"
                      />
                    </div>
                    <div className="w-1/3">
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-stone-500">Currency</label>
                      <select
                        value={newVariant.priceCurrency}
                        onChange={(e) => setNewVariant({ ...newVariant, priceCurrency: e.target.value })}
                        className="w-full rounded-none border-b-2 border-stone-200 bg-transparent px-0 py-2 text-sm text-stone-900 outline-none transition-colors focus:border-stone-900"
                      >
                        <option value="INR">INR</option>
                        <option value="USD">USD</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Attributes Section */}
              <div className="mb-8">
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-widest text-stone-500">Attributes</label>
                  <button
                    type="button"
                    onClick={addAttributeField}
                    className="flex items-center gap-1 text-xs font-medium text-stone-900 hover:text-stone-600"
                  >
                    <PlusIcon /> Add Attribute
                  </button>
                </div>
                
                <div className="flex flex-col gap-3 max-h-40 overflow-y-auto pr-2">
                  {newVariant.attributes.map((attr, idx) => (
                    <div key={idx} className="flex items-end gap-3">
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder="Key (e.g. Size)"
                          value={attr.key}
                          onChange={(e) => handleAttributeChange(idx, 'key', e.target.value)}
                          className="w-full rounded-md border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-900 focus:bg-white transition-colors"
                        />
                      </div>
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder="Value (e.g. XL)"
                          value={attr.value}
                          onChange={(e) => handleAttributeChange(idx, 'value', e.target.value)}
                          className="w-full rounded-md border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-900 focus:bg-white transition-colors"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttributeField(idx)}
                        disabled={newVariant.attributes.length === 1}
                        className="mb-1 p-2 text-stone-400 hover:text-red-500 disabled:opacity-30 disabled:hover:text-stone-400 transition-colors"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 border-t border-stone-100 pt-6">
                <button
                  type="button"
                  onClick={() => setIsAddingVariant(false)}
                  className="rounded-lg px-5 py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-stone-800 hover:shadow-md active:scale-95"
                >
                  Save Variant
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default SellerProductDetails
