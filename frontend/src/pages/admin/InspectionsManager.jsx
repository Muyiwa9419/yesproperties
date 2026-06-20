import { useEffect, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { inspectionApi } from '../../api/mockApi';
import { Empty, PageLoader, StatusBadge, Button } from '../../components/ui';
import toast from 'react-hot-toast';

export default function InspectionsManager({ agentId }) {
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInspections = () => {
    setLoading(true);
    inspectionApi.list(agentId ? { agentId } : {}).then(res => setInspections(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchInspections(); }, [agentId]);

  const handleUpdate = async (id, status) => {
    await inspectionApi.updateStatus(id, status);
    toast.success(`Inspection ${status.toLowerCase()}`);
    fetchInspections();
  };

  return (
    <div>
      <div className="mb-6">
        <p className="eyebrow mb-2">Inspections</p>
        <h1 className="font-display text-2xl font-500 text-charcoal">{agentId ? 'Your scheduled inspections' : 'All scheduled inspections'}</h1>
      </div>

      {loading ? <PageLoader /> : inspections.length === 0 ? (
        <Empty icon={CalendarCheck} title="No inspections scheduled" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead><tr>
              <th className="table-th">Client</th><th className="table-th">Property</th>
              <th className="table-th">Date & Time</th><th className="table-th">Status</th><th className="table-th"></th>
            </tr></thead>
            <tbody>
              {inspections.map(i => (
                <tr key={i.id} className="table-row">
                  <td className="table-td">
                    <p className="font-500">{i.name}</p>
                    <p className="text-xs text-charcoal/40">{i.phone}</p>
                  </td>
                  <td className="table-td">{i.propertyTitle}</td>
                  <td className="table-td font-mono">{i.date} · {i.timeSlot}</td>
                  <td className="table-td"><StatusBadge status={i.status} /></td>
                  <td className="table-td">
                    {i.status === 'PENDING' && (
                      <div className="flex gap-1.5">
                        <Button size="sm" variant="sage" onClick={() => handleUpdate(i.id, 'CONFIRMED')}>Confirm</Button>
                        <Button size="sm" variant="outline" onClick={() => handleUpdate(i.id, 'CANCELLED')}>Cancel</Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
