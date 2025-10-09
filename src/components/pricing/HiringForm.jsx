import React, { useState } from 'react';
import './HiringForm.css';

const HiringForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        country: 'Pakistan',
        companyName: '',
        industry: ''
    });

    const industryOptions = [
        'Information Technology',
        'Healthcare',
        'Finance',
        'Education',
        'Manufacturing',
        'Retail',
        'Other'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section className="hiring_form_section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="form_wrapper">
                            <div className="section_heading text-center">
                                <h2>Zero-Risk Hiring - Interview For Free</h2>
                            </div>
                            <div className="booking_form">
                                <p className="text-center mb-4">Book a free demo with our experts.</p>
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="First Name*"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Last Name*"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-12">
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="Email*"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-12">
                                            <div className="phone_input_group">
                                                <select 
                                                    className="form-select country_select"
                                                    name="country"
                                                    value={formData.country}
                                                    onChange={handleChange}
                                                >
                                                    <option value="Pakistan">Pakistan (پاکستان)</option>
                                                    <option value="India">India</option>
                                                    <option value="USA">United States</option>
                                                </select>
                                                <input
                                                    type="tel"
                                                    className="form-control phone_input"
                                                    placeholder="+92"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Company Name*"
                                                name="companyName"
                                                value={formData.companyName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <select
                                                className="form-select"
                                                name="industry"
                                                value={formData.industry}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Industry*</option>
                                                {industryOptions.map((industry, index) => (
                                                    <option key={index} value={industry}>
                                                        {industry}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-12 text-center">
                                            <button type="submit" className="btn btn-primary">
                                                Book a Demo
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HiringForm;