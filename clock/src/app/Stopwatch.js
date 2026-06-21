'use client';

import { useState, useEffect } from 'react';
import styles from './stopwatch.module.css';

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
  };

  const formatTime = () => {
    const getMinutes = Math.floor((time / 60000) % 60);
    const getSeconds = Math.floor((time / 1000) % 60);
    const getMilliseconds = Math.floor((time / 10) % 100);

    const minutes = getMinutes.toString().padStart(2, '0');
    const seconds = getSeconds.toString().padStart(2, '0');
    const milliseconds = getMilliseconds.toString().padStart(2, '0');

    return `${minutes}:${seconds}:${milliseconds}`;
  };

  return (
    <div className={styles.stopwatchContainer}>
      <div className={styles.card}>
        <h1 className={styles.title}>Stopwatch</h1>

        <div className={styles.displayWrapper}>
          <div className={styles.display}>
            <span className={styles.time}>{formatTime()}</span>
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <button
            className={`${styles.button} ${styles.startStop} ${isRunning ? styles.stop : styles.start}`}
            onClick={handleStartStop}
          >
            {isRunning ? 'Stop' : 'Start'}
          </button>
          <button className={`${styles.button} ${styles.reset}`} onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
