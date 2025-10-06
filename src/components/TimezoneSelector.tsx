import React, { useState, useRef, useEffect } from 'react';
import { TimezoneOption } from '../types';

interface TimezoneSelectorProps {
  timezones: TimezoneOption[];
  selectedTimezone: string;
  onTimezoneChange: (timezone: string) => void;
  className?: string;
}

const TimezoneSelector: React.FC<TimezoneSelectorProps> = ({
  timezones,
  selectedTimezone,
  onTimezoneChange,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTimezones, setFilteredTimezones] = useState(timezones);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter timezones based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredTimezones(timezones);
    } else {
      const filtered = timezones.filter(tz =>
        tz.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tz.value.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTimezones(filtered);
    }
  }, [searchTerm, timezones]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const handleTimezoneSelect = (timezone: string) => {
    onTimezoneChange(timezone);
    setIsOpen(false);
    setSearchTerm('');
  };

  const getCurrentTimezone = () => {
    return timezones.find(tz => tz.value === selectedTimezone) || timezones[0];
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Selected Timezone Display */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="cyber-border rounded-md px-3 py-2 text-cyber-blue bg-black/80 
                   font-mono text-xs md:text-sm focus:outline-none focus:ring-2 
                   focus:ring-cyber-blue/50 focus:border-cyber-blue min-w-[200px] max-w-[300px]
                   cursor-pointer hover:bg-black/90 transition-all duration-200 text-left
                   flex items-center justify-between"
        title="Select Timezone"
      >
        <span className="truncate pr-2">
          {getCurrentTimezone().label.split('(')[0].trim()}
        </span>
        <span className={`text-cyber-blue/60 text-xs transition-transform duration-200 ${
          isOpen ? 'rotate-180' : ''
        }`}>
          ▼
        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 cyber-border rounded-md
                        bg-black/98 dark:bg-black/98 light:bg-white/98
                        backdrop-blur-sm z-50 max-h-80 overflow-hidden shadow-2xl">
          {/* Search Input */}
          <div className="p-3 border-b border-cyber-blue/20 dark:border-cyber-blue/20 light:border-gray-300
                          bg-black/50 dark:bg-black/50 light:bg-gray-100/80">
            <input
              ref={searchInputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search timezones..."
              className="w-full bg-black/80 dark:bg-black/80 light:bg-white
                         text-cyber-blue dark:text-cyber-blue light:text-gray-800
                         placeholder-cyber-blue/50 dark:placeholder-cyber-blue/50 light:placeholder-gray-500
                         text-xs font-mono focus:outline-none border border-cyber-blue/30
                         dark:border-cyber-blue/30 light:border-gray-400
                         rounded px-2 py-1 focus:border-cyber-blue/60
                         dark:focus:border-cyber-blue/60 light:focus:border-gray-600"
            />
          </div>

          {/* Timezone List */}
          <div className="max-h-64 overflow-y-auto custom-scrollbar
                          bg-black/90 dark:bg-black/90 light:bg-white/95">
            {filteredTimezones.length > 0 ? (
              filteredTimezones.map((tz) => (
                <button
                  key={tz.value}
                  onClick={() => handleTimezoneSelect(tz.value)}
                  className={`w-full text-left px-3 py-2.5 text-xs font-mono
                             hover:bg-cyber-blue/15 dark:hover:bg-cyber-blue/15 light:hover:bg-gray-200
                             transition-colors duration-150 border-none bg-transparent
                             border-b border-cyber-blue/10 dark:border-cyber-blue/10 light:border-gray-200
                             last:border-b-0
                             ${tz.value === selectedTimezone
                               ? 'bg-cyber-blue/25 dark:bg-cyber-blue/25 light:bg-gray-300 text-cyber-blue dark:text-cyber-blue light:text-gray-900'
                               : 'text-cyber-blue/90 dark:text-cyber-blue/90 light:text-gray-700'}`}
                >
                  <div className="truncate leading-relaxed">
                    {tz.label}
                  </div>
                </button>
              ))
            ) : (
              <div className="px-3 py-6 text-center text-cyber-blue/50 dark:text-cyber-blue/50 light:text-gray-500 text-xs font-mono">
                No timezones found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TimezoneSelector;
