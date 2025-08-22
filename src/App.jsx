import React, { useState, useEffect, useRef } from "react";
import "./App.css";

export default function GalaxyShooter() {
  const gameRef = useRef(null);
  const [playerX, setPlayerX] = useState(180);
  const [playerY] = useState(320);
  const [bullets, setBullets] = useState([]);
  const [enemies, setEnemies] = useState([]);
  const [stars, setStars] = useState([]);
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);

  const gameWidth = 400;
  const gameHeight = 400;
  const playerSize = 40;

  const startGame = () => {
    setRunning(true);
    setScore(0);
    setBullets([]);
    setEnemies([]);
    setStars([]);
  };

  // Game loop
  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      // Move bullets
      setBullets((b) => b.map((bullet) => ({ ...bullet, y: bullet.y - 8 })).filter((b) => b.y > 0));

      // Spawn enemies
      if (Math.random() < 0.03) {
        const w = 30;
        const h = 30;
        setEnemies((prev) => [...prev, { x: Math.random() * (gameWidth - w), y: -h, w, h }]);
      }

      // Move enemies
      setEnemies((e) => e.map((en) => ({ ...en, y: en.y + 3 })).filter((en) => en.y < gameHeight));

      // Collision detection bullets vs enemies
      bullets.forEach((b) => {
        enemies.forEach((en) => {
          if (
            b.x < en.x + en.w &&
            b.x + 5 > en.x &&
            b.y < en.y + en.h &&
            b.y + 10 > en.y
          ) {
            setEnemies((prev) => prev.filter((ee) => ee !== en));
            setBullets((prev) => prev.filter((bb) => bb !== b));
            setScore((s) => s + 10);
          }
        });
      });

      // Spawn stars
      if (Math.random() < 0.02) {
        setStars((prev) => [...prev, { x: Math.random() * gameWidth, y: -5 }]);
      }

      // Move stars
      setStars((s) => s.map((st) => ({ ...st, y: st.y + 2 })).filter((st) => st.y < gameHeight));
    }, 20);

    return () => clearInterval(interval);
  }, [running, bullets, enemies, stars]);

  // Keyboard
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === "ArrowLeft") setPlayerX((x) => Math.max(0, x - 10));
      if (e.code === "ArrowRight") setPlayerX((x) => Math.min(gameWidth - playerSize, x + 10));
      if (e.code === "Space") setBullets((prev) => [...prev, { x: playerX + 18, y: playerY - 10 }]);
      if (e.code === "Enter") startGame();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [playerX, playerY]);

  return (
    <div className="galaxy-game" style={{ width: gameWidth, height: gameHeight }} ref={gameRef}>
      <div className="hud">Score: {score}</div>
      {!running && <div className="overlay">Press ENTER to Start</div>}
      <div className="player" style={{ left: playerX, top: playerY }}></div>
      {bullets.map((b, i) => (
        <div key={i} className="bullet" style={{ left: b.x, top: b.y }}></div>
      ))}
      {enemies.map((en, i) => (
        <div key={i} className="enemy" style={{ left: en.x, top: en.y, width: en.w, height: en.h }}></div>
      ))}
      {stars.map((st, i) => (
        <div key={i} className="star" style={{ left: st.x, top: st.y }}></div>
      ))}
    </div>
  );
}
