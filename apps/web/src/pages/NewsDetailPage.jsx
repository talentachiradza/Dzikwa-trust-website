import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, User, Loader2, Heart, MessageSquare, Send, UserCircle, Download } from 'lucide-react';
import ReactPlayer from 'react-player';
import { getArticleBySlug, getLikesForArticle, addNewsLike, getCommentsForArticle, addNewsComment } from '@/service/serviceApi.js';
import { useAuth } from '@/hooks/useAuth';
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import BackButton from '@/components/ui/BackButton';

// Facebook share URLs (e.g. https://www.facebook.com/share/v/1FADu2BA88/) are not
// recognised by ReactPlayer. Detect them and render the official Facebook embed iframe.
const isFacebookVideo = (url) => {
  if (!url) return false;
  return /facebook\.com|fb\.watch|fb\.com/i.test(url);
};

const facebookEmbedUrl = (url) => {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=false`;
};

const NewsDetailPage = () => {
  const { newsSlug } = useParams();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [likesCount, setLikesCount] = useState(0);
  const [allLikes, setAllLikes] = useState([]);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [anonymousName, setAnonymousName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [isLikeModalOpen, setIsLikeModalOpen] = useState(false);
  const [likeName, setLikeName] = useState("");

  const fetchArticleData = async () => {
    if(!newsSlug) return;
    try {
      setLoading(true);
      const articleData = await getArticleBySlug(newsSlug);
      if (!articleData) {
          setError("Article not found.");
          setLoading(false);
          return;
      }
      setArticle(articleData);
      
      const [likesData, commentsData] = await Promise.all([
        getLikesForArticle(articleData.id),
        getCommentsForArticle(articleData.id)
      ]);

      setLikesCount(likesData.count);
      setAllLikes(likesData.likes);
      setComments(commentsData);

      if (user) {
          const userLike = likesData.likes.find(like => like.user_id === user.id);
          setHasLiked(!!userLike);
      } else {
        const localLikeName = localStorage.getItem(`liked_news_${articleData.id}`);
        if(localLikeName) {
            const anonLike = likesData.likes.find(like => like.anonymous_name === localLikeName);
            setHasLiked(!!anonLike);
        } else {
            setHasLiked(false);
        }
      }

    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load article data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticleData();
  }, [newsSlug, user]);

  const handleLike = async (name) => {
    if(hasLiked) {
        toast({ title: "You've already liked this article." });
        return;
    }
    
    try {
      await addNewsLike(article.id, user ? user.id : null, name);
      if (!user && name) {
          localStorage.setItem(`liked_news_${article.id}`, name);
      }
      setHasLiked(true);
      fetchArticleData(); // Refresh data
    } catch (error) {
      console.error("Like error:", error);
      if (error.message.includes('unique constraint')) {
        toast({ variant: "destructive", title: "Already Liked", description: "This name has already been used to like this article." });
      } else {
        toast({ variant: "destructive", title: "Something went wrong" });
      }
    }
  };

  const handleLikeClick = () => {
    if(hasLiked) {
        toast({ title: "You've already liked this article." });
        return;
    }
    if (user) {
      handleLike(user.user_metadata?.full_name || 'Authenticated User');
    } else {
      setIsLikeModalOpen(true);
    }
  };

  const submitAnonymousLike = () => {
    if (likeName.trim()) {
      handleLike(likeName);
      setIsLikeModalOpen(false);
      setLikeName("");
    } else {
      toast({ variant: "destructive", title: "Name required" });
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (newComment.trim() === "" || (!user && anonymousName.trim() === "")) return;

    setIsSubmitting(true);
    try {
      await addNewsComment(article.id, user ? user.id : null, newComment, user ? null : anonymousName);
      setNewComment("");
      if (!user) setAnonymousName("");
      fetchArticleData(); // Refresh comments
    } catch (error) {
      console.error("Comment error:", error);
      toast({ variant: "destructive", title: "Failed to post comment" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || authLoading) return <div className="flex justify-center items-center min-h-[80vh]"><Loader2 className="w-10 h-10 animate-spin text-primary-custom" /></div>;

  if (error || !article) {
    return (
      <div className="text-center py-20 min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-4">{error || 'Article Not Found'}</h1>
        <p className="text-lg text-gray-600 mb-8">The content you are looking for might have been moved or does not exist.</p>
        <BackButton label="Back to All News" className="text-primary-custom font-semibold hover:underline" />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{article.title} - Dzikwa Trust News</title>
        <meta name="description" content={article.summary || article.title} />
      </Helmet>
      
      <div className="bg-light-custom">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
          <div className="w-full h-[50vh] md:h-[60vh] overflow-hidden relative">
            <img 
              src={article.image_url || "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop"} 
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-32 md:-mt-40 relative z-10">
            <BackButton 
              label="Back to All News" 
              className="bg-white/80 backdrop-blur-sm text-primary-custom font-semibold hover:underline mb-8 px-4 py-2 rounded-full shadow-md hover:bg-white"
              variant="secondary"
            />
            
            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
              <div className="p-8 md:p-12">
                {article.media_type === 'video' && article.video_url && (
                  <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg mb-8">
                    {isFacebookVideo(article.video_url) ? (
                      <iframe
                        src={facebookEmbedUrl(article.video_url)}
                        title="Facebook video"
                        scrolling="no"
                        allowFullScreen
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <ReactPlayer url={article.video_url} width="100%" height="100%" controls />
                    )}
                  </div>
                )}
                <h1 className="text-3xl md:text-5xl font-extrabold text-dark-custom mb-6">{article.title}</h1>
                <div className="flex flex-wrap items-center text-sm text-gray-500 mb-8 gap-x-6 gap-y-2">
                  <div className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-primary-custom" /><span>{new Date(article.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
                  <div className="flex items-center"><User className="w-4 h-4 mr-2 text-primary-custom" /><span>By {article.author || 'Dzikwa Trust'}</span></div>
                </div>

                {article.article_type === 'newsletter' && article.file_url && (
                  <div className="mb-8">
                    <a href={article.file_url} target="_blank" rel="noopener noreferrer">
                      <Button className="w-full" size="lg">
                        <Download className="mr-2 h-5 w-5" />
                        Download Newsletter (PDF)
                      </Button>
                    </a>
                  </div>
                )}

                <div className="prose lg:prose-lg max-w-none text-gray-800 leading-relaxed article-content" dangerouslySetInnerHTML={{ __html: article.content }} />

                <div className="mt-12 pt-8 border-t border-gray-200 flex items-center space-x-6">
                  <Button onClick={handleLikeClick} variant="ghost" className={`flex items-center space-x-2 text-gray-600 rounded-full transition-colors ${hasLiked ? "text-red-500" : "hover:bg-red-100/50"}`}>
                    <Heart className={`w-6 h-6 transition-all ${hasLiked ? "text-red-500 fill-current" : ""}`} />
                    <span className="font-semibold">{likesCount} {likesCount === 1 ? "Like" : "Likes"}</span>
                  </Button>
                  <div className="flex items-center space-x-2 text-gray-600"><MessageSquare className="w-6 h-6" /><span className="font-semibold">{comments.length} {comments.length === 1 ? "Comment" : "Comments"}</span></div>
                </div>
              </div>

              <div className="bg-gray-50/70 p-8 md:p-12 border-t">
                <h3 className="text-2xl font-bold text-dark-custom mb-6">Comments</h3>
                <form onSubmit={handleCommentSubmit} className="mb-8">
                  {!user && <Input type="text" placeholder="Your name *" value={anonymousName} onChange={(e) => setAnonymousName(e.target.value)} className="mb-3" required />}
                  <textarea className="w-full p-3 border border-gray-300 rounded-lg shadow-inner focus:ring-2 focus:ring-primary-custom transition" rows={3} placeholder="Write a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} disabled={isSubmitting} required />
                  <Button type="submit" className="mt-3 flex items-center rounded-lg" disabled={isSubmitting || newComment.trim() === "" || (!user && anonymousName.trim() === "")}>
                    {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />} Post Comment
                  </Button>
                </form>
                
                <div className="space-y-6">
                  {comments.length > 0 ? (
                    comments.map(comment => (
                      <div key={comment.id} className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          {comment.user?.avatar_url ? <img src={comment.user.avatar_url} alt={comment.user.full_name} className="w-10 h-10 rounded-full object-cover" /> : <UserCircle className="w-10 h-10 text-gray-400" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-baseline space-x-2"><p className="font-semibold text-dark-custom">{comment.user?.full_name}</p><p className="text-xs text-gray-500">{new Date(comment.created_at).toLocaleString()}</p></div>
                          <p className="text-gray-700">{comment.content}</p>
                        </div>
                      </div>
                    ))
                  ) : <p className="text-gray-500">No comments yet. Be the first to share your thoughts!</p>}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Dialog open={isLikeModalOpen} onOpenChange={setIsLikeModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Like this article</DialogTitle>
            <DialogDescription>
              Please enter your name to like this article. Your name will be publicly visible.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input
              id="likeName"
              placeholder="Your name"
              value={likeName}
              onChange={(e) => setLikeName(e.target.value)}
              className="col-span-3"
              required
            />
          </div>
          <DialogFooter>
            <Button onClick={submitAnonymousLike}>Like</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default NewsDetailPage;