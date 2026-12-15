import { createSelector } from "@reduxjs/toolkit";

// Get all attendance records
export const selectAllAttendance = (state) =>
  state.attendance.records;

// Get attendance by date
export const selectAttendanceByDate = createSelector(

  [
    selectAllAttendance,
    (_, date) => date
  ],

  (records, date) => {

    return records.filter(
      record => record.date === date
    );

  }

);

// Get attendance by student
export const selectAttendanceByStudent = createSelector(

  [
    selectAllAttendance,
    (_, studentId) => studentId
  ],

  (records, studentId) => {

    return records.filter(
      record => record.studentId === studentId
    );

  }

);

// Filter attendance reports
export const selectFilteredAttendance = createSelector(

  [
    selectAllAttendance,
    (_, filters) => filters
  ],

  (records, filters) => {

    return records.filter(record => {

      return (

        (!filters.studentId ||
          record.studentId === filters.studentId) &&

        (!filters.subject ||
          record.subject === filters.subject) &&

        (!filters.from ||
          record.date >= filters.from) &&

        (!filters.to ||
          record.date <= filters.to)

      );

    });

  }

);