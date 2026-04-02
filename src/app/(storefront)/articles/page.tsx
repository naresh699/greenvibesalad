"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, Leaf, Heart } from "lucide-react";

interface Article {
  id: string;
  heading: string;
  content: string;
  date: string;
  thumbnail: string;
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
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

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12 px-4">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
          <Leaf className="w-4 h-4" />
          <span className="text-xs font-black uppercase tracking-widest">Wellness Blog</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase italic mb-6">
          Fresh <span className="text-green-600">Insights</span>
        </h1>
        <p className="text-gray-600 font-medium text-lg max-w-2xl mx-auto leading-relaxed">
          Discover tips, recipes, and insights for a healthier, more vibrant lifestyle. 
          Your journey to wellness starts here with nature's finest advice.
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-green-100 shadow-sm max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Leaf className="w-8 h-8 text-green-300" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 uppercase italic mb-2">No Articles Yet</h3>
          <p className="text-gray-400 font-medium">Check back later for fresh wellness content.</p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div 
              key={article.id} 
              className="bg-white rounded-[2rem] border-2 border-green-100 overflow-hidden hover:shadow-2xl hover:shadow-green-100 transition-all duration-500 group cursor-pointer hover:-translate-y-1"
            >
              <Link href={`/articles/${article.id}`}>
                <div className="relative h-56 bg-gradient-to-br from-green-100 to-emerald-100">
                  {article.thumbnail ? (
                    <Image 
                      src={article.thumbnail} 
                      alt={article.heading} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Leaf className="w-16 h-16 text-green-200" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-xs font-black text-green-700 uppercase">Blog</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-xs text-green-600 mb-3">
                    <Calendar className="w-3 h-3" />
                    <span className="font-medium">{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tight mb-3 line-clamp-2 group-hover:text-green-700 transition-colors">
                    {article.heading}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-3 mb-4 leading-relaxed">{article.content}</p>
                  <div className="flex items-center gap-2 text-green-600 font-bold text-sm uppercase tracking-widest group-hover:gap-3 transition-all">
                    Read Full Story <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Newsletter CTA */}
      <div className="max-w-4xl mx-auto mt-20">
        <div className="bg-gradient-to-br from-green-900 to-emerald-800 rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-500/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 text-green-100 px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">Stay Connected</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase italic mb-4">
              Join Our Wellness Community
            </h2>
            <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
              Get the latest health tips, recipes, and exclusive offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-full text-gray-900 font-medium outline-none focus:ring-2 focus:ring-green-300"
              />
              <button className="bg-green-500 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-green-400 transition-all shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}