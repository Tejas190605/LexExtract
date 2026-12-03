import os
import uuid
import hashlib
from typing import Tuple
from app.core.config import settings


def compute_sha256(content: bytes) -> str:
    """Calculates SHA-256 hex digest for document integrity and deduplication."""
    return hashlib.sha256(content).hexdigest()


def _resolve_within_upload_dir(stored_filename: str) -> str:
    """Resolves stored_filename inside UPLOAD_DIR using os.path.commonpath to block path traversal."""
    upload_dir_abs = os.path.abspath(settings.UPLOAD_DIR)
    candidate_abs = os.path.abspath(os.path.join(upload_dir_abs, stored_filename))
    if os.path.commonpath([upload_dir_abs, candidate_abs]) != upload_dir_abs:
        raise ValueError("Invalid storage path: Path traversal detected.")
    return candidate_abs


def save_uploaded_file(filename: str, content: bytes) -> Tuple[str, str, str]:
    """
    Saves file bytes to backend/storage/uploads/ using a secure randomized UUID filename.
    Guarantees path traversal prevention.
    Returns: (stored_filename, absolute_file_path, sha256_hash)
    """
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

    # Extract extension safely
    _, ext = os.path.splitext(filename)
    safe_ext = ext.lower() if ext.lower() in [".pdf", ".docx"] else ".bin"

    # Generate unique stored filename
    unique_id = uuid.uuid4().hex
    stored_filename = f"{unique_id}{safe_ext}"

    dest_path = _resolve_within_upload_dir(stored_filename)

    # Write file content
    with open(dest_path, "wb") as f:
        f.write(content)

    # Compute hash
    file_hash = compute_sha256(content)

    return stored_filename, dest_path, file_hash


def get_stored_file_path(stored_filename: str) -> str:
    """Returns absolute path to a stored file, verifying boundary safety."""
    return _resolve_within_upload_dir(stored_filename)
