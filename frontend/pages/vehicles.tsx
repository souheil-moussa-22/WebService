import { useQuery, useMutation, gql } from '@apollo/client';
import { useState } from 'react';
import Layout from '../components/Layout';

const VEHICLES = gql`
  query { vehicles { id plateNumber model status createdAt } }
`;

const CREATE_VEHICLE = gql`
  mutation CreateVehicle($input: CreateVehicleInput!) {
    createVehicle(input: $input) { id plateNumber model status }
  }
`;

export default function VehiclesPage() {
  const { data, loading, refetch } = useQuery(VEHICLES);
  const [createVehicle] = useMutation(CREATE_VEHICLE);
  const [form, setForm] = useState({ plateNumber: '', model: '' });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createVehicle({ variables: { input: form } });
    setForm({ plateNumber: '', model: '' });
    setShowForm(false);
    refetch();
  };

  const statusColors: Record<string, string> = {
    ACTIVE: 'bg-green-100 text-green-800',
    INACTIVE: 'bg-gray-100 text-gray-800',
    MAINTENANCE: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Vehicles</h1>
          <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">+ Add Vehicle</button>
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="Plate Number" value={form.plateNumber} onChange={e => setForm({ ...form, plateNumber: e.target.value })} className="border rounded-lg px-3 py-2" required />
              <input placeholder="Model" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} className="border rounded-lg px-3 py-2" required />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg">Create</button>
          </form>
        )}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>{['Plate', 'Model', 'Status', 'Created'].map(h => <th key={h} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={4} className="text-center py-8 text-gray-500">Loading...</td></tr>
              ) : (data?.vehicles || []).map((v: any) => (
                <tr key={v.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono">{v.plateNumber}</td>
                  <td className="px-6 py-4">{v.model}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[v.status]}`}>{v.status}</span></td>
                  <td className="px-6 py-4 text-gray-500">{new Date(v.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
