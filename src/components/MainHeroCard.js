export default function MainHeroCard({ data }) {
  if (!data || !data.main) return null;

  return (
    <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden animate-in fade-in duration-500">
      <div className="relative z-10">
        <h2 className="text-3xl font-bold text-white tracking-tight">
          {data.name || "Forecast Detail"}, <span className="font-medium opacity-80">{data.sys?.country || ""}</span>
        </h2>
        <p className="text-blue-100 opacity-70 mt-1 font-medium">
          {new Date(data.dt * 1000).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        
        <div className="flex justify-between items-end mt-16">
          <div className="flex flex-col">
            <h1 className="text-9xl font-black text-white tracking-tighter leading-none">
              {Math.round(data.main.temp)}°
            </h1>
            <p className="text-xl text-white capitalize mt-2 font-medium tracking-wide">
              {data.weather[0].description}
            </p>
          </div>
          <img 
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`} 
            alt="weather icon" 
            className="w-40 h-40 drop-shadow-2xl"
          />
        </div>
      </div>
      <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-white/10 rounded-full blur-3xl text-white"></div>
    </div>
  );
}