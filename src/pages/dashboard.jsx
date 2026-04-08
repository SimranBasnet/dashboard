import { students, stats } from '../data/student.js';
import Piechart from '../components/piechart.jsx';
import Barchart from '../components/barchart.jsx';

export default function Dashboard() {

  // Pie chart: status distribution
  const pieData = Object.values(
    students.reduce((acc, s) => {
      if (!acc[s.status]) acc[s.status] = { name: s.status, value: 0 };
      acc[s.status].value += 1;
      return acc;
    }, {})
  );

  // Bar chart: student count per class
  const barData = Object.values(
    students.reduce((acc, s) => {
      if (!acc[s.class]) acc[s.class] = { class: `Grade ${s.class}`, value: 0 };
      acc[s.class].value += 1;
      return acc;
    }, {})
  );

  return (
    <div className="page">
      <h1>DASHBOARD</h1>
      
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <span>{stats.total}</span>
        </div>
        <div className="stat-card">
          <h3>Avg Attendance</h3>
          <span>{stats.avgAttendence}%</span>
        </div>
        <div className="stat-card">
          <h3>Avg Grade</h3>
          <span>{stats.avgGrade}</span>
        </div>
        <div className="stat-card">
          <h3>At Risk</h3>
          <span>{stats.Risk}%</span>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div>
          <h3>Attendance Distribution</h3>
          <Piechart data={pieData} />
        </div>
        <div>
          <h3>Grade Distribution</h3>
          <Barchart data={barData} />
        </div>
      </div>
    </div>
  );
}