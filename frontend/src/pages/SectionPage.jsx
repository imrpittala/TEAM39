import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSectionById } from '../config/sections';
import { entries as entriesApi, weeks as weeksApi } from '../services/api';
import { Plus, Trash2, Save, Edit3, X, ChevronLeft, AlertCircle, CheckCircle2, User } from 'lucide-react';
import { useToast } from '../components/Toast';

export default function SectionPage() {
  const { sectionId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const toast = useToast();
  const section = getSectionById(sectionId);
  const weekId = searchParams.get('weekId');

  const [entriesList, setEntriesList] = useState([]);
  const [weeksList, setWeeksList] = useState([]);
  const [activeWeekId, setActiveWeekId] = useState(weekId);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadWeeks();
  }, []);

  useEffect(() => {
    if (activeWeekId) loadEntries();
  }, [activeWeekId, sectionId]);

  const loadWeeks = async () => {
    try {
      const data = await weeksApi.list();
      setWeeksList(data);
      if (!activeWeekId && data.length > 0) {
        setActiveWeekId(String(data[0].id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadEntries = async () => {
    setLoading(true);
    try {
      const data = await entriesApi.list(activeWeekId, sectionId);
      setEntriesList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    const empty = {};
    section.fields.forEach(f => { empty[f.key] = ''; });
    setFormData(empty);
    setEditingId(null);
    setShowForm(true);
  };

  const startEdit = (entry) => {
    setFormData({ ...entry.data });
    setEditingId(entry.id);
    setShowForm(true);
  };

  const handleSave = async () => {
    // Validate required fields
    const missing = section.fields.filter(f => f.required && !formData[f.key]?.toString().trim());
    if (missing.length > 0) {
      toast.warning(`Please fill: ${missing.map(f => f.label).join(', ')}`);
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await entriesApi.update(editingId, { data: formData });
      } else {
        await entriesApi.create({
          section_id: parseInt(sectionId),
          week_id: parseInt(activeWeekId),
          data: formData,
        });
      }
      setShowForm(false);
      setEditingId(null);
      loadEntries();
      toast.success(editingId ? 'Entry updated successfully' : 'Entry added successfully');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this entry?')) return;
    try {
      await entriesApi.delete(id);
      loadEntries();
      toast.success('Entry deleted');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const updateField = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  if (!section) {
    return (
      <div className="text-center py-16">
        <AlertCircle size={48} className="text-red-400 mx-auto mb-4" />
        <p className="text-surface-400">Section not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(`/?weekId=${activeWeekId}`)} className="p-2 rounded-xl bg-surface-800/50 text-surface-400 hover:text-white hover:bg-surface-700/50 transition-colors">
            <ChevronLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${section.color} flex items-center justify-center`}>
                <span className="text-white font-bold text-sm">{section.id}</span>
              </div>
              <h1 className="text-xl font-bold text-white">{section.title}</h1>
            </div>
            <p className="text-surface-500 text-sm mt-1">{entriesList.length} entries</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Week selector */}
          <select
            value={activeWeekId || ''}
            onChange={e => setActiveWeekId(e.target.value)}
            className="select-field max-w-xs text-sm"
            id="week-selector"
          >
            {weeksList.map(w => (
              <option key={w.id} value={w.id}>{w.week_start} — {w.week_end}</option>
            ))}
          </select>

          <button onClick={resetForm} className="btn-primary flex items-center gap-2" id="btn-add-entry">
            <Plus size={18} />
            Add Entry
          </button>
        </div>
      </div>

      {/* Entry Form / Modal */}
      {showForm && (
        <div className="glass-card p-6 animate-slide-up border-brand-500/20">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-white">
              {editingId ? 'Edit Entry' : 'New Entry'}
            </h2>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="p-1.5 rounded-lg text-surface-400 hover:text-white hover:bg-surface-800 transition-colors">
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.fields.map(field => (
              <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                <label className="label-text">
                  {field.label}
                  {field.required && <span className="text-red-400 ml-1">*</span>}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    value={formData[field.key] || ''}
                    onChange={e => updateField(field.key, e.target.value)}
                    className="input-field min-h-[80px] resize-y"
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    rows={3}
                  />
                ) : field.type === 'select' ? (
                  <select
                    value={formData[field.key] || ''}
                    onChange={e => updateField(field.key, e.target.value)}
                    className="select-field"
                  >
                    <option value="">Select {field.label}</option>
                    {field.options?.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    value={formData[field.key] || ''}
                    onChange={e => updateField(field.key, e.target.value)}
                    className="input-field"
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-5 pt-4 border-t border-surface-700/30">
            <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2" id="btn-save-entry">
              <Save size={16} />
              {saving ? 'Saving...' : editingId ? 'Update Entry' : 'Save Entry'}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Entries Table */}
      {loading ? (
        <div className="flex items-center justify-center h-32">
          <div className="w-8 h-8 border-3 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
        </div>
      ) : entriesList.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-surface-800/50 flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={24} className="text-surface-600" />
          </div>
          <p className="text-surface-400 font-medium">No entries yet</p>
          <p className="text-surface-600 text-sm mt-1">Click "Add Entry" to create the first entry for this section</p>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-700/50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">S.No</th>
                  {section.fields.map(f => (
                    <th key={f.key} className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">{f.label}</th>
                  ))}
                  <th className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">Added By</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-surface-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-800/50">
                {entriesList.map((entry, idx) => (
                  <tr key={entry.id} className="hover:bg-surface-800/30 transition-colors group">
                    <td className="px-4 py-3 text-sm text-surface-400 font-medium">{idx + 1}</td>
                    {section.fields.map(f => (
                      <td key={f.key} className="px-4 py-3 text-sm text-surface-300 max-w-[200px] truncate">
                        {entry.data[f.key] || '—'}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <User size={12} className="text-surface-600" />
                        <span className="text-xs text-surface-500">{entry.creator_name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => startEdit(entry)} className="p-1.5 rounded-lg text-surface-400 hover:text-brand-400 hover:bg-brand-500/10 transition-colors" title="Edit">
                          <Edit3 size={14} />
                        </button>
                        <button onClick={() => handleDelete(entry.id)} className="p-1.5 rounded-lg text-surface-400 hover:text-red-400 hover:bg-red-500/10 transition-colors" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
