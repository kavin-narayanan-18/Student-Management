const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\d{10}$/;

/**
 * Validates a student form object.
 * @param {object} values - current form values
 * @param {Array} students - existing students (for duplicate check)
 * @param {string|null} editingId - id of the student being edited (excluded from duplicate check)
 * @returns {object} map of field -> error message (empty when valid)
 */
export function validateStudent(values, students, editingId = null) {
  const errors = {};

  const fullName = values.fullName.trim();
  const rollNumber = values.rollNumber.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!rollNumber) {
    errors.rollNumber = 'Roll number is required.';
  } else {
    const duplicate = students.some(
      (s) =>
        s.id !== editingId &&
        s.rollNumber.trim().toLowerCase() === rollNumber.toLowerCase()
    );
    if (duplicate) {
      errors.rollNumber = 'This roll number is already registered.';
    }
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Phone number must be exactly 10 digits.';
  }

  if (!values.department) {
    errors.department = 'Please select a course/department.';
  }

  if (!values.year) {
    errors.year = 'Please select a year/semester.';
  }

  return errors;
}
