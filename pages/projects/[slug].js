import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import ayurvedic_compass from "../../public/img/Ayurveda_compass.png";
import dr_safdarian from "../../public/img/dermatology_clinic.png";

export default function projectslug() {

    const [project, setProject] = useState(null)

    const projects = [
        {
            title: "Dr Safdarian Clinic",
            description: "I designed high-fidelity pages for Dr. Negin Safdarian's clinic using Figma, followed by developing a responsive website with Next.js and Material UI. The site is optimized for SEO with semantic HTML and server-side rendering (SSR), ensuring faster load times and enhanced search engine visibility.",
            link: "https://www.neginsafdarian.com",   // broken url 
            image: dr_safdarian,
            category: "code & design",
            skills: ["Figma", "Next.js", "Material UI"],
            date: "April 2023",
            slug: "dr-safdarian-clinic",
            // designLink: "https://www.figma.com/file/your-figma-link" // replace with your Figma link or screenshots
        },
        {
            title: "Ayurvedic Compass Website Design",
            description: "For Ayurvedic Compass, I collaborated with a teammate on a two-person team to design an MVP focused on making Ayurvedic wellness information more accessible. Using Figma, we developed the application's initial interface and interactive prototypes, focusing on intuitive navigation, clear information presentation, and a simple, user-friendly experience. The project allowed us to explore how digital design can help users discover holistic health concepts and natural approaches to well-being.",
            image: ayurvedic_compass,
            category: "design",
            skills: ["Figma", "Prototyping"],
            date: "Jan 2025",
            designLink: "https://www.figma.com/design/TJR9WP28MOuGDY45kOEDSy/Ayurvedic-Compass?node-id=261-1927&t=CVSPwrHFBs6nzWRv-0",
            slug: "ayurvedic-compass-design"
        }
    ]

    const router = useRouter()
    const { slug } = router.query;

    useEffect(() => {
        const tempProject = projects.find(project => project.slug === slug)
        setProject(tempProject)
    }, [slug])

    return <>
        <Head>
            <title>{slug}</title>
        </Head>

        {project && (<div className="projectslug">
            <div className="projectslugimg">
                <div className="container">
                    <div className="proslugimg">
                        <Image src={project.image} alt={project.title} />
                    </div>
                    <div className="projectsluginfo">
                        <div className="leftmainproinfo">
                            <h1>{project.title}</h1>
                            <p>{project.description}</p>

                            {/* ----------------------------
                                CHANGED PART: Disabled Live Preview button with caption
                                ---------------------------- */}
                            {project.link && project.title === "Dr Safdarian Clinic" ? (
                                project.link && <a target="_blank" rel="noopener noreferrer" href={project.link}>Live Preview</a>
                            ) : (
                                project.link && <a target="_blank" rel="noopener noreferrer" href={project.link}>Live Preview</a>
                            )}
                            {/* ----------------------------
                                END CHANGED PART
                                ---------------------------- */}

                        </div>
                        <div className="rightmainproinfo">
                            <div>
                                <h3>Category</h3>
                                <h2>{project.category}</h2>
                            </div>
                            <div>
                                <h3>Skills Used</h3>
                                <h2>{project.skills.join(', ')}</h2>
                            </div>
                            <div>
                                <h3>Date</h3>
                                <h2>{project.date}</h2>
                            </div>
                            <div>
                                {project.designLink && (
                                    <>
                                        <h3>Links</h3>
                                        <h2>
                                            <a target="_blank" rel="noopener noreferrer" href={project.designLink}>
                                                <u>Figma / Wireframes</u>
                                            </a>
                                        </h2>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>)}
    </>
}
