import { BRAND } from './brand';

export function BrandMark({ size = 28 }) {
  return (
    <img
      src={BRAND.assets.icon}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      style={{ objectFit: 'contain', display: 'block' }}
    />
  );
}

export function BrandLockup({ size = 28, label = BRAND.name }) {
  return (
    <>
      <BrandMark size={size} />
      <span data-brand-name>{label}</span>
    </>
  );
}

export function BrandFromLockup({ size = 22, label = BRAND.name }) {
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <span style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
        from
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
        <BrandMark size={size} />
        <span data-brand-name>{label}</span>
      </span>
    </div>
  );
}
