'use client';

import { BookOpen, ChevronRight } from 'lucide-react';

export default function EducationCard() {
  const articles = [
    {
      id: 1,
      title: 'Understanding Glaucoma: Early Detection and Prevention',
      category: 'Eye Health',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
    },
    {
      id: 2,
      title: 'Digital Eye Strain: Tips for Screen Time Management',
      category: 'Wellness',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Health Education</h3>
          <p className="text-sm text-gray-500">Recommended for you</p>
        </div>
      </div>

      <div className="space-y-3">
        {articles.map((article) => (
          <div
            key={article.id}
            className="group cursor-pointer rounded-lg border border-gray-200 overflow-hidden hover:border-emerald-300 hover:shadow-md transition"
          >
            <div className="flex gap-3">
              <img
                src={article.image}
                alt={article.title}
                className="w-24 h-24 object-cover"
              />
              <div className="flex-1 p-3">
                <span className="text-xs font-medium text-emerald-600">
                  {article.category}
                </span>
                <p className="font-medium text-gray-900 text-sm mt-1 line-clamp-2 group-hover:text-emerald-600 transition">
                  {article.title}
                </p>
                <p className="text-xs text-gray-500 mt-1">{article.readTime}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full h-11 mt-4 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-base rounded-lg hover:bg-emerald-50 transition">
        View More Articles
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
