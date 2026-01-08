import React, { useState } from 'react';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Itt kezelheted a form submission logikát
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="kapcsolat" className="w-full py-20 px-6 lg:px-12 bg-slate-800/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Készen áll az okos otthonra?
        </h2>
        <p className="text-xl text-gray-300 mb-12">
          Kérjen ingyenes konzultációt és helyszíni felmérést még ma!
        </p>
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border border-blue-500/30">
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Név" 
                className="bg-slate-700/50 text-white px-6 py-4 rounded-xl border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                required
              />
              <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email" 
                className="bg-slate-700/50 text-white px-6 py-4 rounded-xl border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                required
              />
            </div>
            <input 
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Telefon" 
              className="w-full bg-slate-700/50 text-white px-6 py-4 rounded-xl border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors mb-6"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Írja le röviden, mit szeretne megvalósítani..." 
              rows={4}
              className="w-full bg-slate-700/50 text-white px-6 py-4 rounded-xl border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors mb-6"
              required
            />
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-[1.02] hover:from-cyan-500 hover:via-blue-500 hover:to-cyan-600"
            >
              Küldés
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}