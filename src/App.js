import React, { useState, useEffect, useRef } from "react";
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Sparkles,
  Bell,
  Home,
  BarChart3,
  Timer,
  Lightbulb,
  Settings,
  Info,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DigitalWellBeingApp = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [screenTime, setScreenTime] = useState({ hours: 0, minutes: 0 });
  const [dailyUsage, setDailyUsage] = useState([]);
  const [focusTime, setFocusTime] = useState(25 * 60);
  const [breakTime, setBreakTime] = useState(5 * 60);
  const [currentTime, setCurrentTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [totalFocusMinutes, setTotalFocusMinutes] = useState(0);
  const [currentHobby, setCurrentHobby] = useState(null);
  const [showHobby, setShowHobby] = useState(false);
  const timerRef = useRef(null);

  const hobbies = [
    {
      title: "Deep Breathing",
      desc: "Take 5 deep breaths. Inhale for 4, hold for 4, exhale for 6.",
      icon: "🌬️",
    },
    {
      title: "Sketch Something",
      desc: "Grab a pen and doodle whatever comes to mind. No judgment!",
      icon: "✏️",
    },
    {
      title: "Find Something Blue",
      desc: "Look around and find 5 blue objects. Notice their shades.",
      icon: "🔵",
    },
    {
      title: "Mindful Walk",
      desc: "Take a 5-minute walk. Feel your feet touching the ground.",
      icon: "🚶",
    },
    {
      title: "Listen to Nature",
      desc: "Play calm music or nature sounds for 10 minutes.",
      icon: "🎵",
    },
    {
      title: "Stretch",
      desc: "Do gentle stretches. Roll your shoulders, neck, and wrists.",
      icon: "🧘",
    },
    {
      title: "Water Break",
      desc: "Drink a full glass of water slowly. Stay hydrated!",
      icon: "💧",
    },
    {
      title: "Gratitude Moment",
      desc: "Think of 3 things you're grateful for right now.",
      icon: "🙏",
    },
    {
      title: "Look Outside",
      desc: "Gaze out a window for 2 minutes. Rest your eyes.",
      icon: "🪟",
    },
    {
      title: "Quick Tidy",
      desc: "Organize your desk or a small space. Clear the clutter.",
      icon: "✨",
    },
  ];

  const motivationalQuotes = [
    "Your mind is a garden. Nurture it with presence, not screens.",
    "Rest is not idleness. It's an essential part of growth.",
    "The present moment is the only moment available to us.",
    "Digital detox = mental refresh. You deserve this break.",
    "Your attention is precious. Spend it wisely.",
    "Disconnect to reconnect with yourself.",
    "Small breaks create big changes.",
  ];

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            if (!isBreak) {
              setSessionsCompleted((s) => s + 1);
              setTotalFocusMinutes((m) => m + focusTime / 60);
            }
            setIsBreak(!isBreak);
            return isBreak ? focusTime : breakTime;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, isBreak, focusTime, breakTime]);

  const addScreenTime = () => {
    const totalMinutes =
      parseInt(screenTime.hours) * 60 + parseInt(screenTime.minutes);
    if (totalMinutes > 0) {
      const today = new Date().toLocaleDateString();
      const existing = dailyUsage.find((d) => d.date === today);
      if (existing) {
        setDailyUsage(
          dailyUsage.map((d) =>
            d.date === today ? { ...d, minutes: d.minutes + totalMinutes } : d
          )
        );
      } else {
        setDailyUsage([...dailyUsage, { date: today, minutes: totalMinutes }]);
      }
      setScreenTime({ hours: 0, minutes: 0 });
    }
  };

  const getTodayTotal = () => {
    const today = new Date().toLocaleDateString();
    const todayData = dailyUsage.find((d) => d.date === today);
    return todayData ? todayData.minutes : 0;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsBreak(false);
    setCurrentTime(focusTime);
  };

  const generateHobby = () => {
    const random = hobbies[Math.floor(Math.random() * hobbies.length)];
    setCurrentHobby(random);
    setShowHobby(true);
    setTimeout(() => setShowHobby(false), 8000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const getHealthStatus = (minutes) => {
    if (minutes < 120)
      return { text: "Healthy", color: "text-green-600", bg: "bg-green-100" };
    if (minutes < 240)
      return {
        text: "Moderate",
        color: "text-yellow-600",
        bg: "bg-yellow-100",
      };
    return { text: "High Usage", color: "text-red-600", bg: "bg-red-100" };
  };

  const pieData = [
    { name: "Used", value: getTodayTotal() },
    { name: "Remaining", value: Math.max(0, 480 - getTodayTotal()) },
  ];

  const COLORS = ["#94a3b8", "#e2e8f0"];

  const NavBar = () => (
    <nav className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-emerald-600" />
            <h1 className="text-xl font-light text-slate-800">
              Digital Well-Being
            </h1>
          </div>
          <div className="flex gap-1">
            {[
              { id: "home", icon: Home, label: "Home" },
              { id: "screen", icon: BarChart3, label: "Screen Time" },
              { id: "focus", icon: Timer, label: "Focus" },
              { id: "hobbies", icon: Lightbulb, label: "Hobbies" },
              { id: "about", icon: Info, label: "About" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`p-2 rounded-lg transition-all ${
                  currentPage === item.id
                    ? "bg-emerald-100 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
                title={item.label}
              >
                <item.icon className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center py-12">
        <h2 className="text-4xl font-light text-slate-800 mb-4">
          Welcome to Your Sanctuary
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          A peaceful space to reconnect with yourself, track your digital
          habits, and cultivate mindfulness.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
          <BarChart3 className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="text-xl font-light text-slate-800 mb-2">
            Track Screen Time
          </h3>
          <p className="text-slate-600">
            Monitor your daily device usage with gentle visual feedback.
          </p>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
          <Timer className="w-10 h-10 text-emerald-500 mb-4" />
          <h3 className="text-xl font-light text-slate-800 mb-2">
            Focus Sessions
          </h3>
          <p className="text-slate-600">
            Use Pomodoro technique to enhance productivity and rest.
          </p>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
          <Lightbulb className="w-10 h-10 text-amber-500 mb-4" />
          <h3 className="text-xl font-light text-slate-800 mb-2">
            Offline Activities
          </h3>
          <p className="text-slate-600">
            Discover mindful hobbies and self-care suggestions.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 text-center">
        <p className="text-2xl font-light text-slate-700 italic">
          "
          {
            motivationalQuotes[
              Math.floor(Math.random() * motivationalQuotes.length)
            ]
          }
          "
        </p>
      </div>
    </div>
  );

  const ScreenTimePage = () => {
    const todayTotal = getTodayTotal();
    const status = getHealthStatus(todayTotal);

    return (
      <div className="space-y-8 animate-fadeIn">
        <div className="text-center">
          <h2 className="text-3xl font-light text-slate-800 mb-2">
            Screen Time Tracker
          </h2>
          <p className="text-slate-600">
            Mindfully monitor your digital consumption
          </p>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm">
          <h3 className="text-xl font-light text-slate-800 mb-6">
            Add Today's Usage
          </h3>
          <div className="flex gap-4 items-end max-w-md mx-auto">
            <div className="flex-1">
              <label className="block text-sm text-slate-600 mb-2">Hours</label>
              <input
                type="number"
                min="0"
                value={screenTime.hours}
                onChange={(e) =>
                  setScreenTime({ ...screenTime, hours: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm text-slate-600 mb-2">
                Minutes
              </label>
              <input
                type="number"
                min="0"
                max="59"
                value={screenTime.minutes}
                onChange={(e) =>
                  setScreenTime({ ...screenTime, minutes: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              />
            </div>
            <button
              onClick={addScreenTime}
              className="px-6 py-3 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl font-light text-slate-800 mb-6 text-center">
              Today's Total
            </h3>
            <div className="flex justify-center mb-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center">
              <p className="text-4xl font-light text-slate-800 mb-2">
                {Math.floor(todayTotal / 60)}h {todayTotal % 60}m
              </p>
              <span
                className={`inline-block px-4 py-2 rounded-full text-sm ${status.bg} ${status.color}`}
              >
                {status.text}
              </span>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl font-light text-slate-800 mb-6">
              Usage Guidelines
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-slate-700">
                  Under 2 hours: Healthy balance
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-slate-700">
                  2-4 hours: Moderate usage
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-slate-700">
                  Over 4 hours: Consider a digital detox
                </span>
              </div>
            </div>
            {todayTotal > 240 && (
              <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-sm text-amber-800">
                  💡 You've been on your devices quite a bit today. How about a
                  mindful break?
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const FocusPage = () => {
    const progress =
      ((sessionsCompleted * focusTime) /
        60 /
        ((sessionsCompleted * focusTime) / 60 +
          (focusTime - currentTime) / 60)) *
      100;

    return (
      <div className="space-y-8 animate-fadeIn max-w-2xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-light text-slate-800 mb-2">
            Focus Timer
          </h2>
          <p className="text-slate-600">
            Embrace the rhythm of focused work and mindful breaks
          </p>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-12 shadow-sm text-center">
          <div className="mb-6">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm ${
                isBreak
                  ? "bg-blue-100 text-blue-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {isBreak ? "☕ Break Time" : "🎯 Focus Time"}
            </span>
          </div>

          <div className="text-7xl font-light text-slate-800 mb-8 font-mono">
            {formatTime(currentTime)}
          </div>

          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={toggleTimer}
              className="p-4 bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition-all shadow-md"
            >
              {isRunning ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6" />
              )}
            </button>
            <button
              onClick={resetTimer}
              className="p-4 bg-slate-200 text-slate-700 rounded-full hover:bg-slate-300 transition-all"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>

          <div className="w-full bg-slate-200 rounded-full h-3 mb-4">
            <div
              className="bg-emerald-500 h-3 rounded-full transition-all duration-300"
              style={{
                width: `${
                  (((isBreak ? breakTime : focusTime) - currentTime) /
                    (isBreak ? breakTime : focusTime)) *
                  100
                }%`,
              }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm text-center">
            <p className="text-slate-600 mb-2">Sessions Completed</p>
            <p className="text-4xl font-light text-slate-800">
              {sessionsCompleted}
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm text-center">
            <p className="text-slate-600 mb-2">Total Focus Time</p>
            <p className="text-4xl font-light text-slate-800">
              {totalFocusMinutes}m
            </p>
          </div>
        </div>

        {!isRunning && sessionsCompleted > 0 && sessionsCompleted % 4 === 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 text-center">
            <Bell className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <p className="text-blue-800">
              Wonderful work! You've completed 4 sessions. Consider taking a
              longer break (15-30 minutes).
            </p>
          </div>
        )}
      </div>
    );
  };

  const HobbiesPage = () => (
    <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-light text-slate-800 mb-2">
          Offline Activities
        </h2>
        <p className="text-slate-600">
          Rediscover the joy of screen-free moments
        </p>
      </div>

      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-12 shadow-sm text-center">
        <Lightbulb className="w-16 h-16 text-amber-500 mx-auto mb-6" />
        <h3 className="text-2xl font-light text-slate-800 mb-4">
          Need a Break?
        </h3>
        <p className="text-slate-600 mb-8">
          Let us suggest a mindful activity to refresh your mind and body
        </p>
        <button
          onClick={generateHobby}
          className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-full hover:shadow-lg transition-all text-lg"
        >
          ✨ Inspire Me
        </button>
      </div>

      {showHobby && currentHobby && (
        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-8 shadow-md border-2 border-emerald-200 animate-fadeIn">
          <div className="text-center">
            <div className="text-6xl mb-4">{currentHobby.icon}</div>
            <h3 className="text-2xl font-light text-slate-800 mb-3">
              {currentHobby.title}
            </h3>
            <p className="text-lg text-slate-600">{currentHobby.desc}</p>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {hobbies.slice(0, 6).map((hobby, idx) => (
          <div
            key={idx}
            className="bg-white/40 backdrop-blur-sm rounded-xl p-4 hover:bg-white/60 transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{hobby.icon}</span>
              <div>
                <h4 className="font-medium text-slate-800">{hobby.title}</h4>
                <p className="text-sm text-slate-600">{hobby.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
      <div className="text-center">
        <h2 className="text-3xl font-light text-slate-800 mb-2">
          About Digital Well-Being
        </h2>
        <p className="text-slate-600">
          Your companion for a balanced digital life
        </p>
      </div>

      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-light text-slate-800 mb-3">
            Our Mission
          </h3>
          <p className="text-slate-600 leading-relaxed">
            We believe technology should enhance life, not consume it. This
            platform helps you build healthier relationships with your devices
            through mindful tracking, focused work sessions, and gentle
            reminders to take breaks.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-light text-slate-800 mb-3">Features</h3>
          <ul className="space-y-2 text-slate-600">
            <li>📊 Screen time tracking with visual feedback</li>
            <li>⏱️ Pomodoro-style focus timer</li>
            <li>💡 Random offline activity suggestions</li>
            <li>🔔 Gentle usage reminders</li>
            <li>🌱 Calm, distraction-free design</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-light text-slate-800 mb-3">Privacy</h3>
          <p className="text-slate-600 leading-relaxed">
            All your data stays with you. We don't collect or store any personal
            information. Your well-being journey is entirely yours.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 text-center">
        <p className="text-lg text-slate-700 italic">
          "The art of living is more like wrestling than dancing." — Marcus
          Aurelius
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-amber-50">
      <NavBar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentPage === "home" && <HomePage />}
        {currentPage === "screen" && <ScreenTimePage />}
        {currentPage === "focus" && <FocusPage />}
        {currentPage === "hobbies" && <HobbiesPage />}
        {currentPage === "about" && <AboutPage />}
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default DigitalWellBeingApp;
