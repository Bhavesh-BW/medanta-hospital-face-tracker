import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export function ZoomablePhoto({ src, alt, style }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const trigger = useRef(null);

  useLayoutEffect(() => {
    if (!open) return undefined;
    const element = dialog.current;
    element.showModal();
    return () => {
      element.close();
      trigger.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={`Enlarge ${alt}`}
        onClick={() => setOpen(true)}
        style={{ display: 'block', width: '100%', height: '100%', border: 0, padding: 0, background: 'transparent', cursor: 'zoom-in' }}
      >
        <img src={src} alt={alt} style={style} />
      </button>
      {open && createPortal(
        <dialog
          className="photo-preview"
          ref={dialog}
          aria-label={alt}
          onCancel={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
          onClick={(event) => {
            event.stopPropagation();
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="photo-preview-content">
            <button className="photo-preview-close" type="button" autoFocus onClick={() => setOpen(false)}>
              Close
            </button>
            <img className="photo-preview-image" src={src} alt={alt} />
          </div>
        </dialog>,
        document.body
      )}
    </>
  );
}
