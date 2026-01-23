export const mockData = {
  currentUser: { name: "Nixtio", avatar: "/avatars/user.jpg" },
  profile: {
    name: "Lora Piterson",
    role: "UX/UI Designer",
    rate: 1200,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80"
  },
  stats: { employees: 78, hirings: 56, projects: 203 },
  chartData: [
    { day: "S", hours: 2 }, { day: "M", hours: 5 },
    { day: "T", hours: 6.1 }, { day: "W", hours: 4 },
    { day: "T", hours: 7 }, { day: "F", hours: 5 },
    { day: "S", hours: 3 }
  ],
  tasks: [
    { id: 1, title: "Interview", date: "Sep 13, 08:30", completed: true },
    { id: 2, title: "Team Meeting", "date": "Sep 13, 10:30", completed: true },
    { id: 3, title: "Project Update", "date": "Sep 13, 13:00", completed: false }
  ],
  employees: [
    { id: 1, name: "Esther Howard", role: "Project Manager", dept: "Product", status: "Active", salary: "120k", img: "https://i.pravatar.cc/150?u=1" },
    { id: 2, name: "Cameron Williamson", role: "Frontend Dev", dept: "Engineering", status: "Active", salary: "105k", img: "https://i.pravatar.cc/150?u=2" },
    { id: 3, name: "Jenny Wilson", role: "UX Researcher", dept: "Design", status: "On Leave", salary: "95k", img: "https://i.pravatar.cc/150?u=3" },
    { id: 4, name: "Robert Fox", role: "Data Scientist", dept: "Data", status: "Active", salary: "135k", img: "https://i.pravatar.cc/150?u=4" },
    { id: 5, name: "Kristin Watson", role: "Backend Dev", dept: "Engineering", status: "Active", salary: "110k", img: "https://i.pravatar.cc/150?u=5" }
  ],
  hiring: [
    { id: 101, name: "Wade Warren", role: "Marketing Lead", stage: "Interface", source: "LinkedIn", date: "2024-09-10" },
    { id: 102, name: "Bessie Cooper", role: "Product Designer", stage: "Offer", source: "Referral", date: "2024-09-12" },
    { id: 103, name: "Guy Hawkins", role: "QA Engineer", stage: "Screening", source: "Indeed", date: "2024-09-14" },
    { id: 104, name: "Floyd Miles", role: "DevOps Engineer", stage: "Technical", source: "LinkedIn", date: "2024-09-15" }
  ]
};
