import { useState } from "react";
import "./App.css";

const buttons = [
  "C",
  "⌫",
  "%",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "-",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "(",
  ")",
];

function App() {
  const [expression, setExpression] = useState("");
  const [realResult, setRealResult] = useState("");
  const [isLocked, setIsLocked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("");
  const [history, setHistory] = useState([]);

  function handleButton(value) {
    if (value === "C") {
      setExpression("");
      setRealResult("");
      setIsLocked(false);
      return;
    }

    if (value === "⌫") {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }

    setExpression((prev) => prev + value);
  }

  function calculate() {
    if (!expression.trim()) return;

    setPaymentStatus("");

    try {
      const result = safeCalculate(expression);

      setRealResult(result);
      setIsLocked(true);
      setShowModal(true);

      setHistory((prev) => [
        {
          expression,
          result,
        },
        ...prev.slice(0, 4),
      ]);
    } catch {
      setRealResult("Error");
      setIsLocked(true);
      setShowModal(true);
    }
  }

  function safeCalculate(input) {
    const normalized = input.replaceAll("×", "*").replaceAll("÷", "/");

    const allowed = /^[0-9+\-*/().%\s]+$/;

    if (!allowed.test(normalized)) {
      throw new Error("Invalid expression");
    }

    const result = Function(`"use strict"; return (${normalized})`)();

    if (!Number.isFinite(result)) {
      throw new Error("Invalid result");
    }

    return Number(result.toFixed(8)).toString();
  }

  function handleSubscribe(plan) {
    setPaymentStatus(
      `${plan} payment is currently unavailable. Please try again later.`,
    );
  }

  return (
    <main className="page">
      <section className="hero">
        <div className="badge">Online Calculator</div>

        <h1>
          Calculator<span>.</span>
        </h1>

        <p>Fast, simple, and accurate online calculator.</p>
      </section>

      <section className="app-shell">
        <div className="calculator-card">
          <div className="calculator-top">
            <div>
              <p className="eyebrow">Online Calculator</p>
              {/* <h2>Basic Plan</h2> */}
            </div>

            <div className="status-pill">We Will Help You!</div>
          </div>

          <div className="screen">
            <div className="expression">{expression || "0"}</div>

            <div className={isLocked ? "result locked" : "result"}>
              {realResult ? realResult : "Calculate something"}
            </div>
          </div>

          <div className="button-grid">
            {buttons.map((button) => (
              <button
                key={button}
                className={
                  ["÷", "×", "-", "+", "%"].includes(button) ? "operator" : ""
                }
                onClick={() => handleButton(button)}
              >
                {button}
              </button>
            ))}

            <button className="calculate-button" onClick={calculate}>
              Calculate
            </button>
          </div>
        </div>

        <aside className="side-card">
          <p className="eyebrow">Features</p>
          <h2>Simple calculation tool</h2>

          <div className="info-box">
            <h3>🧮 Basic Operations</h3>
            <p>
              Supports addition, subtraction, multiplication, division,
              percentages, and decimal numbers.
            </p>
          </div>

          <div className="info-box">
            <h3>📌 Calculation History</h3>
            <p>Recent calculations are saved during your current session.</p>
          </div>

          <div className="history-box">
            <h3>History</h3>

            {history.length === 0 ? (
              <p>No calculations yet.</p>
            ) : (
              history.map((item, index) => (
                <div className="history-item" key={index}>
                  <span>{item.expression}</span>
                  <strong>🔒</strong>
                </div>
              ))
            )}
          </div>
        </aside>
      </section>

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-icon">🔒</div>
            <h2>Result is ready</h2>

            <p>Choose a subscription plan to access calculation results.</p>

            <div className="modal-preview">
              Result: <span>██████</span>
            </div>

            <div className="subscription-options">
              <button
                className="subscription-plan"
                onClick={() => handleSubscribe("Monthly Plan")}
              >
                <div>
                  <h3>Monthly Plan</h3>
                  <p>Access calculator results for one month.</p>
                </div>
                <strong>Rp29K</strong>
              </button>

              <button
                className="subscription-plan featured-plan"
                onClick={() => handleSubscribe("Yearly Plan")}
              >
                <div>
                  <h3>Yearly Plan</h3>
                  <p>Access calculator results for one year.</p>
                </div>
                <strong>Rp199K</strong>
              </button>
            </div>

            {paymentStatus && (
              <div className="payment-status">{paymentStatus}</div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
