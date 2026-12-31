import React, { useEffect, useState } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { useLang } from '../storefront/lang';

/** Keys mirror REPORT_REASONS in usil-backend/server/support/content-reports.ts. */
const REASONS = [
  ['offensive', 'محتوى مسيء أو غير لائق', 'Offensive or inappropriate content'],
  ['harassment', 'مضايقة أو تهديد', 'Harassment or threats'],
  ['scam', 'احتيال أو معلومات مضللة', 'Scam or misleading information'],
  ['illegal', 'خدمة ممنوعة أو مخالفة', 'Prohibited or illegal service'],
  ['other', 'سبب آخر', 'Something else'],
] as const;

/** «إبلاغ» on a listing or a conversation. `url` and `body` say which. */
export function ReportModal({
  open,
  onClose,
  subject,
  url,
  body,
}: {
  open: boolean;
  onClose: () => void;
  subject: string;
  url: string;
  body?: Record<string, string>;
}) {
  const { L } = useLang();
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'busy' | 'sent'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setReason('');
    setDetails('');
    setStatus('idle');
    setError('');
  }, [open]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!reason || status === 'busy') return;
    setStatus('busy');
    setError('');
    try {
      const res = await fetch(url, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, reason, details }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) throw new Error(data.error || '');
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setError((err as Error).message || L('تعذر إرسال البلاغ. حاول مرة أخرى.', "Couldn't send the report. Try again."));
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={L('إبلاغ', 'Report')} description={subject} size="sm">
      {status === 'sent' ? (
        <div className="space-y-4">
          <p role="status" className="text-sm text-ink-1 leading-relaxed">
            {L('وصل بلاغك لفريق يوصل، ونراجعه خلال 24 ساعة.', 'The Usil team has your report and reviews it within 24 hours.')}
          </p>
          <Button onClick={onClose}>{L('إغلاق', 'Close')}</Button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <fieldset className="space-y-1">
            <legend className="text-[13px] font-semibold mb-1">{L('ما سبب البلاغ؟', 'What is wrong?')}</legend>
            {REASONS.map(([key, ar, en]) => (
              <label key={key} className="flex items-center gap-2.5 min-h-11 text-sm text-ink-1 cursor-pointer">
                <input type="radio" name="report-reason" value={key} checked={reason === key} onChange={() => setReason(key)} className="w-4 h-4 accent-action" />
                {L(ar, en)}
              </label>
            ))}
          </fieldset>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            {L('تفاصيل (اختياري)', 'Details (optional)')}
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              maxLength={600}
              className="px-3.5 py-2.5 rounded-control border border-navy-300 bg-surface text-sm font-normal text-navy outline-none focus:border-action focus:ring-4 focus:ring-action/10 w-full"
            />
          </label>
          {error ? (
            <p role="alert" className="text-sm text-danger font-medium">
              {error}
            </p>
          ) : null}
          <div className="flex gap-2.5">
            <Button type="submit" variant="primary" loading={status === 'busy'} disabled={!reason}>
              {L('إرسال البلاغ', 'Send report')}
            </Button>
            <Button onClick={onClose}>{L('إلغاء', 'Cancel')}</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
