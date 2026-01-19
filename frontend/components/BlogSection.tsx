"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Calendar, User } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  author_username: string;
  content: string; // usually rich text
  cover_image: string | null;
  created_at: string;
}

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/blog/')
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  if (posts.length === 0) return null; // Don't show section if no blog posts

  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-12 text-center">Latest Insights</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
               <div className="h-48 bg-slate-100 overflow-hidden">
                 {post.cover_image && (
                   <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
                 )}
               </div>
               <div className="p-6 flex flex-col flex-grow">
                 <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                    <span className="flex items-center gap-1"><User className="h-3 w-3"/> {post.author_username}</span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3"/> {new Date(post.created_at).toLocaleDateString()}</span>
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">{post.title}</h3>
                 <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-grow">
                   {post.content.substring(0, 150)}...
                 </p>
                 <a href={`#`} className="text-blue-600 font-semibold text-sm hover:underline mt-auto">Read Article &rarr;</a>
               </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}