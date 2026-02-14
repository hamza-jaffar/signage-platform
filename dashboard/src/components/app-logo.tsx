const AppLogo = () => {
    return (
        <a
            href="/"
            className="flex items-center gap-3 px-3 pt-2 rounded-lg hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors backdrop-blur-md"
        >
            <img src="/logo.svg" alt="Degvora Logo" className="w-8 h-8"/>
            <div className="flex flex-col leading-tight">
                <span className="font-semibold text-gray-800 dark:text-gray-100">
                  Signage Platform
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Dashboard
                </span>
            </div>
        </a>
    )
}

export default AppLogo;
