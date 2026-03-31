import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SECTIONS } from '../config/sections';
import { weeks as weeksApi } from '../services/api';
import {
  Plus, Calendar, CheckCircle2, Clock, AlertCircle,
  FileText, TrendingUp, BarChart3, ChevronRight, Sparkles
} from 'lucide-react';

export default function Dashboard() {
  const { user, canManage } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [weeksList, setWeeksList] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateWeek, setShowCreateWeek] = useState(false);
  const [newWeek, setNewWeek] = useState({
    week_start: '', week_end: '', department: user?.department || '',
    college_name: '', college_address: '', accreditations: ''
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadWeeks();
  }, []);

  const loadWeeks = async () => {
    try {
      const data = await weeksApi.list();
      setWeeksList(data);
      const weekId = searchParams.get('weekId');
      if (weekId) {
        const found = data.find(w => w.id === parseInt(weekId));
        if (found) setSelectedWeek(found);
        else if (data.length > 0) setSelectedWeek(data[0]);
      } else if (data.length > 0) {
        setSelectedWeek(data[0]);
      }
    } catch (err) {
      console.error('Failed to load weeks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateWeek = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const created = await weeksApi.create(newWeek);
      setWeeksList(prev => [created, ...prev]);
      setSelectedWeek(created);
      setShowCreateWeek(false);
      setNewWeek({ week_start: '', week_end: '', department: user?.department || '', college_name: '', college_address: '', accreditations: '' });
    } catch (err) {
      alert(err.message);
    } finally {
      setCreating(false);
    }
  };

  const selectWeek = (week) => {
    setSelectedWeek(week);
    setSearchParams({ weekId: week.id });
  };

  const completedCount = selectedWeek
    ? Object.keys(selectedWeek.section_counts || {}).length
    : 0;
  const totalEntries = selectedWeek
    ? Object.values(selectedWeek.section_counts || {}).reduce((a, b) => a + b, 0)
    : 0;
  const completionPct = Math.round((completedCount / 17) * 100);

  const statusConfig = {
    draft: { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
    submitted: { icon: AlertCircle, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    approved: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles size={24} className="text-brand-400" />
            Dashboard
          </h1>
          <p className="text-surface-500 text-sm mt-1">
            Welcome back, <span className="text-surface-300">{user?.name}</span>
          </p>
        </div>
        {canManage && (
          <button
            onClick={() => setShowCreateWeek(true)}
            className="btn-primary flex items-center gap-2"
            id="btn-create-week"
          >
            <Plus size={18} />
            New Week
          </button>
        )}
      </div>

      {/* Create Week Modal */}
      {showCreateWeek && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass-card p-6 w-full max-w-lg animate-slide-up">
            <h2 className="text-lg font-semibold text-white mb-4">Create New Week</h2>
            <form onSubmit={handleCreateWeek} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Week Start</label>
                  <input type="date" value={newWeek.week_start} onChange={e => setNewWeek(p => ({ ...p, week_start: e.target.value }))} className="input-field" required />
                </div>
                <div>
                  <label className="label-text">Week End</label>
                  <input type="date" value={newWeek.week_end} onChange={e => setNewWeek(p => ({ ...p, week_end: e.target.value }))} className="input-field" required />
                </div>
              </div>
              <div>
                <label className="label-text">Department</label>
                <input type="text" value={newWeek.department} onChange={e => setNewWeek(p => ({ ...p, department: e.target.value }))} className="input-field" placeholder="Computer Science & Engineering" required />
              </div>
              <div>
                <label className="label-text">College Name</label>
                <input type="text" value={newWeek.college_name} onChange={e => setNewWeek(p => ({ ...p, college_name: e.target.value }))} className="input-field" placeholder="Vidya Jyothi Institute of Technology" />
              </div>
              <div>
                <label className="label-text">College Address</label>
                <input type="text" value={newWeek.college_address} onChange={e => setNewWeek(p => ({ ...p, college_address: e.target.value }))} className="input-field" placeholder="Hyderabad, Telangana" />
              </div>
              <div>
                <label className="label-text">Accreditations</label>
                <input type="text" value={newWeek.accreditations} onChange={e => setNewWeek(p => ({ ...p, accreditations: e.target.value }))} className="input-field" placeholder="NAAC A+ | NBA Accredited" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={creating} className="btn-primary flex-1">{creating ? 'Creating...' : 'Create Week'}</button>
                <button type="button" onClick={() => setShowCreateWeek(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Week selector + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Week Selector */}
        <div className="lg:col-span-1 glass-card p-4">
          <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Calendar size={14} />
            Weeks
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {weeksList.length === 0 ? (
              <p className="text-sm text-surface-600 text-center py-4">No weeks created yet</p>
            ) : (
              weeksList.map(week => {
                const sc = statusConfig[week.status] || statusConfig.draft;
                const StatusIcon = sc.icon;
                return (
                  <button
                    key={week.id}
                    onClick={() => selectWeek(week)}
                    className={`w-full text-left p-3 rounded-xl transition-all duration-200 border
                      ${selectedWeek?.id === week.id
                        ? 'bg-brand-500/10 border-brand-500/30 text-white'
                        : 'bg-surface-800/30 border-surface-700/20 text-surface-400 hover:bg-surface-800/50 hover:text-surface-200'
                      }`}
                    id={`week-${week.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{week.week_start} — {week.week_end}</span>
                      <StatusIcon size={14} className={sc.color} />
                    </div>
                    <p className="text-xs text-surface-500 mt-1 truncate">{week.department}</p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Stats Cards */}
        {selectedWeek ? (
          <>
            <div className="glass-card p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider">Completion</p>
                <div className="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center">
                  <TrendingUp size={16} className="text-brand-400" />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-3xl font-bold text-white">{completionPct}%</p>
                <p className="text-xs text-surface-500 mt-1">{completedCount} of 17 sections</p>
              </div>
              <div className="mt-3 h-2 bg-surface-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full transition-all duration-700"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            <div className="glass-card p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider">Total Entries</p>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                  <BarChart3 size={16} className="text-emerald-400" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mt-3">{totalEntries}</p>
              <p className="text-xs text-surface-500 mt-1">across all sections</p>
            </div>

            <div className="glass-card p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider">Status</p>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${statusConfig[selectedWeek.status]?.bg || ''}`}>
                  {(() => { const S = statusConfig[selectedWeek.status]?.icon || Clock; return <S size={16} className={statusConfig[selectedWeek.status]?.color} />; })()}
                </div>
              </div>
              <p className="text-2xl font-bold text-white capitalize mt-3">{selectedWeek.status}</p>
              {canManage && selectedWeek.status === 'draft' && (
                <button
                  onClick={async () => {
                    await weeksApi.update(selectedWeek.id, { status: 'submitted' });
                    loadWeeks();
                  }}
                  className="mt-2 text-xs font-medium text-brand-400 hover:text-brand-300 transition-colors"
                >
                  Submit for review →
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="lg:col-span-3 glass-card p-8 flex items-center justify-center">
            <div className="text-center">
              <Calendar size={48} className="text-surface-700 mx-auto mb-3" />
              <p className="text-surface-500">Select or create a week to get started</p>
            </div>
          </div>
        )}
      </div>

      {/* Sections Grid */}
      {selectedWeek && (
        <div>
          <h2 className="text-lg font-semibold text-surface-200 mb-4">Report Sections</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SECTIONS.map(section => {
              const entryCount = selectedWeek.section_counts?.[section.id] || 0;
              const hasEntries = entryCount > 0;
              return (
                <button
                  key={section.id}
                  onClick={() => navigate(`/section/${section.id}?weekId=${selectedWeek.id}`)}
                  className="glass-card-hover p-4 text-left group"
                  id={`section-card-${section.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                      <span className="text-white font-bold text-sm">{section.id}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {hasEntries ? (
                        <span className="section-badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 size={10} />
                          {entryCount}
                        </span>
                      ) : (
                        <span className="section-badge bg-surface-700/50 text-surface-500 border border-surface-600/30">
                          Empty
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-surface-200 mt-3 group-hover:text-white transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-xs text-surface-600 mt-1">
                    {section.fields.length} fields per entry
                  </p>
                  <div className="flex items-center justify-end mt-2">
                    <ChevronRight size={14} className="text-surface-600 group-hover:text-brand-400 transition-colors" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
