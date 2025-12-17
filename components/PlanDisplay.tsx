import React, { useState } from 'react';
import { DailyPlan, PlannedTask, Subject } from '../types';
import { generateStudyPlan } from '../services/geminiService';
import { Course, Assignment } from '../types';
import { CheckCircle2, Circle, Clock, Loader2, Sparkles, Book, GraduationCap, Coffee } from 'lucide-react';

interface PlanDisplayProps {
  plans: DailyPlan[];
  setPlans: (plans: DailyPlan[]) => void;
  courses: Course[];
  assignments: Assignment[];
  subjects: Subject[];
}

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ plans, setPlans, courses, assignments, subjects }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (courses.length === 0 && assignments.length === 0) {
      setError('יש להוסיף קורסים או מטלות לפני יצירת תוכנית');
      return;
    }
    setLoading(true);
    setError('');
    
    // Enrich courses with subject names before sending to AI
    const enrichedCourses = courses.map(c => {
      const sub = subjects.find(s => s.id === c.subjectId);
      return { ...c, name: sub ? sub.name : 'Unknown Course' };
    });

    try {
      const today = new Date().toISOString().split('T')[0];
      const generated = await generateStudyPlan(enrichedCourses, assignments, today);
      setPlans(generated);
    } catch (err) {
      setError('אירעה שגיאה ביצירת התוכנית. אנא נסה שנית.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = (dayIndex: number, taskId: string) => {
    const newPlans = [...plans];
    const day = newPlans[dayIndex];
    const task = day.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      setPlans(newPlans);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'class': return <GraduationCap size={18} className="text-blue-500" />;
      case 'study': return <Book size={18} className="text-indigo-500" />;
      case 'break': return <Coffee size={18} className="text-amber-500" />;
      default: return <CheckCircle2 size={18} className="text-slate-400" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header & Action */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">התוכנית שלי</h2>
          <p className="text-slate-500">ניהול זמן חכם המבוסס על המערכת והמטלות שלך</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="flex items-center gap-2 bg-gradient-to-l from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-6 py-3 rounded-xl shadow-md transition-all disabled:opacity-70"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
          {plans.length > 0 ? 'צור תוכנית מחדש' : 'צור תוכנית חכמה'}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-center border border-red-100">
          {error}
        </div>
      )}

      {plans.length === 0 && !loading && (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100">
          <Sparkles size={48} className="mx-auto text-indigo-200 mb-4" />
          <h3 className="text-xl font-medium text-slate-700 mb-2">מוכן לתכנן את השבוע?</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            המערכת החכמה שלנו תנתח את הקורסים והמטלות שלך ותבנה עבורך לו"ז אופטימלי למניעת עומס.
          </p>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 size={40} className="text-indigo-600 animate-spin" />
          <p className="text-indigo-600 font-medium animate-pulse">הבינה המלאכותית בונה את הלו"ז המושלם שלך...</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8">
        {plans.map((day, dIndex) => (
          <div key={dIndex} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-800">{day.dayName}</h3>
                <p className="text-xs text-slate-400">{day.date}</p>
              </div>
              <div className="bg-indigo-100 text-indigo-700 text-xs px-3 py-1 rounded-full font-bold">
                 {day.totalStudyHours} שעות עומס
              </div>
            </div>
            
            <div className="divide-y divide-slate-50">
              {day.tasks.map((task) => (
                <div 
                  key={task.id} 
                  className={`p-4 flex items-start gap-4 hover:bg-slate-50 transition-colors ${task.type === 'break' ? 'bg-amber-50/30' : ''}`}
                >
                  <button 
                    onClick={() => toggleTask(dIndex, task.id)}
                    className="mt-1 flex-shrink-0 text-slate-300 hover:text-indigo-500 transition-colors"
                  >
                    {task.completed ? (
                      <CheckCircle2 size={24} className="text-green-500" />
                    ) : (
                      <Circle size={24} />
                    )}
                  </button>
                  
                  <div className={`flex-1 ${task.completed ? 'opacity-50 line-through' : ''}`}>
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-slate-800">{task.title}</h4>
                      {task.startTime && <span className="text-xs font-mono text-slate-400">{task.startTime}</span>}
                    </div>
                    
                    {task.description && (
                      <p className="text-sm text-slate-500 mt-1">{task.description}</p>
                    )}
                    
                    <div className="flex items-center gap-3 mt-2">
                       <span className="flex items-center gap-1 text-xs text-slate-400 font-medium uppercase tracking-wide">
                        {getIcon(task.type)}
                        {task.type === 'class' ? 'שיעור' : task.type === 'study' ? 'למידה' : task.type === 'break' ? 'הפסקה' : 'מטלה'}
                       </span>
                       <span className="flex items-center gap-1 text-xs text-slate-400">
                         <Clock size={12} />
                         {task.durationMinutes} דקות
                       </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
