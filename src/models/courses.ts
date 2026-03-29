export interface Course {
  id: string
  name: string
  progress: number
}

// Дані для нового користувача - мінімальний прогрес
export const courses: Course[] = [
  { id: '1', name: 'Kids', progress: 0 },
  { id: '2', name: 'Junior', progress: 0 },
  { id: '3', name: 'Tween', progress: 0 },
  { id: '4', name: 'Summer_holidays', progress: 0 }
]
