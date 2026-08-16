import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { CourseCard, ProgressBar, Card } from '../../components';

export function Learning() {
  const { courses, getCourseProgress } = useApp();
  const navigate = useNavigate();
  const completed = courses.filter(c => getCourseProgress(c.id) === 100).length;
  const total = courses.length;
  const pct = Math.round((completed / total) * 100);

  const categories = ['Business Basics', 'Finance', 'Marketing', 'Operations', 'Pitching'];

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>My Learning Journey 📚</h1>
          <div className="subtitle">{completed} of {total} courses complete</div>
        </div>
      </div>

      <Card className="mb-3">
        <ProgressBar value={pct} label="Overall progress" />
      </Card>

      {categories.map(cat => {
        const catCourses = courses.filter(c => c.category === cat);
        if (catCourses.length === 0) return null;
        return (
          <div key={cat} className="mb-3">
            <h3 className="bold mb-2" style={{ fontSize: 18 }}>{cat}</h3>
            <div className="grid grid-2">
              {catCourses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  progress={getCourseProgress(course.id)}
                  onClick={() => navigate(`/entrepreneur/learning/${course.id}`)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}