// src/Components/Popups/CreateTaskPopup.jsx

import React, { useState } from "react";
import {
    Modal,
    Button,
    Form,
    Row,
    Col,
} from "react-bootstrap";

const CreateTaskPopup = ({
    show,
    handleClose,
    handleCreateTask,
    employees = [],
    statuses = [],
    priorities = [],
}) => {
    const initialFormData = {
        title: "",
        description: "",
        priority:
            priorities.length > 0
                ? priorities[0]
                : "",
        status:
            statuses.length > 0
                ? statuses[0]
                : "",
        startDate: "",
        endDate: "",
        assignedUserId: "",
        taskPoints: [
            {
                pointTitle: "",
                completed: false,
                remark: "",
            },
        ],
    };

    const [formData, setFormData] =
        useState(initialFormData);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePointChange = (
        index,
        field,
        value
    ) => {
        const updatedPoints = [
            ...formData.taskPoints,
        ];

        updatedPoints[index][field] = value;

        setFormData((prev) => ({
            ...prev,
            taskPoints: updatedPoints,
        }));
    };

    const addTaskPoint = () => {
        setFormData((prev) => ({
            ...prev,
            taskPoints: [
                ...prev.taskPoints,
                {
                    pointTitle: "",
                    completed: false,
                    remark: "",
                },
            ],
        }));
    };

    const removeTaskPoint = (index) => {
        if (formData.taskPoints.length === 1) {
            return;
        }

        setFormData((prev) => ({
            ...prev,
            taskPoints: prev.taskPoints.filter(
                (_, i) => i !== index
            ),
        }));
    };

    const resetForm = () => {
        setFormData({
            title: "",
            description: "",
            priority:
                priorities.length > 0
                    ? priorities[0]
                    : "",
            status:
                statuses.length > 0
                    ? statuses[0]
                    : "",
            startDate: "",
            endDate: "",
            assignedUserId: "",
            taskPoints: [
                {
                    pointTitle: "",
                    completed: false,
                    remark: "",
                },
            ],
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            ...formData,

            assignedUserId: Number(
                formData.assignedUserId
            ),

            taskPoints: formData.taskPoints
                .filter(
                    (point) =>
                        point.pointTitle.trim() !== ""
                )
                .map((point) => ({
                    pointTitle: point.pointTitle,
                    completed: false,
                    remark: "",
                })),
        };

        handleCreateTask(payload);

        resetForm();
        handleClose();
    };

    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            size="xl"
            backdrop="static"
        >
            <Modal.Header closeButton>
                <Modal.Title>
                    Create Task
                </Modal.Title>
            </Modal.Header>

            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Row>
                        {/* Task Title */}
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Task Title
                                </Form.Label>

                                <Form.Control
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter task title"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        {/* Priority */}
                        <Col md={3}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Priority
                                </Form.Label>

                                <Form.Select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    required
                                >
                                    {priorities.map(
                                        (priority) => (
                                            <option
                                                key={priority}
                                                value={priority}
                                            >
                                                {priority}
                                            </option>
                                        )
                                    )}
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* Status */}
                        <Col md={3}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Status
                                </Form.Label>

                                <Form.Select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    required
                                >
                                    {statuses.map((status) => (
                                        <option
                                            key={status}
                                            value={status}
                                        >
                                            {status}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* Description */}
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Description
                                </Form.Label>

                                <Form.Control
                                    as="textarea"
                                    rows={4}
                                    maxLength={1000}
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter task description"
                                />

                                <div className="text-end text-muted small mt-1">
                                    {
                                        formData.description
                                            .length
                                    }
                                    /1000
                                </div>
                            </Form.Group>
                        </Col>

                        {/* Start Date */}
                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Start Date
                                </Form.Label>

                                <Form.Control
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        {/* End Date */}
                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    End Date
                                </Form.Label>

                                <Form.Control
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        {/* Employee */}
                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Assign Employee
                                </Form.Label>

                                <Form.Select
                                    name="assignedUserId"
                                    value={
                                        formData.assignedUserId
                                    }
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select Employee
                                    </option>

                                    {employees.map((emp) => (
                                        <option
                                            key={emp.id}
                                            value={emp.id}
                                        >
                                            {emp.name}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                    </Row>

                    <hr />

                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="mb-0">
                            Task Points / Checklist
                        </h5>

                        <Button
                            variant="success"
                            size="sm"
                            onClick={addTaskPoint}
                        >
                            + Add Point
                        </Button>
                    </div>

                    {formData.taskPoints.map(
                        (point, index) => (
                            <Row
                                key={index}
                                className="border rounded p-3 mb-3 bg-light"
                            >
                                <Col md={10}>
                                    <Form.Group>
                                        <Form.Label>
                                            Task Point{" "}
                                            {index + 1}
                                        </Form.Label>

                                        <Form.Control
                                            type="text"
                                            placeholder="Enter task point"
                                            value={
                                                point.pointTitle
                                            }
                                            onChange={(e) =>
                                                handlePointChange(
                                                    index,
                                                    "pointTitle",
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                    </Form.Group>
                                </Col>

                                <Col
                                    md={2}
                                    className="d-flex align-items-end"
                                >
                                    <Button
                                        variant="danger"
                                        className="w-100"
                                        onClick={() =>
                                            removeTaskPoint(index)
                                        }
                                        disabled={
                                            formData.taskPoints
                                                .length === 1
                                        }
                                    >
                                        Remove
                                    </Button>
                                </Col>
                            </Row>
                        )
                    )}
                </Modal.Body>

                <Modal.Footer>
                    <Button
                        variant="secondary"
                        onClick={() => {
                            resetForm();
                            handleClose();
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="primary"
                        type="submit"
                    >
                        Create Task
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default CreateTaskPopup;