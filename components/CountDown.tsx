import React, { useState, useEffect } from 'react';

const CountDown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set deadline to 7 days from now for demo purposes
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 7);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = deadline.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex space-x-4 justify-center py-6">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="bg-white text-brand-red font-black text-3xl md:text-5xl p-3 md:p-4 rounded-lg shadow-lg min-w-[70px] md:min-w-[100px] text-center">
            {String(value).padStart(2, '0')}
          </div>
          <span className="text-gray-400 text-xs md:text-sm uppercase mt-2 font-bold tracking-widest">{unit}</span>
        </div>
      ))}
    </div>
  );
};

export default CountDown;