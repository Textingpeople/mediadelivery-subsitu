import { colors } from '@/lib/siteConfig';

type KeywordResponsesProps = {
  responses: { START: string; HELP: string; STOP: string };
};

export default function KeywordResponses({ responses }: KeywordResponsesProps) {
  const order = ['START', 'HELP', 'STOP'] as const;

  return (
    <ul className="space-y-4 list-none p-0">
      {order.map((keyword) => (
        <li
          key={keyword}
          className="rounded-lg p-4"
          style={{ backgroundColor: colors.accentBg, border: `1px solid ${colors.border}` }}
        >
          <p className="text-sm font-semibold mb-1" style={{ color: colors.primary }}>{keyword}</p>
          <p className="text-sm" style={{ color: colors.text }}>{responses[keyword]}</p>
        </li>
      ))}
    </ul>
  );
}
