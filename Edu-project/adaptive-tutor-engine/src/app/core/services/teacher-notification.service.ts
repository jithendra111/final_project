import { Injectable, signal, computed } from '@angular/core';

export interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  targetCourseTitle: string;
  type: 'All' | 'Database Systems' | 'Data Structures & Algorithms';
}

@Injectable({
  providedIn: 'root'
})
export class TeacherNotificationService {
  private announcementsSignal = signal<Announcement[]>([
    {
      id: 'ann_1',
      title: 'DBMS Assignment 1 Deadline Extended',
      message: 'The deadline for DBMS Assignment 1 has been extended to July 28th. Please ensure you submit before the new deadline.',
      date: '2026-07-19 10:00',
      targetCourseTitle: 'Database Systems',
      type: 'Database Systems'
    },
    {
      id: 'ann_2',
      title: 'Upcoming Quiz: BST',
      message: 'A short quiz on BST recursive implementations will be published on August 1st. Please review traversal methods.',
      date: '2026-07-18 15:45',
      targetCourseTitle: 'Data Structures & Algorithms',
      type: 'Data Structures & Algorithms'
    }
  ]);

  announcements = computed(() => this.announcementsSignal());

  sendAnnouncement(newAnn: Omit<Announcement, 'id' | 'date'>) {
    const id = `ann_${Date.now()}`;
    const date = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const ann: Announcement = {
      ...newAnn,
      id,
      date
    };
    this.announcementsSignal.update(list => [ann, ...list]);
  }
}
