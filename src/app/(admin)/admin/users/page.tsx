"use client";
import React, { useState, useEffect } from "react";
import { Mail, Phone, Trash2, Shield, Search, Filter, AlertCircle } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  joined: string;
  status: string;
  points: number;
  deleteRequested: boolean;
}

export default function UsersAdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const usersStr = localStorage.getItem('greenvibe_users');
    if (usersStr) {
      const storedUsers = JSON.parse(usersStr);
      setUsers(storedUsers.map((u: any, i: number) => ({
        id: u.id || `u_${i}`,
        name: u.name,
        email: u.email,
        phone: u.phone,
        joined: new Date(u.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        status: "Active",
        points: Math.floor(Math.random() * 1500),
        deleteRequested: false
      })));
    } else {
      setUsers([
        { id: "u_1", name: "John Doe", email: "john@email.com", phone: "+91 98999 12259", joined: "Oct 2025", status: "Active", points: 1250, deleteRequested: false },
        { id: "u_2", name: "Priya Sharma", email: "priya@gmail.com", phone: "+91 98111 22334", joined: "Jan 2026", status: "Active", points: 450, deleteRequested: true },
        { id: "u_3", name: "Rahul Verma", email: "rahul.v@outlook.com", phone: "+91 99000 11223", joined: "Mar 2026", status: "Active", points: 120, deleteRequested: false },
      ]);
    }
    setIsLoaded(true);
  }, []);

  const deleteUser = (id: string) => {
    if (confirm("Permanently delete this user and all associated data?")) {
      const updated = users.filter(u => u.id !== id);
      setUsers(updated);
      localStorage.setItem('greenvibe_users', JSON.stringify(updated));
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.phone.includes(searchQuery)
  );

  if (!isLoaded) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">User Management</h1>
           <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1 ml-1">Manage customer accounts and data deletion requests</p>
         </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
         <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search users by name, email or phone..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 text-sm font-medium focus:ring-2 focus:ring-green-100 transition-all" 
            />
         </div>
         <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-gray-900 transition-colors">
            <Filter className="w-5 h-5" />
         </button>
      </div>

      {users.some(u => u.deleteRequested) && (
        <div className="bg-red-50 p-6 rounded-[2rem] border-2 border-red-100 flex items-center gap-6 animate-pulse">
           <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600">
              <AlertCircle className="w-6 h-6" />
           </div>
           <div className="flex-1">
              <h4 className="text-sm font-black text-red-900 uppercase tracking-widest">Pending Deletion Requests</h4>
              <p className="text-xs font-bold text-red-700/70">{users.filter(u => u.deleteRequested).length} users have requested to delete their accounts.</p>
           </div>
        </div>
      )}

      {filteredUsers.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 uppercase italic mb-2">No Users Found</h3>
          <p className="text-gray-400 font-medium">Try adjusting your search query.</p>
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400">User Profile</th>
                  <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400">Activity & Loyalty</th>
                  <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400">Status</th>
                  <th className="p-6 font-black text-[10px] uppercase tracking-widest text-gray-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map(user => (
                  <tr key={user.id} className={`hover:bg-gray-50/30 transition-colors group ${user.deleteRequested ? 'bg-red-50/20' : ''}`}>
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 font-black text-lg">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-gray-900 uppercase italic tracking-tight">{user.name}</p>
                          <div className="flex flex-col gap-0.5 mt-1">
                            <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1"><Mail className="w-2.5 h-2.5" /> {user.email}</span>
                            <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1"><Phone className="w-2.5 h-2.5" /> {user.phone}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="space-y-2">
                         <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Joined:</span>
                            <span className="text-[10px] font-black text-gray-700">{user.joined}</span>
                         </div>
                         <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-[var(--color-green-vibe-primary)] uppercase tracking-widest">Points:</span>
                            <span className="text-xs font-black text-[var(--color-green-vibe-primary)]">{user.points}</span>
                         </div>
                      </div>
                    </td>
                    <td className="p-6">
                      {user.deleteRequested ? (
                        <span className="bg-red-100 text-red-700 text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border border-red-200">Deletion Requested</span>
                      ) : (
                        <span className="bg-green-100 text-green-700 text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border border-green-200">Active</span>
                      )}
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
                          <Shield className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteUser(user.id)}
                          className={`p-2.5 rounded-xl transition-all ${user.deleteRequested ? 'bg-red-600 text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600'}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}