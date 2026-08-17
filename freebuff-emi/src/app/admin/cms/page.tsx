'use client';

import { useState, useEffect, useCallback } from 'react';
import { DocumentTextIcon,
  DocumentArrowDownIcon,
  ArrowUturnLeftIcon,
  PlusIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  Squares2X2Icon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon } from '@heroicons/react/24/outline';


interface SectionVersion {
  id: string;
  version: number;
  content: Record<string, unknown>;
  createdAt: string;
}

interface Section {
  id: string;
  type: string;
  content: Record<string, unknown>;
  version: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  versions: SectionVersion[];
  _count?: { versions: number };
}

interface Page {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  sections: Section[];
}

const SECTION_TYPES = [
  { value: 'hero', label: 'Hero', desc: 'Bannière principale avec titre, sous-titre, CTA' },
  { value: 'categories', label: 'Catégories', desc: 'Grille de catégories de produits' },
  { value: 'why-us', label: 'Pourquoi nous', desc: 'Avantages et valeurs' },
  { value: 'testimonials', label: 'Témoignages', desc: 'Avis clients' },
  { value: 'impact', label: 'Impact social', desc: 'Statistiques et impact' },
  { value: 'content', label: 'Contenu libre', desc: 'Texte, image, bouton' },
  { value: 'cta', label: 'Appel à action', desc: 'Bannière avec bouton CTA' },
  { value: 'images', label: 'Galerie images', desc: 'Grille d\'images' },
];

// Aide par type de section
const SECTION_HELP: Record<string, string> = {
  hero: 'Titre principal, sous-titre optionnel, texte du bouton CTA, lien du bouton. Utilisez "|" pour séparer les champs.',
  'why-us': 'Un avantage par ligne. Format : Icône | Titre | Description. Chaque ligne = un avantage.',
  testimonials: 'Un témoignage par ligne. Format : Nom | Rôle | Avis | Note/5. Chaque ligne = un témoignage.',
  impact: 'Une statistique par ligne. Format : Nombre | Unité | Label. Ex: 1500 | producteurs | partenaires',
  content: 'Texte libre en Markdown simple. Les retours à la ligne sont conservés.',
  cta: 'Texte d\'accroche | Texte du bouton | Lien du bouton. Sur une seule ligne.',
  categories: 'Nom de catégorie par ligne.',
  images: 'Une URL d\'image par ligne.',
};

// Thèmes multi-boutiques
const THEMES = [
  { value: 'alimentation', label: 'Alimentation', icon: '🥗' },
  { value: 'vetements', label: 'Vêtements', icon: '👕' },
  { value: 'boissons', label: 'Boissons', icon: '🍹' },
  { value: 'cosmetiques', label: 'Cosmétiques', icon: '🧴' },
  { value: 'exotique', label: 'Produits exotiques', icon: '🌴' },
];

export default function AdminCMS() {
  // Pages
  const [pages, setPages] = useState<Page[]>([]);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [selectedPage, setSelectedPage] = useState<Page | null>(null);
  const [loadingPages, setLoadingPages] = useState(true);

  // Sections
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);
  const [contentText, setContentText] = useState('');
  const [sectionType, setSectionType] = useState('hero');
  const [sectionTitle, setSectionTitle] = useState('');

  // UI state
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [showNewPageForm, setShowNewPageForm] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');
  const [showNewSectionForm, setShowNewSectionForm] = useState(false);
  const [showVersions, setShowVersions] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [theme, setTheme] = useState('alimentation');

  // Charger toutes les pages
  const loadPages = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/cms/pages');
      const data = await res.json();
      if (data?.pages) {
        setPages(data.pages);
        if (!selectedPageId && data.pages.length > 0) {
          setSelectedPageId(data.pages[0].id);
        }
      }
    } catch {
      setMessage({ type: 'error', text: 'Impossible de charger les pages.' });
    } finally {
      setLoadingPages(false);
    }
  }, [selectedPageId]);

  // Charger une page avec ses sections et versions
  const loadPage = useCallback(async (id: string) => {
    try {
      const res = await fetch(`/api/admin/cms/pages/${id}`);
      const data = await res.json();
      if (data?.page) {
        setSelectedPage(data.page);
        // Sélectionner la première section si aucune sélectionnée
        if (data.page.sections.length > 0) {
          const firstId = data.page.sections[0].id;
          if (!selectedSectionId || !data.page.sections.find((s: Section) => s.id === selectedSectionId)) {
            selectSection(firstId, data.page.sections);
          } else {
            // Re-sélectionner la section actuelle avec les données mises à jour
            const current = data.page.sections.find((s: Section) => s.id === selectedSectionId);
            if (current) {
              setSelectedSection(current);
              setContentText(formatContentForEdit(current.content, current.type));
              setSectionType(current.type);
            }
          }
        }
      }
    } catch {
      setMessage({ type: 'error', text: 'Impossible de charger les sections.' });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Au montage, charger les pages
  useEffect(() => { loadPages(); }, [loadPages]);

  // Quand la page sélectionnée change, charger ses détails
  useEffect(() => {
    if (selectedPageId) loadPage(selectedPageId);
  }, [selectedPageId, loadPage]);

  const selectSection = (id: string, sectionsList?: Section[]) => {
    const list = sectionsList || selectedPage?.sections || [];
    const section = list.find((s) => s.id === id);
    if (section) {
      setSelectedSectionId(id);
      setSelectedSection(section);
      setContentText(formatContentForEdit(section.content, section.type));
      setSectionType(section.type);
      setShowVersions(false);
    }
  };

  // Formater le contenu JSON en texte éditable
  const formatContentForEdit = (content: Record<string, unknown>, type: string): string => {
    if (type === 'hero') {
      const parts = [];
      if (content.title) parts.push(String(content.title));
      if (content.subtitle) parts.push(String(content.subtitle));
      if (content.cta) parts.push(String(content.cta));
      if (content.ctaLink) parts.push(String(content.ctaLink));
      return parts.join(' | ');
    }
    if (type === 'why-us' || type === 'testimonials' || type === 'impact' || type === 'categories') {
      const items = content.items as Array<Record<string, string>> || [];
      return items.map((item) => {
        if (type === 'why-us') return `${item.icon || ''} | ${item.title || ''} | ${item.desc || ''}`;
        if (type === 'testimonials') return `${item.name || ''} | ${item.role || ''} | ${item.text || ''} | ${item.rating || ''}`;
        if (type === 'impact') return `${item.number || ''} | ${item.unit || ''} | ${item.label || ''}`;
        return item.name || '';
      }).join('\n');
    }
    if (type === 'cta') {
      return `${content.text || ''} | ${content.buttonText || ''} | ${content.buttonLink || ''}`;
    }
    if (type === 'images') {
      const images = content.images as string[] || [];
      return images.join('\n');
    }
    return String(content.text || content.content || '');
  };

  // Parser le texte édité en JSON structuré
  const parseContentToJson = (text: string, type: string): Record<string, unknown> => {
    if (type === 'hero') {
      const parts = text.split('|').map((p) => p.trim());
      const result: Record<string, string> = {};
      if (parts[0]) result.title = parts[0];
      if (parts[1]) result.subtitle = parts[1];
      if (parts[2]) result.cta = parts[2];
      if (parts[3]) result.ctaLink = parts[3];
      return result;
    }
    if (['why-us', 'testimonials', 'impact', 'categories'].includes(type)) {
      const lines = text.split('\n').filter((l) => l.trim());
      const items = lines.map((line) => {
        const parts = line.split('|').map((p) => p.trim());
        if (type === 'why-us') return { icon: parts[0] || '', title: parts[1] || '', desc: parts[2] || '' };
        if (type === 'testimonials') return { name: parts[0] || '', role: parts[1] || '', text: parts[2] || '', rating: parts[3] || '5' };
        if (type === 'impact') return { number: parts[0] || '', unit: parts[1] || '', label: parts[2] || '' };
        return { name: parts[0] || '' };
      });
      return { items };
    }
    if (type === 'cta') {
      const parts = text.split('|').map((p) => p.trim());
      return { text: parts[0] || '', buttonText: parts[1] || '', buttonLink: parts[2] || '' };
    }
    if (type === 'images') {
      const images = text.split('\n').filter((l) => l.trim());
      return { images };
    }
    return { text, content: text };
  };

  // Publier la section
  const handlePublish = async () => {
    if (!selectedSection || !selectedPageId) return;

    setSaving(true);
    setMessage(null);

    try {
      const content = parseContentToJson(contentText, sectionType);

      const res = await fetch(`/api/admin/cms/sections/${selectedSection.id}/publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: 'success', text: data.message || 'Section publiée !' });
        // Recharger la page pour mettre à jour les versions
        loadPage(selectedPageId);
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur de publication.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur réseau.' });
    } finally {
      setSaving(false);
    }
  };

  // Rollback
  const handleRollback = async (versionId?: string, versionNum?: number) => {
    if (!selectedSection) return;
    setMessage(null);

    try {
      const params = new URLSearchParams({ action: 'rollback' });
      if (versionNum) params.set('version', String(versionNum));

      const res = await fetch(`/api/admin/cms/sections/${selectedSection.id}?${params.toString()}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: 'success', text: data.message || 'Rollback effectué.' });
        if (selectedPageId) loadPage(selectedPageId);
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur de rollback.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur réseau.' });
    }
  };

  // Nouvelle section
  const handleCreateSection = async () => {
    if (!selectedPageId) {
      setMessage({ type: 'error', text: 'Sélectionnez d\'abord une page.' });
      return;
    }

    setMessage(null);

    const defaultContent: Record<string, unknown> =
      sectionType === 'hero'
        ? { title: 'Nouvelle section', subtitle: '', cta: 'En savoir plus', ctaLink: '#' }
        : { items: [{ name: 'Élément 1' }] };

    try {
      const res = await fetch('/api/admin/cms/sections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageId: selectedPageId,
          type: sectionType,
          content: defaultContent,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setShowNewSectionForm(false);
        setSectionTitle('');
        if (selectedPageId) loadPage(selectedPageId);
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur réseau.' });
    }
  };

  // Nouvelle page
  const handleCreatePage = async () => {
    if (!newPageTitle.trim() || !newPageSlug.trim()) {
      setMessage({ type: 'error', text: 'Titre et slug requis.' });
      return;
    }

    try {
      const res = await fetch('/api/admin/cms/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newPageTitle, slug: newPageSlug }),
      });

      const data = await res.json();
      if (res.ok) {
        setShowNewPageForm(false);
        setNewPageTitle('');
        setNewPageSlug('');
        loadPages();
        if (data.page) setSelectedPageId(data.page.id);
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur création page.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur réseau.' });
    }
  };

  // Supprimer une page
  const handleDeletePage = async (pageId: string) => {
    if (!confirm('Supprimer cette page et toutes ses sections ? Cette action est irréversible.')) return;

    try {
      const res = await fetch(`/api/admin/cms/pages/${pageId}`, { method: 'DELETE' });
      if (res.ok) {
        setPages(pages.filter((p) => p.id !== pageId));
        if (selectedPageId === pageId) {
          setSelectedPageId(null);
          setSelectedPage(null);
          setSelectedSectionId(null);
          setSelectedSection(null);
        }
        setMessage({ type: 'success', text: 'Page supprimée.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Erreur suppression.' });
    }
  };

  // Obtenir l'aide pour le type de section actuel
  const currentHelp = SECTION_HELP[sectionType] || 'Saisissez le contenu de la section.';

  if (loadingPages) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  return (
    <div>
      {/* En-tête */}
      <div >
        <div>
          <h1 >Éditeur CMS</h1>
          <p >
            Gérez les pages et sections du site public — versionné avec rollback
          </p>
        </div>
        <div >
          {/* Sélecteur de thème */}
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            
          >
            {THEMES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowNewPageForm(true)}
            
          >
            <PlusIcon  />
            Nouvelle page
          </button>
        </div>
      </div>

      {message && (
        <div className={`px-4 py-3 rounded-card text-sm mb-6 flex items-center gap-2 ${
          message.type === 'success' ? 'bg-[rgba(30,81,40,0.08)] text-primary' :
          message.type === 'error' ? 'bg-[rgba(179,56,44,0.08)] text-danger' :
          'bg-[rgba(244,180,26,0.1)] text-accent'
        }`}>
          {message.type === 'success' ? <CheckCircleIcon  /> :
           message.type === 'error' ? <ExclamationCircleIcon  /> : <InformationCircleIcon  />}
          {message.text}
        </div>
      )}

      {/* Nouvelle page - modal */}
      {showNewPageForm && (
        <div >
          <div >
            <h3 >Nouvelle page</h3>
            <div >
              <input
                type="text"
                placeholder="Titre de la page"
                
                value={newPageTitle}
                onChange={(e) => setNewPageTitle(e.target.value)}
                autoFocus
              />
              <div >
                <span >/</span>
                <input
                  type="text"
                  placeholder="slug-de-la-page"
                  
                  value={newPageSlug}
                  onChange={(e) => setNewPageSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                />
              </div>
            </div>
            <div >
              <button
                onClick={() => setShowNewPageForm(false)}
                
              >
                Annuler
              </button>
              <button onClick={handleCreatePage} >
                Créer
              </button>
            </div>
          </div>
        </div>
      )}

      {pages.length === 0 ? (
        <div >
          <DocumentTextIcon   />
          <p >Aucune page CMS pour le moment.</p>
          <p >Créez votre première page pour commencer.</p>
          <button onClick={() => setShowNewPageForm(true)} >
            <PlusIcon  />
            Créer une page
          </button>
        </div>
      ) : (
        <div >
          {/* Sidebar gauche — Pages + Sections */}
          <div >
            {/* Liste des pages */}
            <div >
              <h3 >
                Pages ({pages.length})
              </h3>
              <div >
                {pages.map((page) => (
                  <div key={page.id} >
                    <button
                      onClick={() => { setSelectedPageId(page.id); setMessage(null); }}
                      className={`flex-1 text-left px-3 py-2 rounded-card text-sm transition-colors duration-150 truncate ${
                        selectedPageId === page.id
                          ? 'bg-primary-soft text-primary font-medium'
                          : 'text-text/70 hover:text-text hover:bg-primary-soft'
                      }`}
                    >
                      <span >{page.title}</span>
                      <span >
                        /{page.slug} · {page.sections.length} section(s)
                        {page.published ? ' · Publiée' : ' · Brouillon'}
                      </span>
                    </button>
                    <button
                      onClick={() => handleDeletePage(page.id)}
                      
                      aria-label="Supprimer"
                    >
                      <TrashIcon  />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Sections de la page sélectionnée */}
            {selectedPage && (
              <div >
                <div >
                  <h3 >
                    Sections
                  </h3>
                  <button
                    onClick={() => { setShowNewSectionForm(true); setMessage(null); }}
                    
                  >
                    <PlusIcon  />
                    Ajouter
                  </button>
                </div>
                <div >
                  {selectedPage.sections.length === 0 ? (
                    <p >Aucune section.</p>
                  ) : (
                    selectedPage.sections.map((section) => {
                      const typeLabel = SECTION_TYPES.find((t) => t.value === section.type)?.label || section.type;
                      return (
                        <button
                          key={section.id}
                          onClick={() => selectSection(section.id)}
                          className={`w-full text-left px-3 py-2 rounded-card text-sm transition-colors duration-150 ${
                            selectedSectionId === section.id
                              ? 'bg-primary-soft text-primary font-medium'
                              : 'text-text/70 hover:text-text hover:bg-primary-soft'
                          }`}
                        >
                          <div >
                            <span >{typeLabel}</span>
                            {section.published ? (
                              <EyeIcon   />
                            ) : (
                              <EyeSlashIcon   />
                            )}
                          </div>
                          <span >
                            v{section.version} · {section._count?.versions || 0} anc.
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Panneau principal — Éditeur */}
          <div >
            {!selectedSection ? (
              <div >
                <Squares2X2Icon   />
                <p >Sélectionnez une section pour l&apos;éditer.</p>
              </div>
            ) : (
              <div >
                {/* En-tête section */}
                <div >
                  <div >
                    <div>
                      <h2 >
                        {SECTION_TYPES.find((t) => t.value === sectionType)?.label || sectionType}
                      </h2>
                      <p >
                        Version {selectedSection.version} · {selectedSection.published ? 'Publiée' : 'Brouillon'}
                      </p>
                    </div>
                    <div >
                      <button
                        onClick={() => setPreviewMode(!previewMode)}
                        className={`p-2 rounded-pill transition-colors duration-150 ${
                          previewMode ? 'bg-primary-soft text-primary' : 'text-text/40 hover:text-text hover:bg-primary-soft'
                        }`}
                        title="Aperçu"
                      >
                        {previewMode ? <EyeSlashIcon  /> : <EyeIcon  />}
                      </button>
                      <select
                        value={sectionType}
                        onChange={(e) => setSectionType(e.target.value)}
                        
                      >
                        {SECTION_TYPES.map((t) => (
                          <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div >
                  {/* Aide */}
                  <div >
                    <InformationCircleIcon   />
                    <span>{currentHelp}</span>
                  </div>

                  {/* Éditeur de contenu */}
                  {previewMode ? (
                    <div >
                      {contentText || 'Aucun contenu'}
                    </div>
                  ) : (
                    <textarea
                      rows={10}
                      
                      value={contentText}
                      onChange={(e) => setContentText(e.target.value)}
                      placeholder="Saisissez le contenu de la section..."
                    />
                  )}

                  {/* Actions */}
                  <div >
                    <button
                      onClick={() => setShowVersions(!showVersions)}
                      className={`flex items-center gap-1 text-xs transition-colors duration-150 ${
                        showVersions ? 'text-primary' : 'text-text/40 hover:text-text'
                      }`}
                    >
                      <Squares2X2Icon  />
                      Historique des versions ({selectedSection.versions.length})
                      {showVersions ? <ChevronUpIcon  /> : <ChevronDownIcon  />}
                    </button>
                    <button
                      onClick={handlePublish}
                      disabled={saving}
                      
                    >
                      {saving ? (
                        <span >
                          <span  />
                          Publication...
                        </span>
                      ) : (
                        <span >
                          <DocumentArrowDownIcon  />
                          Publier
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Historique des versions */}
                {showVersions && (
                  <div >
                    <div >
                      <h4 >
                        Versions précédentes ({selectedSection.versions.length})
                      </h4>
                      {selectedSection.versions.length === 0 ? (
                        <p >
                          Aucune version précédente. Les versions sont créées automatiquement à chaque publication.
                        </p>
                      ) : (
                        <div >
                          {selectedSection.versions.map((v) => (
                            <div
                              key={v.id}
                              
                            >
                              <div>
                                <p >
                                  Version {v.version}
                                </p>
                                <p >
                                  {new Date(v.createdAt).toLocaleDateString('fr-FR', {
                                    year: 'numeric', month: 'short', day: 'numeric',
                                    hour: '2-digit', minute: '2-digit',
                                  })}
                                </p>
                              </div>
                              <button
                                onClick={() => handleRollback(v.id, v.version)}
                                
                              >
                                <ArrowUturnLeftIcon  />
                                Restaurer
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Panneau droit — Infos + Conseil */}
          <div >
            {/* Infos page */}
            {selectedPage && (
              <div >
                <h3 >
                  {selectedPage.title}
                </h3>
                <div >
                  <div >
                    <span >Slug</span>
                    <span >/{selectedPage.slug}</span>
                  </div>
                  <div >
                    <span >Statut</span>
                    <span className={selectedPage.published ? 'text-primary font-medium' : 'text-text/40'}>
                      {selectedPage.published ? 'Publiée' : 'Brouillon'}
                    </span>
                  </div>
                  <div >
                    <span >Sections</span>
                    <span >{selectedPage.sections.length}</span>
                  </div>
                  <div >
                    <span >Créée le</span>
                    <span >
                      {new Date(selectedPage.createdAt).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Conseil d'édition */}
            <div >
              <h3 >Conseils d&apos;édition</h3>
              <ul >
                <li >
                  <span >•</span>
                  Utilisez le séparateur <code >|</code> entre les champs
                </li>
                <li >
                  <span >•</span>
                  Une ligne = un élément (avantage, témoignage, etc.)
                </li>
                <li >
                  <span >•</span>
                  Publiez pour créer une version sauvegardée
                </li>
                <li >
                  <span >•</span>
                  Le rollback restaure la version précédente
                </li>
                <li >
                  <span >•</span>
                  Les thèmes multi-boutiques changent le rendu
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Modal nouvelle section */}
      {showNewSectionForm && (
        <div >
          <div >
            <h3 >Nouvelle section</h3>
            <div >
              <div>
                <label >Type de section</label>
                <select
                  value={sectionType}
                  onChange={(e) => setSectionType(e.target.value)}
                  
                >
                  {SECTION_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label} — {t.desc}</option>
                  ))}
                </select>
              </div>
              <div>
                <label >
                  Titre interne (optionnel)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Hero accueil"
                  
                  value={sectionTitle}
                  onChange={(e) => setSectionTitle(e.target.value)}
                />
              </div>
            </div>
            <div >
              <button
                onClick={() => setShowNewSectionForm(false)}
                
              >
                Annuler
              </button>
              <button onClick={handleCreateSection} >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
