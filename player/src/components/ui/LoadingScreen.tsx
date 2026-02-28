export function LoadingScreen() {
  return (
    <div className="flex items-center justify-center h-screen bg-black text-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 mb-4 mx-auto"></div>
        <p className="text-xl font-medium animate-pulse">
          Loading Content...
        </p>
      </div>
    </div>
  );
}
