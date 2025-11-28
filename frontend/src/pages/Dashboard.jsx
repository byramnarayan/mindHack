import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="dashboard">
            <div className="container">
                <motion.div
                    className="dashboard-header"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1>Welcome back, {user?.username}! 🎉</h1>
                    <p>Your wellness dashboard</p>
                </motion.div>

                <motion.div
                    className="stats-grid"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="stat-card card-coral">
                        <div className="stat-icon">⭐</div>
                        <div className="stat-content">
                            <h3>{user?.points || 0}</h3>
                            <p>Total Points</p>
                        </div>
                    </div>

                    <div className="stat-card card-teal">
                        <div className="stat-icon">🔥</div>
                        <div className="stat-content">
                            <h3>0</h3>
                            <p>Day Streak</p>
                        </div>
                    </div>

                    <div className="stat-card card-yellow">
                        <div className="stat-icon">🏆</div>
                        <div className="stat-content">
                            <h3>Seed</h3>
                            <p>Current Level</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="welcome-message"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <h2>🌱 Your Journey Starts Here!</h2>
                    <p>
                        Welcome to mindX Agent! This is your personal wellness dashboard where
                        you'll track your progress, connect with the community, and grow stronger
                        every day.
                    </p>
                    <p className="coming-soon">
                        ✨ More features coming soon: AI Chat, Journaling, Mood Tracking, and more!
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
