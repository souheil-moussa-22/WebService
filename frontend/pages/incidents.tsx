import { useQuery, useMutation, gql } from '@apollo/client';
import { useState } from 'react';
import Layout from '../components/Layout';

const INCIDENTS = gql`
  query Incidents($filter: FilterIncidentInput) {
    incidents(filter: $filter) { id title description type status latitude longitude createdAt }
  }
`;

const CREATE_INCIDENT = gql`
  mutation CreateIncident($input: CreateIncidentInput!) {
    createIncident(input: $input) { id title type status }
  }
`;

const UPDATE_STATUS = gql`
  mutation UpdateIncidentStatus($id: ID!, $status: String!) {
    updateIncidentStatus(id: $id, status: $status) { id status }
  }
`;

export default function IncidentsPage() {
  const { data, loading, refetch } = useQuery(INCIDENTS, { variables: { filter: {} } });
  const [createIncident] = useMutation(CREATE_INCIDENT);
  const [updateStatus] = useMutation(UPDATE_STATUS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', type: 'ACCIDENT', latitude: 0, longitude: 0 });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createIncident({ variables: { input: form } });
    setShowForm(false);
    refetch();
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    await updateStatus({ variables: { id, status } });
    refetch();
  };

  const typeColors: Record<string, string> = {
    ACCIDENT: 'bg-red-100 text-red-800',
    ROADWORK: 'bg-blue-100 text-blue-800',
    CLOSED_ROAD: 'bg-gray-100 text-gray-800',
    TRAFFIC_JAM: 'bg-yellow-100 text-yellow-800',
  };
  const statusColors: Record<string, string> = {
    REPORTED: 'bg-orange-100 text-orange-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    RESOLVED: 'bg-green-100 text-green-800',
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Incidents</h1>
          <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">+ Report Incident</button>
        </div>
        {showForm && (
          <form onSubmit={handleCreate} className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="border rounded-lg px-3 py-2 col-span-2" required />
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="border rounded-lg px-3 py-2 col-span-2" required />
              <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="border rounded-lg px-3 py-2">
                {['ACCIDENT', 'ROADWORK', 'CLOSED_ROAD', 'TRAFFIC_JAM'].map(t => <option key={t}>{t}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input type="number" placeholder="Latitude" step="any" min="-90" max="90" required onChange={e => setForm({ ...form, latitude: parseFloat(e.target.value) })} className="border rounded-lg px-3 py-2" />
                <input type="number" placeholder="Longitude" step="any" min="-180" max="180" required onChange={e => setForm({ ...form, longitude: parseFloat(e.target.value) })} className="border rounded-lg px-3 py-2" />
              </div>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg">Report</button>
          </form>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="col-span-2 text-center py-8 text-gray-500">Loading...</div>
          ) : (data?.incidents || []).map((incident: any) => (
            <div key={incident.id} className="bg-white rounded-xl shadow p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold">{incident.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${typeColors[incident.type]}`}>{incident.type}</span>
              </div>
              <p className="text-gray-500 text-sm mb-3">{incident.description}</p>
              <div className="flex justify-between items-center">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[incident.status]}`}>{incident.status}</span>
                {incident.status !== 'RESOLVED' && (
                  <button onClick={() => handleStatusUpdate(incident.id, incident.status === 'REPORTED' ? 'IN_PROGRESS' : 'RESOLVED')} className="text-blue-600 text-sm hover:underline">
                    {incident.status === 'REPORTED' ? 'Start →' : 'Resolve ✓'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
