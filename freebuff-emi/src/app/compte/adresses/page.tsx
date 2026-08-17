'use client';

import { useState } from 'react';
import { MapPinIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  HomeIcon,
  BriefcaseIcon,
  CheckIcon } from '@heroicons/react/24/outline';
import { EMI_MAP_COORDS } from '@/lib/constants';

// Données simulées pour le MVP
const INITIAL_ADDRESSES = [
  {
    id: '1',
    label: 'Domicile',
    quartier: 'Adidogomé',
    description: 'Non loin du marché, portail vert',
    isDefault: true,
  },
  {
    id: '2',
    label: 'Bureau',
    quartier: 'Tokoin',
    description: 'En face de l\'hôpital, 2e étage',
    isDefault: false,
  },
];

const LABEL_ICONS: Record<string, any> = {
  Domicile: HomeIcon,
  Bureau: BriefcaseIcon,
};

export default function CompteAdressesPage() {
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ label: 'Domicile', quartier: '', description: '', isDefault: false });

  const openForm = (addr?: any) => {
    if (addr) {
      setForm({ label: addr.label, quartier: addr.quartier, description: addr.description || '', isDefault: addr.isDefault });
      setEditingId(addr.id);
    } else {
      setForm({ label: 'Domicile', quartier: '', description: '', isDefault: addresses.length === 0 });
      setEditingId(null);
    }
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.quartier.trim()) return;
    if (editingId) {
      setAddresses((prev) => prev.map((a) => a.id === editingId ? { ...a, ...form } : a));
    } else {
      setAddresses((prev) => [...prev, { id: String(Date.now()), ...form }]);
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const setDefault = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  return (
    <div>
      <div >
        <h2 >Mes adresses</h2>
        <button onClick={() => openForm()} >
          <PlusIcon  />
          Ajouter
        </button>
      </div>

      {addresses.length === 0 && !showForm ? (
        <div >
          <MapPinIcon   />
          <p >Aucune adresse enregistrée.</p>
          <button onClick={() => openForm()} >
            Ajouter une adresse
          </button>
        </div>
      ) : (
        <div >
          {addresses.map((addr) => {
            const Icon = LABEL_ICONS[addr.label] || MapPinIcon;
            return (
              <div key={addr.id} >
                <div >
                  <div >
                    <Icon />
                  </div>
                  <div >
                    <div >
                      <span >{addr.label}</span>
                      {addr.isDefault && (
                        <span >Par défaut</span>
                      )}
                    </div>
                    <p >{addr.quartier}</p>
                    {addr.description && (
                      <p >{addr.description}</p>
                    )}
                    <div >
                      {!addr.isDefault && (
                        <button
                          onClick={() => setDefault(addr.id)}
                          
                        >
                          <CheckIcon  />
                          Définir par défaut
                        </button>
                      )}
                      <button
                        onClick={() => openForm(addr)}
                        
                      >
                        <PencilIcon  />
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(addr.id)}
                        
                      >
                        <TrashIcon  />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Formulaire ajout/modification */}
      {showForm && (
        <div >
          <div >
            <h3 >
              {editingId ? 'Modifier l\'adresse' : 'Nouvelle adresse'}
            </h3>
            <div >
              <div>
                <label >Libellé</label>
                <div >
                  {['Domicile', 'Bureau', 'Autre'].map((lbl) => (
                    <button
                      key={lbl}
                      onClick={() => setForm({ ...form, label: lbl })}
                      className={`px-4 py-2 rounded-pill text-sm transition-colors duration-150 ${
                        form.label === lbl
                          ? 'bg-primary text-white'
                          : 'bg-[rgba(30,81,40,0.06)] text-text/60 hover:text-text'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label >Quartier *</label>
                <input
                  type="text"
                  placeholder="Ex: Adidogomé, Tokoin..."
                  
                  value={form.quartier}
                  onChange={(e) => setForm({ ...form, quartier: e.target.value })}
                />
              </div>
              <div>
                <label >Description du lieu</label>
                <input
                  type="text"
                  placeholder="Ex: non loin du marché, portail vert"
                  
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div >
                <input
                  type="checkbox"
                  id="isDefault"
                  checked={form.isDefault}
                  onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                  
                />
                <label htmlFor="isDefault" >Définir comme adresse par défaut</label>
              </div>
              <div >
                <button onClick={handleSave} disabled={!form.quartier.trim()} >
                  {editingId ? 'Enregistrer' : 'Ajouter'}
                </button>
                <button onClick={() => setShowForm(false)} className="flex-1 py-2.5 px-4 rounded-pill border border-[rgba(15,34,18,0.1)] text-sm text-text/60 hover:text-text transition-colors duration-150">
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
