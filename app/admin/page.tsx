import {
  Users,
  MessageSquare,
  Trophy,
  BarChart3,
  Clock,
} from "lucide-react";
import { getAllUsers, getRecentLogs, getStats } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [stats, recentLogs, allUsers] = await Promise.all([
    getStats(),
    getRecentLogs(30),
    getAllUsers(),
  ]);

  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <header className="px-6 py-5 border-b border-white/5">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-400" />
          Admin Dashboard
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Real-time view of all game activity and statistics
        </p>
      </header>

      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* ── Stats Grid ── */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon={<Users className="w-5 h-5" />}
              label="Total Users"
              value={stats.totalUsers}
              color="hsl(280, 80%, 65%)"
            />
            <StatCard
              icon={<MessageSquare className="w-5 h-5" />}
              label="Speech Logs"
              value={stats.totalLogs}
              color="hsl(200, 90%, 60%)"
            />
            <StatCard
              icon={<Trophy className="w-5 h-5" />}
              label="Challenges"
              value={stats.totalChallenges}
              color="hsl(140, 70%, 55%)"
            />
            <StatCard
              icon={<BarChart3 className="w-5 h-5" />}
              label="Success Rate"
              value={`${stats.successRate}%`}
              color="hsl(35, 90%, 60%)"
            />
          </section>

          {/* ── Distribution Charts (as bars) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Guide breakdown */}
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Guide Distribution
              </h3>
              {stats.guideBreakdown.length === 0 ? (
                <p className="text-sm text-slate-600">No data yet</p>
              ) : (
                <div className="space-y-3">
                  {stats.guideBreakdown.map((g) => (
                    <div key={g.persona}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-slate-300">{g.persona}</span>
                        <span className="text-slate-500">{g.count}</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${(g.count / stats.totalUsers) * 100}%`,
                            background:
                              g.persona === "ECHO"
                                ? "hsl(280, 80%, 65%)"
                                : g.persona === "SPARK"
                                  ? "hsl(200, 90%, 60%)"
                                  : g.persona === "BUNSEN"
                                    ? "hsl(140, 70%, 55%)"
                                    : "hsl(35, 90%, 60%)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mode breakdown */}
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Mode Activity
              </h3>
              {stats.modeBreakdown.length === 0 ? (
                <p className="text-sm text-slate-600">No data yet</p>
              ) : (
                <div className="space-y-3">
                  {stats.modeBreakdown.map((m) => (
                    <div key={m.mode}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-slate-300">{m.mode}</span>
                        <span className="text-slate-500">{m.count}</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-700"
                          style={{
                            width: `${Math.min((m.count / Math.max(...stats.modeBreakdown.map((x) => x.count))) * 100, 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── Live Transcripts ── */}
          <section className="glass-card p-6">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Recent Speech Logs
            </h3>
            {recentLogs.length === 0 ? (
              <p className="text-sm text-slate-600">
                No speech logs yet. Users will appear here as they interact.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500 border-b border-white/5">
                      <th className="pb-3 pr-4 font-medium">Time</th>
                      <th className="pb-3 pr-4 font-medium">User</th>
                      <th className="pb-3 pr-4 font-medium">Mode</th>
                      <th className="pb-3 pr-4 font-medium">Type</th>
                      <th className="pb-3 font-medium">Content</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentLogs.map((log) => (
                      <tr
                        key={log.id}
                        className="border-b border-white/3 hover:bg-white/3 transition-colors"
                      >
                        <td className="py-3 pr-4 text-slate-500 whitespace-nowrap">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </td>
                        <td className="py-3 pr-4 text-slate-300">
                          {log.user.name}
                        </td>
                        <td className="py-3 pr-4 text-slate-400">
                          {log.modeName}
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-medium ${
                              log.modeType === "STT"
                                ? "bg-purple-500/15 text-purple-400"
                                : "bg-cyan-500/15 text-cyan-400"
                            }`}
                          >
                            {log.modeType}
                          </span>
                        </td>
                        <td className="py-3 text-slate-400 max-w-xs truncate">
                          {log.userInputText || log.botOutputText || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* ── Active Users ── */}
          <section className="glass-card p-6">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Active Users
            </h3>
            {allUsers.length === 0 ? (
              <p className="text-sm text-slate-600">No users registered yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500 border-b border-white/5">
                      <th className="pb-3 pr-4 font-medium">Name</th>
                      <th className="pb-3 pr-4 font-medium">Guide</th>
                      <th className="pb-3 pr-4 font-medium">Joined</th>
                      <th className="pb-3 pr-4 font-medium">Interactions</th>
                      <th className="pb-3 font-medium">Challenges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((user) => {
                      const successCount = user.challenges.filter(
                        (c) => c.status === "SUCCESS"
                      ).length;
                      return (
                        <tr
                          key={user.id}
                          className="border-b border-white/3 hover:bg-white/3 transition-colors"
                        >
                          <td className="py-3 pr-4 text-white font-medium">
                            {user.name}
                          </td>
                          <td className="py-3 pr-4">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-medium ${
                                user.guidePersona === "ECHO"
                                  ? "bg-purple-500/15 text-purple-400"
                                  : user.guidePersona === "SPARK"
                                    ? "bg-cyan-500/15 text-cyan-400"
                                    : user.guidePersona === "BUNSEN"
                                      ? "bg-emerald-500/15 text-emerald-400"
                                      : "bg-amber-500/15 text-amber-400"
                              }`}
                            >
                              {user.guidePersona}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-slate-500">
                            {new Date(user.createdAt).toLocaleString()}
                          </td>
                          <td className="py-3 pr-4 text-slate-400">
                            {user.logs.length}
                          </td>
                          <td className="py-3 text-slate-400">
                            {successCount}/{user.challenges.length}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}15`, color }}
        >
          {icon}
        </div>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
