// Calculate attendance summary
export function getAttendanceSummary(records = []) {

  const summary = {

    total: records.length,

    present: 0,

    absent: 0,

    late: 0,

    internship: 0,

    official: 0,

    percentage: 0

  };

  records.forEach(record => {

    if (record.status === "Present") {

      summary.present++;

    }

    else if (record.status === "Absent") {

      summary.absent++;

    }

    else if (record.status === "Late") {

      summary.late++;

    }

    else if (record.status === "Internship Placed") {

      summary.internship++;

    }

    else if (record.status === "Official Engagement") {

      summary.official++;

    }

  });

  // All non-absent statuses count as attended
  const attended =
    summary.present +
    summary.late +
    summary.internship +
    summary.official;

  summary.percentage = summary.total
    ? Number(((attended / summary.total) * 100).toFixed(2))
    : 0;

  return summary;

}


// Calculate individual student percentage
export function getStudentPercentage(studentId, records = []) {

  const studentRecords = records.filter(
    record => record.studentId === studentId
  );

  return getAttendanceSummary(studentRecords).percentage;

}


// Check attendance below 45%
export function isBelowThreshold(
  studentId,
  records = [],
  threshold = 45
) {

  const studentRecords = records.filter(
    record => record.studentId === studentId
  );

  return (
    studentRecords.length > 0 &&
    getStudentPercentage(studentId, records) < threshold
  );

}