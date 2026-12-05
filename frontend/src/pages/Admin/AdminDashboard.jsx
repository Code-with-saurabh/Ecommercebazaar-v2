// Phase 2 - metrics: revenue, order mix, low stock, recent orders
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { get, raw } from '../../api';
import { formatMoney } from '../../utils/money';
import { ListSkeleton } from '../../components/Skeleton/Skeleton';
import { Badge } from '../../components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Reveal from '../../components/Reveal/Reveal';
import './AdminDashboard.css';

const STATUS_TONE = {
  placed: 'outline',
  packed: 'default',
  shipped: 'teal',
  delivered: 'success',
  cancelled: 'danger',
};

const STATUS_LABEL = {
  placed: 'Placed',
  packed: 'Packed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

/**
 * /admin?view=dashboard — KPI cards, order mix, low stock, recent orders.
 * GET /admin/stats + GET /admin/orders?limit=5.
 */
function AdminDashboard({ bump }) {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, ordersEnvelope] = await Promise.all([
        get('/admin/stats'),
        raw.get('/admin/orders', { params: { limit: 5 } }),
      ]);
      setStats(statsData);
      setRecent(Array.isArray(ordersEnvelope.data) ? ordersEnvelope.data : []);
    } catch (err) {
      setError(err.message || 'Could not load dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- spinner flag; data lands after await
    load();
  }, [load, bump]);

  if (loading) return <ListSkeleton rows={6} />;

  if (error) {
    return (
      <div className="admin-error" role="alert">
        <p>{error}</p>
        <button type="button" onClick={load}>
          Retry
        </button>
      </div>
    );
  }

  if (!stats) return null;

  const byStatus = stats.orders?.byStatus || {};
  const statusTotal = Object.values(byStatus).reduce((sum, n) => sum + n, 0) || 1;
  const lowStock = Array.isArray(stats.lowStock) ? stats.lowStock : [];
  const recentOrders = recent.length ? recent : Array.isArray(stats.recentOrders) ? stats.recentOrders : [];

  const kpis = [
    { label: 'Revenue', value: formatMoney(stats.revenue || 0), hint: 'excl. cancelled' },
    { label: 'Orders', value: stats.orders?.total ?? 0, hint: 'all time' },
    { label: 'Products', value: stats.products ?? 0, hint: 'catalog rows' },
    { label: 'Customers', value: stats.users?.total ?? 0, hint: `${stats.users?.newLast7d ?? 0} new (7d)` },
    { label: 'Reviews', value: stats.reviews ?? 0, hint: 'moderated' },
    { label: 'Low stock', value: lowStock.length, hint: 'at or below threshold' },
  ];

  return (
    <>
      <Reveal className="admin-stats" y={20}>
        {kpis.map(card => (
          <div className="stat-card" key={card.label}>
            <span className="stat-card__value">{card.value}</span>
            <span className="stat-card__label">{card.label}</span>
            <span className="admin-muted admin-stat__hint">{card.hint}</span>
          </div>
        ))}
      </Reveal>

      <div className="admin-dash-grid">
        <Reveal className="admin-dash-col">
          <Card>
            <CardHeader>
              <CardTitle>Order mix</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="admin-status-bars" aria-label="Orders by status">
                {Object.entries(STATUS_LABEL).map(([key, label]) => {
                  const count = byStatus[key] || 0;
                  const pct = Math.round((count / statusTotal) * 100);
                  return (
                    <li key={key}>
                      <div className="admin-status-bars__row">
                        <Badge tone={STATUS_TONE[key] || 'default'}>{label}</Badge>
                        <span className="admin-muted">
                          {count} · {pct}%
                        </span>
                      </div>
                      <div className="admin-status-bars__track" role="img" aria-label={`${label}: ${count} orders`}>
                        <div
                          className={`admin-status-bars__fill admin-status-bars__fill--${key}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="admin-card__head">
              <CardTitle>Low stock</CardTitle>
              <Link to="/admin?view=products" className="bz-link">
                Catalog
              </Link>
            </CardHeader>
            <CardContent>
              {lowStock.length === 0 ? (
                <p className="admin-muted">All active products are above their threshold.</p>
              ) : (
                <ul className="admin-dash-list">
                  {lowStock.map(product => (
                    <li key={product._id || product.sku}>
                      <span>
                        <strong>{product.name}</strong>
                        <span className="admin-table__email">{product.sku}</span>
                      </span>
                      <Badge tone={product.stock === 0 ? 'danger' : 'outline'}>{product.stock} left</Badge>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </Reveal>

        <Reveal className="admin-dash-col" delay={0.08}>
          <Card>
            <CardHeader className="admin-card__head">
              <CardTitle>Recent orders</CardTitle>
              <Link to="/admin?view=orders" className="bz-link">
                Queue
              </Link>
            </CardHeader>
            <CardContent>
              {recentOrders.length === 0 ? (
                <p className="admin-muted">No orders yet.</p>
              ) : (
                <ul className="admin-dash-list">
                  {recentOrders.map(order => (
                    <li key={order._id || order.orderNumber}>
                      <span>
                        <strong>{order.orderNumber || 'Order'}</strong>
                        <span className="admin-table__email">
                          {order.user?.username || 'Guest'} · {formatDate(order.createdAt)}
                        </span>
                      </span>
                      <span className="admin-dash-list__meta">
                        <Badge tone={STATUS_TONE[order.status] || 'default'}>
                          {STATUS_LABEL[order.status] || order.status}
                        </Badge>
                        <strong>{formatMoney(order.total)}</strong>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <div className="admin-dash-actions">
            <Link to="/admin?view=orders" className="bz-btn bz-btn--outline">
              Open order queue
            </Link>
            <Link to="/admin?view=products" className="bz-btn bz-btn--quiet">
              Manage products
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}

export default AdminDashboard;
