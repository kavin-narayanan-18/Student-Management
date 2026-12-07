import React from 'react';
import StudentCard from './StudentCard.jsx';

export default function StudentList({
  students,
  totalCount,
  searchTerm,
  editingId,
  onEdit,
  onDelete,
  onClearSearch,
}) {
  if (totalCount === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">📭</div>
        <h3>No students registered yet</h3>
        <p>Use the form to add your first student record.</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">🔎</div>
        <h3>No matching students</h3>
        <p>
          Nothing matches &ldquo;{searchTerm}&rdquo;. Try a different name, roll number, email or department.
        </p>
        <button type="button" className="btn btn--outline" onClick={onClearSearch}>
          Clear search
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Desktop / tablet: table */}
      <div className="table-wrap">
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No.</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Year</th>
              <th className="th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className={s.id === editingId ? 'row--editing' : ''}>
                <td data-label="Name"><strong>{s.fullName}</strong></td>
                <td data-label="Roll No.">{s.rollNumber}</td>
                <td data-label="Email">{s.email}</td>
                <td data-label="Phone">{s.phone}</td>
                <td data-label="Department">{s.department}</td>
                <td data-label="Year">{s.year}</td>
                <td className="td-actions">
                  <button type="button" className="btn btn--small btn--outline" onClick={() => onEdit(s)}>
                    Edit
                  </button>
                  <button type="button" className="btn btn--small btn--danger" onClick={() => onDelete(s)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: card grid */}
      <div className="card-grid">
        {students.map((s) => (
          <StudentCard
            key={s.id}
            student={s}
            isEditing={s.id === editingId}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}
