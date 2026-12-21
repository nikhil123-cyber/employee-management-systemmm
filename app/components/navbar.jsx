"use client";
import { useRouter } from "next/navigation";
export default function Navbar() {
const router = useRouter();

async function handleLogout() {
  await fetch("/api/logout", {
    method: "POST",
  });

  router.replace("/login");
}

  return (
    <nav className="bg-blue-700 text-white p-4 shadow-md flex items-center justify-between gap-3">
    
     <h2 className="min-w-0 truncate text-base font-bold sm:text-xl">Employee Management System</h2>

      <button
  onClick={handleLogout}
  className="bg-red-500 px-4 py-2 rounded-lg  hover:bg-amber-300 cursor-pointer shrink-0"
>
  Logout
</button>
      
    </nav>
  );
}