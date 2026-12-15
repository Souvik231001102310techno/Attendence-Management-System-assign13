import { useDispatch, useSelector } from "react-redux";

import AttendanceForm from "../components/AttendanceForm";

import AttendanceTable from "../components/AttendanceTable";

import {
  saveAttendance
} from "../features/attendance/attendanceSlice";

export default function Attendance() {

  const dispatch = useDispatch();

  const students = useSelector(
    state => state.students.items
  );

  const records = useSelector(
    state => state.attendance.records
  );

  const handleSave = (record) => {

    dispatch(saveAttendance(record));

  };

  const sortedRecords = [...records].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  return (

    <main className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">ATTENDANCE MANAGEMENT</p>

          <h1>Attendance</h1>

          <p>Mark and manage student attendance.</p>

        </div>

      </div>

      <AttendanceForm
        students={students}
        onSave={handleSave}
      />

      <h2 className="section-title">
        Attendance Records
      </h2>

      <AttendanceTable
        records={sortedRecords}
        students={students}
      />

    </main>

  );

}