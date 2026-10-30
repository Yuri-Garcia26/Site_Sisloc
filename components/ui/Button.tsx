import { ArrowRight } from 'lucide-react';
import type { ComponentProps } from 'react';

const variants = {
  primary: 'bg-brand-500 text-ink hover:bg-brand-400',
  dark: 'bg-ink text-white hover:bg-ink-soft',
  outline: 'border border-ink/25 bg-white text-ink hover:border-ink',
  link: 'text-brand-800 hover:text-brand-900',
};

type ButtonProps = ComponentProps<'a'> & { variant?: keyof typeof variants };

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const isLink = variant === 'link';
  const shape = isLink ? '' : 'rounded-control px-6';
  return (
    <a
      className={`group inline-flex min-h-control items-center justify-center gap-2 font-semibold transition-colors ${shape} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {isLink && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform motion-safe:lg:group-hover:translate-x-1"
        />
      )}
    </a>
  );
}
