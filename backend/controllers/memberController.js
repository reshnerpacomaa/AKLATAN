const Member = require("../models/Member");

const WEIGHTS = [3, 1, 3, 1, 3, 1];

function makeLibraryId(serial) {
  const payload = "26" + serial;
  const sum = WEIGHTS.reduce((total, weight, index) => total + weight * Number(payload[index]), 0);
  const checkDigit = ((10 - (sum % 10)) % 10).toString();
  return `${payload.slice(0, 2)}-${payload.slice(2)}-${checkDigit}`;
}

exports.getMembers = async (req, res, next) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json({ members });
  } catch (error) { next(error); }
};

exports.registerMember = async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    if (!name) return res.status(400).json({ message: "Member name is required." });

    // Atomic counter document avoids issuing the same serial from simultaneous requests.
    const Counter = require("../models/Counter");
    const counter = await Counter.findOneAndUpdate(
      { _id: "memberSerial" },
      { $inc: { value: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    // Start at 1028 to continue the serial sequence in the original prototype.
    const serialNumber = Math.max(counter.value, 1028);
    if (serialNumber > 9999) return res.status(409).json({ message: "Member ID serial range is exhausted." });

    const serial = String(serialNumber).padStart(4, "0");
    const member = await Member.create({
      name,
      serial,
      libraryId: makeLibraryId(serial),
      createdBy: req.user.id
    });
    res.status(201).json({ member });
  } catch (error) { next(error); }
};

exports.verifyMember = async (req, res, next) => {
  try {
    const raw = String(req.params.id || "").replace(/\D/g, "");
    if (!/^\d{7}$/.test(raw)) return res.status(400).json({ validFormat: false, message: "Enter exactly 7 digits." });

    let sum = 0;
    for (let i = 0; i < 6; i++) sum += WEIGHTS[i] * Number(raw[i]);
    sum += Number(raw[6]);

    const checkDigitValid = sum % 10 === 0;
    const member = checkDigitValid ? await Member.findOne({ libraryId: `${raw.slice(0,2)}-${raw.slice(2,6)}-${raw[6]}` }) : null;

    res.json({
      checkDigitValid,
      registered: Boolean(member),
      member: member ? { id: member._id, name: member.name, libraryId: member.libraryId } : null,
      sum,
      remainder: sum % 10
    });
  } catch (error) { next(error); }
};
