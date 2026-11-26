import { useEffect, useState } from "react";
import { getServices } from "../lib/api.js";

export default function Services() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        getServices(controller.signal)
            .then((data) => {
                if (!Array.isArray(data)) {
                    throw new Error("The server returned an invalid services list.");
                }
                if (!controller.signal.aborted) setServices(data);
            })
            .catch((requestError) => {
                if (!controller.signal.aborted) setError(requestError.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, []);

    return (
        <main className="content-page">
            <h1>My Services</h1>
            <p>Here are some services I offer to help clients achieve their goals.</p>
            {loading && <p role="status">Loading services...</p>}
            {error && <p className="form-feedback error" role="alert">{error}</p>}
            {!loading && !error && services.length === 0 && (
                <p>No services are available yet.</p>
            )}
            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service._id}>
                    <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                </article>
              ))}
            </div>
        </main>
    )
}