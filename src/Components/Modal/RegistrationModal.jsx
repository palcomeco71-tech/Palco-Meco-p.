import React, { useState } from 'react';
import ModalWrapper from './ModalWrapper';
import { createRegistration } from '../../services/registrationService';

export default function RegistrationModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    attendee_id: '',
    conference_id: '',
    registration_date: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createRegistration(form);
    onSubmit(res.data);
    onClose();
  };

  return (
    <ModalWrapper title="Add Registration" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <input name="attendee_id" value={form.attendee_id} onChange={handleChange} placeholder="Attendee ID" required />
        <input name="conference_id" value={form.conference_id} onChange={handleChange} placeholder="Conference ID" required />
        <input type="date" name="registration_date" value={form.registration_date} onChange={handleChange} required />
        <button type="submit">Register</button>
      </form>
    </ModalWrapper>
  );
}
