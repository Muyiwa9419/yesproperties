import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { Empty, PageLoader } from '../../components/ui';

// Reads directly from the same localStorage-backed mock user store the
// mock auth API uses, since there's no dedicated "list users" mock endpoint.
export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('yp_users');
      setUsers(raw ? JSON.parse(raw) : []);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div>
      <div className="mb-6">
        <p className="eyebrow mb-2">Users</p>
        <h1 className="font-display text-2xl font-500 text-charcoal">Registered accounts</h1>
      </div>

      {users.length === 0 ? (
        <Empty icon={Users} title="No users found" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[480px]">
            <thead><tr><th className="table-th">Name</th><th className="table-th">Email</th><th className="table-th">Role</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="table-row">
                  <td className="table-td font-500">{u.name}</td>
                  <td className="table-td text-charcoal/60">{u.email}</td>
                  <td className="table-td"><span className="badge-charcoal">{u.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-charcoal/40 mt-4">
        This demo build stores users in browser localStorage, so this list reflects accounts created on this device only.
      </p>
    </div>
  );
}
