import React, { useState } from "react";
import BaseModal from "./BaseModal";

const PaymentModal = ({ isOpen, onClose, onSave }) => {
  const [payment, setPayment] = useState({
    attendee: "",
    amount: "",
    method: "",
  });

  const handleChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(payment);
    onClose();
  };

  return (
    <BaseModal title="Record Payment" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="modal-form">
        <input
          name="attendee"
          placeholder="Attendee Name"
          value={payment.attendee}
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={payment.amount}
          onChange={handleChange}
          required
        />
        <select
          name="method"
          value={payment.method}
          onChange={handleChange}
          required
        >
          <option value="">Select Method</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="online">Online</option>
        </select>
        <button type="submit">Save</button>
      </form>
    </BaseModal>
  );
};

export default PaymentModal;
