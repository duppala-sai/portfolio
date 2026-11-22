import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface Props {
  id: string;
  title: string;
  className?: string;
  children: ReactNode | ((inView: boolean) => ReactNode);
}

/** Section wrapper with heading and scroll-reveal animation. */
export default function Section({ id, title, className = '', children }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section id={id} ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`}>
      <h2 className="title">{title}</h2>
      {typeof children === 'function' ? children(inView) : children}
    </section>
  );
}

