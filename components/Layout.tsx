import React, { useState, useMemo } from 'react';
import { AppView, Assignment } from '../types';
import { Calendar, BookOpen, LayoutDashboard, BrainCircuit, Bell, CalendarDays, X } from 'lucide-react';

interface LayoutProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  assignments: Assignment[]; // Added to check for active reminders
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, setCurrentView, assignments, children }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  // Calculate active notifications
  const activeNotifications = useMemo(() => {
    if (!assignments) return [];
    const now = new Date();
    return assignments.filter(assignment => {
      if (!assignment.reminderOffset) return false;
      const dueDate = new Date(assignment.dueDate);
      // Set due date to end of day logic or specific time if we had it, keeping simple for now (00:00 of date)
      dueDate.setHours(23, 59, 59); 
      
      const reminderTime = new Date(dueDate.getTime() - assignment.reminderOffset * 60000);
      return now >= reminderTime && now <= dueDate;
    });
  }, [assignments]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-indigo-600 text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-20">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <BrainCircuit size={24} />
          StudentFlow
        </h1>
        <button className="relative" onClick={() => setShowNotifications(!showNotifications)}>
          <Bell size={24} />
          {activeNotifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {activeNotifications.length}
            </span>
          )}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-l border-slate-200 h-screen sticky top-0 shadow-lg z-10">
        <div className="p-6 bg-indigo-600 text-white">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BrainCircuit />
            StudentFlow
          </h1>
          <p className="text-indigo-100 text-sm mt-1">ניהול זמן חכם לסטודנט</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <NavButton 
            active={currentView === AppView.DASHBOARD} 
            onClick={() => setCurrentView(AppView.DASHBOARD)}
            icon={<LayoutDashboard size={20} />}
            label="לוח בקרה ותוכנית"
          />
          <NavButton 
            active={currentView === AppView.CALENDAR} 
            onClick={() => setCurrentView(AppView.CALENDAR)}
            icon={<CalendarDays size={20} />}
            label="לוח שנה"
          />
          <NavButton 
            active={currentView === AppView.SCHEDULE} 
            onClick={() => setCurrentView(AppView.SCHEDULE)}
            icon={<Calendar size={20} />}
            label="מערכת שעות"
          />
          <NavButton 
            active={currentView === AppView.ASSIGNMENTS} 
            onClick={() => setCurrentView(AppView.ASSIGNMENTS)}
            icon={<BookOpen size={20} />}
            label="מטלות ועבודות"
          />
        </nav>
        
        {/* Desktop Notification Area */}
        <div className="p-4 border-t border-slate-100">
           <button 
             onClick={() => setShowNotifications(!showNotifications)}
             className="w-full flex items-center justify-between p-2 text-slate-600 hover:bg-slate-50 rounded-lg"
           >
             <div className="flex items-center gap-2">
               <Bell size={18} />
               <span className="text-sm font-medium">תזכורות</span>
             </div>
             {activeNotifications.length > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {activeNotifications.length}
                </span>
             )}
           </button>
        </div>

        <div className="p-4 border-t border-slate-100 text-slate-400 text-xs text-center">
          Powered by Gemini 2.5
        </div>
      </aside>

      {/* Notification Drawer (Overlay) */}
      {showNotifications && (
        <div className="fixed inset-0 z-50 flex items-start justify-end md:justify-start pointer-events-none">
          <div className="absolute inset-0 bg-black/20 pointer-events-auto" onClick={() => setShowNotifications(false)}></div>
          <div className="w-80 bg-white h-full shadow-2xl p-4 pointer-events-auto flex flex-col relative md:mr-64 animate-in slide-in-from-right md:slide-in-from-left">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
              <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                <Bell className="text-indigo-600" size={20} />
                תזכורות פעילות
              </h3>
              <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-3">
              {activeNotifications.length === 0 ? (
                <div className="text-center text-slate-400 py-10">
                  <p>אין תזכורות פעילות כרגע</p>
                </div>
              ) : (
                activeNotifications.map(notification => (
                  <div key={notification.id} className="bg-amber-50 border-r-4 border-amber-500 p-3 rounded shadow-sm">
                    <h4 className="font-bold text-slate-800 text-sm">{notification.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      מועד הגשה: {notification.dueDate}
                    </p>
                    <div className="mt-2 text-xs font-medium text-amber-700">
                      התזכורת הופעלה!
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50 pb-safe">
        <MobileNavButton 
          active={currentView === AppView.DASHBOARD} 
          onClick={() => setCurrentView(AppView.DASHBOARD)}
          icon={<LayoutDashboard size={24} />}
          label="תוכנית"
        />
        <MobileNavButton 
          active={currentView === AppView.CALENDAR} 
          onClick={() => setCurrentView(AppView.CALENDAR)}
          icon={<CalendarDays size={24} />}
          label="יומן"
        />
        <MobileNavButton 
          active={currentView === AppView.SCHEDULE} 
          onClick={() => setCurrentView(AppView.SCHEDULE)}
          icon={<Calendar size={24} />}
          label="מערכת"
        />
        <MobileNavButton 
          active={currentView === AppView.ASSIGNMENTS} 
          onClick={() => setCurrentView(AppView.ASSIGNMENTS)}
          icon={<BookOpen size={24} />}
          label="מטלות"
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
        {children}
      </main>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-indigo-50 text-indigo-700 shadow-sm font-medium' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const MobileNavButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1 text-xs font-medium ${
      active ? 'text-indigo-600' : 'text-slate-400'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);
