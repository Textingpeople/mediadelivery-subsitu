import { sampleMessages, colors } from '@/lib/siteConfig';

export default function SampleMessages() {
  return (
    <ol className="space-y-4 list-none p-0">
      {sampleMessages.map((msg, i) => (
        <li
          key={i}
          className="rounded-lg p-4"
          style={{ backgroundColor: colors.accentBg, border: `1px solid ${colors.border}` }}
        >
          <p className="text-sm font-semibold mb-1" style={{ color: colors.primary }}>
            {i + 1}. {msg.type}
          </p>
          <p className="text-sm" style={{ color: colors.text }}>{msg.text}</p>
        </li>
      ))}
    </ol>
  );
}
