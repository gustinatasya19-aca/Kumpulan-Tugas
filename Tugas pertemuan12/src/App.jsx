
import React, { Component, useState } from "react";

import MentorCard from "./components/MentorCard";
import SessionTimer from "./components/SessionTimer";
import CustomButton from "./components/CustomButton";

import "./App.css";

// ======================================
// CLASS COMPONENT
// Komponen salam sederhana
// ======================================

class Greeting extends Component {
  render() {
    return (
      <div className="greeting">
        <h2>Selamat Datang di Panel Sesi Belajar!</h2>
        <p>
          Selamat belajar dan semoga sesi hari ini berjalan lancar.
        </p>
      </div>
    );
  }
}


// ======================================
// FUNCTION COMPONENT
// Komponen utama aplikasi
// ======================================

function App() {

  // State untuk menampilkan dan menyembunyikan timer
  const [showTimer, setShowTimer] = useState(true);

  // Data mentor melalui props
  const mentors = [
    {
      id: 1,
      name: "Rizky Maulana",
      role: "Mentor Web Development",
      expertise: "HTML, CSS, JavaScript, React",
      color: "#dbeafe"
    },
    {
      id: 2,
      name: "Tasya Gustina",
      role: "Mentor UI/UX Design",
      expertise: "Figma, Design Thinking, Prototyping",
      color: "#fce7f3"
    }
  ];

  return (
    <div className="app-container">

      {/* Header */}
      <header className="header">
        <h1>Panel Sesi Belajar</h1>
        <p>Kelola sesi belajar bersama mentor pilihanmu.</p>
      </header>

      {/* Class Component */}
      <Greeting />

      {/* Daftar Mentor */}
      <section className="mentor-section">

        <h2>Profil Mentor</h2>

        <div className="mentor-list">

          {mentors.map((mentor) => (
            <MentorCard
              key={mentor.id}
              name={mentor.name}
              role={mentor.role}
              expertise={mentor.expertise}
              style={{ backgroundColor: mentor.color }}
            />
          ))}

        </div>

      </section>

      {/* Timer Section */}
      <section className="timer-section">

        <h2>Penghitung Waktu Sesi</h2>

        <CustomButton
          className="toggle-button"
          onClick={() => setShowTimer(!showTimer)}
        >
          {showTimer ? "Sembunyikan Timer" : "Tampilkan Timer"}
        </CustomButton>

        {/* Timer ditampilkan atau dilepas dari DOM */}
        {showTimer && <SessionTimer />}

      </section>

      {/* Footer */}
      <footer>
        <p>Materi 12 - React Dasar dan Lifecycle</p>
      </footer>

    </div>
  );
}

export default App;
