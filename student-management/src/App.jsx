import React, { useCallback, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import SearchBar from './components/SearchBar.jsx';
import Toast from './components/Toast.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import useLocalStorage from './hooks/useLocalStorage.js';
import { SAMPLE_STUDENTS, STORAGE_KEY } from './constants.js';

const createId = () =>
  `s-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export default function App() {
  const [students, setStudents] = useLocalStorage(STORAGE_KEY, SAMPLE_STUDENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type, key: Date.now() });
  const closeToast = useCallback(() => setToast(null), []);

  const filteredStudents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return students;
    return students.filter((s) =>
      [s.fullName, s.rollNumber, s.email, s.department].some((field) =>
        field.toLowerCase().includes(term)
      )
    );
  }, [students, searchTerm]);

  const handleSubmit = (values) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudent.id ? { ...s, ...values } : s))
      );
      setEditingStudent(null);
      showToast(`${values.fullName} was updated successfully.`);
    } else {
      setStudents((prev) => [{ id: createId(), ...values }, ...prev]);
      showToast(`${values.fullName} was registered successfully.`);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmDelete = () => {
    if (!studentToDelete) return;
    setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
    if (editingStudent && editingStudent.id === studentToDelete.id) {
      setEditingStudent(null);
    }
    showToast(`${studentToDelete.fullName} was deleted.`, 'danger');
    setStudentToDelete(null);
  };

  return (
    <div className="app">
      <Navbar total={students.length} />

      <main className="container layout">
        <aside className="layout__form">
          <StudentForm
            students={students}
            editingStudent={editingStudent}
            onSubmit={handleSubmit}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </aside>

        <section className="layout__list card" aria-labelledby="list-title">
          <div className="card__header">
            <h2 id="list-title">Registered Students</h2>
          </div>
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            resultCount={filteredStudents.length}
            total={students.length}
          />
          <StudentList
            students={filteredStudents}
            totalCount={students.length}
            searchTerm={searchTerm}
            editingId={editingStudent ? editingStudent.id : null}
            onEdit={handleEdit}
            onDelete={setStudentToDelete}
            onClearSearch={() => setSearchTerm('')}
          />
        </section>
      </main>

      <footer className="footer">
        <p>Student Management App · Built with React &amp; Vite</p>
      </footer>

      <ConfirmDialog
        student={studentToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={() => setStudentToDelete(null)}
      />
      <Toast key={toast ? toast.key : 'none'} toast={toast} onClose={closeToast} />
    </div>
  );
}
