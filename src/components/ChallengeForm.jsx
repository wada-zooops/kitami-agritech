import React, { useState } from 'react';

const initial = {
  category: '',
  title: '',
  description: '',
  painPoints: '',
  possibleSolution: '',
  difficulty: '初級',
  estimatedCost: '',
  roi: '',
  successCase: ''
};

const ChallengeForm = ({ onAdd, onCancel }) => {
  const [form, setForm] = useState(initial);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const challenge = {
      category: form.category || '未設定',
      title: form.title || '無題',
      description: form.description || '',
      painPoints: form.painPoints.split('\n').map(s => s.trim()).filter(Boolean),
      possibleSolution: form.possibleSolution || '',
      difficulty: form.difficulty || '初級',
      estimatedCost: form.estimatedCost || '',
      roi: form.roi || '',
      successCase: form.successCase || ''
    };
    onAdd(challenge);
    setForm(initial);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 bg-white p-4 rounded-lg border border-emerald-100">
      <div className="grid grid-cols-1 gap-3">
        <div className="flex gap-2">
          <input name="category" value={form.category} onChange={handleChange} placeholder="カテゴリー" className="flex-1 border rounded p-2" />
          <select name="difficulty" value={form.difficulty} onChange={handleChange} className="w-40 border rounded p-2">
            <option>初級</option>
            <option>初級〜中級</option>
            <option>中級</option>
            <option>中級〜上級</option>
            <option>上級</option>
          </select>
        </div>

        <input name="title" value={form.title} onChange={handleChange} placeholder="タイトル" className="w-full border rounded p-2" />

        <textarea name="description" value={form.description} onChange={handleChange} placeholder="概要" rows={2} className="w-full border rounded p-2" />

        <textarea name="painPoints" value={form.painPoints} onChange={handleChange} placeholder="農家の困りごと（改行で複数行）" rows={3} className="w-full border rounded p-2" />

        <input name="possibleSolution" value={form.possibleSolution} onChange={handleChange} placeholder="解決アプローチの例" className="w-full border rounded p-2" />

        <div className="flex gap-2">
          <input name="estimatedCost" value={form.estimatedCost} onChange={handleChange} placeholder="初期投資目安" className="flex-1 border rounded p-2" />
          <input name="roi" value={form.roi} onChange={handleChange} placeholder="期待効果（ROI）" className="flex-1 border rounded p-2" />
        </div>

        <textarea name="successCase" value={form.successCase} onChange={handleChange} placeholder="成功事例（任意）" rows={2} className="w-full border rounded p-2" />

        <div className="flex items-center justify-end gap-2">
          <button type="button" onClick={onCancel} className="px-3 py-1 rounded border">キャンセル</button>
          <button type="submit" className="px-3 py-1 bg-emerald-600 text-white rounded">追加</button>
        </div>
      </div>
    </form>
  );
};

export default ChallengeForm;
