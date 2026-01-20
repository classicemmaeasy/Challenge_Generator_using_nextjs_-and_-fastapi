from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from .routes import challenge


app = FastAPI()

# Add BOTH ports you are using to the list
origins = [
    "http://localhost:5173",
    "http://localhost:5179",
]

app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials = True, allow_methods = ["*"], allow_headers=["*"])
# this allow anyone to send a request to backend


app.include_router(challenge.router, prefix="/api") 



