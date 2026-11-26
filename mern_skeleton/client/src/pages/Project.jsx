import { useEffect, useState } from 'react';
import { getProjects } from '../lib/api.js';

const projects = [
    {
        id: 1,
        name: "A Weather App",
        description: "I designed and built a simple React weather dashboard connected to a weather API. The result is a focused interface for searching a location and viewing current conditions.",
        role: "Frontend development and API integration",
        outcome: "A functional weather tool with a clear, responsive layout.",
        image: "/img/project_1.png"
    },
    {
        id: 2,
        name: "A News App",
        description: "I built a React news experience that organizes current stories into a browsable home feed with category-focused content.",
        role: "UI development, component design, and data handling",
        outcome: "A polished news interface that makes stories easy to scan.",
        image: "/img/project_2.png"
    },
    {
        id: 3,
        name: "A Face Recognition Employee Attendance System",
        description: "I developed a Python and OpenCV attendance concept that uses face recognition to identify employees and record attendance.",
        role: "Python development and computer-vision implementation",
        outcome: "An automated attendance workflow that demonstrates practical AI use.",
        image: "/img/project_2a.png"
    }
]

export default function Project() {
    const [items, setItems] = useState(projects);
    const [notice, setNotice] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        getProjects(controller.signal)
            .then((data) => {
                if (!Array.isArray(data)) {
                    throw new Error('The server returned an invalid project list.');
                }
                if (controller.signal.aborted) return;
                if (data.length > 0) {
                    setItems(data);
                } else {
                    setNotice('No projects are saved in the database yet; showing the featured projects.');
                }
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setNotice(`${error.message} Showing the featured projects instead.`);
                }
            });

        return () => controller.abort();
    }, []);

    return (
        <main className="content-page projects-page">
            <h1>My Projects</h1>
            <p>Here are some projects I've built to strengthen 
                my skills in AI, web development, and practical software design.
            </p>
            {notice && <p className="form-feedback" role="status">{notice}</p>}
            {items.map((project) => (
                <article className="project-card" key={project._id || project.id}>
                    <img src={project.image || '/img/project_1.png'} alt={project.name} />
                    <div className="project-card-copy">
                        <h2>{project.name}</h2>
                        {project.description && <p>{project.description}</p>}
                        {project.role && <p><strong>My role:</strong> {project.role}</p>}
                        {project.outcome && <p><strong>Outcome:</strong> {project.outcome}</p>}
                    </div>
                </article>
            ))}
        </main>
    )
}