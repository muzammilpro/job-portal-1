// "use client";

// import Link from "next/link";
// import { useSession, signIn, signOut } from "next-auth/react";
// import { Menu, User, LogOut } from "lucide-react";
// import { useState } from "react";

// export default function Navbar() {
//   const { data: session } = useSession();
//   const [isOpen, setIsOpen] = useState(false);

//   const {data} = useSession()
//   console.log("session=>", data)

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo */}
//           <Link href="/" className="text-xl font-bold text-blue-600">
//             JobPortal
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center gap-6">
//             <Link href="/jobs" className="hover:text-blue-600">
//               Jobs
//             </Link>
//             <Link href="/dashboard" className="hover:text-blue-600">
//               Dashboard
//             </Link>
//             {!session && (
//               <button
//                 onClick={() => signIn("google")}
//                 className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
//               >
//                 Sign In
//               </button>
//             )}
//             {session && (
//               <div className="flex items-center gap-2">
//                 <img
//                   src={session.user.image}
//                   alt="User"
//                   className="w-8 h-8 rounded-full"
//                 />
//                 <span>{session.user.name}</span>
//                 <button
//                   onClick={() => signOut({ callbackUrl: "/" })}
//                   className="ml-2 text-red-500 hover:text-red-700"
//                 >
//                   <LogOut size={16} />
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button onClick={() => setIsOpen(!isOpen)}>
//               <Menu size={24} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white shadow-md">
//           <Link href="/jobs" className="block px-4 py-2 hover:bg-gray-100">
//             Jobs
//           </Link>
//           <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100">
//             Dashboard
//           </Link>
//           {!session && (
//             <button
//               onClick={() => signIn("google")}
//               className="w-full text-left px-4 py-2 hover:bg-gray-100"
//             >
//               Sign In
//             </button>
//           )}
//           {session && (
//             <div className="flex items-center gap-2 px-4 py-2">
//               <img
//                 src={session.user.image}
//                 alt="User"
//                 className="w-8 h-8 rounded-full"
//               />
//               <span>{session.user.name}</span>
//               <button
//                 onClick={() => localStorage.removeItem(session)}
//                 className="ml-auto text-red-500 hover:text-red-700"
//               >
//                 <LogOut size={16} />
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// }



"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { Menu, LogOut } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  // // Sign out handler
  // const handleSignOut = () => {
  //   // Remove any stored tokens or user info in localStorage
  //   localStorage.removeItem("next-auth.session-token");
  //   localStorage.removeItem("user"); // if you stored user data separately

  //   // Sign out from NextAuth
  //   signOut({ callbackUrl: "/" });
  // };


  const handleSignOut = async () => {
    // Remove local storage session if any
    localStorage.removeItem("next-auth.session-token");
    localStorage.removeItem("user"); // remove your custom user info if stored

    // Sign out from NextAuth
    await signOut({ redirect: true, callbackUrl: "/" });
  };



  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            JobPortal
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/jobs" className="hover:text-blue-600">
              Jobs
            </Link>
            <Link href="/dashboard" className="hover:text-blue-600">
              Dashboard
            </Link>
            {!session && (
              <button
                onClick={() => signIn("google")}
                className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
              >
                Sign In
              </button>
            )}
            {session && (
              <div className="flex items-center gap-2">
                <img
                  src={session.user.image}
                  alt="User"
                  className="w-8 h-8 rounded-full"
                />
                <span>{session.user.name}</span>
                <button
                  onClick={handleSignOut}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  <LogOut size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <Link href="/jobs" className="block px-4 py-2 hover:bg-gray-100">
            Jobs
          </Link>
          <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100">
            Dashboard
          </Link>
          {!session && (
            <button
              onClick={() => signIn("google")}
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Sign In
            </button>
          )}
          {session && (
            <div className="flex items-center gap-2 px-4 py-2">
              <img
                src={session.user.image}
                alt="User"
                className="w-8 h-8 rounded-full"
              />
              <span>{session.user.name}</span>
              <button
                onClick={handleSignOut}
                className="ml-auto text-red-500 hover:text-red-700"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
