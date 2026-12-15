import { useSelector } from "react-redux";

import StatCard from "../components/StatCard";

import AttendanceChart from "../components/AttendanceChart";

import {
  getAttendanceSummary,
  isBelowThreshold
} from "../utils/calculations";

export default function Dashboard() {

  const students = useSelector(
    state => state.students.items
  );

  const records = useSelector(
    state => state.attendance.records
  );

  const summary = getAttendanceSummary(records);

  const belowThresholdStudents = students.filter(student =>
    isBelowThreshold(student.id, records, 45)
  );

  return (

    <main className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">OVERVIEW</p>

          <h1>Dashboard</h1>

          <p>Student attendance overview.</p>

        </div>

      </div>

      <section className="stats">

        <StatCard
          title="Total Students"
          value={students.length}
          note="Registered students"
        />

        <StatCard
          title="Present"
          value={summary.present}
          note="Present records"
        />

        <StatCard
          title="Absent"
          value={summary.absent}
          note="Absent records"
        />

        <StatCard
          title="Average Attendance"
          value={summary.percentage + "%"}
          note="Overall attendance"
        />

      </section>

      <section className="two-col">

        <AttendanceChart summary={summary} />

        <div className="panel">

          <h3>Students Below 45%</h3>

          {belowThresholdStudents.length > 0 ? (

            belowThresholdStudents.map(student => (

              <div className="alert-row" key={student.id}>

                <span>
                  {student.name} ({student.id})
                </span>

                <strong>
                  {getAttendanceSummary(
                    records.filter(r => r.studentId === student.id)
                  ).percentage}%
                </strong>

              </div>

            ))

          ) : (

            <p className="empty">
              No students below 45% attendance.
            </p>

          )}

        </div>

      </section>

    </main>

  );

}