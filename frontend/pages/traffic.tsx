import { useQuery, gql } from '@apollo/client';
import Layout from '../components/Layout';

const ZONES = gql`
  query { zones { id name coordinates density level updatedAt } congestedZones { id name level density } }
`;

export default function TrafficPage() {
  const { data, loading } = useQuery(ZONES, { pollInterval: 10000 });

  const levelColors: Record<string, string> = {
    HIGH: 'bg-red-100 text-red-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    LOW: 'bg-green-100 text-green-800',
  };

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Traffic Monitoring</h1>
        {!loading && data?.congestedZones?.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <h2 className="font-semibold text-red-700 mb-2">🚨 Congested Zones</h2>
            <div className="flex flex-wrap gap-2">
              {data.congestedZones.map((z: any) => (
                <span key={z.id} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">{z.name} ({Math.round(z.density * 100)}%)</span>
              ))}
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading ? (
            <div className="col-span-3 text-center py-8 text-gray-500">Loading...</div>
          ) : (data?.zones || []).map((zone: any) => (
            <div key={zone.id} className="bg-white rounded-xl shadow p-5">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-gray-900">{zone.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${levelColors[zone.level]}`}>{zone.level}</span>
              </div>
              <div className="mt-2">
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>Density</span>
                  <span>{Math.round(zone.density * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${zone.level === 'HIGH' ? 'bg-red-500' : zone.level === 'MEDIUM' ? 'bg-yellow-500' : 'bg-green-500'}`}
                    style={{ width: `${zone.density * 100}%` }}
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">Updated: {new Date(zone.updatedAt).toLocaleTimeString()}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
