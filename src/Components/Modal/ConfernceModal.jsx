import React, { useState } from "react";
import BaseModal from "./BaseModal";

const ConferenceModal = ({ isOpen, onClose, onSave }) => {
  const [conference, setConference] = useState({
    title: "",
    date: "",
    location: "",
  });

  const handleChange = (e) => {
    setConference({ ...conference, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(conference);
    onClose();
  };

  return (
    <BaseModal title="Add Conference" isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="modal-form">
        <input
          name="title"
          placeholder="Conference Title"
          value={conference.title}
          onChange={handleChange}
          required
        />
        <input
          name="date"
          type="date"
          value={conference.date}
          onChange={handleChange}
          required
        />
        <input
          name="location"
          placeholder="Location"
          value={conference.location}
          onChange={handleChange}
          required
        />
        <button type="submit">Save</button>
      </form>
    </BaseModal>
  );
};

export default ConferenceModal;
