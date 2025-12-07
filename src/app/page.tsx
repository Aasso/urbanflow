// Image import removed as it is unused

export default function Home() {
  return (
    <div className="p-6 space-y-6">
      <header>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          UrbanFlow
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-2">
          Your AI-powered urban companion.
        </p>
      </header>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-800">
        <h2 className="font-semibold text-blue-900 dark:text-blue-100">Welcome User</h2>
        <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
          I'm analyzing the city pulse for you...
        </p>
      </div>
    </div>
  );
}
