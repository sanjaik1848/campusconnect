
export type TeacherScheduleEntry = {
    day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
    startTime: string; // "HH:MM"
    endTime: string; // "HH:MM"
    classroomId: string;
};

export type Teacher = {
  id: string;
  name: string;
  avatar: string;
  subject: string;
  status: "In Class" | "In Office" | "Lab Duty" | "Unavailable";
  location: string;
  schedule?: TeacherScheduleEntry[];
  defaultLocation: string;
};

export const teachers: Teacher[] = [
  { 
    id: "t1", 
    name: "Dr. Evelyn Reed", 
    avatar: "https://placehold.co/100x100.png", 
    subject: "Physics", 
    status: "In Office", 
    location: "Office 101, Science Hall",
    defaultLocation: "Office 101, Science Hall",
    schedule: [
        { day: 'Monday', startTime: '10:00', endTime: '11:00', classroomId: 'cr1' },
        { day: 'Wednesday', startTime: '14:00', endTime: '15:00', classroomId: 'cr1' },
    ]
  },
  { 
    id: "t2", 
    name: "Prof. Samuel Carter", 
    avatar: "https://placehold.co/100x100.png", 
    subject: "Computer Science", 
    status: "In Office", 
    location: "Office 214, Tech Building", 
    defaultLocation: "Office 214, Tech Building",
    schedule: [
        { day: 'Monday', startTime: '11:00', endTime: '12:00', classroomId: 'cr2' },
        { day: 'Tuesday', startTime: '09:00', endTime: '10:00', classroomId: 'cr2' },
        { day: 'Thursday', startTime: '13:00', endTime: '14:00', classroomId: 'cr2' },
    ]
  },
  { 
    id: "t3", 
    name: "Dr. Olivia Chen", 
    avatar: "https://placehold.co/100x100.png", 
    subject: "Literature", 
    status: "Lab Duty", 
    location: "Writing Lab, Library",
    defaultLocation: "Writing Lab, Library",
    schedule: [
       { day: 'Friday', startTime: '10:00', endTime: '11:30', classroomId: 'cr3' },
    ]
  },
  { 
    id: "t4", 
    name: "Mr. Ben Grant", 
    avatar: "https://placehold.co/100x100.png", 
    subject: "Mathematics", 
    status: "Unavailable", 
    location: "Off Campus",
    defaultLocation: "Off Campus"
  },
];

export type Material = {
  id: string;
  title: string;
  type: "PDF" | "Video" | "Document";
  uploadedBy: string;
  uploadDate: string;
  fileUrl: string;
};

export const materials: Material[] = [
  { id: "m1", title: "Quantum Mechanics Intro.pdf", type: "PDF", uploadedBy: "Dr. Evelyn Reed", uploadDate: "2024-05-10", fileUrl: "#" },
  { id: "m2", title: "Data Structures Lecture 5.mp4", type: "Video", uploadedBy: "Prof. Samuel Carter", uploadDate: "2024-05-12", fileUrl: "#" },
  { id: "m3", title: "The Great Gatsby Analysis.docx", type: "Document", uploadedBy: "Dr. Olivia Chen", uploadDate: "2024-05-11", fileUrl: "#" },
];

export type Assignment = {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  status: "Not Submitted" | "Submitted" | "Late";
};

export const assignments: Assignment[] = [
  { id: "a1", title: "Problem Set 3", course: "Physics", dueDate: "2024-05-20", status: "Not Submitted" },
  { id: "a2", title: "Linked List Implementation", course: "Computer Science", dueDate: "2024-05-22", status: "Not Submitted" },
  { id: "a3", title: "Essay on Modernism", course: "Literature", dueDate: "2024-05-18", status: "Submitted" },
];

export type Appointment = {
  id: string;
  studentName: string;
  teacherName: string;
  reason: string;
  date: string;
  time: string;
  status: "Pending" | "Approved" | "Rejected";
};

export const appointments: Appointment[] = [
  { id: "ap1", studentName: "Alex Johnson", teacherName: "Prof. Samuel Carter", reason: "Project guidance", date: "2024-05-21", time: "14:00", status: "Approved" },
  { id: "ap2", studentName: "Maria Garcia", teacherName: "Dr. Evelyn Reed", reason: "Doubts in Chapter 4", date: "2024-05-22", time: "11:30", status: "Pending" },
  { id: "ap3", studentName: "John Doe", teacherName: "Dr. Olivia Chen", reason: "Thesis discussion", date: "2024-05-20", time: "16:00", status: "Rejected" },
];

export type Meeting = {
  id: string;
  title: string;
  host: string;
  time: string;
  url: string;
};

export const meetings: Meeting[] = [
  { id: "me1", title: "CS101 - Live Class", host: "Prof. Samuel Carter", time: "Today at 13:00", url: "https://meet.example.com/cs101" },
  { id: "me2", title: "Physics Club Meeting", host: "Dr. Evelyn Reed", time: "Tomorrow at 18:00", url: "https://meet.example.com/physics-club" },
];

export type Department = {
  id: string;
  name: string;
  hodId?: string; // Head of Department - Teacher ID
};

export const departments: Department[] = [
  { id: 'dep1', name: 'Computer Science & Engineering', hodId: 't2' },
  { id: 'dep2', name: 'Electronics & Communication', hodId: 't1'},
  { id: 'dep3', name: 'Mechanical Engineering' },
  { id: 'dep4', name: 'Civil Engineering' },
  { id: 'dep5', name: 'Information Technology', hodId: 't3' },
];

export type Classroom = {
  id: string;
  name: string;
  ipAddress: string;
  geofence?: string; // Format: "latitude,longitude,radius_in_meters"
};

export const classrooms: Classroom[] = [
    { id: 'cr1', name: 'Room 301, Science Hall', ipAddress: '172.16.58.100', geofence: '10.9390,76.9360,20' },
    { id: 'cr2', name: 'Room 214, Tech Building', ipAddress: '172.16.58.101' },
    { id: 'cr3', name: 'Room 105, Library Wing', ipAddress: '172.16.58.102' },
];

export type CampusZone = {
  id: string;
  name: string;
  geofence: string;
}

export const campusZones: CampusZone[] = [
    { id: 'zone1', name: 'Canteen', geofence: '10.9385,76.9365,30' },
    { id: 'zone2', name: 'Food Court', geofence: '10.9388,76.9370,25' },
    { id: 'zone3', name: 'Library', geofence: '10.9395,76.9355,40' },
];


export type Course = {
  id: string;
  name: string;
  courseCode: string;
  department: string;
  year: number;
  section: string;
  classroomId: string;
  classroomName: string;
  ipAddress: string;
};

export const courses: Course[] = [
  { 
    id: 'c1', 
    name: 'Intro to Programming', 
    courseCode: 'CS101', 
    department: 'Computer Science & Engineering', 
    year: 2, 
    section: 'A', 
    classroomId: 'cr2',
    classroomName: 'Room 214, Tech Building',
    ipAddress: '172.16.58.101'
  },
  { 
    id: 'c2', 
    name: 'Classical Mechanics', 
    courseCode: 'PHY203', 
    department: 'Electronics & Communication', 
    year: 1, 
    section: 'B', 
    classroomId: 'cr1',
    classroomName: 'Room 301, Science Hall',
    ipAddress: '172.16.58.100'
  },
  { 
    id: 'c3', 
    name: 'Shakespeare', 
    courseCode: 'LIT310', 
    department: 'Information Technology', 
    year: 3, 
    section: 'A', 
    classroomId: 'cr3',
    classroomName: 'Room 105, Library Wing',
    ipAddress: '172.16.58.102'
  },
];


export const studentDetails = {
  name: "Alex Johnson",
  department: "Computer Science & Engineering",
  class: "2nd Year, Section A",
  semester: "4th Semester",
  referencePhoto: "https://placehold.co/400x400.png",
};

export const attendanceSummary = {
  percentage: 85,
  workingDays: 90,
  presentDays: 77,
};

// Mock notifications data
export type Notification = {
    id: string;
    recipientId: string; // Could be a teacherId, adminId, etc.
    message: string;
    timestamp: string;
    read: boolean;
};

export const notifications: Notification[] = [
    { id: 'n1', recipientId: 't2', message: 'Appointment request from Maria Garcia for tomorrow.', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false },
    { id: 'n2', recipientId: 't1', message: 'Your submitted grades for PHY203 have been approved.', timestamp: new Date(Date.now() - 86400000).toISOString(), read: true },
];

export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  createdBy: string;
  image?: string;
};

export const events: Event[] = [
    {
        id: 'e1',
        title: 'Guest Lecture on AI in Healthcare',
        description: 'Join us for an insightful session with Dr. Evelyn Reed as she discusses the transformative role of AI in the medical field.',
        date: '2024-06-10',
        time: '11:00 AM',
        location: 'Main Auditorium',
        createdBy: 'Admin',
        image: 'https://placehold.co/600x400.png'
    },
    {
        id: 'e2',
        title: 'Codefest 2024 - Annual Hackathon',
        description: 'The annual 24-hour hackathon is back! Form your teams and get ready to build something amazing. Sponsored by TechCorp.',
        date: '2024-06-15',
        time: '09:00 AM onwards',
        location: 'Computer Science Department Labs',
        createdBy: 'Prof. Samuel Carter',
        image: 'https://placehold.co/600x400.png'
    },
];
