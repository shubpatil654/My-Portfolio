import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useProjects } from '../../context/ProjectsContext';
import { updateSupabaseCredentials, isSupabaseConfigured, SUPABASE_SQL_SCHEMA } from '../../lib/supabaseClient';
import {
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Eye,
  LogOut,
  Database,
  Layers,
  Sparkles,
  Search,
  Check,
  Copy,
  RefreshCw,
  ArrowUpRight,
  AlertCircle,
  X,
  Upload,
  Image as ImageIcon,
  Video,
  FileText,
  Sliders,
  CheckCircle2,
  Code2
} from 'lucide-react';

export default function AdminDashboard() {
  const {
    projects,
    creativeWorks,
    isAuthenticated,
    adminUser,
    isCloudConnected,
    logout,
    addProject,
    updateProject,
    deleteProject,
    addCreativeWork,
    updateCreativeWork,
    deleteCreativeWork,
    syncAllToSupabase,
    resetToDefaults,
    reloadFromCloud,
  } = useProjects();

  const navigate = useNavigate();

  // Active Main Tab
  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'creative' | 'database'
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Project Modal State
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({
    id: '',
    number: '',
    title: '',
    subtitle: '',
    type: 'Web Application',
    cardTheme: 'light',
    tags: 'UI/UX, Web App',
    description: '',
    slug: '',
    heroImage: '',
    accentColor: '#246BFD',
    bgColor: '#FFFFFF',
    textColor: '#0B1020',
    liveUrl: '',
    figmaUrl: '',
    githubUrl: '',
    overview: '',
    challenge: '',
    solution: '',
    role: 'Lead UI/UX & Product Designer',
    timeline: '3 Months (2025)',
    deliverables: 'User Research, Wireframes, UI Design System, Prototype',
    stats: [{ label: 'Performance Metric', value: '4x' }],
  });

  // Creative Modal State
  const [isCreativeModalOpen, setIsCreativeModalOpen] = useState(false);
  const [editingCreative, setEditingCreative] = useState(null);
  const [creativeUploadMode, setCreativeUploadMode] = useState('file'); // 'file' | 'url'
  const [creativeUrlInput, setCreativeUrlInput] = useState('');
  const [creativeVideoUrlInput, setCreativeVideoUrlInput] = useState('');
  const [creativeDragOver, setCreativeDragOver] = useState(false);
  const creativeFileInputRef = React.useRef(null);
  const projectFileInputRef = React.useRef(null);

  const [creativeForm, setCreativeForm] = useState({
    id: '',
    title: '',
    category: 'graphics',
    categoryLabel: 'Graphic Design',
    aspectRatio: 'aspect-[4/3]',
    description: '',
    tags: 'Graphic Design, Poster',
    imageUrl: '',
    images: [],
    videos: [],
    videoUrl: '',
    liveUrl: '',
  });

  // Handle Multi-file Selection for Creative (Photos & Videos)
  const handleCreativeFilesSelect = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    const newImages = [];
    const newVideos = [];
    let processed = 0;

    files.forEach((file) => {
      const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|ogg|mov|m4v)$/i.test(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        if (isVideo) {
          newVideos.push(e.target.result);
        } else {
          newImages.push(e.target.result);
        }
        processed++;
        if (processed === files.length) {
          setCreativeForm((prev) => {
            const updatedImages = [...(prev.images || []), ...newImages];
            const updatedVideos = [...(prev.videos || []), ...newVideos];
            return {
              ...prev,
              images: updatedImages,
              imageUrl: prev.imageUrl || updatedImages[0] || '',
              videos: updatedVideos,
              videoUrl: updatedVideos[0] || prev.videoUrl || '',
            };
          });
          const parts = [];
          if (newImages.length > 0) parts.push(`${newImages.length} photo(s)`);
          if (newVideos.length > 0) parts.push(`${newVideos.length} video(s)`);
          showToast(`Added ${parts.join(' and ') || `${files.length} file(s)`}!`);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddCreativeUrl = () => {
    const trimmed = creativeUrlInput.trim();
    if (!trimmed) return;
    setCreativeForm((prev) => {
      const updated = [...(prev.images || []), trimmed];
      return {
        ...prev,
        images: updated,
        imageUrl: prev.imageUrl || updated[0] || '',
      };
    });
    setCreativeUrlInput('');
    showToast('Photo URL added to showcase gallery!');
  };

  const handleAddCreativeVideoUrl = () => {
    const trimmed = creativeVideoUrlInput.trim();
    if (!trimmed) return;
    setCreativeForm((prev) => {
      const updated = [...(prev.videos || []), trimmed];
      return {
        ...prev,
        videos: updated,
        videoUrl: prev.videoUrl || updated[0] || '',
      };
    });
    setCreativeVideoUrlInput('');
    showToast('Video URL added to showcase gallery!');
  };

  const handleRemoveCreativeImage = (idxToRemove) => {
    setCreativeForm((prev) => {
      const updated = prev.images.filter((_, i) => i !== idxToRemove);
      return {
        ...prev,
        images: updated,
        imageUrl: updated[0] || '',
      };
    });
  };

  const handleRemoveCreativeVideo = (idxToRemove) => {
    setCreativeForm((prev) => {
      const updated = (prev.videos || []).filter((_, i) => i !== idxToRemove);
      return {
        ...prev,
        videos: updated,
        videoUrl: updated[0] || '',
      };
    });
    showToast('Video removed.');
  };

  const handleSetCreativeCover = (idxToCover) => {
    setCreativeForm((prev) => {
      const selected = prev.images[idxToCover];
      const others = prev.images.filter((_, i) => i !== idxToCover);
      const updated = [selected, ...others];
      return {
        ...prev,
        images: updated,
        imageUrl: selected,
      };
    });
    showToast('Primary cover photo updated!');
  };

  // Handle Single Hero Image Selection for Project
  const handleProjectFileSelect = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setProjectForm((prev) => ({ ...prev, heroImage: e.target.result }));
      showToast(`Selected hero image: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  // Supabase Settings Form
  const [supabaseUrl, setSupabaseUrl] = useState(localStorage.getItem('supabase_url') || '');
  const [supabaseKey, setSupabaseKey] = useState(localStorage.getItem('supabase_anon_key') || '');
  const [syncing, setSyncing] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  // Delete Confirm State
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, type: '', id: '', title: '' });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-slate-400 text-sm max-w-sm mb-6">
          You must be logged in with administrative privileges to view the dashboard.
        </p>
        <Link
          to="/admin/login"
          className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
        >
          Go to Admin Login
        </Link>
      </div>
    );
  }

  // Handle Project Form Open
  const handleOpenProjectModal = (proj = null) => {
    if (proj) {
      setEditingProject(proj);
      setProjectForm({
        id: proj.id,
        number: proj.number || '01',
        title: proj.title || '',
        subtitle: proj.subtitle || '',
        type: proj.type || 'Web Application',
        cardTheme: proj.cardTheme || 'light',
        tags: Array.isArray(proj.tags) ? proj.tags.join(', ') : '',
        description: proj.description || '',
        slug: proj.slug || `/work/${proj.id}`,
        heroImage: proj.heroImage || '',
        accentColor: proj.accentColor || '#246BFD',
        bgColor: proj.bgColor || '#FFFFFF',
        textColor: proj.textColor || '#0B1020',
        liveUrl: proj.liveUrl || '',
        figmaUrl: proj.figmaUrl || '',
        githubUrl: proj.githubUrl || '',
        overview: proj.overview || '',
        challenge: proj.challenge || '',
        solution: proj.solution || '',
        role: proj.role || '',
        timeline: proj.timeline || '',
        deliverables: Array.isArray(proj.deliverables) ? proj.deliverables.join(', ') : '',
        stats: proj.stats && proj.stats.length ? proj.stats : [{ label: 'Metric', value: '100%' }],
      });
    } else {
      setEditingProject(null);
      const nextNum = String(projects.length + 1).padStart(2, '0');
      setProjectForm({
        id: `project-${Date.now().toString(36)}`,
        number: nextNum,
        title: '',
        subtitle: '',
        type: 'Web Application',
        cardTheme: 'light',
        tags: 'UI/UX, Web App',
        description: '',
        slug: '',
        heroImage: '',
        accentColor: '#246BFD',
        bgColor: '#FFFFFF',
        textColor: '#0B1020',
        liveUrl: '',
        figmaUrl: '',
        githubUrl: '',
        overview: '',
        challenge: '',
        solution: '',
        role: 'Lead UI/UX & Product Designer',
        timeline: '3 Months (2026)',
        deliverables: 'User Research, UI Design, Prototype, Code',
        stats: [
          { label: 'Efficiency Gain', value: '3.5x' },
          { label: 'User Satisfaction', value: '98%' },
        ],
      });
    }
    setIsProjectModalOpen(true);
  };

  // Handle Save Project
  const handleSaveProject = async (e) => {
    e.preventDefault();
    const tagArray = projectForm.tags.split(',').map((t) => t.trim()).filter(Boolean);
    const deliverableArray = projectForm.deliverables.split(',').map((d) => d.trim()).filter(Boolean);
    const slug = projectForm.slug.trim() || `/work/${projectForm.id || projectForm.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

    const projectData = {
      ...projectForm,
      slug,
      tags: tagArray,
      deliverables: deliverableArray,
    };

    if (editingProject) {
      const res = await updateProject(editingProject.id, projectData);
      if (res && res.error) {
        showToast(`Saved locally! Supabase sync note: ${res.error}`);
      } else {
        showToast('Project updated successfully!');
      }
    } else {
      const res = await addProject(projectData);
      if (res && res.error) {
        showToast(`Saved locally! Supabase sync note: ${res.error}`);
      } else {
        showToast('New project created and published!');
      }
    }

    setIsProjectModalOpen(false);
  };

  // Handle Creative Form Open
  const handleOpenCreativeModal = (item = null) => {
    setCreativeUrlInput('');
    setCreativeVideoUrlInput('');
    if (item) {
      setEditingCreative(item);
      const images = Array.isArray(item.images) && item.images.length > 0
        ? item.images
        : (item.imageUrl ? [item.imageUrl] : []);
      const videos = Array.isArray(item.videos) && item.videos.length > 0
        ? item.videos
        : (item.videoUrl ? [item.videoUrl] : []);

      setCreativeForm({
        id: item.id,
        title: item.title || '',
        category: item.category || 'graphics',
        categoryLabel: item.categoryLabel || 'Graphic Design',
        aspectRatio: item.aspectRatio || 'aspect-[4/3]',
        description: item.description || '',
        tags: Array.isArray(item.tags) ? item.tags.join(', ') : '',
        imageUrl: item.imageUrl || images[0] || '',
        images: images,
        videos: videos,
        videoUrl: item.videoUrl || videos[0] || '',
        liveUrl: item.liveUrl || '',
      });
    } else {
      setEditingCreative(null);
      setCreativeForm({
        id: `creative-${Date.now().toString(36)}`,
        title: '',
        category: 'graphics',
        categoryLabel: 'Graphic Design',
        aspectRatio: 'aspect-[4/3]',
        description: '',
        tags: 'Graphic Design, Poster',
        imageUrl: '',
        images: [],
        videos: [],
        videoUrl: '',
        liveUrl: '',
      });
    }
    setIsCreativeModalOpen(true);
  };

  // Handle Save Creative
  const handleSaveCreative = async (e) => {
    e.preventDefault();
    const tagArray = creativeForm.tags.split(',').map((t) => t.trim()).filter(Boolean);
    const images = Array.isArray(creativeForm.images) && creativeForm.images.length > 0
      ? creativeForm.images
      : (creativeForm.imageUrl ? [creativeForm.imageUrl] : []);
    const imageUrl = creativeForm.imageUrl || images[0] || '';
    const videos = Array.isArray(creativeForm.videos) && creativeForm.videos.length > 0
      ? creativeForm.videos
      : (creativeForm.videoUrl ? [creativeForm.videoUrl] : []);
    const videoUrl = creativeForm.videoUrl || videos[0] || '';

    const creativeData = {
      ...creativeForm,
      imageUrl,
      images,
      videos,
      videoUrl,
      tags: tagArray,
    };

    if (editingCreative) {
      const res = await updateCreativeWork(editingCreative.id, creativeData);
      if (res && res.error) {
        showToast(`Saved locally! Supabase sync note: ${res.error}`);
      } else {
        showToast('Creative work updated successfully!');
      }
    } else {
      const res = await addCreativeWork(creativeData);
      if (res && res.error) {
        showToast(`Saved locally! Supabase sync note: ${res.error}`);
      } else {
        showToast('New creative work added to showcase!');
      }
    }

    setIsCreativeModalOpen(false);
  };

  // Handle Delete Confirmation
  const confirmDeleteAction = async () => {
    if (deleteConfirm.type === 'project') {
      const res = await deleteProject(deleteConfirm.id);
      if (res && res.error) {
        showToast(`Removed locally, but Supabase warning: ${res.error}`);
      } else {
        showToast('Project removed successfully.');
      }
    } else if (deleteConfirm.type === 'creative') {
      const res = await deleteCreativeWork(deleteConfirm.id);
      if (res && res.error) {
        showToast(`Removed locally, but Supabase warning: ${res.error}`);
      } else {
        showToast('Creative work removed.');
      }
    }
    setDeleteConfirm({ open: false, type: '', id: '', title: '' });
  };

  // Handle Supabase Credentials Save
  const handleSaveSupabaseConfig = async (e) => {
    e.preventDefault();
    const ok = updateSupabaseCredentials(supabaseUrl.trim(), supabaseKey.trim());
    if (ok) {
      showToast('Supabase credentials saved! Connecting to database...');
      if (reloadFromCloud) {
        await reloadFromCloud();
      }
    } else {
      showToast('Supabase credentials cleared (reverted to local mode).');
    }
  };

  // Handle Sync All
  const handleSyncToCloud = async () => {
    setSyncing(true);
    const result = await syncAllToSupabase();
    setSyncing(false);
    if (result.success) {
      showToast('All projects and creative works synced to Supabase database!');
    } else {
      showToast(`Sync error: ${result.error}`);
    }
  };

  // Filtered lists
  const filteredProjects = projects.filter((p) => {
    const q = searchTerm.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
      (p.type && p.type.toLowerCase().includes(q))
    );
  });

  const filteredCreative = creativeWorks.filter((c) => {
    const q = searchTerm.toLowerCase();
    return (
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      (c.categoryLabel && c.categoryLabel.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-[#070D1B] text-slate-100 font-sans text-left selection:bg-blue-600 selection:text-white pb-24">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-blue-600 text-white font-medium text-xs sm:text-sm shadow-2xl flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#0B132B]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-16 sm:h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
              SP
            </div>
            <div>
              <div className="font-extrabold text-white text-base tracking-tight leading-tight">
                Shubham Patil <span className="text-blue-400 font-mono text-xs font-semibold px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">CMS</span>
              </div>
              <div className="text-[11px] text-slate-400">Live Portfolio Management</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-slate-300 transition-colors"
            >
              <span>View Live Website</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => {
                logout();
                navigate('/admin/login');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-xs font-semibold text-red-400 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-8">
        
        {/* Metric Cards Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-[#0E1A38] border border-slate-800/90 rounded-[22px] p-5 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Case Studies & UI/UX
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {projects.length}
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-[#0E1A38] border border-slate-800/90 rounded-[22px] p-5 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Creative Showcase Works
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {creativeWorks.length}
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
          </div>

          <div
            onClick={() => setActiveTab('database')}
            className="bg-[#0E1A38] border border-slate-800/90 hover:border-emerald-500/60 rounded-[22px] p-5 flex items-center justify-between shadow-sm cursor-pointer transition-all group"
          >
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <span>Database Engine</span>
                <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity font-semibold">
                  (Click to Configure ↗)
                </span>
              </div>
              <div className="text-sm sm:text-base font-bold text-white flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isCloudConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                <span>{isCloudConnected ? 'Supabase PostgreSQL' : 'Local Storage Mode'}</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <Database className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Tab Navigation & Search Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/95 p-1.5 rounded-2xl border border-slate-800 shadow-inner">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'projects'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>UI/UX & Web Apps ({projects.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('creative')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'creative'
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Creative Works ({creativeWorks.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('database')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'database'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'text-emerald-400 hover:text-white hover:bg-emerald-950/50 border border-emerald-500/30'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Cloud Database (Supabase)</span>
              <span className={`w-2 h-2 rounded-full ${isCloudConnected ? 'bg-emerald-300' : 'bg-amber-400'}`} />
            </button>
          </div>

          {activeTab !== 'database' && (
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search works..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {activeTab === 'projects' ? (
                <button
                  onClick={() => handleOpenProjectModal()}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Project</span>
                </button>
              ) : (
                <button
                  onClick={() => handleOpenCreativeModal()}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Creative Work</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* ====================================================
            TAB 1: PROJECTS (CASE STUDIES & WEB APPS)
            ==================================================== */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((p, idx) => (
                <div
                  key={p.id}
                  className="bg-[#0E1A38] border border-slate-800/90 rounded-[24px] p-5 flex flex-col justify-between hover:border-blue-500/50 transition-all group"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded-lg">
                          #{p.number || String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">{p.type}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenProjectModal(p)}
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-blue-600 transition-colors"
                          title="Edit Project"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            setDeleteConfirm({
                              open: true,
                              type: 'project',
                              id: p.id,
                              title: p.title,
                            })
                          }
                          className="p-1.5 rounded-lg bg-slate-800 text-red-400 hover:bg-red-600 hover:text-white transition-colors"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-xl font-bold text-white tracking-tight mb-1 group-hover:text-blue-400 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-400 mb-3">{p.subtitle}</p>

                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">
                      {p.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.tags &&
                        p.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                    {/* Project Hero Image Preview */}
                    {p.heroImage && (
                      <div className="mb-4 flex items-center gap-2.5 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                        <div className="w-12 h-10 rounded-lg overflow-hidden bg-black/60 shrink-0 border border-slate-700/80 flex items-center justify-center">
                          <img
                            src={p.heroImage}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="truncate text-xs text-slate-400">
                          {p.heroImage.startsWith('data:') ? 'Custom banner image' : p.heroImage}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <Link
                      to={p.slug || `/work/${p.id}`}
                      target="_blank"
                      className="text-blue-400 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Case Study</span>
                    </Link>

                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Vercel Link</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="p-12 text-center bg-[#0E1A38] rounded-3xl border border-slate-800">
                <Layers className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-white mb-1">No Projects Found</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Add your first case study or live project URL to display it here.
                </p>
                <button
                  onClick={() => handleOpenProjectModal()}
                  className="px-5 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs"
                >
                  Create Project
                </button>
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 2: CREATIVE WORKS (GRAPHICS, VIDEO, BRANDING)
            ==================================================== */}
        {activeTab === 'creative' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCreative.map((c) => (
                <div
                  key={c.id}
                  className="bg-[#0E1A38] border border-slate-800/90 rounded-[24px] p-5 flex flex-col justify-between hover:border-purple-500/50 transition-all group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded-lg">
                        {c.categoryLabel || c.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenCreativeModal(c)}
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-purple-600 transition-colors"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            setDeleteConfirm({
                              open: true,
                              type: 'creative',
                              id: c.id,
                              title: c.title,
                            })
                          }
                          className="p-1.5 rounded-lg bg-slate-800 text-red-400 hover:bg-red-600 hover:text-white transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white tracking-tight mb-2 group-hover:text-purple-400 transition-colors">
                      {c.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {c.description}
                    </p>

                    {(c.imageUrl || (c.images && c.images.length > 0) || (c.videos && c.videos.length > 0) || c.videoUrl) && (
                      <div className="mb-4 rounded-xl overflow-hidden border border-slate-800 relative bg-black/40">
                        {c.images && c.images.length > 0 ? (
                          <img
                            src={c.images[0] || c.imageUrl}
                            alt={c.title}
                            className="w-full h-36 object-cover"
                          />
                        ) : (c.videos && c.videos.length > 0) || c.videoUrl ? (
                          <video
                            src={(c.videos && c.videos[0]) || c.videoUrl}
                            className="w-full h-36 object-cover"
                          />
                        ) : null}
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-purple-300 shadow-sm flex items-center gap-1.5">
                          {c.images && c.images.length > 0 && (
                            <span>{c.images.length} photo{c.images.length > 1 ? 's' : ''}</span>
                          )}
                          {((c.videos && c.videos.length > 0) || c.videoUrl) && (
                            <span>
                              {c.images && c.images.length > 0 ? ' · ' : ''}
                              {(c.videos?.length) || 1} video{((c.videos?.length) || 1) > 1 ? 's' : ''}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-500 font-mono">{c.aspectRatio}</span>
                    {((c.videos && c.videos.length > 0) || c.videoUrl) && (
                      <span className="text-purple-400 flex items-center gap-1 font-semibold text-[11px]">
                        <Video className="w-3.5 h-3.5" />
                        <span>{(c.videos && c.videos.length) || 1} Video{((c.videos && c.videos.length) || 1) > 1 ? 's' : ''}</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {filteredCreative.length === 0 && (
              <div className="p-12 text-center bg-[#0E1A38] rounded-3xl border border-slate-800">
                <Sparkles className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-white mb-1">No Creative Works Found</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Add posters, videos, logos, or photography items to showcase them on the Creative page.
                </p>
                <button
                  onClick={() => handleOpenCreativeModal()}
                  className="px-5 py-2.5 rounded-full bg-purple-600 text-white font-bold text-xs"
                >
                  Add Creative Work
                </button>
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 3: DATABASE CONFIG & SUPABASE SYNC
            ==================================================== */}
        {activeTab === 'database' && (
          <div className="space-y-8 max-w-4xl">
            {/* Supabase Connection Card */}
            <div className="bg-[#0E1A38] border border-slate-800 rounded-[28px] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Supabase Cloud Database</h3>
                  <p className="text-xs text-slate-400">
                    Connect your free Supabase database to synchronize live projects across devices.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveSupabaseConfig} className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Supabase Project URL
                  </label>
                  <input
                    type="url"
                    value={supabaseUrl}
                    onChange={(e) => setSupabaseUrl(e.target.value)}
                    placeholder="https://xyzcompany.supabase.co"
                    className="w-full bg-slate-950/70 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Supabase Anon Public API Key
                  </label>
                  <input
                    type="password"
                    value={supabaseKey}
                    onChange={(e) => setSupabaseKey(e.target.value)}
                    placeholder="eyJhbGciOi..."
                    className="w-full bg-slate-950/70 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
                  >
                    Save Supabase Credentials
                  </button>

                  <button
                    type="button"
                    onClick={handleSyncToCloud}
                    disabled={syncing || !isCloudConnected}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center gap-2 disabled:opacity-40"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                    <span>{syncing ? 'Syncing...' : 'Sync Local Data to Supabase'}</span>
                  </button>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-blue-950/40 border border-blue-800/50 text-xs text-blue-200/90 leading-relaxed">
                  <div className="font-semibold text-blue-400 mb-1 flex items-center gap-1.5">
                    <span>⚡ Important for Vercel Production Deployments:</span>
                  </div>
                  Saving credentials here stores them in your current browser. For visitors to see database updates on your live Vercel website, add <code className="px-1.5 py-0.5 rounded bg-blue-900/60 text-white font-mono">VITE_SUPABASE_URL</code> and <code className="px-1.5 py-0.5 rounded bg-blue-900/60 text-white font-mono">VITE_SUPABASE_ANON_KEY</code> to <strong>Vercel Project Settings → Environment Variables</strong>, then trigger a <strong>Redeploy</strong>.
                </div>
              </form>
            </div>

            {/* SQL Schema Copy Box */}
            <div className="bg-[#0E1A38] border border-slate-800 rounded-[28px] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-emerald-400" />
                    <span>Supabase SQL Setup Script</span>
                  </h4>
                  <p className="text-xs text-slate-400">
                    Run this script in your Supabase project's SQL Editor to automatically create the tables & policies.
                  </p>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
                    setCopiedSql(true);
                    setTimeout(() => setCopiedSql(false), 2500);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1.5 shrink-0"
                >
                  {copiedSql ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy SQL</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-60 leading-relaxed">
                {SUPABASE_SQL_SCHEMA}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* ====================================================
          PROJECT MODAL (ADD / EDIT)
          ==================================================== */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0E1A38] border border-slate-700 w-full max-w-3xl rounded-[28px] p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <h3 className="text-xl font-bold text-white">
                {editingProject ? 'Edit Project / Case Study' : 'Add New Project'}
              </h3>
              <button
                onClick={() => setIsProjectModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    placeholder="e.g. ParkEasy, UniSchedule, AlphaSure"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Subtitle / Headline</label>
                  <input
                    type="text"
                    value={projectForm.subtitle}
                    onChange={(e) => setProjectForm({ ...projectForm, subtitle: e.target.value })}
                    placeholder="e.g. Smart Urban Parking Experience"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Project Type</label>
                  <input
                    type="text"
                    value={projectForm.type}
                    onChange={(e) => setProjectForm({ ...projectForm, type: e.target.value })}
                    placeholder="e.g. Web App, SaaS, Mobile App"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Display Number</label>
                  <input
                    type="text"
                    value={projectForm.number}
                    onChange={(e) => setProjectForm({ ...projectForm, number: e.target.value })}
                    placeholder="01, 02, etc."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Card Theme</label>
                  <select
                    value={projectForm.cardTheme}
                    onChange={(e) => setProjectForm({ ...projectForm, cardTheme: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="light">Light Card</option>
                    <option value="dark">Dark Card</option>
                    <option value="light-brand">Light Brand Blue</option>
                  </select>
                </div>
              </div>

              {/* URLs (Live Vercel, Figma, etc.) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-emerald-400 mb-1">
                    Live Web App / Vercel URL
                  </label>
                  <input
                    type="url"
                    value={projectForm.liveUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                    placeholder="https://my-app.vercel.app"
                    className="w-full bg-slate-950 border border-emerald-500/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Figma / Design File URL
                  </label>
                  <input
                    type="url"
                    value={projectForm.figmaUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, figmaUrl: e.target.value })}
                    placeholder="https://figma.com/design/..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Single Hero Image / Banner */}
              <div className="pt-2 border-t border-slate-800 space-y-2">
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Hero Image / Banner URL
                </label>
                <input
                  type="file"
                  ref={projectFileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleProjectFileSelect(e.target.files[0]);
                    }
                  }}
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={projectForm.heroImage}
                    onChange={(e) => setProjectForm({ ...projectForm, heroImage: e.target.value })}
                    placeholder="Enter image URL or upload from device"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => projectFileInputRef.current && projectFileInputRef.current.click()}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-semibold text-xs shrink-0 flex items-center gap-1.5 border border-slate-700 transition-colors"
                    title="Upload single hero image"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Upload Image</span>
                  </button>
                </div>
                {projectForm.heroImage && (
                  <div className="mt-2 relative w-full h-32 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
                    <img
                      src={projectForm.heroImage}
                      alt="Hero preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setProjectForm({ ...projectForm, heroImage: '' })}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-red-600 text-white transition-colors"
                      title="Remove image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={projectForm.tags}
                  onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })}
                  placeholder="UI/UX, SaaS, Mobile Web App, Product Design"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Short Summary Description</label>
                <textarea
                  rows={2}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="A concise summary of the project purpose and impact..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Case Study Content Sections */}
              <div className="pt-2 border-t border-slate-800 space-y-4">
                <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  Case Study Content & Deep Dive
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Project Overview</label>
                  <textarea
                    rows={3}
                    value={projectForm.overview}
                    onChange={(e) => setProjectForm({ ...projectForm, overview: e.target.value })}
                    placeholder="Comprehensive overview of what the platform accomplishes..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-rose-400 mb-1">The Problem / Challenge</label>
                    <textarea
                      rows={3}
                      value={projectForm.challenge}
                      onChange={(e) => setProjectForm({ ...projectForm, challenge: e.target.value })}
                      placeholder="What friction or problem existed before?"
                      className="w-full bg-slate-950 border border-rose-500/30 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-rose-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-emerald-400 mb-1">The Design Solution</label>
                    <textarea
                      rows={3}
                      value={projectForm.solution}
                      onChange={(e) => setProjectForm({ ...projectForm, solution: e.target.value })}
                      placeholder="How did your design and features solve this?"
                      className="w-full bg-slate-950 border border-emerald-500/30 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Your Role</label>
                    <input
                      type="text"
                      value={projectForm.role}
                      onChange={(e) => setProjectForm({ ...projectForm, role: e.target.value })}
                      placeholder="Lead UI/UX Designer"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Timeline</label>
                    <input
                      type="text"
                      value={projectForm.timeline}
                      onChange={(e) => setProjectForm({ ...projectForm, timeline: e.target.value })}
                      placeholder="3 Months (2026)"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Key Deliverables</label>
                    <input
                      type="text"
                      value={projectForm.deliverables}
                      onChange={(e) => setProjectForm({ ...projectForm, deliverables: e.target.value })}
                      placeholder="Wireframes, Prototype, System"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md"
                >
                  {editingProject ? 'Save Changes' : 'Publish Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ====================================================
          CREATIVE MODAL (ADD / EDIT)
          ==================================================== */}
      {isCreativeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0E1A38] border border-slate-700 w-full max-w-xl rounded-[28px] p-6 sm:p-8 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <h3 className="text-xl font-bold text-white">
                {editingCreative ? 'Edit Creative Work' : 'Add Creative Work'}
              </h3>
              <button
                onClick={() => setIsCreativeModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCreative} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Work Title *</label>
                <input
                  type="text"
                  required
                  value={creativeForm.title}
                  onChange={(e) => setCreativeForm({ ...creativeForm, title: e.target.value })}
                  placeholder="e.g. Minimalist Identity, Poster Series, Reel 2026"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Category</label>
                  <select
                    value={creativeForm.category}
                    onChange={(e) => {
                      const cat = e.target.value;
                      const labels = {
                        graphics: 'Graphic & Poster',
                        motion: 'Video & Motion',
                        branding: 'Logo & Identity',
                        photography: 'Photography',
                      };
                      setCreativeForm({
                        ...creativeForm,
                        category: cat,
                        categoryLabel: labels[cat] || 'Creative Design',
                      });
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="graphics">Graphic & Posters</option>
                    <option value="motion">Video & Motion</option>
                    <option value="branding">Logo & Branding</option>
                    <option value="photography">Photography</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Aspect Ratio</label>
                  <select
                    value={creativeForm.aspectRatio}
                    onChange={(e) => setCreativeForm({ ...creativeForm, aspectRatio: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="aspect-[4/3]">Landscape (4:3)</option>
                    <option value="aspect-[3/4]">Portrait (3:4)</option>
                    <option value="aspect-[4/5]">Tall Portrait (4:5)</option>
                    <option value="aspect-[1/1]">Square (1:1)</option>
                    <option value="aspect-[16/9]">Video Widescreen (16:9)</option>
                  </select>
                </div>
              </div>

              {/* Media Selection: Drag & Drop / Device Upload OR Web URL */}
              <div className="pt-2 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Creative Asset (Photo or Video) *
                  </label>
                  <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCreativeUploadMode('file')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                        creativeUploadMode === 'file'
                          ? 'bg-purple-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      📁 Upload / Drag & Drop
                    </button>
                    <button
                      type="button"
                      onClick={() => setCreativeUploadMode('url')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                        creativeUploadMode === 'url'
                          ? 'bg-purple-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      🔗 Enter URL
                    </button>
                  </div>
                </div>

                {/* Hidden Native File Input with multiple attribute */}
                <input
                  type="file"
                  multiple
                  ref={creativeFileInputRef}
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      handleCreativeFilesSelect(e.target.files);
                      e.target.value = '';
                    }
                  }}
                />

                {creativeUploadMode === 'file' ? (
                  <div>
                    {/* Drag and Drop Zone */}
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setCreativeDragOver(true);
                      }}
                      onDragLeave={() => setCreativeDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setCreativeDragOver(false);
                        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                          handleCreativeFilesSelect(e.dataTransfer.files);
                        }
                      }}
                      onClick={() => creativeFileInputRef.current && creativeFileInputRef.current.click()}
                      className={`w-full border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                        creativeDragOver
                          ? 'border-purple-500 bg-purple-500/10 scale-[1.01]'
                          : 'border-slate-700 hover:border-purple-500/60 bg-slate-950/60 hover:bg-slate-900'
                      }`}
                    >
                      <div className="w-11 h-11 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-2.5">
                        <Upload className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-white mb-1">
                        Select Multiple Photos & Videos or Drag & Drop Here
                      </h4>
                      <p className="text-xs text-slate-400 mb-2">
                        Upload photos (PNG, JPG, WEBP, GIF, SVG) and multiple video files (MP4, MOV, WEBM)
                      </p>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-purple-400 text-xs font-semibold">
                        <Upload className="w-3 h-3" />
                        <span>Choose Photos & Videos</span>
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Web URL Mode */
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Add Photo by URL</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          value={creativeUrlInput}
                          onChange={(e) => setCreativeUrlInput(e.target.value)}
                          placeholder="https://images.unsplash.com/... or /assets/..."
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddCreativeUrl();
                            }
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                        />
                        <button
                          type="button"
                          onClick={handleAddCreativeUrl}
                          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shrink-0 flex items-center gap-1 shadow-sm"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Photo</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Add Video by URL (YouTube, Vimeo, or MP4 URL)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          value={creativeVideoUrlInput}
                          onChange={(e) => setCreativeVideoUrlInput(e.target.value)}
                          placeholder="https://youtube.com/watch?v=... or https://...video.mp4"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddCreativeVideoUrl();
                            }
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                        />
                        <button
                          type="button"
                          onClick={handleAddCreativeVideoUrl}
                          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shrink-0 flex items-center gap-1 shadow-sm"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Video</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Multi-Video Gallery List */}
                {creativeForm.videos && creativeForm.videos.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-800/80">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-white flex items-center gap-1.5">
                        <Video className="w-3.5 h-3.5 text-purple-400" />
                        <span>Attached Videos ({creativeForm.videos.length})</span>
                      </span>
                      <span className="text-[10px] text-purple-300 font-mono">
                        Included in full-screen showcase carousel
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto p-1 bg-slate-950/40 rounded-2xl border border-slate-800/80">
                      {creativeForm.videos.map((vidSrc, vIdx) => (
                        <div
                          key={vIdx}
                          className="relative group/vid rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 flex flex-col justify-between p-2.5 shadow-xs"
                        >
                          <div className="w-full h-28 rounded-lg overflow-hidden bg-black flex items-center justify-center relative mb-2">
                            <video
                              src={vidSrc}
                              controls
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-1.5 left-1.5 z-10">
                              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/80 text-purple-300 border border-purple-500/30">
                                Video #{vIdx + 1}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[11px] px-1">
                            <span className="truncate max-w-[170px] text-slate-400 font-mono">
                              {vidSrc.startsWith('data:') ? 'Uploaded video file' : vidSrc}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveCreativeVideo(vIdx)}
                              className="p-1 rounded bg-red-600/80 hover:bg-red-600 text-white transition-colors flex items-center gap-1"
                              title="Remove video"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span className="text-[10px]">Remove</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Multi-Photo Gallery List */}
                {creativeForm.images && creativeForm.images.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-white">
                        Attached Photos ({creativeForm.images.length})
                      </span>
                      {creativeForm.images.length > 1 ? (
                        <span className="text-purple-400 font-medium flex items-center gap-1">
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          <span>Automated 3s carousel active on website</span>
                        </span>
                      ) : (
                        <span className="text-amber-400 font-medium">
                          Add 1+ more to enable automatic carousel
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-60 overflow-y-auto p-1 bg-slate-950/40 rounded-2xl border border-slate-800/80">
                      {creativeForm.images.map((imgSrc, idx) => (
                        <div
                          key={idx}
                          className="relative group/thumb rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 aspect-[4/3] flex items-center justify-center shadow-xs"
                        >
                          <img
                            src={imgSrc}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />

                          {/* Index Badge */}
                          <div className="absolute top-1.5 left-1.5 z-10">
                            {idx === 0 ? (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-600 text-white shadow-xs">
                                ★ Cover
                              </span>
                            ) : (
                              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/70 text-slate-300">
                                #{idx + 1}
                              </span>
                            )}
                          </div>

                          {/* Hover Overlay Controls */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-2">
                            {idx !== 0 && (
                              <button
                                type="button"
                                onClick={() => handleSetCreativeCover(idx)}
                                className="px-2 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-semibold"
                                title="Make this the main cover photo"
                              >
                                Set Cover
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemoveCreativeImage(idx)}
                              className="p-1 rounded bg-red-600 hover:bg-red-500 text-white"
                              title="Remove photo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {/* Quick Add More Box */}
                      <div
                        onClick={() => creativeFileInputRef.current && creativeFileInputRef.current.click()}
                        className="rounded-xl border border-dashed border-slate-700 hover:border-purple-500/80 bg-slate-900/50 hover:bg-slate-900 flex flex-col items-center justify-center cursor-pointer text-slate-400 hover:text-white transition-colors aspect-[4/3]"
                      >
                        <Plus className="w-5 h-5 mb-1 text-purple-400" />
                        <span className="text-[10px] font-semibold">Add More</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={creativeForm.description}
                  onChange={(e) => setCreativeForm({ ...creativeForm, description: e.target.value })}
                  placeholder="Brief description of the creative concept..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={creativeForm.tags}
                  onChange={(e) => setCreativeForm({ ...creativeForm, tags: e.target.value })}
                  placeholder="Logo, Poster, 3D, Motion"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreativeModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md"
                >
                  {editingCreative ? 'Save Changes' : 'Add Creative Work'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ====================================================
          DELETE CONFIRMATION MODAL
          ==================================================== */}
      {deleteConfirm.open && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0E1A38] border border-slate-700 w-full max-w-sm rounded-[24px] p-6 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Delete {deleteConfirm.type === 'project' ? 'Project' : 'Creative Work'}?</h3>
            <p className="text-xs text-slate-400 mb-6">
              Are you sure you want to delete <span className="font-semibold text-white">"{deleteConfirm.title}"</span>? This action cannot be undone.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setDeleteConfirm({ open: false, type: '', id: '', title: '' })}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteAction}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-md"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
