export default function AttendanceTable({
  records,
  students
}) {

  return (

    <div className="panel table-wrap">

      <table>

        <thead>

          <tr>

            <th>Date</th>

            <th>Student</th>

            <th>Subject</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {records.map(record => (

            <tr key={record.id}>

              <td>{record.date}</td>

              <td>

                {students.find(
                  student => student.id === record.studentId
                )?.name || record.studentId}

              </td>

              <td>{record.subject}</td>

              <td>

                <span className={
                  "status " +
                  record.status.toLowerCase().replaceAll(" ", "-")
                }>

                  {record.status}

                </span>

              </td>

            </tr>

          ))}

          {records.length === 0 && (

            <tr>

              <td colSpan="4" className="empty">
                No attendance records found.
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}