"use client";
import CheckBox from "../atoms/CheckBox";
import { Eye, Edit } from "@/assets/Icons/Icons";
import useUsers from "../../../features/users/hooks/useUser";
import DeteleUserbtn from "../../../features/users/components/DeleteUserbtn";

export default function UserList() {
  const { data: users, isPending, error } = useUsers();

  if (isPending) {
    return <div className="p-6 text-center text-gray-500">جاري تحميل المستخدمين...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-rose-500">حدث خطأ أثناء تحميل البيانات من السيرفر.</div>;
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden w-full">
      <div className="p-5 font-bold text-lg text-gray-900 border-b border-gray-100">
        Users List ({users?.length || 0})
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-gray-400 text-xs font-semibold uppercase tracking-wider bg-gray-50/50">
              <th className="py-3.5 px-4"><CheckBox /></th>
              <th className="py-3.5 px-4">#</th>
              <th className="py-3.5 px-4">Name</th>
              <th className="py-3.5 px-4">Email</th>
              <th className="py-3.5 px-4">Role</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Created At</th>
              <th className="py-3.5 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {users?.map((user, index) => (
              <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="py-4 px-4"><CheckBox /></td>
                <td className="py-4 px-4 text-gray-500 font-medium">{index + 1}</td>
                <td className="py-4 px-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <span className="font-semibold text-gray-900">{user.name}</span>
                </td>
                <td className="py-4 px-4 text-gray-500">{user.email}</td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-600">
                    User
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold text-emerald-600 bg-emerald-50/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Active
                  </span>
                </td>
                <td className="py-4 px-4 text-gray-500 text-xs">N/A</td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-3 text-gray-400">
                    <button className="hover:text-indigo-600 transition-colors"><Eye className="w-4 h-4" /></button>
                    <button className="hover:text-indigo-600 transition-colors"><Edit className="w-4 h-4" /></button>
                    <DeteleUserbtn id={user.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}