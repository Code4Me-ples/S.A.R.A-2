import React, { useState, useEffect } from 'react';

const HardwareDashboard = () => {
  const [sensors, setSensors] = useState({
    temperature: 5.5,
    humidity: 45,
    gas: 120
  });

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate minor fluctuations
      setSensors(prev => ({
        temperature: parseFloat((prev.temperature + (Math.random() - 0.5) * 0.5).toFixed(1)),
        humidity: Math.floor(prev.humidity + (Math.random() - 0.5) * 2),
        gas: Math.floor(prev.gas + (Math.random() - 0.5) * 10)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const isSpoiled = sensors.gas > 400 || sensors.temperature > 8;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-emerald-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-emerald-800">Hardware Monitor</h2>
        <span className="flex h-3 w-3 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
      </div>

      {isSpoiled && (
        <div className="bg-red-600 text-white p-3 rounded-md mb-4 animate-pulse flex items-center justify-center font-bold">
          ⚠️ SPOILAGE ALERT: CHECK INVENTORY IMMEDIATELY!
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        <div className={`p-4 rounded-lg border ${sensors.temperature > 8 ? 'bg-red-50 border-red-200' : 'bg-emerald-50 border-emerald-100'}`}>
          <div className="text-xs text-emerald-600 uppercase font-bold">Temp</div>
          <div className={`text-2xl font-black ${sensors.temperature > 8 ? 'text-red-600' : 'text-emerald-900'}`}>
            {sensors.temperature}°C
          </div>
        </div>
        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-100">
          <div className="text-xs text-emerald-600 uppercase font-bold">Humidity</div>
          <div className="text-2xl font-black text-emerald-900">{sensors.humidity}%</div>
        </div>
        <div className={`p-4 rounded-lg border ${sensors.gas > 400 ? 'bg-red-50 border-red-200' : 'bg-emerald-50 border-emerald-100'}`}>
          <div className="text-xs text-emerald-600 uppercase font-bold">Gas (VOC)</div>
          <div className={`text-2xl font-black ${sensors.gas > 400 ? 'text-red-600' : 'text-emerald-900'}`}>
            {sensors.gas}
          </div>
        </div>
      </div>

      <div className="mt-4 text-[10px] text-emerald-500 italic">
        * Syncing with ESP32 Sensor Hub...
      </div>
    </div>
  );
};

export default HardwareDashboard;
