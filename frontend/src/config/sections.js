// Section configuration for all 17 report sections
// This is the single source of truth for section schemas

export const SECTIONS = [
  {
    id: 1,
    key: 'general_points',
    title: 'General Points',
    icon: 'FileText',
    color: 'from-blue-500 to-cyan-500',
    fields: [
      { key: 'point', label: 'Point', type: 'text', required: true },
      { key: 'details', label: 'Details', type: 'textarea' },
    ]
  },
  {
    id: 2,
    key: 'faculty_joined_relieved',
    title: 'Faculty Joined / Relieved',
    icon: 'UserPlus',
    color: 'from-emerald-500 to-teal-500',
    fields: [
      { key: 'name', label: 'Name of Faculty', type: 'text', required: true },
      { key: 'designation', label: 'Designation', type: 'text', required: true },
      { key: 'department', label: 'Department', type: 'text' },
      { key: 'date_of_action', label: 'Date', type: 'date' },
      { key: 'status', label: 'Joined / Relieved', type: 'select', options: ['Joined', 'Relieved'] },
    ]
  },
  {
    id: 3,
    key: 'faculty_achievements',
    title: 'Faculty Achievements',
    icon: 'Award',
    color: 'from-amber-500 to-orange-500',
    fields: [
      { key: 'faculty_name', label: 'Name of Faculty', type: 'text', required: true },
      { key: 'achievement', label: 'Achievement', type: 'text', required: true },
      { key: 'details', label: 'Details', type: 'textarea' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 4,
    key: 'student_achievements',
    title: 'Student Achievements',
    icon: 'GraduationCap',
    color: 'from-violet-500 to-purple-500',
    fields: [
      { key: 'student_name', label: 'Name of Student', type: 'text', required: true },
      { key: 'class_year', label: 'Class / Year', type: 'text' },
      { key: 'achievement', label: 'Achievement', type: 'text', required: true },
      { key: 'details', label: 'Details', type: 'textarea' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 5,
    key: 'department_achievements',
    title: 'Department Achievements',
    icon: 'Building2',
    color: 'from-rose-500 to-pink-500',
    fields: [
      { key: 'achievement', label: 'Achievement', type: 'text', required: true },
      { key: 'details', label: 'Details', type: 'textarea' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 6,
    key: 'faculty_events_conducted',
    title: 'Faculty Events Conducted',
    icon: 'Calendar',
    color: 'from-sky-500 to-blue-500',
    fields: [
      { key: 'event_name', label: 'Event Name', type: 'text', required: true },
      { key: 'organized_by', label: 'Organized By', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'venue', label: 'Venue', type: 'text' },
      { key: 'participants_count', label: 'No. of Participants', type: 'number' },
    ]
  },
  {
    id: 7,
    key: 'student_events_conducted',
    title: 'Student Events Conducted',
    icon: 'Users',
    color: 'from-indigo-500 to-blue-500',
    fields: [
      { key: 'event_name', label: 'Event Name', type: 'text', required: true },
      { key: 'organized_by', label: 'Organized By', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'venue', label: 'Venue', type: 'text' },
      { key: 'participants_count', label: 'No. of Participants', type: 'number' },
    ]
  },
  {
    id: 8,
    key: 'non_technical_events',
    title: 'Non-Technical Events',
    icon: 'PartyPopper',
    color: 'from-pink-500 to-rose-500',
    fields: [
      { key: 'event_name', label: 'Event Name', type: 'text', required: true },
      { key: 'event_type', label: 'Event Type', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'venue', label: 'Venue', type: 'text' },
      { key: 'participants_count', label: 'No. of Participants', type: 'number' },
    ]
  },
  {
    id: 9,
    key: 'industry_visits',
    title: 'Industry / College Visits',
    icon: 'MapPin',
    color: 'from-teal-500 to-emerald-500',
    fields: [
      { key: 'place_of_visit', label: 'Place of Visit', type: 'text', required: true },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'students_count', label: 'No. of Students', type: 'number' },
      { key: 'faculty_coordinator', label: 'Faculty Coordinator', type: 'text' },
    ]
  },
  {
    id: 10,
    key: 'hackathons',
    title: 'Hackathons / External Participation',
    icon: 'Code',
    color: 'from-cyan-500 to-blue-500',
    fields: [
      { key: 'participant_name', label: 'Participant Name', type: 'text', required: true },
      { key: 'event_name', label: 'Event / Hackathon', type: 'text', required: true },
      { key: 'organized_by', label: 'Organized By', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'result', label: 'Position / Result', type: 'text' },
    ]
  },
  {
    id: 11,
    key: 'faculty_fdp',
    title: 'Faculty FDP / Certifications',
    icon: 'BookOpen',
    color: 'from-lime-500 to-green-500',
    fields: [
      { key: 'faculty_name', label: 'Faculty Name', type: 'text', required: true },
      { key: 'program_name', label: 'Program / Certification', type: 'text', required: true },
      { key: 'platform', label: 'Platform', type: 'text' },
      { key: 'duration', label: 'Duration', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 12,
    key: 'faculty_visits',
    title: 'Faculty Visits',
    icon: 'Plane',
    color: 'from-orange-500 to-amber-500',
    fields: [
      { key: 'faculty_name', label: 'Faculty Name', type: 'text', required: true },
      { key: 'place', label: 'Place of Visit', type: 'text', required: true },
      { key: 'purpose', label: 'Purpose', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 13,
    key: 'patents',
    title: 'Patents Published',
    icon: 'ScrollText',
    color: 'from-fuchsia-500 to-pink-500',
    fields: [
      { key: 'faculty_name', label: 'Faculty Name', type: 'text', required: true },
      { key: 'patent_title', label: 'Patent Title', type: 'text', required: true },
      { key: 'application_no', label: 'Application No.', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 14,
    key: 'vedic_programs',
    title: 'VEDIC Programs',
    icon: 'Heart',
    color: 'from-red-500 to-rose-500',
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'type', label: 'Student / Faculty', type: 'select', options: ['Student', 'Faculty'] },
      { key: 'program', label: 'Program', type: 'text', required: true },
      { key: 'details', label: 'Details', type: 'textarea' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 15,
    key: 'placements',
    title: 'Placements',
    icon: 'Briefcase',
    color: 'from-green-500 to-emerald-500',
    fields: [
      { key: 'student_name', label: 'Student Name', type: 'text', required: true },
      { key: 'company', label: 'Company', type: 'text', required: true },
      { key: 'package_lpa', label: 'Package (LPA)', type: 'text' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
  {
    id: 16,
    key: 'mous_signed',
    title: 'MoUs Signed',
    icon: 'Handshake',
    color: 'from-blue-500 to-indigo-500',
    fields: [
      { key: 'organization', label: 'Organization', type: 'text', required: true },
      { key: 'purpose', label: 'Purpose', type: 'text', required: true },
      { key: 'duration', label: 'Duration', type: 'text' },
      { key: 'date', label: 'Date of Signing', type: 'date' },
    ]
  },
  {
    id: 17,
    key: 'skill_development',
    title: 'Skill Development Programs',
    icon: 'Wrench',
    color: 'from-purple-500 to-violet-500',
    fields: [
      { key: 'program_name', label: 'Program Name', type: 'text', required: true },
      { key: 'conducted_by', label: 'Conducted By', type: 'text' },
      { key: 'duration', label: 'Duration', type: 'text' },
      { key: 'participants_count', label: 'No. of Participants', type: 'number' },
      { key: 'date', label: 'Date', type: 'date' },
    ]
  },
];

export function getSectionById(id) {
  return SECTIONS.find(s => s.id === parseInt(id));
}
