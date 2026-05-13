import { useQuery, gql } from '@apollo/client';
import Layout from '../components/Layout';
import KPICard from '../components/KPICard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const ANALYTICS = gql`
  query {
    trafficAnalytics { total highCount mediumCount lowCount avgDensity }
    incidents(filter: {}) { id type status }
    vehicles { id status }
  }
`;

export default function Dashboard() {
  const { data, loading } = useQuery(ANALYTICS);

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    </Layout>
  );

  const analytics = data?.trafficAnalytics || {};
  const incidents = data?.incidents || [];
  const vehicles = data?.vehicles || [];

  const chartData = [
    { name: 'High', value: analytics.highCount || 0 },
    { name: 'Medium', value: analytics.mediumCount || 0 },
    { name: 'Low', value: analytics.lowCount || 0 },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Total Zones" value={analytics.total || 0} icon="🗺️" color="blue" />
          <KPICard title="Congested Zones" value={analytics.highCount || 0} icon="🚨" color="red" />
          <KPICard title="Active Vehicles" value={vehicles.filter((v: any) => v.status === 'ACTIVE').length} icon="🚗" color="green" />
          <KPICard title="Open Incidents" value={incidents.filter((i: any) => i.status === 'REPORTED').length} icon="⚠️" color="yellow" />
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Traffic Level Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Layout>
  );
}
