import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Sample doctors data
doctors = [
    {
        "id": "doc-001",
        "name": "Dr. Sarah Johnson",
        "specialization": "General Physician",
        "qualification": "MBBS, MD",
        "experience": 12,
        "image_url": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
        "available_days": ["Monday", "Wednesday", "Friday"],
        "consultation_fee": 500.0
    },
    {
        "id": "doc-002",
        "name": "Dr. Michael Chen",
        "specialization": "Cardiologist",
        "qualification": "MBBS, MD, DM (Cardiology)",
        "experience": 15,
        "image_url": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
        "available_days": ["Tuesday", "Thursday", "Saturday"],
        "consultation_fee": 800.0
    },
    {
        "id": "doc-003",
        "name": "Dr. Priya Sharma",
        "specialization": "Dermatologist",
        "qualification": "MBBS, MD (Dermatology)",
        "experience": 10,
        "image_url": "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
        "available_days": ["Monday", "Tuesday", "Thursday"],
        "consultation_fee": 600.0
    },
    {
        "id": "doc-004",
        "name": "Dr. James Wilson",
        "specialization": "Orthopedic",
        "qualification": "MBBS, MS (Orthopedics)",
        "experience": 18,
        "image_url": "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
        "available_days": ["Wednesday", "Friday", "Saturday"],
        "consultation_fee": 700.0
    },
    {
        "id": "doc-005",
        "name": "Dr. Anita Desai",
        "specialization": "Pediatrician",
        "qualification": "MBBS, MD (Pediatrics)",
        "experience": 14,
        "image_url": "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=400&fit=crop",
        "available_days": ["Monday", "Wednesday", "Friday", "Saturday"],
        "consultation_fee": 550.0
    },
    {
        "id": "doc-006",
        "name": "Dr. Robert Kumar",
        "specialization": "Neurologist",
        "qualification": "MBBS, MD, DM (Neurology)",
        "experience": 20,
        "image_url": "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop",
        "available_days": ["Tuesday", "Thursday"],
        "consultation_fee": 900.0
    }
]

# Sample tests data
tests = [
    {
        "id": "test-001",
        "name": "Complete Blood Count (CBC)",
        "description": "Measures different components of blood including RBC, WBC, platelets, hemoglobin",
        "price": 300.0,
        "preparation_required": "No fasting required",
        "sample_type": "Blood",
        "duration": "4-6 hours"
    },
    {
        "id": "test-002",
        "name": "Lipid Profile",
        "description": "Measures cholesterol levels including HDL, LDL, triglycerides",
        "price": 450.0,
        "preparation_required": "12 hours fasting required",
        "sample_type": "Blood",
        "duration": "6-8 hours"
    },
    {
        "id": "test-003",
        "name": "Blood Sugar (Fasting)",
        "description": "Measures blood glucose levels after fasting",
        "price": 150.0,
        "preparation_required": "8-10 hours fasting required",
        "sample_type": "Blood",
        "duration": "2-4 hours"
    },
    {
        "id": "test-004",
        "name": "Thyroid Function Test (TFT)",
        "description": "Measures T3, T4, and TSH levels to assess thyroid function",
        "price": 550.0,
        "preparation_required": "No special preparation needed",
        "sample_type": "Blood",
        "duration": "24 hours"
    },
    {
        "id": "test-005",
        "name": "Liver Function Test (LFT)",
        "description": "Evaluates liver health through various enzyme and protein measurements",
        "price": 500.0,
        "preparation_required": "6-8 hours fasting recommended",
        "sample_type": "Blood",
        "duration": "6-8 hours"
    },
    {
        "id": "test-006",
        "name": "Kidney Function Test (KFT)",
        "description": "Assesses kidney health through creatinine, urea, and other markers",
        "price": 480.0,
        "preparation_required": "No fasting required",
        "sample_type": "Blood",
        "duration": "6-8 hours"
    },
    {
        "id": "test-007",
        "name": "Urine Routine Examination",
        "description": "Complete urine analysis to detect various conditions",
        "price": 200.0,
        "preparation_required": "First morning sample preferred",
        "sample_type": "Urine",
        "duration": "2-4 hours"
    },
    {
        "id": "test-008",
        "name": "Vitamin D Test",
        "description": "Measures vitamin D levels in blood",
        "price": 800.0,
        "preparation_required": "No special preparation needed",
        "sample_type": "Blood",
        "duration": "24-48 hours"
    },
    {
        "id": "test-009",
        "name": "Vitamin B12 Test",
        "description": "Measures vitamin B12 levels to detect deficiency",
        "price": 600.0,
        "preparation_required": "No fasting required",
        "sample_type": "Blood",
        "duration": "24 hours"
    },
    {
        "id": "test-010",
        "name": "HbA1c (Glycated Hemoglobin)",
        "description": "Measures average blood sugar levels over past 2-3 months",
        "price": 400.0,
        "preparation_required": "No fasting required",
        "sample_type": "Blood",
        "duration": "4-6 hours"
    }
]

async def seed_database():
    try:
        # Clear existing data
        await db.doctors.delete_many({})
        await db.tests.delete_many({})
        print("Cleared existing data")
        
        # Insert doctors
        if doctors:
            await db.doctors.insert_many(doctors)
            print(f"Inserted {len(doctors)} doctors")
        
        # Insert tests
        if tests:
            await db.tests.insert_many(tests)
            print(f"Inserted {len(tests)} tests")
        
        print("Database seeded successfully!")
    except Exception as e:
        print(f"Error seeding database: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())