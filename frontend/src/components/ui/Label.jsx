import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

function Label({ className, children, ...props }) {
  return (
    <label
      className={cn('text-xs font-medium tracking-[0.02em] text-bz-ink-2', className)}
      {...props}
    >
      {children}
    </label>
  );
}

Label.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
};

export { Label };
