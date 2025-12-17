import React, { useState } from 'react';
import { Course, Subject } from '../types';
import { Plus, Trash2, MapPin, Clock, Beaker, BookOpen, Presentation, Palette, Library } from 'lucide-react';

interface CourseFormProps {
  courses: Course[];
  setCourses: (courses: Course[]) => void;
  subjects: Subject[];
  setSubjects: (subjects: Subject[]) => void;
}

const COLORS = [
  { name: 'Red', class: 'bg-red-100 border-red-200 text-red-800' },
  { name: 'Orange', class: 'bg-orange-100 border-orange-200 text-orange-800' },
  { name: 'Amber', class: 'bg-amber-100 border-amber-200 text-amber-800' },
  { name: 'Green', class: 'bg-green-100 border-green-200 text-green-800' },
  { name: 'Emerald', class: 'bg-emerald-100 border-emerald-200 text-emerald-800' },
  { name: 'Teal', class: 'bg-teal-100 border-teal-200 text-teal-800' },
  { name: 'Cyan', class: 'bg-cyan-100 border-cyan-200 text-cyan-800' },
  { name: 'Blue', class: 'bg-blue-100 border-blue-200 text-blue-800' },
  { name: 'Indigo', class: 'bg-indigo-100 border-indigo-200 text-indigo-800' },
  { name: 'Violet', class: 'bg-violet-100 border-violet-200 text-violet-800' },
  { name: 'Purple', class: 'bg-purple-100 border-purple-200 text-purple-800' },
  { name: 'Fuchsia', class: 'bg-fuchsia-100 border-fuchsia-200 text-fuchsia-800' },
  { name: 'Pink', class: 'bg-pink-100 border-pink-200 text-pink-800' },
  { name: 'Rose', class: 'bg-rose-100 border-rose-200 text-rose-800' },
];

export const CourseForm: React.FC<CourseFormProps> = ({ courses, setCourses, subjects, setSubjects }) => {
  // State for adding a new Subject
  const [newSubject, setNewSubject] = useState({ name: '', color: COLORS[0].class });

  // State for adding a new Schedule Entry (Course)
  const [newCourse, setNewCourse] = useState<Partial<Course>>({
    day: 'Sunday',
    startTime: '08:00',
    endTime: '10:00',
    type: 'lecture',
    subjectId: ''
  });

  const days = [
    { value: 'Sunday', label: 'ראשון' },
    { value: 'Monday', label: 'שני' },
    { value: 'Tuesday', label: 'שלישי' },
    { value: 'Wednesday', label: 'רביעי' },
    { value: 'Thursday', label: 'חמישי' },
    { value: 'Friday', label: 'שישי' },
  ];

  const types = [
    { value: 'lecture', label: 'הרצאה' },
    { value: 'practice', label: 'תרגול' },
    { value: 'lab', label: 'מעבדה' },
  ];

  const handleAddSubject = () => {
    if (newSubject.name) {
      const subject: Subject = {
        id: crypto.randomUUID(),
        name: newSubject.name,
        color: newSubject.color
      };
      setSubjects([...subjects, subject]);
      setNewSubject({ ...newSubject, name: '' }); // Keep color or randomize? keeping for now
    }
  };

  const handleDeleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
    // Also remove courses associated with this subject
    setCourses(courses.filter(c => c.subjectId !== id));
  };

  const handleAddCourse = () => {
    if (newCourse.subjectId && newCourse.startTime && newCourse.endTime && newCourse.day) {
      setCourses([
        ...courses,
        {
          id: crypto.randomUUID(),
          subjectId: newCourse.subjectId,
          day: newCourse.day,
          startTime: newCourse.startTime,
          endTime: newCourse.endTime,
          location: newCourse.location,
          type: newCourse.type || 'lecture',
        } as Course
      ]);
      setNewCourse({ ...newCourse, location: '' });
    }
  };

  const handleDeleteCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const dayMap: Record<string, string> = {
    'Sunday': 'ראשון', 'Monday': 'שני', 'Tuesday': 'שלישי', 
    'Wednesday': 'רביעי', 'Thursday': 'חמישי', 'Friday': 'שישי'
  };

  const dayOrder: Record<string, number> = {
    'Sunday': 0, 'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5, 'Saturday': 6
  };

  const getTypeLabel = (type?: string) => {
    switch(type) {
      case 'practice': return 'תרגול';
      case 'lab': return 'מעבדה';
      default: return 'הרצאה';
    }
  };

  const getTypeIcon = (type?: string) => {
    switch(type) {
      case 'practice': return <BookOpen size={14} />;
      case 'lab': return <Beaker size={14} />;
      default: return <Presentation size={14} />;
    }
  };

  const getSubject = (id: string) => subjects.find(s => s.id === id);

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-10">
      
      {/* SECTION 1: Manage Subjects */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold mb-4 text-slate-800 flex items-center gap-2">
          <Library className="text-indigo-600" />
          ניהול קורסים
        </h2>
        <p className="text-sm text-slate-500 mb-4">הגדר כאן את הקורסים שלך ובחר צבע לכל קורס. לאחר מכן תוכל לשבץ אותם במערכת.</p>
        
        <div className="flex flex-col md:flex-row gap-4 items-end bg-slate-50 p-4 rounded-xl">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-slate-600 mb-1">שם הקורס</label>
            <input
              type="text"
              value={newSubject.name}
              onChange={e => setNewSubject({ ...newSubject, name: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="למשל: אלגברה לינארית"
            />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-slate-600 mb-1">צבע זיהוי</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map(c => (
                <button
                  key={c.name}
                  onClick={() => setNewSubject({ ...newSubject, color: c.class })}
                  className={`w-6 h-6 rounded-full border shadow-sm transition-transform hover:scale-110 ${c.class.split(' ')[0]} ${newSubject.color === c.class ? 'ring-2 ring-offset-1 ring-slate-400 scale-110' : ''}`}
                  title={c.name}
                />
              ))}
            </div>
          </div>
          <div>
            <button
              onClick={handleAddSubject}
              disabled={!newSubject.name}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center gap-2 h-10"
            >
              <Plus size={18} /> הוסף קורס
            </button>
          </div>
        </div>

        {/* Subjects List */}
        <div className="flex flex-wrap gap-3 mt-4">
          {subjects.map(subject => (
            <div key={subject.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium ${subject.color}`}>
              <span>{subject.name}</span>
              <button onClick={() => handleDeleteSubject(subject.id)} className="opacity-60 hover:opacity-100 hover:text-red-600">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {subjects.length === 0 && (
            <span className="text-slate-400 text-sm italic">עדיין לא הוגדרו קורסים...</span>
          )}
        </div>
      </div>

      {/* SECTION 2: Schedule */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative">
        <h2 className="text-xl font-bold mb-4 text-slate-800 flex items-center gap-2">
          <Clock className="text-indigo-600" />
          שיבוץ במערכת השעות
        </h2>
        
        {subjects.length === 0 ? (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center rounded-2xl">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center border border-slate-200">
              <p className="text-slate-700 font-medium">יש להוסיף קורסים תחילה</p>
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 items-end">
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-slate-600 mb-1">בחר קורס</label>
            <select
              value={newCourse.subjectId || ''}
              onChange={e => setNewCourse({ ...newCourse, subjectId: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
            >
              <option value="">בחר מהרשימה...</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-slate-600 mb-1">סוג</label>
            <select
              value={newCourse.type}
              onChange={e => setNewCourse({ ...newCourse, type: e.target.value as any })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
            >
              {types.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          
          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-slate-600 mb-1">יום</label>
            <select
              value={newCourse.day}
              onChange={e => setNewCourse({ ...newCourse, day: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none bg-white"
            >
              {days.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>

          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-slate-600 mb-1">התחלה</label>
            <input
              type="time"
              value={newCourse.startTime}
              onChange={e => setNewCourse({ ...newCourse, startTime: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none"
            />
          </div>

          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-slate-600 mb-1">סיום</label>
            <input
              type="time"
              value={newCourse.endTime}
              onChange={e => setNewCourse({ ...newCourse, endTime: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg outline-none"
            />
          </div>

          <div className="lg:col-span-1">
            <button
              onClick={handleAddCourse}
              disabled={!newCourse.subjectId}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={20} /> שייך
            </button>
          </div>
        </div>
         <div className="mt-4">
             <label className="block text-sm font-medium text-slate-600 mb-1">מיקום (אופציונלי)</label>
            <input
              type="text"
              value={newCourse.location || ''}
              onChange={e => setNewCourse({ ...newCourse, location: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="חדר 302 / בניין דן"
            />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.sort((a, b) => {
          const dayDiff = dayOrder[a.day] - dayOrder[b.day];
          if (dayDiff !== 0) return dayDiff;
          return a.startTime.localeCompare(b.startTime);
        }).map(course => {
          const subject = getSubject(course.subjectId);
          if (!subject) return null; // Should handle this cleaner
          
          return (
            <div 
              key={course.id} 
              className={`p-4 rounded-xl border shadow-sm flex justify-between items-start transition-shadow ${subject.color}`}
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                   <span className="bg-white/80 text-slate-700 text-xs px-2 py-0.5 rounded border border-slate-200 font-medium">
                    {dayMap[course.day]}
                  </span>
                  <span className="bg-white/60 text-slate-800 text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                     {getTypeIcon(course.type)}
                     {getTypeLabel(course.type)}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{subject.name}</h3>
                <div className="flex items-center gap-4 text-sm text-slate-700 mt-2 opacity-90">
                  <span className="flex items-center gap-1"><Clock size={14}/> {course.startTime} - {course.endTime}</span>
                  {course.location && <span className="flex items-center gap-1"><MapPin size={14}/> {course.location}</span>}
                </div>
              </div>
              <button 
                onClick={() => handleDeleteCourse(course.id)}
                className="text-slate-500 hover:text-red-600 transition-colors p-1"
              >
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}
        {courses.length === 0 && (
          <div className="col-span-full text-center py-10 text-slate-400 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl">
            המערכת ריקה. אנא הוסף קורסים ושבץ אותם.
          </div>
        )}
      </div>
    </div>
  );
};
