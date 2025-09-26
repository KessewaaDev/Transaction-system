
import { useState } from "react"
import './App.css'

function WalletForms() {
  const [forms, setForms] = useState([
    { id: "deposit", label: "Deposit", amount: "" },
    { id: "withdraw", label: "Withdraw", amount: "" }
  ]);

  // update form amount
  const handleChange = (id, value) => {
    setForms(forms.map(f =>
      f.id === id ? { ...f, amount: value } : f
    ));
  };

  // handle submit
  const handleSubmit = (e, id) => {
    e.preventDefault();
    const form = forms.find(f => f.id === id);
    console.log(`${form.label} amount:`, form.amount);
    // later: send form.amount to backend
  };

  return (
    <div className="formContainer">
      {forms.map(form => (
        <div key={form.id} className="formCard">
          <h3>{form.label}</h3>
          <form onSubmit={(e) => handleSubmit(e, form.id)}>
            <input
              type="number"
              placeholder={`Amount (KES)`}
              value={form.amount}
              onChange={(e) => handleChange(form.id, e.target.value)}
              className="form-input"
            />
            <button
              type="submit"
              className={form.id === "deposit" ? "btn btn-blue" : "btn btn-green"}
            >
              {form.label}
            </button>
          </form>
        </div>
      ))}
    </div>
  );
}

export default WalletForms;

