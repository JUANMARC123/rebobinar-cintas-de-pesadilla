type SectionHeaderProps = {
  index: string
  kicker: string
  title: string
  lead?: string
  headingId: string
}

export default function SectionHeader({ index, kicker, title, lead, headingId }: SectionHeaderProps) {
  return (
    <div className="section-head">
      <span className="section-head__ghost" aria-hidden="true">
        {index}
      </span>
      <div className="section-head__meta">
        <span className="osd">[ {index} ]</span>
        <span className="section-head__rule" aria-hidden="true" />
        <span className="osd">{kicker}</span>
      </div>
      <h2 id={headingId}>{title}</h2>
      {lead && <p className="section-head__lead">{lead}</p>}
    </div>
  )
}
