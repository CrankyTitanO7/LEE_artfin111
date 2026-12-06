import React from 'react';
import { createRoot } from 'react-dom/client';
import colors from './css-colors';

import './styles.css';
import './FadeIn.css';

function useActiveColorIndex(count) {
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    let frameId = null;

    const updateActiveColor = () => {
      frameId = null;

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;

      setActiveIndex(Math.round(progress * (count - 1)));
    };

    const requestUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveColor);
      }
    };

    updateActiveColor();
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
  const activeIndex = useActiveColorIndex(colors.length);

  return (
    <div className="App">
      <h1>All the CSS colors!</h1>

      <div className="layers">
        {colors.map((color, index) => (
          <div
            key={color}
            className={`box color-layer ${
              index === activeIndex ? 'is-visible' : ''
            }`}
            style={{ backgroundColor: color, zIndex: -(index + 1) }}
            aria-hidden={index !== activeIndex}
          >
            <span>{color}</span>
          </div>
        ))}
      </div>

      <div
        className="scroll-track"
        style={{ height: `${colors.length * 100}vh` }}
        aria-hidden="true"
      />
    </div>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Unable to find the #root element');
}

createRoot(rootElement).render(<App />);
