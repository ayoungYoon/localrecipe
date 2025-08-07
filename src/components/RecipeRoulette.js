// frontend/src/components/RecipeRoulette.js
import React, { useEffect, useRef, useState } from "react";
import './RecipeRoulette.css';

const RecipeRoulette = () => {
  const canvasRef = useRef(null);
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState("");

  const rouletteItems = [
    "김치볶음밥", "된장찌개", "감자조림", "계란말이",
    "불고기", "비빔국수", "닭갈비", "샐러드볼",
    "연어덮밥", "김밥", "유부초밥", "베이컨에그롤"
  ];

  const drawRoulette = (angle) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const radius = canvas.width / 2;
    const anglePerItem = (2 * Math.PI) / rouletteItems.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < rouletteItems.length; i++) {
      const startAngle = angle + i * anglePerItem;
      const endAngle = startAngle + anglePerItem;

      ctx.beginPath();
      ctx.moveTo(radius, radius);
      ctx.arc(radius, radius, radius, startAngle, endAngle);
      ctx.fillStyle = i % 2 === 0 ? '#a5d6a7' : '#81c784';
      ctx.fill();

      ctx.save();
      ctx.translate(radius, radius);
      ctx.rotate(startAngle + anglePerItem / 2);
      ctx.fillStyle = 'black';
      ctx.font = '12px sans-serif';
      ctx.fillText(rouletteItems[i], radius / 2 - 15, 0);
      ctx.restore();
    }
  };

  useEffect(() => {
    drawRoulette(angle);
  }, [angle]);

  const spinRoulette = () => {
    if (spinning) return;
    setSpinning(true);

    const totalRotation = Math.PI * 10 + Math.random() * 2 * Math.PI;
    const duration = 2000;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const newAngle = totalRotation * eased;

      setAngle(newAngle);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        const index = Math.floor(((2 * Math.PI - (newAngle % (2 * Math.PI))) / (2 * Math.PI)) * rouletteItems.length) % rouletteItems.length;
        const result = rouletteItems[index];
        setResult(result);
        setSpinning(false);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <div className="roulette-section">
      <h4>🍳 오늘의 요리 추천</h4>
      <canvas ref={canvasRef} width={280} height={280} style={{ margin: "0 auto", display: "block" }}></canvas>
      <button onClick={spinRoulette} disabled={spinning}>룰렛 돌리기</button>
      <p style={{ marginTop: 20, fontWeight: "bold" }}>
        {result && `🎉 오늘의 추천 요리는 "${result}" 입니다!`}
      </p>
    </div>
  );
};

export default RecipeRoulette;

