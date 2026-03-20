export default function WorkoutsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Workouts</h1>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition">
            + Log Workout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Workouts</h2>
            <p className="text-gray-400">Connect Hevy to sync your workout history.</p>
          </section>

          <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">AI Recommendations</h2>
            <p className="text-gray-400">
              Based on your recovery and training history, the AI will suggest
              optimal workouts for today.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
