import React, { useState } from 'react';
import { Search, Map, ArrowRight, ArrowLeft, Calendar, ArrowUpDown, ChevronDown } from 'lucide-react';
import { TRAINS } from '../data/trains.js';

export default function TrainSearch({ onSelectTrain, onBackToHome, onOpenMapDirectly }) {
  const [mode, setMode] = useState('number');
  const [trainQuery, setTrainQuery] = useState('');
  const [fromQuery, setFromQuery] = useState('');
  const [toQuery, setToQuery] = useState('');
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedDay, setSelectedDay] = useState('today');
  const [isDayOpen, setIsDayOpen] = useState(false);

  const getDateStr = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`;
  };

  const scheduleOptions = [
    { key: 'yesterday', label: 'Yesterday', date: getDateStr(-1) },
    { key: 'today', label: 'Today', date: getDateStr(0) },
    { key: 'tomorrow', label: 'Tomorrow', date: getDateStr(1) }
  ];

  const currentSchedule = scheduleOptions.find(o => o.key === selectedDay) || scheduleOptions[1];

  const performSearch = (qOverride, fromOverride, toOverride) => {
    if (mode === 'number') {
      const q = (qOverride !== undefined ? qOverride : trainQuery).trim().toLowerCase();
      if (!q) {
        setResults([]);
        setHasSearched(false);
        return;
      }
      setHasSearched(true);
      const matches = TRAINS.filter(t =>
        t.number.includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.from.toLowerCase().includes(q) ||
        t.to.toLowerCase().includes(q) ||
        t.fromCode.toLowerCase().includes(q) ||
        t.toCode.toLowerCase().includes(q) ||
        t.stops.some(s => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q))
      );
      if (matches.length === 1 && (matches[0].number === q || matches[0].name.toLowerCase() === q)) {
        onSelectTrain(matches[0]);
        return;
      }
      setResults(matches);
    } else {
      const from = (fromOverride !== undefined ? fromOverride : fromQuery).trim().toLowerCase();
      const to = (toOverride !== undefined ? toOverride : toQuery).trim().toLowerCase();
      if (!from && !to) {
        setResults([]);
        setHasSearched(false);
        return;
      }
      setHasSearched(true);
      const matches = TRAINS.filter(t => {
        const matchFrom = !from || t.from.toLowerCase().includes(from) || t.fromCode.toLowerCase().includes(from) || t.stops.some(s => s.name.toLowerCase().includes(from) || s.code.toLowerCase().includes(from));
        const matchTo = !to || t.to.toLowerCase().includes(to) || t.toCode.toLowerCase().includes(to) || t.stops.some(s => s.name.toLowerCase().includes(to) || s.code.toLowerCase().includes(to));
        return matchFrom && matchTo;
      });
      setResults(matches);
    }
  };

  const handleTrainQueryChange = (val) => {
    setTrainQuery(val);
    if (!val.trim()) {
      setResults([]);
      setHasSearched(false);
    } else {
      performSearch(val, undefined, undefined);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') performSearch();
  };

  return (
    <div className="min-h-screen bg-[#08090c] text-zinc-100 px-4 py-6 flex flex-col justify-between">
      <div className="w-full px-2 flex items-center justify-between pb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToHome}
            className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Trackago
          </span>
        </div>

        <span className="font-mono text-xs uppercase tracking-widest text-zinc-600 pr-2">
          Train Search
        </span>
      </div>

      <div className="max-w-3xl w-full mx-auto my-auto text-center">
        <h1 className="text-3xl sm:text-5xl font-serif text-white tracking-tight mb-3">
          Track any train in India.
        </h1>
        <p className="text-sm sm:text-base font-serif text-zinc-400 max-w-xl mx-auto mb-8 font-light">
          Search by number or by route to see live updates, route information, platforms and stops.
        </p>

        <div className="inline-flex items-center p-1 rounded-full bg-[#14151a] border border-zinc-800 mb-6 shadow-lg">
          <button
            onClick={() => {
              setMode('number');
              setResults([]);
              setHasSearched(false);
            }}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              mode === 'number'
                ? 'bg-zinc-800 text-white shadow-md'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            By number
          </button>

          <button
            onClick={() => {
              setMode('route');
              setResults([]);
              setHasSearched(false);
            }}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
              mode === 'route'
                ? 'bg-zinc-800 text-white shadow-md'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ArrowUpDown className="w-3 h-3 rotate-90" />
            <span>By route</span>
          </button>
        </div>

        <div className="w-full max-w-2xl mx-auto">
          {mode === 'number' ? (
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full bg-[#121318] border border-zinc-700/80 rounded-xl px-4 py-3 text-left focus-within:border-zinc-400 transition-colors shadow-lg">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-zinc-500 shrink-0" />
                  <input
                    type="text"
                    value={trainQuery}
                    onChange={(e) => handleTrainQueryChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search train no. or station (e.g. 12951, Rajdhani, Delhi, Mumbai)"
                    className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none font-medium"
                  />
                </div>
              </div>

              <div className="relative w-full sm:w-auto">
                <div
                  onClick={() => setIsDayOpen(!isDayOpen)}
                  className="bg-[#121318] border border-zinc-700/80 hover:border-zinc-500 rounded-xl px-4 py-2 flex items-center justify-between sm:justify-start gap-3 shadow-lg cursor-pointer transition-colors text-left"
                >
                  <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                  <div className="font-mono pr-1">
                    <div className="text-[11px] font-bold text-white">{currentSchedule.label}</div>
                    <div className="text-[10px] text-zinc-400">{currentSchedule.date}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
                </div>

                {isDayOpen && (
                  <div className="absolute top-full mt-2 left-0 right-0 sm:w-48 bg-[#181a20] border border-zinc-700 rounded-xl shadow-2xl p-1.5 z-50 font-mono text-xs">
                    {scheduleOptions.map(opt => (
                      <div
                        key={opt.key}
                        onClick={() => {
                          setSelectedDay(opt.key);
                          setIsDayOpen(false);
                        }}
                        className={`px-3 py-2 rounded-lg cursor-pointer flex items-center justify-between transition-colors ${
                          selectedDay === opt.key ? 'bg-amber-400 text-black font-bold' : 'hover:bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[10px] opacity-80">{opt.date}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => performSearch()}
                className="w-full sm:w-auto px-7 py-3 bg-[#181a20] hover:bg-amber-400 hover:text-black text-white border border-zinc-600 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95 shrink-0"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex-1 w-full bg-[#121318] border border-zinc-700/80 rounded-xl px-4 py-3 text-left focus-within:border-zinc-400 transition-colors shadow-lg">
                <input
                  type="text"
                  value={fromQuery}
                  onChange={(e) => {
                    setFromQuery(e.target.value);
                    if (!e.target.value.trim() && !toQuery.trim()) {
                      setResults([]);
                      setHasSearched(false);
                    } else {
                      performSearch(undefined, e.target.value, undefined);
                    }
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="From (e.g. New Delhi, NDLS)"
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-medium"
                />
              </div>

              <div className="flex-1 w-full bg-[#121318] border border-zinc-700/80 rounded-xl px-4 py-3 text-left focus-within:border-zinc-400 transition-colors shadow-lg">
                <input
                  type="text"
                  value={toQuery}
                  onChange={(e) => {
                    setToQuery(e.target.value);
                    if (!e.target.value.trim() && !fromQuery.trim()) {
                      setResults([]);
                      setHasSearched(false);
                    } else {
                      performSearch(undefined, undefined, e.target.value);
                    }
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="To (e.g. Mumbai, MMCT)"
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-medium"
                />
              </div>

              <div className="relative w-full sm:w-auto">
                <div
                  onClick={() => setIsDayOpen(!isDayOpen)}
                  className="bg-[#121318] border border-zinc-700/80 hover:border-zinc-500 rounded-xl px-4 py-2 flex items-center justify-between sm:justify-start gap-3 shadow-lg cursor-pointer transition-colors text-left"
                >
                  <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                  <div className="font-mono pr-1">
                    <div className="text-[11px] font-bold text-white">{currentSchedule.label}</div>
                    <div className="text-[10px] text-zinc-400">{currentSchedule.date}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
                </div>

                {isDayOpen && (
                  <div className="absolute top-full mt-2 left-0 right-0 sm:w-48 bg-[#181a20] border border-zinc-700 rounded-xl shadow-2xl p-1.5 z-50 font-mono text-xs">
                    {scheduleOptions.map(opt => (
                      <div
                        key={opt.key}
                        onClick={() => {
                          setSelectedDay(opt.key);
                          setIsDayOpen(false);
                        }}
                        className={`px-3 py-2 rounded-lg cursor-pointer flex items-center justify-between transition-colors ${
                          selectedDay === opt.key ? 'bg-amber-400 text-black font-bold' : 'hover:bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[10px] opacity-80">{opt.date}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => performSearch()}
                className="w-full sm:w-auto px-7 py-3 bg-[#181a20] hover:bg-amber-400 hover:text-black text-white border border-zinc-600 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95 shrink-0"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {results.length > 0 && (
          <div className="w-full max-w-2xl mx-auto mt-6 bg-[#121318] border border-zinc-800 rounded-2xl p-2 shadow-2xl divide-y divide-zinc-800/80 text-left max-h-[380px] overflow-y-auto">
            {results.map(train => (
              <div
                key={train.number}
                onClick={() => onSelectTrain(train)}
                className="p-3.5 hover:bg-zinc-800/50 rounded-xl cursor-pointer transition-colors flex items-center justify-between group"
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono font-bold text-xs bg-zinc-800 px-2 py-0.5 rounded text-amber-300 border border-zinc-700/80 shrink-0">
                      #{train.number}
                    </span>
                    <span className="font-semibold text-sm text-white truncate font-serif">
                      {train.name}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-zinc-400 flex items-center gap-1.5 flex-wrap">
                    <span>{train.from} ({train.fromCode})</span>
                    <span className="text-zinc-600">→</span>
                    <span>{train.to} ({train.toCode})</span>
                    <span className="text-zinc-600">·</span>
                    <span>{train.duration}</span>
                    <span className="text-zinc-600">·</span>
                    <span>{train.stops.length} halts</span>
                  </div>
                </div>

                <div className="text-xs font-mono text-amber-400 group-hover:text-amber-300 font-semibold flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        )}

        {hasSearched && results.length === 0 && (
          <div className="w-full max-w-2xl mx-auto mt-6 p-6 rounded-2xl bg-[#121318] border border-zinc-800 text-center">
            <p className="text-sm font-medium text-zinc-300">No trains matched your search</p>
            <p className="text-xs font-mono text-zinc-500 mt-1">
              Try train numbers like 12002, 12626, 12780, 12137, 15906, 12951, or stations like Delhi, Mumbai, Varanasi.
            </p>
          </div>
        )}

        <div className="mt-12 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-serif text-zinc-400 mb-4 font-normal">
            Find your train another way
          </p>

          <div
            onClick={onOpenMapDirectly}
            className="p-4 rounded-2xl bg-[#121318] border border-zinc-800 hover:border-zinc-600 cursor-pointer transition-all text-left flex items-start gap-3.5 group shadow-lg"
          >
            <div className="w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700 flex items-center justify-center text-zinc-300 group-hover:text-white shrink-0 mt-0.5">
              <Map className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-white group-hover:text-amber-300 transition-colors">
                Open the map
              </h3>
              <p className="text-xs text-zinc-400 font-light mt-0.5">
                Every train currently running
              </p>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}