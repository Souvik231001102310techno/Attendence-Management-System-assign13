import { NavLink } from "react-router-dom";

export default function Navbar() {

  return (

    <header className="topbar">

      <div className="brand">
        Attend<span>Ease</span>
      </div>

      <nav>

        <NavLink to="/">Dashboard</NavLink>

        <NavLink to="/students">Students</NavLink>

        <NavLink to="/attendance">Attendance</NavLink>

        <NavLink to="/reports">Reports</NavLink>

      </nav>

    </header>

  );

}