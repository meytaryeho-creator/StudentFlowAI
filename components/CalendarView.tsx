import React, { useState, useMemo } from 'react';
import { Course, Assignment, Subject } from '../types';
import { ChevronRight, ChevronLeft, GraduationCap, BookOpen, Clock, Beaker, Presentation } from 'lucide-react';

interface CalendarViewProps {
  courses: Course[];
  assignments: Assignment[];
  subjects: Subject[];
}

export const CalendarView: React.FC<CalendarViewProps> = ({ courses, assignments, subjects }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const monthNames = [
    "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני",
    "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"
  ];

  const dayNames = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
  const englishDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const generateCalendarDays = useMemo(() => {
    const totalDays = daysInMonth(currentDate);
    const startDay = firstDayOfMonth(currentDate);
    const daysArray = [];

    // Empty cells for days before start of month
    for (let i = 0; i < startDay; i++) {
      daysArray.push(null);
    }

    // Days of the month
    for (let i = 1; i <= totalDays; i++) {
      daysArray.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
    }

    return daysArray;
  }, [currentDate]);

  const getEventsForDate = (date: Date | null) => {
    if (!date) return { dayCourses: [], dayAssignments: [] };

    const dateString = date.toISOString().split('T')[0];
    const dayOfWeekIndex = date.getDay();
    const dayName = englishDays[dayOfWeekIndex];

    // Get weekly courses for this day of week
    const dayCourses = courses.filter(c => c.day === dayName);

    // Get assignments due on this specific date
    const dayAssignments = assignments.filter(a => a.dueDate === dateString);

    return { dayCourses, dayAssignments };
  };

  const getSubject = (id?: string) => subjects.find(s => s.id === id);

  const getCourseIcon = (type?: string) => {
     switch(type) {
      case 'practice': return <BookOpen size={10} />;
      case 'lab': return <Beaker size={10} />;
      default: return <Presentation size={10} />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="flex items-center justify-between p-6 bg-indigo-50 border-b border-indigo-100">
        <h2 className="text-2xl font-bold text-indigo-900">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 hover:bg-indigo-200 rounded-full transition-colors text-indigo-700">
            <ChevronRight size={24} />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-indigo-200 rounded-full transition-colors text-indigo-700">
            <ChevronLeft size={24} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
        {dayNames.map(day => (
          <div key={day} className="p-4 text-center text-sm font-semibold text-slate-500">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 auto-rows-fr bg-slate-100 gap-px border-b border-l border-slate-200">
        {generateCalendarDays.map((date, index) => {
          const { dayCourses, dayAssignments } = getEventsForDate(date);
          const isToday = date && date.toDateString() === new Date().toDateString();

          return (
            <div 
              key={index} 
              className={`min-h-[140px] bg-white p-2 flex flex-col gap-1 ${!date ? 'bg-slate-50' : ''} hover:bg-slate-50 transition-colors`}
            >
              {date && (
                <>
                  <div className={`text-sm font-medium mb-1 w-6 h-6 flex items-center justify-center rounded-full ${isToday ? 'bg-indigo-600 text-white' : 'text-slate-700'}`}>
                    {date.getDate()}
                  </div>
                  
                  <div className="flex flex-col gap-1 overflow-y-auto max-h-[110px] custom-scrollbar">
                    {dayCourses.map(course => {
                      const subject = getSubject(course.subjectId);
                      return (
                        <div key={course.id} className={`text-xs p-1.5 rounded border flex flex-col ${subject?.color || 'bg-slate-100 border-slate-200'}`}>
                          <span className="font-bold truncate flex items-center gap-1">
                            {getCourseIcon(course.type)} {subject?.name || 'שיעור'}
                          </span>
                          <span className="text-[10px] opacity-75 flex items-center gap-1">
                             <Clock size={8} /> {course.startTime}-{course.endTime}
                          </span>
                        </div>
                      );
                    })}
                    
                    {dayAssignments.map(assignment => {
                      const subject = getSubject(assignment.subjectId);
                      return (
                        <div key={assignment.id} className={`text-xs p-1.5 rounded border flex flex-col ${subject?.color || 'bg-amber-50 border-amber-200'}`}>
                           <span className="font-bold truncate flex items-center gap-1">
                            <BookOpen size={10} /> {assignment.title}
                          </span>
                          <span className="text-[10px] opacity-75">
                            {subject?.name} • הגשה היום
                          </span>
                        </div>
                      );
                    })}

                    {dayCourses.length === 0 && dayAssignments.length === 0 && (
                      <div className="flex-1"></div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      <div className="p-4 bg-slate-50 text-xs text-slate-500 flex gap-4">
        <span className="flex items-center gap-1"><Presentation size={14}/> הרצאה</span>
        <span className="flex items-center gap-1"><BookOpen size={14}/> תרגול</span>
        <span className="flex items-center gap-1"><Beaker size={14}/> מעבדה</span>
      </div>
    </div>
  );
};
