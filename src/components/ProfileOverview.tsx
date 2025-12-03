import { useTranslation } from '../hooks/useTranslation';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, Shield } from 'lucide-react';

export function ProfileOverview() {
  const { t } = useTranslation();
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-4xl">
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-8 transition-colors duration-200">
        {/* Profile Header */}
        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-[var(--border-divider)]">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-full border-4 border-[var(--primary-default)]"
          />
          <div>
            <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
              {user.name}
            </h2>
            <p className="text-[var(--text-secondary)] transition-colors duration-200">
              {user.email}
            </p>
          </div>
        </div>

        {/* Profile Details */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200 flex items-center justify-center">
              <User size={20} className="text-[var(--primary-default)]" />
            </div>
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[14px]">
                Full Name
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200">
                {user.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200 flex items-center justify-center">
              <Mail size={20} className="text-[var(--primary-default)]" />
            </div>
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[14px]">
                Email Address
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200 flex items-center justify-center">
              <Calendar size={20} className="text-[var(--primary-default)]" />
            </div>
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[14px]">
                Member Since
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200">
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200 flex items-center justify-center">
              <Shield size={20} className="text-[var(--primary-default)]" />
            </div>
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[14px]">
                Account Status
              </p>
              <p className="text-[var(--status-success)] transition-colors duration-200">
                Active
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-8 border-t border-[var(--border-divider)] flex gap-4">
          <button className="px-6 py-3 rounded-lg bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)] transition-all duration-200 font-semibold">
            Edit Profile
          </button>
          <button className="px-6 py-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:border-[var(--primary-default)] transition-all duration-200">
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}
