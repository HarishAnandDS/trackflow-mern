const STATUS_CLASS = {
  Applied: 'badge-applied',
  Assessment: 'badge-assessment',
  Interview: 'badge-interview',
  Offer: 'badge-offer',
  Rejected: 'badge-rejected',
};

function formatDate(dateStr) {
  if (!dateStr) return 'No deadline';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function ApplicationList({ applications, onEdit, onDelete }) {
  if (applications.length === 0) {
    return (
      <div className="card empty-state">
        <p>No applications found. Add your first one using the form above.</p>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {applications.map((app) => (
        <article key={app._id} className="card app-card">
          <div className="app-card-top">
            <div>
              <h3 className="company">{app.company}</h3>
              <p className="role">{app.role}</p>
            </div>
            <span className={`badge ${STATUS_CLASS[app.status] || ''}`}>
              {app.status}
            </span>
          </div>

          <div className="app-meta">
            <span>Deadline: {formatDate(app.deadline)}</span>
            {app.salary && <span>CTC/Stipend: {app.salary}</span>}
          </div>

          {app.notes && <p className="app-notes">{app.notes}</p>}

          <div className="app-actions">
            {app.jobUrl && (
              <a
                href={app.jobUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Job Link
              </a>
            )}
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onEdit(app)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(app._id)}
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}