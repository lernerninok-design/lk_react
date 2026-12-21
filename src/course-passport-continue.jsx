import React from 'react';
import { createRoot } from 'react-dom/client';
import CoursePassport from './pages/CoursePassport';
import ParallelCourse from './pages/ParallelCourse';

const parallel = new URLSearchParams(window.location.search).get('course') === 'adolescent';
createRoot(document.getElementById('root')).render(parallel ? <ParallelCourse passport /> : <CoursePassport continuing />);
