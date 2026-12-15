import { createSlice, nanoid } from "@reduxjs/toolkit";

const attendanceSlice = createSlice({

  name: "attendance",

  initialState: {
    records: []
  },

  reducers: {

    // Save attendance
    saveAttendance: {

      reducer(state, action) {

        const record = action.payload;

        // Check duplicate entry
        const existing = state.records.find(item =>

          item.studentId === record.studentId &&
          item.subject === record.subject &&
          item.date === record.date

        );

        if (existing) {

          // Update existing record
          existing.status = record.status;

        } else {

          // Add new record
          state.records.push(record);

        }

      },

      prepare(record) {

        return {
          payload: {
            ...record,
            id: nanoid()
          }
        };

      }

    },

    // Update attendance
    updateAttendance(state, action) {

      const index = state.records.findIndex(
        record => record.id === action.payload.id
      );

      if (index !== -1) {

        state.records[index] = action.payload;

      }

    },

    // Delete attendance
    deleteAttendance(state, action) {

      state.records = state.records.filter(
        record => record.id !== action.payload
      );

    }

  }

});

export const {
  saveAttendance,
  updateAttendance,
  deleteAttendance
} = attendanceSlice.actions;

export default attendanceSlice.reducer;