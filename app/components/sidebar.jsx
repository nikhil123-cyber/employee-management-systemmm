export default function Sidebar(){
    return(
<aside className="bg-amber-200 h-full p-5">
<h3 className="text-lg font-bold mb-6">Dashboard Menu</h3>
   
    <ul className="space-y-5">

        <li className="hover:text-blue-300 cursor-pointer">Dashboard📖</li>
        <li className="hover:text-blue-300 cursor-pointer">Employee👤</li>
        <li className="hover:text-blue-300 cursor-pointer">Add Employee 🆕🧑‍💼</li>
        <li className="hover:text-blue-300 cursor-pointer">Settings⚙️</li>
    </ul>
   </aside>
)}