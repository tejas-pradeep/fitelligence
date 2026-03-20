import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <nav className="border-b border-gray-700/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">
            <span className="text-emerald-400">fit</span>elligence
          </h1>
          <div className="flex gap-4">
            <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white transition">
              Dashboard
            </Link>
            <Link href="/workouts" className="text-sm text-gray-300 hover:text-white transition">
              Workouts
            </Link>
            <Link href="/nutrition" className="text-sm text-gray-300 hover:text-white transition">
              Nutrition
            </Link>
            <Link href="/assistant" className="text-sm text-gray-300 hover:text-white transition">
              AI Assistant
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Your AI-Powered <span className="text-emerald-400">Fitness</span> Journey
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Track workouts, monitor nutrition, and get personalized recommendations
            powered by your data from Oura Ring, Apple Health, and Hevy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            title="Smart Workouts"
            description="AI-recommended workouts based on your recovery, sleep, and training history from Hevy."
            icon="🏋️"
          />
          <FeatureCard
            title="Calorie Tracking"
            description="Snap a photo of your meal and get instant calorie and macro estimates."
            icon="📸"
          />
          <FeatureCard
            title="Recovery Insights"
            description="Oura Ring data combined with Apple Health metrics for optimal recovery guidance."
            icon="💤"
          />
          <FeatureCard
            title="Calendar Sync"
            description="Auto-schedule workouts around your calendar for seamless planning."
            icon="📅"
          />
          <FeatureCard
            title="Progress Analytics"
            description="Visualize trends across strength, cardio, sleep, and nutrition over time."
            icon="📊"
          />
          <FeatureCard
            title="AI Assistant"
            description="Ask questions about your fitness data and get personalized advice."
            icon="🤖"
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ title, description, icon }: { title: string; description: string; icon: string }) {
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 hover:border-emerald-500/50 transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}
