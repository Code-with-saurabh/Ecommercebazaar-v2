import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

function Card({ className, children, ...props }) {
  return (
    <div
      className={cn('border border-bz-hairline bg-bz-surface rounded-[4px]', className)}
      {...props}
    >
      {children}
    </div>
  );
}

function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('flex flex-col gap-1.5 p-5 pb-0', className)} {...props}>
      {children}
    </div>
  );
}

function CardTitle({ className, children, ...props }) {
  return (
    <h3 className={cn('font-serif text-lg font-medium leading-tight text-bz-ink', className)} {...props}>
      {children}
    </h3>
  );
}

function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('p-5', className)} {...props}>
      {children}
    </div>
  );
}

Card.propTypes = { className: PropTypes.string, children: PropTypes.node };
CardHeader.propTypes = { className: PropTypes.string, children: PropTypes.node };
CardTitle.propTypes = { className: PropTypes.string, children: PropTypes.node };
CardContent.propTypes = { className: PropTypes.string, children: PropTypes.node };

export { Card, CardHeader, CardTitle, CardContent };
