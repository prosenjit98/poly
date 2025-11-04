from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class Doctor(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    specialization: str
    qualification: str
    experience: int
    image_url: Optional[str] = None
    available_days: List[str]
    consultation_fee: float

class DoctorCreate(BaseModel):
    name: str
    specialization: str
    qualification: str
    experience: int
    image_url: Optional[str] = None
    available_days: List[str]
    consultation_fee: float

class Test(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: float
    preparation_required: Optional[str] = None
    sample_type: str
    duration: str

class TestCreate(BaseModel):
    name: str
    description: str
    price: float
    preparation_required: Optional[str] = None
    sample_type: str
    duration: str

class Appointment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: str  # 'doctor' or 'test'
    patient_name: str
    patient_contact: str
    patient_email: EmailStr
    appointment_date: str
    appointment_time: str
    doctor_id: Optional[str] = None
    test_id: Optional[str] = None
    status: str = "pending"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AppointmentCreate(BaseModel):
    type: str
    patient_name: str
    patient_contact: str
    patient_email: EmailStr
    appointment_date: str
    appointment_time: str
    doctor_id: Optional[str] = None
    test_id: Optional[str] = None

# Routes
@api_router.get("/")
async def root():
    return {"message": "PolyCare Plus API"}

# Doctor endpoints
@api_router.get("/doctors", response_model=List[Doctor])
async def get_doctors():
    doctors = await db.doctors.find({}, {"_id": 0}).to_list(1000)
    return doctors

@api_router.get("/doctors/{doctor_id}", response_model=Doctor)
async def get_doctor(doctor_id: str):
    doctor = await db.doctors.find_one({"id": doctor_id}, {"_id": 0})
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return doctor

@api_router.post("/doctors", response_model=Doctor)
async def create_doctor(input: DoctorCreate):
    doctor_dict = input.model_dump()
    doctor_obj = Doctor(**doctor_dict)
    doc = doctor_obj.model_dump()
    await db.doctors.insert_one(doc)
    return doctor_obj

# Test endpoints
@api_router.get("/tests", response_model=List[Test])
async def get_tests():
    tests = await db.tests.find({}, {"_id": 0}).to_list(1000)
    return tests

@api_router.get("/tests/{test_id}", response_model=Test)
async def get_test(test_id: str):
    test = await db.tests.find_one({"id": test_id}, {"_id": 0})
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    return test

@api_router.post("/tests", response_model=Test)
async def create_test(input: TestCreate):
    test_dict = input.model_dump()
    test_obj = Test(**test_dict)
    doc = test_obj.model_dump()
    await db.tests.insert_one(doc)
    return test_obj

# Appointment endpoints
@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(input: AppointmentCreate):
    appointment_dict = input.model_dump()
    appointment_obj = Appointment(**appointment_dict)
    
    # Validate appointment type
    if appointment_obj.type not in ["doctor", "test"]:
        raise HTTPException(status_code=400, detail="Invalid appointment type")
    
    # Check if doctor or test exists
    if appointment_obj.type == "doctor" and appointment_obj.doctor_id:
        doctor = await db.doctors.find_one({"id": appointment_obj.doctor_id})
        if not doctor:
            raise HTTPException(status_code=404, detail="Doctor not found")
    
    if appointment_obj.type == "test" and appointment_obj.test_id:
        test = await db.tests.find_one({"id": appointment_obj.test_id})
        if not test:
            raise HTTPException(status_code=404, detail="Test not found")
    
    doc = appointment_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.appointments.insert_one(doc)
    return appointment_obj

@api_router.get("/appointments/{appointment_id}", response_model=Appointment)
async def get_appointment(appointment_id: str):
    appointment = await db.appointments.find_one({"id": appointment_id}, {"_id": 0})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    if isinstance(appointment['created_at'], str):
        appointment['created_at'] = datetime.fromisoformat(appointment['created_at'])
    
    return appointment

@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments():
    appointments = await db.appointments.find({}, {"_id": 0}).to_list(1000)
    
    for appointment in appointments:
        if isinstance(appointment['created_at'], str):
            appointment['created_at'] = datetime.fromisoformat(appointment['created_at'])
    
    return appointments

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()