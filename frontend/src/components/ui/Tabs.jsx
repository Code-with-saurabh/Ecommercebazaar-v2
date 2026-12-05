import { createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types';
import { cn } from '../../lib/cn';

const TabsContext = createContext(null);

/**
 * Lightweight tabs (shadcn-style compound API, no radix dep).
 *   <Tabs defaultValue="a">
 *     <TabsList><TabsTrigger value="a">A</TabsTrigger>…</TabsList>
 *     <TabsContent value="a">…</TabsContent>
 *   </Tabs>
 */
function Tabs({ defaultValue, value: controlled, onChange, className, children, ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const active = controlled !== undefined ? controlled : internal;

  const select = next => {
    if (controlled === undefined) setInternal(next);
    if (onChange) onChange(next);
  };

  return (
    <TabsContext.Provider value={{ active, select }}>
      <div className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs.* must be used inside <Tabs>');
  return ctx;
}

function TabsList({ className, children, ...props }) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex items-center gap-1 border border-bz-hairline bg-bz-surface-low p-1 rounded-[4px]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function TabsTrigger({ value, className, children, ...props }) {
  const { active, select } = useTabs();
  const isActive = active === value;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      data-state={isActive ? 'active' : 'inactive'}
      onClick={() => select(value)}
      className={cn(
        'px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] rounded-[2px] border border-transparent cursor-pointer transition-colors',
        isActive
          ? 'bg-bz-surface text-bz-ink border-bz-hairline shadow-sm'
          : 'bg-transparent text-bz-ink-2 hover:text-bz-ink',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function TabsContent({ value, className, children, ...props }) {
  const { active } = useTabs();
  if (active !== value) return null;
  return (
    <div role="tabpanel" className={cn('mt-3', className)} {...props}>
      {children}
    </div>
  );
}

Tabs.propTypes = {
  defaultValue: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node,
};
TabsList.propTypes = { className: PropTypes.string, children: PropTypes.node };
TabsTrigger.propTypes = { value: PropTypes.string.isRequired, className: PropTypes.string, children: PropTypes.node };
TabsContent.propTypes = { value: PropTypes.string.isRequired, className: PropTypes.string, children: PropTypes.node };

export { Tabs, TabsList, TabsTrigger, TabsContent };
