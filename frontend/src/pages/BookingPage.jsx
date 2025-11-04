import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const [appointmentType, setAppointmentType] = useState(searchParams.get('type') || 'doctor');
  const [doctors, setDoctors] = useState([]);
  const [tests, setTests] = useState([]);
  const [selectedId, setSelectedId] = useState(searchParams.get('id') || '');
  const [date, setDate] = useState();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [appointmentId, setAppointmentId] = useState('');
  
  const [formData, setFormData] = useState({
    patientName: '',
    patientContact: '',
    patientEmail: '',
    appointmentTime: '',
  });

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
      toast.error('Failed to load booking options');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedId) {
      toast.error(`Please select a ${appointmentType}`);
      return;
    }
    
    if (!date) {
      toast.error('Please select a date');
      return;
    }

    setLoading(true);

    try {
      const appointmentData = {
        type: appointmentType,
        patient_name: formData.patientName,
        patient_contact: formData.patientContact,
        patient_email: formData.patientEmail,
        appointment_date: format(date, 'yyyy-MM-dd'),
        appointment_time: formData.appointmentTime,
        ...(appointmentType === 'doctor' ? { doctor_id: selectedId } : { test_id: selectedId })
      };

      const response = await axios.post(`${API}/appointments`, appointmentData);
      setAppointmentId(response.data.id);
      setSuccess(true);
      toast.success('Appointment booked successfully!');
      
      // Reset form
      setFormData({
        patientName: '',
        patientContact: '',
        patientEmail: '',
        appointmentTime: '',
      });
      setDate(undefined);
      setSelectedId('');
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error(error.response?.data?.detail || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSuccess(false);
    setAppointmentId('');
  };

  if (success) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center bg-gray-50">
        <Card className="max-w-md w-full p-8 text-center" data-testid="success-message">
          <div className="bg-green-100 rounded-full p-6 w-fit mx-auto mb-6">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-2">Your appointment has been successfully booked.</p>
          <p className="text-sm text-gray-500 mb-6">
            Appointment ID: <span className="font-mono font-semibold" data-testid="appointment-id">{appointmentId}</span>
          </p>
          <p className="text-sm text-gray-600 mb-6">
            We'll send you a confirmation email shortly with all the details.
          </p>
          <Button onClick={resetForm} className="btn-primary text-white" data-testid="book-another-btn">
            Book Another Appointment
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" data-testid="booking-page-title">
            Book an Appointment
          </h1>
          <p className="text-lg text-gray-600">Fill in the details below to schedule your visit</p>
        </div>

        <Card className="p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Appointment Type */}
            <div className="space-y-2">
              <Label htmlFor="appointmentType" className="text-base font-semibold">Appointment Type</Label>
              <Select value={appointmentType} onValueChange={setAppointmentType}>
                <SelectTrigger className="h-12" data-testid="appointment-type-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="doctor" data-testid="type-doctor">Doctor Consultation</SelectItem>
                  <SelectItem value="test" data-testid="type-test">Pathological Test</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Select Doctor/Test */}
            <div className="space-y-2">
              <Label htmlFor="service" className="text-base font-semibold">
                Select {appointmentType === 'doctor' ? 'Doctor' : 'Test'}
              </Label>
              <Select value={selectedId} onValueChange={setSelectedId}>
                <SelectTrigger className="h-12" data-testid="service-select">
                  <SelectValue placeholder={`Choose a ${appointmentType}`} />
                </SelectTrigger>
                <SelectContent>
                  {appointmentType === 'doctor'
                    ? doctors.map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.id} data-testid={`select-doctor-${doctor.id}`}>
                          {doctor.name} - {doctor.specialization}
                        </SelectItem>
                      ))
                    : tests.map((test) => (
                        <SelectItem key={test.id} value={test.id} data-testid={`select-test-${test.id}`}>
                          {test.name} (₹{test.price})
                        </SelectItem>
                      ))}
                </SelectContent>
              </Select>
            </div>

            {/* Patient Details */}
            <div className="space-y-2">
              <Label htmlFor="patientName" className="text-base font-semibold">Full Name</Label>
              <Input
                id="patientName"
                name="patientName"
                value={formData.patientName}
                onChange={handleInputChange}
                required
                className="h-12"
                placeholder="Enter your full name"
                data-testid="patient-name-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="patientContact" className="text-base font-semibold">Contact Number</Label>
              <Input
                id="patientContact"
                name="patientContact"
                value={formData.patientContact}
                onChange={handleInputChange}
                required
                className="h-12"
                placeholder="Enter your contact number"
                data-testid="patient-contact-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="patientEmail" className="text-base font-semibold">Email Address</Label>
              <Input
                id="patientEmail"
                name="patientEmail"
                type="email"
                value={formData.patientEmail}
                onChange={handleInputChange}
                required
                className="h-12"
                placeholder="Enter your email"
                data-testid="patient-email-input"
              />
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">Appointment Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full h-12 justify-start text-left font-normal',
                      !date && 'text-muted-foreground'
                    )}
                    data-testid="date-picker-trigger"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    data-testid="date-calendar"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Time Selection */}
            <div className="space-y-2">
              <Label htmlFor="appointmentTime" className="text-base font-semibold">Preferred Time</Label>
              <Select value={formData.appointmentTime} onValueChange={(value) => setFormData({...formData, appointmentTime: value})}>
                <SelectTrigger className="h-12" data-testid="time-select">
                  <SelectValue placeholder="Select a time slot" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="09:00" data-testid="time-0900">09:00 AM</SelectItem>
                  <SelectItem value="10:00" data-testid="time-1000">10:00 AM</SelectItem>
                  <SelectItem value="11:00" data-testid="time-1100">11:00 AM</SelectItem>
                  <SelectItem value="12:00" data-testid="time-1200">12:00 PM</SelectItem>
                  <SelectItem value="14:00" data-testid="time-1400">02:00 PM</SelectItem>
                  <SelectItem value="15:00" data-testid="time-1500">03:00 PM</SelectItem>
                  <SelectItem value="16:00" data-testid="time-1600">04:00 PM</SelectItem>
                  <SelectItem value="17:00" data-testid="time-1700">05:00 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 text-lg btn-primary text-white"
              data-testid="submit-booking-btn"
            >
              {loading ? 'Booking...' : 'Book Appointment'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default BookingPage;