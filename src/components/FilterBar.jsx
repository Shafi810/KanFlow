

export default function FilterBar({ filterPriority, setFilterPriority, taskCounts = { all: 0, high: 0, medium: 0, low: 0 } }) {
  // Array configuration mapping matrix to keep layouts DRY
  const filterOptions = [
    { key: 'all', label: 'All' },
    { key: 'high', label: 'High' },
    { key: 'medium', label: 'Medium' },
    { key: 'low', label: 'Low' }
  ];

  // Derive structural dynamic showing statistics from state context object safely
  const currentFilteredCount = taskCounts[filterPriority] ?? 0;
  const totalTasksCount = taskCounts.all ?? 0;

  return (
    <div className="w-full bg-[#0a0a0f] border-b border-[#1f1f2e] px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      {/* Left side: Segmentation buttons selector framework */}
      <div className="flex items-center flex-wrap gap-2">
        <span className="text-gray-500 text-sm font-medium mr-1">Filter by priority:</span>
        
        <div className="flex flex-wrap gap-1.5">
          {filterOptions.map((option) => {
            const isActive = filterPriority === option.key;
            const itemVolume = taskCounts[option.key] ?? 0;

            return (
              <button
                key={option.key}
                onClick={() => setFilterPriority(option.key)}
                className={`flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/5'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`inline-flex items-center justify-center min-w-[18px] h-[18px] text-[10px] font-bold rounded-full px-1 ${
                    isActive 
                      ? 'bg-white/30 text-white' 
                      : 'bg-white/5 text-gray-500'
                  }`}
                >
                  {itemVolume}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right side: Summary Metadata state labels */}
      <div className="text-gray-600 text-xs font-medium self-end sm:self-auto">
        Showing {currentFilteredCount} of {totalTasksCount} tasks
      </div>
    </div>
  );
}