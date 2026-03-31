const bcrypt = require('bcryptjs');
const { initDB, queryOne, runSQL } = require('./db');

async function seed() {
  await initDB();

  console.log('🌱 Seeding database...\n');

  // Check if users already exist
  const existing = queryOne('SELECT COUNT(*) as count FROM users');
  if (existing && existing.count > 0) {
    console.log('⚠️  Database already has data. Skipping seed.');
    return;
  }

  // Create users
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('password123', salt);

  const users = [
    { name: 'Dr. Rajesh Kumar', email: 'admin@college.edu', role: 'admin', department: 'Computer Science & Engineering' },
    { name: 'Prof. Anitha Sharma', email: 'coordinator@cse.edu', role: 'coordinator', department: 'Computer Science & Engineering' },
    { name: 'Dr. Suresh Reddy', email: 'faculty1@cse.edu', role: 'faculty', department: 'Computer Science & Engineering' },
    { name: 'Prof. Meena Iyer', email: 'faculty2@cse.edu', role: 'faculty', department: 'Computer Science & Engineering' },
    { name: 'Dr. Vikram Patel', email: 'coordinator@ece.edu', role: 'coordinator', department: 'Electronics & Communication Engineering' },
  ];

  users.forEach(u => {
    runSQL('INSERT INTO users (name, email, password_hash, role, department) VALUES (?, ?, ?, ?, ?)',
      [u.name, u.email, hash, u.role, u.department]);
    console.log(`   ✅ Created user: ${u.email} (${u.role})`);
  });

  // Create sample week
  const weekResult = runSQL(
    `INSERT INTO weeks (week_start, week_end, department, college_name, college_address, accreditations, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ['2026-03-23', '2026-03-29', 'Computer Science & Engineering',
     'Vidya Jyothi Institute of Technology',
     'Aziz Nagar Gate, C.B. Post, Hyderabad - 500075, Telangana',
     'NAAC A+ Accredited | NBA Accredited | Affiliated to JNTUH', 2]
  );

  const weekId = weekResult.lastInsertRowid;
  console.log(`\n   ✅ Created sample week: 2026-03-23 to 2026-03-29`);

  // Seed entries
  const ins = (sid, data, uid) => runSQL('INSERT INTO entries (section_id, week_id, data, created_by) VALUES (?, ?, ?, ?)', [sid, weekId, JSON.stringify(data), uid]);

  // 1. General Points
  ins(1, { point: 'Mid-semester examinations scheduled for all years', details: 'Examinations to be conducted from April 1-5, 2026' }, 2);
  ins(1, { point: 'Workshop on AI/ML for final year students', details: 'Conducted on March 25, 2026 in collaboration with Google Developers Group' }, 3);

  // 2. Faculty Joined / Relieved
  ins(2, { name: 'Dr. Priya Menon', designation: 'Assistant Professor', department: 'CSE', date_of_action: '2026-03-24', status: 'Joined' }, 2);

  // 3. Faculty Achievements
  ins(3, { faculty_name: 'Dr. Suresh Reddy', achievement: 'Best Paper Award at IEEE ICCC 2026', details: 'Paper on Deep Learning in Edge Computing received best paper award', date: '2026-03-25' }, 3);
  ins(3, { faculty_name: 'Prof. Meena Iyer', achievement: 'Completed AWS Solutions Architect Certification', details: 'Professional-level certification from Amazon Web Services', date: '2026-03-26' }, 4);

  // 4. Student Achievements
  ins(4, { student_name: 'Arun Krishnan', class_year: 'III B.Tech CSE', achievement: 'Winner - Smart India Hackathon 2026', details: 'Team lead for project on Smart Traffic Management', date: '2026-03-24' }, 3);
  ins(4, { student_name: 'Sneha Patil', class_year: 'IV B.Tech CSE', achievement: 'Published research paper in Springer', details: 'Paper on Blockchain-based Supply Chain Management', date: '2026-03-27' }, 4);

  // 5. Department Achievements
  ins(5, { achievement: 'CSE Department ranked Top 10 in Telangana', details: 'NIRF Ranking 2026 results published', date: '2026-03-23' }, 2);

  // 6. Faculty Events
  ins(6, { event_name: 'Workshop on Cloud Computing', organized_by: 'Dr. Suresh Reddy', date: '2026-03-25', venue: 'Seminar Hall A', participants_count: 85 }, 3);

  // 7. Student Events
  ins(7, { event_name: 'CodeSprint 2026 - Coding Competition', organized_by: 'CSE Students Association', date: '2026-03-26', venue: 'Computer Lab 1', participants_count: 120 }, 2);

  // 8. Non-Technical Events
  ins(8, { event_name: 'Annual Sports Day', event_type: 'Sports', date: '2026-03-28', venue: 'College Ground', participants_count: 350 }, 2);

  // 9. Industry Visits
  ins(9, { place_of_visit: 'TCS Innovation Labs, Hyderabad', date: '2026-03-27', students_count: 45, faculty_coordinator: 'Prof. Meena Iyer' }, 4);

  // 10. Hackathons
  ins(10, { participant_name: 'Rahul Deshpande', event_name: 'Google Hash Code 2026', organized_by: 'Google', date: '2026-03-24', result: '2nd Place - Regional Round' }, 3);

  // 11. Faculty FDP
  ins(11, { faculty_name: 'Prof. Anitha Sharma', program_name: 'FDP on Machine Learning with Python', platform: 'NPTEL', duration: '8 weeks', date: '2026-03-23' }, 2);

  // 12. Faculty Visits
  ins(12, { faculty_name: 'Dr. Suresh Reddy', place: 'IIT Hyderabad', purpose: 'Research Collaboration Meeting', date: '2026-03-26' }, 3);

  // 13. Patents
  ins(13, { faculty_name: 'Dr. Rajesh Kumar', patent_title: 'IoT-based Smart Campus Energy Management System', application_no: 'IN202641012345', date: '2026-03-25' }, 2);

  // 14. VEDIC Programs
  ins(14, { name: 'Kavya Nair', type: 'Student', program: 'Value Education Workshop', details: 'Session on Ethics in Technology', date: '2026-03-28' }, 2);

  // 15. Placements
  ins(15, { student_name: 'Arjun Mehta', company: 'TCS Digital', package_lpa: '7.5 LPA', date: '2026-03-24' }, 2);
  ins(15, { student_name: 'Divya Sharma', company: 'Infosys', package_lpa: '6.2 LPA', date: '2026-03-25' }, 2);
  ins(15, { student_name: 'Rohan Gupta', company: 'Deloitte', package_lpa: '8.0 LPA', date: '2026-03-26' }, 2);

  // 16. MoUs
  ins(16, { organization: 'Wipro Technologies', purpose: 'Industry-Academia Collaboration for AI Research', duration: '3 Years', date: '2026-03-27' }, 2);

  // 17. Skill Development
  ins(17, { program_name: 'Full Stack Web Development Bootcamp', conducted_by: 'Prof. Meena Iyer & Industry Expert', duration: '5 Days', participants_count: 60, date: '2026-03-23' }, 4);

  console.log('   ✅ Seeded sample entries for all 17 sections');
  console.log('\n🎉 Seed completed successfully!');
  console.log('\n📌 Login credentials:');
  console.log('   Admin:       admin@college.edu / password123');
  console.log('   Coordinator: coordinator@cse.edu / password123');
  console.log('   Faculty:     faculty1@cse.edu / password123');
  console.log('                faculty2@cse.edu / password123\n');
}

seed().catch(console.error);
