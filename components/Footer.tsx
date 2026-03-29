import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY_DETAILS } from '../constants';
import { Page } from '../types';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="mb-6">
              <Logo className="h-10" variant="light" />
            </div>
            <p className="text-sm leading-relaxed text-slate-400 mb-6">
              Moteur Technologies. Founded in 2018. Driving distribution and export growth with quality and equality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wide mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => onNavigate('about')} className="hover:text-accent-500 transition-colors">Company Overview</button></li>
              <li><button onClick={() => onNavigate('products')} className="hover:text-accent-500 transition-colors">Product Portfolio</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-accent-500 transition-colors">Partnership</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wide mb-6">Connect With Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="break-words">{COMPANY_DETAILS.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent-500 mr-3 flex-shrink-0" />
                <span>{COMPANY_DETAILS.phone}</span>
              </li>
              <li className="flex items-center break-all">
                <Mail className="w-5 h-5 text-accent-500 mr-3 flex-shrink-0" />
                <span className="text-xs sm:text-sm">{COMPANY_DETAILS.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex justify-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Moteur Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;