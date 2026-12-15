export default function StatCard({ title, value, note }) {

  return (

    <div className="stat-card">

      <span>{title}</span>

      <strong>{value}</strong>

      <small>{note}</small>

    </div>

  );

}