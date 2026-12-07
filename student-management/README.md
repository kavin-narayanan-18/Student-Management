# 🎓 Student Registration & Management App

A clean, responsive **Student Registration & Management** application built with **React 18** and **Vite**. Register students, search and filter records in real time, edit or delete entries, and keep everything persisted in the browser with `localStorage` — no backend required.

> Replace the placeholders below with your own screenshots after running the app.

## 📸 Screenshots

| Desktop | Mobile |
| ------- | ------ |
| ![Desktop view](./screenshots/desktop.png) | ![Mobile view](./screenshots/mobile.png) |

| Validation | Delete confirmation |
| ---------- | ------------------- |
| ![Form validation](./screenshots/validation.png) | ![Delete confirmation](./screenshots/delete-confirm.png) |

## ✨ Features

- **Student registration form** — Full Name, Roll Number / Student ID, Email, Phone Number, Course / Department, Year / Semester
- **Responsive display** — data table on desktop/tablet, card grid on mobile, with friendly empty states
- **Real-time search** — filter by name, roll number, email, or department
- **Edit & delete** — edit by populating the form; delete with a confirmation dialog
- **Local persistence** — records saved in `localStorage`; 4 realistic sample students seeded on first load
- **Form validation with inline errors**
  - Required fields
  - Valid email format
  - Exactly 10-digit phone number
  - Duplicate Roll Number / ID prevention (case-insensitive)
- **Success notifications** — toast messages on add, update and delete
- **Accessible UI** — labelled inputs, ARIA roles, keyboard support (Esc closes dialog)

## 🛠 Tech Stack

- [React 18](https://react.dev/) (functional components + hooks)
- [Vite 5](https://vitejs.dev/)
- Plain modern CSS (custom properties, grid, flexbox, media queries)
- Browser `localStorage` for persistence

## 📁 Project Structure

```
student-management/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── constants.js            # departments, years, sample data
    ├── index.css
    ├── hooks/
    │   └── useLocalStorage.js  # state mirrored to localStorage
    ├── utils/
    │   └── validation.js       # form validation rules
    └── components/
        ├── Navbar.jsx
        ├── StudentForm.jsx
        ├── StudentList.jsx
        ├── StudentCard.jsx
        ├── SearchBar.jsx
        ├── ConfirmDialog.jsx
        └── Toast.jsx
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/student-management.git
cd student-management

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the URL printed in the terminal (usually <http://localhost:5173>).

### Production build

```bash
npm run build     # outputs to /dist
npm run preview   # preview the production build locally
```

## 🧪 Validation Rules

| Field | Rule |
| ----- | ---- |
| Full Name | Required, at least 2 characters |
| Roll Number | Required, must be unique |
| Email | Required, valid format |
| Phone | Required, exactly 10 digits |
| Department | Required |
| Year / Semester | Required |

## 🔄 Resetting Data

Data lives under the `student-management:students` key in `localStorage`. To restore the sample data, open DevTools → Application → Local Storage, delete that key, and refresh.

## 🗺 Possible Improvements

- Sorting and pagination
- Export to CSV
- Backend integration (REST / Firebase)
- Unit tests with Vitest + React Testing Library

## 📄 License

Released under the [MIT License](https://opensource.org/licenses/MIT).
