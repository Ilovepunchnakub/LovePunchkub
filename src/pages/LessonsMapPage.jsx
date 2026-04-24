import { Link } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import { lessonIndex } from '../data/lessonIndex';

const LessonsMapPage = () => (
  <PageWrapper title="แผนที่บทเรียน">
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {lessonIndex.map((lesson) => (
        <Link key={lesson.id} to={`/lesson/${lesson.id}`} className="neu-card p-4 text-center">
          <p>ด่าน {lesson.id}</p>
          <p className="text-sm">{lesson.title}</p>
        </Link>
      ))}
    </div>
  </PageWrapper>
);

export default LessonsMapPage;
