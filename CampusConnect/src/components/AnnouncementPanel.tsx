import { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import AnnouncementCard from './AnnouncementCard';
import type { Announcement } from '../types/announcement';

const initialAnnouncements: Announcement[] = [
  {
    id: 'ANN-001',
    title: 'Enrollment Reminder',
    category: 'Academic',
    read: false,
  },
  {
    id: 'ANN-002',
    title: 'Sports Festival Announcement',
    category: 'Events',
    read: false,
  },
  {
    id: 'ANN-003',
    title: 'Campus Clean-up Drive',
    category: 'Community',
    read: true,
  },
];

export default function AnnouncementPanel() {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);

  const unreadCount = announcements.filter(item => !item.read).length;

  function toggleRead(id: string) {
    setAnnouncements(current =>
      current.map(item =>
        item.id === id ? { ...item, read: !item.read } : item
      )
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Week 3 Announcements</Text>
      <Text style={styles.count}>
        Total: {announcements.length} | Unread: {unreadCount}
      </Text>

      {announcements.map(item => (
        <AnnouncementCard
          key={item.id}
          title={item.title}
          category={item.category}
          read={item.read}
          onMarkRead={() => toggleRead(item.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  count: {
    marginBottom: 10,
  },
});
