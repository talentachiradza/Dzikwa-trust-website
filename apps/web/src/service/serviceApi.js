import { supabase } from '@/lib/customSupabaseClient';

// --- Constants ---
const BUCKETS = {
  IMAGES: 'images',
  DOCUMENTS: 'documents',
  CHILD_PHOTOS: 'child-photos',
  NEWS: 'news-images',
  GALLERY: 'gallery',
  TESTIMONIALS: 'testimonials'
};

// --- Helper Functions ---

const uploadMedia = async (file, folder, bucket) => {
    if (!file) return null;
    try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
            .from(bucket)
            .upload(fileName, file, { cacheControl: '3600', upsert: false });

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
        return data.publicUrl;
    } catch (error) {
        console.error(`Upload failed to ${bucket}:`, error);
        throw error;
    }
};

// --- API Functions ---

// 1. Children Management
export async function createChild(childData, profilePhoto, additionalPhotos) {
    try {
        let profilePhotoUrl = null;
        if (profilePhoto) {
            profilePhotoUrl = await uploadMedia(profilePhoto, 'profiles', BUCKETS.CHILD_PHOTOS);
        }

        const payload = {
            ...childData,
            profile_photo_url: profilePhotoUrl,
        };

        const { data, error } = await supabase.from('children').insert([payload]).select().single();
        if (error) throw error;

        if (additionalPhotos && additionalPhotos.length > 0) {
            const photosPromises = additionalPhotos.map(async (photo) => {
                const url = await uploadMedia(photo, `gallery/${data.id}`, BUCKETS.CHILD_PHOTOS);
                return supabase.from('child_photos').insert({ child_id: data.id, photo_url: url });
            });
            await Promise.all(photosPromises);
        }

        return data;
    } catch (error) {
        console.error("Error creating child:", error);
        throw error;
    }
}

export async function getChildById(id) {
    try {
        const { data, error } = await supabase
            .from('children')
            .select('*, child_photos(*)')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    } catch (error) {
        console.error(`Error fetching child ${id}:`, error);
        throw error;
    }
}

export async function updateChild(id, updates, newProfilePhoto) {
    try {
        let payload = { ...updates };
        
        if (newProfilePhoto) {
            const url = await uploadMedia(newProfilePhoto, 'profiles', BUCKETS.CHILD_PHOTOS);
            payload.profile_photo_url = url;
        }

        const { data, error } = await supabase
            .from('children')
            .update(payload)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    } catch (error) {
        console.error(`Error updating child ${id}:`, error);
        throw error;
    }
}

export async function getChildren(filters = {}, pagination = { page: 1, limit: 10 }) {
    try {
        let query = supabase.from('children').select('*', { count: 'exact' });

        if (filters.status && filters.status !== 'All') {
            query = query.eq('sponsorship_status', filters.status);
        }
        if (filters.search) {
            query = query.or(`full_name.ilike.%${filters.search}%,location.ilike.%${filters.search}%`);
        }

        const from = (pagination.page - 1) * pagination.limit;
        const to = from + pagination.limit - 1;
        
        query = query.range(from, to).order('created_at', { ascending: false });

        const { data, error, count } = await query;
        if (error) throw error;
        return { data, count };
    } catch (error) {
        console.error("Error fetching children:", error);
        throw error;
    }
}

export async function deleteChild(id) {
    try {
        const { error } = await supabase.from('children').delete().eq('id', id);
        if (error) throw error;
        return true;
    } catch (error) {
        console.error("Error deleting child:", error);
        throw error;
    }
}

// 2. Sponsorship
export async function submitSponsorshipApplication(applicationData) {
    try {
        const id = crypto.randomUUID();
        const payload = { 
            ...applicationData, 
            id,
            submitted_at: new Date().toISOString(),
            application_status: 'Pending'
        };

        const { error } = await supabase.from('sponsorship_applications').insert([payload]);
        if (error) throw error;
        
        return { applicationId: id, ...payload };
    } catch (error) {
        console.error("Sponsorship application error:", error);
        throw error;
    }
}

export async function getSponsorshipApplications(filters = {}) {
    try {
        let query = supabase.from('sponsorship_applications').select('*, children(full_name)');

        if (filters.status) query = query.eq('application_status', filters.status);
        if (filters.search) {
            query = query.or(`sponsor_full_name.ilike.%${filters.search}%,sponsor_email.ilike.%${filters.search}%`);
        }
        
        if (filters.sort === 'oldest') {
            query = query.order('submitted_at', { ascending: true });
        } else {
            query = query.order('submitted_at', { ascending: false });
        }

        const { data, error } = await query;
        if (error) throw error;
        return { data };
    } catch (error) {
        console.error("Error fetching applications:", error);
        throw error;
    }
}

export async function updateSponsorshipStatus(id, status, notes) {
    try {
        const { data, error } = await supabase
            .from('sponsorship_applications')
            .update({ application_status: status, admin_notes: notes, updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error updating sponsorship status:", error);
        throw error;
    }
}

export async function getSponsorshipStatistics() {
    try {
        const { data, error } = await supabase.from('sponsorship_applications').select('application_status, monthly_amount');
        if (error) throw error;

        const stats = {
            pending: 0,
            approved: 0,
            rejected: 0,
            totalMonthlyRevenue: 0
        };

        data.forEach(app => {
            if (app.application_status === 'Pending') stats.pending++;
            else if (app.application_status === 'Approved') {
                stats.approved++;
                stats.totalMonthlyRevenue += Number(app.monthly_amount || 0);
            }
            else if (app.application_status === 'Rejected') stats.rejected++;
        });

        return stats;
    } catch (error) {
        console.error("Error fetching stats:", error);
        throw error;
    }
}

// Emails
export async function sendSponsorshipConfirmationEmail(sponsorEmail, sponsorName, applicationId, childName, childAge, childLocation) {
    return supabase.functions.invoke('send-sponsorship-email', {
        body: {
            emailType: 'confirmation',
            sponsorEmail,
            sponsorName,
            applicationId,
            childName,
            childAge,
            childLocation
        }
    });
}

export async function sendAdminNotificationEmail(data) {
    return supabase.functions.invoke('send-sponsorship-email', {
        body: {
            emailType: 'admin_notification',
            ...data
        }
    });
}

export async function sendApprovalEmail(sponsorEmail, sponsorName, childName, paymentInstructions) {
    return supabase.functions.invoke('send-sponsorship-email', {
        body: {
            emailType: 'approval',
            sponsorEmail,
            sponsorName,
            childName,
            paymentInstructions
        }
    });
}

export async function sendRejectionEmail(sponsorEmail, sponsorName, reason) {
    return supabase.functions.invoke('send-sponsorship-email', {
        body: {
            emailType: 'rejection',
            sponsorEmail,
            sponsorName,
            reason
        }
    });
}

// 3. Contact & General
export async function contactUs(formData) {
    try {
        const { error } = await supabase.from('contacts').insert([formData]);
        if (error) throw error;

        // Trigger the edge function with the data. 
        // The edge function itself is configured to send to ict@dzikwatrust.org
        supabase.functions.invoke('send-contact-email', { 
          body: {
            ...formData,
            recipient: 'ict@dzikwatrust.org' // Explicitly passing recipient just in case the function is generic
          } 
        }).then(({ error }) => {
            if (error) console.error("Contact email function failed:", error);
        });

        return true;
    } catch (error) {
        console.error("Contact form error:", error);
        throw error;
    }
}

export async function getContacts() {
    try {
        const { data, error } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching contacts:", error);
        throw error;
    }
}

export async function subscribeNewsletter(email) {
    try {
        const { data, error } = await supabase.from('subscribers').insert([{ email, subscribed_at: new Date().toISOString() }]);
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Newsletter subscription error:", error);
        throw error;
    }
}

export async function getSubscribers() {
    try {
        const { data, error } = await supabase.from('subscribers').select('*').order('subscribed_at', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching subscribers:", error);
        throw error;
    }
}

// 4. CMS & Articles
export async function getArticles(limit = 10) {
    try {
        let query = supabase.from('articles').select('*').order('published_date', { ascending: false });
        if (limit) query = query.limit(limit);
        
        const { data, error } = await query;
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching articles:", error);
        throw error;
    }
}

export async function getArticleBySlug(slug) {
    try {
        const { data, error } = await supabase.from('articles').select('*').eq('slug', slug).single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching article:", error);
        throw error;
    }
}

export async function createArticle(articleData, mediaFile, newsletterFile) {
    try {
        let imageUrl = null;
        let fileUrl = null;

        if (mediaFile) {
            imageUrl = await uploadMedia(mediaFile, 'news', BUCKETS.NEWS);
        }
        if (newsletterFile) {
            fileUrl = await uploadMedia(newsletterFile, 'newsletters', BUCKETS.DOCUMENTS);
        }

        const payload = { ...articleData, image_url: imageUrl, file_url: fileUrl };
        const { data, error } = await supabase.from('articles').insert([payload]).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error creating article:", error);
        throw error;
    }
}

export async function updateArticle(id, articleData, mediaFile, newsletterFile) {
    try {
        let payload = { ...articleData };
        if (mediaFile) {
            payload.image_url = await uploadMedia(mediaFile, 'news', BUCKETS.NEWS);
        }
        if (newsletterFile) {
            payload.file_url = await uploadMedia(newsletterFile, 'newsletters', BUCKETS.DOCUMENTS);
        }

        const { data, error } = await supabase.from('articles').update(payload).eq('id', id).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error updating article:", error);
        throw error;
    }
}

export async function deleteArticle(id) {
    try {
        const { error } = await supabase.from('articles').delete().eq('id', id);
        if (error) throw error;
        return true;
    } catch (error) {
        console.error("Error deleting article:", error);
        throw error;
    }
}

// News Likes & Comments
export async function getLikesForArticle(articleId) {
    try {
        const { data, error, count } = await supabase
            .from('news_likes')
            .select('*', { count: 'exact' })
            .eq('article_id', articleId);
        if (error) throw error;
        return { likes: data, count };
    } catch (error) {
        console.error("Error fetching news likes:", error);
        throw error;
    }
}

export async function addNewsLike(articleId, userId, anonymousName) {
    try {
        const payload = { article_id: articleId, created_at: new Date().toISOString() };
        if (userId) payload.user_id = userId;
        if (anonymousName) payload.anonymous_name = anonymousName;

        const { data, error } = await supabase.from('news_likes').insert([payload]).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error adding news like:", error);
        throw error;
    }
}

export async function getCommentsForArticle(articleId) {
    try {
        const { data, error } = await supabase
            .from('news_comments')
            .select('*, user:profiles(full_name, avatar_url)')
            .eq('article_id', articleId)
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching news comments:", error);
        throw error;
    }
}

export async function addNewsComment(articleId, userId, content, anonymousName) {
    try {
        const payload = { article_id: articleId, content, created_at: new Date().toISOString() };
        if (userId) payload.user_id = userId;
        if (anonymousName) payload.anonymous_name = anonymousName;

        const { data, error } = await supabase.from('news_comments').insert([payload]).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error adding news comment:", error);
        throw error;
    }
}

// 5. Gallery
export async function getGalleryItems() {
    try {
        const { data, error } = await supabase.from('gallery').select('*').order('published_date', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching gallery:", error);
        throw error;
    }
}

export async function createGalleryItem(itemData, mediaFile) {
    try {
        let imageUrl = null;
        if (mediaFile) {
            imageUrl = await uploadMedia(mediaFile, 'gallery', BUCKETS.GALLERY);
        }
        const payload = { ...itemData, image_url: imageUrl };
        const { data, error } = await supabase.from('gallery').insert([payload]).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error creating gallery item:", error);
        throw error;
    }
}

export async function updateGalleryItem(id, itemData, mediaFile) {
    try {
        let payload = { ...itemData };
        if (mediaFile) {
            payload.image_url = await uploadMedia(mediaFile, 'gallery', BUCKETS.GALLERY);
        }
        const { data, error } = await supabase.from('gallery').update(payload).eq('id', id).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error updating gallery item:", error);
        throw error;
    }
}

export async function deleteGalleryItem(id) {
    try {
        const { error } = await supabase.from('gallery').delete().eq('id', id);
        if (error) throw error;
        return true;
    } catch (error) {
        console.error("Error deleting gallery item:", error);
        throw error;
    }
}

// 6. Success Stories
export async function getStories() {
    try {
        const { data, error } = await supabase.from('success_stories').select('*').order('published_date', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching stories:", error);
        throw error;
    }
}

export async function getStoryBySlug(slug) {
    try {
        const { data, error } = await supabase.from('success_stories').select('*').eq('slug', slug).single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching story:", error);
        throw error;
    }
}

export async function createStory(storyData, mediaFile) {
    try {
        let imageUrl = null;
        if (mediaFile) {
            imageUrl = await uploadMedia(mediaFile, 'stories', BUCKETS.TESTIMONIALS);
        }
        const payload = { ...storyData, image_url: imageUrl };
        const { data, error } = await supabase.from('success_stories').insert([payload]).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error creating story:", error);
        throw error;
    }
}

export async function updateStory(id, storyData, mediaFile) {
    try {
        let payload = { ...storyData };
        if (mediaFile) {
            payload.image_url = await uploadMedia(mediaFile, 'stories', BUCKETS.TESTIMONIALS);
        }
        const { data, error } = await supabase.from('success_stories').update(payload).eq('id', id).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error updating story:", error);
        throw error;
    }
}

export async function deleteStory(id) {
    try {
        const { error } = await supabase.from('success_stories').delete().eq('id', id);
        if (error) throw error;
        return true;
    } catch (error) {
        console.error("Error deleting story:", error);
        throw error;
    }
}

// Story Likes & Comments
export async function getLikesForStory(storyId) {
    try {
        const { data, error, count } = await supabase
            .from('likes')
            .select('*', { count: 'exact' })
            .eq('story_id', storyId);
        if (error) throw error;
        return { likes: data, count };
    } catch (error) {
        console.error("Error fetching story likes:", error);
        throw error;
    }
}

export async function addLike(storyId, userId, anonymousName) {
    try {
        const payload = { story_id: storyId, created_at: new Date().toISOString() };
        if (userId) payload.user_id = userId;
        if (anonymousName) payload.anonymous_name = anonymousName;

        const { data, error } = await supabase.from('likes').insert([payload]).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error adding story like:", error);
        throw error;
    }
}

export async function getCommentsForStory(storyId) {
    try {
        const { data, error } = await supabase
            .from('comments')
            .select('*, user:profiles(full_name, avatar_url)')
            .eq('story_id', storyId)
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching story comments:", error);
        throw error;
    }
}

export async function addComment(storyId, userId, content, anonymousName) {
    try {
        const payload = { story_id: storyId, content, created_at: new Date().toISOString() };
        if (userId) payload.user_id = userId;
        if (anonymousName) payload.anonymous_name = anonymousName;

        const { data, error } = await supabase.from('comments').insert([payload]).select().single();
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error adding story comment:", error);
        throw error;
    }
}

// 7. Downloads / Reports
export async function getDownloads() {
    try {
        const { data, error } = await supabase.from('downloads').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching downloads:", error);
        throw error;
    }
}

// 8. Backup & Docs (Admin)
export async function uploadDocument(metadata, file) {
    try {
        const filePath = `public/${metadata.module}/${Date.now()}_${file.name}`;
        const { error: uploadError } = await supabase.storage.from(BUCKETS.DOCUMENTS).upload(filePath, file);
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from(BUCKETS.DOCUMENTS).getPublicUrl(filePath);

        const { data, error } = await supabase.from('uploaded_documents').insert({
            ...metadata,
            filename: file.name,
            file_path: filePath,
            file_url: urlData.publicUrl,
            file_size: file.size,
            file_type: file.type,
            upload_date: new Date().toISOString()
        }).select().single();

        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Document upload error:", error);
        throw error;
    }
}

export async function getDocuments(filters = {}) {
    try {
        let query = supabase.from('uploaded_documents').select('*', { count: 'exact' });
        
        if (filters.module && filters.module !== 'All') query = query.eq('module', filters.module);
        if (filters.category && filters.category !== 'All') query = query.eq('category', filters.category);
        if (filters.search) query = query.ilike('title', `%${filters.search}%`);

        query = query.order('upload_date', { ascending: false });

        if (filters.limit) query = query.limit(filters.limit);
        if (filters.page && filters.limit) {
            const from = (filters.page - 1) * filters.limit;
            const to = from + filters.limit - 1;
            query = query.range(from, to);
        }

        const { data, error, count } = await query;
        if (error) throw error;
        return { data, count, hasMore: count > (filters.page || 1) * (filters.limit || 10) };
    } catch (error) {
        console.error("Error fetching documents:", error);
        throw error;
    }
}

export async function deleteDocument(id, filePath) {
    try {
        if (filePath) {
            await supabase.storage.from(BUCKETS.DOCUMENTS).remove([filePath]);
        }
        const { error } = await supabase.from('uploaded_documents').delete().eq('id', id);
        if (error) throw error;
        return true;
    } catch (error) {
        console.error("Error deleting document:", error);
        throw error;
    }
}

export async function getBackupLogs() {
    try {
        const { data, error } = await supabase.from('backup_logs').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error fetching backup logs:", error);
        throw error;
    }
}

export async function triggerBackup(tables) {
    try {
        const { data, error } = await supabase.functions.invoke('backup-database', {
            body: { tables }
        });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("Error triggering backup:", error);
        throw error;
    }
}

// 9. Programs CMS
export async function getProgramCertifications() {
    try {
        const { data, error } = await supabase
            .from('programs_certifications')
            .select('*')
            .limit(1);
            
        if (error) throw error;
        return data && data.length > 0 ? data[0] : null;
    } catch (error) {
        console.error("Error fetching certifications:", error);
        throw error;
    }
}