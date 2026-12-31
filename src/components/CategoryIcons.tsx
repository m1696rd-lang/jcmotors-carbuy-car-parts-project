import type { LucideProps } from "lucide-react";
import { Car, Cog, Snowflake, Zap } from "lucide-react";

const Drawing = ({ size = 24, children, ...props }: LucideProps) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{children}</svg>
);

export const EngineIcon = (props: LucideProps) => (
  <Drawing {...props}>
    <path d="M5 12h5l3-4h9v4h4l3 4v10h-5l-3-3H10l-3-4H5zM2 13v9M2 17h3M14 4h8M18 4v4" />
  </Drawing>
);

export const BrakeIcon = (props: LucideProps) => (
  <Drawing {...props}>
    <path d="M23 7a12 12 0 1 0 3 18" />
    <circle cx="15" cy="17" r="4" />
    <path d="M23 6h5v16h-5l-2-4v-8zM11 8l1 1M6 16h2M10 25l1-1M19 26l-1-2" />
  </Drawing>
);

export const SuspensionIcon = (props: LucideProps) => (
  <Drawing {...props}>
    <path d="M9 2v4M9 26v4M6 6h6v20H6M5 8l8 3-8 3 8 3-8 3 8 3" />
    <circle cx="23" cy="19" r="7" />
    <circle cx="23" cy="19" r="1.5" />
    <path d="M16 18h5M25 18h5M23 21v5" />
  </Drawing>
);

export const TransmissionIcon = (props: LucideProps) => (
  <Drawing {...props}>
    <Cog x={1} y={1} width={20} height={20} />
    <Cog x={16} y={16} width={15} height={15} />
  </Drawing>
);

export const FilterOilIcon = (props: LucideProps) => (
  <Drawing {...props}>
    <path d="M3 7h12v4H3zM4 11v16h10V11M7 14v9M11 14v9M6 4h6M19 13h7v14H18V16zM21 10h4v3M26 16l4-3v7h-4" />
  </Drawing>
);

export const ElectricalIcon = (props: LucideProps) => (
  <Drawing {...props}>
    <Zap x={0} y={1} width={17} height={25} />
    <path d="M22 12c-8 0-8 13 0 13zM25 12l5-2M25 16l5-2M25 20l5-2M25 24l5-2" />
  </Drawing>
);

export { Car, Snowflake };