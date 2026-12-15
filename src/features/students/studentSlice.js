import {
  createSlice,
  createAsyncThunk,
  nanoid
} from "@reduxjs/toolkit";

// Fetch students using an API
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",

  async () => {

    // Demo API placeholder.
    // Connect your actual backend API here.

    return [];
  }
);

const studentSlice = createSlice({

  name: "students",

  initialState: {
    items: [],
    status: "idle",
    error: null
  },

  reducers: {

    // Add student
    addStudent: {

      reducer(state, action) {

        state.items.push(action.payload);

      },

      prepare(student) {

        return {
          payload: {
            ...student,
            id: student.id || nanoid()
          }
        };

      }
    },

    // Update student
    updateStudent(state, action) {

      const index = state.items.findIndex(
        student => student.id === action.payload.id
      );

      if (index !== -1) {

        state.items[index] = action.payload;

      }

    },

    // Delete student
    deleteStudent(state, action) {

      state.items = state.items.filter(
        student => student.id !== action.payload
      );

    }

  },

  // Async thunk handling
  extraReducers: (builder) => {

    builder

      .addCase(fetchStudents.pending, (state) => {

        state.status = "loading";

      })

      .addCase(fetchStudents.fulfilled, (state, action) => {

        state.status = "succeeded";

        if (action.payload.length > 0) {

          state.items = action.payload;

        }

      })

      .addCase(fetchStudents.rejected, (state, action) => {

        state.status = "failed";

        state.error = action.error.message;

      });

  }

});

export const {
  addStudent,
  updateStudent,
  deleteStudent
} = studentSlice.actions;

export default studentSlice.reducer;