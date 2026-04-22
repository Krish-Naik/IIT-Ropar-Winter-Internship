import { Link } from "react-router-dom";

const doctors = [
  { doctorId: 1, patientId: 101 },
  { doctorId: 2, patientId: 202 },
  { doctorId: 3, patientId: 303 },
];

export default function DoctorList() {
  return (
    <div>
      <h1>Doctors</h1>

      <ul>
        {doctors.map(({ doctorId, patientId }) => (
          <li key={doctorId}>
            <Link to={`/doctors/${doctorId}/patients/${patientId}`}>
              View Patient {patientId} for Doctor {doctorId}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
