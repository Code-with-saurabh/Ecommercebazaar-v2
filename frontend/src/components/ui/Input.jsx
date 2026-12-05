import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

/** shadcn-style text input matched to Bazaar form tokens. */
function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'flex h-11 w-full rounded-[2px] border border-bz-hairline bg-bz-surface px-4 text-[15px] text-bz-ink',
        'placeholder:text-bz-ink-3 outline-none transition-colors',
        'focus:border-bz-ink disabled:opacity-55 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    />
  );
}

Input.propTypes = {
  className: PropTypes.string,
  type: PropTypes.string,
};

export { Input };
