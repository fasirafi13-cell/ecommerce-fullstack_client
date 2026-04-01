import "./Payment.css";
import { useState } from "react";

export default function Payment() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState("COD");
  const [success, setSuccess] = useState(false);

  const handlePayment = () => {
    if (!name || !address) {
      alert("Please fill all details");
      return;
    }

    setSuccess(true);
    localStorage.removeItem("cart");
  };

  return (
    <div className="payment">

      {!success ? (
        <div className="payment-box">
          <h2>Payment Details</h2>

          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <h3>Select Payment Method</h3>

          <div className="methods">
            <label>
              <input
                type="radio"
                value="GPay"
                checked={method === "GPay"}
                onChange={(e) => setMethod(e.target.value)}
              />
              GPay
            </label>

            <label>
              <input
                type="radio"
                value="COD"
                checked={method === "COD"}
                onChange={(e) => setMethod(e.target.value)}
              />
              Cash on Delivery
            </label>
          </div>

          <button onClick={handlePayment}>
            Pay Now
          </button>
        </div>
      ) : (
        <div className="success">
          <h1>✅ Payment Successful</h1>
          <p>Your order has been placed!</p>
        </div>
      )}

    </div>
  );
}