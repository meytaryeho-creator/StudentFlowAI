import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { CourseForm } from './components/CourseForm';
import { AssignmentForm } from './components/AssignmentForm';
import { PlanDisplay } from './components/PlanDisplay';
import { CalendarView } from './components/CalendarView';
import { AppView, Course, Assignment, DailyPlan, Subject } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  
  // Subjects (The master list of courses)
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('subjects');
    return saved ? JSON.parse(saved) : [];
  });

  // Schedule Entries (The actual weekly calendar)
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('courses');
    return saved ? JSON.parse(saved) : [];
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem('assignments');
    return saved ? JSON.parse(saved) : [];
  });

  const [plans, setPlans] = useState<DailyPlan[]>(() => {
    const saved = localStorage.getItem('plans');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('plans', JSON.stringify(plans));
  }, [plans]);

  return (
    <Layout currentView={currentView} setCurrentView={setCurrentView} assignments={assignments}>
      {currentView === AppView.DASHBOARD && (
        <PlanDisplay 
          plans={plans} 
          setPlans={setPlans}
          courses={courses}
          assignments={assignments}
          subjects={subjects}
        />
      )}
      {currentView === AppView.CALENDAR && (
        <CalendarView courses={courses} assignments={assignments} subjects={subjects} />
      )}
      {currentView === AppView.SCHEDULE && (
        <CourseForm 
          courses={courses} 
          setCourses={setCourses} 
          subjects={subjects} 
          setSubjects={setSubjects} 
        />
      )}
      {currentView === AppView.ASSIGNMENTS && (
        <AssignmentForm 
          assignments={assignments} 
          setAssignments={setAssignments}
          subjects={subjects}
        />
      )}
    </Layout>
  );
}

export default App;
