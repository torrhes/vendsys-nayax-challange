import type { ComponentProps } from 'react';

interface LogoProps extends ComponentProps<'img'> {
  width?: number | string;
  height?: number | string;
}

export function Logo({ width = 400, height = 'auto', ...props }: LogoProps) {
  return <img src="/assets/logo.png" alt="Logo Nayax" {...props} />;
}
