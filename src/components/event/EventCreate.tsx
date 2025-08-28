import { useState, useCallback } from "react";
import { useNavigate } from "react-router";
import EventForm from "./EventForm";
import { type EventType } from "../../services/types";
import Stack from "@mui/material/Stack";
import { createEvent } from "../../services/eventsServices";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addEvent } from "../../services/eventsSlice";
import FormAlert from "./FormAlert";

export default function EventCreate() {
  const navigate = useNavigate();
  const events = useAppSelector((state) => state.events);
  const dispatch = useAppDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<Error | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleFormSubmit = useCallback(
    async (data: Omit<EventType, "id">) => {
      setSubmitError(null);
      setIsSubmitting(true);

      try {
        const { resStatus, newEvent } = await createEvent(data, events.length);

        if (resStatus === 200) {
          dispatch(addEvent(newEvent));
          setIsSubmitting(false);
          setSubmitSuccess(true);

          // Wait for the confirmation message to show
          setTimeout(() => {
            navigate("/events");
          }, 2000);
        }
      } catch (createError) {
        setSubmitError(createError as Error);
      }
    },

    [navigate, dispatch, events]
  );

  return (
    <Stack>
      <Divider sx={{ my: 1 }} />
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "400",
            textTransform: "uppercase",
            m: 5,
          }}
        >
          Utwórz nowe wydarzenie
        </Typography>
      </Box>
      {submitSuccess && (
        <FormAlert
          message="Pomyślnie utworzono nowe wydarzenie"
          alertType="success"
        />
      )}
      {submitError && (
        <FormAlert
          message={`Utworzenie nowego wydarzenia nie powiodło się: ${
            submitError !== null ? submitError.message : ""
          }`}
          alertType="error"
        />
      )}
      <EventForm
        handleFormSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
      />
    </Stack>
  );
}
