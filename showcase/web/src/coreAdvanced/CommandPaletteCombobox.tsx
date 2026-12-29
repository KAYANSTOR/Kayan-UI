import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Command, Search, Sparkles, X } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import {
  filterGroupedCommands,
  moveHighlightIndex,
  removeLastSelectedTag,
  toggleMultiSelectTag,
  type CommandPaletteItem,
} from './coreAdvancedModel';

const COMMAND_ITEMS: CommandPaletteItem[] = [
  {
    id: 'cmd-buttons',
    labelAr: 'الأزرار الأساسية والتفاعلية',
    descriptionAr: 'الانتقال لمجموعة أزرار كيان وحالات التحميل',
    groupId: 'navigation',
    groupLabelAr: 'التنقّل والوصول',
    shortcut: 'G B',
    keywords: ['button', 'buttons', 'ازرار', 'تفاعل', 'shadcn'],
    selectableTag: true,
  },
  {
    id: 'cmd-tokens',
    labelAr: 'توكنز الألوان والخطوط',
    descriptionAr: 'عرض متغيرات الهوية للوضع الفاتح والداكن',
    groupId: 'navigation',
    groupLabelAr: 'التنقّل والوصول',
    shortcut: 'G T',
    keywords: ['tokens', 'theme', 'الوان', 'خطوط'],
    selectableTag: true,
  },
  {
    id: 'cmd-rtl',
    labelAr: 'تفعيل محاذاة RTL الصارمة',
    descriptionAr: 'التحقق من الهوامش واتجاه الأيقونات بالعربية',
    groupId: 'actions',
    groupLabelAr: 'إجراءات سريعة',
    shortcut: '⌘ R',
    keywords: ['rtl', 'arabic', 'عربي', 'محاذاة'],
    selectableTag: true,
  },
  {
    id: 'cmd-export',
    labelAr: 'نسخ حزمة React + TSX',
    descriptionAr: 'توليد مقطع جاهز للاستخدام مع حفظ الترخيص',
    groupId: 'actions',
    groupLabelAr: 'إجراءات سريعة',
    shortcut: '⌘ C',
    keywords: ['export', 'copy', 'tsx', 'نسخ', 'تصدير'],
    selectableTag: true,
  },
  {
    id: 'cmd-contrast',
    labelAr: 'فحص تباين WCAG التلقائي',
    descriptionAr: 'مراجعة وضوح النصوص فوق الأسطح الزجاجية',
    groupId: 'settings',
    groupLabelAr: 'تفضيلات البيئة',
    shortcut: '⇧ A',
    keywords: ['wcag', 'contrast', 'accessibility', 'وصولية', 'تباين'],
    selectableTag: true,
  },
  {
    id: 'cmd-motion',
    labelAr: 'احترام تقليل الحركة',
    descriptionAr: 'ضبط الانتقالات الفورية عند تفعيل Reduced Motion',
    groupId: 'settings',
    groupLabelAr: 'تفضيلات البيئة',
    shortcut: '⇧ M',
    keywords: ['motion', 'reduced', 'حركة'],
    selectableTag: true,
  },
];

interface CommandPaletteComboboxProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

export function CommandPaletteCombobox({
  mode = 'card',
  lab,
}: CommandPaletteComboboxProps) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const modalInputRef = useRef<HTMLInputElement>(null);
  const comboInputRef = useRef<HTMLInputElement>(null);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [comboOpen, setComboOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [comboQuery, setComboQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(['cmd-buttons', 'cmd-rtl']);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastExecutedAr, setLastExecutedAr] = useState<string | null>(null);
  const [portalMode, setPortalMode] = useState<'light' | 'dark'>('light');

  const placeholderText = String(lab?.placeholder ?? 'ابحث عن أمر أو أضف وسوم التحديد...');
  const maxTags = Math.max(2, Math.min(6, Number(lab?.maxTags ?? 5)));
  const enableShortcut = lab?.enableShortcut !== false;

  const groupedPalette = useMemo(
    () => filterGroupedCommands(COMMAND_ITEMS, paletteQuery),
    [paletteQuery],
  );
  const flatPaletteItems = useMemo(
    () => groupedPalette.flatMap((g) => g.items),
    [groupedPalette],
  );

  const groupedCombo = useMemo(
    () => filterGroupedCommands(COMMAND_ITEMS, comboQuery),
    [comboQuery],
  );

  const selectedItems = useMemo(
    () => COMMAND_ITEMS.filter((item) => selectedIds.includes(item.id)),
    [selectedIds],
  );

  const syncPortalTheme = () => {
    const modeContainer = rootRef.current?.closest('[data-kayan-mode]') as HTMLElement | null;
    const theme = modeContainer?.getAttribute('data-kayan-mode') === 'dark' ? 'dark' : 'light';
    setPortalMode(theme);
  };

  const openPalette = () => {
    syncPortalTheme();
    setActiveIndex(0);
    setPaletteOpen(true);
  };

  const closePalette = () => {
    setPaletteOpen(false);
    window.requestAnimationFrame(() => {
      triggerBtnRef.current?.focus();
    });
  };

  // Global Ctrl/Cmd+K works cleanly in lab mode (or when focus is inside card) so gallery cards don't collide
  useEffect(() => {
    if (!enableShortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (!isCmdK) return;
      const insideThisRoot =
        rootRef.current && event.target instanceof Node && rootRef.current.contains(event.target);
      if (mode === 'lab' || insideThisRoot) {
        event.preventDefault();
        if (paletteOpen) {
          closePalette();
        } else {
          openPalette();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableShortcut, mode, paletteOpen]);

  useEffect(() => {
    if (!paletteOpen) return;
    const raf = window.requestAnimationFrame(() => {
      modalInputRef.current?.focus();
    });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePalette();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [paletteOpen]);

  useEffect(() => {
    if (!comboOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && event.target instanceof Node && !rootRef.current.contains(event.target)) {
        setComboOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [comboOpen]);

  const executeCommand = (item: CommandPaletteItem) => {
    setSelectedIds((prev) => toggleMultiSelectTag(prev, item.id, maxTags));
    setLastExecutedAr(`تم اختيار «${item.labelAr}»`);
    setPaletteOpen(false);
    window.requestAnimationFrame(() => {
      triggerBtnRef.current?.focus();
    });
  };

  const handlePaletteInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => moveHighlightIndex(prev, 1, flatPaletteItems.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => moveHighlightIndex(prev, -1, flatPaletteItems.length));
    } else if (event.key === 'Enter' && flatPaletteItems[activeIndex]) {
      event.preventDefault();
      executeCommand(flatPaletteItems[activeIndex]);
    }
  };

  const handleComboInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && comboQuery === '' && selectedIds.length > 0) {
      setSelectedIds((prev) => removeLastSelectedTag(prev));
    } else if (event.key === 'Escape') {
      setComboOpen(false);
    } else if (event.key === 'ArrowDown') {
      setComboOpen(true);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`c2-widget c2-cmd${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      data-testid="core2-command-palette-root"
    >
      {/* Trigger bar: Command Palette trigger + status */}
      <div className="c2-cmd__bar">
        <button
          ref={triggerBtnRef}
          type="button"
          className="c2-cmd__trigger"
          onClick={openPalette}
          aria-haspopup="dialog"
          aria-expanded={paletteOpen}
          data-testid="cmd-palette-trigger"
        >
          <span className="c2-cmd__trigger-start">
            <Search size={15} aria-hidden="true" />
            <span>فتح لوحة الأوامر السريعة…</span>
          </span>
          {enableShortcut && (
            <kbd className="c2-kbd" dir="ltr">
              <Command size={11} aria-hidden="true" />
              <span>K</span>
            </kbd>
          )}
        </button>

        {lastExecutedAr && (
          <div className="c2-feedback-pill" role="status" aria-live="polite" data-testid="cmd-status">
            <Sparkles size={13} aria-hidden="true" />
            <span>{lastExecutedAr}</span>
          </div>
        )}
      </div>

      {/* Multi-Select Combobox surface */}
      <div className="c2-combo">
        <label htmlFor={`${uid}-combo-input`} className="c2-field-label">
          <span>اختيار متعدّد مع البحث السريع (Multi-Select Combobox)</span>
          <span className="c2-tabular-count">
            {selectedIds.length} / {maxTags}
          </span>
        </label>

        <div
          className={`c2-combo__control${comboOpen ? ' is-open' : ''}`}
          onClick={() => {
            setComboOpen(true);
            comboInputRef.current?.focus();
          }}
        >
          <div className="c2-combo__tags" data-testid="cmd-selected-tags">
            {selectedItems.map((item) => (
              <span key={item.id} className="c2-tag" data-tag-id={item.id}>
                <span>{item.labelAr}</span>
                <button
                  type="button"
                  className="c2-tag__remove"
                  aria-label={`إزالة ${item.labelAr}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIds((prev) => prev.filter((id) => id !== item.id));
                  }}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </span>
            ))}

            <input
              ref={comboInputRef}
              id={`${uid}-combo-input`}
              type="text"
              role="combobox"
              aria-expanded={comboOpen}
              aria-controls={`${uid}-combo-listbox`}
              aria-autocomplete="list"
              className="c2-combo__input"
              value={comboQuery}
              placeholder={selectedItems.length === 0 ? placeholderText : 'أضف خيارًا…'}
              onFocus={() => setComboOpen(true)}
              onChange={(e) => {
                setComboQuery(e.target.value);
                setComboOpen(true);
              }}
              onKeyDown={handleComboInputKeyDown}
              data-testid="cmd-combo-input"
            />
          </div>

          <button
            type="button"
            className="c2-combo__chevron"
            aria-label={comboOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            onClick={(e) => {
              e.stopPropagation();
              setComboOpen((prev) => !prev);
            }}
          >
            <ChevronDown size={16} className={comboOpen ? 'is-rotated' : ''} aria-hidden="true" />
          </button>
        </div>

        {(comboOpen || mode === 'lab') && (
          <div
            id={`${uid}-combo-listbox`}
            role="listbox"
            aria-multiselectable="true"
            className={`c2-combo__menu${comboOpen ? ' is-expanded' : ' is-preview'}`}
            data-testid="cmd-combo-listbox"
          >
            {groupedCombo.length === 0 ? (
              <div className="c2-empty-row">لا توجد أوامر مطابقة للبحث.</div>
            ) : (
              groupedCombo.map((group) => (
                <div key={group.groupId} className="c2-cmd-group">
                  <div className="c2-cmd-group__label">{group.groupLabelAr}</div>
                  {group.items.map((item) => {
                    const selected = selectedIds.includes(item.id);
                    const disabled = !selected && selectedIds.length >= maxTags;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        disabled={disabled}
                        className={`c2-cmd-option${selected ? ' is-selected' : ''}`}
                        onClick={() =>
                          setSelectedIds((prev) => toggleMultiSelectTag(prev, item.id, maxTags))
                        }
                        data-testid={`combo-opt-${item.id}`}
                      >
                        <span className="c2-cmd-option__check" aria-hidden="true">
                          {selected && <Check size={13} />}
                        </span>
                        <span className="c2-cmd-option__text">
                          <strong>{item.labelAr}</strong>
                          {mode === 'lab' && <small>{item.descriptionAr}</small>}
                        </span>
                        {item.shortcut && (
                          <kbd className="c2-kbd c2-kbd--subtle" dir="ltr">
                            {item.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {paletteOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="c2-palette-backdrop"
            dir="rtl"
            data-kayan-mode={portalMode}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closePalette();
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="لوحة الأوامر السريعة"
              className="c2-palette-dialog"
              data-testid="cmd-palette-dialog"
            >
              <div className="c2-palette-dialog__head">
                <Search size={17} aria-hidden="true" />
                <input
                  ref={modalInputRef}
                  type="text"
                  className="c2-palette-dialog__input"
                  placeholder={placeholderText}
                  value={paletteQuery}
                  onChange={(e) => {
                    setPaletteQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handlePaletteInputKeyDown}
                  data-testid="cmd-palette-search"
                />
                <button
                  type="button"
                  className="c2-palette-dialog__close"
                  onClick={closePalette}
                  aria-label="إغلاق لوحة الأوامر"
                >
                  <kbd className="c2-kbd" dir="ltr">
                    Esc
                  </kbd>
                </button>
              </div>

              <div className="c2-palette-dialog__body" role="listbox" aria-label="نتائج الأوامر">
                {groupedPalette.length === 0 ? (
                  <div className="c2-empty-row">لم يتم العثور على أي أمر مطابق.</div>
                ) : (
                  groupedPalette.map((group) => (
                    <div key={group.groupId} className="c2-cmd-group">
                      <div className="c2-cmd-group__label">{group.groupLabelAr}</div>
                      {group.items.map((item) => {
                        const flatIdx = flatPaletteItems.findIndex((i) => i.id === item.id);
                        const isActive = flatIdx === activeIndex;
                        const isSelected = selectedIds.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`c2-cmd-option${isActive ? ' is-highlighted' : ''}${isSelected ? ' is-selected' : ''}`}
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={() => executeCommand(item)}
                            data-testid={`palette-item-${item.id}`}
                          >
                            <span className="c2-cmd-option__check" aria-hidden="true">
                              {isSelected && <Check size={13} />}
                            </span>
                            <span className="c2-cmd-option__text">
                              <strong>{item.labelAr}</strong>
                              <small>{item.descriptionAr}</small>
                            </span>
                            {item.shortcut && (
                              <kbd className="c2-kbd c2-kbd--subtle" dir="ltr">
                                {item.shortcut}
                              </kbd>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
