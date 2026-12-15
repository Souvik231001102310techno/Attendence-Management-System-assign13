import { useState } from "react";

const emptyForm = {

  id: "",
  name: "",
  department: "",
  semester: "",
  section: "",
  email: ""

};

export default function StudentForm({
  onSave,
  editing,
  onCancel
}) {

  const [form, setForm] = useState(editing || emptyForm);

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!form.id.trim() || !form.name.trim()) {

      alert("Student ID and name are required.");

      return;

    }

    onSave(form);

    setForm(emptyForm);

  };

  return (

    <form className="panel form-grid" onSubmit={handleSubmit}>

      <h3>
        {editing ? "Update Student" : "Add New Student"}
      </h3>

      <label>
        Student ID

        <input
          name="id"
          value={form.id}
          onChange={handleChange}
          required
        />

      </label>

      <label>
        Student Name

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

      </label>

      <label>
        Department

        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        />

      </label>

      <label>
        Semester

        <select
          name="semester"
          value={form.semester}
          onChange={handleChange}
          required
        >

          <option value="">Select Semester</option>

          {[1,2,3,4,5,6,7,8].map(number => (

            <option key={number} value={String(number)}>
              Semester {number}
            </option>

          ))}

        </select>

      </label>

      <label>
        Section

        <input
          name="section"
          value={form.section}
          onChange={handleChange}
          required
        />

      </label>

      <label>
        Email

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

      </label>

      <div className="form-actions">

        <button className="primary" type="submit">

          {editing ? "Update Student" : "Add Student"}

        </button>

        {editing && (

          <button
            type="button"
            className="secondary"
            onClick={onCancel}
          >
            Cancel
          </button>

        )}

      </div>

    </form>

  );

}