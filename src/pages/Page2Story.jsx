import { useState } from 'react'
import { STORY_MEDIA } from '../config.js'
import useVideoThumbnail from '../hooks/useVideoThumbnail.js'

function StoryVideoThumbnail({ media }) {
  const { thumbnail, failed } = useVideoThumbnail(media.src)

  return (
    <>
      {thumbnail && <img className="story-video-thumbnail" src={thumbnail} alt="" />}
      <span className="story-video-mark">
        <span aria-hidden="true">▶</span>
        <small>{failed ? 'PREVIEW UNAVAILABLE' : `VIDEO ${String(media.number).padStart(2, '0')}`}</small>
      </span>
    </>
  )
}

export default function Page2Story() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="memory-page page-face">
      <header className="page-heading">
        <p className="page-kicker">Little moments, in order</p>
        <h1>Our story <span aria-hidden="true">💞</span></h1>
        <p>{STORY_MEDIA.length} memories, from then to now ✨</p>
      </header>
      <div className="scrapbook-grid">
        {STORY_MEDIA.map((media, index) => (
          <button className={`scrap-photo scrap-photo-${index + 1}${media.type === 'video' ? ' story-video' : ''}`} type="button" key={media.src} onClick={() => setSelected(media)} aria-label={`Open ${media.type} memory ${media.number}`}>
            {media.type === 'video' ? (
              <StoryVideoThumbnail media={media} />
            ) : (
              <>
                <span className="photo-placeholder"><span aria-hidden="true">♡</span><small>PHOTO {String(media.number).padStart(2, '0')}</small></span>
                <img src={media.src} alt={`Memory ${media.number}`} onError={(event) => event.currentTarget.classList.add('photo-unavailable')} />
              </>
            )}
            <span className="scrap-tape" aria-hidden="true" />
          </button>
        ))}
      </div>
      {selected && (
        <div className="memory-lightbox" role="dialog" aria-modal="true" aria-label={`${selected.type} memory`} onClick={() => setSelected(null)}>
          <div className="memory-enlarged" onClick={(event) => event.stopPropagation()}>
            <button className="icon-close" type="button" aria-label="Close photo" onClick={() => setSelected(null)}>×</button>
            <div className={`enlarged-photo${selected.type === 'video' ? ' enlarged-video' : ''}`}>
              {selected.type === 'video' ? (
                <video src={selected.src} controls autoPlay playsInline preload="metadata" aria-label={`Story video ${selected.number}`} />
              ) : (
                <>
                  <span className="photo-placeholder"><span aria-hidden="true">♡</span><small>YOUR PHOTO</small></span>
                  <img src={selected.src} alt={`Memory ${selected.number}`} onError={(event) => event.currentTarget.classList.add('photo-unavailable')} />
                </>
              )}
            </div>
            <p>{selected.caption}</p>
          </div>
        </div>
      )}
    </section>
  )
}