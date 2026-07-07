import { galleryItems } from '../data/content';
import { volunteeringImages } from '../data/volunteeringImages';
import { workImages } from '../data/workImages';
import { foundersConnectImages } from '../data/foundersConnectImages';
import { mentorshipImages } from '../data/mentorshipImages';
import { rkBeachImages } from '../data/rkBeachImages';
import { speakerImages } from '../data/speakerImages';
import { collabImages } from '../data/collabImages';
import ImageSlideshow from './ImageSlideshow';
import Reveal from './Reveal';

const imageSets = {
  volunteering: volunteeringImages,
  work: workImages,
  foundersConnect: foundersConnectImages,
  mentorship: mentorshipImages,
  rkBeach: rkBeachImages,
  collab: collabImages,
  speaker: speakerImages,
};

const placeholderStyles = {
  work: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  founders: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  mentor: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
  speaker: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
  volunteer: 'linear-gradient(135deg, #22c55e 0%, #14b8a6 100%)',
  team: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
};

export default function Gallery() {
  return (
    <section id="gallery" className="section gallery">
      <Reveal className="section-header section-header--center">
        <p className="eyebrow">A look at my journey</p>
        <h2>Gallery</h2>
        <p className="section-sub">
          Work experience, entrepreneurship, mentorship, conferences, and
          volunteering.
        </p>
      </Reveal>
      <div className="gallery__grid">
        {galleryItems.map((item, i) => {
          const slideshowImages = item.slideshow
            ? imageSets[item.imageSet] ?? []
            : [];

          return (
          <Reveal
            as="figure"
            key={item.title}
            variant="up"
            delay={(i % 3) * 0.08}
            className="gallery__item"
          >
            {slideshowImages.length > 0 ? (
              <div
                className={`gallery__thumb gallery__thumb--slideshow${
                  item.imageSet === 'foundersConnect'
                    ? ' gallery__thumb--founders-connect'
                    : ''
                }`}
              >
                <ImageSlideshow
                  images={slideshowImages}
                  alt={item.title}
                  intervalMs={2000}
                  className="gallery__slideshow"
                />
                <span className="gallery__category">{item.category}</span>
              </div>
            ) : (
              <div
                className="gallery__thumb"
                style={{ background: placeholderStyles[item.placeholder] }}
              >
                <span className="gallery__category">{item.category}</span>
              </div>
            )}
            <figcaption>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </figcaption>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}
