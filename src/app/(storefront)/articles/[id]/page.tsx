"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Calendar, ArrowLeft, ArrowRight, Leaf, Heart, Clock } from "lucide-react";

interface Article {
  id: string;
  heading: string;
  content: string;
  date: string;
  thumbnail: string;
}

export default function ArticleDetailPage() {
  const params = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [allArticles, setAllArticles] = useState<Article[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const articlesStr = localStorage.getItem('greenvibe_articles');
    let articles: Article[] = [];
    if (articlesStr) {
      articles = JSON.parse(articlesStr);
    } else {
      articles = [
        { id: "a_1", heading: "5 Superfoods You Need in Your Diet", content: "Discover the power-packed superfoods that can transform your health. From kale to blueberries, these nutrient-dense foods will boost your energy and immunity. Incorporating them into your daily meals is easier than you think. Start your journey to better health today with these delicious and nutritious options.", date: "2026-04-01", thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80" },
        { id: "a_2", heading: "The Art of Salad Making", content: "Master the techniques of creating restaurant-quality salads at home. Learn how to balance flavors, textures, and colors to create the perfect bowl. From base greens to tasty toppings, we cover everything you need to know.", date: "2026-03-28", thumbnail: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80" },
        { id: "a_3", heading: "Seasonal Eating Guide", content: "Embrace the seasons with our comprehensive guide to eating fresh. Discover what fruits and vegetables are at their peak during each season and how to make the most of nature's bounty.", date: "2026-03-15", thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80" },
      ];
    }
    setAllArticles(articles);
    const found = articles.find(a => a.id === params.id);
    setArticle(found || null);
    setIsLoaded(true);
  }, [params.id]);

  const currentIndex = allArticles.findIndex(a => a.id === params.id);
  const nextArticle = currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null;
  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;

  if (!isLoaded) return null;

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <Leaf className="w-12 h-12 text-green-300" />
        </div>
        <h1 className="text-3xl font-black text-gray-900 mb-4 uppercase italic">Article Not Found</h1>
        <p className="text-gray-500 mb-8">The article you're looking for doesn't exist.</p>
        <Link href="/articles" className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-all shadow-lg">
          Back to Articles
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white">
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[65vh] bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900">
        {article.thumbnail ? (
          <Image src={article.thumbnail} alt={article.heading} fill className="object-cover opacity-40" priority />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900"></div>
        )}
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
          <Link href="/articles" className="inline-flex items-center gap-2 text-green-200 hover:text-white mb-6 font-medium transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Articles
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-green-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest">Wellness</span>
            <div className="flex items-center gap-2 text-green-200">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-green-200">
              <Clock className="w-4 h-4" />
              <span className="font-medium">5 min read</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tight max-w-4xl leading-tight">
            {article.heading}
          </h1>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 opacity-20 hidden md:block">
          <Leaf className="w-32 h-32 text-green-300" />
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-green-100/50">
          {/* Author Info */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-green-100">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
              <span className="text-white font-black">GV</span>
            </div>
            <div>
              <p className="font-black text-gray-900 uppercase text-sm">Green Vibe</p>
              <p className="text-gray-400 text-xs">Wellness Expert</p>
            </div>
            <div className="ml-auto flex items-center gap-2 text-green-600">
              <Heart className="w-5 h-5" />
              <span className="font-medium text-sm">Share</span>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">{article.content}</p>
            
            {/* Additional content for visual appeal */}
            <div className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-100">
              <h3 className="font-black text-green-800 uppercase text-sm mb-3 flex items-center gap-2">
                <Leaf className="w-4 h-4" /> Key Takeaways
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2"></span>
                  Incorporate these superfoods into your daily routine for optimal health
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2"></span>
                  Fresh, organic ingredients make the biggest difference
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2"></span>
                  Small changes lead to big health transformations
                </li>
              </ul>
            </div>
          </div>

          {/* Tags */}
          <div className="mt-8 pt-8 border-t border-green-100 flex flex-wrap gap-2">
            {['Health', 'Wellness', 'Superfoods', 'Green Living'].map(tag => (
              <span key={tag} className="px-4 py-2 bg-green-50 text-green-700 text-xs font-black uppercase rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Navigation to other articles */}
        <div className="mt-12 pt-12 border-t border-green-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {prevArticle ? (
              <Link href={`/articles/${prevArticle.id}`} className="group flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:bg-green-50 transition-all">
                <div className="text-green-400 group-hover:text-green-600">
                  <ArrowLeft className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-black uppercase tracking-widest mb-1">Previous</p>
                  <p className="font-black text-gray-900 group-hover:text-green-700 uppercase italic">{prevArticle.heading}</p>
                </div>
              </Link>
            ) : <div></div>}
            
            {nextArticle ? (
              <Link href={`/articles/${nextArticle.id}`} className="group flex items-center gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:bg-green-50 transition-all md:ml-auto">
                <div>
                  <p className="text-xs text-gray-400 font-black uppercase tracking-widest mb-1">Next</p>
                  <p className="font-black text-gray-900 group-hover:text-green-700 uppercase italic">{nextArticle.heading}</p>
                </div>
                <div className="text-green-400 group-hover:text-green-600">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            ) : <div></div>}
          </div>
        </div>
      </div>
    </div>
  );
}