import React, { useState, useEffect, useRef } from "react";
import { 
  Check, 
  X, 
  Flame, 
  Trophy, 
  ChevronRight, 
  ChevronLeft, 
  BookOpen, 
  Award, 
  DollarSign, 
  Zap, 
  Clock, 
  Play, 
  Pause, 
  Plus, 
  Minus, 
  Video, 
  Briefcase, 
  CheckSquare, 
  ExternalLink,
  Target,
  Sparkles,
  Settings,
  Globe,
  Sliders,
  TrendingUp,
  Volume2,
  Bookmark,
  Compass
} from "lucide-react";
import { ROADMAP_DAYS, MOTIVATIONAL_QUOTES, DayMission } from "./data";

export default function App() {
  interface PortfolioVideoItem {
    id: number;
    title: string;
    status: "Completed" | "In Progress" | "Not Started";
    notes: string;
  }

  // --- STATE PERSISTENCE ---
  const [activeDay, setActiveDay] = useState<number>(() => {
    const cached = localStorage.getItem("journey_active_day");
    return cached ? Number(cached) : 12;
  });
  
  // Habib Tracker status: Day -> 'completed' | 'missed' | 'pending'
  const [habitTracker, setHabitTracker] = useState<Record<number, "completed" | "missed" | "pending">>(() => {
    const cached = localStorage.getItem("journey_habit_tracker");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {}
    }
    // Default initial seed matching a typical Day 12 status: Day 1-11 Completed, 12 Pending
    const initial: Record<number, "completed" | "missed" | "pending"> = {};
    for (let d = 1; d <= 30; d++) {
      if (d <= 11) {
        initial[d] = "completed";
      } else if (d === 13) {
        initial[d] = "missed"; // Seed one missed to make it realistic 
      } else {
        initial[d] = "pending";
      }
    }
    return initial;
  });

  // Goals
  const [goalFirstClient, setGoalFirstClient] = useState<boolean>(() => {
    try {
      const cached = localStorage.getItem("journey_goals");
      if (cached) {
        return !!JSON.parse(cached).firstClient;
      }
    } catch (_) {}
    return false;
  });

  const [goalProposalsSent, setGoalProposalsSent] = useState<number>(() => {
    try {
      const cached = localStorage.getItem("journey_goals");
      if (cached) {
        return Number(JSON.parse(cached).proposals ?? 18);
      }
    } catch (_) {}
    return 18;
  });

  const [goalRevenue, setGoalRevenue] = useState<number>(() => {
    try {
      const cached = localStorage.getItem("journey_goals");
      if (cached) {
        return Number(JSON.parse(cached).revenue ?? 0);
      }
    } catch (_) {}
    return 0;
  });

  // Portfolio Videos: 10 fixed videos
  const [portfolioVideos, setPortfolioVideos] = useState<PortfolioVideoItem[]>(() => {
    const cached = localStorage.getItem("journey_portfolio");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {}
    }
    return [
      { id: 1, title: "Alex Hormozi Copy Reel", status: "Completed", notes: "Subtitles yellow & green highlight" },
      { id: 2, title: "Iman Gadzhi Cinematic Intro", status: "Completed", notes: "Classic film overlays, light leak sound" },
      { id: 3, title: "Ali Abdaal Productivity Clip", status: "In Progress", notes: "Clean Inter font, simple graphs" },
      { id: 4, title: "Video #4 Workout motivation", status: "Not Started", notes: "" },
      { id: 5, title: "Video #5 Brand Intro", status: "Not Started", notes: "" },
      { id: 6, title: "Video #6 Ecommerce hook", status: "Not Started", notes: "" },
      { id: 7, title: "Video #7", status: "Not Started", notes: "" },
      { id: 8, title: "Video #8", status: "Not Started", notes: "" },
      { id: 9, title: "Video #9", status: "Not Started", notes: "" },
      { id: 10, title: "Video #10", status: "Not Started", notes: "" },
    ];
  });

  // Skills progress percentage
  const [skillsProgress, setSkillsProgress] = useState<Record<string, number>>(() => {
    const cached = localStorage.getItem("journey_skills");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {}
    }
    return {
      "Flexible Cutting": 80,
      "Captions & Typography": 70,
      "Background Sound Design": 60,
      "Hook Retentions": 40,
      "Ecommerce Ad Creatives": 20,
    };
  });

  // Future Earnings Calculator config
  const [pricePerVideo, setPricePerVideo] = useState<number>(() => {
    const cached = localStorage.getItem("journey_price_per_video");
    return cached ? Number(cached) : 30;
  });
  const [videosPerMonth, setVideosPerMonth] = useState<number>(() => {
    const cached = localStorage.getItem("journey_videos_per_month");
    return cached ? Number(cached) : 20;
  });

  // Upwork preparation checklist
  const [upworkChecklist, setUpworkChecklist] = useState<Record<string, boolean>>(() => {
    const cached = localStorage.getItem("journey_upwork");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {}
    }
    return {
      "Create Profile": true,
      "Profile Picture": true,
      "Portfolio Upload": false,
      "First Proposal": false,
      "10 Proposals": false,
      "50 Proposals": false,
      "First Interview": false,
      "First Client": false,
    };
  });

  // Why are you doing this personal reasons
  const [personalPledge, setPersonalPledge] = useState<string>(() => {
    return localStorage.getItem("journey_pledge") || 
      "I will become a professional video editor and get my first paying client within 30 days.";
  });

  const [activeReasonTab, setActiveReasonTab] = useState<string>("Freedom");

  // Simulated Editing Timeline Playback
  const [isPlayingTimeline, setIsPlayingTimeline] = useState<boolean>(false);
  const [timelinePlayhead, setTimelinePlayhead] = useState<number>(35);
  const timelineAnimationRef = useRef<number | null>(null);

  // Sound effects Volume control
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Localization Toggle
  const [language, setLanguage] = useState<"en" | "ar">(() => {
    const cached = localStorage.getItem("journey_language");
    return (cached === "ar" || cached === "en") ? cached : "en";
  });

  // --- LOCAL STORAGE SYNC (RELIABLE DEBOUNCED / SYNCHRONOUS WRITE-ONLY AFTER INITIALIZATION) ---
  useEffect(() => {
    localStorage.setItem("journey_habit_tracker", JSON.stringify(habitTracker));
  }, [habitTracker]);

  useEffect(() => {
    localStorage.setItem("journey_active_day", activeDay.toString());
  }, [activeDay]);

  useEffect(() => {
    localStorage.setItem(
      "journey_goals",
      JSON.stringify({ firstClient: goalFirstClient, proposals: goalProposalsSent, revenue: goalRevenue })
    );
  }, [goalFirstClient, goalProposalsSent, goalRevenue]);

  useEffect(() => {
    localStorage.setItem("journey_portfolio", JSON.stringify(portfolioVideos));
  }, [portfolioVideos]);

  useEffect(() => {
    localStorage.setItem("journey_skills", JSON.stringify(skillsProgress));
  }, [skillsProgress]);

  useEffect(() => {
    localStorage.setItem("journey_upwork", JSON.stringify(upworkChecklist));
  }, [upworkChecklist]);

  useEffect(() => {
    localStorage.setItem("journey_pledge", personalPledge);
  }, [personalPledge]);

  useEffect(() => {
    localStorage.setItem("journey_language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("journey_price_per_video", pricePerVideo.toString());
  }, [pricePerVideo]);

  useEffect(() => {
    localStorage.setItem("journey_videos_per_month", videosPerMonth.toString());
  }, [videosPerMonth]);

  // Audio synthesizer for interface clicks (Satisfying retro-digital feedback)
  const beep = (freq = 800, duration = 0.08, type: OscillatorType = "sine") => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // AudioContext fails gracefully if user hasn't interacted
    }
  };

  const playSuccessSound = () => {
    if (!soundEnabled) return;
    beep(523.25, 0.1); // C5
    setTimeout(() => beep(659.25, 0.1), 80); // E5
    setTimeout(() => beep(783.99, 0.15), 160); // G5
    setTimeout(() => beep(1046.50, 0.2, "triangle"), 240); // C6
  };

  const playToggleSound = () => {
    beep(400, 0.06, "sine");
  };

  // Timeline Simulator loop
  useEffect(() => {
    if (isPlayingTimeline) {
      const updatePlayhead = () => {
        setTimelinePlayhead((prev) => {
          if (prev >= 100) {
            beep(700, 0.08, "triangle");
            return 0;
          }
          return prev + 0.5;
        });
        timelineAnimationRef.current = requestAnimationFrame(updatePlayhead);
      };
      timelineAnimationRef.current = requestAnimationFrame(updatePlayhead);
    } else {
      if (timelineAnimationRef.current) {
        cancelAnimationFrame(timelineAnimationRef.current);
      }
    }
    return () => {
      if (timelineAnimationRef.current) {
        cancelAnimationFrame(timelineAnimationRef.current);
      }
    };
  }, [isPlayingTimeline]);

  // --- DERIVED METRICS ---
  // Count overall completed days out of 30
  const completedDaysCount = Object.values(habitTracker).filter(v => v === "completed").length;
  const progressPercent = Math.round((completedDaysCount / 30) * 100);
  const remainingDaysCount = 30 - completedDaysCount;

  // Active Streak computation (consecutive completed days ending on or before current day, or global maximum streak)
  const calculateStreak = () => {
    // Let's compute current streak: count consecutive completed days starting from some completed block
    let maxConsecutive = 0;
    let currentConsecutive = 0;
    for (let d = 1; d <= 30; d++) {
      if (habitTracker[d] === "completed") {
        currentConsecutive++;
        if (currentConsecutive > maxConsecutive) {
          maxConsecutive = currentConsecutive;
        }
      } else {
        currentConsecutive = 0;
      }
    }
    return maxConsecutive;
  };

  const currentStreak = calculateStreak();

  // Find standard day metadata or default fallback
  const currentMission: DayMission = ROADMAP_DAYS.find(m => m.day === activeDay) || ROADMAP_DAYS[11];

  // Goals link calculations
  const finishedPortfolioVideosCount = portfolioVideos.filter(v => v.status === "Completed").length;

  // --- ACTIONS ---
  const handleMarkCompleted = (dayNo: number) => {
    setHabitTracker(prev => {
      const updated = { ...prev };
      const currentStatus = updated[dayNo];
      if (currentStatus === "completed") {
        updated[dayNo] = "pending";
        playToggleSound();
      } else {
        updated[dayNo] = "completed";
        playSuccessSound();
      }
      return updated;
    });
  };

  const handleMarkMissed = (dayNo: number) => {
    setHabitTracker(prev => {
      const updated = { ...prev };
      const currentStatus = updated[dayNo];
      if (currentStatus === "missed") {
        updated[dayNo] = "pending";
        playToggleSound();
      } else {
        updated[dayNo] = "missed";
        beep(250, 0.15, "triangle");
      }
      return updated;
    });
  };

  // Change individual portfolio video details
  const updatePortfolioVideoStatus = (id: number, status: "Completed" | "In Progress" | "Not Started") => {
    setPortfolioVideos(prev => {
      return prev.map(v => v.id === id ? { ...v, status } : v);
    });
    playSuccessSound();
  };

  const updatePortfolioVideoTitle = (id: number, newTitle: string) => {
    setPortfolioVideos(prev => {
      return prev.map(v => v.id === id ? { ...v, title: newTitle } : v);
    });
  };

  const updatePortfolioVideoNotes = (id: number, newNotes: string) => {
    setPortfolioVideos(prev => {
      return prev.map(v => v.id === id ? { ...v, notes: newNotes } : v);
    });
  };

  // Cycle day
  const handleNextDay = () => {
    if (activeDay < 30) {
      setActiveDay(prev => prev + 1);
      playToggleSound();
    }
  };

  const handlePrevDay = () => {
    if (activeDay > 1) {
      setActiveDay(prev => prev - 1);
      playToggleSound();
    }
  };

  // Scroll helper
  const scrollToMission = () => {
    const el = document.getElementById("todays-mission-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      beep(600, 0.1);
    }
  };

  // Quick seed button
  const handleResetApp = () => {
    if (confirm(language === "ar" ? "هل تريد إعادة تعيين المؤشرات للبداية؟" : "Are you sure you want to reset all indicators? This clears storage.")) {
      const initial: Record<number, "completed" | "missed" | "pending"> = {};
      for (let d = 1; d <= 30; d++) {
        if (d <= 11) initial[d] = "completed";
        else if (d === 13) initial[d] = "missed";
        else initial[d] = "pending";
      }
      setHabitTracker(initial);
      setActiveDay(12);
      setGoalFirstClient(false);
      setGoalProposalsSent(18);
      setGoalRevenue(0);
      setPortfolioVideos([
        { id: 1, title: "Alex Hormozi Copy Reel", status: "Completed", notes: "Subtitles yellow & green highlight" },
        { id: 2, title: "Iman Gadzhi Cinematic Intro", status: "Completed", notes: "Classic film overlays, light leak sound" },
        { id: 3, title: "Ali Abdaal Productivity Clip", status: "In Progress", notes: "Clean Inter font, simple graphs" },
        { id: 4, title: "Video #4 Workout motivation", status: "Not Started", notes: "" },
        { id: 5, title: "Video #5 Brand Intro", status: "Not Started", notes: "" },
        { id: 6, title: "Video #6 Ecommerce hook", status: "Not Started", notes: "" },
        { id: 7, title: "Video #7", status: "Not Started", notes: "" },
        { id: 8, title: "Video #8", status: "Not Started", notes: "" },
        { id: 9, title: "Video #9", status: "Not Started", notes: "" },
        { id: 10, title: "Video #10", status: "Not Started", notes: "" },
      ]);
      setSkillsProgress({
        "Flexible Cutting": 80,
        "Captions & Typography": 70,
        "Background Sound Design": 60,
        "Hook Retentions": 40,
        "Ecommerce Ad Creatives": 20,
      });
      setPricePerVideo(30);
      setVideosPerMonth(20);
      setUpworkChecklist({
        "Create Profile": true,
        "Profile Picture": true,
        "Portfolio Upload": false,
        "First Proposal": false,
        "10 Proposals": false,
        "50 Proposals": false,
        "First Interview": false,
        "First Client": false,
      });
      setPersonalPledge("I will become a professional video editor and get my first paying client within 30 days.");
      beep(300, 0.4, "sawtooth");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-purple-100 selection:text-purple-900 relative overflow-hidden pb-16">
      
      {/* Background ambient glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-200/20 rounded-full blur-[140px] pointer-events-none" />
      
      {/* HEADER BAR */}
      <header className="border-b border-slate-200 bg-white/90 sticky top-0 z-50 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-xl relative group">
              <Video className="w-6 h-6 text-white text-shadow-md animate-pulse" />
              <div className="absolute inset-0 bg-purple-600/20 blur-md rounded-xl -z-10 group-hover:bg-purple-600/40 transition-all" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-purple-600 font-bold bg-purple-50 border border-purple-200 px-2 py-0.5 rounded">
                  {language === "ar" ? "رحلة المونتير على أب ورك" : "Upwork Focus Core"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[9px] font-bold font-mono text-emerald-700 uppercase bg-emerald-50 border border-emerald-200/50 px-2.5 py-0.5 rounded shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  {language === "ar" ? "قاعدة البيانات نشطة ومؤمنة ☑" : "DB ACTIVE - AUTO-SAVING ☑"}
                </span>
              </div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight font-sans text-slate-900 uppercase mt-0.5 font-black">
                {language === "ar" ? "رحلة أول عميل في 30 يوماً" : "30 Days To First Client"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              id="audio-toggle-btn"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                beep(600, 0.05);
              }}
              className="p-2 rounded-xl bg-white border border-slate-200 hover:border-slate-355 hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-all active:scale-95 shadow-sm"
              title="Toggle Web Chimes"
            >
              <Volume2 className={`w-5 h-5 ${soundEnabled ? "text-purple-600" : "text-slate-400 line-through"}`} />
            </button>

            {/* Reset App */}
            <button
              id="reset-dashboard-btn"
              onClick={handleResetApp}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-red-200 hover:bg-red-50 text-xs text-slate-600 hover:text-red-600 transition-all font-mono active:scale-95 shadow-sm"
            >
              {language === "ar" ? "فورمات 🔄" : "RESET STATE 🔄"}
            </button>

            {/* Language Switch */}
            <button
              id="lang-switch-btn"
              onClick={() => {
                setLanguage(prev => prev === "en" ? "ar" : "en");
                beep(500, 0.08);
              }}
              className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md active:scale-95 flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === "en" ? "🇲🇦 الدارجة المغربية" : "🇬🇧 English Settings"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-10 relative">
        
        {/* HERO SECTION */}
        <section className="glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden border border-slate-200 purple-glow shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Title Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200/50 text-purple-600 text-xs font-semibold uppercase tracking-wider self-start animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === "ar" ? "الاستمرارية اليومية. لا أعذار." : "Daily execution. No excuses. No guessing. Just progress."}</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                {language === "ar" ? (
                  <>
                    اصنع نفسك كمونتير <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">محترف</span> في 30 يوماً
                  </>
                ) : (
                  <>
                    Become a Professional <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Video Editor</span> in 30 Days
                  </>
                )}
              </h2>
              
              <p className="text-slate-600 text-md sm:text-lg max-w-xl leading-relaxed">
                {language === "ar" ? (
                  "هذا ليس مجرد موقع عادي، بل هو مركز قيادة تكتيكي وهيكل يومي منظم يدفعك خطوة بخطوة حتى تحصل على أول عميل مدفوع على منصة أب ورك. مونتاج، بورتفوليو، عروض، وقتال حتى القفل!"
                ) : (
                  "This interactive dashboard is your personal control command center. Follow the curriculum, update your streak, build your 10 portfolio items, optimize your Upwork strategy, and claim your first paying client within 30 days."
                )}
              </p>

              <div className="flex gap-4.5 flex-wrap">
                <button
                  id="start-mission-hero-btn"
                  onClick={scrollToMission}
                  className="px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-sm tracking-wide shadow-xl shadow-purple-600/20 hover:shadow-purple-600/30 transition-all duration-300 transform active:scale-95 hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>{language === "ar" ? "ابدأ مهمة اليوم الآن" : "Start Today's Mission"}</span>
                </button>
                
                <a
                  href="#habit-tracker-section"
                  className="px-6 py-4 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-all duration-300 active:scale-95 flex items-center justify-center shadow-sm"
                >
                  {language === "ar" ? "استعرض الخريطة الكاملة" : "View 30-Day Map"}
                </a>
              </div>
            </div>

            {/* Mock Timeline Preview (INTERACTIVE & VISUALLY STUNNING) */}
            <div className="lg:col-span-5 relative w-full h-full min-h-[280px] bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-555 animate-pulse bg-red-500" />
                  <span className="font-mono text-[11px] text-slate-500 tracking-wider font-semibold uppercase">
                    CapCut Workspace • Timeline Mock
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                </div>
              </div>

              {/* Editing Screen Area */}
              <div className="my-3 flex-1 h-36 bg-slate-900 rounded-lg relative overflow-hidden flex flex-col items-center justify-center border border-slate-850 shadow-inner">
                
                {/* Simulated Screen Content based on state */}
                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.55] transition-all duration-300" 
                     style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80')` }} />
                
                {/* Horizontal Tracks Visualizers */}
                <div className="absolute inset-x-0 bottom-1 flex flex-col gap-0.5 p-1 z-10 pointer-events-none">
                  <div className="h-0.5 bg-purple-600/30 w-[80%] rounded"></div>
                  <div className="h-0.5 bg-indigo-500/40 w-[60%] rounded"></div>
                </div>

                {/* Overlaid simulated video text */}
                <div className="absolute top-4 border border-purple-500/20 bg-white/95 px-2 py-0.5 rounded text-[10px] text-purple-600 font-mono tracking-widest uppercase shadow">
                  PROPOSAL SENT SPREE
                </div>

                <div className="z-10 text-center px-4">
                  <p className="text-xs font-mono font-bold tracking-tight text-white mb-1 uppercase drop-shadow">
                    {language === "ar" ? "اليوم 12: استقطاب العملاء" : "DAY 12: CUSTOMER HUNTING"}
                  </p>
                  <p className="text-[10px] text-slate-300 uppercase tracking-widest font-medium">
                    {isPlayingTimeline ? "Playing Video Preview..." : "Timeline Paused"}
                  </p>
                </div>

                {/* Left floating badge for Upwork */}
                <div className="absolute left-3 bottom-3 bg-green-500/15 border border-green-500/30 rounded px-2 py-1 text-[9px] font-mono text-green-400 font-bold uppercase tracking-wider flex items-center gap-1 shadow">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  UPWORK ACTIVE
                </div>

                {/* Right floating badge for timeline head */}
                <div className="absolute right-3 bottom-3 bg-purple-500/15 border border-purple-500/30 rounded px-2 py-1 text-[9px] font-mono text-purple-200 font-bold uppercase tracking-wider shadow">
                  TC: 00:12:18
                </div>
              </div>

              {/* Simulated Interactive Timeline Tracks */}
              <div className="bg-slate-50 border border-slate-200/85 rounded-lg p-2.5 flex flex-col gap-2 relative">
                
                {/* Red playhead tracking line */}
                <div 
                  className="absolute top-0 bottom-0 w-[1.5px] bg-red-500 z-20 pointer-events-none transition-all duration-75"
                  style={{ left: `${timelinePlayhead}%` }}
                >
                  <div className="absolute -top-1 -ml-1 w-2.5 h-2.5 bg-red-500 rotate-45" />
                </div>

                {/* Video Track 1 */}
                <div className="grid grid-cols-12 gap-1 px-1">
                  <div className="col-span-3 h-5 rounded bg-purple-100 border border-purple-200 text-[8px] font-mono flex items-center justify-center text-purple-700 font-bold truncate px-1">
                    Hormozi Hook
                  </div>
                  <div className="col-span-5 h-5 rounded bg-indigo-150 border border-indigo-200 text-[8px] font-mono flex items-center justify-center text-indigo-700 font-bold truncate px-1">
                    B-Roll Workout Clip
                  </div>
                  <div className="col-span-4 h-5 rounded bg-pink-100 border border-pink-150 text-[8px] font-mono flex items-center justify-center text-pink-600 truncate px-1">
                    CTA Outro
                  </div>
                </div>

                {/* Audio Track & captions */}
                <div className="grid grid-cols-12 gap-1 px-1 items-center">
                  <div className="col-span-4 h-3.5 rounded bg-green-50 border border-green-200 text-[7px] font-mono flex items-center justify-center text-green-700 font-bold truncate px-1">
                    Bass Drop SFX
                  </div>
                  <div className="col-span-8 h-3 bg-slate-200/50 rounded relative overflow-hidden">
                    {/* Tiny animated sound waves */}
                    <div className="absolute inset-0 flex items-center justify-around opacity-40">
                      {[...Array(16)].map((_, i) => (
                        <div 
                          key={i} 
                          className="w-0.5 bg-purple-500 rounded transition-all duration-300"
                          style={{ height: isPlayingTimeline ? `${Math.random() * 80 + 20}%` : "40%" }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Video control row */}
              <div className="mt-2.5 flex items-center justify-between">
                <button
                  id="timeline-play-btn"
                  onClick={() => {
                    setIsPlayingTimeline(!isPlayingTimeline);
                    beep(500, 0.05);
                  }}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold tracking-wider font-mono uppercase flex items-center gap-1.5 transition-all ${
                    isPlayingTimeline 
                      ? "bg-red-50 text-red-650 border border-red-200 animate-pulse" 
                      : "bg-purple-600 hover:bg-purple-500 text-white"
                  }`}
                >
                  {isPlayingTimeline ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-white" />}
                  <span>{isPlayingTimeline ? (language === "ar" ? "توقف مؤقت" : "PAUSE PREVIEW") : (language === "ar" ? "تشغيل التايملاين" : "PLAY TIMELINE")}</span>
                </button>
                <div className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
                  {language === "ar" ? "معدل الرندر: 60 إطار" : "Render Target: 60 FPS"}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* MAIN PROGRESS BAR AND METRIC TRACKING BAR */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="md:col-span-4 flex flex-col">
            <h3 className="text-xs uppercase tracking-widest text-purple-600 font-mono font-bold">
              {language === "ar" ? "شريط التقدم الرئيسي" : "Journey Core Progress Bar"}
            </h3>
            <div className="flex items-baseline mt-1 gap-2">
              <span className="text-3xl font-extrabold text-slate-900 font-mono">Day {activeDay}</span>
              <span className="text-slate-400 text-md">/ 30</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === "ar" ? (
                <>
                  الأيام المتبقية لبلوغ الخطة: <strong className="text-purple-600">{30 - activeDay} يوماً</strong>
                </>
              ) : (
                <>
                  Days Remaining to finish line: <strong className="text-purple-600">{30 - activeDay} Days</strong>
                </>
              )}
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 font-mono">
              <span className="text-purple-600 font-bold uppercase">{language === "ar" ? "تخصيص تقدم الأيام" : "Interactive Map Progression"}</span>
              <span>{progressPercent}% {language === "ar" ? "منجز" : "Completed"}</span>
            </div>

            {/* Custom Interactive UI progress indicator with dynamic boxes */}
            <div className="flex h-5 bg-slate-100 rounded-lg overflow-hidden border border-slate-200 p-0.5 relative group">
              {/* Dynamic filled segments */}
              <div 
                className="bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-500 rounded-md h-full transition-all duration-500 ease-out flex items-center justify-end px-2"
                style={{ width: `${progressPercent}%` }}
              >
                {progressPercent > 8 && (
                  <span className="text-[9px] font-mono font-black text-white/90 drop-shadow select-none">
                    {progressPercent}%
                  </span>
                )}
              </div>
              {/*Dotted segments for visual aesthetic */}
              <div className="absolute inset-0 flex justify-between pointer-events-none opacity-5">
                {[...Array(15)].map((_, i) => (
                  <div key={i} className="h-full w-[1.5px] bg-slate-900" />
                ))}
              </div>
            </div>
          </div>

          {/* Day Stepper controls */}
          <div className="md:col-span-3 flex items-center justify-end gap-2 shrink-0">
            <button
              id="prev-day-stepper-btn"
              onClick={handlePrevDay}
              disabled={activeDay === 1}
              className="p-3 bg-slate-50 border border-slate-250/50 rounded-xl text-slate-650 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none hover:border-purple-600/30 transition-all active:scale-90 shadow-sm"
              title="Previous Day"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="px-4.5 py-2 rounded-xl bg-slate-50 border border-slate-250/50 text-center min-w-[100px] font-mono shadow-sm">
              <span className="text-xs text-slate-400 block tracking-widest">{language === "ar" ? "نشط" : "ACTIVE"}</span>
              <span className="text-md font-bold text-slate-850 block mt-0.5">D-{activeDay}</span>
            </div>
            <button
              id="next-day-stepper-btn"
              onClick={handleNextDay}
              disabled={activeDay === 30}
              className="p-3 bg-slate-50 border border-slate-250/50 rounded-xl text-slate-650 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none hover:border-purple-600/30 transition-all active:scale-90 shadow-sm"
              title="Next Day"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* GOALS SECTION (Bento Grid of major mission goals) */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-600" />
            <h3 className="text-xl font-bold uppercase tracking-wide text-slate-800">
              {language === "ar" ? "لوحة الأهداف الكبرى" : "Core Journey Goals Tracker"}
            </h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Goal 1: First Client */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between group hover:border-purple-300 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold tracking-widest text-amber-600 uppercase">
                  Goal 1
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${goalFirstClient ? "bg-green-55 bg-green-50 text-green-700 border border-green-200" : "bg-purple-50 text-purple-700 border border-purple-200"}`}>
                  {goalFirstClient ? (language === "ar" ? "قفل الصفقة!" : "Secured ✓") : (language === "ar" ? "في طور العمل" : "Pending ✗")}
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-slate-900 font-sans">First Client</h4>
              
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-3xl font-mono font-black text-slate-900">
                  {goalFirstClient ? "1" : "0"} <span className="text-xs text-slate-400 font-normal">/ 1</span>
                </span>
                <button
                  id="toggle-client-goal-btn"
                  onClick={() => {
                    setGoalFirstClient(!goalFirstClient);
                    if (!goalFirstClient) {
                      playSuccessSound();
                      setUpworkChecklist(prev => ({ ...prev, "First Client": true }));
                    } else {
                      playToggleSound();
                      setUpworkChecklist(prev => ({ ...prev, "First Client": false }));
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold font-sans transition-all active:scale-95 border ${
                    goalFirstClient 
                      ? "bg-green-50 text-green-700 border-green-200" 
                      : "bg-purple-600 hover:bg-purple-500 text-white border-transparent shadow-sm"
                  }`}
                >
                  {goalFirstClient ? (language === "ar" ? "تعديل: لم أحصل" : "Cancel") : (language === "ar" ? "حصلت عليه! 🎉" : "I Got It! 🎉")}
                </button>
              </div>
            </div>

            {/* Goal 2: Portfolio Videos */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between group hover:border-purple-300 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold tracking-widest text-amber-600 uppercase">
                  Goal 2
                </span>
                <span className="px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded text-[10px] font-mono font-bold uppercase">
                  {finishedPortfolioVideosCount >= 10 ? "Empire Ready" : `${10 - finishedPortfolioVideosCount} Need Cuts`}
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-slate-900 font-sans">Portfolio Videos</h4>
              
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-3xl font-mono font-black text-slate-900">
                  {finishedPortfolioVideosCount} <span className="text-xs text-slate-400 font-normal">/ 10</span>
                </span>
                <a
                  href="#portfolio-tracker-section"
                  className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-650 hover:text-slate-800 transition-all text-center shadow-sm"
                >
                  {language === "ar" ? "تعديل الأعمال" : "Modify Cuts"}
                </a>
              </div>
            </div>

            {/* Goal 3: Proposals Sent */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between group hover:border-purple-300 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold tracking-widest text-amber-600 uppercase">
                  Goal 3
                </span>
                <span className="px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded text-[10px] font-mono font-bold uppercase">
                  Target: 100
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-slate-900 font-sans">Proposals Sent</h4>
              
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-3xl font-mono font-black text-slate-900">
                  {goalProposalsSent} <span className="text-xs text-slate-400 font-normal">/ 100</span>
                </span>
                <div className="flex gap-1">
                  <button
                    id="decrement-proposal-btn"
                    onClick={() => {
                      if (goalProposalsSent > 0) {
                        setGoalProposalsSent(g => g - 1);
                        playToggleSound();
                      }
                    }}
                    className="p-1 px-2.5 rounded bg-slate-50 border border-slate-200 text-slate-550 hover:text-slate-800 hover:bg-slate-100"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    id="increment-proposal-btn"
                    onClick={() => {
                      if (goalProposalsSent < 100) {
                        setGoalProposalsSent(g => g + 1);
                        beep(550, 0.05);
                      }
                    }}
                    className="p-1 px-2.5 rounded bg-purple-50 border border-purple-200 text-purple-700 hover:bg-purple-100"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Goal 4: Revenue */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between group hover:border-purple-300 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold tracking-widest text-amber-600 uppercase">
                  Goal 4
                </span>
                <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded text-[10px] font-mono font-bold uppercase">
                  {goalRevenue >= 100 ? "Goal met! 💸" : `$${100 - goalRevenue} Left`}
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-slate-900 font-sans">Revenue Expected</h4>
              
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-2xl font-mono font-black text-slate-900">
                  ${goalRevenue} <span className="text-xs text-slate-400 font-normal">/ $100</span>
                </span>
                <div className="flex gap-1 items-center">
                  <span className="text-[10px] font-mono text-slate-400">+$15</span>
                  <button
                    id="add-revenue-btn"
                    onClick={() => {
                      setGoalRevenue(r => r + 15);
                      playSuccessSound();
                    }}
                    className="p-1.5 rounded bg-green-50 border border-green-200 text-green-700 hover:bg-green-100 active:scale-95 shadow-sm"
                    title="Add $15 clip wage"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* TODAY'S MISSION & CALENDAR GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: TODAY'S MISSION & DAILY TIMELINE */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* Today's Mission Main card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 relative overflow-hidden shadow-sm">
              
              {/* Dynamic day title label decoration */}
              <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-600 to-indigo-600 text-white font-mono text-xs font-black uppercase px-6 py-2 rounded-bl-2xl shadow-md select-none">
                {language === "ar" ? `مهمة اليوم ${activeDay}` : `Day ${activeDay} Mission`}
              </div>

              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-6 h-6 text-[#ffb800] fill-[#ffb800]" />
                <h3 className="text-2xl font-extrabold text-slate-900 uppercase tracking-tight font-sans">
                  {language === "ar" ? "تفاصيل المهمة المطلوبة" : "Today's Core Drill Mission"}
                </h3>
              </div>

              <div className="flex flex-col gap-5">
                
                {/* Learn details block */}
                <div className="flex gap-4 items-start p-3 rounded-xl hover:bg-slate-50 transition-all">
                  <div className="p-3 bg-purple-50 border border-purple-200 text-purple-700 rounded-xl font-bold font-mono">
                    01
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-purple-600 font-bold tracking-widest block">
                      {language === "ar" ? "تعلم (30-45 دقيقة)" : "LEARN (30-45 MINS)"}
                    </span>
                    <h4 className="text-lg font-bold text-slate-850 mt-0.5 font-sans">
                      {currentMission.learnTitle}
                    </h4>
                    <p className="text-xs font-semibold text-purple-800 mt-1 font-sans">
                      {currentMission.learnTitleAr}
                    </p>
                  </div>
                </div>

                {/* Practice details block */}
                <div className="flex gap-4 items-start p-3 rounded-xl hover:bg-slate-50 transition-all">
                  <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-xl font-bold font-mono">
                    02
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-indigo-600 font-bold tracking-widest block">
                      {language === "ar" ? "تطبيق وممارسة" : "PRACTICE & REPLICATE"}
                    </span>
                    <h4 className="text-lg font-bold text-slate-850 mt-0.5 font-sans">
                      {currentMission.practiceTitle}
                    </h4>
                    <p className="text-xs font-semibold text-indigo-800 mt-1 font-sans">
                      {currentMission.practiceTitleAr}
                    </p>
                  </div>
                </div>

                {/* Deliverable details block */}
                <div className="flex gap-4 items-start p-3 rounded-xl hover:bg-slate-50 transition-all">
                  <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl font-bold font-mono">
                    03
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-green-600 font-bold tracking-widest block">
                      {language === "ar" ? "الملف النمائي أو التسليمة المطلوبة" : "DELIVERABLE SPEC"}
                    </span>
                    <h4 className="text-lg font-bold text-slate-850 mt-0.5 font-sans">
                      {currentMission.deliverable}
                    </h4>
                    <p className="text-xs font-semibold text-green-800 mt-1 font-sans">
                      {currentMission.deliverableAr}
                    </p>
                  </div>
                </div>

              </div>

              {/* Required duration check info */}
              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-650 text-purple-650" />
                  <span className="text-xs text-slate-500 font-medium">
                    {language === "ar" ? "الوقت التقديري للتنفيذ الحقيقي:" : "Estimated Focus Required Today:"}
                  </span>
                  <span className="font-mono text-sm font-black text-slate-800 bg-slate-100 px-2.5 py-1 rounded">
                    {language === "ar" ? currentMission.timeRequiredAr : currentMission.timeRequired}
                  </span>
                </div>


                {/* Big Complete Button */}
                <button
                  id="mark-today-complete-btn"
                  onClick={() => handleMarkCompleted(activeDay)}
                  className={`px-6 py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 active:scale-95 flex items-center gap-2 border ${
                    habitTracker[activeDay] === "completed"
                      ? "bg-green-50 text-green-700 border-green-200"
                      : "bg-purple-600 hover:bg-purple-500 text-white border-transparent shadow-lg shadow-purple-600/10"
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>
                    {habitTracker[activeDay] === "completed"
                      ? (language === "ar" ? "✓ مـنجز بالكامل" : "✓ Completed ✓")
                      : (language === "ar" ? "تحديد المهمة كـمنجزة" : "Mark as Completed")}
                  </span>
                </button>
              </div>

            </div>

            {/* DAILY BLOCK SCHEDULE TIMELINE */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm animate-fade-in">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-purple-650" />
                <h3 className="text-xl font-bold uppercase tracking-wide text-slate-900 font-sans">
                  {language === "ar" ? "الجدول الزمني المثالي لحصتك" : "Ideal Daily Schedule Timeline"}
                </h3>
              </div>

              {/* Interactive block details */}
              <div className="flex flex-col gap-4">
                
                {/* Visual Timeline Bar */}
                <div className="relative pl-6 flex flex-col gap-4 border-l-2 border-slate-200">
                  
                  {/* Item 1 */}
                  <div className="relative group hover:bg-slate-50 p-3 rounded-xl transition-all duration-200">
                    <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-purple-600 border-4 border-white shadow" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-mono font-black text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        09:00 - 09:45
                      </span>
                      <span className="text-[10px] text-slate-400">45 Mins</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 mt-1.5 uppercase tracking-wide font-sans">
                      {language === "ar" ? "التعلم والمشاهدة والتشريح" : "Learning & Video Deconstruction"}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {language === "ar" ? "افتح كابكات، تصفح المقطع الخام، حدد البنية، وابدأ بمشاهدة الأمثلة في تخصص هذا اليوم." : "Inspect raw files, research benchmarks in today's category, analyze subtitle placements."}
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className="relative group hover:bg-slate-50 p-3 rounded-xl transition-all duration-200">
                    <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-purple-600 border-4 border-white shadow" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-mono font-black text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        09:45 - 10:00
                      </span>
                      <span className="text-[10px] text-slate-400">15 Mins</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 mt-1.5 uppercase tracking-wide font-sans">
                      {language === "ar" ? "استراحة شاي أو قهوة دقيقة" : "Active Re-hydration Break"}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {language === "ar" ? "قم من كرسي المونتاج، خذ نفساً عميقاً، ريح عينك لتستعد للتطبيق." : "Step away from the setup, clear your cognitive capacity, align target files for speed."}
                    </p>
                  </div>

                  {/* Item 3 */}
                  <div className="relative group hover:bg-slate-50 p-3 rounded-xl transition-all duration-200">
                    <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-purple-600 border-4 border-white shadow" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-mono font-black text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        10:00 - 11:30
                      </span>
                      <span className="text-[10px] text-slate-400">90 Mins</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 mt-1.5 uppercase tracking-wide font-sans">
                      {language === "ar" ? "الممارسة والتطبيق العملي الحقيقي" : "Hands-On Practice & Cuts"}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {language === "ar" ? "تطبيق مهارة اليوم خطوة بخطوة بالماوس والاختصارات على المقطع التجريبي." : "Implement speed editing drills, place transitions, fix alignment of captions."}
                    </p>
                  </div>

                  {/* Item 4 */}
                  <div className="relative group hover:bg-slate-50 p-3 rounded-xl transition-all duration-200">
                    <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-purple-600 border-4 border-white shadow" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-mono font-black text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        11:30 - 12:00
                      </span>
                      <span className="text-[10px] text-slate-400">30 Mins</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 mt-1.5 uppercase tracking-wide font-sans">
                      {language === "ar" ? "تحليل الفيديوهات الفيروسية المشهورة" : "Analyze Viral Benchmarks"}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {language === "ar" ? "افتح توك توك أو ريلز لتبحث عن ستايل تشريح الحركات البصرية للأسبوع." : "Browse trending shorts, bookmark elements on TikTok, inspect camera shake patterns."}
                    </p>
                  </div>

                  {/* Item 5 */}
                  <div className="relative group hover:bg-slate-50 p-3 rounded-xl transition-all duration-200">
                    <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-purple-600 border-4 border-white shadow" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-xs font-mono font-black text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        12:00 - 13:00
                      </span>
                      <span className="text-[10px] text-slate-400">60 Mins</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 mt-1.5 uppercase tracking-wide font-sans">
                      {language === "ar" ? "بناء البورتفوليو وإضافة لمسات المونتاج" : "Portfolio Asset Generation"}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {language === "ar" ? "قفل مشروع المونتاج، رندر، وارفعه للمجلد كشاهد حاسم لعملك!" : "Polish transitions, export in high quality 1080p 60fps, archive in Google Drive folder."}
                    </p>
                  </div>

                </div>

              </div>
            </div>

          </div>

          {/* RIGHT: HABIT TRACKER GRAPH & CALENDAR */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Streak display widget */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 text-center relative overflow-hidden shadow-sm pb-8 uppercase tracking-wider">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl -z-10 pointer-events-none" />

              <p className="text-xs font-semibold text-slate-400 tracking-widest font-mono">
                {language === "ar" ? "سلسلة الالتزام الحالية" : "Current Streaks Engine"}
              </p>

              <div className="flex items-center justify-center gap-4 mt-4">
                <Flame className="w-14 h-14 text-amber-550 fill-amber-500 animate-bounce drop-shadow-[0_0_15px_rgba(245,158,11,0.2)] text-amber-500" />
                <div className="text-left font-mono">
                  <span className="text-5xl sm:text-6xl font-black text-slate-900 leading-none block">
                    {currentStreak}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-600 block mt-1">
                    {language === "ar" ? "أيام متتالية 🔥" : "Active Days Streak 🔥"}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-650 max-w-sm mx-auto leading-relaxed mt-5">
                {language === "ar" ? (
                  "فقدان يوم واحد يعني انهيار السلسلة. لا تترك الأيام تنقطع من أجل النجاح."
                ) : (
                  "Do not break the chain! Missing a single day ruins the psychological rhythm of client-acquisition and skill compounding."
                )}
              </p>
            </div>

            {/* Complete 30-Day Calendar tracker */}
            <div className="bg-white rounded-3xl p-5 md:p-6 border border-slate-200 shadow-sm" id="habit-tracker-section">
              <div className="flex items-center justify-between mb-4.5">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-purple-600" />
                  <h3 className="text-md sm:text-lg font-bold text-slate-900 uppercase tracking-tight font-sans">
                    {language === "ar" ? "متتبع العادات (30 يوماً)" : "Habit Tracker (30 Days)"}
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded font-bold uppercase">
                  Goal: No break
                </span>
              </div>

              {/* Day selection calendar grid */}
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                {[...Array(30)].map((_, index) => {
                  const dayNo = index + 1;
                  const status = habitTracker[dayNo] || "pending";
                  const isActive = activeDay === dayNo;

                  // CSS status styles
                  let bgBorderCls = "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100/80 hover:border-slate-300";
                  if (status === "completed") {
                    bgBorderCls = "bg-green-50 border-green-200 text-green-700 hover:bg-green-100";
                  } else if (status === "missed") {
                    bgBorderCls = "bg-red-50 border-red-200 text-red-700 hover:bg-red-100";
                  }

                  if (isActive) {
                    bgBorderCls += " ring-2 ring-purple-500 ring-offset-2 ring-offset-white";
                  }

                  return (
                    <div
                      key={dayNo}
                      id={`calendar-day-box-${dayNo}`}
                      onClick={() => {
                        setActiveDay(dayNo);
                        beep(600, 0.05);
                      }}
                      className={`relative aspect-square rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${bgBorderCls}`}
                      title={`Select Day ${dayNo}`}
                    >
                      <span className="text-xs font-mono font-black">D-{dayNo}</span>

                      {/* Interactive Toggle Buttons for small calendar boxes */}
                      <div className="absolute inset-x-0 bottom-1 flex justify-around px-1 font-mono text-[8px] pointer-events-auto">
                        <button
                          id={`toggle-check-day-${dayNo}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkCompleted(dayNo);
                          }}
                          className={`w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold font-sans tracking-wide transition-all ${
                            status === "completed" ? "bg-green-500 text-white shrink-0" : "bg-slate-200 text-slate-500"
                          }`}
                        >
                          ✓
                        </button>
                        <button
                          id={`toggle-cross-day-${dayNo}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkMissed(dayNo);
                          }}
                          className={`w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold font-sans tracking-wide transition-all ${
                            status === "missed" ? "bg-red-500 text-white shrink-0" : "bg-slate-200 text-slate-500"
                          }`}
                        >
                          ✗
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Instructions memo */}
              <div className="mt-4 bg-purple-50 border border-purple-200 rounded-xl p-3 flex gap-2">
                <span className="text-md text-purple-600 shrink-0 select-none font-sans font-bold">💡</span>
                <p className="text-[11px] text-slate-600 leading-relaxed font-sans font-medium">
                  {language === "ar" ? (
                    <>
                      اضغط على <strong className="text-green-600 font-bold">✓</strong> لتحديد اليوم كمنجز، أو <strong className="text-red-500 font-bold">✗</strong> لتحديده كفائت. اضغط على المربع لتفقد تفاصيل المهمة وجدول الحصة الزمني.
                    </>
                  ) : (
                    <>
                      Click <strong className="text-green-600 font-bold">✓</strong> to mark a day completed, or <strong className="text-red-500 font-bold">✗</strong> to audit missed. Click the D-Number box to focus the learning workspace.
                    </>
                  )}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* PORTFOLIO TRACKER (10 Videos displaying status with editable details) */}
        <section className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col gap-5 shadow-sm" id="portfolio-tracker-section">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <FolderGit2Icon className="w-5 h-5 text-purple-600 animate-pulse" />
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wide text-slate-900">
                  {language === "ar" ? "متتبع بورتفوليو المونتاج (10 فيديوهات)" : "Portfolio Tracker Showcase (10 Videos)"}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === "ar" ? "قائمة أعمالك الحتمية لإقناع عملاء Upwork" : "The golden showcase library you will use to draft Upwork proposals"}
                </p>
              </div>
            </div>
            <div className="bg-purple-50 border border-purple-205 px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-purple-700 border-purple-200">
              {finishedPortfolioVideosCount} / 10 COMPLETED
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {portfolioVideos.map((video) => {
              
              let statusColor = "bg-slate-50 text-slate-500 border-slate-200";
              if (video.status === "Completed") {
                statusColor = "bg-green-50 text-green-700 border-green-200";
              } else if (video.status === "In Progress") {
                statusColor = "bg-purple-50 text-purple-700 border-purple-200";
              }

              return (
                <div 
                  key={video.id} 
                  id={`portfolio-video-${video.id}`}
                  className="bg-slate-50/50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-purple-300 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-black text-slate-450 uppercase text-slate-400">
                      Video #{video.id}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border ${statusColor}`}>
                      {video.status}
                    </span>
                  </div>

                  {/* Title Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                      {language === "ar" ? "الاسم / العنوان" : "Title / Niche"}
                    </label>
                    <input
                      id={`portfolio-title-input-${video.id}`}
                      type="text"
                      value={video.title}
                      onChange={(e) => updatePortfolioVideoTitle(video.id, e.target.value)}
                      placeholder="e.g. Real Estate Kinetic"
                      className="w-full bg-white border border-slate-200 hover:border-slate-300 focus:border-purple-500 focus:outline-none rounded-lg px-2.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 font-semibold transition-all"
                    />
                  </div>

                  {/* Note input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                      {language === "ar" ? "ملحوظات / ستايل" : "Aesthetic Notes"}
                    </label>
                    <input
                      id={`portfolio-notes-input-${video.id}`}
                      type="text"
                      value={video.notes}
                      onChange={(e) => updatePortfolioVideoNotes(video.id, e.target.value)}
                      placeholder="e.g. Ambient lofi overlays"
                      className="w-full bg-white border border-transparent hover:border-slate-200 focus:border-purple-500 focus:outline-none rounded px-2 py-1 text-[10px] text-slate-600 placeholder-slate-400 font-sans transition-all"
                    />
                  </div>

                  {/* Status buttons */}
                  <div className="border-t border-slate-100 pt-2.5 mt-1 flex flex-col gap-1">
                    <p className="text-[8px] font-mono tracking-widest text-slate-400 uppercase text-center mb-1">
                      {language === "ar" ? "تعديل الحالة" : "SET COMPLETION STATE"}
                    </p>
                    <div className="grid grid-cols-3 gap-1">
                      <button
                        id={`btn-status-unstarted-${video.id}`}
                        onClick={() => updatePortfolioVideoStatus(video.id, "Not Started")}
                        className={`py-1 rounded text-[8px] font-bold transition-all border ${
                          video.status === "Not Started" 
                            ? "bg-slate-200 text-slate-700 border-slate-300" 
                            : "bg-white text-slate-400 border-slate-200 hover:text-slate-650 hover:bg-slate-50"
                        }`}
                      >
                        Idle
                      </button>
                      <button
                        id={`btn-status-progress-${video.id}`}
                        onClick={() => updatePortfolioVideoStatus(video.id, "In Progress")}
                        className={`py-1 rounded text-[8px] font-bold transition-all border ${
                          video.status === "In Progress" 
                            ? "bg-purple-100 text-purple-705 border-purple-200 text-purple-700" 
                            : "bg-white text-slate-400 border-slate-200 hover:text-slate-655 hover:bg-slate-50"
                        }`}
                      >
                        P-GRS
                      </button>
                      <button
                        id={`btn-status-completed-${video.id}`}
                        onClick={() => updatePortfolioVideoStatus(video.id, "Completed")}
                        className={`py-1 rounded text-[8px] font-bold transition-all border ${
                          video.status === "Completed" 
                            ? "bg-green-105 text-green-708 border-green-200 bg-green-100 text-green-700" 
                            : "bg-white text-slate-400 border-slate-200 hover:text-slate-655 hover:bg-slate-50"
                        }`}
                      >
                        CMPT
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        {/* SKILLS PROGRESS (Leveling bars for confidence) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Skills progression */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-205 shadow-sm border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-purple-600 animate-spin" />
                <h3 className="text-xl font-bold uppercase tracking-wide text-slate-900">
                  {language === "ar" ? "تقييم وتطوير المهارات" : "Core Video Editor Skills Radar"}
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {language === "ar" ? "قابل للتحكم الذاتي" : "Interactive level calibration"}
              </span>
            </div>

            <div className="flex flex-col gap-5">
              {Object.entries(skillsProgress).map(([skillName, percent]) => {
                const percentVal = percent as number;
                return (
                  <div key={skillName} id={`skill-block-${skillName.replace(/\s+/g, '-')}`} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-slate-700 uppercase tracking-wide font-bold">{skillName}</span>
                      <span className="text-purple-600 font-mono font-black">{percentVal}%</span>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Plus minus quick tuners */}
                      <button
                        id={`skill-decrement-${skillName.replace(/\s+/g, '-')}`}
                        onClick={() => {
                          if (percentVal > 0) {
                            setSkillsProgress(prev => ({ ...prev, [skillName]: percentVal - 5 }));
                            playToggleSound();
                          }
                        }}
                        className="p-1 rounded bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-900 transition-all hover:bg-slate-100 active:scale-90"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      
                      <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/60 p-0.5 relative">
                        <div 
                          className="bg-gradient-to-r from-purple-600 to-indigo-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${percentVal}%` }}
                        />
                      </div>

                      <button
                        id={`skill-increment-${skillName.replace(/\s+/g, '-')}`}
                        onClick={() => {
                          if (percentVal < 100) {
                            setSkillsProgress(prev => ({ ...prev, [skillName]: percentVal + 5 }));
                            beep(700, 0.05);
                          }
                        }}
                        className="p-1 rounded bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-900 transition-all hover:bg-slate-100 active:scale-90"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* MOTIVATION SECTION */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between h-full min-h-[300px] relative overflow-hidden pb-8 uppercase tracking-wider shadow-sm">
            <div className="absolute top-0 left-0 text-purple-200/30 text-8xl font-serif select-none pointer-events-none p-4">
              “
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-amber-500 fill-amber-500" />
              <h4 className="text-xs font-mono font-bold tracking-widest text-[#ffb800] uppercase">
                {language === "ar" ? "الحكمة وقود اليوم" : "Instructional Mindset Quote of the day"}
              </h4>
            </div>

            {/* Simulated rotation based on activeDay index */}
            <div className="my-auto z-10">
              <p className="text-lg font-bold text-slate-800 tracking-wide italic leading-relaxed">
                "{MOTIVATIONAL_QUOTES[activeDay % MOTIVATIONAL_QUOTES.length].text}"
              </p>
              
              <p className="text-xs text-purple-750 font-sans mt-3.5 leading-relaxed font-semibold text-purple-600">
                "{MOTIVATIONAL_QUOTES[activeDay % MOTIVATIONAL_QUOTES.length].textAr}"
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center z-10">
              <span className="text-[10px] font-mono text-slate-400">
                {language === "ar" ? "قوة استقطاب العزيمة" : "Updated automatically on day scroll"}
              </span>
              <button
                id="cycle-quote-btn"
                onClick={() => {
                  beep(610, 0.08);
                  // Just some sound feedback
                }}
                className="text-[10px] text-purple-650 hover:text-purple-500 font-mono font-bold underline cursor-pointer active:scale-95 text-purple-600"
              >
                {language === "ar" ? "استعرض أخرى..." : "Next Daily Mantra"}
              </button>
            </div>
          </div>

        </section>

        {/* FUTURE EARNINGS CALCULATOR (High Motivation multiplier math slider) */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-205 shadow-sm border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Multipliers side */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-purple-600 font-bold">
                  {language === "ar" ? "حاسبة الطموح والتحفيز المالي" : "Calculators & Financial Projections"}
                </span>
                <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                  {language === "ar" ? "احسب أرباحك وعائدات مهاراتك" : "Compounding Future Earnings Estimates"}
                </h3>
                <p className="text-xs text-slate-500 mt-2">
                  {language === "ar" ? (
                    "رؤية السعر لكل مقطع وحجم الشغل شهرياً تزيد من دافعيتك لتنفيذ الخطة يومياً."
                  ) : (
                    "Dragging the sliders shows the financial reward of editing 1 minute shorts. Watch the mathematics make absolute business sense!"
                  )}
                </p>
              </div>

              {/* Slider 1: Cost per standard video */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600 uppercase tracking-wide">{language === "ar" ? "المعدل / العقد لكل فيديو" : "Standard Price Per Video ($)"}</span>
                  <span className="text-purple-650 font-mono font-black text-sm text-purple-600">${pricePerVideo}</span>
                </div>
                <input
                  id="calc-price-slider"
                  type="range"
                  min="15"
                  max="150"
                  step="5"
                  value={pricePerVideo}
                  onChange={(e) => {
                    setPricePerVideo(Number(e.target.value));
                    beep(450 + pricePerVideo, 0.02);
                  }}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-purple-605 border border-slate-200 accent-purple-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>$15 (Beginner)</span>
                  <span>$50 (Portfolio standard)</span>
                  <span>$150 (Premium Retainer)</span>
                </div>
              </div>

              {/* Slider 2: Volume of edits per month */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600 uppercase tracking-wide">{language === "ar" ? "حجم إنتاج الفيديوهات شهرياً" : "Videos Managed Per Month"}</span>
                  <span className="text-purple-650 font-mono font-black text-sm text-purple-600">{videosPerMonth} videos/mo</span>
                </div>
                <input
                  id="calc-volume-slider"
                  type="range"
                  min="5"
                  max="60"
                  step="1"
                  value={videosPerMonth}
                  onChange={(e) => {
                    setVideosPerMonth(Number(e.target.value));
                    beep(500 + videosPerMonth * 5, 0.02);
                  }}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-purple-605 border border-slate-205 accent-purple-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>5 videos / mo (Part-time)</span>
                  <span>20 videos / mo (Standard client load)</span>
                  <span>60 videos (Heavy agency outsourcing)</span>
                </div>
              </div>
            </div>

            {/* Calculations metrics card display */}
            <div className="lg:col-span-5 bg-purple-50/50 border border-purple-100 rounded-2xl p-6 flex flex-col gap-5 text-center relative overflow-hidden shadow-inner">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-600/5 rounded-full blur-[60px] -z-10 pointer-events-none" />
              
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-purple-700 mb-1">
                  {language === "ar" ? "العائد الشهري المقدر" : "Estimated Monthly Income"}
                </p>
                <div className="text-4xl sm:text-5xl font-black text-slate-900 font-mono mt-2">
                  ${pricePerVideo * videosPerMonth}
                  <span className="text-xs text-slate-500 font-normal uppercase tracking-widest block mt-1">/ Month Expected</span>
                </div>
              </div>

              {/* Benchmark tables as requested */}
              <div className="border-t border-slate-200/60 pt-4 text-left flex flex-col gap-2 font-mono text-xs">
                <p className="text-[10px] text-slate-400 tracking-wider uppercase mb-1.5 text-center">
                  {language === "ar" ? "مسارات الأرباح الثقة" : "Standard Compounding Milestones"}
                </p>
                
                <div className="flex justify-between items-center text-slate-600 pb-1.5 border-b border-slate-100">
                  <span>$15/video × 20 videos</span>
                  <span className="text-slate-900 font-bold">$300/mo</span>
                </div>

                <div className="flex justify-between items-center text-purple-700 pb-1.5 border-b border-slate-100">
                  <span>$30/video × 20 videos</span>
                  <span className="text-slate-900 font-bold">$600/mo</span>
                </div>

                <div className="flex justify-between items-center text-green-700">
                  <span>$50/video × 20 videos</span>
                  <span className="text-slate-900 font-bold">$1,000/mo</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* UPWORK PREPARATION CHECKLIST */}
        <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm" id="upwork-checklist-section">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-purple-600" />
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wide text-slate-900">
                  {language === "ar" ? "لائحة التحضير لأول الغنائم على Upwork" : "Upwork Onboarding Launch Roadmap"}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === "ar" ? "الخطوات الحرجة والمطالب الفعالة لإبرام الصفقات" : "Check list to make sure your profile commands a 5-Star high premium salary rate"}
                </p>
              </div>
            </div>
            
            <div className="bg-[#ffb800]/10 border border-[#ffb800]/25 px-2.5 py-1 rounded text-xs font-mono font-bold text-amber-700">
              STRICTLY VERIFY
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(upworkChecklist).map(([itemName, isChecked]) => {
              return (
                <div
                  key={itemName}
                  id={`upwork-checklist-box-${itemName.replace(/\s+/g, '-')}`}
                  onClick={() => {
                    setUpworkChecklist(prev => {
                      const updated = { ...prev, [itemName]: !prev[itemName] };
                      if (itemName === "First Client") {
                        setGoalFirstClient(!prev[itemName]);
                      }
                      if (!prev[itemName]) playSuccessSound();
                      else playToggleSound();
                      return updated;
                    });
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                    isChecked 
                      ? "bg-green-50 border-green-200 text-slate-650"
                      : "bg-slate-50/50 border-slate-200 hover:border-purple-300 hover:bg-slate-52 hover:bg-slate-100 text-slate-500"
                  }`}
                >
                  <label id={`checkbox-label-upwork-${itemName.replace(/\s+/g, '-')}`} className="cursor-pointer relative mt-0.5 shrink-0 flex items-center justify-center">
                    <input
                      id={`checkbox-upwork-${itemName.replace(/\s+/g, '-')}`}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}} // Swallowed since the outer div handles it
                      className="rounded border-slate-300 text-purple-600 focus:ring-purple-500 w-4.5 h-4.5 bg-white"
                    />
                  </label>
                  <div>
                    <h5 className={`text-sm font-extrabold transition-all ${isChecked ? "text-slate-400 line-through" : "text-slate-800"}`}>
                      {itemName}
                    </h5>
                    <p className="text-[10px] text-slate-500 mt-1">
                      {itemName === "Create Profile" && (language === "ar" ? "قناه الإرسال تفتح" : "Get Approved as short-form edit expert")}
                      {itemName === "Profile Picture" && (language === "ar" ? "ألوان ملفتة فاقعة" : "Clean contrast with bold accent back")}
                      {itemName === "Portfolio Upload" && (language === "ar" ? "3 مجلدات منسقة" : "Embed YouTube-unlisted links")}
                      {itemName === "First Proposal" && (language === "ar" ? "كتابة مخصصة بالسطر الأول" : "Deep custom hook lines, skip spam")}
                      {itemName === "10 Proposals" && (language === "ar" ? "مواظبة اليوم الأول" : "Daily bids calibration")}
                      {itemName === "50 Proposals" && (language === "ar" ? "بلوغ الأسبوع الثالث" : "Statistically secure interviews")}
                      {itemName === "First Interview" && (language === "ar" ? "السرعة في الإجابة" : "Handle zoom calls or loom video sample")}
                      {itemName === "First Client" && (language === "ar" ? "توقيع أول عقد دفع" : "Close active milestone, unlock streak!")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* WHY ARE YOU DOING THIS? (Pledge and long-term view) */}
        <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 relative overflow-hidden shadow-sm">
          <div className="absolute right-0 bottom-0 pointer-events-none opacity-5 w-72 h-72 rounded-full bg-purple-500 blur-3xl" />
          
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-5">
            <span className="text-xs uppercase font-mono tracking-widest text-amber-600 font-bold">
              {language === "ar" ? "قفل المسير بعهد شخصي ناري" : "The Core Personal Pledge Screen"}
            </span>
            <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
              Why Are You Doing This?
            </h3>
            
            <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-xl mx-auto">
              {language === "ar" ? (
                "العالم يعج بالمونتيرز العاديين والكسالى. كتابة أسبابك تجعلك متيقظاً عند الفجر لتطبيق مونتاج لقطات العميل الشاقة."
              ) : (
                "Freelancing is highly competitive. Raw willpower is finite. Read your core personal anchor variables below to remember the financial and cognitive stakes!"
              )}
            </p>

            {/* Core variable selectors */}
            <div className="flex gap-2 flex-wrap justify-center my-2">
              {["Freedom", "Income", "Skills", "Career", "Confidence"].map((tab) => {
                const isActive = activeReasonTab === tab;
                return (
                  <button
                    key={tab}
                    id={`pledge-tab-${tab}`}
                    onClick={() => {
                      setActiveReasonTab(tab);
                      beep(400 + tab.length * 20, 0.05);
                    }}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold font-mono transition-all border ${
                      isActive 
                        ? "bg-purple-600 text-white shadow-md shadow-purple-600/10 border-purple-600" 
                        : "bg-slate-50 text-slate-650 hover:text-slate-900 border-slate-200 text-slate-500"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Selected tab dynamic description */}
            <div className="bg-purple-50/40 border border-purple-100 rounded-xl p-4 text-xs tracking-wide leading-relaxed text-slate-600 min-h-[50px] font-sans">
              {activeReasonTab === "Freedom" && (language === "ar" ? "الحرية من الالتزام بالساعات والمكاتب. العمل بالتوقيت الذي تريده من البيت وبالمكسب بالدولار." : "Work remotely, skip the 9 to 5 office grind, select exactly which global clients you like, and charge based on quality deliverables.")}
              {activeReasonTab === "Income" && (language === "ar" ? "الوصول السريع لـ $500 إلى $1500 شهرياً بقبض ثمن 15 إلى 30 مقطعاً، تشتري بها ما تشاء وتستقل مالياً." : "Direct foreign currency injection. Transition from $15/short as a novice to $150/video agency retainer, stacking multi-thousands per month.")}
              {activeReasonTab === "Skills" && (language === "ar" ? "التحول من مجرد مستهلك للتيك توك والريلز إلى مايسترو حقيقي يصنع الأدرينالين ويوجه عقول المشاهدين." : "Learn pacing, audio ducking, subtitle triggers, light dynamics. Master the software CapCut Desktop, rendering templates like a wizard.")}
              {activeReasonTab === "Career" && (language === "ar" ? "بناء براند حقيقي يشار له بالبنان وتأسيس وكالة للمونتاج مع كبار صناع المحتوى واليوتيوبرز." : "Establish yourself as a high retention marketing associate. Elevate into consulting for fitness, sales, and tech brands globally.")}
              {activeReasonTab === "Confidence" && (language === "ar" ? "الشعور بالفخر لكونك شخص يفي بالتزاماته، ينفذ يومياً حتى مع غياب الدافعية ليصنع النجاح." : "The supreme joy of staying consistent. Proving to yourself that you can start a 30-day challenge and secure real client revenue with no magic excuses.")}
            </div>

            {/* Personal pledge text editor box */}
            <div className="flex flex-col gap-2 text-left mt-3">
              <label className="text-[10px] font-mono tracking-widest text-amber-600 uppercase font-bold text-center">
                {language === "ar" ? "عهدك الشخصي الصادق" : "Write Your Heartfelt Active Pledge"}
              </label>
              
              <textarea
                id="pledge-textarea"
                rows={3}
                value={personalPledge}
                onChange={(e) => setPersonalPledge(e.target.value)}
                placeholder="..."
                className="w-full bg-white border border-slate-200 focus:border-purple-500 focus:outline-none rounded-2xl p-4 text-sm text-center text-slate-800 placeholder-slate-400 font-semibold font-sans leading-relaxed tracking-wide shadow-inner"
              />
            </div>

            <div className="text-[10px] text-slate-400 font-mono tracking-widest mt-1">
              "PLEDGE KEY INSTALLED: WORK HARD. DELIVER EXCELLENCE."
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER PUSHBAR */}
      <footer className="mt-16 border-t border-slate-200 py-8 text-center text-xs text-slate-500 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div>
            <span>UPWORK VIDEO EDITOR JOURNEY • COGNITIVE INTEL</span>
          </div>
          <div className="text-purple-600 font-extrabold text-sm uppercase">
            {language === "ar" ? "لا أعذار. لا تخمينات. فقط اقطع وركّب الفيروسية." : "NO EXCUSES. NO GUESSES. PURE CRAFT."}
          </div>
          <div>
            <span>© 2026 30 Days To First Client</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

// --- HELPER COMPONENT WRAPPERS ---
function CompassIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

function FolderGit2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <circle cx="12" cy="13" r="3" />
      <path d="M12 10v6" />
      <path d="M9 13h6" />
    </svg>
  );
}
