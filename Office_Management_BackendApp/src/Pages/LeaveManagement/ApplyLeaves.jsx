// src/Pages/LeaveManagement/ApplyLeaves.jsx

import React, { useMemo, useState } from "react";
import {
  Modal,
  Button,
  Form,
  Row,
  Col,
} from "react-bootstrap";

const ApplyLeaves = ({
  show,
  handleClose,
  handleApplyLeave,
}) => {
  const [formData, setFormData] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [errors, setErrors] = useState({});

  const leaveTypes = [
    "CASUAL",
    "SICK",
    "ANNUAL",
    "EMERGENCY",
  ];

  // ================= TOTAL DAYS =================

  const totalDays = useMemo(() => {
    if (
      !formData.startDate ||
      !formData.endDate
    ) {
      return 0;
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);

    const diff =
      Math.ceil(
        (end - start) /
          (1000 * 60 * 60 * 24)
      ) + 1;

    return diff > 0 ? diff : 0;
  }, [
    formData.startDate,
    formData.endDate,
  ]);

  // ================= INPUT CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ================= VALIDATION =================

  const validateForm = () => {
    const newErrors = {};

    if (!formData.leaveType) {
      newErrors.leaveType =
        "Leave Type is required";
    }

    if (!formData.startDate) {
      newErrors.startDate =
        "Start Date is required";
    }

    if (!formData.endDate) {
      newErrors.endDate =
        "End Date is required";
    }

    if (
      formData.startDate &&
      formData.endDate &&
      new Date(formData.endDate) <
        new Date(formData.startDate)
    ) {
      newErrors.endDate =
        "End Date cannot be before Start Date";
    }

    if (!formData.reason.trim()) {
      newErrors.reason =
        "Reason is required";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  // ================= SUBMIT =================

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const payload = {
      leaveType: formData.leaveType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason,
      user: {
        id: Number(
          localStorage.getItem("userId")
        ),
      },
    };

    await handleApplyLeave(payload);

    setFormData({
      leaveType: "",
      startDate: "",
      endDate: "",
      reason: "",
    });

    setErrors({});

    handleClose();
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      backdrop="static"
      size="lg"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          Apply Leave
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>
                  Leave Type
                </Form.Label>

                <Form.Select
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleChange}
                  isInvalid={
                    !!errors.leaveType
                  }
                >
                  <option value="">
                    Select Leave Type
                  </option>

                  {leaveTypes.map((type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  ))}
                </Form.Select>

                <Form.Control.Feedback type="invalid">
                  {errors.leaveType}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>
                  Total Days
                </Form.Label>

                <Form.Control
                  value={totalDays}
                  readOnly
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>
                  Start Date
                </Form.Label>

                <Form.Control
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  isInvalid={
                    !!errors.startDate
                  }
                />

                <Form.Control.Feedback type="invalid">
                  {errors.startDate}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>
                  End Date
                </Form.Label>

                <Form.Control
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  isInvalid={
                    !!errors.endDate
                  }
                />

                <Form.Control.Feedback type="invalid">
                  {errors.endDate}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>
              Reason
            </Form.Label>

            <Form.Control
              as="textarea"
              rows={4}
              name="reason"
              placeholder="Enter leave reason..."
              value={formData.reason}
              onChange={handleChange}
              isInvalid={!!errors.reason}
            />

            <Form.Control.Feedback type="invalid">
              {errors.reason}
            </Form.Control.Feedback>
          </Form.Group>
        </Form>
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
          onClick={handleSubmit}
        >
          Apply Leave
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ApplyLeaves;