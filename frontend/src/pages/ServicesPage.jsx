import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Stethoscope, TestTube, Calendar, IndianRupee, Clock, Beaker } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ServicesPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [doctorsRes, testsRes] = await Promise.all([
        axios.get(`${API}/doctors`),
        axios.get(`${API}/tests`)
      ]);
      setDoctors(doctorsRes.data);
      setTests(testsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6" data-testid="services-page-title">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare services tailored to your needs
          </p>
        </div>

        {/* Doctors Section */}
        <section className="mb-20" id="doctors">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-blue-100 rounded-2xl p-3">
              <Stethoscope className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900" data-testid="doctors-section-title">Our Doctors</h2>
              <p className="text-gray-600">Consult with experienced medical professionals</p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12" data-testid="loading-doctors">
              <p className="text-gray-600">Loading doctors...</p>
            </div>
          ) : doctors.length === 0 ? (
            <Card className="p-8 text-center" data-testid="no-doctors">
              <p className="text-gray-600">No doctors available at the moment.</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <Card key={doctor.id} className="doctor-card p-6 border-0 shadow-lg" data-testid={`doctor-card-${doctor.id}`}>
                  <div className="flex flex-col h-full">
                    <div className="mb-4">
                      {doctor.image_url ? (
                        <img
                          src={doctor.image_url}
                          alt={doctor.name}
                          className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-blue-100"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center mx-auto mb-4">
                          <span className="text-3xl font-bold text-white">
                            {doctor.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 text-center" data-testid={`doctor-name-${doctor.id}`}>
                      {doctor.name}
                    </h3>
                    <Badge className="w-fit mx-auto mb-3 bg-blue-100 text-blue-700 hover:bg-blue-100" data-testid={`doctor-specialization-${doctor.id}`}>
                      {doctor.specialization}
                    </Badge>
                    <p className="text-sm text-gray-600 mb-3 text-center">{doctor.qualification}</p>
                    <div className="space-y-2 text-sm text-gray-700 mb-4 flex-grow">
                      <div className="flex items-center justify-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span>{doctor.experience} years experience</span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <IndianRupee className="h-4 w-4 text-gray-500" />
                        <span className="font-semibold">₹{doctor.consultation_fee}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mb-4">
                      <p className="font-medium mb-1">Available:</p>
                      <p className="text-xs">{doctor.available_days.join(', ')}</p>
                    </div>
                    <Link to={`/booking?type=doctor&id=${doctor.id}`} className="w-full">
                      <Button className="w-full btn-primary text-white" data-testid={`book-doctor-btn-${doctor.id}`}>
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Appointment
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Tests Section */}
        <section id="tests">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-teal-100 rounded-2xl p-3">
              <TestTube className="h-8 w-8 text-teal-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900" data-testid="tests-section-title">Pathological Tests</h2>
              <p className="text-gray-600">Comprehensive diagnostic tests with accurate results</p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12" data-testid="loading-tests">
              <p className="text-gray-600">Loading tests...</p>
            </div>
          ) : tests.length === 0 ? (
            <Card className="p-8 text-center" data-testid="no-tests">
              <p className="text-gray-600">No tests available at the moment.</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {tests.map((test) => (
                <Card key={test.id} className="p-6 border-0 shadow-lg hover:shadow-xl transition-all" data-testid={`test-card-${test.id}`}>
                  <div className="flex gap-4">
                    <div className="bg-gradient-to-br from-teal-400 to-cyan-400 rounded-xl p-3 h-fit flex-shrink-0">
                      <Beaker className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2" data-testid={`test-name-${test.id}`}>
                        {test.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">{test.description}</p>
                      <div className="space-y-2 text-sm text-gray-700 mb-4">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{test.sample_type}</Badge>
                          <Badge variant="outline" className="text-xs">{test.duration}</Badge>
                        </div>
                        {test.preparation_required && (
                          <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded">
                            ⚠️ {test.preparation_required}
                          </p>
                        )}
                        <div className="flex items-center gap-1 font-semibold text-teal-700">
                          <IndianRupee className="h-4 w-4" />
                          <span data-testid={`test-price-${test.id}`}>₹{test.price}</span>
                        </div>
                      </div>
                      <Link to={`/booking?type=test&id=${test.id}`}>
                        <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white" data-testid={`book-test-btn-${test.id}`}>
                          <Calendar className="mr-2 h-4 w-4" />
                          Book Test
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ServicesPage;