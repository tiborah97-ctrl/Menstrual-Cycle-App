import React from "react";
import { Home, Calendar, PlusCircle, BarChart3, BookOpen, User, Lock, Moon, Sun, Bell } from "lucide-react";

interface NavigationProps {
  activeTab: "home" | "calendar" | "track" | "insights" | "education" | "profile";
  setActiveTab: (tab: "home" | "calendar" | "track" | "insights" | "education" | "profile") => void;
  isLocked: boolean;
  setIsLocked: (locked: boolean) => void;
  hasPin: boolean;
  theme: string;
  setTheme: (theme: any) => void;
  userName: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  setIsLocked,
  hasPin,
  theme,
  setTheme,
  userName,
}) => {
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-white dark:bg-[#262320] backdrop-blur-md border-b border-[#E8E4DE] dark:border-[#3A3530] px-6 py-4 flex items-center justify-between transition-colors">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#F5F2EF] dark:bg-[#322E2A] flex items-center justify-center border-2 border-white dark:border-[#3A3530] shadow-sm">
            <div className="w-6 h-6 rounded-full bg-[#C05E41] flex items-center justify-center text-white font-bold text-xs">
              O
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-[#C05E41] tracking-tight leading-none">
              OHEMAA
            </h1>
            <p className="text-sm text-[#7D7872] dark:text-[#A8A29E] mt-0.5">
              {userName ? `Good morning, ${userName}` : "Good morning, Sister"}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="hidden sm:block text-right pr-2 border-r border-[#E8E4DE] dark:border-[#3A3530]">
            <span className="block text-[10px] uppercase tracking-widest text-[#9A948C] font-bold">Location</span>
            <span className="text-xs font-medium text-[#2D2D2D] dark:text-[#FAF9F6]">Accra, Ghana</span>
          </div>

          {/* Quick Lock Button */}
          {hasPin && (
            <button
              onClick={() => setIsLocked(true)}
              className="p-2 rounded-full text-[#7D7872] dark:text-[#D6D3D1] hover:bg-[#F5F2EF] dark:hover:bg-[#322E2A] transition-colors"
              title="Lock App"
              aria-label="Lock App"
            >
              <Lock className="w-4 h-4" />
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-[#7D7872] dark:text-[#D6D3D1] hover:bg-[#F5F2EF] dark:hover:bg-[#322E2A] transition-colors"
            title="Toggle Theme"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#7D7872]" />}
          </button>

          {/* Settings / Profile Quick Link */}
          <button
            onClick={() => setActiveTab("profile")}
            className="p-2 rounded-full text-[#7D7872] dark:text-[#D6D3D1] hover:bg-[#F5F2EF] dark:hover:bg-[#322E2A] transition-colors relative"
            title="Profile & Privacy Settings"
            aria-label="Profile Settings"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#C05E41] rounded-full"></span>
          </button>
        </div>
      </header>

      {/* Bottom Mobile Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-[#262320] border-t border-[#E8E4DE] dark:border-[#3A3530] px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] transition-colors">
        <div className="max-w-md mx-auto flex flex-col space-y-1">
          <div className="flex items-center justify-around">
            <button
              onClick={() => setActiveTab("home")}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
                activeTab === "home"
                  ? "text-[#C05E41] font-bold"
                  : "text-[#9A948C] dark:text-[#A8A29E] hover:text-[#2D2D2D] dark:hover:text-[#FAF9F6]"
              }`}
            >
              <Home className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
            </button>

            <button
              onClick={() => setActiveTab("calendar")}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
                activeTab === "calendar"
                  ? "text-[#C05E41] font-bold"
                  : "text-[#9A948C] dark:text-[#A8A29E] hover:text-[#2D2D2D] dark:hover:text-[#FAF9F6]"
              }`}
            >
              <Calendar className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Calendar</span>
            </button>

            {/* Prominent Track CTA */}
            <button
              onClick={() => setActiveTab("track")}
              className={`flex flex-col items-center -mt-4 transition-transform active:scale-95`}
            >
              <div className="w-12 h-12 rounded-full bg-[#C05E41] text-white flex items-center justify-center shadow-lg shadow-[#C05E41]/30 ring-4 ring-white dark:ring-[#262320]">
                <PlusCircle className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C05E41] mt-0.5">Track</span>
            </button>

            <button
              onClick={() => setActiveTab("insights")}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
                activeTab === "insights"
                  ? "text-[#C05E41] font-bold"
                  : "text-[#9A948C] dark:text-[#A8A29E] hover:text-[#2D2D2D] dark:hover:text-[#FAF9F6]"
              }`}
            >
              <BarChart3 className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Insights</span>
            </button>

            <button
              onClick={() => setActiveTab("education")}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
                activeTab === "education"
                  ? "text-[#C05E41] font-bold"
                  : "text-[#9A948C] dark:text-[#A8A29E] hover:text-[#2D2D2D] dark:hover:text-[#FAF9F6]"
              }`}
            >
              <BookOpen className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Learn</span>
            </button>
          </div>

          {/* Privacy Security Pill */}
          <div className="flex items-center justify-center gap-2 bg-[#F5F2EF] dark:bg-[#322E2A] px-4 py-1 rounded-full border border-[#E8E4DE] dark:border-[#44403C] text-[10px] text-[#7D7872] dark:text-[#D6D3D1]">
            <span className="font-bold">🔒 End-to-End Encrypted</span>
            <span>|</span>
            <span>Privacy First</span>
          </div>
        </div>
      </nav>
    </>
  );
};
