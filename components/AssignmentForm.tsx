import React, { useState } from 'react';
import { Assignment, Subject } from '../types';
import { Plus, Trash2, CalendarClock, AlertCircle, BellRing } from 'lucide-react';

interface AssignmentFormProps {
  assignments: Assignment[];
  setAssignments: (assignments: Assignment[]) => void;
  subjects: Subject[]; // Updated prop
}

export const AssignmentForm: React.FC<AssignmentFormProps> = ({ assignments, setAssignments, subjects }) => {
  const [newAssignment, setNewAssignment] = useState<Partial<Assignment>>({
    priority: 'medium',
    estimatedHours: 2,
    dueDate: new Date().toISOString().split('T')[0],
    reminderOffset: 1440 // Default 1 day
  });

  const reminderOptions = [
    { value: 0, label: 'ללא תזכורת' },
    { value: 60, label: 'שעה לפני' },
    { value: 120, label: 'שעתיים לפני' },
    { value: 1440, label: 'יום לפני' },
    { value: 2880, label: 'יומיים לפני' },
    { value: 10080, label: 'שבוע לפני' },
  ];

  const handleAdd = () => {
    if (newAssignment.title && newAssignment.dueDate) {
      setAssignments([
        ...assignments,
        {
          id: crypto.randomUUID(),
          title: newAssignment.title,
          subjectId: newAssignment.subjectId,
          dueDate: newAssignment.dueDate,
          estimatedHours: Number(newAssignment.estimatedHours),
          priority: newAssignment.priority || 'medium',
          reminderOffset: Number(newAssignment.reminderOffset)
        } as Assignment
      ]);
      setNewAssignment({
        ...newAssignment,
        title: '',
        estimatedHours: 2,
        subjectId: '',
        reminderOffset: 1440
      });
    }
  };

  const handleDelete = (id: string) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getPriorityLabel = (p: string) => {
    switch (p) {
      case 'high': return 'גבוהה';
      case 'medium': return 'בינונית';
      case 'low': return 'נמוכה';
      default: return p;
    }
  };

  const getReminderLabel = (offset?: number) => {
    if (!offset) return null;
    const option = reminderOptions.find(o => o.value === offset);
    return option ? option.label : '';
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold mb-4 text-slate-800">הוספת מטלה / שיעורי בית</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-slate-600 mb-1">כותרת המטלה</label>
            <input
              type="text"
              value={newAssignment.title || ''}
              onChange={e => setNewAssignment({ ...newAssignment, title: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="למשל: הגשת תרגיל 1"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">שיוך לקורס (אופציונלי)</label>
            <select
              value={newAssignment.subjectId || ''}
              onChange={e => setNewAssignment({ ...newAssignment, subjectId: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
            >
              <option value="">כללי / ללא קורס</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">תאריך הגשה</label>
            <input
              type="date"
              value={newAssignment.dueDate}
              onChange={e => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none"
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-600 mb-1">זמן משוער (שעות)</label>
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={newAssignment.estimatedHours}
              onChange={e => setNewAssignment({ ...newAssignment, estimatedHours: Number(e.target.value) })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">עדיפות</label>
            <select
              value={newAssignment.priority}
              onChange={e => setNewAssignment({ ...newAssignment, priority: e.target.value as any })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
            >
              <option value="low">נמוכה</option>
              <option value="medium">בינונית</option>
              <option value="high">גבוהה</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">תזכורת</label>
            <select
              value={newAssignment.reminderOffset}
              onChange={e => setNewAssignment({ ...newAssignment, reminderOffset: Number(e.target.value) })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
            >
              {reminderOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end md:col-span-2">
             <button
              onClick={handleAdd}
              disabled={!newAssignment.title}
              className="w-full h-10 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              <Plus size={20} /> הוסף מטלה
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {assignments.sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()).map(assignment => {
          const subject = subjects.find(s => s.id === assignment.subjectId);
          return (
            <div key={assignment.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow">
              <div className="flex-1">
                 <div className="flex items-center gap-2 mb-1">
                   <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${getPriorityColor(assignment.priority)}`}>
                     {getPriorityLabel(assignment.priority)}
                   </span>
                   {subject && (
                     <span className={`text-xs px-2 py-0.5 rounded-full ${subject.color}`}>
                       {subject.name}
                     </span>
                   )}
                   {!subject && assignment.subjectId && (
                     <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                       קורס לא ידוע
                     </span>
                   )}
                 </div>
                 <h3 className="font-bold text-slate-800">{assignment.title}</h3>
                 <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mt-2">
                   <span className="flex items-center gap-1"><CalendarClock size={14}/> עד: {assignment.dueDate}</span>
                   <span className="flex items-center gap-1"><AlertCircle size={14}/> {assignment.estimatedHours} שעות עבודה</span>
                   {assignment.reminderOffset && assignment.reminderOffset > 0 && (
                     <span className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                       <BellRing size={12}/> תזכורת: {getReminderLabel(assignment.reminderOffset)}
                     </span>
                   )}
                 </div>
              </div>
              <button 
                onClick={() => handleDelete(assignment.id)}
                className="text-slate-400 hover:text-red-500 transition-colors p-2 md:p-1 self-end md:self-center"
              >
                <Trash2 size={20} />
              </button>
            </div>
          );
        })}
        {assignments.length === 0 && (
          <div className="text-center py-10 text-slate-400 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl">
            אין מטלות ברשימה. הוסף מטלה חדשה כדי להתחיל לתכנן.
          </div>
        )}
      </div>
    </div>
  );
};
