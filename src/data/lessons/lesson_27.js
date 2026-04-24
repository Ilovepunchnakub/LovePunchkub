export const lesson27 = {
  id: 27,
  title: 'หน่วยความจำแบบไดนามิก',
  slug: 'dynamic-memory',
  xpReward: 100,
  isLocked: true,
  theory: {
    why: 'หัวข้อนี้จำเป็นมากเพราะใช้ในโจทย์จริงแทบทุกข้อ ทำให้คิดเป็นขั้นตอนและแก้ปัญหาได้เร็วขึ้น',
    useCases: ['เอาไปทำโปรเจกต์เล็กในห้องเรียน', 'ใช้ต่อยอดแข่งขันเขียนโปรแกรมพื้นฐาน'],
    commonMistakes: ['ลืมปิดวงเล็บหรือ ;', 'สลับลำดับคำสั่งจนผลลัพธ์ผิด']
  },
  codeExample: {
    language: 'c',
    code: `#include <stdio.h>
int main() {
  printf("123\n");
  return 0;
}`,
    explanation: 'ตัวอย่างนี้โชว์ flow ขั้นต่ำ: include -> main -> printf -> return 0'
  },
  quiz: [
    { id: 'q1', question: 'บทนี้เกี่ยวกับอะไร?', options: ['หน่วยความจำแบบไดนามิก', 'คณิตศาสตร์ล้วน', 'วาดรูป', 'ทำเพลง'], correctIndex: 0, explanation: 'ตรงกับหัวข้อบทเรียนนี้โดยตรง' },
    { id: 'q2', question: 'ภาษา C ต้องมีอะไรเพื่อเริ่มโปรแกรม?', options: ['main()', 'start()', 'run()', 'boot()'], correctIndex: 0, explanation: 'main คือจุดเริ่มต้น' },
    { id: 'q3', question: 'ถ้าลืม ; มักเกิดอะไร?', options: ['Compile error', 'เร็วขึ้น', 'สวยขึ้น', 'ไม่มีผล'], correctIndex: 0, explanation: 'โค้ดจะคอมไพล์ไม่ผ่าน' }
  ],
  challenge: {
    description: 'malloc int เก็บ 123 แล้วพิมพ์ค่า',
    hint: 'โฟกัสให้ output ตรงตามที่โจทย์ต้องการแบบเป๊ะ ๆ',
    starterCode: '#include <stdio.h>\nint main() {\n  // TODO: หน่วยความจำแบบไดนามิก\n  return 0;\n}',
    testCases: [
      { input: '', expectedOutput: '123\n' },
      { input: '', expectedOutput: '123\n' }
    ]
  }
};
