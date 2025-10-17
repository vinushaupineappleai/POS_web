import React from "react";
import "../../styles/buttons.css";

export default function ProcessOrderButton({ onClick, title = "Process Order" }) {
  return (
    <button onClick={onClick} className="btn btn-green btn-process-order">
      {title}
    </button>
  );
}
