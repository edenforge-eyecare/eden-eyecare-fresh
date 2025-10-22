"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  value: string; // YYYY-MM-DD format
  onChange: (value: string) => void;
  onValidityChange?: (isValid: boolean) => void;
  label?: string;
  placeholder?: string;
  maxDate?: string; // For DOB - typically today's date
  minDate?: string; // For future dates
  error?: string;
}

export default function ModernDatePicker({
  value,
  onChange,
  onValidityChange,
  label = "Date of Birth",
  placeholder = "DD / MM / YYYY",
  maxDate,
  minDate,
  error
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dayInputRef = useRef<HTMLInputElement>(null);
  const monthInputRef = useRef<HTMLInputElement>(null);
  const yearInputRef = useRef<HTMLInputElement>(null);

  // Parse value into day, month, year when it changes externally
  useEffect(() => {
    if (value) {
      const [y, m, d] = value.split("-");
      setDay(d || "");
      setMonth(m || "");
      setYear(y || "");
    } else {
      setDay("");
      setMonth("");
      setYear("");
    }
  }, [value]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Validate and format inputs with proper backspace handling
  const handleDayChange = (val: string) => {
    const numVal = val.replace(/\D/g, "").slice(0, 2);
    setDay(numVal);
    
    // Auto-advance to month field when day is complete
    if (numVal.length === 2 && monthInputRef.current) {
      monthInputRef.current.focus();
    }
    
    updateValue(numVal, month, year);
  };

  const handleMonthChange = (val: string) => {
    const numVal = val.replace(/\D/g, "").slice(0, 2);
    setMonth(numVal);
    
    // Auto-advance to year field when month is complete
    if (numVal.length === 2 && yearInputRef.current) {
      yearInputRef.current.focus();
    }
    
    updateValue(day, numVal, year);
  };

  const handleYearChange = (val: string) => {
    const numVal = val.replace(/\D/g, "").slice(0, 4);
    setYear(numVal);
    updateValue(day, month, numVal);
  };

  // Handle backspace navigation between fields
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, field: 'day' | 'month' | 'year') => {
    if (e.key === 'Backspace') {
      const target = e.currentTarget;
      if (target.value === '' || (target.selectionStart === 0 && target.selectionEnd === 0)) {
        if (field === 'month' && dayInputRef.current) {
          e.preventDefault();
          dayInputRef.current.focus();
          const len = dayInputRef.current.value.length;
          dayInputRef.current.setSelectionRange(len, len);
        } else if (field === 'year' && monthInputRef.current) {
          e.preventDefault();
          monthInputRef.current.focus();
          const len = monthInputRef.current.value.length;
          monthInputRef.current.setSelectionRange(len, len);
        }
      }
    }
  };

  // Get number of days in selected month/year
  const getDaysInMonth = (m: string, y: string) => {
    if (!m || !y) return 31; // Default to 31 if no month/year selected
    const monthNum = parseInt(m);
    const yearNum = parseInt(y);
    return new Date(yearNum, monthNum, 0).getDate();
  };

  // Check if a date is in the future
  const isFutureDate = (d: string, m: string, y: string) => {
    if (!d || !m || !y) return false;
    const selectedDate = new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate > today;
  };

  // Initialize to current date when picker opens (if no values exist)
  useEffect(() => {
    if (isOpen && !year && !month) {
      const today = new Date();
      setYear(String(today.getFullYear()));
      setMonth(String(today.getMonth() + 1).padStart(2, '0'));
    }
  }, [isOpen, year, month]);

  const updateValue = (d: string, m: string, y: string) => {
    // Clear value if all fields are empty
    if (!d && !m && !y) {
      onChange("");
      onValidityChange?.(false);
      return;
    }

    // Reject future dates for Date of Birth
    if (d && m && y && isFutureDate(d, m, y)) {
      onChange("");
      onValidityChange?.(false);
      return;
    }

    // Only update if we have complete date
    if (d.length === 2 && m.length === 2 && y.length === 4) {
      const dayNum = parseInt(d);
      const monthNum = parseInt(m);
      const yearNum = parseInt(y);
      
      // Validate ranges
      if (dayNum < 1 || dayNum > 31 || monthNum < 1 || monthNum > 12 || yearNum < 1900 || yearNum > 2100) {
        onChange(""); // Clear parent value for invalid input
        onValidityChange?.(false);
        return;
      }

      // Validate if date actually exists (e.g., no Feb 30)
      const testDate = new Date(yearNum, monthNum - 1, dayNum);
      if (testDate.getDate() !== dayNum || testDate.getMonth() !== monthNum - 1 || testDate.getFullYear() !== yearNum) {
        onChange(""); // Clear parent value for impossible dates
        onValidityChange?.(false);
        return;
      }

      // Check max/min dates if provided
      if (maxDate) {
        const max = new Date(maxDate);
        if (testDate > max) {
          onChange(""); // Clear parent value for dates beyond max
          onValidityChange?.(false);
          return;
        }
      }
      
      if (minDate) {
        const min = new Date(minDate);
        if (testDate < min) {
          onChange(""); // Clear parent value for dates before min
          onValidityChange?.(false);
          return;
        }
      }

      // Date is valid, propagate it
      const dateStr = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
      onChange(dateStr);
      onValidityChange?.(true);
    } else {
      // Incomplete date
      onValidityChange?.(false);
    }
  };

  // Format display value
  const getDisplayValue = () => {
    if (day || month || year) {
      return `${day}${day ? ' / ' : ''}${month}${month ? ' / ' : ''}${year}`;
    }
    return "";
  };

  // Validate date
  const isValidDate = () => {
    if (!day || !month || !year) return false;
    
    const dayNum = parseInt(day);
    const monthNum = parseInt(month);
    const yearNum = parseInt(year);
    
    // Check ranges
    if (dayNum < 1 || dayNum > 31) return false;
    if (monthNum < 1 || monthNum > 12) return false;
    if (yearNum < 1900 || yearNum > 2100) return false;
    
    // Check if date is valid (e.g., no Feb 30)
    const date = new Date(yearNum, monthNum - 1, dayNum);
    if (date.getDate() !== dayNum || date.getMonth() !== monthNum - 1 || date.getFullYear() !== yearNum) {
      return false;
    }
    
    // Check for future dates (Date of Birth cannot be in the future)
    if (isFutureDate(day, month, year)) {
      return false;
    }
    
    // Check max/min dates if provided
    if (maxDate) {
      const max = new Date(maxDate);
      if (date > max) return false;
    }
    
    if (minDate) {
      const min = new Date(minDate);
      if (date < min) return false;
    }
    
    return true;
  };

  const displayValue = getDisplayValue();
  const hasError = error || (day && month && year && !isValidDate());

  return (
    <div ref={dropdownRef} className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <div
        className={`relative w-full h-12 px-4 text-base border-2 rounded-xl transition-all cursor-text ${
          hasError
            ? 'border-red-300 focus-within:border-red-500'
            : 'border-gray-300 focus-within:border-emerald-500'
        }`}
        style={{
          boxShadow: isOpen
            ? '0 0 0 3px rgba(16, 185, 129, 0.1)'
            : undefined
        }}
        onClick={() => {
          setIsOpen(true);
          dayInputRef.current?.focus();
        }}
      >
        <div className="flex items-center h-full space-x-2">
          <input
            ref={dayInputRef}
            type="text"
            inputMode="numeric"
            value={day}
            onChange={(e) => handleDayChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, 'day')}
            onFocus={() => setIsOpen(true)}
            placeholder="DD"
            className="w-8 text-center bg-transparent outline-none placeholder-gray-400"
          />
          <span className="text-gray-400">/</span>
          <input
            ref={monthInputRef}
            type="text"
            inputMode="numeric"
            value={month}
            onChange={(e) => handleMonthChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, 'month')}
            onFocus={() => setIsOpen(true)}
            placeholder="MM"
            className="w-8 text-center bg-transparent outline-none placeholder-gray-400"
          />
          <span className="text-gray-400">/</span>
          <input
            ref={yearInputRef}
            type="text"
            inputMode="numeric"
            value={year}
            onChange={(e) => handleYearChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, 'year')}
            onFocus={() => setIsOpen(true)}
            placeholder="YYYY"
            className="w-12 text-center bg-transparent outline-none placeholder-gray-400"
          />
        </div>
        
        {/* Calendar Icon */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      </div>

      {/* Error Message */}
      {hasError && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-600"
        >
          {error || "Please enter a valid date"}
        </motion.p>
      )}

      {/* Calendar Picker */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg p-4"
          >
            {/* Year and Month Selectors */}
            <div className="flex gap-2 mb-3">
              <select
                value={year || ""}
                onChange={(e) => {
                  const newYear = e.target.value;
                  setYear(newYear);
                  if (month && day && newYear) {
                    updateValue(day, month, newYear);
                  }
                }}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
              >
                {Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <select
                value={month || ""}
                onChange={(e) => {
                  const newMonth = e.target.value;
                  setMonth(newMonth);
                  if (year && day && newMonth) {
                    updateValue(day, newMonth, year);
                  }
                }}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
              >
                {[
                  "January", "February", "March", "April", "May", "June",
                  "July", "August", "September", "October", "November", "December"
                ].map((monthName, idx) => {
                  const monthValue = String(idx + 1).padStart(2, '0');
                  const currentYear = new Date().getFullYear();
                  const currentMonth = new Date().getMonth() + 1;
                  const isDisabled = Boolean(year && parseInt(year) === currentYear && (idx + 1) > currentMonth);
                  
                  return (
                    <option key={idx} value={monthValue} disabled={isDisabled}>
                      {monthName}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Day Grid - Only show if month and year are selected */}
            {month && year ? (
              <div className="grid grid-cols-7 gap-1">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((dayName) => (
                  <div key={dayName} className="text-center text-xs font-medium text-gray-500 py-1">
                    {dayName}
                  </div>
                ))}
                {Array.from({ length: getDaysInMonth(month, year) }, (_, i) => i + 1).map((d) => {
                  const dayStr = String(d).padStart(2, '0');
                  const isFuture = isFutureDate(dayStr, month, year);
                  const isSelected = day === dayStr;
                  
                  return (
                    <button
                      key={d}
                      type="button"
                      disabled={isFuture}
                      onClick={() => {
                        if (!isFuture) {
                          setDay(dayStr);
                          updateValue(dayStr, month, year);
                          setIsOpen(false);
                        }
                      }}
                      className={`py-2 text-sm rounded-lg transition-colors ${
                        isSelected
                          ? 'bg-emerald-500 text-white'
                          : isFuture
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'hover:bg-emerald-50 text-gray-700'
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-sm text-gray-500">
                Please select year and month first
              </div>
            )}
            
            {/* Quick Actions */}
            <div className="mt-3 pt-3 border-t border-gray-200 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const today = new Date();
                  const d = String(today.getDate()).padStart(2, '0');
                  const m = String(today.getMonth() + 1).padStart(2, '0');
                  const y = String(today.getFullYear());
                  setDay(d);
                  setMonth(m);
                  setYear(y);
                  updateValue(d, m, y);
                  setIsOpen(false);
                }}
                className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => {
                  setDay("");
                  setMonth("");
                  setYear("");
                  onChange("");
                  onValidityChange?.(false);
                  setIsOpen(false);
                }}
                className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
