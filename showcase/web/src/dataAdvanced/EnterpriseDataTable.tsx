import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Pin,
  Search,
} from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  formatCurrencySAR,
  queryEnterpriseRows,
  type EnterpriseRow,
  type InvoiceStatus,
  type SortableColumn,
  type SortSpec,
} from './dataAdvancedModel';

const ENTERPRISE_ROWS: EnterpriseRow[] = [
  { id: 'KY-401', account: 'مؤسسة النخيل التجارية', city: 'الرياض', category: 'عملاء', amount: 48500, status: 'paid', dueDate: '2026-12-04', growthPct: 14.2 },
  { id: 'KY-402', account: 'شركة المدار اللوجستية', city: 'جدة', category: 'موردون', amount: 23900, status: 'pending', dueDate: '2026-12-18', growthPct: 4.5 },
  { id: 'KY-403', account: 'متجر ريفان للعطور', city: 'الدمام', category: 'عملاء', amount: 61200, status: 'paid', dueDate: '2026-12-02', growthPct: 21.8 },
  { id: 'KY-404', account: 'دار أفق للتصميم', city: 'صنعاء', category: 'شركاء', amount: 15400, status: 'overdue', dueDate: '2026-11-26', growthPct: -6.4 },
  { id: 'KY-405', account: 'مجموعة الواحة التقنية', city: 'عدن', category: 'عملاء', amount: 38750, status: 'paid', dueDate: '2026-12-09', growthPct: 11.1 },
  { id: 'KY-406', account: 'مؤسسة الصفوة للتوريد', city: 'مكة', category: 'موردون', amount: 29400, status: 'pending', dueDate: '2026-12-22', growthPct: 2.3 },
  { id: 'KY-407', account: 'شركة سحاب الرقمية', city: 'الرياض', category: 'شركاء', amount: 52800, status: 'paid', dueDate: '2026-12-06', growthPct: 18.6 },
  { id: 'KY-408', account: 'متجر النور للإلكترونيات', city: 'جدة', category: 'عملاء', amount: 19300, status: 'overdue', dueDate: '2026-11-29', growthPct: -2.9 },
  { id: 'KY-409', account: 'شركة قمم للاتصالات', city: 'المدينة', category: 'موردون', amount: 33100, status: 'pending', dueDate: '2026-12-24', growthPct: 7.4 },
  { id: 'KY-410', account: 'أطياف الخليج للتجارة', city: 'الخبر', category: 'عملاء', amount: 44600, status: 'paid', dueDate: '2026-12-11', growthPct: 9.8 },
];

const STATUS_LABEL_AR: Record<InvoiceStatus, string> = {
  paid: 'مدفوع',
  pending: 'قيد التحصيل',
  overdue: 'متأخر',
};

type OptionalColId = 'city' | 'category' | 'dueDate' | 'growthPct';

export interface EnterpriseDataTableProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function EnterpriseDataTable({ mode = 'card', lab }: EnterpriseDataTableProps) {
  const isLab = mode === 'lab';
  const density = String(lab?.density ?? 'comfortable');
  const enablePinning = lab?.enablePinning !== false;
  const defaultPageSize = isLab ? Number(lab?.pageSize ?? 5) : 3;

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<EnterpriseRow['category'] | 'all'>('all');
  const [sorts, setSorts] = useState<SortSpec[]>([{ column: 'amount', direction: 'desc' }]);
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set(['KY-401']));
  const [showColMenu, setShowColMenu] = useState(false);
  const [visibleCols, setVisibleCols] = useState<Record<OptionalColId, boolean>>({
    city: true,
    category: true,
    dueDate: true,
    growthPct: true,
  });

  const result = useMemo(
    () =>
      queryEnterpriseRows({
        rows: ENTERPRISE_ROWS,
        search,
        statusFilter,
        categoryFilter,
        sorts,
        page,
        pageSize: defaultPageSize,
      }),
    [search, statusFilter, categoryFilter, sorts, page, defaultPageSize],
  );

  const toggleSort = (column: SortableColumn, multi: boolean) => {
    setPage(1);
    setSorts((prev) => {
      const existing = prev.find((s) => s.column === column);
      const nextDir: 'asc' | 'desc' = existing?.direction === 'asc' ? 'desc' : 'asc';
      if (multi) {
        const rest = prev.filter((s) => s.column !== column);
        return [{ column, direction: nextDir }, ...rest].slice(0, 2);
      }
      return [{ column, direction: nextDir }];
    });
  };

  const allPageSelected =
    result.pageRows.length > 0 && result.pageRows.every((r) => selectedIds.has(r.id));

  const toggleAllOnPage = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        result.pageRows.forEach((r) => next.delete(r.id));
      } else {
        result.pageRows.forEach((r) => next.add(r.id));
      }
      return next;
    });
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const sortOrderOf = (col: SortableColumn) => {
    const idx = sorts.findIndex((s) => s.column === col);
    if (idx === -1) return null;
    return { dir: sorts[idx].direction, rank: idx + 1 };
  };

  return (
    <div
      className={`d4-shell d4-table-shell${isLab ? ' is-lab' : ' is-card'} is-density-${density}`}
      dir="rtl"
      data-testid="d4-table-root"
    >
      <div className="d4-table-toolbar">
        <div className="d4-search-box">
          <Search size={14} aria-hidden="true" />
          <input
            type="search"
            placeholder="بحث بالحساب أو المدينة..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            aria-label="البحث في جدول الحسابات"
            data-testid="d4-table-search"
          />
        </div>

        <div className="d4-seg-group" role="group" aria-label="تصفية حسب الحالة">
          {([
            ['all', 'الكل'],
            ['paid', 'مدفوع'],
            ['pending', 'تحصيل'],
            ['overdue', 'متأخر'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`d4-seg-btn${statusFilter === id ? ' is-active' : ''}`}
              aria-pressed={statusFilter === id}
              onClick={() => {
                setStatusFilter(id);
                setPage(1);
              }}
              data-testid={`d4-table-status-${id}`}
            >
              {label}
            </button>
          ))}
        </div>

        {isLab && (
          <div className="d4-toolbar-end">
            <select
              className="d4-mini-select"
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value as EnterpriseRow['category'] | 'all');
                setPage(1);
              }}
              aria-label="تصفية حسب التصنيف"
            >
              <option value="all">كل التصنيفات</option>
              <option value="عملاء">العملاء</option>
              <option value="موردون">الموردون</option>
              <option value="شركاء">الشركاء</option>
            </select>

            <div className="d4-col-menu-wrap">
              <button
                type="button"
                className="d4-icon-pill-btn"
                onClick={() => setShowColMenu((v) => !v)}
                aria-expanded={showColMenu}
                aria-label="إظهار وإخفاء الأعمدة"
              >
                <Columns3 size={14} aria-hidden="true" />
                <span>الأعمدة</span>
              </button>
              {showColMenu && (
                <div className="d4-col-popover" role="group" aria-label="اختيار الأعمدة المرئية">
                  {(
                    [
                      ['city', 'المدينة'],
                      ['category', 'التصنيف'],
                      ['dueDate', 'الاستحقاق'],
                      ['growthPct', 'التغيّر %'],
                    ] as const
                  ).map(([colId, label]) => (
                    <label key={colId} className="d4-col-option">
                      <input
                        type="checkbox"
                        checked={visibleCols[colId]}
                        onChange={() =>
                          setVisibleCols((prev) => ({ ...prev, [colId]: !prev[colId] }))
                        }
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {selectedIds.size > 0 && (
        <div className="d4-bulk-bar" role="status" data-testid="d4-table-bulk">
          <span className="d4-tabular">
            تم تحديد <strong>{selectedIds.size}</strong> حساب
          </span>
          <button
            type="button"
            className="d4-text-action"
            onClick={() => setSelectedIds(new Set())}
          >
            إلغاء التحديد
          </button>
        </div>
      )}

      <div className="d4-table-scroll">
        <table className="d4-table">
          <thead>
            <tr>
              <th className={`d4-th-check${enablePinning ? ' is-pinned-start' : ''}`}>
                <input
                  type="checkbox"
                  checked={allPageSelected}
                  onChange={toggleAllOnPage}
                  aria-label="تحديد كل الصفوف في الصفحة"
                />
              </th>
              <th className={enablePinning ? 'is-pinned-account' : undefined}>
                <button
                  type="button"
                  className="d4-sort-btn"
                  onClick={(e) => toggleSort('account', e.shiftKey)}
                >
                  {enablePinning && <Pin size={12} aria-hidden="true" className="d4-pin-ico" />}
                  <span>الحساب</span>
                  <ArrowUpDown size={12} aria-hidden="true" />
                  {sortOrderOf('account') && (
                    <span className="d4-sort-tag d4-tabular">
                      {sortOrderOf('account')?.dir === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </button>
              </th>
              {isLab && visibleCols.city && (
                <th>
                  <button
                    type="button"
                    className="d4-sort-btn"
                    onClick={(e) => toggleSort('city', e.shiftKey)}
                  >
                    <span>المدينة</span>
                    <ArrowUpDown size={12} aria-hidden="true" />
                  </button>
                </th>
              )}
              {isLab && visibleCols.category && <th>التصنيف</th>}
              <th>
                <button
                  type="button"
                  className="d4-sort-btn"
                  onClick={(e) => toggleSort('amount', e.shiftKey)}
                  data-testid="d4-sort-amount"
                >
                  <span>المبلغ</span>
                  <ArrowUpDown size={12} aria-hidden="true" />
                  {sortOrderOf('amount') && (
                    <span className="d4-sort-tag d4-tabular">
                      {sortOrderOf('amount')?.dir === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </button>
              </th>
              <th>الحالة</th>
              {isLab && visibleCols.dueDate && (
                <th>
                  <button
                    type="button"
                    className="d4-sort-btn"
                    onClick={(e) => toggleSort('dueDate', e.shiftKey)}
                  >
                    <span>الاستحقاق</span>
                  </button>
                </th>
              )}
              {isLab && visibleCols.growthPct && (
                <th>
                  <button
                    type="button"
                    className="d4-sort-btn"
                    onClick={(e) => toggleSort('growthPct', e.shiftKey)}
                  >
                    <span>النمو</span>
                  </button>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {result.pageRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="d4-table-empty">
                  لا توجد حسابات مطابقة للبحث أو التصفية.
                </td>
              </tr>
            ) : (
              result.pageRows.map((row) => {
                const isSelected = selectedIds.has(row.id);
                return (
                  <tr key={row.id} className={isSelected ? 'is-selected' : undefined}>
                    <td className={`d4-th-check${enablePinning ? ' is-pinned-start' : ''}`}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRow(row.id)}
                        aria-label={`تحديد ${row.account}`}
                      />
                    </td>
                    <td className={enablePinning ? 'is-pinned-account' : undefined}>
                      <div className="d4-cell-account">
                        <strong>{row.account}</strong>
                        <span className="d4-muted d4-tabular">{row.id}</span>
                      </div>
                    </td>
                    {isLab && visibleCols.city && <td>{row.city}</td>}
                    {isLab && visibleCols.category && <td className="d4-muted">{row.category}</td>}
                    <td className="d4-tabular d4-cell-num">{formatCurrencySAR(row.amount)}</td>
                    <td>
                      <span className={`d4-status-text is-${row.status}`}>
                        {STATUS_LABEL_AR[row.status]}
                      </span>
                    </td>
                    {isLab && visibleCols.dueDate && (
                      <td className="d4-tabular d4-muted">{row.dueDate}</td>
                    )}
                    {isLab && visibleCols.growthPct && (
                      <td
                        className={`d4-tabular ${row.growthPct >= 0 ? 'd4-pos' : 'd4-neg'}`}
                        dir="ltr"
                      >
                        {row.growthPct >= 0 ? '+' : ''}
                        {row.growthPct}%
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="d4-table-footer">
        <span className="d4-muted d4-tabular">
          إجمالي النتائج: {result.filteredTotal} ({formatCurrencySAR(result.filteredSum)})
        </span>
        <div className="d4-pager">
          <button
            type="button"
            className="d4-pager-btn"
            disabled={result.currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="الصفحة السابقة"
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
          <span className="d4-tabular" data-testid="d4-table-page">
            {result.currentPage} / {result.totalPages}
          </span>
          <button
            type="button"
            className="d4-pager-btn"
            disabled={result.currentPage >= result.totalPages}
            onClick={() => setPage((p) => Math.min(result.totalPages, p + 1))}
            aria-label="الصفحة التالية"
            data-testid="d4-table-next"
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
