import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from supabase import create_client, Client
# Corrected import: Import the Hindsight class directly
from hindsight_client import Hindsight 

load_dotenv()

app = FastAPI(title="Cortexa API")

# CORS Middleware to allow your Next.js frontend (port 3000) to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Supabase
url: str = os.getenv("NEXT_PUBLIC_SUPABASE_URL")
key: str = os.getenv("NEXT_PUBLIC_SUPABASE_ANON_KEY")
supabase: Client = create_client(url, key)

# Initialize Hindsight correctly using the capitalized class
hindsight_brain = Hindsight(
    base_url="https://api.hindsight.dev", 
    api_key=os.getenv("HINDSIGHT_API_KEY")
)

class ProjectLink(BaseModel):
    url: str
    user_id: str

@app.get("/")
def read_root():
    return {"status": "Cortexa Brain Online"}

@app.post("/analyze-project")
async def analyze_project(data: ProjectLink):
    try:
        # 1. Hindsight Recall: Checking for existing project context
        # Using hindsight_brain to match our initialization
        past_memory = hindsight_brain.recall(query=f"What do I know about {data.url}?")
        
        # 2. Simulated Skill Extraction (We'll refine this later)
        new_skills = ["FastAPI", "Supabase", "Hindsight SDK"]
        
        # 3. Hindsight Retain: Lock these skills into permanent memory
        for skill in new_skills:
            hindsight_brain.retain(
                content=f"User {data.user_id} acquired {skill} from {data.url}",
                metadata={"type": "skill_extraction", "project": data.url}
            )
            
        return {
            "status": "success",
            "detected_skills": new_skills,
            "memory_synced": True
        }
    except Exception as e:
        print(f"Backend Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))