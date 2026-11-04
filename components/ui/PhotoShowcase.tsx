import Image from 'next/image';
import type { CSSProperties } from 'react';

type Note = { tag: string; text: string };

type PhotoShowcaseProps = {
  src: string;
  alt: string;
  /** Mensagens que se alternam no cartão sobre a foto (2 ou 3). */
  notes: Note[];
  /** Enquadramento da foto, como em object-position. */
  focus?: string;
};

// Foto com revelação circular, zoom lento e um cartão de vidro que alterna mensagens.
// A revelação é disparada pelo HomeEffects (classe "in" no elemento com data-photo).
export function PhotoShowcase({ src, alt, notes, focus = 'center' }: PhotoShowcaseProps) {
  return (
    <div className="showcase-wrap">
      <div className="showcase-plate" aria-hidden="true" />
      <div className="showcase pre" data-photo>
        <span className="showcase-zoom">
          <Image
            src={src}
            width={2000}
            height={1334}
            alt={alt}
            data-par="0.05"
            sizes="(min-width: 980px) 560px, 100vw"
            style={{ objectPosition: focus }}
          />
        </span>
        <span className="showcase-shade" />
        <div className={`showcase-notes n${notes.length}`} aria-hidden="true">
          {notes.map((note, i) => (
            <div className="showcase-note" key={note.tag} style={{ '--i': i } as CSSProperties}>
              <i />
              <b>{note.tag}</b>
              <span>{note.text}</span>
            </div>
          ))}
          <span className="showcase-timer" />
        </div>
      </div>
    </div>
  );
}
