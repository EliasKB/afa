import { SectionHeader } from '../shared/SectionHeader';
import { FocusIcon } from '../shared/FocusIcon';

export function AboutSection({ content }) {
  const hasFocusAreas = content.focusAreas?.length > 0;
  const hasHighlights = content.highlights?.length > 0;

  return (
    <section id={content.id} className="content-section band-section band-neutral">
      <SectionHeader eyebrow={content.eyebrow} intro={content.intro} title={content.title} />

      <div className="about-layout">
        <div className="narrative-block">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {content.meetingInfo ? (
            <div className="about-note">
              <p className="entry-label">{content.meetingLabel}</p>
              <p>{content.meetingInfo}</p>
            </div>
          ) : null}
        </div>

        {hasHighlights ? (
          <div className="about-sidepanels">
            <ul className="identity-list">
              {content.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {hasFocusAreas ? (
        <div className="focus-areas-section">
          <h3 className="focus-areas-title">{content.focusAreasTitle}</h3>
          <div className="focus-areas-grid">
            {content.focusAreas.map((area) => (
              <div key={area.title} className="focus-area-card">
                {area.icon ? <FocusIcon name={area.icon} /> : null}
                <strong className="focus-area-name">{area.title}</strong>
                <p className="focus-area-description">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
