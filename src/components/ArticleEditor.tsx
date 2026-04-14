'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { authFetch } from '@/lib/admin-auth';

const categories = ['Technology', 'Business', 'Health', 'Science', 'Lifestyle', 'World', 'Education', 'Sports'];
const authorsList = [
  { name: 'Sarah Mitchell', slug: 'sarah-mitchell' },
  { name: 'Dr. James Chen', slug: 'dr-james-chen' },
  { name: 'Emily Rodriguez', slug: 'emily-rodriguez' },
  { name: 'Michael Park', slug: 'michael-park' },
  { name: 'David Thompson', slug: 'david-thompson' },
  { name: 'Editorial Team', slug: 'editorial-team' },
];

interface EditorProps {
  mode: 'new' | 'edit';
}

export default function ArticleEditor({ mode }: EditorProps) {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string;

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'write' | 'preview' | 'seo'>('write');

  // Article fields
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Technology');
  const [authorSlug, setAuthorSlug] = useState('sarah-mitchell');
  const [tagsInput, setTagsInput] = useState('');
  const [published, setPublished] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [factChecked, setFactChecked] = useState(true);
  const [factCheckedBy, setFactCheckedBy] = useState('60daysCalculator Editorial Team');
  const [expertReviewed, setExpertReviewed] = useState(true);
  const [sourcesInput, setSourcesInput] = useState('');
  // SEO
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [featuredImageAlt, setFeaturedImageAlt] = useState('');

  // Load existing article for edit mode
  useEffect(() => {
    if (mode === 'edit' && slug) {
      authFetch(`/api/articles/${slug}`)
        .then(r => r.json())
        .then(data => {
          if (data.error) { setError(data.error); return; }
          setTitle(data.title || '');
          setExcerpt(data.excerpt || '');
          setContent(data.content || '');
          setCategory(data.category || 'Technology');
          setAuthorSlug(data.authorSlug || 'editorial-team');
          setTagsInput((data.tags || []).join(', '));
          setPublished(data.published !== false);
          setFeatured(data.featured || false);
          setFactChecked(data.factChecked || false);
          setFactCheckedBy(data.factCheckedBy || '');
          setExpertReviewed(data.expertReviewed || false);
          setSourcesInput((data.sources || []).join('\n'));
          setMetaTitle(data.metaTitle || '');
          setMetaDescription(data.metaDescription || '');
          setFeaturedImage(data.featuredImage || '');
          setFeaturedImageAlt(data.featuredImageAlt || '');
        });
    }
  }, [mode, slug]);

  const author = authorsList.find(a => a.slug === authorSlug) || authorsList[0];

  const handleSave = async (asDraft = false) => {
    if (!title.trim()) { setError('Title is required'); return; }
    if (!content.trim()) { setError('Content is required'); return; }

    setSaving(true);
    setError('');

    const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
    const sources = sourcesInput.split('\n').map(s => s.trim()).filter(Boolean);

    const payload = {
      title: title.trim(),
      excerpt: excerpt.trim(),
      content: content,
      category,
      author: author.name,
      authorSlug: author.slug,
      tags,
      published: asDraft ? false : published,
      featured,
      factChecked,
      factCheckedBy,
      expertReviewed,
      sources,
      metaTitle: metaTitle || `${title.trim()} | 60daysCalculator`,
      metaDescription: metaDescription || excerpt.trim(),
      featuredImage,
      featuredImageAlt: featuredImageAlt || title.trim(),
    };

    const url = mode === 'edit' ? `/api/articles/${slug}` : '/api/articles';
    const method = mode === 'edit' ? 'PUT' : 'POST';

    try {
      const res = await authFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      setSaving(false);

      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        if (mode === 'new') {
          router.push(`/admin/edit/${data.slug}`);
        }
        if (data.renamed) {
          router.push(`/admin/edit/${data.slug}`);
        }
      } else {
        setError(data.error || `Failed to save (HTTP ${res.status})`);
      }
    } catch (e) {
      setSaving(false);
      setError(e instanceof Error ? e.message : 'Network error while saving');
    }
  };

  // Simple markdown to HTML for preview
  const renderPreview = (md: string) => {
    let html = md
      .replace(/^### (.*$)/gm, '<h3 class="text-xl font-bold text-gray-100 mt-6 mb-2">$1</h3>')
      .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold text-gray-100 mt-8 mb-3 pb-2 border-b border-gray-700">$1</h2>')
      .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-black text-white mt-6 mb-3">$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^\- (.*$)/gm, '<li class="ml-4 text-gray-300">$1</li>')
      .replace(/^\d+\. (.*$)/gm, '<li class="ml-4 text-gray-300 list-decimal">$1</li>')
      .replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-blue-500 bg-blue-500/5 pl-4 py-2 my-4 italic text-gray-400">$1</blockquote>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-400 underline">$1</a>')
      .replace(/`([^`]+)`/g, '<code class="bg-gray-800 px-1.5 py-0.5 rounded text-sm text-green-400">$1</code>')
      .replace(/^---$/gm, '<hr class="border-gray-700 my-6" />')
      .replace(/\n\n/g, '</p><p class="text-gray-300 leading-relaxed mb-4">')
      .replace(/\n/g, '<br/>');
    return `<p class="text-gray-300 leading-relaxed mb-4">${html}</p>`;
  };

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/admin')} className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <div>
            <h1 className="text-white font-bold text-sm">{mode === 'edit' ? 'Edit Article' : 'Write New Article'}</h1>
            <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-0.5">
              <span>{wordCount} words</span>
              <span>&bull;</span>
              <span>{readTime} min read</span>
              {mode === 'edit' && <span>&bull;</span>}
              {mode === 'edit' && <span>Editing: {slug}</span>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="text-green-400 text-xs font-semibold flex items-center gap-1 mr-2 animate-pulse">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Saved!
            </span>
          )}
          {error && (
            <span className="text-red-400 text-xs font-semibold mr-2">{error}</span>
          )}
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg text-xs font-semibold hover:bg-gray-700 transition-colors border border-gray-700 disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/25 disabled:opacity-50 flex items-center gap-1.5"
          >
            {saving && <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {mode === 'edit' ? 'Update & Publish' : 'Publish Article'}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 overflow-hidden flex">
        {/* Left: Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Title */}
          <div className="px-6 pt-6">
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Article title..."
              className="w-full text-3xl font-black text-white bg-transparent outline-none placeholder-gray-700 mb-2"
            />
            <input
              type="text"
              value={excerpt}
              onChange={e => setExcerpt(e.target.value)}
              placeholder="Brief description / excerpt..."
              className="w-full text-sm text-gray-400 bg-transparent outline-none placeholder-gray-700 mb-4"
            />
          </div>

          {/* Tabs */}
          <div className="px-6 flex items-center gap-1 border-b border-gray-800">
            {(['write', 'preview', 'seo'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-semibold capitalize border-b-2 transition-all ${
                  activeTab === tab
                    ? 'text-blue-400 border-blue-500'
                    : 'text-gray-500 border-transparent hover:text-gray-300'
                }`}
              >
                {tab === 'seo' ? 'SEO & E-E-A-T' : tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-auto">
            {activeTab === 'write' && (
              <div className="p-6">
                {/* Markdown Toolbar */}
                <div className="flex items-center gap-1 mb-3 pb-3 border-b border-gray-800 flex-wrap">
                  {[
                    { label: 'H2', insert: '\n## ' },
                    { label: 'H3', insert: '\n### ' },
                    { label: 'B', insert: '**bold**' },
                    { label: 'I', insert: '*italic*' },
                    { label: 'Link', insert: '[text](url)' },
                    { label: 'Quote', insert: '\n> ' },
                    { label: 'List', insert: '\n- ' },
                    { label: 'Code', insert: '`code`' },
                    { label: 'HR', insert: '\n---\n' },
                  ].map(btn => (
                    <button
                      key={btn.label}
                      onClick={() => setContent(c => c + btn.insert)}
                      className="px-2.5 py-1 bg-gray-800 text-gray-400 rounded text-xs font-mono hover:bg-gray-700 hover:text-white transition-colors"
                    >
                      {btn.label}
                    </button>
                  ))}
                  <div className="ml-auto text-[10px] text-gray-600">Markdown supported</div>
                </div>
                <textarea
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Write your article in Markdown...

## Introduction
Start writing your article here. You can use **bold**, *italic*, [links](url), and more.

## Key Points
- Point one
- Point two

## Conclusion
Wrap up your article..."
                  className="w-full min-h-[500px] bg-transparent text-gray-200 outline-none resize-none font-mono text-sm leading-relaxed placeholder-gray-700"
                  spellCheck
                />
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="p-6">
                <div className="max-w-3xl mx-auto bg-gray-900 rounded-xl border border-gray-800 p-8">
                  {/* Preview Header */}
                  <div className="mb-6">
                    <span className="text-xs bg-blue-500/20 text-blue-400 px-2.5 py-1 rounded-full font-semibold">{category}</span>
                    {factChecked && <span className="text-xs bg-green-500/20 text-green-400 px-2.5 py-1 rounded-full font-semibold ml-2">Fact Checked</span>}
                  </div>
                  <h1 className="text-3xl font-black text-white mb-3">{title || 'Untitled Article'}</h1>
                  <p className="text-gray-400 mb-4">{excerpt || 'No excerpt provided.'}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-6 pb-6 border-b border-gray-800">
                    <span className="font-semibold text-gray-300">{author.name}</span>
                    <span>&bull;</span>
                    <span>{new Date().toLocaleDateString()}</span>
                    <span>&bull;</span>
                    <span>{readTime} min read</span>
                    <span>&bull;</span>
                    <span>{wordCount} words</span>
                  </div>
                  {/* Preview Content */}
                  <div dangerouslySetInnerHTML={{ __html: renderPreview(content) }} />
                  {/* Preview Sources */}
                  {sourcesInput.trim() && (
                    <div className="mt-8 bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <h3 className="text-sm font-bold text-gray-300 mb-2">Sources</h3>
                      {sourcesInput.split('\n').filter(Boolean).map((s, i) => (
                        <p key={i} className="text-xs text-gray-500">[{i + 1}] {s}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="p-6 max-w-3xl space-y-6">
                {/* SEO Section */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    SEO Settings
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-400 block mb-1">Meta Title <span className="text-gray-600">({(metaTitle || title || '').length}/60)</span></label>
                      <input type="text" value={metaTitle} onChange={e => setMetaTitle(e.target.value)} placeholder={title ? `${title} | 60daysCalculator` : 'Meta title...'} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 block mb-1">Meta Description <span className="text-gray-600">({(metaDescription || excerpt || '').length}/160)</span></label>
                      <textarea value={metaDescription} onChange={e => setMetaDescription(e.target.value)} placeholder={excerpt || 'Meta description...'} rows={2} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 block mb-1">Featured Image URL</label>
                      <input type="text" value={featuredImage} onChange={e => setFeaturedImage(e.target.value)} placeholder="/images/articles/my-article.jpg" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 block mb-1">Image Alt Text</label>
                      <input type="text" value={featuredImageAlt} onChange={e => setFeaturedImageAlt(e.target.value)} placeholder={title || 'Image description...'} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                    </div>
                    {/* Google Preview */}
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-[10px] text-gray-600 mb-2 uppercase tracking-wider font-semibold">Google Search Preview</p>
                      <p className="text-blue-400 text-sm font-medium truncate">{metaTitle || `${title || 'Untitled'} | 60daysCalculator`}</p>
                      <p className="text-green-400 text-xs truncate">60dayscalculator.com/article/...</p>
                      <p className="text-gray-400 text-xs line-clamp-2 mt-0.5">{metaDescription || excerpt || 'No description provided.'}</p>
                    </div>
                  </div>
                </div>

                {/* E-E-A-T Section */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    E-E-A-T Trust Signals
                  </h3>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={factChecked} onChange={e => setFactChecked(e.target.checked)} className="w-4 h-4 rounded bg-gray-800 border-gray-600 text-green-500 focus:ring-green-500 focus:ring-offset-gray-900" />
                        <span className="text-sm text-gray-300">Fact Checked</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={expertReviewed} onChange={e => setExpertReviewed(e.target.checked)} className="w-4 h-4 rounded bg-gray-800 border-gray-600 text-purple-500 focus:ring-purple-500 focus:ring-offset-gray-900" />
                        <span className="text-sm text-gray-300">Expert Reviewed</span>
                      </label>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 block mb-1">Fact Checked By</label>
                      <input type="text" value={factCheckedBy} onChange={e => setFactCheckedBy(e.target.value)} placeholder="Editorial Team" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 block mb-1">Sources & References <span className="text-gray-600">(one per line)</span></label>
                      <textarea value={sourcesInput} onChange={e => setSourcesInput(e.target.value)} placeholder="https://source.com/article&#10;Journal of Science, Vol 24, 2026&#10;Official Report Q1 2026" rows={4} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none font-mono" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Settings */}
        <div className="w-72 bg-gray-900 border-l border-gray-800 overflow-auto flex-shrink-0 hidden lg:block">
          <div className="p-5 space-y-5">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Article Settings</h3>

            {/* Status */}
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-300">Published</span>
                <button
                  onClick={() => setPublished(!published)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${published ? 'bg-green-500' : 'bg-gray-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${published ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-300">Featured</span>
                <button
                  onClick={() => setFeatured(!featured)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${featured ? 'bg-purple-500' : 'bg-gray-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${featured ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </label>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-semibold text-gray-400 block mb-1.5">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Author */}
            <div>
              <label className="text-xs font-semibold text-gray-400 block mb-1.5">Author</label>
              <select
                value={authorSlug}
                onChange={e => setAuthorSlug(e.target.value)}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              >
                {authorsList.map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="text-xs font-semibold text-gray-400 block mb-1.5">Tags <span className="text-gray-600">(comma separated)</span></label>
              <input
                type="text"
                value={tagsInput}
                onChange={e => setTagsInput(e.target.value)}
                placeholder="AI, machine learning, tech"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
              />
              {tagsInput && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {tagsInput.split(',').map(t => t.trim()).filter(Boolean).map(tag => (
                    <span key={tag} className="text-[10px] bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full border border-gray-700">#{tag}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Quick Stats</h4>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between"><span className="text-gray-500">Words</span><span className="text-gray-300 font-mono">{wordCount}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Reading time</span><span className="text-gray-300 font-mono">{readTime} min</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Characters</span><span className="text-gray-300 font-mono">{content.length}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Category</span><span className="text-gray-300">{category}</span></div>
              </div>
            </div>

            {/* Markdown Help */}
            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Markdown Cheatsheet</h4>
              <div className="space-y-1 text-xs font-mono text-gray-500">
                <p><span className="text-gray-400">## </span>Heading 2</p>
                <p><span className="text-gray-400">### </span>Heading 3</p>
                <p><span className="text-gray-400">**</span>bold<span className="text-gray-400">**</span></p>
                <p><span className="text-gray-400">*</span>italic<span className="text-gray-400">*</span></p>
                <p><span className="text-gray-400">[</span>text<span className="text-gray-400">](</span>url<span className="text-gray-400">)</span></p>
                <p><span className="text-gray-400">- </span>bullet list</p>
                <p><span className="text-gray-400">1. </span>numbered list</p>
                <p><span className="text-gray-400">&gt; </span>blockquote</p>
                <p><span className="text-gray-400">`</span>code<span className="text-gray-400">`</span></p>
                <p><span className="text-gray-400">---</span> horizontal rule</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
