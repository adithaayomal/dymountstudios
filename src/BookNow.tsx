import React, { useState } from 'react';
import './BookNow.css';

const Navbar = () => (
  <nav className="navbar">
    <a className="navbar-link" href="/">Home</a>
    <a className="navbar-link" href="/portfolio">Portfolio</a>
    <a className="navbar-link" href="/services">Services</a>
    <a className="navbar-link" href="/shop">Shop</a>
    <a className="navbar-link" href="/blog">Blog</a>
    <a className="navbar-link" href="/about">About</a>
    <a className="navbar-link" href="/contact">Contact</a>
    <a className="navbar-link book currunt" href="/book">Book Now</a>
  </nav>
);

const SERVICE_OPTIONS = [
  'VFX Production',
  'Green Screen',
  '3D Animation',
  '3D Architecture Model',
  'Game Asset Creation',
  'Video Editing',
  'Flyer/Magazine',
  '3D Character Modeling',
  'Web Developing',
];

function BookNow() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    projectTitle: '',
    projectType: '',
    projectDeadline: '',
    projectDescription: '',
    attachments: null,
    budget: '',
    emailStatus: false,
    privacy: false,
    newsletter: false,
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const target = e.target;
    const name = target.name;
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm(f => ({ ...f, [name]: target.checked }));
    } else if (target instanceof HTMLInputElement && target.type === 'file') {
      setForm(f => ({ ...f, [name]: target.files }));
    } else {
      setForm(f => ({ ...f, [name]: target.value }));
    }
  }

  function handleNext(e: React.FormEvent) {
    e.preventDefault();
    setStep(s => s + 1);
  }
  function handleBack(e: React.FormEvent) {
    e.preventDefault();
    setStep(s => s - 1);
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    // Here you would send the form data to your backend
  }

  return (
    <div className="booknow-page">
      <Navbar />
      <h1 className="booknow-title">Book a Project</h1>
      <div className="booknow-form-container">
        {submitted ? (
          <div style={{textAlign: 'center', padding: '2rem 0'}}>
            <h2 style={{color: 'var(--primary-accent)'}}>Thank you!</h2>
            <p>Your inquiry has been sent. We will contact you soon.</p>
          </div>
        ) : (
          <form className="book-form" onSubmit={handleSubmit}>
            {step === 1 && (
              <>
                <div className="booknow-row">
                  <div className="booknow-field">
                    <label htmlFor="firstName">First Name<span className="required">*</span></label>
                    <input className="book-input" id="firstName" name="firstName" type="text" placeholder="First Name" required value={form.firstName} onChange={handleChange} />
                  </div>
                  <div className="booknow-field">
                    <label htmlFor="lastName">Last Name<span className="required">*</span></label>
                    <input className="book-input" id="lastName" name="lastName" type="text" placeholder="Last Name" required value={form.lastName} onChange={handleChange} />
                  </div>
                </div>
                <div className="booknow-field">
                  <label htmlFor="company">Company<span className="required">*</span></label>
                  <input className="book-input" id="company" name="company" type="text" placeholder="Company" required value={form.company} onChange={handleChange} />
                </div>
                <div className="booknow-field">
                  <label htmlFor="email">Email<span className="required">*</span></label>
                  <input className="book-input" id="email" name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} />
                </div>
                <div className="booknow-field">
                  <label htmlFor="phone">Phone</label>
                  <input className="book-input" id="phone" name="phone" type="tel" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} />
                </div>
                <button className="portfolio-book-btn" onClick={handleNext} type="button">Next</button>
              </>
            )}
            {step === 2 && (
              <>
                <div className="booknow-field">
                  <label htmlFor="projectTitle">Project Title<span className="required">*</span></label>
                  <input className="book-input" id="projectTitle" name="projectTitle" type="text" placeholder="Project Title" required value={form.projectTitle} onChange={handleChange} />
                </div>
                <div className="booknow-field">
                  <label htmlFor="projectType">Project Type<span className="required">*</span></label>
                  <select className="book-input" id="projectType" name="projectType" required value={form.projectType} onChange={handleChange}>
                    <option value="" disabled>Select Project Type</option>
                    {SERVICE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
                <div className="booknow-field">
                  <label htmlFor="projectDeadline">Project Deadline<span className="required">*</span></label>
                  <input className="book-input" id="projectDeadline" name="projectDeadline" type="date" required value={form.projectDeadline} onChange={handleChange} />
                </div>
                <div className="booknow-field">
                  <label htmlFor="projectDescription">Project Description<span className="required">*</span></label>
                  <textarea className="book-input" id="projectDescription" name="projectDescription" placeholder="Project Description" rows={5} required value={form.projectDescription} onChange={handleChange} />
                </div>
                <div className="booknow-field">
                  <label htmlFor="attachments">Attachments</label>
                  <input className="book-input" id="attachments" name="attachments" type="file" multiple onChange={handleChange} />
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <button className="portfolio-book-btn" onClick={handleBack} type="button">Back</button>
                  <button className="portfolio-book-btn" onClick={handleNext} type="button">Next</button>
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <div className="booknow-field">
                  <label htmlFor="budget">Budget (USD)<span className="required">*</span></label>
                  <input className="book-input" id="budget" name="budget" type="text" placeholder="Budget (USD)" required value={form.budget} onChange={handleChange} />
                </div>
                <label className="book-checkbox"><input type="checkbox" name="emailStatus" checked={form.emailStatus} onChange={handleChange} /> Email me status updates</label>
                <label className="book-checkbox"><input type="checkbox" name="privacy" checked={form.privacy} onChange={handleChange} required /> I accept the privacy policy<span className="required">*</span></label>
                <label className="book-checkbox"><input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} /> Send me the newsletter</label>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <button className="portfolio-book-btn" onClick={handleBack} type="button">Back</button>
                  <button className="portfolio-book-btn" type="submit">Send Inquiry</button>
                </div>
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

export default BookNow;
