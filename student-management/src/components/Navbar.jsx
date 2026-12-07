import React from 'react';

export default function Navbar({ total }) {
  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <div className="navbar__brand">
          <span className="navbar__logo" aria-hidden="true">🎓</span>
          <div>
            <h1 className="navbar__title">Student Management</h1>
            <p className="navbar__subtitle">Registration &amp; records dashboard</p>
          </div>
        </div>
        <div className="navbar__badge" aria-label={`${total} registered students`}>
          <strong>{total}</strong>
          <span>{total === 1 ? 'Student' : 'Students'}</span>
        </div>
      </div>
    </header>
  );
}
