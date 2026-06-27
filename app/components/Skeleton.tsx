export default function Skeleton() {
  return (
    <div className="animate-pulse">
      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-xl p-4">
            <div className="h-3 bg-gray-100 rounded w-1/2 mb-3"></div>
            <div className="h-6 bg-gray-100 rounded w-3/4 mb-2"></div>
            <div className="h-2 bg-gray-100 rounded w-1/3"></div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="col-span-2 bg-white border border-gray-100 rounded-xl p-5">
          <div className="h-3 bg-gray-100 rounded w-1/4 mb-4"></div>
          <div className="h-44 bg-gray-100 rounded"></div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="h-3 bg-gray-100 rounded w-1/3 mb-4"></div>
          <div className="h-32 bg-gray-100 rounded-full w-32 mx-auto mb-4"></div>
          <div className="flex flex-col gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-2 bg-gray-100 rounded"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom charts */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="h-3 bg-gray-100 rounded w-1/3 mb-4"></div>
          <div className="h-44 bg-gray-100 rounded"></div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="h-3 bg-gray-100 rounded w-1/4 mb-4"></div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex justify-between py-2.5 border-b border-gray-50">
              <div className="h-2 bg-gray-100 rounded w-1/3"></div>
              <div className="h-2 bg-gray-100 rounded w-1/4"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}