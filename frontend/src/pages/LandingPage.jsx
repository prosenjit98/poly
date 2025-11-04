import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Stethoscope, TestTube, Calendar, Clock, CheckCircle, Users } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Health,
                <br />
                <span className="text-cyan-600">Our Priority</span>
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                Experience comprehensive healthcare services with our expert doctors and advanced pathological testing facilities. Book your appointment today.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/booking" data-testid="book-appointment-btn">
                  <Button className="btn-primary text-white px-8 py-6 text-lg rounded-full">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/services" data-testid="view-services-btn">
                  <Button variant="outline" className="px-8 py-6 text-lg rounded-full border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-50">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=600&fit=crop"
                  alt="Medical professionals"
                  className="rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="bg-cyan-500 rounded-full p-3">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">1000+</p>
                      <p className="text-sm text-gray-600">Happy Patients</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 section-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose PolyCare Plus?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive healthcare services with a patient-first approach
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="feature-card p-8 border-0 shadow-lg" data-testid="feature-expert-doctors">
              <div className="bg-blue-100 rounded-2xl p-4 w-fit mb-6">
                <Stethoscope className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Doctors</h3>
              <p className="text-gray-600 leading-relaxed">
                Consult with experienced specialists across multiple medical disciplines
              </p>
            </Card>

            <Card className="feature-card p-8 border-0 shadow-lg" data-testid="feature-lab-tests">
              <div className="bg-teal-100 rounded-2xl p-4 w-fit mb-6">
                <TestTube className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Advanced Lab Tests</h3>
              <p className="text-gray-600 leading-relaxed">
                State-of-the-art pathological testing with accurate and quick results
              </p>
            </Card>

            <Card className="feature-card p-8 border-0 shadow-lg" data-testid="feature-easy-booking">
              <div className="bg-purple-100 rounded-2xl p-4 w-fit mb-6">
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Booking</h3>
              <p className="text-gray-600 leading-relaxed">
                Book appointments online in seconds with flexible scheduling options
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600">Comprehensive healthcare under one roof</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-2 border-gray-100 hover:border-cyan-300 transition-all" data-testid="service-consultation">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 flex-shrink-0">
                  <Stethoscope className="h-10 w-10 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Doctor Consultations</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Expert medical consultations from qualified specialists in various fields
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      Multiple specializations
                    </li>
                    <li className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      Experienced professionals
                    </li>
                    <li className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      Flexible scheduling
                    </li>
                  </ul>
                  <Link to="/services#doctors" data-testid="view-doctors-link">
                    <Button variant="link" className="text-cyan-600 p-0 h-auto">
                      View Our Doctors →
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-2 border-gray-100 hover:border-teal-300 transition-all" data-testid="service-tests">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl p-4 flex-shrink-0">
                  <TestTube className="h-10 w-10 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Pathological Tests</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Comprehensive diagnostic tests with quick and accurate results
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      Advanced equipment
                    </li>
                    <li className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      Certified laboratories
                    </li>
                    <li className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      Fast turnaround time
                    </li>
                  </ul>
                  <Link to="/services#tests" data-testid="view-tests-link">
                    <Button variant="link" className="text-teal-600 p-0 h-auto">
                      View All Tests →
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-cyan-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Take Care of Your Health?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Book your appointment today and experience quality healthcare
          </p>
          <Link to="/booking" data-testid="cta-book-now-btn">
            <Button className="bg-white text-cyan-600 hover:bg-gray-100 px-10 py-6 text-lg rounded-full font-semibold">
              Book Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;