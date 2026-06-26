import React, { useState } from "react";
import ReactStarsModule from "react-stars";
// Safely handle both standard default exports and nested object exports
const ReactStars = ReactStarsModule.default || ReactStarsModule;

const Fillter = ({ setFilterTitle, setFilterRate, filterRate }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: "1rem",
        flexWrap: "wrap",
        marginTop: "1rem",
        minHeight: "200px",
      }}
    >
      <h2 style={{ margin: 0, textAlign: "center" }}>Filter Movies</h2>
      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setFilterTitle(e.target.value)}
        style={{
          padding: "12px 16px",
          fontSize: "16px",
          border: "2px solid #ddd",
          borderRadius: "8px",
          width: "300px",
          outline: "none",
          transition: "all 0.3s ease",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      />
      <ReactStars
      onChange={(rate) => setFilterRate(rate)}
        edit={true}
        value={filterRate}
        half={false}
        count={5}
        size={24}
        color2={"#ffd700"}
      />
    </div>
  );
};

export default Fillter;
