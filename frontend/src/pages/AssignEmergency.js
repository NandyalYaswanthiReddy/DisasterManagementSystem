import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";

const AssignEmergency = () => {
    const [disasterId, setDisasterId] = useState("");
    const [teamName, setTeamName] = useState("");
    const [contactNumber, setContactNumber] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/api/emergency/assign", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ disasterId, teamName, contactNumber }),
        });

        const data = await response.json();
        alert(data.message);
    };

    return (
        <Container className="mt-5">
            <h2>Assign Emergency Response Team</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group>
                    <Form.Label>Disaster ID</Form.Label>
                    <Form.Control type="text" value={disasterId} onChange={(e) => setDisasterId(e.target.value)} required />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Team Name</Form.Label>
                    <Form.Control type="text" value={teamName} onChange={(e) => setTeamName(e.target.value)} required />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Contact Number</Form.Label>
                    <Form.Control type="text" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} required />
                </Form.Group>

                <Button variant="primary" type="submit" className="mt-3">
                    Assign Team
                </Button>
            </Form>
        </Container>
    );
};

export default AssignEmergency;
