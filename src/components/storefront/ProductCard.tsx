"use client";
import Image from "next/image";
import { Plus, Minus, Info } from "lucide-react";
import { Product } from "@/lib/data/mockProducts";
import { useCartStore } from "@/lib/store/useCartStore";
import { useState } from "react";
import Modal from "@/components/ui/Modal";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { items, addItem, updateQuantity } = useCartStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState("");

  const cartItem = items.find((i) => i.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateQuantity(product.id, quantity - 1);
  };

  return (
    <>
      <div 
        onClick={() => setIsModalOpen(true)}
        className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col cursor-pointer"
      >
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {product.isPopular && (
            <div className="absolute top-4 right-4 bg-[var(--color-green-vibe-dark)] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
              Bestseller
            </div>
          )}
          <div className="absolute top-4 left-4">
            <div className={`w-4 h-4 border ${product.type === 'veg' ? 'border-green-600' : 'border-red-600'} flex items-center justify-center rounded-sm bg-white/80`}>
              <div className={`w-2 h-2 rounded-full ${product.type === 'veg' ? 'bg-green-600' : 'bg-red-600'}`}></div>
            </div>
          </div>
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900 leading-tight">{product.name}</h3>
            <span className="text-lg font-semibold text-[var(--color-green-vibe-primary)]">₹{product.price}</span>
          </div>
          
          <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
          
          <div className="flex gap-3 text-[10px] font-bold text-gray-400 mb-6 uppercase tracking-wider items-center border-t border-b border-gray-50 py-2 mt-auto">
            <div className="flex flex-col"><span className="text-gray-900">{product.kcal}</span>Kcal</div>
            <div className="flex flex-col"><span className="text-gray-900">{product.protein}</span>Protein</div>
            <div className="flex flex-col"><span className="text-gray-900">{product.carbs}</span>Carbs</div>
            <div className="flex flex-col"><span className="text-gray-900">{product.fat}</span>Fat</div>
          </div>

          <div className="flex items-center justify-between gap-4">
            {quantity === 0 ? (
              <button 
                onClick={handleAddToCart}
                className="flex-1 py-2.5 rounded-full border-2 border-[var(--color-green-vibe-primary)] text-[var(--color-green-vibe-primary)] font-bold hover:bg-[var(--color-green-vibe-primary)] hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            ) : (
              <div className="flex-1 flex items-center justify-between bg-[var(--color-green-vibe-primary)] text-white rounded-full p-1 border-2 border-[var(--color-green-vibe-primary)]">
                <button onClick={handleDecrement} className="p-1.5 hover:bg-white/20 rounded-full transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold">{quantity}</span>
                <button onClick={handleIncrement} className="p-1.5 hover:bg-white/20 rounded-full transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="p-2.5 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="flex flex-col md:flex-row h-full">
          <div className="md:w-1/2 relative h-72 md:h-auto">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-4 h-4 border ${product.type === 'veg' ? 'border-green-600' : 'border-red-600'} flex items-center justify-center rounded-sm`}>
                <div className={`w-2 h-2 rounded-full ${product.type === 'veg' ? 'bg-green-600' : 'bg-red-600'}`}></div>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{product.category}</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">{product.name}</h2>
            <p className="text-2xl font-bold text-[var(--color-green-vibe-primary)] mb-6">₹{product.price}</p>
            
            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-widest">Nutritional Info (per serving)</h4>
              <div className="grid grid-cols-4 gap-4">
                <div className="flex flex-col"><span className="text-xl font-bold text-gray-900">{product.kcal}</span><span className="text-[10px] text-gray-400 font-bold uppercase">Kcal</span></div>
                <div className="flex flex-col"><span className="text-xl font-bold text-gray-900">{product.protein}</span><span className="text-[10px] text-gray-400 font-bold uppercase">Prot</span></div>
                <div className="flex flex-col"><span className="text-xl font-bold text-gray-900">{product.carbs}</span><span className="text-[10px] text-gray-400 font-bold uppercase">Carb</span></div>
                <div className="flex flex-col"><span className="text-xl font-bold text-gray-900">{product.fat}</span><span className="text-[10px] text-gray-400 font-bold uppercase">Fat</span></div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="font-bold text-gray-900 mb-2 uppercase text-xs tracking-widest">Description</h4>
              <p className="text-gray-500 leading-relaxed">{product.description}</p>
            </div>

            <div className="mb-8">
              <h4 className="font-bold text-gray-900 mb-2 uppercase text-xs tracking-widest">Customise your order</h4>
              <textarea 
                placeholder="Add special instructions (e.g. no onions, extra dressing...)"
                className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-[var(--color-green-vibe-primary)] transition-all resize-none h-24"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
              />
            </div>

            <div className="mt-auto flex items-center gap-4">
              <div className="flex items-center bg-gray-100 rounded-full p-1 border-2 border-gray-100">
                <button 
                  onClick={handleDecrement} 
                  disabled={quantity === 0}
                  className="p-2 hover:bg-white rounded-full transition-colors disabled:opacity-30"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-10 text-center font-bold">{quantity}</span>
                <button onClick={handleIncrement} className="p-2 hover:bg-white rounded-full transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              <button 
                onClick={quantity === 0 ? handleAddToCart : () => setIsModalOpen(false)}
                className="flex-1 bg-[var(--color-green-vibe-dark)] text-white py-4 rounded-full font-black hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg hover:shadow-[var(--color-green-vibe-primary-light)]"
              >
                {quantity === 0 ? `Add to Cart • ₹${product.price}` : 'Update Order'}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
