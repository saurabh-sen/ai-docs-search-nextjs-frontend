export default function ComingSoon() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center px-8 max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Coming Soon
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
        </div>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
          We&apos;re working really hard on this. Something amazing is brewing behind the scenes.
        </p>
        
        <div className="flex justify-center items-center space-x-2 text-gray-500 dark:text-gray-400">
          <div className="animate-pulse">⚡</div>
          <span className="text-sm font-medium">Building something incredible</span>
          <div className="animate-pulse">⚡</div>
        </div>
      </div>
    </div>
  );
}
