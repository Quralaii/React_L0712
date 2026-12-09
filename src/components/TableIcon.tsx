import type { TableShape } from '../types.ts'

interface Props {
  shape: TableShape
  color: string
}

export default function TableIcon({ shape, color }: Props) {
  return (
    <svg viewBox="0 0 200 140" role="img" aria-hidden="true" className="table-icon">
      <ellipse cx="100" cy="128" rx="70" ry="6" fill="rgba(0,0,0,.08)" />
      {shape === 'round' && (
        <>
          <ellipse cx="100" cy="52" rx="62" ry="16" fill={color} stroke="#0002" />
          <rect x="96" y="66" width="8" height="52" className="leg" />
          <ellipse cx="100" cy="120" rx="26" ry="5" className="leg" />
        </>
      )}
      {shape === 'low' && (
        <>
          <rect x="35" y="72" width="130" height="14" rx="3" fill={color} />
          <rect x="42" y="86" width="6" height="30" className="leg" />
          <rect x="152" y="86" width="6" height="30" className="leg" />
        </>
      )}
      {shape === 'desk' && (
        <>
          <rect x="30" y="46" width="140" height="10" rx="2" fill={color} stroke="#0002" />
          <rect x="34" y="56" width="6" height="64" className="leg" />
          <rect x="160" y="56" width="6" height="64" className="leg" />
          <rect x="112" y="56" width="46" height="34" className="drawer" />
          <rect x="130" y="70" width="10" height="3" className="leg" />
        </>
      )}
      {shape === 'rect' && (
        <>
          <rect x="25" y="46" width="150" height="12" rx="3" fill={color} stroke="#0002" />
          <rect x="35" y="58" width="8" height="62" className="leg" />
          <rect x="157" y="58" width="8" height="62" className="leg" />
        </>
      )}
    </svg>
  )
}
