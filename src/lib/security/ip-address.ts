type Range = [base: number, prefix: number];

const v4 = (a: number, b = 0, c = 0, d = 0) => ((a << 24) | (b << 16) | (c << 8) | d) >>> 0;

/** Private, loopback, link-local, shared, documentation, benchmark, multicast and reserved. */
const BLOCKED_V4: Range[] = [
  [v4(0), 8],
  [v4(10), 8],
  [v4(100, 64), 10],
  [v4(127), 8],
  [v4(169, 254), 16],
  [v4(172, 16), 12],
  [v4(192, 0, 0), 24],
  [v4(192, 0, 2), 24],
  [v4(192, 168), 16],
  [v4(198, 18), 15],
  [v4(198, 51, 100), 24],
  [v4(203, 0, 113), 24],
  [v4(224), 3],
];

function parseV4(address: string): number | null {
  const parts = address.split(".");
  if (parts.length !== 4 || !parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) < 256)) {
    return null;
  }
  const [a, b, c, d] = parts.map(Number);
  return v4(a, b, c, d);
}

function isBlockedV4(address: number): boolean {
  return BLOCKED_V4.some(([base, prefix]) => address >>> (32 - prefix) === base >>> (32 - prefix));
}

/** The eight 16-bit groups of an IPv6 address. */
function parseV6(address: string): number[] | null {
  let text = address.split("%")[0];
  const dotted = /^(.*:)(\d+\.\d+\.\d+\.\d+)$/.exec(text);
  if (dotted) {
    const embedded = parseV4(dotted[2]);
    if (embedded === null) return null;
    text = `${dotted[1]}${(embedded >>> 16).toString(16)}:${(embedded & 0xffff).toString(16)}`;
  }

  const halves = text.split("::");
  if (halves.length > 2) return null;
  const [head, tail = []] = halves.map((half) => (half === "" ? [] : half.split(":")));
  const missing = 8 - head.length - tail.length;
  if (halves.length === 1 ? missing !== 0 : missing < 1) return null;

  const groups = [...head, ...Array<string>(missing).fill("0"), ...tail];
  if (!groups.every((group) => /^[\da-f]{1,4}$/i.test(group))) return null;
  return groups.map((group) => parseInt(group, 16));
}

function isBlockedV6(groups: number[]): boolean {
  const [first, second] = groups;
  const embeddedAt = (index: number) =>
    isBlockedV4(((groups[index] << 16) | groups[index + 1]) >>> 0);

  // ::, ::1, IPv4-compatible (::a.b.c.d) and IPv4-mapped (::ffff:a.b.c.d)
  if (groups.slice(0, 5).every((group) => group === 0)) {
    return groups[5] === 0xffff ? embeddedAt(6) : true;
  }
  if (first === 0x64 && second === 0xff9b) return true; // NAT64
  if (first === 0x2002) return embeddedAt(1); // 6to4
  return (first & 0xe000) !== 0x2000; // Only 2000::/3 is public.
}

/** True for anything that is not a public internet address, including text that is no address. */
export function isBlockedAddress(address: string): boolean {
  const ipv4 = parseV4(address);
  if (ipv4 !== null) return isBlockedV4(ipv4);
  const ipv6 = parseV6(address);
  return ipv6 === null || isBlockedV6(ipv6);
}
