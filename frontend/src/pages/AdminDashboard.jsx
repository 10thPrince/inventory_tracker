import { useEffect, useState } from 'react';
import api from '../services/api';
import ItemForm from '../components/ItemForm';

const AdminDashboard = () => {
  const [items, setItems] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState(null);

  const load = async () => {
    const [itemsRes, empRes] = await Promise.all([
      api.get('/items'),
      api.get('/employees')
    ]);
    setItems(itemsRes.data);
    setEmployees(empRes.data);
  };

  useEffect(() => {
    load().catch((err) => setMessage(err.response?.data?.message || 'Failed to load data'));
  }, []);

  const handleCreate = async (data) => {
    await api.post('/items', data);
    setSelected(null);
    await load();
  };

  const handleUpdate = async (id, data) => {
    await api.put(`/items/${id}`, data);
    setSelected(null);
    await load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    await api.delete(`/items/${id}`);
    await load();
  };

  const handleAssign = async (id, employeeId) => {
    await api.put(`/items/${id}/assign`, { employeeId });
    await load();
  };

  const handleUnassign = async (id) => {
    await api.put(`/items/${id}/unassign`);
    await load();
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="card lg:col-span-1">
        <h2 className="text-lg font-semibold mb-3">{selected ? 'Edit Item' : 'Add Item'}</h2>
        <ItemForm
          initial={selected}
          onSubmit={(payload) =>
            selected ? handleUpdate(selected.id, payload) : handleCreate(payload)
          }
        />
      </div>
      <div className="lg:col-span-2 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Inventory</h2>
          {message && <span className="text-sm text-red-600">{message}</span>}
        </div>
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500">
                  <th className="py-2">Name</th>
                  <th>Type</th>
                  <th>Serial</th>
                  <th>Status</th>
                  <th>Employee</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="py-2">{item.name}</td>
                    <td>{item.type}</td>
                    <td>{item.serialNumber}</td>
                    <td className={item.status === 'assigned' ? 'text-emerald-700' : 'text-sky-700'}>
                      {item.status}
                    </td>
                    <td>{item.employee ? item.employee.name : '-'}</td>
                    <td className="text-right space-x-2">
                      <button className="text-accent" onClick={() => setSelected(item)}>
                        Edit
                      </button>
                      {item.status === 'available' ? (
                        <AssignSelect employees={employees} onSelect={(eid) => handleAssign(item.id, eid)} />
                      ) : (
                        <button className="text-orange-600" onClick={() => handleUnassign(item.id)}>
                          Unassign
                        </button>
                      )}
                      <button className="text-red-600" onClick={() => handleDelete(item.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const AssignSelect = ({ employees, onSelect }) => {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState('');

  const submit = () => {
    if (chosen) {
      onSelect(Number(chosen));
      setChosen('');
      setOpen(false);
    }
  };

  return open ? (
    <span className="inline-flex items-center gap-1">
      <select
        className="border rounded px-2 py-1"
        value={chosen}
        onChange={(e) => setChosen(e.target.value)}
      >
        <option value="">Pick employee</option>
        {employees.map((e) => (
          <option key={e.id} value={e.id}>
            {e.name}
          </option>
        ))}
      </select>
      <button className="text-emerald-700" onClick={submit}>
        ✔
      </button>
      <button className="text-slate-500" onClick={() => setOpen(false)}>
        ✕
      </button>
    </span>
  ) : (
    <button className="text-blue-700" onClick={() => setOpen(true)}>
      Assign
    </button>
  );
};

export default AdminDashboard;