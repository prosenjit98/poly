import { Card } from '@/components/ui/card';
import { Heart, Award, Users, Clock } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6" data-testid="about-page-title">
            About PolyCare Plus
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in healthcare, committed to providing exceptional medical services with compassion and expertise
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 border-2 border-blue-100 shadow-lg" data-testid="mission-card">
            <div className="bg-blue-100 rounded-2xl p-4 w-fit mb-6">
              <Heart className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed text-base">
              To provide accessible, affordable, and high-quality healthcare services to our community. We strive to make healthcare convenient through our integrated approach combining expert medical consultations with advanced diagnostic facilities.
            </p>
          </Card>

          <Card className="p-8 border-2 border-teal-100 shadow-lg" data-testid="vision-card">
            <div className="bg-teal-100 rounded-2xl p-4 w-fit mb-6">
              <Award className="h-8 w-8 text-teal-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed text-base">
              To be the leading polyclinic in the region, recognized for excellence in patient care, innovative medical practices, and commitment to improving community health outcomes through comprehensive and compassionate healthcare delivery.
            </p>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-3xl p-12 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-patients">
              <div className="bg-white rounded-2xl p-4 w-fit mx-auto mb-4 shadow-md">
                <Users className="h-8 w-8 text-cyan-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">1000+</p>
              <p className="text-gray-600">Happy Patients</p>
            </div>
            <div className="text-center" data-testid="stat-doctors">
              <div className="bg-white rounded-2xl p-4 w-fit mx-auto mb-4 shadow-md">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">15+</p>
              <p className="text-gray-600">Expert Doctors</p>
            </div>
            <div className="text-center" data-testid="stat-tests">
              <div className="bg-white rounded-2xl p-4 w-fit mx-auto mb-4 shadow-md">
                <Heart className="h-8 w-8 text-teal-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">50+</p>
              <p className="text-gray-600">Lab Tests</p>
            </div>
            <div className="text-center" data-testid="stat-experience">
              <div className="bg-white rounded-2xl p-4 w-fit mx-auto mb-4 shadow-md">
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">10+</p>
              <p className="text-gray-600">Years Service</p>
            </div>
          </div>
        </div>

        {/* About Content */}
        <div className="space-y-8">
          <Card className="p-8 shadow-lg" data-testid="facilities-card">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">State-of-the-Art Facilities</h2>
            <p className="text-gray-700 leading-relaxed mb-4 text-base">
              PolyCare Plus is equipped with modern medical equipment and diagnostic tools to ensure accurate diagnoses and effective treatments. Our facilities include:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-cyan-600 mr-3 mt-1">•</span>
                <span className="text-base">Multiple consultation chambers for various medical specializations</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-600 mr-3 mt-1">•</span>
                <span className="text-base">Advanced pathology laboratory with certified technicians</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-600 mr-3 mt-1">•</span>
                <span className="text-base">Digital X-ray and imaging facilities</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-600 mr-3 mt-1">•</span>
                <span className="text-base">24/7 emergency services and sample collection</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-600 mr-3 mt-1">•</span>
                <span className="text-base">Comfortable waiting areas and patient-friendly environment</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 shadow-lg" data-testid="team-card">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Expert Team</h2>
            <p className="text-gray-700 leading-relaxed text-base">
              Our team comprises highly qualified doctors, experienced nurses, certified lab technicians, and dedicated support staff. Each member is committed to providing personalized care and maintaining the highest standards of medical practice. We continuously invest in training and development to stay updated with the latest medical advancements.
            </p>
          </Card>

          <Card className="p-8 shadow-lg" data-testid="commitment-card">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment</h2>
            <p className="text-gray-700 leading-relaxed text-base">
              At PolyCare Plus, patient satisfaction is our top priority. We are committed to providing timely, accurate, and compassionate healthcare services. Our integrated booking system makes it easy for patients to schedule appointments with doctors or book pathological tests online, ensuring a seamless healthcare experience from start to finish.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;