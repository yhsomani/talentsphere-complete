import React from 'react';
import { colors, radius } from '@talentsphere/ui';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'verified' | 'gold' | 'silver' | 'bronze' | 'neutral' | 'info';
  mono?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  mono = false,
  style,
  ...props
}) => {
  const styles: Record<string, React.CSSProperties> = {
    verified: {
      backgroundColor: colors.tier.verified.surface,
      color: colors.tier.verified.text,
      border: `1px solid ${colors.tier.verified.border}`,
    },
    gold: {
      backgroundColor: colors.tier.gold.surface,
      color: colors.tier.gold.text,
      border: `1px solid ${colors.tier.gold.border}`,
    },
    silver: {
      backgroundColor: colors.neutral[100],
      color: colors.neutral[700],
      border: `1px solid ${colors.neutral[300]}`,
    },
    bronze: {
      backgroundColor: colors.tier.bronze.surface,
      color: colors.tier.bronze.text,
      border: `1px solid ${colors.tier.bronze.border}`,
    },
    neutral: {
      backgroundColor: colors.neutral[100],
      color: colors.neutral[700],
      border: `1px solid ${colors.neutral[200]}`,
    },
    info: {
      backgroundColor: colors.primary[50],
      color: colors.primary[800],
      border: `1px solid ${colors.primary[200]}`,
    },
  };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 6px',
        borderRadius: radius.base, // Crisp, non-pill geometry
        fontSize: '0.75rem',
        fontWeight: 600,
        fontFamily: mono
          ? 'JetBrains Mono, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
          : 'inherit',
        lineHeight: 1.25,
        ...styles[variant],
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
};
