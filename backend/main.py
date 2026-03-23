import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
from supabase import create_client, Client
from hindsight_client import HindsightClient 

load_dotenv()

app = FastAPI(title="Cortexa API")

# Initialize Supabase
url: str = os.getenv("NEXT_PUBLIC_SUPABASE_URL")
key: str = os.getenv("NEXT_PUBLIC_SUPABASE_ANON_KEY")
supabase: Client = create_client(url, key)

# Initialize Hindsight
hindsight = HindsightClient(api_key=os.getenv("HINDSIGHT_API_KEY"))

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
        past_memory = hindsight.recall(query=f"What do I know about {data.url}?")
        
        # 2. Simulated Skill Extraction (We'll add the LLM logic next)
        new_skills = ["FastAPI", "Supabase", "Hindsight SDK"]
        
        # 3. Hindsight Retain: Lock these skills into permanent memory
        for skill in new_skills:
            hindsight.retain(
                content=f"User {data.user_id} acquired {skill} from {data.url}",
                metadata={"type": "skill_extraction", "project": data.url}
            )
            
        return {
            "status": "success",
            "detected_skills": new_skills,
            "memory_synced": True
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))