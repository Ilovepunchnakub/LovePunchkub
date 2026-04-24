import PageWrapper from '../components/layout/PageWrapper';

const ProfilePage = () => (
  <PageWrapper title="โปรไฟล์">
    <section className="neu-card space-y-3 p-4">
      <p>ชื่อเล่น: CodeKid</p>
      <p>ภาษา: ไทย</p>
      <button className="rounded-xl bg-gray-200 px-4 py-2">แก้ไขข้อมูล</button>
    </section>
  </PageWrapper>
);

export default ProfilePage;
