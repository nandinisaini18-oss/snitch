import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useCart } from '../hooks/useCart';
import { useNavigate } from "react-router"
import { useRazorpay} from "react-razorpay"

const Cart = () => {
  const navigate = useNavigate()
  const { handleGetCart , handleIncrementQuantity , handleDecrementQuantity , handleCreateOrder , handleVerifyCartOrder} = useCart();
  const items = useSelector(state => state.cart.items);
  const { error, isLoading, Razorpay } = useRazorpay();
  const user = useSelector(state => state.user)

  useEffect(() => {
    handleGetCart();
  }, []);

  const calculateSubtotal = () => {
  return (
    items?.reduce(
      (total, item) =>
        total +
        Number(item.product?.price?.amount || 0) * item.quantity,
      0
    ) || 0
  );
};

 async function handleCheckout(){
  const order = await handleCreateOrder()
  console.log(order)
    const options = {
      key: "rzp_test_Sn9XFlvu9halSY",
      amount: order.amount,
      currency: order.currency,
      name: "Snitch",
      description: "Test Transaction",
      order_id: order.id,
      handler: async (response) => {

                const isValid = await handleVerifyCartOrder(response)

                if (isValid) {
                    navigate(`/order-success?order_id=${response?.razorpay_order_id}`)
                }
            },
      prefill: {
        name: user?.fullname,
        email: user?.email,
        contact: user?.contact,
      },
      theme: {
        color: "#F37254",
      },
    };
    const rzp = new window.Razorpay(options)
    rzp.open()
}

  const subtotal = calculateSubtotal();
  const total = subtotal 

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-light tracking-tight text-stone-900 mb-8">Shopping Cart</h1>
        
        {!items || items.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-16 text-center max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-2xl font-medium text-stone-900 mb-3">Your cart is empty</h2>
            <p className="text-stone-500 mb-8 text-lg">Looks like you haven't added anything to your cart yet.</p>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2">
              Continue Shopping
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
                <ul className="divide-y divide-stone-100">
                  {items.map((item) => (
                    <li key={item._id} className="p-6 sm:p-8 flex flex-col sm:flex-row gap-8 hover:bg-stone-50/50 transition-colors group">
                      <div className="w-full sm:w-40 h-40 flex-shrink-0 bg-stone-100 rounded-2xl overflow-hidden relative">
                        <img 
                          src={item.product?.image?.[0]?.url || 'https://via.placeholder.com/300'} 
                          alt={item.product?.title || 'Product Image'} 
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-4 mb-2">
                            <h3 className="text-xl font-medium text-stone-900 line-clamp-1">{item.product?.title}</h3>
                            <p className="text-xl font-medium text-stone-900 flex-shrink-0">
                              INR {item.product?.price?.amount}
                            </p>
                          </div>
                          <p className="text-stone-500 line-clamp-2 mt-1">{item.product?.description}</p>
                        </div>
                        
                        <div className="flex items-center justify-between mt-6">
                          <div className="flex items-center border border-stone-200 rounded-full bg-white shadow-sm overflow-hidden">
                            <button 
                            disabled={item.quantity <= 1}
                            onClick={() => handleDecrementQuantity({productId : item.product._id})}
                            className="px-4 py-2 text-stone-400 hover:text-stone-800 hover:bg-stone-50 transition-colors">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            <span className="w-8 text-center text-sm font-medium text-stone-700">{item.quantity}</span>
                            <button
                            onClick={() => {handleIncrementQuantity({productId : item.product._id})}}
                             className="px-4 py-2 text-stone-400 hover:text-stone-800 hover:bg-stone-50 transition-colors">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            </button>
                          </div>
                          
                          <button className="text-sm text-stone-400 hover:text-rose-500 font-medium flex items-center gap-1.5 transition-colors px-3 py-2 rounded-lg hover:bg-rose-50">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            <span className="hidden sm:inline">Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 sticky top-8">
                <h2 className="text-xl font-medium text-stone-900 mb-8">Order Summary</h2>
                
                <div className="space-y-5 text-stone-600 mb-8">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-stone-900">INR {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-medium text-emerald-600">Free</span>
                  </div>
                </div>
                
                <div className="border-t border-stone-100 pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-base font-medium text-stone-900">Total</span>
                    <span className="text-3xl font-light text-stone-900">INR {total.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-stone-400 mt-2">Prices include VAT where applicable</p>
                </div>
                
                <button
                onClick={handleCheckout} className="w-full bg-stone-900 hover:bg-stone-800 text-white py-4.5 rounded-full font-medium text-lg transition-all shadow-md hover:shadow-xl flex justify-center items-center gap-3">
                  <span>Proceed to checkout</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
                
                <div className="mt-6 text-center">
                  <p className="text-sm text-stone-500 flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Secure Encrypted Checkout
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
