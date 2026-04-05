import React from 'react'

const badgeStyle = (status) => ({
  fontSize: 10, fontWeight: 500, padding: '2px 7px', borderRadius: 99,
  ...(status === 'blocked'
    ? { background: '#FCEBEB', color: '#A32D2D', border: '0.5px solid #F7C1C1' }
    : status === 'allowed'
    ? { background: '#EAF3DE', color: '#3B6D11', border: '0.5px solid #C0DD97' }
    : { background: '#FAEEDA', color: '#633806', border: '0.5px solid #FAC775' }),
})

const badgeText = s => s === 'blocked' ? 'Blocked' : s === 'allowed' ? 'Allowed' : 'Approval'

function Sidebar({ prompts, selected, onSelect }) {
  return (
    <div style={{ background: '#fff', borderRight: '0.5px solid rgba(0,0,0,0.1)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: '#9c9a92', padding: '14px 16px 8px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Prompt feed</div>
      {prompts.map(p => (
        <div key={p.id} onClick={() => onSelect(p)} style={{ padding: '10px 16px', cursor: 'pointer', borderLeft: `2.5px solid ${p.id === selected.id ? '#E24B4A' : 'transparent'}`, background: p.id === selected.id ? '#f5f5f4' : 'transparent' }}>
          <div style={{ fontSize: 12, marginBottom: 4, lineHeight: 1.4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.text}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: '#9c9a92' }}>{p.time} · {p.user}</span>
            <span style={badgeStyle(p.status)}>{badgeText(p.status)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Sidebar
