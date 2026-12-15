import { describe, it, expect } from "vitest";

import reducer, {
  addStudent,
  updateStudent,
  deleteStudent
} from "../features/students/studentSlice";

describe("Student Redux Reducer", () => {

  it("adds a student", () => {

    const state = reducer(
      undefined,
      addStudent({
        id: "S1",
        name: "Rahul"
      })
    );

    expect(state.items).toHaveLength(1);

  });

  it("updates a student", () => {

    let state = reducer(
      undefined,
      addStudent({
        id: "S1",
        name: "Rahul"
      })
    );

    state = reducer(
      state,
      updateStudent({
        id: "S1",
        name: "Amit"
      })
    );

    expect(state.items[0].name).toBe("Amit");

  });

  it("deletes a student", () => {

    let state = reducer(
      undefined,
      addStudent({
        id: "S1",
        name: "Rahul"
      })
    );

    state = reducer(state, deleteStudent("S1"));

    expect(state.items).toHaveLength(0);

  });

});