import React, { useEffect, useState } from 'react';
import Layout from '../../components/layout/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { getAdminJobs } from '../../utils/api';
const ManageJobs = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const loadJobs = async () => {
    try {
      setLoading(true);
      const data = await getAdminJobs();
      setJobs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadJobs();
  }, []);
  return (
    <Layout role="admin" user={user}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Manage Jobs</h1>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Service</th>
                  <th className="text-left py-3 px-4">Client</th>
                  <th className="text-left py-3 px-4">Worker</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-gray-600">
                      Chargement des jobs...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-red-600">
                      {error}
                    </td>
                  </tr>
                ) : jobs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-gray-600">
                      Aucun job trouvé.
                    </td>
                  </tr>
                ) : (
                  jobs.map((j) => (
                    <tr key={j.job_id} className="border-b">
                      <td className="py-3 px-4">{j.service_name}</td>
                      <td className="py-3 px-4">{j.client_name}</td>
                      <td className="py-3 px-4">{j.worker_name || 'Non assigné'}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          j.job_status === 'completed' ? 'bg-green-100 text-green-800' :
                          j.job_status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {j.job_status}
                        </span>
                      </td>
                      <td className="py-3 px-4">{new Date(j.updated_at).toLocaleDateString()}</td>
                      <td className="py-3 px-4 space-x-2">
                        <Button size="sm" variant="secondary">View</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
};
export default ManageJobs;