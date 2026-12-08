import { trainCollection, type Train } from "./train.model.ts";

const loadAllTrains = async (): Promise<Train[]> => {
    return trainCollection.find().toArray();
}


export default{
    loadAllTrains,
}

// const faketrain: Train[] =[
//   {
//     "_id": "691f1c2a4f8e5b0012345678",
//     "name": "Dhaka Express",
//     "number": "EX-101",
//     "origin": "Dhaka",
//     "destination": "Chattogram",
//     "departureTime": "08:30",
//     "arrivalTime": "17:45",
//     "timezone": "Asia/Dhaka",
//     "fare": {
//       "amountMinor": 85000,
//       "currency": "BDT"
//     },
//     "capacity": 100,
//     "confirmedCount": 37,
//     "createdAt": "2026-11-28T09:00:00.000Z",
//     "updatedAt": "2026-11-28T09:00:00.000Z"
//   },
//   {
//     "_id": "691f1c2a4f8e5b0012345679",
//     "name": "Sonar Bangla Express",
//     "number": "EX-102",
//     "origin": "Dhaka",
//     "destination": "Chattogram",
//     "departureTime": "07:00",
//     "arrivalTime": "14:50",
//     "timezone": "Asia/Dhaka",
//     "fare": {
//       "amountMinor": 120000,
//       "currency": "BDT"
//     },
//     "capacity": 100,
//     "confirmedCount": 65,
//     "createdAt": "2026-11-28T09:30:00.000Z",
//     "updatedAt": "2026-11-28T09:30:00.000Z"
//   },
//   {
//     "_id": "691f1c2a4f8e5b0012345680",
//     "name": "Subarna Express",
//     "number": "EX-103",
//     "origin": "Dhaka",
//     "destination": "Noakhali",
//     "departureTime": "15:00",
//     "arrivalTime": "21:30",
//     "timezone": "Asia/Dhaka",
//     "fare": {
//       "amountMinor": 95000,
//       "currency": "BDT"
//     },
//     "capacity": 100,
//     "confirmedCount": 42,
//     "createdAt": "2026-11-28T10:00:00.000Z",
//     "updatedAt": "2026-11-28T10:00:00.000Z"
//   }
// ]