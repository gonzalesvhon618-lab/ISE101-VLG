import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AnnouncementPanel from '../components/AnnouncementPanel';
import { formatStudentName } from '../services/announcementUtils';
import type { StudentProfile } from '../types/student';
import {
  loadAnnouncements,
  student1,
  student2,
} from '../../services/practice';

const student: StudentProfile = {
  id: 'student-1',
  fullName: formatStudentName('Alex', 'Student'),
  course: 'ISE101',
  yearLevel: 1,
};

export default function HomeScreen() {
  useEffect(() => {
    loadAnnouncements()
      .then(data => {
        console.log('Loaded:', data.length, 'items');
      })
      .catch((err: Error) => {
        console.log('Failed:', err.message);
      });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Campus Connect</Text>
      <Text>One campus. Connected students.</Text>
      <Text>Welcome to the Week 1 project foundation.</Text>

      <AnnouncementPanel />

      <View style={styles.studentSection}>
        <Text style={styles.sectionTitle}>Student Information</Text>
        <Text>Student: {student.fullName} ({student.course})</Text>
        <Text>
          {student1.fullName} - {student1.course}
          {student1.yearLevel ? ` - Year ${student1.yearLevel}` : ''}
        </Text>
        <Text>
          {student2.fullName} - {student2.course}
          {student2.yearLevel ? ` - Year ${student2.yearLevel}` : ''}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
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
    marginBottom: 8,
  },
  studentSection: {
    width: '100%',
    marginTop: 24,
    alignItems: 'center',
  },
});
