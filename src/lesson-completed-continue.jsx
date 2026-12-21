import React from 'react';
import { createRoot } from 'react-dom/client';
import LessonCompleted from './pages/LessonCompleted';
import ParallelCourse from './pages/ParallelCourse';

const parallel = new URLSearchParams(window.location.search).get('course') === 'adolescent';
createRoot(document.getElementById('root')).render(parallel ? <ParallelCourse /> : <LessonCompleted continuing />);
