import { useEffect, useState } from "react";

function App() {

  const [metrics, setMetrics] = useState(null);

  useEffect(() => {

    const fetchMetrics = () => {
      fetch("/api/metrics")
        .then((res) => res.json())
        .then((data) => {
          setMetrics(data);
        });
    };

    fetchMetrics();

    const interval = setInterval(fetchMetrics, 2000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-800">

        <h1 className="text-3xl font-bold text-blue-400">
          DevOps Dashboard
        </h1>

        <div className="flex gap-6 text-gray-300">
          <p>Home</p>
          <p>Containers</p>
          <p>Monitoring</p>
        </div>

      </nav>

      <main className="p-10">

        <div className="mb-10">

          <h2 className="text-5xl font-bold mb-4">
            AWS DevOps Monitoring
          </h2>

          <p className="text-gray-400 text-lg">
            Docker • Linux • React • Express
          </p>

        </div>

        {metrics && (

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-2xl font-semibold mb-3">
                Hostname
              </h3>

              <p className="text-blue-400 text-xl">
                {metrics.hostname}
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-2xl font-semibold mb-3">
                CPU Cores
              </h3>

              <p className="text-green-400 text-xl">
                {metrics.cpuCores}
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-2xl font-semibold mb-3">
                Platform
              </h3>

              <p className="text-yellow-400 text-xl">
                {metrics.platform}
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-2xl font-semibold mb-3">
                CPU Usage
              </h3>

              <p className="text-red-400 text-xl">
                {metrics.cpuUsage}
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-2xl font-semibold mb-3">
                Free Memory
              </h3>

              <p className="text-purple-400 text-xl">
                {(metrics.freeMemory / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h3 className="text-2xl font-semibold mb-3">
                Uptime
              </h3>

              <p className="text-orange-400 text-xl">
                {Math.floor(metrics.uptime)} sec
              </p>
            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default App;
