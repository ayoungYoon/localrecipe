import React from "react";

const recipes = [
  { name: "Avocado Toast", img: "/images/avocado.jfif" },
  { name: "Salad pasta", img: "/images/salad.jfif" },
  { name: "Tomato pasta", img: "/images/tomato.jfif" }
];

export default function RecipeList() {
  return (
    <div
      style={{
        position: "relative",
        border: "1px solid black",
        padding: "20px",
        width: "450px",
        backgroundColor: "white",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}
    >
      {/* + 버튼 */}
      <div
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          fontSize: "24px",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        +
      </div>

      {/* 레시피 카드 리스트 */}
      <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
        {recipes.map((r) => (
          <div
            key={r.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            <img src={r.img} alt={r.name} width="150" />
            <h3 style={{ fontFamily: "cursive", fontSize: "20px" }}>
              {r.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
