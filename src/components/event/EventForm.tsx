import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import FormGroup from "@mui/material/FormGroup";
import FormHelperText from "@mui/material/FormHelperText";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router";
import dayjs from "dayjs";
import {
  eventTypes,
  INITIAL_FORM_VALUES,
  type EventType,
} from "../../services/types";
import GridFormItemWrapper from "../grid/GridFormItemWrapper";
import { useFormik } from "formik";
import { validationSchema } from "../../services/validationSchema";

export interface EventFormProps {
  handleFormSubmit: (data: Omit<EventType, "id">) => Promise<void>;
  isSubmitting: boolean;
}

export default function EventForm({
  handleFormSubmit,
  isSubmitting,
}: EventFormProps) {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: INITIAL_FORM_VALUES,
    validationSchema,
    onSubmit: (values: Omit<EventType, "id">) => {
      handleFormSubmit(values);
    },
  });

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      autoComplete="off"
      onReset={formik.handleReset}
      sx={{ width: "100%" }}
    >
      <FormGroup>
        <Grid container spacing={2} sx={{ mb: 6, width: "100%" }}>
          <GridFormItemWrapper label="Nazwa wydarzenia" fieldName="title">
            <TextField
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              name="title"
              id="title"
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
              fullWidth
            />
          </GridFormItemWrapper>
          <GridFormItemWrapper label="Typ wydarzenia" fieldName="event_type">
            <FormControl
              error={
                formik.touched.event_type && Boolean(formik.errors.event_type)
              }
              fullWidth
            >
              <Select
                value={formik.values.event_type}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                labelId="event-type-label"
                aria-label="Typ wydarzenia"
                name="event_type"
                id="event_type"
                defaultValue=""
                fullWidth
              >
                {eventTypes.map((type) => {
                  return <MenuItem value={type.value}>{type.label}</MenuItem>;
                })}
              </Select>
              <FormHelperText>
                {formik.touched.event_type && formik.errors.event_type}
              </FormHelperText>
            </FormControl>
          </GridFormItemWrapper>
          <GridFormItemWrapper
            label="Data i czas wydarzenia"
            fieldName="event_date_time"
          >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateTimePicker
                value={
                  formik.values.event_date_time
                    ? dayjs(formik.values.event_date_time)
                    : null
                }
                onChange={(value) =>
                  formik.setFieldValue(
                    "event_date_time",
                    value?.format("YYYY-MM-DDTHH:mm"),
                    true
                  )
                }
                name="event_date_time"
                ampm={false}
                disablePast
                format="DD/MM/YYYY HH:mm"
                slotProps={{
                  textField: {
                    error: Boolean(
                      formik.touched.event_date_time &&
                        formik.errors.event_date_time
                    ),
                    helperText:
                      formik.touched.event_date_time &&
                      formik.errors.event_date_time,
                    fullWidth: true,
                    //"aria-label": "Data i czas wydarzenia",
                  },
                }}
              />
            </LocalizationProvider>
          </GridFormItemWrapper>
          <GridFormItemWrapper
            label="Miejsce wydarzenia"
            fieldName="event_location"
          >
            <TextField
              value={formik.values.event_location}
              onChange={formik.handleChange}
              name="event_location"
              id="event_location"
              error={
                formik.touched.event_location &&
                Boolean(formik.errors.event_location)
              }
              helperText={
                formik.touched.event_location && formik.errors.event_location
              }
              fullWidth
            />
          </GridFormItemWrapper>
          <GridFormItemWrapper label="Opis wydarzenia" fieldName="description">
            <TextField
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              name="description"
              id="description"
              error={
                formik.touched.description && Boolean(formik.errors.description)
              }
              helperText={
                formik.touched.description && formik.errors.description
              }
              fullWidth
            />
          </GridFormItemWrapper>
          <GridFormItemWrapper
            label="Telefon kontaktowy"
            fieldName="contact_phone"
          >
            <TextField
              value={formik.values.contact_phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              name="contact_phone"
              id="contact_phone"
              error={
                formik.touched.contact_phone &&
                Boolean(formik.errors.contact_phone)
              }
              helperText={
                formik.touched.contact_phone && formik.errors.contact_phone
              }
              fullWidth
            />
          </GridFormItemWrapper>
          <GridFormItemWrapper
            label="Email kontaktowy"
            fieldName="contact_email"
          >
            <TextField
              value={formik.values.contact_email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              name="contact_email"
              type="email"
              id="contact_email"
              error={
                formik.touched.contact_email &&
                Boolean(formik.errors.contact_email)
              }
              helperText={
                formik.touched.contact_email && formik.errors.contact_email
              }
              fullWidth
            />
          </GridFormItemWrapper>
          <GridFormItemWrapper label="Obrazek" fieldName="image">
            <TextField
              value={formik.values.image}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              name="image"
              id="image"
              type="file"
              error={formik.touched.image && Boolean(formik.errors.image)}
              helperText={formik.touched.image && formik.errors.image}
              fullWidth
            />
          </GridFormItemWrapper>
        </Grid>
      </FormGroup>
      <Stack direction="row" spacing={2} justifyContent="space-between">
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/events")}
        >
          Back
        </Button>
        <Stack direction="row" spacing={4}>
          <Button
            type="button"
            variant="outlined"
            size="large"
            onClick={formik.handleReset}
          >
            Wyczyść
          </Button>
          <Button
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
          >
            Zapisz wydarzenie
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
