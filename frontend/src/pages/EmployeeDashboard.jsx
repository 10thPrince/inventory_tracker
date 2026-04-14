import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api
      .get('/items')
      .then((res) => {
        const mine = res.data.filter((i) => i.employee && i.employee.id === user.id);
        setItems(mine);
      })
      .catch((err) => setMessage(err.response?.data?.message || 'Failed to load'));
  }, [user]);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">My Assigned Items</h2>
        {message && <span className="text-sm text-red-600">{message}</span>}
      </div>
      {items.length === 0 ? (
        <p className="text-slate-500">No items assigned.</p>
      ) : (
        <ul className="divide-y">
          {items.map((item) => (
            <li key={item.id} className="py-3">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-500">
                    {item.type} • Serial: {item.serialNumber}
                  </p>
                </div>
                <span className="text-emerald-700 text-sm uppercase">{item.status}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EmployeeDashboard;