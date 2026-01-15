// App.jsx
import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900";
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="relative font-sans">
      {/* Dark/Light Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-2 bg-gray-200 dark:bg-gray-700 rounded-full hover:scale-110 transition-transform"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
        {/* 3D Canvas */}
        <Canvas className="absolute top-0 left-0 w-full h-full">
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>

        <h1 className="text-5xl md:text-6xl font-bold z-10 text-center drop-shadow-lg">
          Smart System for Green Buildings
        </h1>
        <p className="mt-4 text-xl md:text-2xl z-10 text-center max-w-xl drop-shadow-md">
          Monitor energy, water, waste, and carbon footprint in real-time. Promote sustainability with AI-driven insights.
        </p>
        <button className="mt-8 px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg text-lg font-semibold transition-transform hover:scale-105 z-10 drop-shadow-lg">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 md:px-20 bg-gray-100 dark:bg-gray-800 transition-colors duration-500">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Real-Time Monitoring", desc: "Track energy, water, waste, and transport in real-time using IoT sensors." },
            { title: "Carbon Footprint Calculator", desc: "Automatically calculate carbon emissions and identify hotspots." },
            { title: "AI Sustainability Tips", desc: "Get intelligent suggestions to reduce environmental impact." },
            { title: "Interactive Dashboard", desc: "Visualize trends and metrics with dynamic analytics." },
            { title: "User Engagement", desc: "Gamified challenges, leaderboards, and eco-rewards for students and staff." },
            { title: "Centralized Platform", desc: "Unified web and mobile platform for easy management of all environmental parameters." },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-700 dark:text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 md:px-20">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
        <div className="space-y-8 max-w-4xl mx-auto">
          {[
            "IoT sensors collect real-time data on energy, water, waste, and transportation.",
            "Data is processed on a centralized platform for visualization and analysis.",
            "AI module generates sustainability suggestions based on insights.",
            "Users engage with challenges, eco-scores, and leaderboards to reduce environmental impact.",
          ].map((step, idx) => (
            <div
              key={idx}
              className="p-6 border-l-4 border-green-500 bg-gray-50 dark:bg-gray-700 dark:border-green-400 rounded-lg hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-2">Step {idx + 1}</h3>
              <p className="text-gray-700 dark:text-gray-200">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-20 bg-gray-900 text-white text-center">
        <p>© 2025 HH301 Green Building Monitoring. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
