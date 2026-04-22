import { BrowserRouter, Routes, Route } from "react-router-dom";
import DoctorList from "./DoctorList";
import DoctorPatientDetails from "./DoctorPatientDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DoctorList />} />

        <Route
          path="/doctors/:doctorId/patients/:patientId"
          element={<DoctorPatientDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}
