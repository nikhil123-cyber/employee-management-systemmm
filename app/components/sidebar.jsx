
"use client";

export default function Sidebar({ active, onSelect }) {
  const itemClass = (name) =>
    `cursor-pointer hover:text-blue-700 ${
      active === name ? "font-bold text-blue-700" : ""
    }`;

  return (
    <aside className="bg-amber-200 h-full p-5">
      <h3 className="text-lg font-bold mb-6">Dashboard Menu</h3>

      <ul className="space-y-5">
        <li onClick={() => onSelect("dashboard")} className={itemClass("dashboard")}>
          Dashboard📖
        </li>
        <li onClick={() => onSelect("employees")} className={itemClass("employees")}>
          Employee👤
        </li>
        <li onClick={() => onSelect("employees")} className="cursor-pointer hover:text-blue-700">
          Add Employee 🆕🧑‍💼
        </li>
        <li className="cursor-pointer hover:text-blue-700">Settings</li>
      </ul>
    </aside>
  );
}