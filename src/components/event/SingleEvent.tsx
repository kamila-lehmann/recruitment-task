import { useState, useCallback, useEffect, useMemo } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router";
import dayjs from "dayjs";
import type { EventType } from "../../services/types";
import GridItem from "../grid/GridItem";
import Typography from "@mui/material/Typography";
import { useAppSelector } from "../../app/hooks";

export default function SingleEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const events = useAppSelector((state) => state.events);

  const [event, setEvent] = useState<EventType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadData = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const showData = await events.find((event) => event.id === +id!);
      if (showData) {
        setEvent(showData);
      } else {
        setError(new Error("Nie znaleziono wydarzenia"));
      }
    } catch (showDataError) {
      setError(showDataError as Error);
    } finally {
      setIsLoading(false);
    }
  }, [id, events]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleBack = useCallback(() => {
    navigate("/events");
  }, [navigate]);

  const renderShow = useMemo(() => {
    if (isLoading) {
      return (
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            m: 1,
          }}
        >
          <CircularProgress data-testid="progressbar" />
        </Box>
      );
    }
    if (error) {
      return (
        <Box sx={{ flexGrow: 1 }}>
          <Alert severity="error" data-testid="alert">
            {error.message}
          </Alert>
        </Box>
      );
    }

    return event ? (
      <Box sx={{ flexGrow: 1, width: "100%" }}>
        <Grid container spacing={3} sx={{ width: "100%" }}>
          <GridItem
            title="Data wydarzenia"
            content={dayjs(event.event_date_time).format("DD/MM/YYYY HH:mm")}
          />
          <GridItem
            title="Miejsce wydarzenia"
            content={event.event_location}
            data-tetsid="location"
          />
          <GridItem title="Typ wydarzenia" content={event.event_type} />
          <GridItem title="Opis wydarzenia" content={event.description} />
          <GridItem title="Telefon kontaktowy" content={event.contact_phone} />
          <GridItem title="Email kontaktowy" content={event.contact_email} />
        </Grid>
        <Divider sx={{ my: 3 }} />
        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ backgroundColor: "#4d8bc8" }}
          >
            Back
          </Button>
        </Stack>
      </Box>
    ) : null;
  }, [isLoading, error, event, handleBack]);

  return (
    <Stack>
      <Divider sx={{ my: 1 }} />
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
          my: 2,
          width: "100%",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: "400",
            textTransform: "uppercase",
            m: 3,
            whiteSpace: "nowrap",
            lineHeight: 1,
            letterSpacing: 0.5,
            width: "50%",
            maxWidth: 400,
          }}
        >
          {event?.title}
        </Typography>

        <Box
          key={event?.image}
          sx={{
            width: "50%",
            maxWidth: 400,
            height: 300,
            borderRadius: 10,
            background: `center / cover no-repeat url(${event?.image.replace(
              "C:\\fakepath\\",
              "/assets/"
            )})`,
          }}
        ></Box>
      </Box>
      <Box sx={{ display: "flex", flex: 1, width: "100%" }}>{renderShow}</Box>
    </Stack>
  );
}
