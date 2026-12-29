from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from api.sources import MOCK_ANSWER, MOCK_SOURCES
import json
import time



app = FastAPI(title="Meridian Health HR Policy API (mock)")




class AskRequest(BaseModel):
    question: str = Field(min_length=1, max_length=1000)


def sse(event, payload):
    formatted_payload = json.dumps(payload)
    return f'event: {event}\ndata: {formatted_payload}\n\n'


def stream_answer():
    yield sse("sources", {"sources": MOCK_SOURCES})
    for word in MOCK_ANSWER.split(" "):
        yield  sse("text", {"delta": word + " "})
        time.sleep(0.05)
    yield sse("done", {})



@app.get("/api/health")
def health():
    return {"status": "ok", "mode": "mock"}


@app.post("/api/ask")
def ask():
    return StreamingResponse(
        stream_answer()
    )
