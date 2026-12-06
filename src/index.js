import React from 'react';
import ReactDOM from 'react-dom';
import colors from './css-colors';

import './styles.css';
import "./FadeIn.css";

export function FadeInFromBottom({ children }) {
  return <div className="fade-in-bottom">{children}</div>;
}


function FadeInSection(props) {
  const [isVisible, setVisible] = React.useState(false);
  const domRef = React.useRef();
  React.useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setVisible(entry.isIntersecting));
    });
    observer.observe(domRef.current);
  }, []);
  return (
    <div
      className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
      ref={domRef}
    >
      {props.children}
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <h1>All the CSS colors!</h1>

      {colors.map(color => (
        <FadeInFromBottom key={color}>
          <div className="box" style={{ backgroundColor: color }}>
            <span>{color}</span>
          </div>
        </FadeInFromBottom>
      ))}
    </div>
  );
}

const rootElement = document.getElementById('root');
ReactDOM.render(<App />, rootElement);
