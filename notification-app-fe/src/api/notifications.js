// Mock notification data for development (replace with real API call later)
const mockNotifications = [
  {
    id: 1,
    title: "Campus Placement Drive – TCS",
    message:
      "TCS is conducting an on-campus placement drive on July 5th. Eligible branches: CSE, IT, ECE. Register before June 30th.",
    type: "Placement",
    date: "2026-06-17T09:00:00Z",
    read: false,
  },
  {
    id: 2,
    title: "Semester Results Published",
    message:
      "The results for the 6th semester examinations have been published. Check the university portal for your grades.",
    type: "Result",
    date: "2026-06-16T14:30:00Z",
    read: false,
  },
  {
    id: 3,
    title: "Annual Tech Fest – Innovate 2026",
    message:
      "Registrations are open for Innovate 2026, the annual technical festival. Events include hackathons, paper presentations, and workshops.",
    type: "Event",
    date: "2026-06-15T10:00:00Z",
    read: true,
  },
  {
    id: 4,
    title: "Infosys Pre-Placement Talk",
    message:
      "Infosys will be conducting a pre-placement talk on June 20th at Seminar Hall 2. Attendance is mandatory for registered students.",
    type: "Placement",
    date: "2026-06-14T11:00:00Z",
    read: true,
  },
  {
    id: 5,
    title: "Revaluation Results – 5th Semester",
    message:
      "Revaluation results for the 5th semester are now available on the exam portal.",
    type: "Result",
    date: "2026-06-13T16:00:00Z",
    read: true,
  },
  {
    id: 6,
    title: "Sports Day Celebration",
    message:
      "The annual Sports Day will be held on June 25th. All students are encouraged to participate in various track and field events.",
    type: "Event",
    date: "2026-06-12T08:30:00Z",
    read: true,
  },
];

const PAGE_SIZE = 4;

export async function fetchNotifications({ filter = "All", page = 1 } = {}) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  let filtered = mockNotifications;
  if (filter && filter !== "All") {
    filtered = mockNotifications.filter((n) => n.type === filter);
  }

  const start = (page - 1) * PAGE_SIZE;
  const paginated = filtered.slice(start, start + PAGE_SIZE);

  return {
    notifications: paginated,
    total: filtered.length,
    totalPages: Math.ceil(filtered.length / PAGE_SIZE),
  };
}
