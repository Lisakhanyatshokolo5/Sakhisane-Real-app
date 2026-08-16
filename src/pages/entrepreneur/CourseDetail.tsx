import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card, Badge, ProgressBar } from '../../components';

export function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, markLessonComplete, getCourseProgress, learningProgress } = useApp();
  const course = courses.find(c => c.id === courseId);
  const [activeLesson, setActiveLesson] = useState(0);

  if (!course) {
    return (
      <div>
        <div className="topbar"><h1>Course not found</h1></div>
        <Button to="/entrepreneur/learning" variant="primary">Back to Learning</Button>
      </div>
    );
  }

  const lesson = course.lessons[activeLesson];
  const isComplete = learningProgress[lesson.id];
  const progress = getCourseProgress(course.id);

  const nextLesson = () => {
    if (activeLesson < course.lessons.length - 1) {
      setActiveLesson(activeLesson + 1);
    } else {
      navigate('/entrepreneur/learning');
    }
  };

  return (
    <div>
      <div className="topbar">
        <div>
          <Link to="/entrepreneur/learning" className="small bold" style={{ color: 'var(--primary-dark)' }}>← Back to Learning</Link>
          <h1 className="mt-1">{course.title}</h1>
          <div className="subtitle">{course.category}</div>
        </div>
        <Badge color={progress === 100 ? 'green' : 'purple'}>{progress === 100 ? '✓ Complete' : `${progress}%`}</Badge>
      </div>

      <div className="grid grid-2">
        <Card>
          <div className="card-title mb-2">Course Content</div>
          {course.lessons.map((l, i) => (
            <div
              key={l.id}
              className="flex items-center justify-between"
              style={{ padding: '10px 0', borderBottom: i < course.lessons.length - 1 ? '1px solid var(--border)' : 'none', cursor: 'pointer' }}
              onClick={() => setActiveLesson(i)}
            >
              <div className="flex gap-2 items-center">
                <span className={`badge ${i === activeLesson ? 'badge-purple' : 'badge-green'}`}>{learningProgress[l.id] ? '✓' : i + 1}</span>
                <span className="small" style={{ fontWeight: i === activeLesson ? 800 : 600 }}>{l.title}</span>
              </div>
              <span className="small muted">⏱ {l.duration || '10 min'}</span>
            </div>
          ))}
        </Card>

        <Card>
          <div className="flex justify-between items-center mb-2">
            <div>
              <div className="card-title">{lesson.title}</div>
              <div className="small muted">Lesson {activeLesson + 1} of {course.lessons.length}</div>
            </div>
            <Badge color="amber">⏱ {lesson.duration || '10 min'}</Badge>
          </div>
          <p className="small mt-2" style={{ lineHeight: 1.7 }}>{lesson.content}</p>
          <div className="ready-banner mt-3" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24 }}>💡</span>
            <div>
              <div className="small bold">Key Takeaway</div>
              <div className="small">{lesson.keyTakeaway}</div>
            </div>
          </div>
          <div className="flex gap-1 mt-3">
            <Button variant={isComplete ? 'success' : 'primary'} onClick={() => { markLessonComplete(course.id, lesson.id); nextLesson(); }}>
              {isComplete ? 'Next Lesson →' : 'Mark Complete & Continue'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}