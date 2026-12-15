import { useState } from "react";

export default function AttendanceForm({
  students,
  onSave
}) {

  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [subject, setSubject] = useState("");

  const [statuses, setStatuses] = useState({});

  const options = [

    "Present",
    "Absent",
    "Late",
    "Internship Placed",
    "Official Engagement"

  ];

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!subject.trim()) {

      alert("Please enter a subject.");

      return;

    }

    if (!students.length) {

      alert("Please add students first.");

      return;

    }

    students.forEach(student => {

      onSave({

        studentId: student.id,

        subject,

        date,

        status: statuses[student.id] || "Present"

      });

    });

    alert("Attendance saved successfully!");

  };

  return (

    <form className="panel" onSubmit={handleSubmit}>

      <div className="form-grid compact">

        <label>

          Attendance Date

          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            required
          />

        </label>

        <label>

          Subject

          <input
            value={subject}
            onChange={e => setSubject(e.target.value)}
            placeholder="Enter subject"
            required
          />

        </label>

      </div>

      <h3>Mark Student Attendance</h3>

      <div className="table-wrap">

        <table>

          <thead>

            <tr>

              <th>Student ID</th>

              <th>Student Name</th>

              <th>Attendance Status</th>

            </tr>

          </thead>

          <tbody>

            {students.map(student => (

              <tr key={student.id}>

                <td>{student.id}</td>

                <td>{student.name}</td>

                <td>

                  <select
                    value={statuses[student.id] || "Present"}
                    onChange={e => setStatuses({

                      ...statuses,

                      [student.id]: e.target.value

                    })}
                  >

                    {options.map(option => (

                      <option key={option} value={option}>
                        {option}
                      </option>

                    ))}

                  </select>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <button className="primary top-gap" type="submit">

        Save Attendance

      </button>

    </form>

  );

}