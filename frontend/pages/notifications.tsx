import { useQuery, useMutation, gql } from '@apollo/client';
import Layout from '../components/Layout';

const NOTIFICATIONS = gql`
  query Notifications($userId: String!) {
    notifications(userId: $userId) { id title message isRead createdAt }
  }
`;

const MARK_READ = gql`
  mutation MarkAsRead($id: ID!) {
    markAsRead(id: $id) { id isRead }
  }
`;

export default function NotificationsPage() {
  let user: { id?: string } = {};
  if (typeof window !== 'undefined') {
    try {
      user = JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      user = {};
    }
  }
  const { data, loading, refetch } = useQuery(NOTIFICATIONS, { variables: { userId: user.id || '' }, skip: !user.id });
  const [markAsRead] = useMutation(MARK_READ);

  const handleMarkRead = async (id: string) => {
    await markAsRead({ variables: { id } });
    refetch();
  };

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : (data?.notifications || []).length === 0 ? (
            <div className="text-center py-12 text-gray-400">No notifications</div>
          ) : (data?.notifications || []).map((n: any) => (
            <div key={n.id} className={`bg-white rounded-xl shadow p-5 flex justify-between items-start ${!n.isRead ? 'border-l-4 border-blue-500' : ''}`}>
              <div>
                <h3 className={`font-semibold ${!n.isRead ? 'text-blue-900' : 'text-gray-700'}`}>{n.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{n.message}</p>
                <p className="text-xs text-gray-400 mt-2">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
              {!n.isRead && (
                <button onClick={() => handleMarkRead(n.id)} className="text-blue-600 text-sm hover:underline ml-4 flex-shrink-0">Mark read</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
