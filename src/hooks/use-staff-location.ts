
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
      const currentDayName = daysOfWeek[now.getDay()];
      const currentTime = now.getHours() * 60 + now.getMinutes(); // Current time in minutes from midnight

      const updatedTeachers = initialTeachers.map(teacher => {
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
          };
        } else {
          // Revert to default status and location if not in a scheduled class
          return {
            ...teacher,
            status: teacher.status === 'In Class' ? 'In Office' : teacher.status, // Avoid keeping 'In Class' status
            location: teacher.defaultLocation,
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
