import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { students } from '../data/student'; // your students file

export default function Barchart() {

  // Transform students into chart data
  const chartData = Object.values(
    students.reduce((acc, student) => {
      if (!acc[student.class]) {
        acc[student.class] = { class: `Grade ${student.class}`, value: 0 };
      }
      acc[student.class].value += 1;
      return acc;
    }, {})
  );

  return (
<ResponsiveContainer width="50%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="class" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="blue" />
      </BarChart>
    </ResponsiveContainer>
  );
}