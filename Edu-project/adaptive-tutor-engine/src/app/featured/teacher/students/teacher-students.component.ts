import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeacherStudentService, Student } from '../../../core/services/teacher-student.service';

@Component({
  selector: 'app-teacher-students',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher-students.component.html',
  styleUrl: './teacher-students.component.css'
})
export class TeacherStudentsComponent {
  studentService = inject(TeacherStudentService);

  searchQuery = signal<string>('');

  // Selected Student for Detail Modal
  selectedStudent = signal<Student | null>(null);
  isModalOpen = signal<boolean>(false);
  editAttendanceVal = signal<number>(90);

  filteredStudents = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    return this.studentService.students().filter(student =>
      student.name.toLowerCase().includes(query) || student.email.toLowerCase().includes(query)
    );
  });

  openDetailsModal(student: Student) {
    this.selectedStudent.set(student);
    this.editAttendanceVal.set(student.attendancePercent);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.selectedStudent.set(null);
  }

  saveAttendance() {
    const student = this.selectedStudent();
    if (student) {
      this.studentService.updateAttendance(student.id, this.editAttendanceVal());
      // Refresh local state inside details view
      const updated = this.studentService.getStudentById(student.id);
      if (updated) {
        this.selectedStudent.set(updated);
      }
    }
  }
}
