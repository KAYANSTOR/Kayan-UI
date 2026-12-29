import React, { useState } from 'react';
import { KayanButton } from '../../../../packages/web/src';
import { STUDIO_BRAND_PRESETS } from './studioSchema';
import type { SavedStudioPreset } from './studioStorage';

interface ComponentStudioPresetsProps {
  activePresetId: string;
  savedPresets: SavedStudioPreset[];
  onSelectBrandPreset: (presetId: string) => void;
  onSaveNamedPreset: (name: string) => void;
  onRestoreSavedPreset: (preset: SavedStudioPreset) => void;
  onRenameSavedPreset: (presetId: string, newName: string) => void;
  onDeleteSavedPreset: (presetId: string) => void;
}

export function ComponentStudioPresets({
  activePresetId,
  savedPresets,
  onSelectBrandPreset,
  onSaveNamedPreset,
  onRestoreSavedPreset,
  onRenameSavedPreset,
  onDeleteSavedPreset,
}: ComponentStudioPresetsProps) {
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onSaveNamedPreset(trimmed);
    setNewName('');
  };

  const handleRenameCommit = (presetId: string) => {
    const trimmed = editingName.trim();
    if (trimmed) {
      onRenameSavedPreset(presetId, trimmed);
    }
    setEditingId(null);
    setEditingName('');
  };

  return (
    <section className="studio-presets-card" aria-label="المظاهر الجاهزة والإعدادات المحفوظة">
      <div className="studio-presets-row">
        <div className="studio-presets-label-group">
          <label htmlFor="studio-brand-preset-select" className="studio-presets-title">
            مظهر جاهز من التوكنز المسجّلة:
          </label>
          <select
            id="studio-brand-preset-select"
            className="lab-select studio-brand-select"
            value={activePresetId}
            onChange={(e) => onSelectBrandPreset(e.target.value)}
            data-testid="studio-brand-preset-select"
          >
            {STUDIO_BRAND_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.nameAr}
              </option>
            ))}
          </select>
        </div>

        <form className="studio-save-form" onSubmit={handleSave}>
          <input
            type="text"
            className="studio-input"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="اسم الإعداد لحفظه محليًا..."
            aria-label="اسم الإعداد الجديد"
            maxLength={60}
            data-testid="studio-save-preset-input"
          />
          <KayanButton
            type="submit"
            variant="primary"
            size="sm"
            disabled={!newName.trim()}
            data-testid="studio-save-preset-btn"
          >
            حفظ باسم
          </KayanButton>
        </form>
      </div>

      <p className="studio-presets-note">
        الإعدادات المحفوظة تبقى محلية على هذا الجهاز فقط ولا تغيّر ملفات الكتالوج أو التوكنز المشتركة.
      </p>

      {savedPresets.length > 0 && (
        <ul className="studio-saved-list" aria-label="الإعدادات المحفوظة لهذا العنصر" data-testid="studio-saved-presets-list">
          {savedPresets.map((preset) => {
            const isEditing = editingId === preset.id;
            return (
              <li key={preset.id} className="studio-saved-item" data-testid={`studio-saved-preset-${preset.id}`}>
                {isEditing ? (
                  <div className="studio-saved-edit">
                    <input
                      type="text"
                      className="studio-input"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      aria-label="تعديل اسم الإعداد"
                      maxLength={60}
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRenameCommit(preset.id);
                        if (e.key === 'Escape') {
                          setEditingId(null);
                          setEditingName('');
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="studio-mini-btn"
                      onClick={() => handleRenameCommit(preset.id)}
                    >
                      حفظ
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="studio-saved-restore"
                    onClick={() => onRestoreSavedPreset(preset)}
                    title="استعادة هذا الإعداد"
                  >
                    {preset.name}
                  </button>
                )}

                <div className="studio-saved-actions">
                  {!isEditing && (
                    <button
                      type="button"
                      className="studio-mini-btn"
                      onClick={() => {
                        setEditingId(preset.id);
                        setEditingName(preset.name);
                      }}
                      aria-label={`إعادة تسمية ${preset.name}`}
                    >
                      تسمية
                    </button>
                  )}
                  <button
                    type="button"
                    className="studio-mini-btn studio-mini-btn--danger"
                    onClick={() => onDeleteSavedPreset(preset.id)}
                    aria-label={`حذف ${preset.name}`}
                  >
                    حذف
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
