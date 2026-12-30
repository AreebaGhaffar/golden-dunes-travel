import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateUserRoleAction, deleteUserAction } from "@/lib/actions/admin";
import { AdminHeader } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function AdminUsers() {
  const admin = await requireAdmin();
  const users = await prisma.user.findMany({ include: { _count: { select: { bookings: true } } }, orderBy: { createdAt: "asc" } });
  return (
    <div>
      <AdminHeader title="Users" />
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-navy-900/5">
        <table className="w-full text-left text-sm">
          <thead className="bg-sand-100 text-navy-900/70"><tr>{["Name", "Email", "Phone", "Bookings", "Joined", "Role", ""].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-navy-900/5">
                <td className="px-4 py-3 font-medium">{u.name}{u.id === admin.userId ? " (you)" : ""}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">{u.phone || "—"}</td>
                <td className="px-4 py-3">{u._count.bookings}</td>
                <td className="px-4 py-3">{u.createdAt.toISOString().slice(0, 10)}</td>
                <td className="px-4 py-3">
                  {u.id === admin.userId ? <span className="font-bold text-gold-600">ADMIN</span> : (
                    <form action={updateUserRoleAction} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={u.id} />
                      <select name="role" defaultValue={u.role} className="input !w-auto !py-1.5">
                        <option value="CUSTOMER">CUSTOMER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                      <button className="text-sm font-medium text-gold-600 hover:underline">Save</button>
                    </form>
                  )}
                </td>
                <td className="px-4 py-3">
                  {u.id !== admin.userId && (
                    <form action={deleteUserAction}><input type="hidden" name="id" value={u.id} /><button className="text-sm font-medium text-red-600 hover:underline">Delete</button></form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
