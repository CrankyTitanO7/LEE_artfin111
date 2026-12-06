import React from 'react';
import { createRoot } from 'react-dom/client';

import './styles.css';

const imageContext = require.context('./assets/nim', false, /\.png$/i);

const images = imageContext
  .keys()
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map(key => imageContext(key));

function useActiveImageIndex(count) {
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    let frameId = null;
    const lastIndex = Math.max(0, count - 1);

    const updateActiveImage = () => {
      frameId = null;

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;

      setActiveIndex(Math.round(progress * lastIndex));
    };

    const requestUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveImage);
      }
    };

    updateActiveImage();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [count]);

  return activeIndex;
}

function App() {
  const activeIndex = useActiveImageIndex(images.length);

  return (
    <main className="App">
      <div className="layers">
        {images.map((src, index) => (
          <div
            key={src}
            className={`layer ${index === activeIndex ? 'is-visible' : ''}`}
            style={{ zIndex: -(index + 1) }}
            aria-hidden={index !== activeIndex}
          >
            <img src={src} alt={`Nim drawing ${index + 1}`} draggable="false" />
          </div>
        ))}
      </div>

      <div
        className="scroll-track"
        style={{ height: `${images.length * 100}vh` }}
        aria-hidden="true"
      />
    </main>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Unable to find the #root element');
}

createRoot(rootElement).render(<App />);
