// This interface describes one student profile.
export interface StudentProfile {
  id: string;
  fullName: string;
  course: string;
  yearLevel?: number;
}

// Both objects follow the StudentProfile shape.
export const student1: StudentProfile = {
  id: 'student-1',
  fullName: 'Alex Student',
  course: 'ISE101',
  yearLevel: 2,
};

export const student2: StudentProfile = {
  id: 'student-2',
  fullName: 'Sam Student',
  course: 'ISE101',
};

// This is a small type for the fields we need from API posts.
export type ApiAnnouncement = { id: string; title: string };

export async function loadAnnouncements(): Promise<ApiAnnouncement[]> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`);
    }

    // JSON data is unknown until we validate it at runtime; real apps must validate API data.
    const data: unknown = await response.json();

    // Type assertion lets us use the API response as our small ApiAnnouncement shape.
    return data as ApiAnnouncement[];
  } catch (error) {
    console.error('Unable to load practice announcements:', error);
    throw error;
  }
}
