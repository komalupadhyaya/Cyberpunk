import React, { useState, useEffect } from 'react';
import { ClockProps, TimezoneOption } from '../types';
import TimezoneSelector from './TimezoneSelector';

const timezones: TimezoneOption[] = [
  // UTC
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)', offset: '+00:00' },

  // Americas - North America
  { value: 'America/New_York', label: 'New York (EST/EDT)', offset: '-05:00' },
  { value: 'America/Chicago', label: 'Chicago (CST/CDT)', offset: '-06:00' },
  { value: 'America/Denver', label: 'Denver (MST/MDT)', offset: '-07:00' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT)', offset: '-08:00' },
  { value: 'America/Anchorage', label: 'Anchorage (AKST/AKDT)', offset: '-09:00' },
  { value: 'Pacific/Honolulu', label: 'Honolulu (HST)', offset: '-10:00' },
  { value: 'America/Toronto', label: 'Toronto (EST/EDT)', offset: '-05:00' },
  { value: 'America/Vancouver', label: 'Vancouver (PST/PDT)', offset: '-08:00' },
  { value: 'America/Montreal', label: 'Montreal (EST/EDT)', offset: '-05:00' },

  // Americas - Central America
  { value: 'America/Mexico_City', label: 'Mexico City (CST/CDT)', offset: '-06:00' },
  { value: 'America/Guatemala', label: 'Guatemala City (CST)', offset: '-06:00' },
  { value: 'America/Belize', label: 'Belize City (CST)', offset: '-06:00' },
  { value: 'America/Costa_Rica', label: 'San José (CST)', offset: '-06:00' },
  { value: 'America/Panama', label: 'Panama City (EST)', offset: '-05:00' },

  // Americas - Caribbean
  { value: 'America/Havana', label: 'Havana (CST/CDT)', offset: '-05:00' },
  { value: 'America/Jamaica', label: 'Kingston (EST)', offset: '-05:00' },
  { value: 'America/Puerto_Rico', label: 'San Juan (AST)', offset: '-04:00' },
  { value: 'America/Barbados', label: 'Bridgetown (AST)', offset: '-04:00' },

  // Americas - South America
  { value: 'America/Sao_Paulo', label: 'São Paulo (BRT/BRST)', offset: '-03:00' },
  { value: 'America/Argentina/Buenos_Aires', label: 'Buenos Aires (ART)', offset: '-03:00' },
  { value: 'America/Santiago', label: 'Santiago (CLT/CLST)', offset: '-04:00' },
  { value: 'America/Lima', label: 'Lima (PET)', offset: '-05:00' },
  { value: 'America/Bogota', label: 'Bogotá (COT)', offset: '-05:00' },
  { value: 'America/Caracas', label: 'Caracas (VET)', offset: '-04:00' },
  { value: 'America/La_Paz', label: 'La Paz (BOT)', offset: '-04:00' },
  { value: 'America/Montevideo', label: 'Montevideo (UYT/UYST)', offset: '-03:00' },
  { value: 'America/Asuncion', label: 'Asunción (PYT/PYST)', offset: '-03:00' },
  { value: 'America/Guyana', label: 'Georgetown (GYT)', offset: '-04:00' },
  { value: 'America/Suriname', label: 'Paramaribo (SRT)', offset: '-03:00' },
  { value: 'America/Cayenne', label: 'Cayenne (GFT)', offset: '-03:00' },

  // Europe - Western Europe
  { value: 'Europe/London', label: 'London (GMT/BST)', offset: '+00:00' },
  { value: 'Europe/Dublin', label: 'Dublin (GMT/IST)', offset: '+00:00' },
  { value: 'Europe/Lisbon', label: 'Lisbon (WET/WEST)', offset: '+00:00' },
  { value: 'Europe/Madrid', label: 'Madrid (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Paris', label: 'Paris (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Brussels', label: 'Brussels (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Amsterdam', label: 'Amsterdam (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Berlin', label: 'Berlin (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Rome', label: 'Rome (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Vienna', label: 'Vienna (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Zurich', label: 'Zurich (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Prague', label: 'Prague (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Warsaw', label: 'Warsaw (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Stockholm', label: 'Stockholm (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Oslo', label: 'Oslo (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Copenhagen', label: 'Copenhagen (CET/CEST)', offset: '+01:00' },

  // Europe - Eastern Europe
  { value: 'Europe/Helsinki', label: 'Helsinki (EET/EEST)', offset: '+02:00' },
  { value: 'Europe/Athens', label: 'Athens (EET/EEST)', offset: '+02:00' },
  { value: 'Europe/Istanbul', label: 'Istanbul (TRT)', offset: '+03:00' },
  { value: 'Europe/Kiev', label: 'Kyiv (EET/EEST)', offset: '+02:00' },
  { value: 'Europe/Moscow', label: 'Moscow (MSK)', offset: '+03:00' },
  { value: 'Europe/Bucharest', label: 'Bucharest (EET/EEST)', offset: '+02:00' },
  { value: 'Europe/Sofia', label: 'Sofia (EET/EEST)', offset: '+02:00' },
  { value: 'Europe/Belgrade', label: 'Belgrade (CET/CEST)', offset: '+01:00' },
  { value: 'Europe/Budapest', label: 'Budapest (CET/CEST)', offset: '+01:00' },

  // Africa
  { value: 'Africa/Cairo', label: 'Cairo (EET)', offset: '+02:00' },
  { value: 'Africa/Lagos', label: 'Lagos (WAT)', offset: '+01:00' },
  { value: 'Africa/Johannesburg', label: 'Johannesburg (SAST)', offset: '+02:00' },
  { value: 'Africa/Nairobi', label: 'Nairobi (EAT)', offset: '+03:00' },
  { value: 'Africa/Casablanca', label: 'Casablanca (WET/WEST)', offset: '+00:00' },
  { value: 'Africa/Algiers', label: 'Algiers (CET)', offset: '+01:00' },
  { value: 'Africa/Tunis', label: 'Tunis (CET)', offset: '+01:00' },
  { value: 'Africa/Addis_Ababa', label: 'Addis Ababa (EAT)', offset: '+03:00' },
  { value: 'Africa/Dar_es_Salaam', label: 'Dar es Salaam (EAT)', offset: '+03:00' },
  { value: 'Africa/Kampala', label: 'Kampala (EAT)', offset: '+03:00' },
  { value: 'Africa/Khartoum', label: 'Khartoum (CAT)', offset: '+02:00' },
  { value: 'Africa/Accra', label: 'Accra (GMT)', offset: '+00:00' },
  { value: 'Africa/Dakar', label: 'Dakar (GMT)', offset: '+00:00' },

  // Asia - Middle East
  { value: 'Asia/Dubai', label: 'Dubai (GST)', offset: '+04:00' },
  { value: 'Asia/Riyadh', label: 'Riyadh (AST)', offset: '+03:00' },
  { value: 'Asia/Kuwait', label: 'Kuwait City (AST)', offset: '+03:00' },
  { value: 'Asia/Qatar', label: 'Doha (AST)', offset: '+03:00' },
  { value: 'Asia/Bahrain', label: 'Manama (AST)', offset: '+03:00' },
  { value: 'Asia/Baghdad', label: 'Baghdad (AST)', offset: '+03:00' },
  { value: 'Asia/Tehran', label: 'Tehran (IRST/IRDT)', offset: '+03:30' },
  { value: 'Asia/Jerusalem', label: 'Jerusalem (IST/IDT)', offset: '+02:00' },
  { value: 'Asia/Beirut', label: 'Beirut (EET/EEST)', offset: '+02:00' },
  { value: 'Asia/Damascus', label: 'Damascus (EET/EEST)', offset: '+02:00' },

  // Asia - South Asia
  { value: 'Asia/Karachi', label: 'Karachi (PKT)', offset: '+05:00' },
  { value: 'Asia/Kolkata', label: 'Mumbai/Delhi (IST)', offset: '+05:30' },
  { value: 'Asia/Dhaka', label: 'Dhaka (BST)', offset: '+06:00' },
  { value: 'Asia/Colombo', label: 'Colombo (SLST)', offset: '+05:30' },
  { value: 'Asia/Kathmandu', label: 'Kathmandu (NPT)', offset: '+05:45' },
  { value: 'Asia/Kabul', label: 'Kabul (AFT)', offset: '+04:30' },
  { value: 'Asia/Tashkent', label: 'Tashkent (UZT)', offset: '+05:00' },
  { value: 'Asia/Almaty', label: 'Almaty (ALMT)', offset: '+06:00' },

  // Asia - Southeast Asia
  { value: 'Asia/Bangkok', label: 'Bangkok (ICT)', offset: '+07:00' },
  { value: 'Asia/Ho_Chi_Minh', label: 'Ho Chi Minh City (ICT)', offset: '+07:00' },
  { value: 'Asia/Jakarta', label: 'Jakarta (WIB)', offset: '+07:00' },
  { value: 'Asia/Singapore', label: 'Singapore (SGT)', offset: '+08:00' },
  { value: 'Asia/Kuala_Lumpur', label: 'Kuala Lumpur (MYT)', offset: '+08:00' },
  { value: 'Asia/Manila', label: 'Manila (PHT)', offset: '+08:00' },
  { value: 'Asia/Yangon', label: 'Yangon (MMT)', offset: '+06:30' },
  { value: 'Asia/Phnom_Penh', label: 'Phnom Penh (ICT)', offset: '+07:00' },
  { value: 'Asia/Vientiane', label: 'Vientiane (ICT)', offset: '+07:00' },
  { value: 'Asia/Brunei', label: 'Bandar Seri Begawan (BNT)', offset: '+08:00' },

  // Asia - East Asia
  { value: 'Asia/Shanghai', label: 'Beijing/Shanghai (CST)', offset: '+08:00' },
  { value: 'Asia/Hong_Kong', label: 'Hong Kong (HKT)', offset: '+08:00' },
  { value: 'Asia/Taipei', label: 'Taipei (CST)', offset: '+08:00' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST)', offset: '+09:00' },
  { value: 'Asia/Seoul', label: 'Seoul (KST)', offset: '+09:00' },
  { value: 'Asia/Pyongyang', label: 'Pyongyang (KST)', offset: '+09:00' },
  { value: 'Asia/Ulaanbaatar', label: 'Ulaanbaatar (ULAT/ULAST)', offset: '+08:00' },

  // Asia - Central Asia & Russia
  { value: 'Asia/Yekaterinburg', label: 'Yekaterinburg (YEKT)', offset: '+05:00' },
  { value: 'Asia/Omsk', label: 'Omsk (OMST)', offset: '+06:00' },
  { value: 'Asia/Krasnoyarsk', label: 'Krasnoyarsk (KRAT)', offset: '+07:00' },
  { value: 'Asia/Irkutsk', label: 'Irkutsk (IRKT)', offset: '+08:00' },
  { value: 'Asia/Yakutsk', label: 'Yakutsk (YAKT)', offset: '+09:00' },
  { value: 'Asia/Vladivostok', label: 'Vladivostok (VLAT)', offset: '+10:00' },
  { value: 'Asia/Magadan', label: 'Magadan (MAGT)', offset: '+11:00' },
  { value: 'Asia/Kamchatka', label: 'Petropavlovsk-Kamchatsky (PETT)', offset: '+12:00' },

  // Oceania - Australia
  { value: 'Australia/Perth', label: 'Perth (AWST)', offset: '+08:00' },
  { value: 'Australia/Adelaide', label: 'Adelaide (ACST/ACDT)', offset: '+09:30' },
  { value: 'Australia/Darwin', label: 'Darwin (ACST)', offset: '+09:30' },
  { value: 'Australia/Brisbane', label: 'Brisbane (AEST)', offset: '+10:00' },
  { value: 'Australia/Sydney', label: 'Sydney (AEST/AEDT)', offset: '+10:00' },
  { value: 'Australia/Melbourne', label: 'Melbourne (AEST/AEDT)', offset: '+10:00' },
  { value: 'Australia/Hobart', label: 'Hobart (AEST/AEDT)', offset: '+10:00' },

  // Oceania - Pacific Islands
  { value: 'Pacific/Auckland', label: 'Auckland (NZST/NZDT)', offset: '+12:00' },
  { value: 'Pacific/Fiji', label: 'Suva (FJT/FJST)', offset: '+12:00' },
  { value: 'Pacific/Tahiti', label: 'Tahiti (TAHT)', offset: '-10:00' },
  { value: 'Pacific/Marquesas', label: 'Marquesas (MART)', offset: '-09:30' },
  { value: 'Pacific/Gambier', label: 'Gambier (GAMT)', offset: '-09:00' },
  { value: 'Pacific/Pitcairn', label: 'Pitcairn (PST)', offset: '-08:00' },
  { value: 'Pacific/Easter', label: 'Easter Island (EAST/EASST)', offset: '-06:00' },
  { value: 'Pacific/Galapagos', label: 'Galápagos (GALT)', offset: '-06:00' },
  { value: 'Pacific/Guam', label: 'Guam (ChST)', offset: '+10:00' },
  { value: 'Pacific/Saipan', label: 'Saipan (ChST)', offset: '+10:00' },
  { value: 'Pacific/Palau', label: 'Palau (PWT)', offset: '+09:00' },
  { value: 'Pacific/Yap', label: 'Yap (CHUT)', offset: '+10:00' },
  { value: 'Pacific/Truk', label: 'Chuuk (CHUT)', offset: '+10:00' },
  { value: 'Pacific/Ponape', label: 'Pohnpei (PONT)', offset: '+11:00' },
  { value: 'Pacific/Kosrae', label: 'Kosrae (KOST)', offset: '+11:00' },
  { value: 'Pacific/Majuro', label: 'Majuro (MHT)', offset: '+12:00' },
  { value: 'Pacific/Kwajalein', label: 'Kwajalein (MHT)', offset: '+12:00' },
  { value: 'Pacific/Tarawa', label: 'Tarawa (GILT)', offset: '+12:00' },
  { value: 'Pacific/Enderbury', label: 'Enderbury (PHOT)', offset: '+13:00' },
  { value: 'Pacific/Kiritimati', label: 'Kiritimati (LINT)', offset: '+14:00' },
  { value: 'Pacific/Tongatapu', label: 'Nuku\'alofa (TOT)', offset: '+13:00' },
  { value: 'Pacific/Apia', label: 'Apia (WST/WSDT)', offset: '+13:00' },
  { value: 'Pacific/Fakaofo', label: 'Fakaofo (TKT)', offset: '+13:00' },
  { value: 'Pacific/Chatham', label: 'Chatham Islands (CHAST/CHADT)', offset: '+12:45' },
];

const Clock: React.FC<ClockProps> = ({ className = '' }) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [is24Hour, setIs24Hour] = useState<boolean>(true);
  const [selectedTimezone, setSelectedTimezone] = useState<string>(() => {
    // Try to detect user's timezone, fallback to UTC
    try {
      const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Check if the detected timezone exists in our list
      const exists = timezones.some(tz => tz.value === userTimezone);
      return exists ? userTimezone : 'UTC';
    } catch {
      return 'UTC';
    }
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !is24Hour,
      timeZone: selectedTimezone,
    };
    
    return date.toLocaleTimeString('en-US', options);
  };

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: selectedTimezone,
    };
    
    return date.toLocaleDateString('en-US', options);
  };

  const getTimezoneInfo = (): TimezoneOption => {
    return timezones.find(tz => tz.value === selectedTimezone) || timezones[0];
  };

  return (
    <div className={`flex flex-col items-center justify-center space-y-8 ${className}`}>
      {/* Main Time Display */}
      <div className="text-center">
        <div className="text-6xl md:text-8xl lg:text-9xl font-bold font-mono cyber-text cyber-glow mb-4">
          {formatTime(currentTime)}
        </div>
        
        {/* Date Display */}
        <div className="text-xl md:text-2xl lg:text-3xl text-cyber-blue/80 font-cyber mb-6">
          {formatDate(currentTime)}
        </div>
        
        {/* Timezone Info */}
        <div className="text-sm md:text-base text-cyber-blue/60 font-mono">
          {getTimezoneInfo().label} ({getTimezoneInfo().offset})
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
        {/* 12/24 Hour Toggle */}
        <button
          onClick={() => setIs24Hour(!is24Hour)}
          className="neon-button rounded-md font-mono text-sm md:text-base"
        >
          {is24Hour ? '24H' : '12H'} FORMAT
        </button>

        {/* Advanced Timezone Selector */}
        <TimezoneSelector
          timezones={timezones}
          selectedTimezone={selectedTimezone}
          onTimezoneChange={setSelectedTimezone}
        />
      </div>

      {/* Decorative Elements */}
      <div className="flex space-x-4 mt-8">
        <div className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-cyber-purple rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="w-2 h-2 bg-cyber-pink rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>
    </div>
  );
};

export default Clock;
