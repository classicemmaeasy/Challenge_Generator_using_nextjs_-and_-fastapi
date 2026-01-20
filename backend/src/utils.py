# auth helper function
from fastapi import HTTPException
from clerk_backend_api import Clerk, AuthenticateRequestOptions
import os
from dotenv import load_dotenv

load_dotenv()

clerk= Clerk(bearer_auth=os.getenv("CLERK_SECRET_KEY"))

def authenticate_and_get_user_details(request):
    try:
        request_state = clerk.authenticate_request(request,
            AuthenticateRequestOptions(
                authorized_parties=["http://localhost:5173","http://localhost:5177", "http://localhost:5179"],
                jwt_key= os.getenv("JWT_KEY"), #serverless, faster
                clock_skew_in_ms=60000
            )
        )
        print(request_state)
        if not request_state.is_signed_in:

            print(f"Auth failed: {request_state.reason}") 

            raise HTTPException(status_code=401, detail="Invalid Token")
        
        user_id = request_state.payload.get("sub") # store user's ID

        return {"user_id":user_id}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f" hello it seems {str(e)}") 