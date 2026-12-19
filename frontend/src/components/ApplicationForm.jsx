import { useState, useEffect } from 'react';

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

const INITIAL_STATE = {
  company: '',
  role: '',
  status: 'Applied',
  deadline: '',
  salary: '',
  jobUrl: '',
  notes: '',
};

export default function ApplicationForm({ onSubmit, editingApp, onCancel }) {
  const [form, setForm] = useState(INITIAL_STATE);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingApp) {
      setForm({
        company: editingApp.company || '',
        role: editingApp.role || '',
        status: editingApp.status || 'Applied',
        deadline: editingApp.deadline ? editingApp.deadline.slice(0, 10) : '',
        salary: editingApp.salary || '',
        jobUrl: editingApp.jobUrl || '',
        notes: editingApp.notes || '',
      });
    } else {
      setForm(INITIAL_STATE);
    }
    setError('');
  }, [editingApp]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company name and role title are required.');
      return;
    }
    setError('');
    await onSubmit({
      ...form,
      deadline: form.deadline || null,
    });
    if (!editingApp) {
      setForm(INITIAL_STATE);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{editingApp ? 'Edit Application' : 'Add New Application'}</h2>
        {editingApp && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      {error && <p className="error-banner">{error}</p>}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="company">Company *</label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="e.g. Frigga Cloud Labs"
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="role">Role *</label>
          <input
            id="role"
            name="role"
            type="text"
            placeholder="e.g. Software Developer Intern"
            value={form.role}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="deadline">Deadline</label>
          <input
            id="deadline"
            name="deadline"
            type="date"
            value={form.deadline}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="salary">Stipend / CTC</label>
          <input
            id="salary"
            name="salary"
            type="text"
            placeholder="e.g. 6-8 LPA"
            value={form.salary}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="jobUrl">Job URL</label>
          <input
            id="jobUrl"
            name="jobUrl"
            type="url"
            placeholder="https://..."
            value={form.jobUrl}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          rows="2"
          placeholder="Interview rounds, referral contact, assessment link..."
          value={form.notes}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        {editingApp ? 'Save Changes' : 'Add Application'}
      </button>
    </form>
  );
}