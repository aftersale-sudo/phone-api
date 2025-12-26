const express = require("express");
const app = express();

app.use(express.json());

// Function normalize phone
function normalizeMsisdn(raw) {
  if (raw === null || raw === undefined) return null;

  // buang semua selain nombor
  let s = String(raw).replace(/\D/g, "");
  if (!s) return null;

  // kalau ada 00 (international prefix) buang
  if (s.startsWith("00")) s = s.slice(2);

  // kalau dah start 60, terus guna
  if (s.startsWith("60")) return s;

  // kalau start 0 (contoh 010...), tukar 0 -> 60
  if (s.startsWith("0")) return "60" + s.slice(1);

  // kalau start 1 (contoh 1023...), anggap missing 0
  if (s.startsWith("1")) return "60" + s;

  return s;
}

// POST endpoint
app.post("/api/phone/normalize", (req, res) => {
  const phone = (req.body || {}).phone;

  const normalized = normalizeMsisdn(phone);

  // basic valid: 60 + 9 atau 10 digit (mobile biasa)
  const valid = !!(normalized && /^60\d{9,10}$/.test(normalized));

  res.json({
    input: phone,
    normalized,
    valid
  });
});

// untuk Render: guna PORT dari environment
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
