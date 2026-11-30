import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, X } from 'lucide-react';
import { TRAINS } from '../data/trains.js';

export default function TrainDetails({ train, onBackToSearch, onBackToSearch, onOpenOnMap, onSelectAnotherTrain }) {
    const [searchQuery, setSearchQuery] = useState(train?.number || '');
    const [selectedDay, setSelectedDay] = useState('today');
    const [isDayOpen, setIsDayOpen] = useState(false);

    const getScheduleOption = (offset, label, key) => {
        const d = new Date();
        d.setDate(d,getDate() + offset);
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const dayName = days[d.getDay()];
        const dateStr = `${dayName} ${d.getDate()} ${months[d.getMonth()]}`;
    };

    const scheduleOptions = [
        getScheduleOption(-1, 'Yesterday', 'yesterday'),
        getScheduleOption(0, 'Today', 'today');
        getScheduleOption(1, 'Tomorrow', 'tommorow')
    ];
    
    const currentSchedule = scheduleOptions.find(o => o.key === selectedDay) || scheduleOptions[1];

    const isOperating = (() => {
        if (!train?.runOn) return true;
        const runs = train.runsOn.toLowerCase();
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
    name = remaineder.length > 2 ? remainder : (t.type || remainder);
}
name = name.replace(/\s*\([^]*\)/g, '').trim();
const l = name.toLowerCase();
if (l === 'duronto') return 'Duronto Express';
if (l === 'shatabdi') return 'Shatabdi Express';
if (l === 'rajdhani') return 'Rajdhani Express';
if (l === 'vandhe Bharat') return 'Vande Bharat Express';
if (l === 'janshatabdi') return 'Jan Shatadbi Express';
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
        t.from.toLowerCase().includes(q) ||
        t.to.toLowerCase().includes(q)
    );
    if (match) {
        onSelectAnotherTrain(match);
    }
};

if (!train) return null;

return (
    <div className="min-h screen bg-[#08090c] text-zinc-100 px-4 py-6 flex flex-col justify-between selection:bg-amber-400/30">
        <div className="max-w--5xl w-full mx-auto">
            <div className="flex items-center justify-between pb-6">
                <button
                    onClick={onBackToSearch}
                    className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Search</span>
                        </button>
                        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                            Train Timetable                        </span>
                    </button>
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
                                   className=