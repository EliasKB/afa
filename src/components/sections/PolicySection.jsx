import { SectionHeader } from '../shared/SectionHeader';

export function PolicySection({ content }) {
  const hasRules = content.rules && content.rules.length > 0;

  return (
    <section id={content.id} className="content-section band-section band-deep">
      <SectionHeader eyebrow={content.eyebrow} intro={content.intro} title={content.title} />

      {hasRules ? (
        <ol className="rule-list">
          {content.rules.map((rule, index) => (
            <li key={rule.title} className="rule-item">
              <span className="rule-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="rule-content">
                <strong className="rule-title">{rule.title}</strong>
                <p className="rule-description">{rule.description}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="policy-grid">
          {content.groups.map((group) => (
            <article key={group.title} className="policy-group">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
