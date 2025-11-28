import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Landing.css';

const Landing = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="landing">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <motion.div
                            className="hero-text"
                            initial="initial"
                            animate="animate"
                            variants={staggerContainer}
                        >
                            <motion.h1 variants={fadeInUp}>
                                Transform Your <br />
                                <span className="text-coral">Wellness Journey</span> <br />
                                <span className="text-teal">With Joy!</span>
                            </motion.h1>

                            <motion.p variants={fadeInUp} className="hero-description">
                                Discover the power of community-driven wellness with AI-powered insights,
                                playful challenges, and real connections that inspire lasting change through
                                our vibrant 80s-inspired platform.
                            </motion.p>

                            <motion.div variants={fadeInUp} className="hero-buttons">
                                <Link to="/register" className="btn btn-primary">
                                    Start Your Journey →
                                </Link>
                                <button className="btn btn-secondary">Watch Demo</button>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            className="hero-card"
                            initial={{ opacity: 0, x: 60 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <div className="challenge-card">
                                <div className="challenge-header">
                                    <div className="challenge-icon">🏆</div>
                                    <h3>Daily Challenge</h3>
                                </div>
                                <p className="challenge-subtitle">Complete 3 wellness activities</p>

                                <div className="challenge-list">
                                    <div className="challenge-item completed">
                                        <span className="check">✓</span>
                                        <span>Morning meditation (15 min)</span>
                                    </div>
                                    <div className="challenge-item completed">
                                        <span className="check">✓</span>
                                        <span>Hydration tracking</span>
                                    </div>
                                    <div className="challenge-item">
                                        <span className="check pending">○</span>
                                        <span>Evening reflection</span>
                                    </div>
                                </div>

                                <div className="progress-section">
                                    <h4>2/3 Complete</h4>
                                    <p className="progress-text">You're crushing it today!</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Animated Background Shapes */}
                <div className="floating-shapes">
                    <motion.div
                        className="shape shape-1"
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="shape shape-2"
                        animate={{ y: [0, -30, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="shape shape-3"
                        animate={{ y: [0, -25, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Why Choose mindX Agent?
                    </motion.h2>

                    <motion.p
                        className="section-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Experience wellness like never before with our unique blend of AI intelligence,
                        community support, and gamified challenges in a joyful, vibrant environment.
                    </motion.p>

                    <motion.div
                        className="features-grid"
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <motion.div
                            className="feature-card card-coral"
                            variants={fadeInUp}
                            whileHover={{ y: -8, boxShadow: "0 12px 40px rgba(0, 0, 0, 0.2)" }}
                        >
                            <div className="feature-icon icon-coral">✨</div>
                            <h3>AI-Powered Insights</h3>
                            <p>
                                Get personalized recommendations and insights tailored to your unique wellness
                                journey. Our AI learns from your patterns and suggests the perfect next steps.
                            </p>
                        </motion.div>

                        <motion.div
                            className="feature-card card-teal"
                            variants={fadeInUp}
                            whileHover={{ y: -8, boxShadow: "0 12px 40px rgba(0, 0, 0, 0.2)" }}
                        >
                            <div className="feature-icon icon-teal">👥</div>
                            <h3>Community Connection</h3>
                            <p>
                                Join a vibrant community of wellness enthusiasts. Share your journey, celebrate
                                wins together, and find accountability partners who truly understand.
                            </p>
                        </motion.div>

                        <motion.div
                            className="feature-card card-yellow"
                            variants={fadeInUp}
                            whileHover={{ y: -8, boxShadow: "0 12px 40px rgba(0, 0, 0, 0.2)" }}
                        >
                            <div className="feature-icon icon-yellow">🏆</div>
                            <h3>Gamified Challenges</h3>
                            <p>
                                Turn your wellness goals into exciting challenges. Earn points, unlock
                                achievements, and compete with friends in a fun, supportive environment.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta">
                <div className="container">
                    <motion.div
                        className="cta-content"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Ready to Transform Your Life?</h2>
                        <p>
                            Join thousands of people who have already started their wellness transformation.
                            Your journey to a healthier, happier you starts with a single step.
                        </p>

                        <div className="cta-buttons">
                            <Link to="/register" className="btn btn-large btn-white">
                                Start Free Today →
                            </Link>
                            <button className="btn btn-large btn-outline-white">
                                Learn More
                            </button>
                        </div>

                        <p className="cta-note">No credit card required • 14-day free trial</p>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-logo">
                            <div className="logo-icon">🧠</div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
