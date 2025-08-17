import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignUp.css';

const SignUp = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Email validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Password validation: min 6 chars, uppercase, lowercase, number, special char
  const validatePassword = (password) =>
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{6,}$/.test(password);

  const validateForm = () => {
    const newErrors = {};

    if (!validateEmail(formData.email))
      newErrors.email = 'Please enter a valid email address';

    if (!validatePassword(formData.password))
      newErrors.password =
        'Password must be at least 6 characters with uppercase, lowercase, number & special character';

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = existingUsers.find(
      (user) => user.email === formData.email
    );

    if (userExists) {
      setErrors({ email: 'This email is already registered' });
      setIsSubmitting(false);
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      email: formData.email,
      password: formData.password
    };

    localStorage.setItem('users', JSON.stringify([...existingUsers, newUser]));
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    setTimeout(() => {
      setIsSubmitting(false);
      alert('Registration successful! Redirecting to Home...');
      navigate('/'); // better redirect to login instead of home
    }, 1200);
  };


  return (
    <div className="registration-container">
      <h2 className="text-center fw-bold">Create Account</h2>
      <form onSubmit={handleSubmit} className="registration-form">

        {/* Email */}
        <div className="form-group">
          <label>Email*</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span>{errors.email}</span>}
        </div>

        {/* Password */}
        <div className="form-group">
          <label>Password*</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <span>{errors.password}</span>}
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label>Confirm Password*</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && <span>{errors.confirmPassword}</span>}
        </div>

        {/* Submit */}
        <div className="form-actions">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Registering...' : 'Register'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
