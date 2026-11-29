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
      let remainder