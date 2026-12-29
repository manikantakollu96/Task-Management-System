import "./LandingPage.css";

const features = [
    { number: "01", title: "Task Assignment", description: "Create clear assignments and make sure every task has an owner and a deadline." },
    { number: "02", title: "Progress Tracking", description: "See what is pending, in progress, and complete from one shared workspace." },
    { number: "03", title: "Employee Management", description: "Keep your team organized and make employee information easy to manage." },
    { number: "04", title: "Role-Based Access", description: "Give admins and employees the tools and access suited to their work." },
];

function LandingPage() {
    return (
        <div className="landing-page">
            <header className="landing-header">
                <a className="landing-brand" href="/" aria-label="Task Management System home">
                    <span className="landing-brand-mark" aria-hidden="true">T</span>
                    <span>Task Management System</span>
                </a>
                <nav className="landing-nav" aria-label="Main navigation">
                    <a className="landing-nav-active" href="/">Home</a>
                    <a href="#features">Features</a>
                    <a href="/login">Login</a>
                    <a className="landing-nav-cta" href="/register">Register</a>
                </nav>
            </header>

            <main>
                <section className="landing-hero">
                    <div className="landing-hero-copy">
                        <span className="landing-eyebrow"><span /> YOUR TEAM, IN SYNC</span>
                        <h1>Manage Tasks.<br />Track Progress.<br /><span>Stay Organized.</span></h1>
                        <p>A smart workspace for admins and employees to manage tasks efficiently.</p>
                        <div className="landing-hero-actions">
                            <a className="landing-button landing-button-primary" href="/register">Get Started <span aria-hidden="true">→</span></a>
                            <a className="landing-button landing-button-secondary" href="/login">Login</a>
                        </div>
                        <div className="landing-trust-note"><span aria-hidden="true">✓</span> A clearer way to work together</div>
                    </div>
                    <div className="landing-hero-visual" aria-hidden="true">
                        <div className="landing-orbit landing-orbit-one" />
                        <div className="landing-orbit landing-orbit-two" />
                        <div className="landing-work-card">
                            <div className="landing-work-card-top"><span>WORKSPACE OVERVIEW</span><span className="landing-live-dot" /></div>
                            <div className="landing-work-heading">Your team at a glance</div>
                            <div className="landing-work-subheading">A little progress every day adds up.</div>
                            <div className="landing-progress-label"><span>Weekly progress</span><strong>72%</strong></div>
                            <div className="landing-progress-track"><span /></div>
                            <div className="landing-work-divider" />
                            <div className="landing-task-row"><span className="landing-task-check">✓</span><span className="landing-task-copy"><strong>Prepare project brief</strong><small>Completed</small></span><span className="landing-task-status done">Done</span></div>
                            <div className="landing-task-row"><span className="landing-task-check active">↗</span><span className="landing-task-copy"><strong>Review team milestones</strong><small>Due today</small></span><span className="landing-task-status in-progress">In progress</span></div>
                            <div className="landing-task-row"><span className="landing-task-check pending">·</span><span className="landing-task-copy"><strong>Share weekly update</strong><small>Coming up</small></span><span className="landing-task-status upcoming">Upcoming</span></div>
                            <div className="landing-team-strip"><div className="landing-avatar avatar-one">A</div><div className="landing-avatar avatar-two">M</div><div className="landing-avatar avatar-three">J</div><span>Everyone moving forward</span></div>
                        </div>
                        <div className="landing-floating-card"><span className="landing-floating-icon">↗</span><span><strong>On the right track</strong><small>Progress is easy to see</small></span></div>
                    </div>
                </section>

                <section className="landing-features" id="features">
                    <div className="landing-section-heading"><div><span className="landing-eyebrow">MADE FOR THE WAY YOU WORK</span><h2>Everything your team needs<br />to move forward.</h2></div><p>Keep responsibilities clear, work visible, and your whole team on the same page.</p></div>
                    <div className="landing-feature-grid">
                        {features.map((feature) => <article className="landing-feature-card" key={feature.title}><span className="landing-feature-number">{feature.number}</span><h3>{feature.title}</h3><p>{feature.description}</p><span className="landing-feature-arrow" aria-hidden="true">↗</span></article>)}
                    </div>
                </section>
            </main>

            <footer className="landing-footer"><a className="landing-brand" href="/" aria-label="Task Management System home"><span className="landing-brand-mark" aria-hidden="true">T</span><span>Task Management System</span></a><span>Task Management System | Developed by Kollu Manikanta</span></footer>
        </div>
    );
}

export default LandingPage;
