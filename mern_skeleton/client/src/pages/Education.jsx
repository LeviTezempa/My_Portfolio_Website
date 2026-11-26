import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getQualifications } from '../lib/api.js';
import { useAuth } from '../lib/useAuth.js';

const education = [
  {
    id: 1,
    school: "Centennial College",
    program: "Software Engineering Technology (Artificial Intelligence)",
    years: "2026 – Present",
    location: "Toronto, Ontario",
    description: "Focused on AI, full‑stack development, and modern software engineering practices."
  },
  {
    id: 2,
    school: "University of Bamenda",
    program: "Bachelor of Technology in Software Engineering",
    years: "2024 – 2025",
    location: "Bamenda, Cameroon",
    description: "Built strong foundations in programming, algorithms, and software design."
  },
  {
    id: 3,
    school: "IUGET University",
    program: "Higher National Diploma (HND) in Software Engineering",
    years: "2021 – 2023",
    location: "Douala, Cameroon",
    description: "Developed my foundations in software engineering and programming languages."
  }
];

export default function Education() {
    const { session } = useAuth();
    const [items, setItems] = useState(education);
    const [notice, setNotice] = useState('');
    const canManage = session?.user.role === 'admin';

    useEffect(() => {
        const controller = new AbortController();

        getQualifications(controller.signal)
            .then((data) => {
                if (!Array.isArray(data)) {
                    throw new Error('The server returned an invalid qualification list.');
                }
                if (controller.signal.aborted) return;
                if (data.length > 0) {
                    setItems(data);
                } else {
                    setNotice('No education records are saved in the database yet; showing the featured qualifications.');
                }
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setNotice(`${error.message} Showing the featured qualifications instead.`);
                }
            });

        return () => controller.abort();
    }, []);

    return (
        <main className="content-page">
            <h1>My Education</h1>
            <p>Here is a summary of my educational background and qualifications.</p>
            {notice && <p className="form-feedback" role="status">{notice}</p>}
            {items.map((edu) => (
            <article className="education-card" key={edu._id || edu.id}>
                <div className="education-card-heading">
                    <h2>{edu.school}</h2>
                    {canManage && edu._id && (
                        <Link
                            className="button button-secondary education-manage-button"
                            to="/admin#admin-qualifications"
                            state={{ editTarget: { resource: 'qualifications', id: edu._id } }}
                        >
                            Edit in admin
                        </Link>
                    )}
                </div>
                <p className="education-program">{edu.program}</p>
                <p><strong>{edu.years}</strong> · {edu.location}</p>
                {edu.description && <p>{edu.description}</p>}
            </article>
        ))}
        </main>
    )
};