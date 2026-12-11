import '../utils/env.js';

export const appConfig = {
  baseURL: process.env.BASE_URL || 'https://qa.wb.agosaviation.com',
  loginPath: '/login',
  credentials: {
    username: process.env.AGOS_USERNAME,
    password: process.env.AGOS_PASSWORD
  },
  flight: {
    airline: process.env.AIRLINE_NAME || 'Alerce Airlines',
    aircraftRegistration: process.env.AIRCRAFT_REGISTRATION || 'F-AGOS9',
    flightNumber: process.env.FLIGHT_NUMBER || '90009',
    departureStation: process.env.DEPARTURE_STATION || 'BCN',
    arrivalStation: process.env.ARRIVAL_STATION || 'DEL',
    departureDate: process.env.DEPARTURE_DATE || '22-Dec-2026',
    departureTime: process.env.DEPARTURE_TIME || '11:30',
    arrivalDate: process.env.ARRIVAL_DATE || '23-Dec-2026',
    arrivalTime: process.env.ARRIVAL_TIME || '12:30'
  },
  chat: {
    group: process.env.CHAT_GROUP || 'KF0912_F-AGOS9_07/Dec',
    message: process.env.CHAT_MESSAGE || 'Hello',
    participant: process.env.CHAT_PARTICIPANT || 'Trushank Kadu'
  }
};
