export default function NutritionPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Nutrition</h1>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition">
            + Snap a Meal
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <MacroCard label="Calories" current={0} target={2200} unit="kcal" />
          <MacroCard label="Protein" current={0} target={180} unit="g" />
          <MacroCard label="Carbs" current={0} target={250} unit="g" />
        </div>

        <section className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Today&apos;s Meals</h2>
          <p className="text-gray-400">
            Use the camera to snap your meals for automatic calorie and macro tracking.
          </p>
        </section>
      </div>
    </div>
  );
}

function MacroCard({ label, current, target, unit }: {
  label: string; current: number; target: number; unit: string;
}) {
  const pct = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-2xl font-bold mt-1">{current} <span className="text-sm text-gray-500">/ {target} {unit}</span></p>
      <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
