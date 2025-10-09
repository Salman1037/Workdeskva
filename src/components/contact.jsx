import React, { useState } from "react";

const Contact = () => {
	const [form, setForm] = useState({
		name: "",
		email: "",
		message: "",
	});
	const [status, setStatus] = useState("");

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		// Simulate form submission (replace with real API call)
		setStatus("Sending...");
		setTimeout(() => {
			setStatus("Thank you for contacting us! We'll get back to you soon.");
			setForm({ name: "", email: "", message: "" });
		}, 1200);
	};

	return (
		<section className="contact_section" style={{ background: "#f8f9fa", padding: "80px 0" }}>
			<div className="container" style={{ maxWidth: 600, margin: "0 auto" }}>
				<div className="heading_block" style={{ textAlign: "center", marginBottom: 40 }}>
					<h2 className="heading_text">Contact Us</h2>
					<p className="heading_description">
						Have a question or want to work with us? Fill out the form below and our team will reach out to you soon.
					</p>
				</div>
				<form className="instant_contact_form" onSubmit={handleSubmit} style={{ boxShadow: "0 4px 23px 0 rgba(174,191,210,0.15)", background: "#fff", borderRadius: 20 }}>
					<div className="form-group">
						<label htmlFor="name" className="input_title"></label>
						<input
							type="text"
							id="name"
							name="name"
							className="form-control"
							placeholder="Your Name"
							value={form.name}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="form-group">
						<label htmlFor="email" className="input_title"></label>
						<input
							type="email"
							id="email"
							name="email"
							className="form-control"
							placeholder="Your Email"
							value={form.email}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="form-group">
						<label htmlFor="message" className="input_title"></label>
						<textarea
							id="message"
							name="message"
							className="form-control"
							placeholder="Type your message..."
							value={form.message}
							onChange={handleChange}
							required
							rows={5}
						/>
					</div>
					<button type="submit" className="btn" style={{ width: "100%", marginTop: 10 }}>
						<span className="btn_label" data-text="Send Message">Send Message</span>
					</button>
					{status && (
						<div style={{ marginTop: 20, textAlign: "center", color: status.startsWith("Thank") ? "#1995A2" : "#888" }}>
							{status}
						</div>
					)}
				</form>
			</div>
		</section>
	);
};

export default Contact;
