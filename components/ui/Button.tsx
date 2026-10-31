import type { ComponentProps } from 'react';

const variants = {
  primary: 'btn-primary',
  dark: 'btn-dark',
  outline: 'btn-outline',
  link: 'btn-ghost',
};

type ButtonProps = ComponentProps<'a'> & { variant?: keyof typeof variants };

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <a className={`btn ${variants[variant]} ${className}`} {...props}>
      {children}
      {variant === 'link' && (
        <span className="arr" aria-hidden="true">
          →
        </span>
      )}
    </a>
  );
}
