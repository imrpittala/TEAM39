import { NavLink, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { SECTIONS } from '../config/sections';
import {
  LayoutDashboard, FileText, UserPlus, Award, GraduationCap,
  Building2, Calendar, Users, PartyPopper, MapPin, Code,
  BookOpen, Plane, ScrollText, Heart, Briefcase, Handshake,
  Wrench, FileDown, LogOut, Shield, ChevronRight, X, UserCog,
  Sun, Moon
} from 'lucide-react';

const ICON_MAP = {
  FileText, UserPlus, Award, GraduationCap, Building2, Calendar,
  Users, PartyPopper, MapPin, Code, BookOpen, Plane, ScrollText,
  Heart, Briefcase, Handshake, Wrench
};

export default function Sidebar({ onClose }) {
  const { user, logout, canManage, isAdmin } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [searchParams] = useSearchParams();

  const roleBadge = {
    admin: { text: 'Admin', className: 'bg-red-500/15 text-red-400 border-red-500/20' },
    coordinator: { text: 'Coordinator', className: 'bg-amber-500/15 text-amber-400 border-amber-500/20' },
    faculty: { text: 'Faculty', className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' },
  };

  const badge = roleBadge[user?.role] || roleBadge.faculty;

  return (
    <div className="h-full flex flex-col bg-surface-900/95 backdrop-blur-2xl border-r border-surface-800/50">
      {/* Header */}
      <div className="p-5 border-b border-surface-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Synergia</h1>
              <p className="text-xs text-surface-500">Weekly Reports</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg text-surface-400 hover:text-white hover:bg-surface-800 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* User info */}
        <div className="mt-4 p-3 rounded-xl bg-surface-800/40 border border-surface-700/30">
          <p className="text-sm font-semibold text-surface-200 truncate">{user?.name}</p>
          <p className="text-xs text-surface-500 truncate mt-0.5">{user?.department}</p>
          <span className={`section-badge mt-2 border ${badge.className}`}>
            <Shield size={10} />
            {badge.text}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {/* Dashboard */}
        <NavLink
          to="/"
          end
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
            ${isActive ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800/50'}`
          }
          id="nav-dashboard"
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        {/* Report Preview */}
        <NavLink
          to="/report"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
            ${isActive ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800/50'}`
          }
          id="nav-report"
        >
          <FileDown size={18} />
          <span>Report Preview</span>
        </NavLink>

        {/* Admin: Manage Users */}
        {isAdmin && (
          <NavLink
            to="/users"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
              ${isActive ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20' : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800/50'}`
            }
            id="nav-users"
          >
            <UserCog size={18} />
            <span>Manage Users</span>
          </NavLink>
        )}

        {/* Section divider */}
        <div className="pt-3 pb-2">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-surface-600">
            Report Sections
          </p>
        </div>

        {/* Section links */}
        {SECTIONS.map((section) => {
          const Icon = ICON_MAP[section.icon] || FileText;
          return (
            <NavLink
              key={section.id}
              to={`/section/${section.id}`}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all duration-200 group
                ${isActive ? 'bg-surface-800/70 text-white border border-surface-700/50' : 'text-surface-500 hover:text-surface-300 hover:bg-surface-800/30'}`
              }
              id={`nav-section-${section.id}`}
            >
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${section.color} flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0`}>
                <Icon size={14} className="text-white" />
              </div>
              <span className="truncate flex-1 text-xs font-medium">{section.title}</span>
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-50 transition-opacity flex-shrink-0" />
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-surface-800/50 space-y-1">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-surface-400 hover:text-surface-200 hover:bg-surface-800/50 transition-all duration-200 group"
          id="btn-theme-toggle"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <div className="relative w-[18px] h-[18px]">
            <Sun
              size={18}
              className={`absolute inset-0 transition-all duration-300 ${isDark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100 text-amber-400'}`}
            />
            <Moon
              size={18}
              className={`absolute inset-0 transition-all duration-300 ${isDark ? 'opacity-100 rotate-0 scale-100 text-blue-400' : 'opacity-0 -rotate-90 scale-0'}`}
            />
          </div>
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        {/* Sign Out */}
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-surface-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
          id="btn-logout"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
