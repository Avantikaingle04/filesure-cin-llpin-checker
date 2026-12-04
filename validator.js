/* Validation and decoding. No DOM code here, so it is easy to test on its own. */

// Entry point for one line of input
function validate(raw) {
  const id = raw.toUpperCase().replace(/\s+/g, '');
  const r = { raw, id, errors: [], warns: [], valid: false };
  if (/[a-z]/.test(raw)) r.warns.push('Lower-case letters were read as upper case.');
  if (/\s/.test(raw)) r.warns.push('Spaces inside the number were ignored.');
  // Anything longer than 10 characters is treated as an attempted CIN
  return id.length > 10 ? validateCIN(r) : validateLLPIN(r);
}

// LLPIN: 3 letters, hyphen, 4 digits (AAA-1234)
function validateLLPIN(r) {
  const id = r.id;
  if (/^[A-Z]{3}-\d{4}$/.test(id)) {
    r.valid = true;
    r.kind = 'LLP';
    r.type = 'Limited liability partnership';
    r.infos = ['An LLPIN does not encode state, year or listing status.'];
    return r;
  }
  if (/^[A-Z]{3}\d{4}$/.test(id)) {
    r.errors.push('Missing hyphen. An LLPIN looks like AAA-1234.');
    return r;
  }
  const parts = id.split('-');
  if (parts.length === 2) {
    if (!/^[A-Z]{3}$/.test(parts[0])) r.errors.push(`LLPIN must start with exactly 3 letters; found “${parts[0]}”.`);
    if (!/^\d{4}$/.test(parts[1])) r.errors.push(`LLPIN must end with exactly 4 digits; found “${parts[1]}”.`);
  } else {
    r.errors.push('Not recognised as a CIN (21 characters) or an LLPIN (such as AAA-1234).');
  }
  return r;
}

// CIN: L/U + 5 digit industry + 2 letter state + 4 digit year + 3 letter type + 6 digit number
function validateCIN(r) {
  const id = r.id;
  if (!/^[A-Z0-9]+$/.test(id)) r.errors.push('A CIN contains only letters and digits; remove symbols or hyphens.');

  if (id.length !== 21) {
    r.errors.push(`A CIN has exactly 21 characters; this has ${id.length}. Check for a missing or extra character.`);
    if (!'LU'.includes(id[0])) r.errors.push(`First character must be L (listed) or U (unlisted); found “${id[0]}”.`);
    return r;
  }

  const seg = [id[0], id.slice(1, 6), id.slice(6, 8), id.slice(8, 12), id.slice(12, 15), id.slice(15)];
  const [listing, nic, st, yr, type, no] = seg;
  const err = m => r.errors.push(m);

  if (!'LU'.includes(listing)) err(`Character 1 must be L (listed) or U (unlisted); found “${listing}”.`);
  if (!/^\d{5}$/.test(nic)) err(`Characters 2–6 (industry code) must be 5 digits; found “${nic}”.`);
  if (!STATES[st]) err(`Characters 7–8 “${st}” is not a recognised state or UT code.`);

  const y = +yr;
  if (!/^\d{4}$/.test(yr)) err(`Characters 9–12 (year) must be 4 digits; found “${yr}”.`);
  else if (y > YEAR) err(`Year of incorporation ${yr} is in the future.`);
  else if (y < 1850) err(`Year of incorporation ${yr} is before Indian company law began (1850).`);

  if (!TYPES[type]) err(`Characters 13–15 “${type}” is not a known company type (expected PLC, PTC, OPC, GOI, SGC, FTC, FLC, NPL, GAP, GAT or ULT).`);
  if (!/^\d{6}$/.test(no)) err(`Characters 16–21 (registration number) must be 6 digits; found “${no}”.`);

  r.valid = r.errors.length === 0;
  if (r.valid) {
    Object.assign(r, {
      kind: 'Company',
      listing: listing === 'L' ? 'Listed' : 'Unlisted',
      state: STATES[st],
      year: y,
      type: TYPES[type],
      seg,
      nic
    });
    // Consistency checks: valid format, but suspicious combination
    if (listing === 'L' && PRIVATE.includes(type)) r.warns.push('Marked Listed, but private companies cannot be listed. Check the first letter.');
    if (type === 'OPC' && y < 2014) r.warns.push('One Person Companies were introduced in 2014; this year looks too early.');
    if (no === '000000') r.warns.push('Registration number is all zeros, which is unusual.');
  }
  return r;
}

// Turn the whole textarea into result rows. Blank lines are skipped but line numbers are kept.
function processInput(text) {
  const lines = text.split(/\r?\n/);
  const rows = [];
  const seen = new Map();
  let truncated = false;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim().replace(/^["']+|["',;]+$/g, '').trim();
    if (!raw) continue;
    if (rows.length >= MAX) { truncated = true; break; }
    const r = validate(raw);
    r.line = i + 1;
    if (seen.has(r.id)) r.warns.push(`Duplicate of line ${seen.get(r.id)}.`);
    else seen.set(r.id, r.line);
    rows.push(r);
  }
  return { rows, truncated };
}
