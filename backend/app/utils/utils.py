import random, string

def generate_doctor_code(length: int = 8) -> str:
    prefix = "DR-"
    suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=length))
    return prefix + suffix