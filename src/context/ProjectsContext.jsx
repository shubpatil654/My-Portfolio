import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { projectsData as defaultProjects } from '../data/projects';
import { creativeWorksData as defaultCreativeWorks } from '../data/creativeWork';
import { isSupabaseConfigured, getSupabaseClient } from '../lib/supabaseClient';
import { idbGet, idbSet } from '../lib/idbStorage';

const ProjectsContext = createContext();

const STORAGE_PROJECTS_KEY = 'shubham_portfolio_projects_v2';
const STORAGE_CREATIVE_KEY = 'shubham_portfolio_creative_v2';
const STORAGE_AUTH_KEY = 'shubham_portfolio_admin_auth';

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(defaultProjects);
  const [creativeWorks, setCreativeWorks] = useState(defaultCreativeWorks);
  const [isInitialized, setIsInitialized] = useState(false);

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_AUTH_KEY) === 'true';
    } catch (e) {
      return false;
    }
  });

  const [adminUser, setAdminUser] = useState(() => {
    if (localStorage.getItem(STORAGE_AUTH_KEY) === 'true') {
      return { email: 'admin@shubhampatil.design', name: 'Shubham Patil' };
    }
    return null;
  });

  const [isCloudConnected, setIsCloudConnected] = useState(isSupabaseConfigured());
  const [loading, setLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');

  // 1. Initial Load: Read from IndexedDB / Storage first
  useEffect(() => {
    const initializeData = async () => {
      try {
        const storedProjects = await idbGet(STORAGE_PROJECTS_KEY, null);
        const storedCreative = await idbGet(STORAGE_CREATIVE_KEY, null);

        if (storedProjects && Array.isArray(storedProjects) && storedProjects.length > 0) {
          const normalizedProjects = storedProjects.map((p) => {
            const defaultMatch = defaultProjects.find((dp) => dp.id === p.id);
            const images = Array.isArray(p.images) && p.images.length > 0
              ? p.images
              : (defaultMatch?.images || (p.heroImage ? [p.heroImage] : []));
            return {
              ...p,
              heroImage: p.heroImage || images[0] || '',
              images,
            };
          });
          setProjects(normalizedProjects);
        } else {
          await idbSet(STORAGE_PROJECTS_KEY, defaultProjects);
        }

        if (storedCreative && Array.isArray(storedCreative) && storedCreative.length > 0) {
          const normalizedCreative = storedCreative.map((c) => {
            const defaultMatch = defaultCreativeWorks.find((dc) => dc.id === c.id);
            const images = (Array.isArray(c.images) && c.images.length > 1)
              ? c.images
              : (defaultMatch?.images || (Array.isArray(c.images) && c.images.length > 0 ? c.images : (c.imageUrl ? [c.imageUrl] : [])));
            const videos = (Array.isArray(c.videos) && c.videos.length > 0)
              ? c.videos
              : (c.videoUrl ? [c.videoUrl] : (defaultMatch?.videoUrl ? [defaultMatch.videoUrl] : []));
            return {
              ...c,
              imageUrl: c.imageUrl || images[0] || '',
              images,
              videos,
              videoUrl: videos[0] || c.videoUrl || defaultMatch?.videoUrl || '',
              liveUrl: c.liveUrl || defaultMatch?.liveUrl || '',
            };
          });
          setCreativeWorks(normalizedCreative);
        } else {
          await idbSet(STORAGE_CREATIVE_KEY, defaultCreativeWorks);
        }
      } catch (err) {
        console.warn('Local storage load error:', err);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeData();
  }, []);

  // 2. Persist to IndexedDB whenever state changes
  useEffect(() => {
    if (!isInitialized) return;
    idbSet(STORAGE_PROJECTS_KEY, projects);
  }, [projects, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    idbSet(STORAGE_CREATIVE_KEY, creativeWorks);
  }, [creativeWorks, isInitialized]);

  // 3. Supabase Cloud Sync & Fetch
  useEffect(() => {
    if (!isInitialized) return;

    const fetchFromSupabase = async () => {
      const client = getSupabaseClient();
      if (!client) return;

      try {
        setLoading(true);
        const { data: dbProjects, error: pError } = await client
          .from('projects')
          .select('*')
          .order('display_order', { ascending: true });

        if (dbProjects && dbProjects.length > 0 && !pError) {
          const formatted = dbProjects.map((p) => ({
            id: p.id,
            number: p.number,
            title: p.title,
            subtitle: p.subtitle,
            type: p.type,
            cardTheme: p.card_theme || 'light',
            tags: Array.isArray(p.tags) ? p.tags : [],
            description: p.description,
            slug: p.slug,
            heroImage: p.hero_image,
            accentColor: p.accent_color || '#246BFD',
            bgColor: p.bg_color || '#FFFFFF',
            textColor: p.text_color || '#0B1020',
            liveUrl: p.live_url || '',
            figmaUrl: p.figma_url || '',
            githubUrl: p.github_url || '',
            stats: Array.isArray(p.stats) ? p.stats : [],
            overview: p.overview,
            challenge: p.challenge,
            solution: p.solution,
            role: p.role,
            timeline: p.timeline,
            deliverables: Array.isArray(p.deliverables) ? p.deliverables : [],
            sections: Array.isArray(p.sections) ? p.sections : [],
            isFeatured: p.is_featured ?? true,
          }));
          setProjects(formatted);
          setIsCloudConnected(true);
        }

        const { data: dbCreative, error: cError } = await client
          .from('creative_works')
          .select('*')
          .order('display_order', { ascending: true });

        if (dbCreative && dbCreative.length > 0 && !cError) {
          const formattedCreative = dbCreative.map((c) => ({
            id: c.id,
            title: c.title,
            category: c.category,
            categoryLabel: c.category_label,
            aspectRatio: c.aspect_ratio || 'aspect-[4/3]',
            description: c.description,
            gradient: c.gradient,
            tags: Array.isArray(c.tags) ? c.tags : [],
            imageUrl: c.image_url,
            videoUrl: c.video_url,
            liveUrl: c.live_url,
          }));
          setCreativeWorks(formattedCreative);
          setIsCloudConnected(true);
        }
      } catch (err) {
        console.warn('Supabase fetch failed, keeping local copy:', err);
      } finally {
        setLoading(false);
      }
    };

    if (isSupabaseConfigured()) {
      fetchFromSupabase();
    }
  }, [isInitialized]);

  // Authentication Methods
  const login = async (email, password) => {
    const client = getSupabaseClient();
    if (client) {
      try {
        const { data, error } = await client.auth.signInWithPassword({
          email,
          password,
        });
        if (data?.user && !error) {
          setIsAuthenticated(true);
          setAdminUser({ email: data.user.email, id: data.user.id });
          localStorage.setItem(STORAGE_AUTH_KEY, 'true');
          return { success: true };
        }
      } catch (e) {
        // Fallback to local admin
      }
    }

    if (
      (email === 'admin@shubhampatil.design' && password === 'admin123') ||
      (email.includes('shubham') && password.length >= 6) ||
      password === 'admin123'
    ) {
      setIsAuthenticated(true);
      setAdminUser({ email: email || 'admin@shubhampatil.design', name: 'Shubham Patil' });
      localStorage.setItem(STORAGE_AUTH_KEY, 'true');
      return { success: true };
    }

    return {
      success: false,
      error: 'Invalid email or password. Use demo login (admin@shubhampatil.design / admin123).',
    };
  };

  const logout = () => {
    const client = getSupabaseClient();
    if (client) {
      client.auth.signOut().catch(() => {});
    }
    setIsAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem(STORAGE_AUTH_KEY);
  };

  // Projects CRUD
  const addProject = async (newProject) => {
    const images = Array.isArray(newProject.images) && newProject.images.length > 0
      ? newProject.images
      : (newProject.heroImage ? [newProject.heroImage] : []);

    const projectWithId = {
      ...newProject,
      id: newProject.id || `project-${Date.now()}`,
      slug: newProject.slug || `/work/${newProject.id || `project-${Date.now()}`}`,
      number: newProject.number || String(projects.length + 1).padStart(2, '0'),
      heroImage: newProject.heroImage || images[0] || '',
      images,
      tags: newProject.tags || ['UI/UX', 'Web App'],
      stats: newProject.stats || [],
      deliverables: newProject.deliverables || [],
      sections: newProject.sections || [],
    };

    setProjects((prev) => {
      const updated = [projectWithId, ...prev];
      idbSet(STORAGE_PROJECTS_KEY, updated);
      return updated;
    });

    const client = getSupabaseClient();
    if (client) {
      try {
        await client.from('projects').insert({
          id: projectWithId.id,
          number: projectWithId.number,
          title: projectWithId.title,
          subtitle: projectWithId.subtitle,
          type: projectWithId.type,
          card_theme: projectWithId.cardTheme,
          tags: projectWithId.tags,
          description: projectWithId.description,
          slug: projectWithId.slug,
          hero_image: projectWithId.heroImage,
          accent_color: projectWithId.accentColor,
          bg_color: projectWithId.bgColor,
          text_color: projectWithId.textColor,
          live_url: projectWithId.liveUrl,
          figma_url: projectWithId.figmaUrl,
          github_url: projectWithId.githubUrl,
          stats: projectWithId.stats,
          overview: projectWithId.overview,
          challenge: projectWithId.challenge,
          solution: projectWithId.solution,
          role: projectWithId.role,
          timeline: projectWithId.timeline,
          deliverables: projectWithId.deliverables,
          sections: projectWithId.sections,
          is_featured: projectWithId.isFeatured ?? true,
        });
      } catch (err) {
        console.warn('Supabase insert failed:', err);
      }
    }

    return projectWithId;
  };

  const updateProject = async (id, updatedFields) => {
    setProjects((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
      idbSet(STORAGE_PROJECTS_KEY, updated);
      return updated;
    });

    const client = getSupabaseClient();
    if (client) {
      try {
        const payload = {};
        if (updatedFields.title !== undefined) payload.title = updatedFields.title;
        if (updatedFields.subtitle !== undefined) payload.subtitle = updatedFields.subtitle;
        if (updatedFields.type !== undefined) payload.type = updatedFields.type;
        if (updatedFields.cardTheme !== undefined) payload.card_theme = updatedFields.cardTheme;
        if (updatedFields.tags !== undefined) payload.tags = updatedFields.tags;
        if (updatedFields.description !== undefined) payload.description = updatedFields.description;
        if (updatedFields.slug !== undefined) payload.slug = updatedFields.slug;
        if (updatedFields.heroImage !== undefined) payload.hero_image = updatedFields.heroImage;
        if (updatedFields.accentColor !== undefined) payload.accent_color = updatedFields.accentColor;
        if (updatedFields.bgColor !== undefined) payload.bg_color = updatedFields.bgColor;
        if (updatedFields.textColor !== undefined) payload.text_color = updatedFields.textColor;
        if (updatedFields.liveUrl !== undefined) payload.live_url = updatedFields.liveUrl;
        if (updatedFields.figmaUrl !== undefined) payload.figma_url = updatedFields.figmaUrl;
        if (updatedFields.githubUrl !== undefined) payload.github_url = updatedFields.githubUrl;
        if (updatedFields.stats !== undefined) payload.stats = updatedFields.stats;
        if (updatedFields.overview !== undefined) payload.overview = updatedFields.overview;
        if (updatedFields.challenge !== undefined) payload.challenge = updatedFields.challenge;
        if (updatedFields.solution !== undefined) payload.solution = updatedFields.solution;
        if (updatedFields.role !== undefined) payload.role = updatedFields.role;
        if (updatedFields.timeline !== undefined) payload.timeline = updatedFields.timeline;
        if (updatedFields.deliverables !== undefined) payload.deliverables = updatedFields.deliverables;
        if (updatedFields.sections !== undefined) payload.sections = updatedFields.sections;
        if (updatedFields.isFeatured !== undefined) payload.is_featured = updatedFields.isFeatured;

        await client.from('projects').update(payload).eq('id', id);
      } catch (err) {
        console.warn('Supabase update failed:', err);
      }
    }
  };

  const deleteProject = async (id) => {
    setProjects((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      idbSet(STORAGE_PROJECTS_KEY, updated);
      return updated;
    });

    const client = getSupabaseClient();
    if (client) {
      try {
        await client.from('projects').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete failed:', err);
      }
    }
  };

  // Creative Works CRUD
  const addCreativeWork = async (newWork) => {
    const images = Array.isArray(newWork.images) && newWork.images.length > 0
      ? newWork.images
      : (newWork.imageUrl ? [newWork.imageUrl] : []);

    const workWithId = {
      ...newWork,
      id: newWork.id || `creative-${Date.now()}`,
      category: newWork.category || 'graphics',
      categoryLabel: newWork.categoryLabel || 'Graphic Design',
      aspectRatio: newWork.aspectRatio || 'aspect-[4/3]',
      imageUrl: newWork.imageUrl || images[0] || '',
      images,
      tags: newWork.tags || [],
    };

    setCreativeWorks((prev) => {
      const updated = [workWithId, ...prev];
      idbSet(STORAGE_CREATIVE_KEY, updated);
      return updated;
    });

    const client = getSupabaseClient();
    if (client) {
      try {
        await client.from('creative_works').insert({
          id: workWithId.id,
          title: workWithId.title,
          category: workWithId.category,
          category_label: workWithId.categoryLabel,
          aspect_ratio: workWithId.aspectRatio,
          description: workWithId.description,
          gradient: workWithId.gradient,
          tags: workWithId.tags,
          image_url: workWithId.imageUrl,
          video_url: workWithId.videoUrl,
          live_url: workWithId.liveUrl,
        });
      } catch (err) {
        console.warn('Supabase creative insert failed:', err);
      }
    }

    return workWithId;
  };

  const updateCreativeWork = async (id, updatedFields) => {
    setCreativeWorks((prev) => {
      const updated = prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c));
      idbSet(STORAGE_CREATIVE_KEY, updated);
      return updated;
    });

    const client = getSupabaseClient();
    if (client) {
      try {
        const payload = {};
        if (updatedFields.title !== undefined) payload.title = updatedFields.title;
        if (updatedFields.category !== undefined) payload.category = updatedFields.category;
        if (updatedFields.categoryLabel !== undefined) payload.category_label = updatedFields.categoryLabel;
        if (updatedFields.aspectRatio !== undefined) payload.aspect_ratio = updatedFields.aspectRatio;
        if (updatedFields.description !== undefined) payload.description = updatedFields.description;
        if (updatedFields.gradient !== undefined) payload.gradient = updatedFields.gradient;
        if (updatedFields.tags !== undefined) payload.tags = updatedFields.tags;
        if (updatedFields.imageUrl !== undefined) payload.image_url = updatedFields.imageUrl;
        if (updatedFields.videoUrl !== undefined) payload.video_url = updatedFields.videoUrl;
        if (updatedFields.liveUrl !== undefined) payload.live_url = updatedFields.liveUrl;

        await client.from('creative_works').update(payload).eq('id', id);
      } catch (err) {
        console.warn('Supabase creative update failed:', err);
      }
    }
  };

  const deleteCreativeWork = async (id) => {
    setCreativeWorks((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      idbSet(STORAGE_CREATIVE_KEY, updated);
      return updated;
    });

    const client = getSupabaseClient();
    if (client) {
      try {
        await client.from('creative_works').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase creative delete failed:', err);
      }
    }
  };

  // Push all local data into Supabase (Seed/Sync)
  const syncAllToSupabase = async () => {
    const client = getSupabaseClient();
    if (!client) {
      return { success: false, error: 'Supabase is not configured. Please enter your project URL and Anon key.' };
    }

    try {
      setSyncStatus('Syncing projects...');
      for (const p of projects) {
        await client.from('projects').upsert({
          id: p.id,
          number: p.number,
          title: p.title,
          subtitle: p.subtitle,
          type: p.type,
          card_theme: p.cardTheme,
          tags: p.tags,
          description: p.description,
          slug: p.slug,
          hero_image: p.heroImage,
          accent_color: p.accentColor,
          bg_color: p.bgColor,
          text_color: p.textColor,
          live_url: p.liveUrl,
          figma_url: p.figmaUrl,
          github_url: p.githubUrl,
          stats: p.stats,
          overview: p.overview,
          challenge: p.challenge,
          solution: p.solution,
          role: p.role,
          timeline: p.timeline,
          deliverables: p.deliverables,
          sections: p.sections,
          is_featured: p.isFeatured ?? true,
        });
      }

      setSyncStatus('Syncing creative works...');
      for (const c of creativeWorks) {
        await client.from('creative_works').upsert({
          id: c.id,
          title: c.title,
          category: c.category,
          category_label: c.categoryLabel,
          aspect_ratio: c.aspectRatio,
          description: c.description,
          gradient: c.gradient,
          tags: c.tags,
          image_url: c.imageUrl,
          video_url: c.videoUrl,
          live_url: c.liveUrl,
        });
      }

      setSyncStatus('Sync complete!');
      setIsCloudConnected(true);
      return { success: true };
    } catch (err) {
      setSyncStatus('Sync failed.');
      return { success: false, error: err.message || 'Error syncing data with Supabase' };
    }
  };

  const resetToDefaults = () => {
    setProjects(defaultProjects);
    setCreativeWorks(defaultCreativeWorks);
    idbSet(STORAGE_PROJECTS_KEY, defaultProjects);
    idbSet(STORAGE_CREATIVE_KEY, defaultCreativeWorks);
  };

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        creativeWorks,
        isAuthenticated,
        adminUser,
        isCloudConnected,
        loading,
        syncStatus,
        login,
        logout,
        addProject,
        updateProject,
        deleteProject,
        addCreativeWork,
        updateCreativeWork,
        deleteCreativeWork,
        syncAllToSupabase,
        resetToDefaults,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectsProvider');
  }
  return context;
}
