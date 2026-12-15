export default function StudentTable({
  students,
  onEdit,
  onDelete
}) {

  return (

    <div className="panel table-wrap">

      <table>

        <thead>

          <tr>

            <th>Student ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Section</th>
            <th>Email</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {students.map(student => (

            <tr key={student.id}>

              <td>{student.id}</td>

              <td>{student.name}</td>

              <td>{student.department}</td>

              <td>{student.semester}</td>

              <td>{student.section}</td>

              <td>{student.email}</td>

              <td>

                <button
                  className="small secondary"
                  onClick={() => onEdit(student)}
                >
                  Edit
                </button>

                <button
                  className="small danger"
                  onClick={() => onDelete(student.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

          {students.length === 0 && (

            <tr>

              <td colSpan="7" className="empty">
                No students found.
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}