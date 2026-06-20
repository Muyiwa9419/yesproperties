import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogApi } from '../../api/mockApi';
import { formatDate, PageLoader } from '../../components/ui';

const CATEGORIES = ['All', 'Market Insights', 'Buying Tips', 'Investment Advice'];

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    blogApi.list(category === 'All' ? {} : { category }).then(res => setPosts(res.data)).finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <p className="eyebrow mb-2">Insights</p>
        <h1 className="font-display text-3xl sm:text-4xl font-500 text-charcoal mb-6">Market notes & advice</h1>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-3.5 py-1.5 text-sm font-medium border transition-colors
                ${category === c ? 'bg-charcoal text-plaster border-charcoal' : 'border-taupe text-charcoal/70 hover:border-charcoal/40'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? <PageLoader /> : (
        <div className="grid sm:grid-cols-2 gap-8">
          {posts.map(post => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="group block">
              <div className="aspect-[16/10] overflow-hidden mb-4 bg-taupe/30">
                <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <p className="eyebrow mb-2">{post.category}</p>
              <h2 className="font-display text-xl font-600 text-charcoal leading-snug mb-2 group-hover:text-clay-600 transition-colors">{post.title}</h2>
              <p className="text-sm text-charcoal/60 leading-relaxed mb-3">{post.excerpt}</p>
              <p className="text-xs font-mono text-charcoal/40">{post.author} · {formatDate(post.date)} · {post.readMins} min read</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
