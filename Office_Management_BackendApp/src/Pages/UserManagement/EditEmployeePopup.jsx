import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

const EditEmployeePopup = ({
    show,
    handleClose,
    employee,
    handleUpdate,
}) => {
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        email: "",
        contactNumber: "",
        password: "",
        designation: "",
        joiningDate: "",
        active: true,
        role: "EMPLOYEE",
    });

    useEffect(() => {
        if (employee) {
            setFormData({
                id: employee.id || "",
                name: employee.name || "",
                email: employee.email || "",
                contactNumber: employee.contactNumber || "",
                password: "",
                designation: employee.designation || "",
                joiningDate: employee.joiningDate || "",
                active:
                    employee.active !== undefined
                        ? employee.active
                        : true,
                role: employee.role || "EMPLOYEE",
            });
        }
    }, [employee]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();

        const payload = {
            ...formData,
        };

        // Don't send empty password
        if (!payload.password) {
            delete payload.password;
        }

        handleUpdate(payload);
    };

    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            size="lg"
        >
            <Modal.Header closeButton>
                <Modal.Title>Edit Employee</Modal.Title>
            </Modal.Header>

            <Form onSubmit={onSubmit}>
                <Modal.Body>
                    <Row>
                        {/* Name */}
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter Name"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        {/* Email */}
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter Email"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        {/* Contact Number */}
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Contact Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleChange}
                                    placeholder="Enter Contact Number"
                                />
                            </Form.Group>
                        </Col>

                        {/* Designation */}
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Designation</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    placeholder="Enter Designation"
                                />
                            </Form.Group>
                        </Col>

                        {/* Joining Date */}
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Joining Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="joiningDate"
                                    value={formData.joiningDate}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Col>

                        {/* Role */}
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Role</Form.Label>
                                <Form.Select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                >
                                    <option value="ADMIN">ADMIN</option>
                                    <option value="EMPLOYEE">EMPLOYEE</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* Password */}
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    New Password (Optional)
                                </Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Leave blank to keep existing password"
                                />
                            </Form.Group>
                        </Col>

                        {/* Active */}
                        <Col md={12}>
                            <Form.Check
                                type="checkbox"
                                name="active"
                                label="Active Employee"
                                checked={formData.active}
                                onChange={handleChange}
                            />
                        </Col>
                    </Row>
                </Modal.Body>

                <Modal.Footer>
                    <Button
                        variant="secondary"
                        onClick={handleClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="primary"
                        type="submit"
                    >
                        Update Employee
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default EditEmployeePopup;