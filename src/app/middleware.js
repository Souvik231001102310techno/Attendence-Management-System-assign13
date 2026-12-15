export const attendanceLogger = (store) => (next) => (action) => {

  const result = next(action);

  if (
    action.type.startsWith("students/") ||
    action.type.startsWith("attendance/")
  ) {
    console.log("Redux Action:", action.type);
  }

  return result;
};