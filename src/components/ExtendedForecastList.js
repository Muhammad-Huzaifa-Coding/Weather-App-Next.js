export default function ExtendedForecastList({ forecastData, onSelect }) {
  if (!forecastData || forecastData.length === 0) return null;

  return (
    <div className="w-full bg-[#111] border border-white/5 p-8 rounded-[2rem] shadow-xl h-full">
      <h3 className="text-white text-xl font-bold mb-8">5-Day Forecast</h3>
      <div className="space-y-4">
        {forecastData.map((day, i) => (
          <div 
            key={i} 
            onClick={() => onSelect(day)}
            className="flex justify-between items-center group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
          >
            <div className="flex items-center gap-4">
              <img 
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} 
                alt="icon" 
                className="w-10 h-10"
              />
              <div>
                <p className="text-white font-bold text-lg leading-none">
                  {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  {new Date(day.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white text-2xl font-black">{Math.round(day.main.temp)}°</p>
              <p className="text-[9px] text-blue-500 font-bold opacity-0 group-hover:opacity-100 uppercase">View</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}