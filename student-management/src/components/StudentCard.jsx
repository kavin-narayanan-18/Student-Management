import React from 'react';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function StudentCard({ student, isEditing, onEdit, onDelete }) {
  return (
    <article className={`student-card ${isEditing ? 'student-card--editing' : ''}`}>
      <div className="student-card__top">
        <div className="avatar" aria-hidden="true">{getInitials(student.fullName)}</div>
        <div className="student-card__id">
          <h3>{student.fullName}</h3>
          <p>{student.rollNumber}</p>
        </div>
      </div>

      <dl className="student-card__details">
        <div>
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{student.phone}</dd>
        </div>
        <div>
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{student.year}</dd>
        </div>
      </dl>

      <div className="student-card__actions">
        <button type="button" className="btn btn--small btn--outline" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button type="button" className="btn btn--small btn--danger" onClick={() => onDelete(student)}>
          Delete
        </button>
      </div>
    </article>
  );
}
