import React, { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from 'axios';

const SessionModal = ({ show, handleClose, onSave, session }) => {
  const [conferences, setConferences] = useState([]);
  const [formData, setFormData] = useState({
    conference_id: '',
    topic: '',
    speaker: '',
    schedule: ''
  });

  useEffect(() => {
    axios.get('/api/conferences')
      .then(res => setConferences(res.data))
      .catch(err => console.error('Error fetching conferences:', err));
  }, []);

  useEffect(() => {
    if (session) {
      setFormData({
        conference_id: session.conference_id || '',
        topic: session.topic || '',
        speaker: session.speaker || '',
        schedule: session.schedule?.slice(0, 16) || ''
      });
    } else {
      setFormData({
        conference_id: '',
        topic: '',
        speaker: '',
        schedule: ''
      });
    }
  }, [session]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = () => {
    const method = session ? 'put' : 'post';
    const url = session ? `/api/sessions/${session.id}` : '/api/sessions';

    axios[method](url, formData)
      .then(res => {
        onSave(res.data);
        handleClose();
      })
      .catch(err => console.error('Session save error:', err));
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{session ? 'Edit Session' : 'Add Session'}</Modal.Title>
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

          <Form.Group controlId="topicInput" className="mt-3">
            <Form.Label>Topic</Form.Label>
            <Form.Control
              type="text"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              placeholder="Enter session topic"
            />
          </Form.Group>

          <Form.Group controlId="speakerInput" className="mt-3">
            <Form.Label>Speaker</Form.Label>
            <Form.Control
              type="text"
              name="speaker"
              value={formData.speaker}
              onChange={handleChange}
              placeholder="Enter speaker name"
            />
          </Form.Group>

          <Form.Group controlId="scheduleInput" className="mt-3">
            <Form.Label>Schedule</Form.Label>
            <Form.Control
              type="datetime-local"
              name="schedule"
              value={formData.schedule}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>
          {session ? 'Update' : 'Create'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SessionModal;
