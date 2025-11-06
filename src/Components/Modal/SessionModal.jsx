import React, { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from 'axios';

const SessionModal = ({ show, handleClose, onSave }) => {
  const [conferences, setConferences] = useState([]);
  const [formData, setFormData] = useState({
    conference_id: '',
    title: '',
    speaker: '',
    start_time: '',
    end_time: ''
  });

  useEffect(() => {
    // Fetch available conferences
    axios.get('/api/conferences')
      .then(res => setConferences(res.data))
      .catch(err => console.error('Error fetching conferences:', err));
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = () => {
    axios.post('/api/sessions', formData)
      .then(res => {
        onSave(res.data);
        handleClose();
      })
      .catch(err => console.error('Session creation error:', err));
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>New Session</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="conferenceSelect">
            <Form.Label>Conference</Form.Label>
            <Form.Select name="conference_id" value={formData.conference_id} onChange={handleChange}>
              <option value="">Select conference</option>
              {conferences.map(conf => (
                <option key={conf.id} value={conf.id}>{conf.title}</option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group controlId="sessionTitle" className="mt-3">
            <Form.Label>Session Title</Form.Label>
            <Form.Control type="text" name="title" value={formData.title} onChange={handleChange} />
          </Form.Group>

          <Form.Group controlId="speakerName" className="mt-3">
            <Form.Label>Speaker</Form.Label>
            <Form.Control type="text" name="speaker" value={formData.speaker} onChange={handleChange} />
          </Form.Group>

          <Form.Group controlId="startTime" className="mt-3">
            <Form.Label>Start Time</Form.Label>
            <Form.Control type="datetime-local" name="start_time" value={formData.start_time} onChange={handleChange} />
          </Form.Group>

          <Form.Group controlId="endTime" className="mt-3">
            <Form.Label>End Time</Form.Label>
            <Form.Control type="datetime-local" name="end_time" value={formData.end_time} onChange={handleChange} />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>Create Session</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SessionModal;
