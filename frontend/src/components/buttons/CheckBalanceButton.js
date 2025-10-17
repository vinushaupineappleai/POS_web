import React from "react";
import "../../styles/buttons.css";

export default function CheckBalanceButton({ onClick, title = "Check Balance" }) {
  return (
    <button onClick={onClick} className="btn btn-green btn-check-balance">
      {title}
    </button>
  );
}
