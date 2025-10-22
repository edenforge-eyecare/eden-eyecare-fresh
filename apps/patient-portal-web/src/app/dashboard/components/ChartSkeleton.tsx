export default function ChartSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 animate-pulse">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-6 w-48 bg-gray-200 rounded"></div>
          <div className="h-8 w-16 bg-gray-200 rounded-lg"></div>
        </div>
        <div className="h-4 w-32 bg-gray-200 rounded"></div>
      </div>

      <div className="h-64 mb-6 bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <div className="h-4 w-24 bg-gray-200 rounded mx-auto mb-2"></div>
          <div className="h-3 w-32 bg-gray-200 rounded mx-auto"></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-200"></div>
            <div className="flex-1">
              <div className="h-4 w-16 bg-gray-200 rounded mb-1"></div>
              <div className="h-3 w-20 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
