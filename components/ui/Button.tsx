import type { ComponentProps } from 'react';

const variants = {
  primary: 'sl-btn--primary',
  dark: 'sl-btn--dark',
  outline: 'sl-btn--outline',
  link: 'sl-btn--link',
};

type ButtonProps = ComponentProps<'a'> & { variant?: keyof typeof variants };

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <a className={`sl-btn ${variants[variant]} ${className}`} {...props}>
      {children}
      {variant === 'link' && <span aria-hidden="true">→</span>}
    </a>
  );
}
