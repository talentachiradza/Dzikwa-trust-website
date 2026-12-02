import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { createArticle, getArticles, updateArticle, deleteArticle, createStory, getStories, updateStory, deleteStory, createGalleryItem, getGalleryItems, updateGalleryItem, deleteGalleryItem } from '@/service/serviceApi.js';
import { PlusCircle, Edit, Trash2, Loader2, LogOut, Users } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from '@/hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import AdminDownloads from '@/components/downloads/AdminDownloads';
import ProgramDownloadsAdmin from '@/components/admin/ProgramDownloadsAdmin';
import ProgramResourcesList from '@/components/admin/ProgramResourcesList';

const AdminPage = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('news');
  const [news, setNews] = useState([]);
  const [stories, setStories] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formState, setFormState] = useState({});
  const [mediaFile, setMediaFile] = useState(null);
  const [newsletterFile, setNewsletterFile] = useState(null);
  const [content, setContent] = useState('');
  
  // Program Resources State
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [resourceRefresh, setResourceRefresh] = useState(0);
  
  // Auth & Logout
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [showLogoutAlert, setShowLogoutAlert] = useState(false);

  const resetForm = () => {
    setFormState({
      title: '',
      name: '',
      slug: '',
      summary: '',
      quote: '',
      content: '',
      video_url: '',
      media_type: 'image',
      article_type: activeTab === 'news' ? 'article' : (activeTab === 'stories' ? 'story' : 'media'),
      alt_text: '',
      category: '',
      url: '',
      published_date: new Date().toISOString().split('T')[0],
    });
    setContent('');
    setMediaFile(null);
    setNewsletterFile(null);
    setEditingItem(null);
  };

  const fetchData = async () => {
    if (activeTab === 'downloads' || activeTab === 'program-downloads') return; // Managed separately
    setLoading(true);
    try {
      const [newsData, storiesData, galleryData] = await Promise.all([getArticles(), getStories(), getGalleryItems()]);
      setNews(newsData || []);
      setStories(storiesData || []);
      setGalleryItems(galleryData || []);
    } catch (error) {
      toast({ title: "Error fetching data", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [toast, activeTab]);
  
  useEffect(() => {
    resetForm();
  }, [activeTab]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newSlug = formState.slug;
    if (name === 'title') {
      const newTitle = value;
      newSlug = newTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
      if (activeTab === 'gallery') {
        setFormState(prev => ({ ...prev, title: newTitle, name: newTitle, slug: newSlug, alt_text: newTitle }));
      } else {
        setFormState(prev => ({ ...prev, title: newTitle, slug: newSlug, alt_text: newTitle }));
      }
    } else if (name === 'name') {
       const newName = value;
       if (activeTab === 'stories') {
         const newSlugFromName = newName.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
         setFormState(prev => ({ ...prev, name: newName, slug: newSlugFromName }));
       }
    }
    else {
      setFormState(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e) => e.target.files[0] && setMediaFile(e.target.files[0]);
  const handleNewsletterFileChange = (e) => e.target.files[0] && setNewsletterFile(e.target.files[0]);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormState({
        title: item.title || '',
        name: item.name || '',
        slug: item.slug || '',
        summary: item.summary || '',
        quote: item.quote || '',
        content: item.content || '',
        video_url: item.video_url || '',
        media_type: item.media_type || 'image',
        article_type: item.article_type || 'article',
        alt_text: item.alt_text || item.title || '',
        category: item.category || '',
        url: item.url || '',
        published_date: item.published_date ? new Date(item.published_date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      });
      setContent(item.content || '');
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
        let payload = { ...formState, content };
        if (!payload.published_date) payload.published_date = new Date().toISOString();

        let result;
        if (activeTab === 'news') {
            const { quote, name, ...articlePayload } = payload;
            result = editingItem ? await updateArticle(editingItem.id, articlePayload, mediaFile, newsletterFile) : await createArticle(articlePayload, mediaFile, newsletterFile);
        } else if (activeTab === 'stories') {
            const { ...storyPayload } = payload;
            result = editingItem ? await updateStory(editingItem.id, storyPayload, mediaFile) : await createStory(storyPayload, mediaFile);
        } else if (activeTab === 'gallery') {
            const { quote, summary, name, ...galleryPayload } = payload;
            result = editingItem ? await updateGalleryItem(editingItem.id, galleryPayload, mediaFile) : await createGalleryItem(galleryPayload, mediaFile);
        }
      
      toast({ title: `✅ Success!`, description: `${activeTab.slice(0, -1)} ${editingItem ? 'updated' : 'created'}.`, duration: 3000 });
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      toast({ title: `❌ Error`, description: error.message, variant: "destructive", duration: 5000 });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete this ${activeTab.slice(0, -1)}?`)) return;
    try {
      if (activeTab === 'news') await deleteArticle(id);
      else if (activeTab === 'stories') await deleteStory(id);
      else if (activeTab === 'gallery') await deleteGalleryItem(id);
      toast({ title: `🗑️ Deleted successfully!`, duration: 3000 });
      fetchData();
    } catch (error)      {
      toast({ title: `❌ Error deleting`, description: error.message, variant: "destructive" });
    }
  };

  const handleLogoutConfirm = async () => {
    try {
      await signOut();
      toast({ title: "Logged out", description: "You have been successfully logged out." });
      navigate('/login');
    } catch (error) {
      toast({ title: "Logout failed", description: error.message, variant: "destructive" });
    }
  };
  
    const renderFormFields = () => {
    const commonFields = (
      <>
        <Input name="published_date" type="date" value={formState.published_date || ''} onChange={handleInputChange} />
        <select name="media_type" value={formState.media_type || 'image'} onChange={handleInputChange} className="w-full p-2 border rounded mt-4">
          <option value="image">Image</option><option value="video">Video</option>
        </select>
        {formState.media_type === 'image' ? (
          <Input type="file" accept="image/*" onChange={handleFileChange} />
        ) : (
          <Input name="video_url" placeholder="Video URL" value={formState.video_url || ''} onChange={handleInputChange} />
        )}
        {editingItem?.image_url && formState.media_type === 'image' && <img src={editingItem.image_url} alt="current" className="w-20 h-20 object-cover mt-2" />}
      </>
    );

    const fields = {
      news: (
        <>
          <Input name="title" placeholder="Title" value={formState.title || ''} onChange={handleInputChange} required />
          <Input name="slug" placeholder="URL Slug (auto-generated)" value={formState.slug || ''} onChange={handleInputChange} readOnly />
          <Input name="summary" placeholder="Summary" value={formState.summary || ''} onChange={handleInputChange} />
          <Input name="category" placeholder="Category (e.g., Education)" value={formState.category || ''} onChange={handleInputChange} />
          <Input name="url" placeholder="External URL (optional)" value={formState.url || ''} onChange={handleInputChange} />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" className="w-full p-2 border rounded" rows="5"></textarea>
          <select name="article_type" value={formState.article_type || 'article'} onChange={handleInputChange} className="w-full p-2 border rounded">
            <option value="article">Article</option><option value="newsletter">Newsletter</option>
          </select>
          {formState.article_type === 'newsletter' && <Input type="file" accept=".pdf" onChange={handleNewsletterFileChange} />}
          {commonFields}
        </>
      ),
      stories: (
        <>
          <Input name="title" placeholder="Story Title" value={formState.title || ''} onChange={handleInputChange} required />
          <Input name="name" placeholder="Person's Name" value={formState.name || ''} onChange={handleInputChange} required />
          <Input name="slug" placeholder="URL Slug (auto-generated from name)" value={formState.slug || ''} onChange={handleInputChange} readOnly />
          <Input name="quote" placeholder="Quote" value={formState.quote || ''} onChange={handleInputChange} />
          <Input name="summary" placeholder="Summary" value={formState.summary || ''} onChange={handleInputChange} />
          <Input name="category" placeholder="Category (e.g., Beneficiary)" value={formState.category || ''} onChange={handleInputChange} />
          <Input name="url" placeholder="External URL (optional)" value={formState.url || ''} onChange={handleInputChange} />
          <select name="article_type" value={formState.article_type || 'story'} onChange={handleInputChange} className="w-full p-2 border rounded">
            <option value="story">Story</option><option value="testimonial">Testimonial</option>
          </select>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" className="w-full p-2 border rounded" rows="5"></textarea>
          {commonFields}
        </>
      ),
      gallery: (
        <>
          <Input name="title" placeholder="Title / Alt Text" value={formState.title || ''} onChange={handleInputChange} required />
          <Input name="slug" placeholder="URL Slug (auto-generated)" value={formState.slug || ''} onChange={handleInputChange} readOnly />
          <Input name="category" placeholder="Category (e.g., Event)" value={formState.category || ''} onChange={handleInputChange} />
          <select name="article_type" value={formState.article_type || 'media'} onChange={handleInputChange} className="w-full p-2 border rounded">
            <option value="media">Media</option><option value="event">Event Highlight</option>
          </select>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Description" className="w-full p-2 border rounded" rows="5"></textarea>
          {commonFields}
        </>
      ),
    };
    return fields[activeTab];
  };

  const renderContentList = () => {
    const items = { news, stories, gallery: galleryItems }[activeTab] || [];
    if (loading) return <div className="flex justify-center p-10"><Loader2 className="w-8 h-8 animate-spin text-primary-custom" /></div>;
    return (
      <div className="space-y-4">
        {items.map(item => (
          <Card key={item.id} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4 overflow-hidden">
              <img src={item.image_url || 'https://placehold.co/100x100/EEE/31343C?text=No+Img'} alt={item.alt_text || item.title} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
              <div className="truncate">
                <p className="font-bold truncate">{item.title || item.name}</p>
                <p className="text-sm text-gray-500">{new Date(item.published_date || item.created_at).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => handleOpenModal(item)}><Edit className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
            </div>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <>
      <Helmet><title>Admin Dashboard - Dzikwa Trust</title></Helmet>
      <div className="min-h-screen bg-light-custom">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-primary-custom text-white py-12">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold">Admin Dashboard</h1>
              <p className="mt-2 text-lg">Manage your website's content.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/admin/sponsor-a-child">
                 <Button className="hidden sm:flex items-center gap-2 bg-white text-primary-custom hover:bg-gray-100 shadow-md">
                    <Users className="w-5 h-5" />
                    Manage Children
                 </Button>
              </Link>
              <Button 
                variant="destructive" 
                className="hidden sm:flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white shadow-md transition-all hover:scale-105"
                onClick={() => setShowLogoutAlert(true)}
              >
                <LogOut className="w-5 h-5" />
                Logout
              </Button>
            </div>
             <Button 
              variant="destructive" 
              size="icon"
              className="flex sm:hidden items-center gap-2 bg-red-600 hover:bg-red-700 text-white shadow-md"
              onClick={() => setShowLogoutAlert(true)}
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-4 py-10">
          <Tabs defaultValue="news" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8 h-auto flex-wrap">
              <TabsTrigger value="news" className="py-2">News & Articles</TabsTrigger>
              <TabsTrigger value="stories" className="py-2">Success Stories</TabsTrigger>
              <TabsTrigger value="gallery" className="py-2">Gallery</TabsTrigger>
              <TabsTrigger value="downloads" className="py-2">Downloads Data</TabsTrigger>
              <TabsTrigger value="program-downloads" className="py-2">Program Downloads</TabsTrigger>
            </TabsList>
          </Tabs>

          {activeTab === 'downloads' ? (
            <AdminDownloads />
          ) : activeTab === 'program-downloads' ? (
            <div className="mt-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between border-b bg-gray-50/50">
                  <div>
                    <CardTitle>Program Resources</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">Manage files and resources attached to specific programs.</p>
                  </div>
                  <Button onClick={() => setIsResourceModalOpen(true)} className="bg-primary-custom hover:bg-primary-custom/90">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Resource
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <ProgramResourcesList refreshTrigger={resourceRefresh} />
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="mt-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Manage {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</CardTitle>
                  <Button onClick={() => handleOpenModal()}><PlusCircle className="mr-2 h-4 w-4" /> Add New</Button>
                </CardHeader>
                <CardContent>{renderContentList()}</CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
      
      {/* Create/Edit Modal for News/Stories/Gallery */}
      {(activeTab !== 'downloads' && activeTab !== 'program-downloads') && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="sm:max-w-[600px]"><DialogHeader><DialogTitle>{editingItem ? 'Edit' : 'Add'} {activeTab.slice(0, -1)}</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto px-2">{renderFormFields()}</form>
            <div className="flex justify-end space-x-2 pt-4 border-t"><Button variant="outline" onClick={() => setIsModalOpen(false)} disabled={isSubmitting}>Cancel</Button><Button type="submit" onClick={handleSubmit} disabled={isSubmitting}>{isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{editingItem ? 'Save Changes' : 'Create'}</Button></div>
          </DialogContent>
        </Dialog>
      )}

      {/* Upload Program Resource Modal */}
      <Dialog open={isResourceModalOpen} onOpenChange={setIsResourceModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add Program Resource</DialogTitle>
          </DialogHeader>
          <ProgramDownloadsAdmin 
            onSuccess={() => {
              setIsResourceModalOpen(false);
              setResourceRefresh(prev => prev + 1);
            }}
            onCancel={() => setIsResourceModalOpen(false)}
          />
        </DialogContent>
      </Dialog>
      
      {/* Logout Confirmation Alert */}
      <AlertDialog open={showLogoutAlert} onOpenChange={setShowLogoutAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to logout?</AlertDialogTitle>
            <AlertDialogDescription>
              You will be redirected to the login page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogoutConfirm} className="bg-red-600 hover:bg-red-700">Logout</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
export default AdminPage;