import { students } from '../data/student.js';
import Barchart from '../components/barchart.jsx';

export default function Attendance() {
  const attendanceData = students.map(s => ({ class: s.class, attendance: s.attendance }));

  return (
    <div className="page">
      <h1>ATTENDANCE</h1>
      <Barchart data={attendanceData} xKey="class" yKey="attendance" />
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>Attendance</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.class}</td>
              <td>{s.attendance}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

