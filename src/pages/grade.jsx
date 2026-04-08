import { students } from '../data/student.js';
import Barchart from '../components/barchart.jsx';

export default function Grade() {
  const gradeData = students.reduce((acc, s) => {
    const grade = s.grade.trim();
    acc[grade] = (acc[grade] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="page">
      <h1>GRADES</h1>
      <Barchart data={Object.entries(gradeData).map(([grade, count]) => ({ grade, count }))} />
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>ID</th>
            <th>Class</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.id}</td>
              <td>{s.class}</td>
              <td><strong>{s.grade}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

