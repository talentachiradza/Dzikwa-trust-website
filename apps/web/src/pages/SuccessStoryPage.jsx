import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Heart, MessageSquare, Send, Loader2, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import ReactPlayer from "react-player";
import { getStoryBySlug, getLikesForStory, addLike, getCommentsForStory, addComment } from "@/service/serviceApi.js";
import { useAuth } from '@/hooks/useAuth';
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import BackButton from '@/components/ui/BackButton';

const SuccessStoryPage = () => {
  const { storySlug } = useParams();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  
  const [story, setStory] = useState(null);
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

  const fetchStoryData = async () => {
    if (!storySlug) return;
    try {
      setLoading(true);
      const storyData = await getStoryBySlug(storySlug);
      if (!storyData) {
          setError("Story not found.");
          setLoading(false);
          return;
      }
      setStory(storyData);
      
      const [likesData, commentsData] = await Promise.all([
        getLikesForStory(storyData.id),
        getCommentsForStory(storyData.id)
      ]);

      setLikesCount(likesData.count);
      setAllLikes(likesData.likes);
      setComments(commentsData);

      if (user) {
        const userLike = likesData.likes.find(like => like.user_id === user.id);
        setHasLiked(!!userLike);
      } else {
        const localLikeName = localStorage.getItem(`liked_story_${storyData.id}`);
        if(localLikeName) {
            const anonLike = likesData.likes.find(like => like.anonymous_name === localLikeName);
            setHasLiked(!!anonLike);
        } else {
            setHasLiked(false);
        }
      }

    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load story data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchStoryData();
  }, [storySlug, user]);

  const handleLike = async (name) => {
    if (hasLiked) {
      toast({ title: "You've already liked this story." });
      return;
    }
    
    try {
        await addLike(story.id, user ? user.id : null, name);
        if (!user && name) {
            localStorage.setItem(`liked_story_${story.id}`, name);
        }
        setHasLiked(true);
        fetchStoryData(); // Refresh data
    } catch (error) {
        console.error("Like error:", error);
        if (error.message.includes('unique constraint')) {
            toast({ variant: "destructive", title: "Already Liked", description: "This name has already been used to like this story." });
        } else {
            toast({ variant: "destructive", title: "Something went wrong", description: "Could not add your like. Please try again." });
        }
    }
  };

  const handleLikeClick = () => {
    if(hasLiked) {
        toast({ title: "You've already liked this story." });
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
      toast({ variant: "destructive", title: "Name required", description: "Please enter your name." });
    }
  };
  
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (newComment.trim() === "" || (!user && anonymousName.trim() === "")) {
      if (!user && anonymousName.trim() === "") {
        toast({ variant: "destructive", title: "Name required", description: "Please enter your name to post a comment." });
      }
      return;
    }

    setIsSubmitting(true);
    try {
        await addComment(story.id, user ? user.id : null, newComment, user ? null : anonymousName);
        setNewComment("");
        if(!user) setAnonymousName("");
        fetchStoryData(); // Refresh comments
    } catch (error) {
        console.error("Comment error:", error);
        toast({ variant: "destructive", title: "Failed to post comment", description: "Please try again." });
    } finally {
        setIsSubmitting(false);
    }
  };

  if (loading || authLoading) return <div className="flex justify-center items-center min-h-[80vh]"><Loader2 className="w-10 h-10 animate-spin text-primary-custom" /></div>;

  if (error || !story) {
    return (
      <div className="text-center py-20 min-h-[60vh] flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-4">{error || 'Story Not Found'}</h1>
        <p className="text-lg text-gray-600 mb-8">The story you are looking for might have been moved or does not exist.</p>
        <BackButton label="Back to Home" className="text-primary-custom font-semibold hover:underline" />
      </div>
    );
  }
  
  const renderMedia = () => {
    if (story.media_type === 'video' && story.video_url) {
      return (
        <div className="mb-8">
           <h1 className="text-4xl md:text-5xl font-extrabold text-dark-custom mb-4">{story.name}</h1>
          <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
            <ReactPlayer url={story.video_url} width="100%" height="100%" controls playing light />
          </div>
        </div>
      );
    }
    return (
      <div className="mb-8">
        <div className="w-full mb-8 rounded-xl overflow-hidden shadow-lg aspect-video">
          <img
            className="w-full h-full object-cover"
            alt={`Portrait of ${story.name}`}
            src={story.image_url || "https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5"}
          />
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-dark-custom">{story.name}</h1>
          <p className="text-lg text-gray-600 mt-2 italic">"{story.quote}"</p>
        </div>
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <title>{`${story.name || "Story"} - Dzikwa Trust`}</title>
        <meta name="description" content={story.quote || ""} />
      </Helmet>

      <div className="bg-light-custom">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <BackButton label="Back to Home" className="text-primary-custom font-semibold hover:underline mb-8" />

            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
              <div className="p-8 md:p-12">
                {renderMedia()}

                <div className="prose lg:prose-lg max-w-none text-gray-800 leading-relaxed article-content" dangerouslySetInnerHTML={{ __html: story.content }} />
                
                <div className="mt-12 pt-8 border-t border-gray-200 flex items-center space-x-6">
                  <Button onClick={handleLikeClick} variant="ghost" className={`flex items-center space-x-2 text-gray-600 rounded-full transition-colors ${hasLiked ? "text-red-500" : "hover:bg-red-100/50"}`}>
                    <Heart className={`w-6 h-6 transition-all ${hasLiked ? "text-red-500 fill-current" : ""}`} />
                    <span className="font-semibold">{likesCount} {likesCount === 1 ? "Like" : "Likes"}</span>
                  </Button>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MessageSquare className="w-6 h-6" />
                    <span className="font-semibold">{comments.length} {comments.length === 1 ? "Comment" : "Comments"}</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50/70 p-8 md:p-12 border-t">
                <h3 className="text-2xl font-bold text-dark-custom mb-6">Comments</h3>
                <form onSubmit={handleCommentSubmit} className="mb-8">
                    {!user && (
                        <Input
                            type="text"
                            placeholder="Your name *"
                            value={anonymousName}
                            onChange={(e) => setAnonymousName(e.target.value)}
                            className="mb-3"
                            required
                        />
                    )}
                    <textarea 
                        className="w-full p-3 border border-gray-300 rounded-lg shadow-inner focus:ring-2 focus:ring-primary-custom transition" 
                        rows={3} 
                        placeholder="Write a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        disabled={isSubmitting}
                        required
                    />
                    <Button type="submit" className="mt-3 flex items-center rounded-lg" disabled={isSubmitting || newComment.trim() === "" || (!user && anonymousName.trim() === "")}>
                        {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
                        Post Comment
                    </Button>
                </form>
                
                <div className="space-y-6">
                    {comments.length > 0 ? (
                        comments.map(comment => (
                            <div key={comment.id} className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    {comment.user?.avatar_url ? (
                                        <img src={comment.user.avatar_url} alt={comment.user.full_name} className="w-10 h-10 rounded-full object-cover" />
                                    ) : (
                                        <UserCircle className="w-10 h-10 text-gray-400" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-baseline space-x-2">
                                        <p className="font-semibold text-dark-custom">{comment.user?.full_name}</p>
                                        <p className="text-xs text-gray-500">{new Date(comment.created_at).toLocaleString()}</p>
                                    </div>
                                    <p className="text-gray-700">{comment.content}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No comments yet. Be the first to share your thoughts!</p>
                    )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Dialog open={isLikeModalOpen} onOpenChange={setIsLikeModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Like this story</DialogTitle>
            <DialogDescription>
              Please enter your name to like this story. Your name will be publicly visible.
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

export default SuccessStoryPage;