import React, { useEffect } from 'react';
import { applySeo } from '../../utils/seo';
import { USIL_WHATSAPP_DISPLAY } from '../../utils/ownerWhatsApp';

interface LegalPageProps {
  onBack: () => void;
}

/**
 * Describes what the code does. If you change what is collected, who receives
 * it, or what account deletion keeps, change this page and the App Privacy
 * answers in App Store Connect too.
 */
const SECTIONS: Array<{ title: string; body?: string; items?: string[] }> = [
  {
    title: 'البيانات التي نجمعها',
    items: [
      'الحساب: الاسم والبريد وكلمة المرور (نحفظها مشفّرة باتجاه واحد)، ورقم الجوال والصورة إذا أضفتهما.',
      'الطلب: الاسم ورقم الجوال والمدينة وتاريخ المناسبة والملاحظات، وما طلبته وحالة الدفع.',
      'المحادثات مع المورّدين، ورسائلك وبلاغاتك لفريق يوصل، وطلبات الخدمة في مدينتك.',
      'المورّد: رقم الهوية أو الإقامة، والسجل التجاري إن وُجد، والبنك والآيبان، وحسابات التواصل، وصور الخدمات.',
      'المندوب: رقم الهوية أو الإقامة، وبيانات السيارة واللوحة.',
      'الجهاز: معرّف الإشعارات إذا سمحت بها، وعدد مرات فتح صفحات الخدمات.',
    ],
  },
  {
    title: 'لماذا نستخدمها',
    body: 'لتشغيل حسابك وتنفيذ طلباتك والرد عليك ومنع الاحتيال. لا نبيع بياناتك، ولا نتتبّعك عبر تطبيقات أو مواقع شركات أخرى.',
  },
  {
    title: 'من يطّلع عليها',
    items: [
      'المورّد الذي طلبت منه: اسمك ورقمك وتفاصيل المناسبة، ومحادثتك معه.',
      'ميسر: لمعالجة الدفع. بيانات البطاقة تدخلها في صفحتهم ولا تصل إلى يوصل.',
      'مزوّدو التشغيل: Cloudflare للاستضافة، وGoogle Firebase للإشعارات، وResend للبريد، وواتساب عبر Kapso إذا راسلتنا عليه.',
      'مزوّد ذكاء اصطناعي (Google Gemini أو Anthropic أو OpenAI): نص أسئلتك للمساعد الذكي ومدينتك فقط، وبعد موافقتك. تقدر تسحب الموافقة من شاشة المساعد.',
    ],
  },
  {
    title: 'أين تُعالج',
    body: 'بعض هؤلاء المزوّدين يعالجون البيانات على خوادم خارج المملكة العربية السعودية.',
  },
  {
    title: 'أذونات الجهاز',
    items: [
      'الكاميرا والصور: فقط عندما تختار صورة لحسابك أو لخدمتك.',
      'الميكروفون والتعرّف على الكلام: فقط عندما تضغط زر الميكروفون في المساعد الذكي.',
      'الإشعارات: لتحديثات طلباتك. تقدر توقفها من إعدادات الجهاز.',
    ],
  },
  {
    title: 'حذف الحساب',
    body: 'من «حسابي» ثم «حذف الحساب». يتم فوراً ولا يمكن التراجع عنه.',
    items: [
      'يُحذف: حسابك وصورتك وجلساتك ومحادثاتك ورسائلك للدعم وطلب انضمامك، وخدمات المورّد وصورها.',
      'الطلبات المدفوعة القادمة تبقى قائمة، ويبقى اسمك ورقمك عند المورّد حتى 30 يوماً بعد المناسبة، ثم نزيلهما. والطلب الذي له مبلغ مسترجع يبقى حتى يكتمل الاسترجاع.',
      'يبقى سجل الطلبات والمدفوعات والعقود والفواتير وتحويلات المورّدين كسجل مالي.',
      'المورّد ينهي طلباته المدفوعة ويسحب رصيده قبل الحذف.',
    ],
  },
];

export const PrivacyPolicy: React.FC<LegalPageProps> = ({ onBack }) => {
  useEffect(() => {
    applySeo('privacy');
    return () => applySeo('home');
  }, []);

  return (
    <article className="container mx-auto px-4 lg:px-8 py-10 max-w-3xl text-right" dir="rtl">
      <button type="button" onClick={onBack} className="text-sm font-bold text-action mb-6">
        ← العودة للسوق
      </button>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy mb-2">سياسة الخصوصية</h1>
      <p className="text-xs text-ink-3 mb-8">يوصل / Usil · آخر تحديث: 31 ديسمبر 2026 · https://usil.app</p>
      <div className="space-y-6 text-sm text-ink-1 leading-relaxed">
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="text-base font-bold text-navy mb-2">{section.title}</h2>
            {section.body ? <p>{section.body}</p> : null}
            {section.items ? (
              <ul className="list-disc ps-5 space-y-1.5 mt-1.5">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section>
          <h2 className="text-base font-bold text-navy mb-2">تواصل معنا</h2>
          <p>
            لطلب نسخة من بياناتك أو تصحيحها أو أي سؤال عنها: من{' '}
            <a href="/support" className="text-action font-bold hover:underline">
              صفحة الدعم
            </a>{' '}
            أو واتساب <span dir="ltr">{USIL_WHATSAPP_DISPLAY}</span>.
          </p>
        </section>
      </div>
    </article>
  );
};
