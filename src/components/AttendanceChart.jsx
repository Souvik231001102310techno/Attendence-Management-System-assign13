import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend
} from "recharts";

export default function AttendanceChart({ summary }) {

  const data = [

    { name: "Present", value: summary.present },

    { name: "Absent", value: summary.absent },

    { name: "Late", value: summary.late },

    { name: "Internship", value: summary.internship },

    { name: "Official", value: summary.official }

  ].filter(item => item.value > 0);

  const colors = [
    "#2563eb",
    "#ef4444",
    "#f59e0b",
    "#10b981",
    "#8b5cf6"
  ];

  return (

    <div className="panel chart">

      <h3>Attendance Distribution</h3>

      {data.length > 0 ? (

        <ResponsiveContainer width="100%" height={260}>

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={85}
              label
            >

              {data.map((item, index) => (

                <Cell
                  key={item.name}
                  fill={colors[index % colors.length]}
                />

              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      ) : (

        <p className="empty">
          Attendance data will appear here.
        </p>

      )}

    </div>

  );

}