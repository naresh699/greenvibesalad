"use client";
import { useCartStore } from "@/lib/store/useCartStore";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, CreditCard, ChevronRight, CheckCircle2, Smartphone, Building, Wallet, Loader2, Plus, Home as HomeIcon, Briefcase } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { mockProducts } from "@/lib/data/mockProducts";
import { X } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Array<{ id: string; type: string; address: string; isDefault: boolean }>;
}

interface Address {
  id: string;
  type: "Home" | "Office" | "Other";
  address: string;
  isDefault: boolean;
}

interface OrderItem {
  product: typeof mockProducts[0];
  quantity: number;
}

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "wallet" | "cod">("upi");
  const [selectedUPIApp, setSelectedUPIApp] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isAddressPanelOpen, setIsAddressPanelOpen] = useState(false);
  const [newAddress, setNewAddress] = useState({ type: "Home" as const, address: "", isDefault: false });
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const userStr = localStorage.getItem('greenvibe_current_user');
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);
      const defaultAddr = userData.addresses?.find((a: any) => a.isDefault);
      if (defaultAddr) setSelectedAddress(defaultAddr);
    }
  }, []);

  const handleSaveAddress = () => {
    if (!newAddress.address.trim()) return;
    
    const addr: Address = {
      id: "addr_" + Date.now(),
      type: newAddress.type,
      address: newAddress.address,
      isDefault: newAddress.isDefault || (user?.addresses?.length || 0) === 0
    };

    let updatedUser: User;
    if (user) {
      let updatedAddresses = [...(user.addresses || [])];
      if (newAddress.isDefault) {
        updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
      }
      updatedAddresses.push(addr);
      updatedUser = { ...user, addresses: updatedAddresses };
    } else {
      updatedUser = {
        id: "guest_" + Date.now(),
        name: "Guest",
        email: "",
        phone: "",
        addresses: [addr]
      };
    }

    localStorage.setItem('greenvibe_current_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setSelectedAddress(addr);
    setIsAddressPanelOpen(false);
    setNewAddress({ type: "Home", address: "", isDefault: false });
  };

  const selectSavedAddress = (addr: any) => {
    setSelectedAddress(addr);
  };

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const delivery = subtotal > 500 ? 0 : 50;
  const discount = 0;
  const total = subtotal + tax + delivery - discount;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Please select a delivery address");
      return;
    }

    setIsProcessing(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newOrderId = "GV-" + Math.floor(1000 + Math.random() * 9000);
      setOrderId(newOrderId);
      
      const ordersStr = localStorage.getItem('greenvibe_orders');
      const orders = ordersStr ? JSON.parse(ordersStr) : [];
      orders.unshift({
        id: newOrderId,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        total: total,
        items: items.map((i: OrderItem) => `${i.product.name} (${i.quantity})`).join(", "),
        status: "Preparing",
        isLive: true,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('greenvibe_orders', JSON.stringify(orders));
      
      clearCart();
      setOrderPlaced(true);
    } catch (error) {
      console.error("Order failed:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadInvoice = () => {
    const invoiceContent = `
<!DOCTYPE html>
<html>
<head>
  <title>Invoice - ${orderId}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
    .logo { font-size: 24px; font-weight: bold; color: #1a3826; }
    .invoice-details { text-align: right; }
    h1 { font-size: 32px; color: #1a3826; margin: 0; }
    .details { display: flex; justify-content: space-between; margin: 30px 0; }
    .items { width: 100%; border-collapse: collapse; }
    .items th, .items td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    .items th { background: #f9f9f9; font-weight: bold; }
    .totals { margin-top: 20px; text-align: right; }
    .totals div { margin: 8px 0; }
    .total { font-size: 20px; font-weight: bold; color: #1a3826; }
    .footer { margin-top: 60px; text-align: center; color: #888; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">GREEN VIBE</div>
    <div class="invoice-details">
      <h1>INVOICE</h1>
      <p>Order ID: ${orderId}</p>
      <p>Date: ${new Date().toLocaleDateString()}</p>
    </div>
  </div>
  <div class="details">
    <div>
      <strong>Bill To:</strong><br/>
      ${user?.name || 'Guest'}<br/>
      ${selectedAddress?.address || 'Address not available'}<br/>
      ${user?.phone || ''}
    </div>
  </div>
  <table class="items">
    <thead>
      <tr>
        <th>Item</th>
        <th>Qty</th>
        <th>Price</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      ${items.map((item: OrderItem) => `
        <tr>
          <td>${item.product.name}</td>
          <td>${item.quantity}</td>
          <td>₹${item.product.price}</td>
          <td>₹${item.product.price * item.quantity}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>
  <div class="totals">
    <div>Subtotal: ₹${subtotal.toFixed(2)}</div>
    <div>Tax (5%): ₹${tax.toFixed(2)}</div>
    <div>Delivery: ${delivery === 0 ? 'FREE' : '₹' + delivery.toFixed(2)}</div>
    <div class="total">Total: ₹${total.toFixed(2)}</div>
  </div>
  <div class="footer">
    <p>Thank you for choosing Green Vibe Salad!</p>
    <p>For queries: support@greenvibesalad.com | +91 9899912259</p>
  </div>
</body>
</html>
    `;
    
    const blob = new Blob([invoiceContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${orderId}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!mounted) return null;

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-2xl text-center max-w-lg"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </motion.div>
          <h2 className="text-4xl font-black text-gray-900 uppercase italic mb-4">Order Placed!</h2>
          <p className="text-gray-500 font-medium mb-2">Your order <span className="font-black text-[var(--color-green-vibe-primary)]">#{orderId}</span> has been confirmed.</p>
          <p className="text-gray-400 text-sm mb-8">You will receive a confirmation SMS shortly.</p>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={handleDownloadInvoice}
              className="w-full py-4 bg-gray-100 text-gray-700 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
            >
              Download Invoice
            </button>
            <button 
              onClick={() => router.push('/dashboard/orders')}
              className="w-full py-4 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl"
            >
              Track Order
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0 && !isProcessing) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-3xl font-black text-gray-900 mb-4 uppercase italic">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8 font-medium">Add some fresh vibes to your cart before checking out.</p>
        <Link href="/menu" className="bg-[var(--color-green-vibe-primary)] text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-all shadow-lg hover:shadow-xl">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Left Side - Checkout Details */}
        <div className="flex-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <Link href="/menu" className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <h1 className="text-2xl font-black text-gray-900 uppercase">Checkout</h1>
            </div>

            {/* Delivery Address */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[var(--color-green-vibe-primary)]" />
                  Delivery Address
                </h2>
              </div>
              
              {user?.addresses && user.addresses.length > 0 ? (
                <div className="space-y-3 mb-4">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Saved Addresses</p>
                  {user.addresses.map((addr: any) => (
                    <div 
                      key={addr.id}
                      onClick={() => selectSavedAddress(addr)}
                      className={`p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                        selectedAddress?.id === addr.id 
                          ? 'border-[var(--color-green-vibe-primary)] bg-green-50' 
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 text-sm flex items-center gap-2">
                            {addr.type === 'Home' ? <HomeIcon className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
                            {addr.type}
                            {addr.isDefault && <span className="text-[9px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Default</span>}
                          </p>
                          <p className="text-gray-600 text-sm mt-1">{addr.address}</p>
                        </div>
                        {selectedAddress?.id === addr.id && (
                          <CheckCircle2 className="w-5 h-5 text-[var(--color-green-vibe-primary)]" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              <button 
                onClick={() => setIsAddressPanelOpen(true)}
                className="flex items-center gap-2 text-[var(--color-green-vibe-primary)] font-bold text-sm hover:underline"
              >
                <Plus className="w-4 h-4" /> Add New Address
              </button>
            </div>

            {/* Payment Method */}
            <div className="mb-10">
              <h2 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
                <CreditCard className="w-5 h-5 text-[var(--color-green-vibe-primary)]" />
                Payment Method
              </h2>
              
              <div className="space-y-3">
                <label className={`block p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-[var(--color-green-vibe-primary)] bg-green-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="payment" className="hidden" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-6 h-6 text-[var(--color-green-vibe-primary)]" />
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm">UPI</p>
                      <p className="text-gray-500 text-xs">Google Pay, PhonePe, Paytm</p>
                    </div>
                    {paymentMethod === 'upi' && <CheckCircle2 className="w-5 h-5 text-[var(--color-green-vibe-primary)]" />}
                  </div>
                  {paymentMethod === 'upi' && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex gap-2 mb-3">
                        {['gpay', 'phonepe', 'paytm'].map(app => (
                          <button 
                            key={app}
                            onClick={() => setSelectedUPIApp(app)}
                            className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${selectedUPIApp === app ? 'bg-[var(--color-green-vibe-primary)] text-white' : 'bg-white text-gray-500 border border-gray-100'}`}
                          >
                            {app.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </label>

                <label className={`block p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-[var(--color-green-vibe-primary)] bg-green-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="payment" className="hidden" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-[var(--color-green-vibe-primary)]" />
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm">Debit / Credit Card</p>
                      <p className="text-gray-500 text-xs">Visa, Mastercard, RuPay</p>
                    </div>
                    {paymentMethod === 'card' && <CheckCircle2 className="w-5 h-5 text-[var(--color-green-vibe-primary)]" />}
                  </div>
                </label>

                <label className={`block p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'wallet' ? 'border-[var(--color-green-vibe-primary)] bg-green-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="payment" className="hidden" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} />
                  <div className="flex items-center gap-3">
                    <Wallet className="w-6 h-6 text-[var(--color-green-vibe-primary)]" />
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm">Wallets</p>
                      <p className="text-gray-500 text-xs">Paytm, Amazon Pay, Mobikwik</p>
                    </div>
                    {paymentMethod === 'wallet' && <CheckCircle2 className="w-5 h-5 text-[var(--color-green-vibe-primary)]" />}
                  </div>
                </label>

                <label className={`block p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-[var(--color-green-vibe-primary)] bg-green-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="payment" className="hidden" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <div className="flex items-center gap-3">
                    <Building className="w-6 h-6 text-[var(--color-green-vibe-primary)]" />
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm">Cash on Delivery</p>
                      <p className="text-gray-500 text-xs">Pay when you receive</p>
                    </div>
                    {paymentMethod === 'cod' && <CheckCircle2 className="w-5 h-5 text-[var(--color-green-vibe-primary)]" />}
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="font-bold text-gray-900 uppercase tracking-widest text-sm mb-6 pb-4 border-b border-gray-100">Order Summary</h2>
            
            <div className="space-y-4 max-h-[40vh] overflow-y-auto mb-6 pr-2 scrollbar-hide">
              {items.map((item: OrderItem) => (
                <div key={item.product.id} className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-xl relative overflow-hidden flex-shrink-0">
                     <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-gray-900">{item.product.name}</p>
                    <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                    <p className="font-bold text-sm text-[var(--color-green-vibe-primary)] mt-1">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-100 mb-6 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (5%)</span>
                <span className="font-medium text-gray-900">₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                {delivery === 0 ? (
                  <span className="font-bold tracking-widest text-green-500 uppercase text-xs">Free</span>
                ) : (
                  <span className="font-medium text-gray-900">₹{delivery.toFixed(2)}</span>
                )}
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span className="font-medium">-₹{discount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between text-lg font-black text-gray-900 pt-4 border-t border-gray-100 mb-8">
              <span>Total to Pay</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button 
              onClick={handlePlaceOrder}
              disabled={isProcessing || !selectedAddress}
              className="w-full bg-[var(--color-green-vibe-dark)] text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl disabled:opacity-70 flex justify-center items-center gap-2 group"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Place Order <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            <p className="text-center text-[10px] text-gray-400 font-medium uppercase tracking-widest mt-4">Secure Payments via Razorpay</p>
          </div>
        </div>
      </div>

      {/* Add Address Slide Panel */}
      <AnimatePresence>
        {isAddressPanelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[998]"
              onClick={() => setIsAddressPanelOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-[999] shadow-2xl overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-black text-gray-900 uppercase italic">Add New Address</h2>
                  <button onClick={() => setIsAddressPanelOpen(false)} className="p-3 bg-gray-100 rounded-full text-gray-400 hover:bg-gray-200">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Label Type</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: 'Home', label: 'Home', icon: <HomeIcon className="w-5 h-5" /> },
                        { id: 'Office', label: 'Office', icon: <Briefcase className="w-5 h-5" /> },
                        { id: 'Other', label: 'Other', icon: <MapPin className="w-5 h-5" /> }
                      ].map(type => (
                        <button 
                          key={type.id} 
                          type="button"
                          onClick={() => setNewAddress({...newAddress, type: type.id as any})}
                          className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all border-2 ${newAddress.type === type.id ? 'border-[var(--color-green-vibe-primary)] bg-green-50 text-[var(--color-green-vibe-dark)]' : 'border-gray-50 bg-gray-50 text-gray-400'}`}
                        >
                          {type.icon}
                          <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Complete Address</label>
                    <textarea 
                      value={newAddress.address} 
                      onChange={e => setNewAddress({...newAddress, address: e.target.value})} 
                      placeholder="Flat/House No., Building, Street, Area, City, Pincode" 
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none resize-none h-32"
                      required
                    />
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={newAddress.isDefault}
                      onChange={e => setNewAddress({...newAddress, isDefault: e.target.checked})}
                      className="w-5 h-5 text-[var(--color-green-vibe-primary)] border-gray-200 rounded" 
                    />
                    <span className="text-sm font-medium text-gray-600">Set as default address</span>
                  </label>

                  <button 
                    onClick={handleSaveAddress}
                    disabled={!newAddress.address.trim()}
                    className="w-full py-5 bg-[var(--color-green-vibe-dark)] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl disabled:opacity-50"
                  >
                    Save Address
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}