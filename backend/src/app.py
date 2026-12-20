"""Private sign-up endpoint for GatherNear's fictional demo events."""

import json
import os
import re
import time
import uuid

import boto3
from botocore.exceptions import BotoCoreError, ClientError


_dynamodb = boto3.resource("dynamodb")
_table = _dynamodb.Table(os.environ["SIGNUPS_TABLE"])
_allowed_event_ids = {
    value.strip()
    for value in os.environ.get("ALLOWED_EVENT_IDS", "").split(",")
    if value.strip()
}
_contact_pattern = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$|^[+\d][\d ()-]{6,22}$")


def _response(status_code: int, body: dict) -> dict:
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "OPTIONS,POST",
            "Cache-Control": "no-store",
        },
        "body": json.dumps(body),
    }


def handler(event, _context):
    """Accept a sign-up request; there is deliberately no read endpoint."""
    method = event.get("httpMethod", "")
    if method == "OPTIONS":
        return _response(204, {})
    if method != "POST":
        return _response(405, {"message": "Method not allowed."})

    raw_body = event.get("body") or "{}"
    if len(raw_body.encode("utf-8")) > 4096:
        return _response(413, {"message": "Request is too large."})

    try:
        body = json.loads(raw_body)
    except (TypeError, json.JSONDecodeError):
        return _response(400, {"message": "Request must contain valid JSON."})
    if not isinstance(body, dict):
        return _response(400, {"message": "Request body must be an object."})

    event_id = body.get("eventId")
    name = body.get("name")
    contact = body.get("contact")
    bring_note = body.get("bring", "")
    adult_confirmed = body.get("adultConfirmed") is True

    if event_id not in _allowed_event_ids:
        return _response(400, {"message": "Choose an available demo gathering."})
    if not isinstance(name, str) or not name.strip() or len(name.strip()) > 80:
        return _response(400, {"message": "Enter a name of 1 to 80 characters."})
    if not isinstance(contact, str) or not _contact_pattern.fullmatch(contact.strip()) or len(contact.strip()) > 120:
        return _response(400, {"message": "Enter a valid email address or phone number."})
    if not isinstance(bring_note, str) or len(bring_note) > 240:
        return _response(400, {"message": "The optional note must be 240 characters or fewer."})
    if not adult_confirmed:
        return _response(400, {"message": "You must confirm that you are 18 or older."})

    now = int(time.time())
    item = {
        "signupId": str(uuid.uuid4()),
        "eventId": event_id,
        "name": name.strip(),
        "contact": contact.strip(),
        "bring": bring_note.strip(),
        "adultConfirmed": True,
        "createdAt": now,
        # Demo submissions expire after 30 days; DynamoDB TTL deletion is asynchronous.
        "expiresAt": now + (30 * 24 * 60 * 60),
    }

    try:
        _table.put_item(
            Item=item,
            ConditionExpression="attribute_not_exists(signupId)",
        )
    except (BotoCoreError, ClientError):
        # Do not log or return contact details.
        return _response(500, {"message": "Could not save the request right now."})

    # Return only an opaque receipt ID; never return the private form fields.
    return _response(201, {"requestId": item["signupId"], "message": "Request received."})
