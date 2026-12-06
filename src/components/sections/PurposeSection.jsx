import { SectionHeader } from '../shared/SectionHeader';

export function PurposeSection({ content }) {
  const isStructured = content.goals.length > 0 && typeof content.goals[0] === 'object';

  return (
    <section id={content.id} className="content-section band-section band-sun">
      <SectionHeader eyebrow={content.eyebrow} intro={content.intro} title={content.title} />

      <ol className="goal-list">
        {content.goals.map((goal, index) => (
          <li key={isStructured ? goal.title : goal} className="goal-item">
            <span className="goal-index">{String(index + 1).padStart(2, '0')}</span>
            {isStructured ? (
              <div className="goal-content">
                <strong className="goal-title">{goal.title}</strong>
                <p className="goal-description">{goal.description}</p>
              </div>
            ) : (
              <p>{goal}</p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
