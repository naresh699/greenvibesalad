"use client";
import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search, Image as ImageIcon, Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Article {
  id: string;
  heading: string;
  content: string;
  date: string;
  thumbnail: string;
}

export default function ArticlesAdminPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const articlesStr = localStorage.getItem('greenvibe_articles');
    if (articlesStr) {
      setArticles(JSON.parse(articlesStr));
    } else {
      setArticles([
        { id: "a_1", heading: "5 Superfoods You Need in Your Diet", content: "Discover the power-packed superfoods that can transform your health. From kale to blueberries, these nutrient-dense foods will boost your energy and immunity. Incorporating them into your daily meals is easier than you think. Start your journey to better health today with these delicious and nutritious options.", date: "2026-04-01", thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80" },
        { id: "a_2", heading: "The Art of Salad Making", content: "Master the techniques of creating restaurant-quality salads at home. Learn how to balance flavors, textures, and colors to create the perfect bowl. From base greens to tasty toppings, we cover everything you need to know.", date: "2026-03-28", thumbnail: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80" },
        { id: "a_3", heading: "Seasonal Eating Guide", content: "Embrace the seasons with our comprehensive guide to eating fresh. Discover what fruits and vegetables are at their peak during each season and how to make the most of nature's bounty.", date: "2026-03-15", thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80" },
      ]);
    }
    setIsLoaded(true);
  }, []);

  const saveArticles = (newArticles: Article[]) => {
    setArticles(newArticles);
    localStorage.setItem('greenvibe_articles', JSON.stringify(newArticles));
  };

  const handleOpenAdd = () => {
    setEditingArticle({
      id: "a_" + Date.now(),
      heading: "",
      content: "",
      date: new Date().toISOString().split('T')[0],
      thumbnail: ""
    });
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (article: Article) => {
    setEditingArticle({ ...article });
    setIsDrawerOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this article?")) {
      const updated = articles.filter(a => a.id !== id);
      saveArticles(updated);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    
    const exists = articles.find(a => a.id === editingArticle.id);
    let updated: Article[];
    if (exists) {
      updated = articles.map(a => a.id === editingArticle.id ? editingArticle : a);
    } else {
      updated = [...articles, editingArticle];
    }
    saveArticles(updated);
    setIsDrawerOpen(false);
  };

  const filteredArticles = articles.filter(a => 
    a.heading.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isLoaded) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Articles & Blog</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Manage blog posts and articles</p>
         </div>
         <button 
           onClick={handleOpenAdd}
           className="px-8 py-3 bg-gray-900 text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-lg flex items-center gap-2 transform active:scale-95"
         >
           <Plus className="w-4 h-4" /> Write New Article
         </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
         <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search articles..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 text-sm font-medium focus:ring-2 focus:ring-green-100 transition-all" 
            />
         </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 uppercase italic mb-2">No Articles Yet</h3>
          <p className="text-gray-400 font-medium mb-8">Write your first article to share with users.</p>
          <button onClick={handleOpenAdd} className="px-8 py-3 bg-[var(--color-green-vibe-primary)] text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-green-600 transition-all">
            Write Article
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map(article => (
            <div key={article.id} className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
              <div className="relative h-48 bg-gray-100">
                {article.thumbnail ? (
                  <Image src={article.thumbnail} alt={article.heading} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <ImageIcon className="w-12 h-12" />
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <Calendar className="w-3 h-3" />
                  <span className="font-medium">{article.date}</span>
                </div>
                <h3 className="text-lg font-black text-gray-900 uppercase italic tracking-tight mb-3 line-clamp-2">{article.heading}</h3>
                <p className="text-sm text-gray-500 line-clamp-3 mb-4">{article.content}</p>
                <div className="flex gap-3 pt-4 border-t border-gray-50">
                  <button 
                    onClick={() => handleOpenEdit(article)}
                    className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center justify-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(article.id)}
                    className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isDrawerOpen && editingArticle && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[998]" onClick={() => setIsDrawerOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-full sm:w-[600px] bg-white z-[999] shadow-2xl overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900 uppercase italic">
                  {articles.find(a => a.id === editingArticle.id) ? "Edit Article" : "Write New Article"}
                </h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-3 bg-gray-100 rounded-full text-gray-400 hover:bg-gray-200">✕</button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Article Heading</label>
                  <input 
                    type="text" 
                    value={editingArticle.heading}
                    onChange={e => setEditingArticle({...editingArticle, heading: e.target.value})}
                    required
                    placeholder="Enter article title..."
                    className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none" 
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Thumbnail Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <input 
                      type="text" 
                      value={editingArticle.thumbnail}
                      onChange={e => setEditingArticle({...editingArticle, thumbnail: e.target.value})}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 pl-14 text-sm font-medium transition-all outline-none" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Publish Date</label>
                  <input 
                    type="date" 
                    value={editingArticle.date}
                    onChange={e => setEditingArticle({...editingArticle, date: e.target.value})}
                    required
                    className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-5 text-sm font-medium transition-all outline-none" 
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Content (around 150 words)</label>
                  <textarea 
                    value={editingArticle.content}
                    onChange={e => setEditingArticle({...editingArticle, content: e.target.value})}
                    required
                    rows={6}
                    placeholder="Write your article content here..."
                    className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-[var(--color-green-vibe-primary)] rounded-2xl p-6 text-sm font-medium transition-all outline-none resize-none" 
                  />
                  <p className="text-[10px] text-gray-400">{editingArticle.content.split(/\s+/).filter(w => w).length} words</p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-5 rounded-2xl border-2 border-gray-100 font-black uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className="flex-[2] py-5 rounded-2xl bg-[var(--color-green-vibe-dark)] text-white font-black uppercase tracking-widest hover:bg-[var(--color-green-vibe-primary)] transition-all shadow-xl">
                    {articles.find(a => a.id === editingArticle.id) ? "Update Article" : "Publish Article"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}