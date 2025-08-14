export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateSurvey(data) {
  const errors = {};
  if (!data.name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }
  if (!data.email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!validateEmail(data.email)) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }
  if (!data.movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }
  return errors;
}
