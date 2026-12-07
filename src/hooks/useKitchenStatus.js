import { useState, useEffect } from 'react';

/**
 * Bread & Bite Kitchen Operational Slots:
 * Slot 1 (Lunch):  11:15 AM – 3:30 PM (11:15 to 15:30 IST)
 * Slot 2 (Dinner): 7:00 PM – 10:15 PM (19:00 to 22:15 IST)
 */
export const SLOT_1 = {
  startHour: 11,
  startMinute: 15,
  endHour: 15,
  endMinute: 30,
  name: 'Lunch',
  label: '11:15 AM – 3:30 PM'
};

export const SLOT_2 = {
  startHour: 19,
  startMinute: 0,
  endHour: 22,
  endMinute: 15,
  name: 'Dinner',
  label: '7:00 PM – 10:15 PM'
};

export const KITCHEN_SCHEDULE_STRING = '11:15 AM – 3:30 PM & 7:00 PM – 10:15 PM';

/**
 * Returns current Indian Standard Time (IST) kitchen operational status.
 * Supports URL override ?testClosed=true or ?testOpen=true for visual verification.
 */
export const getKitchenStatus = () => {
  // Check optional debug override in browser environment
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('testClosed') === 'true') {
        sessionStorage.setItem('test_kitchen_status', 'closed');
      } else if (params.get('testOpen') === 'true' || params.get('clearTest') === 'true') {
        sessionStorage.removeItem('test_kitchen_status');
      }

      const sessionOverride = sessionStorage.getItem('test_kitchen_status');
      if (sessionOverride === 'closed') {
        return {
          isOpen: false,
          activeSlot: null,
          statusText: 'Kitchen Closed',
          shortStatus: 'Closed Now',
          subText: 'Lunch: 11:15 AM – 3:30 PM · Dinner: 7:00 PM – 10:15 PM',
          scheduleText: KITCHEN_SCHEDULE_STRING,
          reopenTimeStr: '11:15 AM',
          nextSlot: '11:15 AM – 3:30 PM'
        };
      }
    } catch {
      // Ignore sessionStorage issues
    }
  }

  try {
    const now = new Date();
    // Convert current time accurately to Asia/Kolkata (IST) using 0-23 hour cycle
    const istFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23'
    });

    const parts = istFormatter.formatToParts(now);
    const hourPart = parts.find((p) => p.type === 'hour');
    const minutePart = parts.find((p) => p.type === 'minute');

    const currentHour = parseInt(hourPart?.value || '0', 10) % 24;
    const currentMinute = parseInt(minutePart?.value || '0', 10);
    const currentMinutes = currentHour * 60 + currentMinute;

    const s1Start = 11 * 60 + 15; // 675 mins (11:15 AM)
    const s1End = 15 * 60 + 30; // 930 mins (3:30 PM)
    const s2Start = 19 * 60; // 1140 mins (7:00 PM)
    const s2End = 22 * 60 + 15; // 1335 mins (10:15 PM)

    // Check if in Slot 1 (Lunch)
    if (currentMinutes >= s1Start && currentMinutes < s1End) {
      return {
        isOpen: true,
        activeSlot: 'Lunch',
        currentHour,
        currentMinute,
        statusText: 'Open Now · Lunch Slot',
        shortStatus: 'Lunch Open',
        subText: 'Lunch slot closes at 3:30 PM (Dinner: 7:00 PM)',
        closeTimeStr: '3:30 PM',
        scheduleText: KITCHEN_SCHEDULE_STRING
      };
    }

    // Check if in Slot 2 (Dinner)
    if (currentMinutes >= s2Start && currentMinutes < s2End) {
      return {
        isOpen: true,
        activeSlot: 'Dinner',
        currentHour,
        currentMinute,
        statusText: 'Open Now · Dinner Slot',
        shortStatus: 'Dinner Open',
        subText: 'Dinner slot closes at 10:15 PM',
        closeTimeStr: '10:15 PM',
        scheduleText: KITCHEN_SCHEDULE_STRING
      };
    }

    // Otherwise Kitchen is Closed
    let subText = 'Opens at 11:15 AM';
    let nextSlot = 'Lunch: 11:15 AM – 3:30 PM';
    let reopenTimeStr = '11:15 AM';
    let shortStatus = 'Opens 11:15 AM';

    if (currentMinutes < s1Start) {
      // Early morning before lunch
      subText = 'Lunch slot opens today at 11:15 AM';
      nextSlot = 'Lunch: 11:15 AM – 3:30 PM';
      reopenTimeStr = '11:15 AM';
      shortStatus = 'Opens 11:15 AM';
    } else if (currentMinutes >= s1End && currentMinutes < s2Start) {
      // Afternoon break between 3:30 PM and 7:00 PM
      subText = 'Dinner slot opens today at 7:00 PM';
      nextSlot = 'Dinner: 7:00 PM – 10:15 PM';
      reopenTimeStr = '7:00 PM';
      shortStatus = 'Opens 7:00 PM';
    } else {
      // Night after 10:15 PM
      subText = 'Opens tomorrow at 11:15 AM (Lunch Slot)';
      nextSlot = 'Lunch: 11:15 AM – 3:30 PM';
      reopenTimeStr = '11:15 AM';
      shortStatus = 'Opens Tomorrow';
    }

    return {
      isOpen: false,
      activeSlot: null,
      currentHour,
      currentMinute,
      statusText: 'Kitchen Closed',
      shortStatus,
      subText,
      nextSlot,
      reopenTimeStr,
      scheduleText: KITCHEN_SCHEDULE_STRING
    };
  } catch {
    // Fallback gracefully
    return {
      isOpen: true,
      activeSlot: 'Kitchen',
      statusText: 'Open Now',
      shortStatus: 'Open Now',
      subText: KITCHEN_SCHEDULE_STRING,
      scheduleText: KITCHEN_SCHEDULE_STRING
    };
  }
};

export const useKitchenStatus = () => {
  const [status, setStatus] = useState(getKitchenStatus);

  useEffect(() => {
    // Re-check every 30 seconds
    const interval = setInterval(() => {
      setStatus(getKitchenStatus());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return status;
};

export default useKitchenStatus;
