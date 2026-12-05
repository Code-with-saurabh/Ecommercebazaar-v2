import { cva } from 'class-variance-authority';
import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[4px] border border-transparent text-sm font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bz-teal-deep',
  {
    variants: {
      variant: {
        primary: 'bg-bz-teal text-white hover:bg-bz-teal-deep',
        ink: 'bg-bz-ink text-white hover:bg-black',
        outline: 'bg-bz-surface text-bz-ink border-bz-ink hover:bg-bz-ink hover:text-white',
        quiet: 'bg-bz-surface-low text-bz-ink hover:bg-bz-teal hover:text-white',
        ghost: 'bg-transparent text-bz-ink hover:bg-bz-surface-low',
        danger: 'bg-transparent text-bz-crimson-deep border-bz-hairline hover:bg-bz-crimson-deep hover:text-white hover:border-bz-crimson-deep',
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        md: 'h-11 px-6',
        lg: 'h-12 px-8',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
);

function Button({ className, variant, size, type = 'button', ...props }) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

Button.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'ink', 'outline', 'quiet', 'ghost', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'icon']),
  type: PropTypes.string,
};

export { Button, buttonVariants };
