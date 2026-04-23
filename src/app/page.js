"use client";
import { useState, useEffect } from "react";
import MainHeroCard from "@/components/MainHeroCard";
import WeatherDetails from "@/components/WeatherDetails";
import ExtendedForecastList from "@/components/ExtendedForecastList";

export default function Home() {
  const [city, setCity] = useState("Karachi");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async (e) => {
    if (e) e.preventDefault();
    if (!city) return;
    setLoading(true);

    const key = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
    try {
      // Current Weather
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${key}`);
      const current = await res.json();

      // 5 Day Forecast
      const fRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${key}`);
      const fData = await fRes.json();

      if (res.ok && fRes.ok) {
        setWeather(current);
        // Har din ka 12:00 baje ka data filter kar rahe hain list ke liye
        const daily = fData.list.filter(item => item.dt_txt.includes("12:00:00"));
        setForecast(daily);
      } else {
        alert("City not found!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 md:p-12">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <h1 className="text-4xl font-black tracking-tighter italic">Weather App </h1>
        <form onSubmit={fetchData} className="flex gap-3">
          <input 
            type="text" 
            placeholder="Search City..." 
            className="bg-[#111] border border-white/10 px-6 py-3 rounded-full w-full md:w-80 outline-none focus:ring-2 ring-blue-500/50 transition-all"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="bg-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-500 transition-all active:scale-95">Search</button>
        </form>
      </div>

      {loading && <div className="text-center py-20 text-blue-500 animate-pulse font-bold tracking-widest">SYNCING SATELLITE...</div>}

      {weather && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 space-y-8">
            <MainHeroCard data={weather} />
            <WeatherDetails data={weather} />
          </div>
          <div className="md:col-span-4">
            <ExtendedForecastList forecastData={forecast} onSelect={(day) => setWeather(day)} />
          </div>
        </div>
      )}
    </main>
  );
}