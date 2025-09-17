

export type Coordinates = {
    lat: number;
    lng: number;
}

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
  coordinates: Coordinates;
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
    coordinates: { lat: 10.9392, lng: 76.9358 },
  },
  {
    id: "t2",
    name: "Prof. Samuel Carter",
    avatar: "https://placehold.co/100x100.png",
    subject: "Computer Science",
    status: "In Office",
    location: "Office 214, Tech Building",
    defaultLocation: "Office 214, Tech Building",
    coordinates: { lat: 10.9385, lng: 76.9368 },
     schedule: [
      { day: 'Wednesday', startTime: '09:00', endTime: '10:00', classroomId: 'cr2' },
      { day: 'Friday', startTime: '13:00', endTime: '14:00', classroomId: 'cr2' },
    ]
  },
  {
    id: "t3",
    name: "Dr. Olivia Chen",
    avatar: "https://placehold.co/100x100.png",
    subject: "Mechanical Engineering",
    status: "Lab Duty",
    location: "Mechanical Lab B",
    defaultLocation: "Office 305, Engineering Block",
    coordinates: { lat: 10.9380, lng: 76.9375 },
  },
  {
    id: "t4",
    name: "Prof. Ben Isaac",
    avatar: "https://placehold.co/100x100.png",
    subject: "Literature",
    status: "Unavailable",
    location: "Off Campus",
    defaultLocation: "Office 112, Arts Building",
    coordinates: { lat: 10.9398, lng: 76.9362 },
  },
  {
    id: "t5",
    name: "Mrs. Hannah Kim",
    avatar: "https://placehold.co/100x100.png",
    subject: "Information Technology",
    status: "In Office",
    location: "Office 208, Tech Building",
    defaultLocation: "Office 208, Tech Building",
    coordinates: { lat: 10.9384, lng: 76.9367 },
  }
];

export type Student = {
    id: string;
    name: string;
    avatar: string;
    attendance: number;
    // For the approval flow
    currentPhoto: string;
    pendingPhoto: string | null;
}

export const students: Student[] = [
    { id: 's1', name: 'Alex Johnson', avatar: 'https://placehold.co/100x100.png', attendance: 85, currentPhoto: 'https://placehold.co/400x400.png', pendingPhoto: 'https://placehold.co/400x400.png' },
    { id: 's2', name: 'Maria Garcia', avatar: 'https://placehold.co/100x100.png', attendance: 85, currentPhoto: 'https://placehold.co/400x400.png', pendingPhoto: null },
    { id: 's3', name: 'Sam Wilson', avatar: 'https://placehold.co/100x100.png', attendance: 71, currentPhoto: 'https://placehold.co/400x400.png', pendingPhoto: null },
    { id: 's4', name: 'John Doe', avatar: 'https://placehold.co/100x100.png', attendance: 95, currentPhoto: 'https://placehold.co/400x400.png', pendingPhoto: null },
];


export type Post = {
  id: string;
  type: 'announcement' | 'assignment';
  author: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  content: string;
  attachments?: { name: string; url: string }[];
  dueDate?: string;
  comments: {
      id: string;
      author: { name: string; avatar: string; };
      timestamp: string;
      content: string;
  }[];
};

export const posts: Post[] = [
    {
        id: 'post1',
        type: 'assignment',
        author: { name: 'Prof. Samuel Carter', avatar: 'https://placehold.co/100x100.png' },
        timestamp: 'May 22, 2024',
        content: 'Please implement a doubly linked list in the language of your choice. Submit a zip file containing your source code.',
        attachments: [{ name: 'assignment-spec.pdf', url: '#' }],
        dueDate: 'June 5, 2024',
        comments: []
    },
    {
        id: 'post2',
        type: 'announcement',
        author: { name: 'Prof. Samuel Carter', avatar: 'https://placehold.co/100x100.png' },
        timestamp: 'May 20, 2024',
        content: 'Welcome to CS101! Please review the syllabus and be prepared to discuss it in our first class.',
        attachments: [{ name: 'syllabus.pdf', url: '#' }],
        comments: [
            { id: 'c1', author: { name: 'Alex Johnson', avatar: 'https://placehold.co/100x100.png' }, timestamp: 'May 20, 2024', content: 'Looking forward to it!' }
        ]
    }
];


export type Assignment = {
  id: string;
  title: string;
  topic: string;
  dueDate: string;
  status: "Pending" | "Submitted" | "Graded";
  totalMarks: number;
  grades: { [studentId: string]: number | undefined };
  course: string;
};

export const assignments: Assignment[] = [
  { id: "a1", title: "Problem Set 3", topic: "Kinematics", dueDate: "2024-05-20", status: "Graded", totalMarks: 100, grades: { 's1': 85, 's2': 92, 's3': 78, 's4': 88 }, course: 'PHY203' },
  { id: "a2", title: "Linked List Implementation", topic: "Data Structures", dueDate: "2024-06-05", status: "Pending", totalMarks: 100, grades: { 's1': 95, 's2': 88, 's3': 60 }, course: 'CS101' },
  { id: "a3", title: "Essay on Modernism", topic: "Literary Analysis", dueDate: "2024-05-18", status: "Submitted", totalMarks: 50, grades: { 's1': 45, 's2': 40, 's4': 48 }, course: 'LIT310' },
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
  { id: 'dep5', name: 'Information Technology' },
];

export type Classroom = {
  id: string;
  name: string;
  ipAddress: string;
  geofence?: string; // Format: "latitude,longitude,radius_in_meters"
  coordinates?: Coordinates;
};

export const classrooms: Classroom[] = [
    { id: 'cr1', name: 'Room 301, Science Hall', ipAddress: '172.16.58.100', geofence: '10.9390,76.9360,20', coordinates: { lat: 10.9390, lng: 76.9360 } },
    { id: 'cr2', name: 'Room 214, Tech Building', ipAddress: '172.16.58.189', coordinates: { lat: 10.9386, lng: 76.9369 } },
    { id: 'cr3', name: 'Room 105, Library Wing', ipAddress: '172.16.58.102', coordinates: { lat: 10.9395, lng: 76.9355 } },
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


export let studentDetails = {
  name: "Alex Johnson",
  id: "s1",
  department: "Computer Science & Engineering",
  class: "2nd Year, Section A",
  semester: "4th Semester",
  // The active photo, used for verification
  referencePhoto: "https://placehold.co/400x400.png",
  // A new photo waiting for admin approval
  pendingReferencePhoto: "https://placehold.co/400x400.png", // Let's pretend there's one pending initially
  // Status of the reference photo
  referencePhotoStatus: "pending" as "approved" | "pending" | "rejected",
};

export function updateStudentReferencePhoto(dataUri: string) {
    studentDetails.pendingReferencePhoto = dataUri;
    studentDetails.referencePhotoStatus = 'pending';
}

export function approveReferencePhoto() {
    if (studentDetails.pendingReferencePhoto) {
        studentDetails.referencePhoto = studentDetails.pendingReferencePhoto;
        studentDetails.pendingReferencePhoto = null;
        studentDetails.referencePhotoStatus = 'approved';
    }
}

export function rejectReferencePhoto() {
    if (studentDetails.pendingReferencePhoto) {
        studentDetails.pendingReferencePhoto = null;
        studentDetails.referencePhotoStatus = 'rejected';
    }
}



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

export const mockStudentAttendanceLogs = [
    { date: '2024-03-01', subject: 'CS101', status: 'present' },
    { date: '2024-03-02', subject: 'PHY203', status: 'present' },
    { date: '2024-03-03', subject: 'LIT310', status: 'present' },
    { date: '2024-03-04', subject: 'CS101', status: 'absent' },
    { date: '2024-03-05', subject: 'PHY203', status: 'present' },
    { date: '2024-03-06', subject: 'LIT310', status: 'present' },
    { date: '2024-03-07', subject: 'CS101', status: 'present' },
    { date: '2024-03-08', subject: 'PHY203', status: 'late' },
    { date: '2024-03-09', subject: 'LIT310', status: 'present' },
    { date: '2024-03-10', subject: 'CS101', status: 'present' },
    // ... more recent data
    { date: '2024-05-15', subject: 'CS101', status: 'present' },
    { date: '2024-05-16', subject: 'PHY203', status: 'present' },
    { date: '2024-05-17', subject: 'LIT310', status: 'absent' },
    { date: '2024-05-18', subject: 'CS101', status: 'absent' },
    { date: '2024-05-19', subject: 'PHY203', status: 'present' },
    { date: '2024-05-20', subject: 'LIT310', status: 'late' },
];

export const mockFullAttendanceLog = {
  'CS101': [
    { id: 'att1', student: 'Alex Johnson', time: '09:01 AM', date: '2024-05-21', status: 'Verified' },
    { id: 'att2', student: 'Maria Garcia', time: '09:03 AM', date: '2024-05-21', status: 'Verified' },
  ],
  'PHY203': [
    { id: 'att3', student: 'Sam Wilson', time: '09:05 AM', date: '2024-05-21', status: 'Failed' },
    { id: 'att4', student: 'John Doe', time: 'Not Marked', date: '2024-05-21', status: 'Absent' },
  ],
  'LIT310': [
     { id: 'att5', student: 'Alex Johnson', time: '11:02 AM', date: '2024-05-22', status: 'Verified' },
     { id: 'att6', student: 'John Doe', time: 'Not Marked', date: '2024-05-22', status: 'Absent' },
  ]
};
