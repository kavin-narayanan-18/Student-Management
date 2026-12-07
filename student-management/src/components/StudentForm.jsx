import React, { useEffect, useState } from 'react';
import { DEPARTMENTS, YEARS } from '../constants.js';
import { validateStudent } from '../utils/validation.js';

const EMPTY_FORM = {
  fullName: '',
  rollNumber: '',
  email: '',
  phone: '',
  department: '',
  year: '',
};

function Field({ label, name, error, children }) {
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={name}>
        {label} <span className="field__required">*</span>
      </label>
      {children}
      {error && (
        <p className="field__error" id={`${name}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function StudentForm({ students, editingStudent, onSubmit, onCancelEdit }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditing = Boolean(editingStudent);

  // Populate the form when a student is selected for editing, reset otherwise.
  useEffect(() => {
    if (editingStudent) {
      const { id, ...rest } = editingStudent;
      setValues({ ...EMPTY_FORM, ...rest });
    } else {
      setValues(EMPTY_FORM);
    }
    setErrors({});
    setTouched({});
  }, [editingStudent]);

  const runValidation = (nextValues) =>
    validateStudent(nextValues, students, editingStudent ? editingStudent.id : null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value };
    setValues(next);
    // Re-validate live only for fields the user has already interacted with.
    if (touched[name]) {
      setErrors(runValidation(next));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(runValidation(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = runValidation(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      rollNumber: true,
      email: true,
      phone: true,
      department: true,
      year: true,
    });
    if (Object.keys(validationErrors).length > 0) return;

    onSubmit({
      ...values,
      fullName: values.fullName.trim(),
      rollNumber: values.rollNumber.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    });
    if (!isEditing) {
      setValues(EMPTY_FORM);
      setErrors({});
      setTouched({});
    }
  };

  const visibleError = (name) => (touched[name] ? errors[name] : undefined);

  return (
    <section className="card form-card" aria-labelledby="form-title">
      <div className="card__header">
        <h2 id="form-title">{isEditing ? 'Edit Student' : 'Register Student'}</h2>
        {isEditing && <span className="chip chip--edit">Editing</span>}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <Field label="Full Name" name="fullName" error={visibleError('fullName')}>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="e.g. Aarav Sharma"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('fullName'))}
            autoComplete="name"
          />
        </Field>

        <Field label="Roll Number / Student ID" name="rollNumber" error={visibleError('rollNumber')}>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g. CS2021001"
            value={values.rollNumber}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('rollNumber'))}
          />
        </Field>

        <Field label="Email" name="email" error={visibleError('email')}>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('email'))}
            autoComplete="email"
          />
        </Field>

        <Field label="Phone Number" name="phone" error={visibleError('phone')}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile number"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(visibleError('phone'))}
            autoComplete="tel"
          />
        </Field>

        <div className="field-row">
          <Field label="Course / Department" name="department" error={visibleError('department')}>
            <select
              id="department"
              name="department"
              value={values.department}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('department'))}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </Field>

          <Field label="Year / Semester" name="year" error={visibleError('year')}>
            <select
              id="year"
              name="year"
              value={values.year}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('year'))}
            >
              <option value="">Select year</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            {isEditing ? 'Update Student' : 'Add Student'}
          </button>
          {isEditing && (
            <button type="button" className="btn btn--ghost" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
