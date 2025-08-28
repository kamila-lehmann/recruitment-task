import * as yup from "yup";
const phoneRegExp = /^[0-9]{9}$/;

export const validationSchema = yup.object({
  title: yup.string().required("To pole jest wymagane"),
  event_date_time: yup.date().required("To pole jest wymagane"),
  description: yup.string().required("To pole jest wymagane"),
  image: yup.string().required("To pole jest wymagane"),
  event_type: yup.string().required("To pole jest wymagane"),
  contact_phone: yup
    .string()
    .matches(phoneRegExp, {
      message: "Numer telefonu powinien składać się z 9 cyfr",
    })
    .required("To pole jest wymagane"),
  contact_email: yup
    .string()
    .email("Wprowadź poprawny format adresu email, przykładowo: test@test.com")
    .required("To pole jest wymagane"),
  event_location: yup.string().required("To pole jest wymagane"),
});
