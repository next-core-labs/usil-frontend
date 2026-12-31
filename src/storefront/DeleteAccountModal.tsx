import React, { useEffect, useState } from 'react';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import type { UserProfile } from '../types';
import { useLang } from './lang';

/**
 * Deletes the signed-in account for good (DELETE /api/auth/me). Lives inside the
 * app because both stores require it; the password is asked again so a borrowed
 * phone can't do it.
 */
export function DeleteAccountModal({
  open,
  onClose,
  user,
  onDeleted,
}: {
  open: boolean;
  onClose: () => void;
  user: UserProfile;
  onDeleted: () => void | Promise<void>;
}) {
  const { L } = useLang();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setPassword('');
    setError('');
  }, [open]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy || !password) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/auth/me', {
        method: 'DELETE',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        setError(data.error || L('تعذر حذف الحساب. حاول مرة أخرى.', "Couldn't delete the account. Try again."));
        return;
      }
      await onDeleted();
    } catch {
      setError(L('تعذر الاتصال. تحقق من الإنترنت ثم أعد المحاولة.', 'No connection. Check your internet and try again.'));
    } finally {
      setBusy(false);
    }
  };

  const vendor = user.role === 'vendor';

  return (
    <Modal open={open} onClose={onClose} title={L('حذف الحساب', 'Delete account')} size="sm" dismissOnBackdrop={false}>
      <form onSubmit={submit} className="space-y-4">
        <p className="text-sm text-ink-1 leading-relaxed">
          {L('يُحذف حسابك فوراً ولا يمكن استرجاعه.', 'Your account is deleted immediately and cannot be restored.')}
        </p>
        <ul className="list-disc ps-5 space-y-1.5 text-sm text-ink-2 leading-relaxed">
          <li>{L('يُحذف: بياناتك وصورتك ومحادثاتك ورسائلك للدعم.', 'Deleted: your details, photo, chats and support messages.')}</li>
          {vendor ? (
            <li>{L('تُحذف خدماتك وصورها وملف انضمامك من السوق.', 'Your services, their photos and your application are removed.')}</li>
          ) : null}
          <li>{L('الطلبات غير المدفوعة تُلغى.', 'Unpaid orders are cancelled.')}</li>
          <li>
            {L(
              'الطلبات المدفوعة القادمة تبقى قائمة، ويبقى رقمك عند المورّد حتى 30 يوماً بعد المناسبة. إذا ما تبيها، ألغها من «طلباتي» أولاً.',
              'Paid upcoming orders stay active, and the provider keeps your number until 30 days after the event. To drop one, cancel it in My orders first.',
            )}
          </li>
        </ul>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          {L('اكتب الرقم السري للتأكيد', 'Enter your password to confirm')}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            className="h-[46px] px-3.5 rounded-control border border-navy-300 bg-surface text-[15px] text-navy outline-none focus:border-action focus:ring-4 focus:ring-action/10 w-full"
          />
        </label>
        {error ? (
          <p role="alert" className="text-sm text-danger font-medium">
            {error}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2.5">
          <Button type="submit" variant="danger" loading={busy} disabled={!password}>
            {L('حذف الحساب نهائياً', 'Delete account permanently')}
          </Button>
          <Button onClick={onClose} disabled={busy}>
            {L('إلغاء', 'Cancel')}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
