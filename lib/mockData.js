export const flights = [
  {
    flightNumber: "AA123",
    airline: "American Airlines",
    origin: "JFK",
    destination: "LHR",
    originCity: "New York",
    destinationCity: "London",
    startTime: "2026-01-18T18:00:00", // 6:00 PM Local
    endTime: "2026-01-19T06:00:00",   // 6:00 AM Local
    duration: "7h 00m",
    status: "On Time",
    gate: "B12",
    terminal: "8"
  },
  {
    flightNumber: "BA456",
    airline: "British Airways",
    origin: "LHR",
    destination: "JFK",
    originCity: "London",
    destinationCity: "New York",
    startTime: "2026-01-19T10:00:00",
    endTime: "2026-01-19T13:00:00",
    duration: "8h 00m",
    status: "Delayed",
    gate: "A5",
    terminal: "5"
  },
  {
    flightNumber: "DL789",
    airline: "Delta Airlines",
    origin: "LAX",
    destination: "HND",
    originCity: "Los Angeles",
    destinationCity: "Tokyo",
    startTime: "2026-01-20T11:00:00",
    endTime: "2026-01-21T15:00:00",
    duration: "12h 00m",
    status: "Scheduled",
    gate: "102",
    terminal: "B"
  },
  {
    flightNumber: "TK001",
    airline: "Turkish Airlines",
    origin: "IST",
    destination: "JFK",
    originCity: "Istanbul",
    destinationCity: "New York",
    startTime: "2026-01-22T08:00:00",
    endTime: "2026-01-22T11:00:00",
    duration: "11h 00m",
    status: "On Time",
    gate: "D1",
    terminal: "1"
  },
  {
    flightNumber: "QR701",
    airline: "Qatar Airways",
    origin: "DOH",
    destination: "JFK",
    originCity: "Doha",
    destinationCity: "New York",
    startTime: "2026-01-23T08:15:00",
    endTime: "2026-01-23T14:45:00",
    duration: "14h 30m",
    status: "Scheduled",
    gate: "C22",
    terminal: "1"
  },
  {
    flightNumber: "TK1985",
    airline: "Turkish Airlines",
    origin: "IST",
    destination: "LHR",
    originCity: "Istanbul",
    destinationCity: "London",
    startTime: "2026-01-22T13:00:00",
    endTime: "2026-01-22T15:15:00",
    duration: "4h 15m",
    status: "Delayed",
    gate: "E4",
    terminal: "I"
  },
  {
    flightNumber: "TK1821",
    airline: "Turkish Airlines",
    origin: "IST",
    destination: "CDG",
    originCity: "Istanbul",
    destinationCity: "Paris",
    startTime: "2026-01-22T08:00:00",
    endTime: "2026-01-22T10:45:00",
    duration: "3h 45m",
    status: "Scheduled",
    gate: "F2",
    terminal: "I"
  },
  {
    flightNumber: "TK760",
    airline: "Turkish Airlines",
    origin: "IST",
    destination: "DXB",
    originCity: "Istanbul",
    destinationCity: "Dubai",
    startTime: "2026-01-22T20:30:00",
    endTime: "2026-01-23T02:00:00",
    duration: "4h 30m",
    status: "On Time",
    gate: "A9",
    terminal: "I"
  },
  {
    flightNumber: "EK202",
    airline: "Emirates",
    origin: "DXB",
    destination: "JFK",
    originCity: "Dubai",
    destinationCity: "New York",
    startTime: "2026-01-21T08:30:00",
    endTime: "2026-01-21T14:25:00",
    duration: "14h 55m",
    status: "On Time",
    gate: "C14",
    terminal: "3"
  },
];

export async function getFlight(flightNumber) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const query = flightNumber.toUpperCase().trim();
  return flights.find(f => f.flightNumber === query) || null;
}
