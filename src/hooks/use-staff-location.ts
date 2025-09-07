
"use client";

import { useState, useEffect } from 'react';
import { Teacher, Classroom } from '@/lib/data';

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// A custom hook to dynamically update staff locations based on their schedule.
export function useStaffLocation(initialTeachers: Teacher[], classrooms: Classroom[]): Teacher[] {
  const [teachers, setTeachers] = useState(initialTeachers);

  useEffect(() => {
    const updateLocations = () => {
      const now = new Date();
      // Forcing the time to be within a scheduled slot for demonstration purposes.
      // In a real app, you would remove this and just use new Date().
      const DEMO_DAY = 'Wednesday';
      const DEMO_TIME = '09:30';
      const [demoHour, demoMinute] = DEMO_TIME.split(':').map(Number);
      now.setHours(demoHour, demoMinute, 0, 0);
      // A trick to set the day to Wednesday for the demo
      now.setDate(now.getDate() + (daysOfWeek.indexOf(DEMO_DAY) - now.getDay()));


      const currentDayName = daysOfWeek[now.getDay()];
      const currentTime = now.getHours() * 60 + now.getMinutes(); // Current time in minutes from midnight
      
      const workingHoursStart = 8 * 60 + 35; // 8:35 AM
      const workingHoursEnd = 16 * 60 + 15; // 4:15 PM

      const isWithinWorkingHours = currentTime >= workingHoursStart && currentTime <= workingHoursEnd && currentDayName !== 'Sunday' && currentDayName !== 'Saturday';

      const updatedTeachers = initialTeachers.map(teacher => {
        // If outside working hours, revert to a default/unavailable state
        if (!isWithinWorkingHours) {
            return {
                ...teacher,
                status: "Unavailable",
                location: "Off Campus",
                coordinates: { lat: 10.939, lng: 76.936 }, // A default campus coordinate
            };
        }

        if (!teacher.schedule) {
          return teacher;
        }

        const activeSchedule = teacher.schedule.find(slot => {
          if (slot.day !== currentDayName) {
            return false;
          }

          const [startHour, startMinute] = slot.startTime.split(':').map(Number);
          const [endHour, endMinute] = slot.endTime.split(':').map(Number);
          const startTimeInMinutes = startHour * 60 + startMinute;
          const endTimeInMinutes = endHour * 60 + endMinute;

          return currentTime >= startTimeInMinutes && currentTime <= endTimeInMinutes;
        });

        if (activeSchedule) {
          const classroom = classrooms.find(c => c.id === activeSchedule.classroomId);
          return {
            ...teacher,
            status: "In Class",
            location: classroom ? classroom.name : "Unknown Classroom",
            coordinates: classroom?.coordinates || teacher.coordinates,
          };
        } else {
          // Revert to default status and location if not in a scheduled class during working hours
          return {
            ...teacher,
            status: teacher.status === 'In Class' ? 'In Office' : teacher.status, // Avoid keeping 'In Class' status
            location: teacher.defaultLocation,
            coordinates: teacher.coordinates, // Revert to default office coordinates
          };
        }
      });

      setTeachers(updatedTeachers);
    };

    // Update locations immediately and then every minute
    updateLocations();
    const intervalId = setInterval(updateLocations, 60000); 

    return () => clearInterval(intervalId);
  }, [initialTeachers, classrooms]);

  return teachers;
}
