import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

import {
  addStudent,
  updateStudent,
  deleteStudent
} from "../features/students/studentSlice";

export default function Students() {

  const dispatch = useDispatch();

  const students = useSelector(
    state => state.students.items
  );

  const [editing, setEditing] = useState(null);

  const [search, setSearch] = useState("");

  const [department, setDepartment] = useState("");

  const [semester, setSemester] = useState("");

  const [section, setSection] = useState("");

  const filteredStudents = students.filter(student => {

    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.id.toLowerCase().includes(search.toLowerCase());

    return (
      matchesSearch &&
      (!department || student.department === department) &&
      (!semester || student.semester === semester) &&
      (!section || student.section === section)
    );

  });

  const handleSave = (student) => {

    const duplicate = students.some(
      item => item.id === student.id &&
      (!editing || editing.id !== student.id)
    );

    if (duplicate) {

      alert("Student ID already exists.");

      return;

    }

    if (editing) {

      dispatch(updateStudent(student));

    } else {

      dispatch(addStudent(student));

    }

    setEditing(null);

  };

  const handleDelete = (id) => {

    if (window.confirm("Are you sure you want to delete this student?")) {

      dispatch(deleteStudent(id));

    }

  };

  return (

    <main className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">STUDENT MANAGEMENT</p>

          <h1>Students</h1>

          <p>Manage all registered students.</p>

        </div>

      </div>

      <StudentForm
        key={editing?.id || "new"}
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <div className="filters panel">

        <input
          placeholder="Search by ID or name"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
        >

          <option value="">All Departments</option>

          {[...new Set(students.map(s => s.department))].map(d => (

            <option key={d}>{d}</option>

          ))}

        </select>

        <select
          value={semester}
          onChange={e => setSemester(e.target.value)}
        >

          <option value="">All Semesters</option>

          {[1,2,3,4,5,6,7,8].map(n => (

            <option key={n} value={String(n)}>
              Semester {n}
            </option>

          ))}

        </select>

        <input
          placeholder="Filter by section"
          value={section}
          onChange={e => setSection(e.target.value)}
        />

      </div>

      <StudentTable
        students={filteredStudents}
        onEdit={setEditing}
        onDelete={handleDelete}
      />

    </main>

  );

}