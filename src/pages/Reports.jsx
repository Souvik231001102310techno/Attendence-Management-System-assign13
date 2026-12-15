import { useState } from "react";
import { useSelector } from "react-redux";

import AttendanceTable from "../components/AttendanceTable";

import { exportToCSV } from "../utils/csvExport";

import { getAttendanceSummary } from "../utils/calculations";

export default function Reports() {

  const students = useSelector(
    state => state.students.items
  );

  const records = useSelector(
    state => state.attendance.records
  );

  const [from, setFrom] = useState("");

  const [to, setTo] = useState("");

  const [studentId, setStudentId] = useState("");

  const filteredRecords = records.filter(record => {

    return (

      (!from || record.date >= from) &&

      (!to || record.date <= to) &&

      (!studentId || record.studentId === studentId)

    );

  });

  const summary = getAttendanceSummary(filteredRecords);

  return (

    <main className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">ANALYTICS</p>

          <h1>Attendance Reports</h1>

          <p>Generate and export attendance reports.</p>

        </div>

        <button
          className="primary"
          onClick={() => exportToCSV(filteredRecords, students)}
        >
          Export CSV
        </button>

      </div>

      <div className="panel filters">

        <label>

          From Date

          <input
            type="date"
            value={from}
            onChange={e => setFrom(e.target.value)}
          />

        </label>

        <label>

          To Date

          <input
            type="date"
            value={to}
            onChange={e => setTo(e.target.value)}
          />

        </label>

        <label>

          Student

          <select
            value={studentId}
            onChange={e => setStudentId(e.target.value)}
          >

            <option value="">All Students</option>

            {students.map(student => (

              <option key={student.id} value={student.id}>

                {student.name}

              </option>

            ))}

          </select>

        </label>

      </div>

      <section className="stats">

        <div className="stat-card">

          <span>Total Records</span>

          <strong>{summary.total}</strong>

        </div>

        <div className="stat-card">

          <span>Present</span>

          <strong>{summary.present}</strong>

        </div>

        <div className="stat-card">

          <span>Absent</span>

          <strong>{summary.absent}</strong>

        </div>

        <div className="stat-card">

          <span>Attendance</span>

          <strong>{summary.percentage}%</strong>

        </div>

      </section>

      <AttendanceTable
        records={filteredRecords}
        students={students}
      />

    </main>

  );

}