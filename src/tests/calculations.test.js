import { describe, it, expect } from "vitest";

import {
  getAttendanceSummary,
  getStudentPercentage,
  isBelowThreshold
} from "../utils/calculations";

const records = [

  { studentId: "S1", status: "Present" },

  { studentId: "S1", status: "Absent" },

  { studentId: "S1", status: "Late" },

  { studentId: "S2", status: "Present" }

];

describe("Attendance Calculations", () => {

  it("calculates total attendance", () => {

    const result = getAttendanceSummary(records);

    expect(result.total).toBe(4);

    expect(result.percentage).toBe(75);

  });

  it("calculates individual attendance", () => {

    expect(
      getStudentPercentage("S1", records)
    ).toBe(66.67);

  });

  it("identifies students below threshold", () => {

    expect(
      isBelowThreshold("S1", records, 70)
    ).toBe(true);

  });

});