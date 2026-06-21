import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../components/pages/login/login';
//import mainStudent from '../components/pages/mainStudent/mainStudent.tsx';
// import TeacherDashboard from '../pages/Teacher/TeacherDashboard';

export const Router = () => {
  return (
    <Routes>
      {/* Главная страница (редирект на авторизацию) */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* Авторизация */}
      <Route path="/login" element={<Login />} />
      
      {/* Студент */}
      {/* <Route path="/student/dashboard" element={<mainStudent />} /> */}
      
      {/* Преподаватель */}
      {/* <Route path="/teacher/dashboard" element={<TeacherDashboard />} /> */}
      
      {/* 404 - если страница не найдена */}
      {/* <Route path="*" element={<Navigate to="/login" replace />} /> */}
    </Routes>
  );
};