import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

const tones = {
  default: 'bg-bz-surface-low text-bz-ink',
  teal: 'bg-bz-teal-deep text-white',
  ink: 'bg-bz-ink text-white',
  danger: 'bg-bz-crimson-deep text-white',
  outline: 'border border-bz-hairline bg-transparent text-bz-ink-2',
  success: 'bg-bz-teal text-white',
};

function Badge({ className, tone = 'default', children, ...props }) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-0.5 text-[11px] font-semibold leading-[14px] tracking-[0.12em] uppercase rounded-[2px]',
        tones[tone] || tones.default,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

Badge.propTypes = {
  className: PropTypes.string,
  tone: PropTypes.oneOf(['default', 'teal', 'ink', 'danger', 'outline', 'success']),
  children: PropTypes.node,
};

export { Badge };
