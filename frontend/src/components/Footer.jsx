import { Link } from 'react-router-dom';
import { Stethoscope, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl p-2">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">PolyCare Plus</span>
            </div>
            <p className="text-sm leading-relaxed">
              Your trusted healthcare partner providing comprehensive medical services with care and expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-base">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-sm hover:text-cyan-400 transition-colors" data-testid="footer-home">
                Home
              </Link>
              <Link to="/about" className="block text-sm hover:text-cyan-400 transition-colors" data-testid="footer-about">
                About Us
              </Link>
              <Link to="/services" className="block text-sm hover:text-cyan-400 transition-colors" data-testid="footer-services">
                Services
              </Link>
              <Link to="/booking" className="block text-sm hover:text-cyan-400 transition-colors" data-testid="footer-booking">
                Book Appointment
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-base">Our Services</h3>
            <div className="space-y-2 text-sm">
              <p>Doctor Consultations</p>
              <p>Pathological Tests</p>
              <p>Health Check-ups</p>
              <p>Emergency Care</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-base">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>123 Healthcare Street, Medical District, City 12345</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 1234567890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>contact@polycareplus.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} PolyCare Plus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;