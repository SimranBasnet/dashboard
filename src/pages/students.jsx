import { useMemo, useState } from "react";
import { students } from '../data/student.js';

const CLASSES = ['ALL', '8', '9', '10'];

function getInitials(name) {
    return name.split('').map(w => w[0]).join('').slice(0, 2);
}

function statusBadge({ status }) {
    const map = {
        good: { label: "good", className: "badge-success" },
        pass: { label: "pass", className: "badge-warning" },
        risk: { label: "risk", className: "badge-danger" }
    };
    const { label, className } = map[status];
    return <span className={`badge ${className}`}>{label}</span>;
}

function attendanceBar({ value }) {
    const color = value >= 80 ? '#1D9E75' : value >= 65 ? '#EF9F27' : '#E24B4A';
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="bar-track">
                <div className="bar-fill" style={{ width: `${value}%`, background: color }} />
            </div>
            <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{value}%</span>
        </div>
    );
}

export default function Students() {
    const [search, setSearch] = useState('');
    const [activeClass, setActiveClass] = useState('ALL');  // Match CLASSES casing

    const filtered = useMemo(() => {
        return students.filter(s => {
            const matchClass = activeClass === 'ALL' || s.class === activeClass;
            const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                                s.id.toLowerCase().includes(search.toLowerCase());
            return matchClass && matchSearch;
        });
    }, [search, activeClass]);

    return (
        <div className="page">
            <h1>STUDENTS</h1>
            <p className="subtitle">Academic Year</p>

            <div className="toolbar">
                <input
                    type="text"
                    placeholder="search by name or ID..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <div className="">
                    {CLASSES.map(cls => (
                        <button
                            key={cls}
                            className={activeClass === cls ? 'active' : ''}
                            onClick={() => setActiveClass(cls)}
                        >
                            {cls}
                        </button>
                    ))}
                </div>
                <span className="count">{filtered.length} students</span>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>ID</th>
                        <th>Class</th>
                        <th>Attendance</th>
                        <th>Grade</th>
                        <th>Status</th>  {/* Added */}
                    </tr>
                </thead>

                <tbody>
                    {filtered.map(s => (
                        <tr key={s.id}>
                            <td>
                                <div className="name-cell">
                                    <div className="avatar">
                                        {getInitials(s.name)}
                                    </div>
                                    {s.name}
                                </div>
                            </td>
                            <td>{s.id}</td>
                            <td>{s.class}</td>
                            <td><AttendanceBar value={s.attendance} /></td>  {/* Fixed prop */}
                            <td><strong>{s.grade}</strong></td>
                            <td><StatusBadge status={s.status} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

