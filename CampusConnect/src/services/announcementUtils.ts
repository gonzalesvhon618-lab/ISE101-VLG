import type { Announcement } from '../types/announcement';

export function formatStudentName(firstName: string, lastName: string): string {
  return `${firstName.trim()} ${lastName.trim()}`;
}

export function getUnreadAnnouncements(items: Announcement[]): Announcement[] {
  return items.filter(item => !item.read);
}

export function getAnnouncementTitles(items: Announcement[]): string[] {
  return items.map(item => item.title);
}

export function sumNumbers(numbers: number[]): number {
  return numbers.reduce((total, number) => total + number, 0);
}

export async function loadAnnouncements(): Promise<Announcement[]> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('The announcements response is not an array');
    }

    return data.map((item, index) => {
      if (
        typeof item !== 'object' ||
        item === null ||
        !('id' in item) ||
        !('title' in item) ||
        typeof item.title !== 'string'
      ) {
        throw new Error(`Invalid announcement at position ${index}`);
      }

      return {
        id: String(item.id),
        title: item.title,
        category: 'Notice' as const,
        read: false,
      };
    });
  } catch (error) {
    console.error('Unable to load announcements:', error);
    throw error;
  }
}