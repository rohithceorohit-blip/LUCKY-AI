import { useState } from 'react';
import { Check, Sparkles, HelpCircle } from 'lucide-react';
import { PRICING_PLANS } from '../data/mockData';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const faqs = [
    { q: 'Can I cancel my subscription anytime?', a: 'Yes. You can cancel your subscription from your settings dashboard. You will retain access until the end of the billing period.' },
    { q: 'Are there student discounts available?', a: 'Absolutely! We offer up to 40% discount for registered students. Contact our support team with school email credentials.' },
    { q: 'What is the limit of the Free Plan AI Teacher access?', a: 'Free plan users receive 10 queries per day on basic programming concepts. Upgrade to Premium for unlimited queries.' },
  ];

  return (
    <div className="page-container" id="pricing-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Toggle Switch */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-white mb-2">Simple, Transparent Pricing</h1>
          <p className="text-[#A0A0B8] text-sm mb-6">Choose a plan that fits your coding goals and career roadmap</p>

          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/5">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                billingCycle === 'monthly' ? 'bg-[#7C3AED] text-white shadow-md' : 'text-[#A0A0B8] hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                billingCycle === 'annual' ? 'bg-[#7C3AED] text-white shadow-md' : 'text-[#A0A0B8] hover:text-white'
              }`}
            >
              Annual Billing (Save 20%)
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.price : plan.annual;
            
            return (
              <div
                key={plan.name}
                className={`card flex flex-col justify-between p-6 ${
                  plan.popular ? 'border-[#7C3AED] shadow-2xl bg-white/[0.03]' : 'border-white/5 bg-white/[0.01]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-white">{plan.name}</span>
                    {plan.badge && <span className="tag-gold text-[9px]">{plan.badge}</span>}
                  </div>
                  
                  <p className="text-xs text-[#A0A0B8] mb-6">{plan.desc}</p>
                  
                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">${price}</span>
                    <span className="text-[#6B6B80] text-xs">/ month</span>
                  </div>

                  <ul className="space-y-3 text-xs text-[#A0A0B8]">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="text-purple-400 mt-0.5 flex-shrink-0" size={14} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full py-2.5 mt-8 font-semibold rounded-xl text-xs transition-all ${
                    plan.popular
                      ? 'btn-primary justify-center'
                      : 'bg-white/5 border border-white/5 text-white hover:bg-white/10 text-center'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* FAQ Area */}
        <div className="max-w-3xl mx-auto border-t border-white/5 pt-12">
          <h2 className="text-xl font-bold text-white text-center mb-8 flex items-center justify-center gap-2">
            <HelpCircle className="text-[#FFD700]" size={20} />
            Frequently Asked Questions
          </h2>
          <div className="space-y-6 text-xs leading-relaxed">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/[0.01] border border-white/5 space-y-2">
                <h3 className="font-semibold text-white">{faq.q}</h3>
                <p className="text-[#A0A0B8]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
