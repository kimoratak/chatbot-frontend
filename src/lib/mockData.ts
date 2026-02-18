// src/lib/mockData.ts

export const mockUnansweredQuestions = [
  {
    id: '1',
    query: "ทุนการศึกษาปี 67 มีอะไรบ้าง",
    count: 15,
    lastAsked: "2024-03-10T10:30:00Z",
  },
  {
    id: '2',
    query: "ห้องสมุดเปิดกี่โมงวันเสาร์",
    count: 8,
    lastAsked: "2024-03-09T14:15:00Z",
  },
  {
    id: '3',
    query: "ขั้นตอนการลาพักการศึกษา",
    count: 5,
    lastAsked: "2024-03-08T09:00:00Z",
  },
    {
    id: '4',
    query: "ตารางสอบปลายภาควิชา GEN111",
    count: 12,
    lastAsked: "2024-03-11T11:20:00Z",
  },
  {
    id: '5',
    query: "ติดต่อฝ่ายทะเบียนช่องทางไหนได้บ้าง",
    count: 6,
    lastAsked: "2024-03-07T16:45:00Z",
  },
];

// Add other mock data exports here if needed by other pages
export const mockCategories = [
    { id: '1', name: 'การเรียน', description: 'ข้อมูลเกี่ยวกับการเรียนการสอน', documentCount: 12 },
    { id: '2', name: 'ทุนการศึกษา', description: 'ข้อมูลทุนต่างๆ', documentCount: 5 },
    { id: '3', name: 'กิจกรรม', description: 'กิจกรรมนักศึกษา', documentCount: 8 },
];

export const mockDocuments = [
    { id: '1', categoryId: '1', originalName: 'Curriculum_2567.pdf', fileSize: 1024 * 1024 * 2.5, createdAt: '2024-01-15', status: 'completed', fileType: 'pdf' },
    { id: '2', categoryId: '1', originalName: 'Schedule_Term1.pdf', fileSize: 1024 * 500, createdAt: '2024-02-01', status: 'processing', fileType: 'pdf' },
];

export const mockDashboardStats = {
    totalUsers: 1250,
    usersChange: 12,
    totalQueries: 5600,
    queriesChange: 8,
    answerRate: 95,
    avgResponseTime: 1.5,
    totalDocuments: 45,
    documentsChange: 2,
};

export const mockDailyStats = [
    { queries: 120, answered: 110, date: '2024-03-01' },
    { queries: 140, answered: 130, date: '2024-03-02' },
    { queries: 110, answered: 105, date: '2024-03-03' },
    { queries: 160, answered: 150, date: '2024-03-04' },
    { queries: 180, answered: 170, date: '2024-03-05' },
    { queries: 200, answered: 190, date: '2024-03-06' },
    { queries: 150, answered: 145, date: '2024-03-07' },
];

export const mockMonthlyStats = [
    { month: '01/24', queries: 3500, answered: 3300 },
    { month: '02/24', queries: 4200, answered: 4000 },
    { month: '03/24', queries: 3800, answered: 3600 },
];

export const mockCategoryStats = [
    { category: 'การลงทะเบียน', percentage: 40 },
    { category: 'ทุนการศึกษา', percentage: 25 },
    { category: 'กิจกรรม', percentage: 20 },
    { category: 'อื่นๆ', percentage: 15 },
];

export const mockPopularQuestions = [
    { query: 'ลงทะเบียนเรียนอย่างไร', count: 450 },
    { query: 'ขอใบรับรองเกรด', count: 320 },
    { query: 'ตารางสอบกลางภาค', count: 280 },
    { query: 'ติดต่ออาจารย์ที่ปรึกษา', count: 210 },
    { query: 'ยื่นคำร้องออนไลน์', count: 150 },
];