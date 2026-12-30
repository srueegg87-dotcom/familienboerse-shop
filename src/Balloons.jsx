// Eigene Illustration für den Bereich Party.
export default function Balloons({ className = 'field-art field-art-balloons' }) {
  return (
    <svg className={className} viewBox="0 0 300 330" aria-hidden="true">
      <g fill="none" stroke="#141a2b" strokeWidth="2">
        <path d="M92 176c8 50 40 80 56 154" /><path d="M208 158c-6 60-40 90-56 172" /><path d="M148 238c-6 30 4 60 2 92" />
      </g>
      <path d="M92 28c40 0 62 32 62 70 0 40-34 76-62 78-28-2-62-38-62-78 0-38 22-70 62-70z" fill="#e2231a" />
      <path d="M208 8c40 0 64 32 64 72 0 42-36 76-64 78-28-2-64-36-64-78 0-40 24-72 64-72z" fill="#ffd028" />
      <path d="M148 94c38 0 58 30 58 66 0 38-32 76-58 78-26-2-58-40-58-78 0-36 20-66 58-66z" fill="#1a9be0" />
      <g fill="#fff" opacity=".55"><ellipse cx="66" cy="70" rx="9" ry="19" transform="rotate(24 66 70)" /><ellipse cx="182" cy="52" rx="9" ry="19" transform="rotate(24 182 52)" /><ellipse cx="122" cy="136" rx="9" ry="18" transform="rotate(24 122 136)" /></g>
    </svg>
  )
}
