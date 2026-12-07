const items = [
  'REBOBINAR',
  'CINTAS DE PESADILLA',
  'TERROR PSICOLÓGICO 2D',
  'ANALOG HORROR',
  'DOS CINTAS',
  'SEIS CARTAS',
  'UNA CASA',
]

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`}>
            {item}
            <i>◆</i>
          </span>
        ))}
      </div>
    </div>
  )
}
