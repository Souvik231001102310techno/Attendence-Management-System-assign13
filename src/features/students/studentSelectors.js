import { createSelector } from "@reduxjs/toolkit";

// Get all students
export const selectAllStudents = (state) =>
  state.students.items;

// Get student by ID
export const selectStudentById = (state, id) =>
  state.students.items.find(
    student => student.id === id
  );

// Filter students
export const selectFilteredStudents = createSelector(

  [
    selectAllStudents,

    (_, filters) => filters
  ],

  (students, filters) => {

    return students.filter(student => {

      const search = (filters.search || "").toLowerCase();

      const matchesSearch =
        !search ||
        student.name.toLowerCase().includes(search) ||
        student.id.toLowerCase().includes(search);

      const matchesDepartment =
        !filters.department ||
        student.department === filters.department;

      const matchesSemester =
        !filters.semester ||
        student.semester === String(filters.semester);

      const matchesSection =
        !filters.section ||
        student.section === filters.section;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesSemester &&
        matchesSection
      );

    });

  }

);