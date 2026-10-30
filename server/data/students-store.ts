import { Student } from "@/lib/types/students";
import { studentsSeed } from "./students-seed";

// Menggunakan objek global untuk simulasi penyimpanan persisten (Akan diganti DB nyata)
const globalStore = global as unknown as { studentsStore: Student[] };

if (!globalStore.studentsStore) {
  globalStore.studentsStore = structuredClone(studentsSeed);
}

export const studentsStore = {
  getAll: () => globalStore.studentsStore,
  
  getById: (id: string) => globalStore.studentsStore.find(s => s.id === id) || null,
  
  create: (student: Student) => {
    globalStore.studentsStore.push(student);
  },
  
  update: (id: string, data: Partial<Student>) => {
    const index = globalStore.studentsStore.findIndex(s => s.id === id);
    if (index !== -1) {
      globalStore.studentsStore[index] = { ...globalStore.studentsStore[index], ...data };
    }
  }
};