import { BrowserRouter, Route, Routes } from "react-router-dom";
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/dashboard.jsx';
import Students from './pages/students.jsx';
import Grade from './pages/grade.jsx';
import Attendance from './pages/attendance.jsx';


export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr' }}>
        <Sidebar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/grades" element={<Grade />} />
          <Route path="/attendance" element={<Attendance />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
