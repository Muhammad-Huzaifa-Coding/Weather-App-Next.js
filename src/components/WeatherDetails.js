export default function WeatherDetails({ data }) {
  if (!data || !data.main) return null;

  const stats = [
    { label: "Humidity", value: `${data.main.humidity}%`, icon: "💧" },
    { label: "Wind Speed", value: `${data.wind.speed} m/s`, icon: "💨" },
    { label: "Feels Like", value: `${Math.round(data.main.feels_like)}°C`, icon: "🌡️" },
    { label: "Pressure", value: `${data.main.pressure} hPa`, icon: "⏲️" },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mt-6">
      {stats.map((item, i) => (
        <div key={i} className="bg-[#111] border border-white/5 p-6 rounded-[1.8rem] hover:bg-[#1a1a1a] transition-all">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">{item.label}</p>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{item.icon}</span>
            <p className="text-white text-2xl font-bold tracking-tight">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}