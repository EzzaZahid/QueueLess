
import React, { createContext, useContext, useState } from "react";

const DoctorQueueContext = createContext(null);

const initialPatients = [
  {
    id: "p1",
    name: "Sara Malik",
    queueNumber: "QL-103",
    age: 28,
    gender: "Female",
    service: "General Consultation",
    time: "10:10 AM",
    status: "Serving",
    reason: "Experiencing recurring headaches and mild fatigue.",
  },
  {
    id: "p2",
    name: "Muhammad Ahmed",
    queueNumber: "QL-104",
    age: 35,
    gender: "Male",
    service: "General Consultation",
    time: "10:30 AM",
    status: "Waiting",
    reason: "Routine consultation and general health concerns.",
  },
  {
    id: "p3",
    name: "Fatima Noor",
    queueNumber: "QL-105",
    age: 24,
    gender: "Female",
    service: "Follow-up Visit",
    time: "10:50 AM",
    status: "Waiting",
    reason: "Follow-up consultation regarding previous treatment.",
  },
  {
    id: "p4",
    name: "Ali Hassan",
    queueNumber: "QL-106",
    age: 42,
    gender: "Male",
    service: "General Consultation",
    time: "11:10 AM",
    status: "Waiting",
    reason: "Reporting occasional back pain.",
  },
  {
    id: "p5",
    name: "Ayesha Siddiqui",
    queueNumber: "QL-107",
    age: 31,
    gender: "Female",
    service: "Routine Checkup",
    time: "11:30 AM",
    status: "Completed",
    reason: "Routine health checkup.",
  },
  {
    id: "p6",
    name: "Usman Tariq",
    queueNumber: "QL-108",
    age: 39,
    gender: "Male",
    service: "General Consultation",
    time: "11:50 AM",
    status: "Skipped",
    reason: "General consultation.",
  },
];

export function DoctorQueueProvider({ children }) {
  const [patients, setPatients] = useState(initialPatients);

  function callNext() {
    setPatients((currentPatients) => {
      // Do not call another patient while one is already being served.
      const someoneServing = currentPatients.some(
        (patient) => patient.status === "Serving"
      );

      if (someoneServing) return currentPatients;

      const nextPatient = currentPatients.find(
        (patient) => patient.status === "Waiting"
      );

      if (!nextPatient) return currentPatients;

      return currentPatients.map((patient) =>
        patient.id === nextPatient.id
          ? { ...patient, status: "Serving" }
          : patient
      );
    });
  }

  function updatePatientStatus(patientId, newStatus) {
    setPatients((currentPatients) =>
      currentPatients.map((patient) =>
        patient.id === patientId
          ? { ...patient, status: newStatus }
          : patient
      )
    );
  }

  function getServingPatient() {
    return patients.find((patient) => patient.status === "Serving");
  }

  return (
    <DoctorQueueContext.Provider
      value={{
        patients,
        callNext,
        updatePatientStatus,
        getServingPatient,
      }}
    >
      {children}
    </DoctorQueueContext.Provider>
  );
}

export function useDoctorQueue() {
  const context = useContext(DoctorQueueContext);

  if (!context) {
    throw new Error(
      "useDoctorQueue must be used inside DoctorQueueProvider"
    );
  }

  return context;
}
