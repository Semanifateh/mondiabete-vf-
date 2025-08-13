import random, string
from pathlib import Path

from app.database import SessionDep
from app.models import User, Role, UserDoctor

def generate_doctor_code(length: int = 8) -> str:
    prefix = "DR-"
    suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=length))
    return prefix + suffix

# Fonction utilitaire pour vérifier que les utilisateurs peuvent communiquer
def is_linked(session: SessionDep, a: User, b: User) -> bool:
    # Ils ne peuvent pas communiquer si ils ont le même rôle
    if a.role == b.role:
        return False
    # Selection des ids
    doctor_id = a.id if a.role == Role.doctor else b.id
    client_id = a.id if a.role == Role.client else b.id
    # Retourne vrai si les deux utilisateurs sont liés
    return session.get(UserDoctor, (client_id, doctor_id)) is not None

def make_dir(path: Path) -> None:
    path.mkdir(parents=True, exist_ok=True)