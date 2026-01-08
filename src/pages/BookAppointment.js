import React, { useState, useEffect } from 'react';

const BookAppointment = () => {
    const [newlyBookedAppointment, setNewlyBookedAppointment] = useState(null);
    const [services, setServices] = useState([]);
    const [serviceId, setServiceId] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [description, setDescription] = useState('');
    const [patientName, setPatientName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const hardcodedServices = [
            { id: 1, name: 'Ortho' },
            { id: 2, name: 'Neuro' },
            { id: 3, name: 'Pediatric' },
            { id: 4, name: 'Geriatric' },
            { id: 5, name: 'Obstetric' },
            { id: 6, name: 'Sports Rehabilitation' },
            { id: 7, name: 'Traction' },
            { id: 8, name: 'Cupping Therapies' },
        ];
        setServices(hardcodedServices);
        if (hardcodedServices.length > 0) {
            setServiceId(hardcodedServices[0].id.toString());
        }
    }, []);

    const handleBookingConfirmation = async (e) => {
        e.preventDefault();
        setMessage('');
        setNewlyBookedAppointment(null);
        setLoading(true);

        // Validation
        if (!patientName || !mobileNumber || !email || !serviceId || !date || !time) {
            setMessage('Please fill out all required fields.');
            setLoading(false);
            return;
        }

        if (mobileNumber.length !== 10) {
            setMessage('Please enter a valid 10-digit mobile number.');
            setLoading(false);
            return;
        }

        const parsedServiceId = parseInt(serviceId, 10);
        if (isNaN(parsedServiceId)) {
            setMessage('Please select a valid service.');
            setLoading(false);
            return;
        }

        const appointmentDateTime = new Date(`${date}T${time}`);
        if (isNaN(appointmentDateTime.getTime())) {
            setMessage('Please enter a valid date and time.');
            setLoading(false);
            return;
        }

        // Check if date is in the past
        if (appointmentDateTime < new Date()) {
            setMessage('Please select a future date and time.');
            setLoading(false);
            return;
        }

        try {
            const selectedService = services.find(s => s.id === parsedServiceId);
            const appointmentData = {
                service: selectedService ? selectedService.name : '',
                appointmentDate: appointmentDateTime.toISOString(),
                doctorName: '', // Can be set by admin later
                patientName: patientName,
                mobile: mobileNumber,
                email: email,
                description: description
            };

            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/appointments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: JSON.stringify(appointmentData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to book appointment');
            }

            const data = await response.json();
            setNewlyBookedAppointment(data);
            setShowModal(true);

            // Reset form
            setPatientName('');
            setMobileNumber('');
            setEmail('');
            setServiceId(services.length > 0 ? services[0].id.toString() : '');
            setDate('');
            setTime('');
            setDescription('');
        } catch (error) {
            console.error('Failed to book appointment:', error);
            setMessage(`Booking failed: ${error.message || 'An unexpected error occurred. Please try again.'}`);
        } finally {
            setLoading(false);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setNewlyBookedAppointment(null);
    };

    // Simple Modal Component
    const Modal = ({ show, onClose, children }) => {
        if (!show) return null;

        return (
            <div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000
                }}
                onClick={onClose}
            >
                <div
                    style={{
                        backgroundColor: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        maxWidth: '500px',
                        width: '90%',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {children}
                </div>
            </div>
        );
    };

    return (
        <div style={{
            minHeight: '100vh',
            padding: '2rem',
            backgroundColor: '#f5f5f5'
        }}>
            <div style={{
                maxWidth: '800px',
                margin: '0 auto',
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}>
                <h1 style={{
                    marginBottom: '2rem',
                    color: '#2c3e50',
                    textAlign: 'center'
                }}>
                    Book Your Appointment
                </h1>

                <form onSubmit={handleBookingConfirmation} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="patientName" style={{ fontWeight: 'bold', color: '#555' }}>
                            Patient Name <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            id="patientName"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            required
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="mobileNumber" style={{ fontWeight: 'bold', color: '#555' }}>
                            Mobile Number <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="tel"
                            id="mobileNumber"
                            value={mobileNumber}
                            onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            required
                            placeholder="10 digits"
                            maxLength="10"
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="email" style={{ fontWeight: 'bold', color: '#555' }}>
                            Email <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="service" style={{ fontWeight: 'bold', color: '#555' }}>
                            Service <span style={{ color: 'red' }}>*</span>
                        </label>
                        <select
                            id="service"
                            value={serviceId}
                            onChange={(e) => setServiceId(e.target.value)}
                            required
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                backgroundColor: 'white'
                            }}
                        >
                            {services.map((service) => (
                                <option key={service.id} value={service.id}>
                                    {service.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="date" style={{ fontWeight: 'bold', color: '#555' }}>
                            Date <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="date"
                            id="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="time" style={{ fontWeight: 'bold', color: '#555' }}>
                            Time <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="time"
                            id="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            required
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label htmlFor="description" style={{ fontWeight: 'bold', color: '#555' }}>
                            Description of Issue
                        </label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows="4"
                            style={{
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                fontFamily: 'inherit',
                                resize: 'vertical'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: '0.75rem 2rem',
                            backgroundColor: loading ? '#ccc' : '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            marginTop: '1rem'
                        }}
                    >
                        {loading ? 'Booking...' : 'Confirm Booking'}
                    </button>
                </form>

                {message && (
                    <p style={{
                        marginTop: '1rem',
                        padding: '1rem',
                        backgroundColor: message.includes('failed') ? '#fee' : '#efe',
                        color: message.includes('failed') ? '#c00' : '#060',
                        borderRadius: '4px',
                        textAlign: 'center'
                    }}>
                        {message}
                    </p>
                )}
            </div>

            <Modal show={showModal} onClose={closeModal}>
                <h2 style={{ marginBottom: '1rem', color: '#2c3e50' }}>
                    Appointment Scheduled Successfully!
                </h2>
                <div style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
                    <p><strong>Patient:</strong> {newlyBookedAppointment?.patientName}</p>
                    <p><strong>Date & Time:</strong> {newlyBookedAppointment?.appointmentDate && new Date(newlyBookedAppointment.appointmentDate).toLocaleString()}</p>
                </div>
                <button
                    onClick={closeModal}
                    style={{
                        padding: '0.75rem 2rem',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        width: '100%'
                    }}
                >
                    OK
                </button>
            </Modal>
        </div>
    );
};

export default BookAppointment;

