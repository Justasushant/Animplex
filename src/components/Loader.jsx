const SkeletonCard = () => {
  return (
    <div className="flex-shrink-0 w-[180px] sm:w-[200px] md:w-[220px]">
      <div className="relative overflow-hidden rounded-md bg-dark-secondary animate-pulse">
        <div className="aspect-[2/3] bg-gray-700/50"></div>
      </div>
      <div className="mt-2 px-1">
        <div className="h-4 bg-gray-700/50 rounded animate-pulse"></div>
      </div>
    </div>
  );
};

const Loader = ({ count = 8 }) => {
  return (
    <>
      {[...Array(count)].map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </>
  );
};

export const PageLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-dark-bg">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-400 text-lg">Loading anime...</p>
      </div>
    </div>
  );
};

export default Loader;
