const items = [
  {
    title: 'Free Express Shipping',
    desc: 'On all orders over $200. Delivered in 2–4 business days.',
    icon: 'M3 9h18M3 9l2-5h14l2 5M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9',
  },
  {
    title: '30-Day Returns',
    desc: 'Not in love? Return it within 30 days, no questions asked.',
    icon: 'M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8m0 0V3m0 5h5',
  },
  {
    title: 'Authenticity Guaranteed',
    desc: 'Every ROYALE piece is verified and ships with a digital certificate.',
    icon: 'M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z',
  },
];

export default function DeliveryInfo() {
  return (
    <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
      {items.map((item) => (
        <div key={item.title} className="flex gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent/15">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b388ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.icon} />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-white">{item.title}</p>
            <p className="text-xs text-white/55">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
