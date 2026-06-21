import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface SplitTextProps {
  text: string;
  className?: string;
  tag?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: 'chars' | 'words' | 'lines';
  from?: { opacity?: number; y?: number; x?: number; scale?: number; rotation?: number };
  to?: { opacity?: number; y?: number; x?: number; scale?: number; rotation?: number };
  textAlign?: 'left' | 'center' | 'right';
}

const SplitText = ({
  text,
  className = '',
  tag = 'p',
  delay = 50,
  duration = 0.6,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  textAlign = 'center'
}: SplitTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => {
      setFontsLoaded(true);
    });
  }, []);

  useGSAP(() => {
    if (!ref.current || !text || !fontsLoaded) return;

    const container = ref.current;
    const chars = container.querySelectorAll('.split-char');

    if (chars.length === 0) return;

    gsap.fromTo(
      chars,
      { ...from, rotation: -10, scale: 0.5 },
      {
        ...to,
        rotation: 0,
        scale: 1,
        duration,
        ease,
        stagger: delay / 1000,
        force3D: true,
        immediateRender: true
      }
    );
  }, { dependencies: [text, delay, duration, ease, JSON.stringify(from), JSON.stringify(to), fontsLoaded] });

  const splitText = () => {
    if (splitType === 'chars') {
      return text.split('').map((char, index) => (
        <span
          key={index}
          className="split-char"
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
        >
          {char}
        </span>
      ));
    } else if (splitType === 'words') {
      return text.split(' ').map((word, index) => (
        <span
          key={index}
          className="split-char"
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
        >
          {word}{index < text.split(' ').length - 1 ? ' ' : ''}
        </span>
      ));
    }
    return text;
  };

  const style: React.CSSProperties = {
    textAlign,
    overflow: 'hidden',
    display: 'inline-block',
    willChange: 'transform, opacity'
  };

  const content = (
    <span ref={ref} style={style} className={`split-parent ${className}`}>
      {splitText()}
    </span>
  );

  if (tag === 'h1') {
    return <h1 className={className} style={style}>{splitText()}</h1>;
  } else if (tag === 'h2') {
    return <h2 className={className} style={style}>{splitText()}</h2>;
  } else if (tag === 'h3') {
    return <h3 className={className} style={style}>{splitText()}</h3>;
  } else if (tag === 'p') {
    return <p className={className} style={style}>{splitText()}</p>;
  }

  return content;
};

export default SplitText;