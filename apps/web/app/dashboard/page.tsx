export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Readiness Score" value="--" source="Oura Ring" />
          <StatCard label="Sleep Score" value="--" source="Oura Ring" />
          <StatCard label="Calories Today" value="--" source="Camera / Manual" />
          <StatCard label="Workouts This Week" value="--" source="Hevy" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">Today&apos;s Plan</h2>
            <p className="text-gray-400">Connect your integrations to see AI-recommended activities.</p>
          </section>

          <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">Recovery Status</h2>
            <p className="text-gray-400">Connect Oura Ring and Apple Health for recovery insights.</p>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, source }: { label: string; value: string; source: string }) {
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{source}</p>
    </div>
  );
}
