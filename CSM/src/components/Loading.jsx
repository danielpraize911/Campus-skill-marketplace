export default function Loading() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
      <div className="text-center">
        {/* CSM Logo with breathing animation */}
        <div className="mb-12 animate-pulse">
          <img
            src="/csm-logo.svg"
            alt="CSM Logo"
            className="h-32 w-32 mx-auto drop-shadow-lg"
          />
        </div>

        {/* Loading Spinner */}
        <div className="relative h-16 w-16 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-r-blue-600 animate-spin" />
        </div>

        {/* Loading Text */}
        <p className="text-gray-600 text-lg font-medium">Loading...</p>
      </div>
    </div>
  );
}
