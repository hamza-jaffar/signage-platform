interface ErrorScreenProps {
  error: string | null;
  onRetry: () => void;
}

export function ErrorScreen({ error, onRetry }: ErrorScreenProps) {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
      <div className="text-center p-8 bg-gray-800 rounded-2xl shadow-2xl max-w-md">
        <div className="text-6xl mb-4">📺</div>
        <h2 className="text-2xl font-bold mb-2">No Content Available</h2>
        <p className="text-gray-400 mb-6">
          {error || "Waiting for schedule assignment..."}
        </p>
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition font-medium"
        >
          Retry Connection
        </button>
      </div>
    </div>
  );
}
