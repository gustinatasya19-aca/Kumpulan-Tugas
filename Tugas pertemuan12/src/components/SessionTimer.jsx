
import React, { useState, useEffect } from "react";

import CustomButton from "./CustomButton";

function SessionTimer() {

  // State untuk menyimpan waktu
  const [seconds, setSeconds] = useState(0);

  // State untuk status timer
  const [isRunning, setIsRunning] = useState(false);


  // ======================================
  // USEEFFECT UNTUK INTERVAL TIMER
  // ======================================

  useEffect(() => {

    // Jika timer tidak aktif, tidak menjalankan interval
    if (!isRunning) {
      return;
    }

    // Menambahkan waktu setiap satu detik
    const interval = setInterval(() => {

      setSeconds((previousSeconds) => previousSeconds + 1);

    }, 1000);

    // Membersihkan interval ketika dijeda
    // atau komponen dilepas
    return () => {
      clearInterval(interval);
    };

  }, [isRunning]);


  // ======================================
  // FUNGSI MULAI TIMER
  // ======================================

  function mulaiTimer() {
    setIsRunning(true);
  }


  // ======================================
  // FUNGSI JEDA TIMER
  // ======================================

  function jedaTimer() {
    setIsRunning(false);
  }


  // ======================================
  // FUNGSI RESET TIMER
  // ======================================

  function resetTimer() {
    setIsRunning(false);
    setSeconds(0);
  }


  // ======================================
  // FORMAT WAKTU
  // ======================================

  const menit = Math.floor(seconds / 60);
  const detik = seconds % 60;

  const formatWaktu =
    String(menit).padStart(2, "0") +
    ":" +
    String(detik).padStart(2, "0");


  // ======================================
  // TAMPILAN TIMER
  // ======================================

  return (
    <div className="timer-card">

      <h3>Waktu Sesi Belajar</h3>

      <div className="timer-display">
        {formatWaktu}
      </div>

      <p className="timer-status">
        Status: {isRunning ? "Sedang Berjalan" : "Berhenti"}
      </p>

      <div className="timer-buttons">

        <CustomButton
          className="btn-start"
          onClick={mulaiTimer}
          disabled={isRunning}
        >
          Mulai
        </CustomButton>

        <CustomButton
          className="btn-pause"
          onClick={jedaTimer}
          disabled={!isRunning}
        >
          Jeda
        </CustomButton>

        <CustomButton
          className="btn-reset"
          onClick={resetTimer}
        >
          Reset
        </CustomButton>

      </div>

    </div>
  );
}

export default SessionTimer;
