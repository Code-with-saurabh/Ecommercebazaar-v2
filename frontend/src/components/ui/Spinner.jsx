import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

/** Simple spinner (shadcn-ish) — decorative, aria-hidden. */
function Spinner({ className, size = 18, ...props }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block animate-spin rounded-full border-2 border-bz-hairline border-t-bz-teal-deep',
        className
      )}
      style={{ width: size, height: size }}
      {...props}
    />
  );
}

Spinner.propTypes = {
  className: PropTypes.string,
  size: PropTypes.number,
};

export { Spinner };
