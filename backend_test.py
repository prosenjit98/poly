import requests
import sys
import json
from datetime import datetime

class PolyclinicAPITester:
    def __init__(self, base_url="https://polycareplus.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.api_url}/", timeout=10)
            success = response.status_code == 200 and "PolyCare Plus API" in response.text
            self.log_test("API Root", success, f"Status: {response.status_code}")
            return success
        except Exception as e:
            self.log_test("API Root", False, str(e))
            return False

    def test_get_doctors(self):
        """Test GET /api/doctors endpoint"""
        try:
            response = requests.get(f"{self.api_url}/doctors", timeout=10)
            success = response.status_code == 200
            if success:
                doctors = response.json()
                success = isinstance(doctors, list) and len(doctors) > 0
                if success:
                    # Verify doctor structure
                    doctor = doctors[0]
                    required_fields = ['id', 'name', 'specialization', 'experience', 'consultation_fee', 'available_days']
                    success = all(field in doctor for field in required_fields)
                    self.log_test("GET Doctors", success, f"Found {len(doctors)} doctors")
                    return doctors if success else []
                else:
                    self.log_test("GET Doctors", False, "No doctors found")
            else:
                self.log_test("GET Doctors", False, f"Status: {response.status_code}")
            return []
        except Exception as e:
            self.log_test("GET Doctors", False, str(e))
            return []

    def test_get_tests(self):
        """Test GET /api/tests endpoint"""
        try:
            response = requests.get(f"{self.api_url}/tests", timeout=10)
            success = response.status_code == 200
            if success:
                tests = response.json()
                success = isinstance(tests, list) and len(tests) > 0
                if success:
                    # Verify test structure
                    test = tests[0]
                    required_fields = ['id', 'name', 'description', 'price', 'sample_type', 'duration']
                    success = all(field in test for field in required_fields)
                    self.log_test("GET Tests", success, f"Found {len(tests)} tests")
                    return tests if success else []
                else:
                    self.log_test("GET Tests", False, "No tests found")
            else:
                self.log_test("GET Tests", False, f"Status: {response.status_code}")
            return []
        except Exception as e:
            self.log_test("GET Tests", False, str(e))
            return []

    def test_create_doctor_appointment(self, doctors):
        """Test creating a doctor appointment"""
        if not doctors:
            self.log_test("Create Doctor Appointment", False, "No doctors available")
            return None
            
        try:
            doctor = doctors[0]
            appointment_data = {
                "type": "doctor",
                "patient_name": "Test Patient",
                "patient_contact": "9876543210",
                "patient_email": "test@example.com",
                "appointment_date": "2025-01-20",
                "appointment_time": "10:00",
                "doctor_id": doctor['id']
            }
            
            response = requests.post(
                f"{self.api_url}/appointments",
                json=appointment_data,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            
            success = response.status_code == 200
            if success:
                appointment = response.json()
                success = 'id' in appointment and appointment['type'] == 'doctor'
                self.log_test("Create Doctor Appointment", success, f"Appointment ID: {appointment.get('id', 'N/A')}")
                return appointment if success else None
            else:
                self.log_test("Create Doctor Appointment", False, f"Status: {response.status_code}, Response: {response.text}")
            return None
        except Exception as e:
            self.log_test("Create Doctor Appointment", False, str(e))
            return None

    def test_create_test_appointment(self, tests):
        """Test creating a test appointment"""
        if not tests:
            self.log_test("Create Test Appointment", False, "No tests available")
            return None
            
        try:
            test = tests[0]
            appointment_data = {
                "type": "test",
                "patient_name": "Test Patient 2",
                "patient_contact": "9876543211",
                "patient_email": "test2@example.com",
                "appointment_date": "2025-01-21",
                "appointment_time": "11:00",
                "test_id": test['id']
            }
            
            response = requests.post(
                f"{self.api_url}/appointments",
                json=appointment_data,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            
            success = response.status_code == 200
            if success:
                appointment = response.json()
                success = 'id' in appointment and appointment['type'] == 'test'
                self.log_test("Create Test Appointment", success, f"Appointment ID: {appointment.get('id', 'N/A')}")
                return appointment if success else None
            else:
                self.log_test("Create Test Appointment", False, f"Status: {response.status_code}, Response: {response.text}")
            return None
        except Exception as e:
            self.log_test("Create Test Appointment", False, str(e))
            return None

    def test_get_appointment(self, appointment_id):
        """Test retrieving an appointment by ID"""
        if not appointment_id:
            self.log_test("GET Appointment", False, "No appointment ID provided")
            return False
            
        try:
            response = requests.get(f"{self.api_url}/appointments/{appointment_id}", timeout=10)
            success = response.status_code == 200
            if success:
                appointment = response.json()
                success = 'id' in appointment and appointment['id'] == appointment_id
                self.log_test("GET Appointment", success, f"Retrieved appointment: {appointment_id}")
            else:
                self.log_test("GET Appointment", False, f"Status: {response.status_code}")
            return success
        except Exception as e:
            self.log_test("GET Appointment", False, str(e))
            return False

    def test_get_all_appointments(self):
        """Test retrieving all appointments"""
        try:
            response = requests.get(f"{self.api_url}/appointments", timeout=10)
            success = response.status_code == 200
            if success:
                appointments = response.json()
                success = isinstance(appointments, list)
                self.log_test("GET All Appointments", success, f"Found {len(appointments)} appointments")
            else:
                self.log_test("GET All Appointments", False, f"Status: {response.status_code}")
            return success
        except Exception as e:
            self.log_test("GET All Appointments", False, str(e))
            return False

    def run_all_tests(self):
        """Run all API tests"""
        print("🏥 Starting PolyCare Plus API Tests...")
        print("=" * 50)
        
        # Test basic connectivity
        if not self.test_api_root():
            print("❌ API is not accessible. Stopping tests.")
            return False
        
        # Test data retrieval
        doctors = self.test_get_doctors()
        tests = self.test_get_tests()
        
        # Test appointment creation
        doctor_appointment = self.test_create_doctor_appointment(doctors)
        test_appointment = self.test_create_test_appointment(tests)
        
        # Test appointment retrieval
        if doctor_appointment:
            self.test_get_appointment(doctor_appointment['id'])
        if test_appointment:
            self.test_get_appointment(test_appointment['id'])
            
        # Test getting all appointments
        self.test_get_all_appointments()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run) * 100 if self.tests_run > 0 else 0
        print(f"📈 Success Rate: {success_rate:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed! API is working correctly.")
            return True
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return False

def main():
    tester = PolyclinicAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())