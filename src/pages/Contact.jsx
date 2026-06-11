import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="page-container" id="contact-page">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Info Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-white">Contact Us</h1>
              <p className="text-[#A0A0B8] text-sm mt-1">Have any questions about subscriptions, corporate deals, or support? Get in touch.</p>
            </div>

            <div className="space-y-4 text-xs text-[#A0A0B8]">
              <div className="flex items-center gap-3">
                <Mail className="text-[#FFD700]" size={16} />
                <span>support@luxoracode.ai</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-[#A78BFA]" size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-[#3B82F6]" size={16} />
                <span>San Francisco, California</span>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="card">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 gap-3 text-center animate-fade-in-up">
                <CheckCircle2 className="text-[#10B981]" size={36} />
                <h3 className="font-semibold text-white">Message Submitted!</h3>
                <p className="text-xs text-[#A0A0B8]">We will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input"
                    id="contact-name"
                  />
                </div>

                <div>
                  <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input"
                    id="contact-email"
                  />
                </div>

                <div>
                  <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Message Details</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="input"
                    id="contact-message"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={14} /> Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
