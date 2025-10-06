export interface TimeFormat {
  is24Hour: boolean;
}

export interface ClockState {
  currentTime: Date;
  is24Hour: boolean;
  isDarkMode: boolean;
  selectedTimezone: string;
}

export interface TimezoneOption {
  value: string;
  label: string;
  offset: string;
}

export interface ClockProps {
  className?: string;
}
