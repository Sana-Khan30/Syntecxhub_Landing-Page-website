import React from 'react';
import { Shield, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#424242] dark:bg-gray-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Shield className="text-[#42A5F5]" size={32} />
              <span className="font-montserrat font-bold text-2xl">Bank.</span>
            </div>
            <p className="text-gray-400 dark:text-gray-300 text-sm leading-relaxed">
              Building the future of digital finance with security and transparency at its core. Member FDIC.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 dark:bg-gray-700 flex items-center justify-center hover:bg-[#42A5F5] transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-lg">Platform</h4>
            <ul className="space-y-4 text-gray-400 dark:text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Online Banking</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Business Accounts</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security Features</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-lg">Resources</h4>
            <ul className="space-y-4 text-gray-400 dark:text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Support Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-lg">Newsletter</h4>
            <p className="text-gray-400 dark:text-gray-300 text-sm mb-6">Latest fintech news to your inbox.</p>
            <div className="flex gap-2">
               <input type="text" placeholder="Email" className="bg-white/5 dark:bg-gray-700 border-none rounded-lg px-4 py-2 w-full outline-none focus:ring-1 focus:ring-blue-400"/>
               <button className="bg-blue-500 px-4 py-2 rounded-lg">→</button>
            </div>
          </div>
        </div>
        <div className="text-center pt-12 border-t border-white/5 dark:border-gray-700 text-gray-500 dark:text-gray-400 text-xs">
          © 2026 Bank Inc. All rights reserved. Member FDIC. Equal Housing Lender.
        </div>
      </div>
    </footer>
  );
};

export default Footer;