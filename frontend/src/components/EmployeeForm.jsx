import React, { useState, useEffect } from 'react';

const emptyForm = {
  fullName: '',
  email: '',
  mobileNumber: '',
  department: '',
  designation: '',
  joiningDate: '',
};

const EmployeeForm = ({ initialData, onSubmit, onCancel, submitLabel = 'Save' }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        fullName: initialData.fullName || '',
        email: initialData.email || '',
        mobileNumber: initialData.mobileNumber || '',
        department: initialData.department || '',
        designation: initialData.designation || '',
        joiningDate: initialData.joiningDate ? initialData.joiningDate.slice(0, 10) : '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const getTrimmedForm = () => ({
    fullName: form.fullName.trim(),
    email: form.email.trim().toLowerCase(),
    mobileNumber: form.mobileNumber.trim(),
    department: form.department.trim(),
    designation: form.designation.trim(),
    joiningDate: form.joiningDate.trim(),
  });

  const validate = (values) => {
    const newErrors = {};
    if (!values.fullName || values.fullName.length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }
    if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!/^[0-9]{10}$/.test(values.mobileNumber)) {
      newErrors.mobileNumber = 'Mobile number must be exactly 10 digits';
    }
    if (!values.department) {
      newErrors.department = 'Department is required';
    }
    if (!values.designation) {
      newErrors.designation = 'Designation is required';
    }
    if (!values.joiningDate || Number.isNaN(Date.parse(values.joiningDate))) {
      newErrors.joiningDate = 'Please select a valid joining date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = getTrimmedForm();
    if (!validate(trimmed)) return;

    setSubmitting(true);
    try {
      await onSubmit(trimmed);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="fullName">Full Name</label>
        <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} />
        {errors.fullName && <span className="error-text">{errors.fullName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="mobileNumber">Mobile Number</label>
        <input
          id="mobileNumber"
          name="mobileNumber"
          value={form.mobileNumber}
          onChange={handleChange}
          maxLength={10}
        />
        {errors.mobileNumber && <span className="error-text">{errors.mobileNumber}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input id="department" name="department" value={form.department} onChange={handleChange} />
        {errors.department && <span className="error-text">{errors.department}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="designation">Designation</label>
        <input id="designation" name="designation" value={form.designation} onChange={handleChange} />
        {errors.designation && <span className="error-text">{errors.designation}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="joiningDate">Joining Date</label>
        <input
          id="joiningDate"
          name="joiningDate"
          type="date"
          value={form.joiningDate}
          onChange={handleChange}
        />
        {errors.joiningDate && <span className="error-text">{errors.joiningDate}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default EmployeeForm;
