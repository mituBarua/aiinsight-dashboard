import Sidebar from '../components/Sidebar'

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#13151E] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <div className="w-14 h-14 bg-[#EEEDFE] dark:bg-[#534AB7]/20 rounded-2xl flex items-center justify-center text-2xl">
          📊
        </div>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
          Analytics
        </h1>
        <p className="text-sm text-gray-400">Coming soon — we're building something great.</p>
      </div>
    </div>
  )
}