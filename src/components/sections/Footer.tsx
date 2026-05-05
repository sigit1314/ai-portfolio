"use client";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-indigo-500/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-sm">
              L
            </div>
            <span className="text-sm text-gray-400">
              © 2024 Leodosky. Built with AI & ❤️
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://t.me/Leodosky" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
              Telegram
            </a>
            <a href="https://github.com/sigit1314" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors text-sm">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
