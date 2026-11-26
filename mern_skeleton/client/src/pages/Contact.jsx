import { useState } from 'react';
import { submitContact } from '../lib/api.js';

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState({ type: '', message: '' });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);
        setFeedback({ type: '', message: '' });

        try {
            await submitContact({
                firstname: formData.firstName.trim(),
                lastname: formData.lastName.trim(),
                phone: formData.phone.trim(),
                email: formData.email.trim(),
                message: formData.message.trim()
            });
            setFormData({
                firstName: '',
                lastName: '',
                phone: '',
                email: '',
                message: ''
            });
            setFeedback({
                type: 'success',
                message: 'Thanks for reaching out. Your message has been sent.'
            });
        } catch (error) {
            setFeedback({ type: 'error', message: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="content-page contact-page">
            <h1>Contact</h1>
            <div className="contact-layout">
                <aside className="contact-panel">
                    <p className="eyebrow">GET IN TOUCH</p>
                    <h2>Have a project or opportunity in mind?</h2>
                    <p>I'm always open to discussing thoughtful digital products, software engineering opportunities, and creative collaborations.</p>
                    <dl>
                        <div><dt>Location</dt><dd>Markham, Ontario</dd></div>
                        <div><dt>Email</dt><dd>Provided in the resume</dd></div>
                    </dl>
                </aside>
                <form onSubmit={handleSubmit}>
                    {feedback.message && (
                        <p className={`form-feedback ${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>
                            {feedback.message}
                        </p>
                    )}
                    <div className="form-row">
                        <label htmlFor="firstName">First Name</label>
                        <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                    </div>
                    <div className="form-row">
                        <label htmlFor="lastName">Last Name</label>
                        <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                    </div>
                    <div className="form-row">
                        <label htmlFor="phone">Contact Number</label>
                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
                    </div>
                    <div className="form-row">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-row">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button className="button button-primary" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'} <span aria-hidden="true">↗</span>
                    </button>
                </form>
            </div>
        </main>
    );
}