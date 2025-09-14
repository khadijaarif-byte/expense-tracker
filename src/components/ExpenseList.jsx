import React from "react";

function ExpenseList({ items, onDelete }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {items.map((item, index) => (
        <li
          key={index}
          style={{
            marginBottom: "10px",
            padding: "10px",
            background: "#f4f4f4",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>
            {item.name} - ${item.price.toFixed(2)}
          </span>
          <button
            onClick={() => onDelete(index)}
            style={{
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "5px",
              padding: "5px 10px",
            }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
