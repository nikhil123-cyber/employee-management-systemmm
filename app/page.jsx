"use client";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";

export default function Home() {

const router = useRouter();
const [role, setRole] = useState("");

useEffect(() => {
  async function checkSession() {
    try {
      const response = await fetch("/api/session");

      if (!response.ok) {
        router.replace("/login");
        return;
      }
      const data = await response.json();
      setRole(data.role);
      setCheckingSession(false);   
      
    } catch (error) {
      router.replace("/login");
    }
  }

  checkSession();
}, [router]);


useEffect(() => {
  async function fetchDepartments() {
    const response = await fetch("/api/departments");
    const data = await response.json();

    if (response.ok) {
      setDepartments(data.departments.map((dept) => dept.name));
    }
  }

  fetchDepartments();
}, []);


useEffect(() => {
  async function fetchEmployees() {
    const response = await fetch("/api/employees");
    const data = await response.json();

    if (response.ok) {
      setEmployees(data.employees);
    }
  }

  fetchEmployees();
}, []);

   const [employees, setEmployees]= useState([
  { id: "EMP001", name: "Rahul", department: "IT", position: "Developer" },
  { id: "EMP002", name: "Priya", department: "HR", position: "Manager" },
  { id: "EMP003", name: "Amit", department: "Finance", position: "Accountant" },
]);

   const [departments, setDepartments] = useState([]);

const newEmployee={
  id:"EMP004", name:"Nikhil", department:"fasion",position:"Designer"

};
const [name,setname]=useState("");
const [department, setDepartment] = useState("");
const [position,setPosition]=useState("")
const [search, setSearch] = useState("");
const [editingId, setEditingId] = useState("");
const [newDepartment, setNewDepartment] = useState("");
const [showNewDepartment, setShowNewDepartment] = useState(false);
const [view, setView] = useState("dashboard");
const [filterDepartment, setFilterDepartment] = useState("");
const [checkingSession, setCheckingSession] = useState(true);

const filteredEmployees = employees.filter(
  (employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()) &&
    (filterDepartment === "" || employee.department === filterDepartment)
);
if (checkingSession) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-500">Loading...</p>
    </div>
  );
}



  return (
    <div>
      <Navbar />

      <div className="flex min-h-screen">
        <div className="hidden md:block w-64 shrink-0">
          <Sidebar active={view} onSelect={setView} />
        </div>

        <main className="min-w-0 flex-1 p-4 md:p-8 bg-gray-50">
          <div className="md:hidden flex gap-2 mb-4">
  <button
    onClick={() => setView("dashboard")}
    className={`flex-1 rounded-lg p-2 ${view === "dashboard" ? "bg-blue-600 text-white" : "bg-white border"}`}
  >
    Dashboard
  </button>
  <button
    onClick={() => setView("employees")}
    className={`flex-1 rounded-lg p-2 ${view === "employees" ? "bg-blue-600 text-white" : "bg-white border"}`}
  >
    Employees
  </button>
</div>

          {view === "employees" && (
          <div className="bg-white p-6 rounded-xl shadow-md mb-8">
            
            {(role === "Admin" || role === "HR") && (

           <input type="text" placeholder="Enter name" value={name}
            onChange={(e)=>setname(e.target.value)}
            className="border p-2 rounded mr-2"/>
            )}

        {(role === "Admin" || role === "HR") && (
         <select  
  value={department}
  
  onChange={(e) => {
  const value = e.target.value;

  if (value === "ADD_NEW") {
    setShowNewDepartment(true);
    setDepartment("");
    setNewDepartment("");
  } else {
    setShowNewDepartment(false);
    setDepartment(value);
  }
}}

  className="border border-gray-300 p-2 rounded-lg mr-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <option value="">Select Department</option>
  <option value="ADD_NEW">+ Add New Department</option>

  {departments.map((dept) => (
    <option key={dept} value={dept}>
      {dept}
    </option>
  ))}
  
</select>
        )}
{showNewDepartment && (
  <input
    type="text"
    placeholder="Enter new department"
    value={newDepartment}
    onChange={(e) => setNewDepartment(e.target.value)}
    className="border p-2 rounded mr-2"
  />
)}

{showNewDepartment && (
  <button
    onClick={async () => {
     const trimmedName = newDepartment.trim();

if (!trimmedName) {
  alert("Please enter a department name.");
  return;
}

try {
  const response = await fetch("/api/departments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: trimmedName }),
  });

  const data = await response.json();

  if (!response.ok) {
    alert(data.message);
    return;
  }

  setDepartments([...departments, trimmedName]);
  setDepartment(trimmedName);
  setNewDepartment("");
  setShowNewDepartment(false);

  alert("Department added successfully!");
} catch (error) {
  alert("Something went wrong. Please try again.");
}

    }}
    className="bg-green-600 text-white p-2 rounded"
  >
    Save Department
  </button>
)}
           
           {(role === "Admin" || role === "HR") && (
          <input type="text" placeholder="Enter position"
          value={position}
          onChange={(e)=>setPosition(e.target.value)}
          className="border p-2 rounded mr-2"/>
 )}
          <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 p-2 rounded mb-4"
           />
         

{(role === "Admin" || role === "HR") &&(

          <button
          onClick={async() => {

            if (
  name.trim() === "" ||
  department === "" ||
  position.trim() === ""
) {
  alert("Please fill in all employee details.");
  return;
}
 
if (editingId !== "") {
  try {
    const response = await fetch("/api/employees", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editingId,
        name,
        department,
        position,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    const employeesResponse = await fetch("/api/employees");
    const employeesData = await employeesResponse.json();

    if (employeesResponse.ok) {
      setEmployees(employeesData.employees);
    }

    alert("Employee updated successfully!");
  } catch (error) {
    alert("Something went wrong. Please try again.");
  }
}
else {
  try {
    const response = await fetch("/api/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, department, position }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    const employeesResponse = await fetch("/api/employees");
    const employeesData = await employeesResponse.json();

    if (employeesResponse.ok) {
      setEmployees(employeesData.employees);
    }

    alert("Employee added successfully!");
  } catch (error) {
    alert("Something went wrong. Please try again.");
  }
}
  

  setname("");
setDepartment("");
setPosition("");
setEditingId("");
}}
  className="bg-blue-600 text-white p-2 rounded hover:bg-amber-400 cursor-pointer">
 {editingId !== "" ? "Save Changes" : "Add Employee"}
              
 </button> 
)}
  

 {editingId !== "" && (


  <button
    onClick={async() => {
      setEditingId("");
      setname("");
      setDepartment("");
      setPosition("");
    }}
    className="bg-gray-500 text-white px-4 py-2 rounded-lg ml-2 hover:bg-gray-600"
  >
    Cancel
  </button>
)}

  
          </div>
)}
{view === "dashboard" && (
<>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            
            Welcome to Management System
          </h1>
            <p className="text-gray-500 mb-6">Manage employees easily.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
           <div className="bg-blue-600 text-white p-5 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
            <h2>Total employees</h2>
             <p className="text-2xl font-bold">{employees.length}</p>

          </div>
           <div className="bg-green-600 text-white p-5 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
           <h2>Departments</h2>
            <p className="text-2xl font-bold">{departments.length}</p>
           </div>
            <div className="bg-amber-500 text-white p-5 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
            <h2>New Employees</h2>
            <p className="text-2xl font-bold"></p>
            </div>


          </div>
          <h2 className="text-xl font-bold mt-8 mb-4">
           Departments
          </h2>

          <div className="flex gap-3 mb-6">
          {departments.map((dept) => (
          <div key={dept} className="bg-green-100 p-3 rounded-lg">
          {dept}
          </div>
          ))}
          </div>
          </>
)}
{view === "employees" && (
<>
          <h2 className="text-xl font-bold mt-8 mb-5">
            Employee list
          </h2>
          <select
  value={filterDepartment}
  onChange={(e) => setFilterDepartment(e.target.value)}
  className="border border-gray-300 p-2 rounded-lg mb-4 w-full sm:w-auto bg-white text-gray-700"
>
  <option value="">All Departments</option>
  {departments.map((dept) => (
    <option key={dept} value={dept}>
      {dept}
    </option>
  ))}
</select>
          <div className="bg-white p-6 rounded-xl shadow-md mt-8">
            <div className="overflow-x-auto">
          <table className="w-full min-w-160 border-collapse border border-gray-300">
  <thead className="bg-gray-200">
    <tr>
      <th className="border border-gray-300 p-3 text-left font-semibold">Name</th>
      <th className="border border-gray-300 p-3 text-left font-semibold">Department</th>
      <th className="border border-gray-300 p-3 text-left font-semibold">Position</th>
      <th className="border border-gray-300 p-3 text-left font-semibold">Employee ID</th>
    
      <th className="border border-gray-300 p-3 text-left"> Actions</th>
    </tr>
  </thead>

  <tbody>
  
  {filteredEmployees.map((employee) => (
    <tr key={employee.id} className="bg-amber-300 hover:bg-gray-100">
      <td className="border border-gray-300 p-3 text-left">
        {employee.name}
      </td>

      <td className="border border-gray-300 p-3 text-left">
        {employee.department}
      </td>

      <td className="border border-gray-300 p-3 text-left">
        {employee.position}
      </td>

      <td className="border border-gray-300 p-3 text-left">
        {employee.id}
      </td>
      <td className="border border-gray-300 p-3">
        <div className="flex gap-2">
  {role === "Admin" && (        
  <button
   onClick={async () => {
  if (!confirm("Are you sure you want to delete this employee?")) {
    return;
  }

  try {
    const response = await fetch("/api/employees", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: employee.id }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    const employeesResponse = await fetch("/api/employees");
    const employeesData = await employeesResponse.json();

    if (employeesResponse.ok) {
      setEmployees(employeesData.employees);
    }

    alert("Employee deleted successfully!");
  } catch (error) {
    alert("Something went wrong. Please try again.");
  }
}}
    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300 shadow-md"
  >
    Delete
  </button>
  )}
  {(role === "Admin" || role === "HR") && (
  <button
   onClick={() => {
  setEditingId(employee.id);
  setname(employee.name);
  setDepartment(employee.department);
  setPosition(employee.position);
}}
 className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-300"
>
  Edit
</button>
 )}
</div>
</td>
    </tr>
  ))}

  </tbody>
</table>
</div>
</div>
</>
)}
        
        </main>
      </div>
    </div>
  );
}