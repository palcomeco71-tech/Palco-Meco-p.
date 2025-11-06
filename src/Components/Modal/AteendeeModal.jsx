import React, { useState } from "react";
import BaseModal from "./BaseModal";

const AttendeeModal = ({ isOpen, onClose, onSave }) => {
  const [attendee, setAttendee] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setAttendee({ ...attendee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(attendee);
    onClose();
  };

  return (
    <BaseModal title="Add Attendee" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="modal-form">
        <input
          name="name"
          placeholder="Full Name"
          value={attendee.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={attendee.email}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={attendee.phone}
          onChange={handleChange}
          required
        />
        <button type="submit">Save</button>
      </form>
    </BaseModal>
  );
};

export default AttendeeModal;
