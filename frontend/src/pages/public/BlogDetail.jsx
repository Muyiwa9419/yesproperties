import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { blogApi } from '../../api/mockApi';
import { formatDate, PageLoader } from '../../components/ui';

export default function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    blogApi.get(slug).then(res => setPost(res.data)).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <PageLoader />;
  if (!post) return null;

  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center gap-1.5 text-xs text-charcoal/40 mb-6 font-mono">
        <Link to="/blog" className="hover:text-charcoal">Insights</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-charcoal/70">{post.category}</span>
      </div>

      <p className="eyebrow mb-3">{post.category}</p>
      <h1 className="font-display text-3xl sm:text-4xl font-500 text-charcoal leading-tight mb-4">{post.title}</h1>
      <p className="text-sm font-mono text-charcoal/40 mb-8">{post.author} · {formatDate(post.date)} · {post.readMins} min read</p>

      <div className="aspect-[16/9] overflow-hidden mb-10 bg-taupe/30">
        <img src={post.image} className="w-full h-full object-cover" />
      </div>

      <div className="space-y-5">
        {post.body.map((para, i) => (
          <p key={i} className="text-base text-charcoal/80 leading-relaxed">{para}</p>
        ))}
      </div>

      <div className="border-t border-taupe/60 mt-12 pt-6">
        <Link to="/blog" className="text-sm font-medium text-clay-600 hover:text-clay-700">← Back to all insights</Link>
      </div>
    </article>
  );
}
