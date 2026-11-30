import * as Yup from "yup";

export const patientRegistrationSchema = Yup.object().shape({
  patient_name: Yup.string().required("patient name is required"),
  patient_age: Yup.string().required("patient age is required"),
  patient_sex: Yup.string().required("patient sex is required"),
  patient_guardian: Yup.string().required("guardian name is required"),
  address_line1: Yup.string().required("address line1 is required"),
  address_line2: Yup.string().required("address line2 is required"),
  police_station: Yup.string().required("police station is required"),
  status: Yup.string().required("status is required"),
  // admission_time: Yup.string().required("ward is required"),
  ward: Yup.string().required("ward is required"),
});
