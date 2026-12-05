import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

function Separator({ className, orientation = 'horizontal', ...props }) {
  const base =
    orientation === 'vertical'
      ? 'w-px self-stretch bg-bz-hairline'
      : 'h-px w-full bg-bz-hairline';
  return <div role="separator" aria-orientation={orientation} className={cn(base, className)} {...props} />;
}

Separator.propTypes = {
  className: PropTypes.string,
  orientation: PropTypes.oneOf(['horizontal', 'vertical']),
};

export { Separator };
