"use client";
import React, { useState, useEffect } from "react";
import { mockProducts, Product } from "@/lib/data/mockProducts";
import Image from "next/image";
import { Plus, Edit2, Trash2, Search, Filter, Image as ImageIcon } from "lucide-react";

interface AdminProduct extends Product {
  isAvailable: boolean;
}

export default function CatalogManagerPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingProduct, setSelectedProduct] = useState<AdminProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const productsStr = localStorage.getItem('greenvibe_products');
    if (productsStr) {
      setProducts(JSON.parse(productsStr));
    } else {
      setProducts(mockProducts.map(p => ({ ...p, isAvailable: true })));
    }
    setIsLoaded(true);
  }, []);

  const saveProducts = (newProducts: AdminProduct[]) => {
    setProducts(newProducts);
    localStorage.setItem('greenvibe_products', JSON.stringify(newProducts));
  };

  const toggleAvailability = (id: string) => {
    const updated = products.map(p => p.id === id ? { ...p, isAvailable: !p.isAvailable } : p);
    saveProducts(updated);
  };

  const handleOpenAdd = () => {
    setSelectedProduct({
      id: `p_${Date.now()}`,
      name: "",
      description: "",
      price: 0,
      category: "Salads",
      imageUrl: "",
      kcal: 0,
      protein: "",
      carbs: "",
      fat: "",
      type: "veg",
      isAvailable: true
    });
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (product: AdminProduct) => {
    setSelectedProduct({ ...product });
    setIsDrawerOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this item from catalog?")) {
      const updated = products.filter(p => p.id !== id);
      saveProducts(updated);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    
    const exists = products.find(p => p.id === editingProduct.id);
    let updated: AdminProduct[];
    if (exists) {
      updated = products.map(p => p.id === editingProduct.id ? editingProduct : p);
    } else {
      updated = [...products, editingProduct];
    }
    saveProducts(updated);
    setIsDrawerOpen(false);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isLoaded) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Catalog Manager</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Manage your menu items and nutrition data</p>
         </div>
         <button 
           onClick={handleOpenAdd}
           className="px-8 py-3 bg-gray-900 text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg flex items-center gap-2 transform active:scale-95"
         >
           <Plus className="w-4 h-4" /> Add New Item
         </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
         <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 text-sm font-medium focus:ring-2 focus:ring-green-100 transition-all" 
            />
         </div>
         <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-gray-900 transition-colors">
            <Filter className="w-5 h-5" />
         </button>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400">Product Info</th>
                <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400">Nutrition (Macros)</th>
                <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400">Inventory</th>
                <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50/30 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-gray-50 shadow-sm flex-shrink-0">
                        <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-black text-gray-900 uppercase italic tracking-tight">{product.name}</p>
                          <div className={`w-2.5 h-2.5 border ${product.type === 'veg' ? 'border-green-600' : 'border-red-600'} flex items-center justify-center rounded-[2px]`}>
                            <div className={`w-1 h-1 rounded-full ${product.type === 'veg' ? 'bg-green-600' : 'bg-red-600'}`}></div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{product.category}</span>
                          <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                          <span className="text-sm font-black text-[var(--color-green-vibe-primary)] tracking-tight">₹{product.price}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                       <div className="text-center px-3 py-1 bg-gray-50 rounded-lg border border-gray-100">
                          <p className="text-[10px] font-black text-gray-900">{product.kcal}</p>
                          <p className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">Kcal</p>
                       </div>
                       <div className="text-center px-3 py-1 bg-gray-50 rounded-lg border border-gray-100">
                          <p className="text-[10px] font-black text-gray-900">{product.protein}</p>
                          <p className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">Prot</p>
                       </div>
                       <div className="text-center px-3 py-1 bg-gray-50 rounded-lg border border-gray-100">
                          <p className="text-[10px] font-black text-gray-900">{product.carbs}</p>
                          <p className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">Carb</p>
                       </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={product.isAvailable} onChange={() => toggleAvailability(product.id)} />
                      <div className="w-10 h-5 bg-gray-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--color-green-vibe-primary)]"></div>
                      <span className="ml-3 text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-600">
                        {product.isAvailable ? "In Stock" : <span className="text-red-500">Out</span>}
                      </span>
                    </label>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenEdit(product)}
                        className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isDrawerOpen && editingProduct && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[998]" onClick={() => setIsDrawerOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-full sm:w-[600px] bg-white z-[999] shadow-2xl overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900 uppercase italic">
                  {products.find(p => p.id === editingProduct.id) ? "Edit Product" : "New Product"}
                </h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-3 bg-gray-100 rounded-full text-gray-400 hover:bg-gray-200">✕</button>
              </div>

              <form onSubmit={handleSave} className="space-y-10">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                     <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Product Name</label>
                     <input 
                       type="text" 
                       value={editingProduct.name}
                       onChange={e => setSelectedProduct({...editingProduct, name: e.target.value})}
                       required
                       placeholder="e.g., Avocado Zen Salad"
                       className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none" 
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Category</label>
                     <select 
                       value={editingProduct.category}
                       onChange={e => setSelectedProduct({...editingProduct, category: e.target.value as any})}
                       className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none cursor-pointer"
                     >
                       <option value="Salads">Salads</option>
                       <option value="Bowls">Bowls</option>
                       <option value="Drinks">Drinks</option>
                       <option value="Sandwiches">Sandwiches</option>
                     </select>
                   </div>
                   <div className="space-y-2">
                     <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Price (₹)</label>
                     <input 
                       type="number" 
                       value={editingProduct.price}
                       onChange={e => setSelectedProduct({...editingProduct, price: parseInt(e.target.value) || 0})}
                       required
                       className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none" 
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Dietary Type</label>
                     <div className="flex gap-4">
                       <button 
                         type="button"
                         onClick={() => setSelectedProduct({...editingProduct, type: 'veg'})}
                         className={`flex-1 py-4 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all border-2 ${editingProduct.type === 'veg' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-50 bg-gray-50 text-gray-400'}`}
                       >Veg</button>
                       <button 
                         type="button"
                         onClick={() => setSelectedProduct({...editingProduct, type: 'non-veg'})}
                         className={`flex-1 py-4 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all border-2 ${editingProduct.type === 'non-veg' ? 'border-red-500 bg-red-50 text-red-700' : 'border-gray-50 bg-gray-50 text-gray-400'}`}
                       >Non-Veg</button>
                     </div>
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Image URL</label>
                   <div className="relative">
                     <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                     <input 
                       type="text" 
                       value={editingProduct.imageUrl}
                       onChange={e => setSelectedProduct({...editingProduct, imageUrl: e.target.value})}
                       placeholder="https://images.unsplash.com/..."
                       className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 pl-14 text-sm font-medium transition-all outline-none" 
                     />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Description</label>
                   <textarea 
                     value={editingProduct.description}
                     onChange={e => setSelectedProduct({...editingProduct, description: e.target.value})}
                     required
                     rows={3}
                     placeholder="Briefly describe the product ingredients and taste profile..."
                     className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-6 text-sm font-medium transition-all outline-none resize-none" 
                   />
                 </div>

                 <div className="bg-gray-50 p-8 rounded-[2.5rem] space-y-6">
                   <h4 className="text-sm font-black text-gray-900 uppercase italic tracking-tight mb-4">Nutritional Information</h4>
                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                      <div className="space-y-2">
                         <label className="block text-[8px] font-black uppercase tracking-widest text-gray-400 ml-1">Energy (Kcal)</label>
                         <input type="number" value={editingProduct.kcal} onChange={e => setSelectedProduct({...editingProduct, kcal: parseInt(e.target.value) || 0})} className="w-full bg-white border-2 border-transparent focus:border-[var(--color-green-vibe-primary)] rounded-xl p-3 text-sm font-bold outline-none shadow-sm" />
                      </div>
                      <div className="space-y-2">
                         <label className="block text-[8px] font-black uppercase tracking-widest text-gray-400 ml-1">Protein (g)</label>
                         <input type="text" value={editingProduct.protein} onChange={e => setSelectedProduct({...editingProduct, protein: e.target.value})} className="w-full bg-white border-2 border-transparent focus:border-[var(--color-green-vibe-primary)] rounded-xl p-3 text-sm font-bold outline-none shadow-sm" />
                      </div>
                      <div className="space-y-2">
                         <label className="block text-[8px] font-black uppercase tracking-widest text-gray-400 ml-1">Carbs (g)</label>
                         <input type="text" value={editingProduct.carbs} onChange={e => setSelectedProduct({...editingProduct, carbs: e.target.value})} className="w-full bg-white border-2 border-transparent focus:border-[var(--color-green-vibe-primary)] rounded-xl p-3 text-sm font-bold outline-none shadow-sm" />
                      </div>
                      <div className="space-y-2">
                         <label className="block text-[8px] font-black uppercase tracking-widest text-gray-400 ml-1">Fat (g)</label>
                         <input type="text" value={editingProduct.fat} onChange={e => setSelectedProduct({...editingProduct, fat: e.target.value})} className="w-full bg-white border-2 border-transparent focus:border-[var(--color-green-vibe-primary)] rounded-xl p-3 text-sm font-bold outline-none shadow-sm" />
                      </div>
                   </div>
                 </div>

                 <div className="flex gap-4 pt-6">
                   <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-5 rounded-2xl border-2 border-gray-100 font-black uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-all">Discard</button>
                   <button type="submit" className="flex-[2] py-5 rounded-2xl bg-[var(--color-green-vibe-dark)] text-white font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl">Save Changes</button>
                 </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}