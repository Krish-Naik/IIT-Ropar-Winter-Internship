import "reflect-metadata";
import { Container } from "typedi";
import { AppointmentService } from "./appointments/AppointmentService";

const service = Container.get<AppointmentService>(AppointmentService);
service.bookAppointment("alice", "Monday 10am", 100);

