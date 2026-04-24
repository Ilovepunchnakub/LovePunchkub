import { Link } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';

const LandingPage = () => (
  <PageWrapper title="เริ่มต้นเรียน C">
    <section className="neu-card space-y-4 p-6 text-center">
      <h1 className="text-3xl">พร้อมลุยโค้ด C หรือยัง? 💻</h1>
      <p>เรียนสนุกแบบเกม เก็บ XP ปลดล็อกบทใหม่ทุกวัน</p>
      <Link to="/dashboard" className="inline-block rounded-2xl bg-gradient-to-r from-purple-500 to-pink-400 px-6 py-3 text-white">เข้าแดชบอร์ด</Link>
    </section>
  </PageWrapper>
);

export default LandingPage;
