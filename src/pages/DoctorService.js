import React, { useEffect, useState } from "react";
//import "./ServicesPage.css";

const DoctorServices = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        // Temporary mock data
        const mockServices = [
            {
                id: 1,
                name: "Sports Injury Rehab",
                description:
                    "Specialized programs to get you back in the game, stronger than before."
            },
            {
                id: 2,
                name: "Orthopedic Care",
                description:
                    "Comprehensive care for musculoskeletal conditions and post-surgery rehabilitation."
            },
            {
                id: 3,
                name: "Neurological Rehab",
                description:
                    "Improving function and independence for patients with neurological disorders."
            },
            {
                id: 4,
                name: "Cardiopulmonary",
                description:
                    "Rehabilitation for heart and lung conditions to improve your quality of life."
            },
            {
                id: 5,
                name: "Pediatric Physiotherapy",
                description:
                    "Gentle and effective therapy for children with developmental or mobility issues."
            },
            {
                id: 6,
                name: "Geriatric Physiotherapy",
                description:
                    "Helping older adults maintain mobility, balance, and independence."
            }
        ];

        setServices(mockServices);
    }, []);

    return (
        <div className="services-page">
            <h1 className="services-title">Our Services</h1>

            <div className="services-grid">
                {services.map((service) => (
                    <div key={service.id} className="service-card">
                        <h2>{service.name}</h2>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DoctorServices;
