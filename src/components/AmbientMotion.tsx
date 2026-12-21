interface AmbientMotesProps {
  tone?: 'gold-dark' | 'gold-light';
  className?: string;
}

const MOTES = [
  { left: '8%', top: '76%', size: 4, dur: '6.8s', delay: '0s' },
  { left: '16%', top: '34%', size: 3, dur: '8.2s', delay: '1.2s' },
  { left: '24%', top: '82%', size: 5, dur: '7.4s', delay: '2.1s' },
  { left: '36%', top: '26%', size: 3, dur: '9.1s', delay: '0.6s' },
  { left: '48%', top: '88%', size: 4, dur: '7.8s', delay: '3s' },
  { left: '62%', top: '22%', size: 4, dur: '8.6s', delay: '1.7s' },
  { left: '72%', top: '78%', size: 5, dur: '7.1s', delay: '0.9s' },
  { left: '82%', top: '42%', size: 3, dur: '8.9s', delay: '2.5s' },
  { left: '91%', top: '70%', size: 4, dur: '6.6s', delay: '1.5s' },
];

export function AmbientMotes({ tone = 'gold-dark', className = '' }: AmbientMotesProps) {
  const color = tone === 'gold-dark' ? '#E5D4AD' : '#C9A65C';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
    >
      {MOTES.map((m, idx) => (
        <span
          key={idx}
          className="absolute animate-mote rounded-full"
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            backgroundColor: color,
            boxShadow: `0 0 ${m.size * 3}px ${color}`,
            ['--mote-dur' as string]: m.dur,
            ['--mote-delay' as string]: m.delay,
          }}
        />
      ))}
    </div>
  );
}
