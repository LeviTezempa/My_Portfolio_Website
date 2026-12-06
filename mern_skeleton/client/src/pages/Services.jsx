import { useEffect, useState } from "react";
import { getServices } from "../lib/api.js";

const featuredServices = [
    {
        id: "web-applications",
        title: "Simple Web Applications",
        description: "Small functional apps such as task managers, study tools, and basic CRUD systems.",
    },
    {
        id: "ui-ux-design",
        title: "UI/UX Design",
        description: "Simple and intuitive layouts that improve user experience.",
    },
    {
        id: "full-stack-development",
        title: "Full-Stack Development",
        description: "Complete applications from frontend design to backend logic.",
    },
    {
        id: "ai-assisted-tools",
        title: "AI-Assisted Tools",
        description: "Smart utilities powered by basic AI and automation concepts.",
    },
    {
        id: "data-handling",
        title: "Data Handling",
        description: "Organized, accurate, and structured data for reliable results.",
    },
    {
        id: "problem-solving",
        title: "Problem Solving",
        description: "Practical solutions built through strong software engineering principles.",
    },
    {
        id: "video-editing",
        title: "Video Editing",
        description: "Clean and simple video edits for short clips, social media content, and personal projects.",
    },
    {
        id: "graphic-design",
        title: "Poster & Graphic Design",
        description: "Minimal and modern posters or graphics for events, promotions, or personal branding.",
    },
];

export default function Services() {
    const [services, setServices] = useState(featuredServices);
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        getServices(controller.signal)
            .then((data) => {
                if (!Array.isArray(data)) {
                    throw new Error("The server returned an invalid services list.");
                }
                if (!controller.signal.aborted) {
                    if (data.length > 0) {
                        setServices(data);
                    } else {
                        setNotice("No services are saved in the database yet; showing the featured services.");
                    }
                }
            })
            .catch((requestError) => {
                if (!controller.signal.aborted) {
                    console.error("Could not load services:", requestError);
                }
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
            {notice && <p className="form-feedback" role="status">{notice}</p>}
            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service._id || service.id}>
                    <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                </article>
              ))}
            </div>
        </main>
    )
}