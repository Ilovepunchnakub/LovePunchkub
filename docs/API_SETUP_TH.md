# คู่มือตั้งค่า API แบบละเอียด (Judge0 + Supabase)

## 1) เตรียมไฟล์ env
1. คัดลอกไฟล์ `.env.example` เป็น `.env`
2. ใส่ค่า 4 ตัวนี้

```bash
VITE_JUDGE0_API_URL=
VITE_JUDGE0_API_KEY=
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

> หมายเหตุ: ถ้าไม่ใส่ `VITE_JUDGE0_API_URL` แอปจะใช้โหมด Frontend-only fallback อัตโนมัติ

---

## 2) ตั้งค่า Judge0

### ทางเลือก A: ใช้ RapidAPI (ง่ายสุด)
1. สมัคร RapidAPI
2. ค้นหา API: `Judge0 CE`
3. กด Subscribe แพ็กเกจที่ต้องการ
4. คัดลอก:
   - API Base URL (เช่น `https://judge0-ce.p.rapidapi.com`)
   - API Key
5. นำไปใส่ `.env`

```bash
VITE_JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
VITE_JUDGE0_API_KEY=YOUR_RAPIDAPI_KEY
```

### ทางเลือก B: self-host Judge0
1. Deploy Judge0 CE บน Railway/Render/VM ของตัวเอง
2. ได้ base URL เช่น `https://your-judge0-domain.com`
3. ถ้ามี API key ให้ใส่ด้วย ถ้าไม่มีปล่อยว่างได้

---

## 3) ตั้งค่า Supabase
1. สมัคร/ล็อกอิน https://supabase.com
2. สร้าง Project ใหม่
3. ไปหน้า Project Settings -> API
4. คัดลอก:
   - `Project URL` -> `VITE_SUPABASE_URL`
   - `anon public key` -> `VITE_SUPABASE_ANON_KEY`

ตัวอย่าง:
```bash
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

---

## 4) schema ตารางแนะนำ (ถ้าจะเก็บ progress จริง)

### ตาราง `profiles`
- id (uuid, pk, auth.users.id)
- nickname (text)
- avatar_url (text)
- created_at (timestamp)

### ตาราง `lesson_progress`
- id (uuid, pk)
- user_id (uuid)
- lesson_id (int)
- quiz_score (int)
- quiz_passed (bool)
- challenge_passed (bool)
- updated_at (timestamp)

### ตาราง `game_stats`
- user_id (uuid, pk)
- xp (int)
- hearts (int)
- streak_days (int)
- badges (jsonb)
- updated_at (timestamp)

---

## 5) เปิดใช้งานในโค้ดทีละขั้น
1. ตอนนี้แอปมี `progressService` บันทึกลง `localStorage` แล้ว
2. ถ้าจะสลับเป็น Supabase ให้แก้ใน `src/services/progressService.js`:
   - `load()` เปลี่ยนไปอ่านจากตาราง `lesson_progress`
   - `save()` เปลี่ยนไป upsert
3. แนะนำทำ feature flag เช่น `VITE_USE_REMOTE_DB=true` เพื่อสลับ local/remote ได้

---

## 6) ทดสอบว่า env ใช้งานแล้ว

1. รีสตาร์ต dev server ทุกครั้งหลังแก้ `.env`
2. เปิดหน้า lesson แล้วกดรัน challenge
3. ถ้าตั้ง Judge0 ถูกต้อง จะเห็นผลจาก API จริง
4. ถ้ายังไม่ตั้งค่า จะตกกลับไป fallback runner (Frontend-only)

---

## 7) จุดพลาดที่เจอบ่อย
- ใส่ env แต่ไม่ restart server
- ลืม prefix `VITE_` ทำให้ฝั่ง client อ่านไม่ได้
- ใช้ secret key แทน anon key (Supabase)
- URL มี slash ท้าย/ไม่มี slash แล้วประกอบ path ผิด
