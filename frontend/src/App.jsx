import { useEffect, useState } from 'react';
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from './services/api';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';

const FILTER_STATUSES = ['All', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [editingApp, setEditingApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const { data } = await getApplications(params);
      setApplications(data);
    } catch {
      setError('Could not load applications. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [statusFilter, search]);

  const handleSubmit = async (formData) => {
    try {
      setError('');
      if (editingApp) {
        await updateApplication(editingApp._id, formData);
        setEditingApp(null);
      } else {
        await createApplication(formData);
      }
      await fetchApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save application.');
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await deleteApplication(id);
      if (editingApp?._id === id) setEditingApp(null);
      await fetchApplications();
    } catch {
      setError('Failed to delete application.');
    }
  };

  return (
    <div className="container">
      <header className="hero">
        <h1>TrackFlow</h1>
        <p>Smart Internship &amp; Job Application Tracker</p>
      </header>

      {error && <p className="error-banner">{error}</p>}

      <ApplicationForm
        onSubmit={handleSubmit}
        editingApp={editingApp}
        onCancel={() => setEditingApp(null)}
      />

      <section className="toolbar">
        <div className="filters">
          {FILTER_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              className={`chip ${statusFilter === status ? 'active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {loading ? (
        <p className="loading-text">Loading applications...</p>
      ) : (
        <ApplicationList
          applications={applications}
          onEdit={(app) => setEditingApp(app)}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}