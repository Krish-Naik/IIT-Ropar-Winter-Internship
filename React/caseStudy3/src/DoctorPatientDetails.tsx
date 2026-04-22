import { useParams } from "react-router-dom";

interface DoctorPatientParams{
    doctorId: string;
    patientId: string;
    [key: string]: string | undefined;
}
export default function DoctorPatientDetails() {
  const { doctorId, patientId } = useParams<DoctorPatientParams>();

  if (!doctorId || !patientId) {
    return <div>Missing route parameters</div>;
  }

  const doctorNumber = Number(doctorId);
  const patientNumber = Number(patientId);

  if (isNaN(doctorNumber) || isNaN(patientNumber)) {
    return <div>Doctor ID and Patient ID must be numeric</div>;
  }

  return (
    <div>
      <h1>Doctor ID: {doctorNumber}</h1>
      <h2>Patient ID: {patientNumber}</h2>
    </div>
  );
}
