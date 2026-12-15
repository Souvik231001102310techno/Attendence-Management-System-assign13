export function exportToCSV(records, students) {

  const headers = [
    "Student ID",
    "Student Name",
    "Department",
    "Semester",
    "Section",
    "Subject",
    "Date",
    "Status"
  ];

  const rows = records.map(record => {

    const student = students.find(
      item => item.id === record.studentId
    );

    return [

      record.studentId,

      student?.name || "Unknown",

      student?.department || "",

      student?.semester || "",

      student?.section || "",

      record.subject,

      record.date,

      record.status

    ];

  });

  const escapeCSV = value =>
    '"' + String(value ?? "").replaceAll('"', '""') + '"';

  const csvContent = [

    headers.map(escapeCSV).join(","),

    ...rows.map(row =>
      row.map(escapeCSV).join(",")
    )

  ].join("\n");

  const blob = new Blob(
    [csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "attendance-report.csv";

  link.click();

  URL.revokeObjectURL(url);

}