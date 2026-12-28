import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Briefcase, FolderKanban, Mail, UserPlus } from 'lucide-react';
import { formatDate } from '../../lib/utils.ts';
import type { DashboardStats } from '../../types/index.ts';

export function AdminOverview({ stats }: { stats: DashboardStats }) {
  const kpis = [
    {
      label: 'Total Projects',
      value: stats.totalProjects,
      sub: `${stats.completedProjects} completed · ${stats.ongoingProjects} ongoing`,
      Icon: FolderKanban,
    },
    {
      label: 'Active Services',
      value: stats.totalServices,
      sub: 'Live on public site',
      Icon: Briefcase,
    },
    {
      label: 'Unread Messages',
      value: stats.unreadMessages,
      sub: 'Contact form inquiries',
      Icon: Mail,
    },
    {
      label: 'Pending Applications',
      value: stats.pendingApplications,
      sub: 'Community membership requests',
      Icon: UserPlus,
    },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, sub, Icon }) => (
          <div
            key={label}
            className="card-glow rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
              <Icon className="h-4 w-4 text-[#1D7E00] dark:text-[#5BFF24]" />
            </div>
            <p className="mt-3 font-mono text-3xl font-semibold text-slate-900 dark:text-white tabular-nums">
              {value}
            </p>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{sub}</p>
          </div>
        ))}
      </div>

      {/* Projects Chart */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6">
        <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1">
          Projects by Category
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          Distribution of completed and ongoing portfolio work
        </p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.projectsByCategory} margin={{ top: 8, right: 12, left: -16, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis
                dataKey="category"
                tick={{ fontSize: 11, fill: '#94A3B8' }}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={48}
              />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111411',
                  borderColor: 'rgba(77,255,20,0.28)',
                  borderRadius: 8,
                  color: '#F8FAFC',
                  fontSize: 12,
                }}
              />
              <Bar dataKey="count" fill="#4DFF14" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6">
        <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-4">
          Recent Activities
        </h2>
        {stats.recentActivities.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No recorded activities yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-medium">Action</th>
                  <th className="py-2.5 pr-4 font-medium">Type</th>
                  <th className="py-2.5 pr-4 font-medium">Item</th>
                  <th className="py-2.5 pr-4 font-medium">Actor</th>
                  <th className="py-2.5 text-right font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {stats.recentActivities.map((act) => (
                  <tr key={act.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02]">
                    <td className="py-3 pr-4 font-medium text-[#1D7E00] dark:text-[#5BFF24] whitespace-nowrap">
                      {act.action}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {act.entityType}
                    </td>
                    <td className="py-3 pr-4 text-slate-900 dark:text-slate-200 max-w-xs truncate">
                      {act.entityName}
                    </td>
                    <td className="py-3 pr-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {act.actor}
                    </td>
                    <td className="py-3 text-right text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                      {formatDate(act.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
