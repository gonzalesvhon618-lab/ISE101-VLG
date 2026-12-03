import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getUnreadAnnouncements } from '../../services/announcementUtils';
import type { Announcement } from '../../types/announcement';
import {
  formatStudentName,
  getAnnouncementTitles,
  sumNumbers,
} from '../services/announcementUtils';
import type { StudentProfile } from '../types/student';
import { loadAnnouncements, student1, student2 } from '../../services/practice';

const sampleAnnouncements: Announcement[] = [
{ id: 'a1', title: 'Enrollment reminders', category: 'Academic', read: false },
  { id: 'a2', title: 'Campus orientation', category: 'Events', read: true },
];

const student: StudentProfile = {
  id: 'student-1',
  fullName: formatStudentName('Alex', 'Student'),
  course: 'ISE101',
  yearLevel: 1,
};

export default function HomeScreen() {
  // Load API data once after the home screen appears.
  useEffect(() => {
    loadAnnouncements()
      .then(data => {
        console.log('Loaded:', data.length, 'items');
      })
      .catch((err: Error) => {
        console.log('Failed:', err.message);
      });
  }, []);

  const unread = getUnreadAnnouncements(sampleAnnouncements);
  const titles = getAnnouncementTitles(sampleAnnouncements);
  const numberTotal = sumNumbers([10, 20, 30]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Connect</Text>
      <Text>One campus. Connected students.</Text>
      <Text>Welcome to the Week 1 project foundation.</Text>
      <Text style={styles.sectionTitle}>Announcements</Text>
      <Text>Student: {student.fullName} ({student.course})</Text>
      <Text>
        {student1.fullName} - {student1.course}
        {student1.yearLevel ? ` - Year ${student1.yearLevel}` : ''}
      </Text>
      <Text>
        {student2.fullName} - {student2.course}
        {student2.yearLevel ? ` - Year ${student2.yearLevel}` : ''}
      </Text>
      <Text>Unread announcements: {unread.length}</Text>
      <Text>Announcement titles: {titles.join(', ')}</Text>
      <Text>Number exercise total: {numberTotal}</Text>
      {sampleAnnouncements.map(item => (
        <Text key={item.id} style={styles.announcementItem}>
          {item.title} ({item.category}) - {item.read ? 'Read' : 'Unread'}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F4F7FB',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 8,
  },
  announcementItem: {
    marginTop: 4,
    fontSize: 14,
  },
});