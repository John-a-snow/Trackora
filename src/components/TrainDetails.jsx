import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, X } from 'lucide-react';
import { TRAINS } from '../data/trains.js';

export default function TrainDetails({ train, onBackToSearch, onOpenOnMap, onSelectAnotherTrain }) {
  const [searchQuery, setSearchQuery] = useState(train?.number || '');
  const [selectedDay, setSelectedDay] = useState('today');
  const [isDayOpen, setIsDayOpen] = useState(false);

  const getScheduleOption = (offset, label, key) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dayName = days[d.getDay()];
    const dateStr = `${dayName} ${d.getDate()} ${months[d.getMonth()]}`;
    return { key, offset, label, dayName, date: dateStr };
  };

  const scheduleOptions = [
    getScheduleOption(-1, 'Yesterday', 'yesterday'),
    getScheduleOption(0, 'Today', 'today'),
    getScheduleOption(1, 'Tomorrow', 'tomorrow')
  ];

  const currentSchedule = scheduleOptions.find(o => o.key === selectedDay) || scheduleOptions[1];

  const isOperating = (() => {
    if (!train?.runsOn) return true;
    const runs = train.runsOn.toLowerCase();
    if (runs === 'daily') return true;
    if (runs.startsWith('except')) {
      const excluded = runs.replace('except', '').trim();
      return !excluded.includes(currentSchedule.dayName.toLowerCase());
    }
    return runs.includes(currentSchedule.dayName.toLowerCase());
  })();

  const getCleanTrainName = (t) => {
    if (!t) return '';
    let name = t.name || '';
    if (name.includes(' - ')) {
      const parts = name.split(' - ');
      let remainder = parts[parts.length - 1].trim();
      if (t.to) {
        const toFirst = t.to.split(' ')[0].toLowerCase();
        if (remainder.toLowerCase().startsWith(toFirst)) {
          remainder = remainder.slice(toFirst.length).trim();
        }
      }
      name = remainder.length > 2 ? remainder : (t.type || remainder);
    }
    name = name.replace(/\s*\([^)]*\)/g, '').trim();
    const l = name.toLowerCase();
    if (l === 'duronto') return 'Duronto Express';
    if (l === 'shatabdi') return 'Shatabdi Express';
    if (l === 'rajdhani') return 'Rajdhani Express';
    if (l === 'vande bharat') return 'Vande Bharat Express';
    if (l === 'janshatabdi') return 'Jan Shatabdi Express';
    return name || t.type || 'Express';
  };

  const getStopDate = (dayNum) => {
    const d = new Date();
    d.setDate(d.getDate() + currentSchedule.offset + ((dayNum || 1) - 1));
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${d.getDate()} ${months[d.getMonth()]}`;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    const match = TRAINS.find(t =>
      t.number === q ||
      t.name.toLowerCase().includes(q) ||
      t.from.toLowerCase().includes(q) ||
      t.to.toLowerCase().includes(q)
    );
    if (match) {
      onSelectAnotherTrain(match);
    }
  };

  if (!train) return null;

  return (
    <div className="min-h-screen bg-[#08090c] text-zinc-100 px-4 py-6 flex flex-col justify-between selection:bg-amber-400/30">
      <div className="max-w-5xl w-full mx-auto">
        <div className="flex items-center justify-between pb-6">
          <button
            onClick={onBackToSearch}
            className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to search</span>
          </button>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Train Timetable
          </span>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3 mb-8">
          <div className="relative flex-1 w-full bg-[#121318] border border-zinc-700/80 rounded-xl px-4 py-2.5 flex items-center gap-2 focus-within:border-amber-400/60 transition-colors shadow-lg">
            <span className="font-mono text-amber-400 font-bold">#</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Train no. or name"
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-zinc-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative w-full sm:w-auto">
            <div
              onClick={() => setIsDayOpen(!isDayOpen)}
              className="bg-[#121318] border border-zinc-700/80 hover:border-zinc-500 rounded-xl px-4 py-2 flex items-center gap-3 shadow-lg cursor-pointer transition-colors"
            >
              <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="text-left font-mono pr-1">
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
                    className={`px-3 py-2 rounded-lg cursor-pointer flex items-center justify-between transition-colors ${selectedDay === opt.key ? 'bg-amber-400 text-black font-bold' : 'hover:bg-zinc-800 text-zinc-300'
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
            type="submit"
            className="w-full sm:w-auto px-7 py-2.5 bg-[#181a20] hover:bg-amber-400 hover:text-black text-white border border-zinc-600 rounded-xl text-sm font-mono font-semibold flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95 shrink-0"
          >
            <span>Search</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#121318] border border-zinc-800 rounded-2xl p-5 shadow-2xl text-left">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                <span className="font-mono font-bold text-xs uppercase tracking-wider text-amber-400">
                  {train.type}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  No. {train.number} · {currentSchedule.date}
                </span>
              </div>

              <h2 className="text-xl font-serif text-white font-medium mt-3 mb-4">
                {getCleanTrainName(train)}
              </h2>

              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-0.5">
                    Departure
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-bold font-mono text-white tracking-tight">
                      {train.departure}
                    </span>
                    <div>
                      <div className="font-semibold text-base text-zinc-100">
                        {train.from}
                      </div>
                      <div className="text-xs font-mono text-amber-400">
                        {train.fromCode} <span className="text-zinc-500 font-normal">· {getStopDate(1)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 py-1 text-xs font-mono text-zinc-400">
                  <div className="h-px bg-zinc-800 flex-1" />
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] text-amber-300 font-semibold">
                    {train.duration} · {train.stops.length} stops
                  </span>
                  <div className="h-px bg-zinc-800 flex-1" />
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-0.5">
                    Arrival
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-bold font-mono text-white tracking-tight">
                      {train.arrival}
                    </span>
                    <div>
                      <div className="font-semibold text-base text-zinc-100">
                        {train.to}
                      </div>
                      <div className="text-xs font-mono text-amber-400">
                        {train.toCode} <span className="text-zinc-500 font-normal">· {getStopDate(train.stops[train.stops.length - 1]?.day || 1)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#121318] border border-zinc-800 rounded-2xl p-5 shadow-2xl text-left">
              <div className="mb-3">
                <h3 className="font-mono text-xs uppercase font-bold text-zinc-200 tracking-wider">
                  Details
                </h3>
              </div>

              <div className="text-xs font-mono text-zinc-400 space-y-2 py-2.5 border-y border-zinc-800/80">
                <div className="flex items-center justify-between">
                  <span>Schedule Status:</span>
                  <span className={`font-semibold ${isOperating ? 'text-amber-400' : 'text-rose-400'}`}>
                    {isOperating ? `Runs on ${currentSchedule.dayName}` : `No service on ${currentSchedule.dayName}`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Total Distance:</span>
                  <span className="text-zinc-200 font-medium">{train.distance}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Coaches / Classes:</span>
                  <span className="text-zinc-200 font-medium">{train.classes}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Running Days:</span>
                  <span className="text-amber-300 font-semibold">{train.runsOn}</span>
                </div>
              </div>

              <button
                onClick={() => onOpenOnMap(train)}
                className="mt-4 w-full py-2.5 px-4 bg-[#181a20] hover:bg-amber-400 hover:text-black border border-zinc-700 hover:border-amber-400 text-zinc-200 rounded-xl text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <span>Train route on map</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#121318] border border-zinc-800 rounded-2xl p-6 shadow-2xl text-left">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-zinc-800">
              <h3 className="font-serif text-lg text-white font-medium">
                Route · {train.stops.length} stops
              </h3>
              <span className="text-xs font-mono text-amber-400 font-semibold">
                {train.fromCode} ➔ {train.toCode}
              </span>
            </div>

            <div className="space-y-6 pt-2">
              {train.stops.map((stop, i) => {
                const isOrigin = i === 0;
                const isDestination = i === train.stops.length - 1;

                return (
                  <div key={stop.code} className="relative flex items-start gap-4">
                    <div className="relative w-6 shrink-0 flex flex-col items-center self-stretch">
                      {isOrigin && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none">
                          <div className="w-[2px] h-1.5 bg-amber-400" />
                          <div className="w-3 h-2 rounded-[2px] bg-amber-400 shadow-sm" />
                        </div>
                      )}

                      <div
                        className={`absolute w-[2px] bg-amber-400 left-1/2 -translate-x-1/2 ${
                          isOrigin
                            ? 'top-1.5 -bottom-6'
                            : isDestination
                            ? 'top-0 h-2'
                            : 'top-0 -bottom-6'
                        }`}
                      />

                      <span className="relative z-10 mt-1 w-3 h-3 rounded-full bg-amber-400 ring-4 ring-[#121318] shrink-0" />
                    </div>

                    <div className="min-w-0 flex-1 pb-1">
                      <div className="flex items-baseline gap-2">
                        <span className="font-bold text-sm text-white">
                          {stop.name}
                        </span>
                        <span className="font-mono text-xs text-amber-300 font-bold">
                          ({stop.code})
                        </span>
                      </div>
                      <div className="text-xs font-mono text-zinc-400 mt-0.5 flex items-center gap-2 flex-wrap">
                        <span>{isOrigin ? 'Origin' : isDestination ? 'Destination' : `${stop.halt} stop`}</span>
                        <span className="text-zinc-600">·</span>
                        <span>Platform {stop.plat}</span>
                        <span className="text-zinc-600">·</span>
                        <span>Day {stop.day} ({getStopDate(stop.day)})</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-mono font-bold text-sm text-zinc-100">
                        {isOrigin ? stop.dep : isDestination ? stop.arr : stop.arr}
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400">
                        {isOrigin ? 'Departure' : isDestination ? 'Arrival' : `Dep ${stop.dep}`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}