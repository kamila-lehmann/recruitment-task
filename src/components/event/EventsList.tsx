import { useMemo, useCallback, useState, useEffect } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { DataGrid, gridClasses } from "@mui/x-data-grid";
import type { GridColDef, GridEventListener } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router";
import type { EventType } from "../../services/types";
import { getEventsList } from "../../services/eventsServices";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchEvents } from "../../services/eventsSlice";

export default function EventsList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const storedEvents = useAppSelector((state) => state.events);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [rowsState, setRowsState] = useState<{
    rows: EventType[];
  }>({
    rows: storedEvents,
  });

  const loadData = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      if (storedEvents.length > 0) {
        await setRowsState({
          rows: storedEvents,
        });
      } else {
        const listData: EventType[] = await getEventsList();
        const events = await dispatch(fetchEvents(listData)).payload;
        setRowsState({
          rows: events,
        });
      }
    } catch (listDataError) {
      setError(listDataError as Error);
    } finally {
      setIsLoading(false);
    }
  }, [dispatch, storedEvents]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRowClick = useCallback<GridEventListener<"rowClick">>(
    ({ row }) => {
      navigate(`/events/${row.id}`);
    },
    [navigate]
  );

  const handleCreateClick = useCallback(() => {
    navigate("/events/add");
  }, [navigate]);

  const columns = useMemo<GridColDef[]>(
    () => [
      { field: "id", headerName: "ID", width: 70 },
      { field: "title", headerName: "Nazwa wydarzenia", width: 300 },
      { field: "event_type", headerName: "Typ wydarzenia", width: 200 },
      {
        field: "event_date_time",
        headerName: "Data",
        type: "date",
        valueGetter: (value) => value && new Date(value),
        width: 170,
      },
      { field: "event_location", headerName: "Miejsce", width: 300 },
    ],
    []
  );

  return (
    <Box sx={{ flex: 1 }}>
      {error ? (
        <Box sx={{ flexGrow: 1 }}>
          <Alert severity="error" data-testid="alert">
            {error.message}
          </Alert>
        </Box>
      ) : (
        <Stack
          direction="column"
          alignItems="center"
          spacing={2}
          sx={{ maxWidth: 1200, margin: "0 auto" }}
        >
          <Button
            variant="contained"
            onClick={handleCreateClick}
            startIcon={<AddIcon />}
            sx={{
              backgroundColor: "#4d8bc8",
              alignSelf: "flex-end",
            }}
          >
            Dodaj wydarzenie
          </Button>
          <DataGrid
            rows={rowsState.rows}
            columns={columns}
            disableRowSelectionOnClick
            onRowClick={handleRowClick}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                },
              },
            }}
            pageSizeOptions={[10, 20, 50]}
            loading={isLoading}
            showToolbar
            sx={{
              width: "100%",
              [`& .${gridClasses.columnHeader}, & .${gridClasses.cell}`]: {
                outline: "transparent",
              },
              [`& .${gridClasses.columnHeader}:focus-within, & .${gridClasses.cell}:focus-within`]:
                {
                  outline: "none",
                },
              [`& .${gridClasses.row}:hover`]: {
                cursor: "pointer",
              },
            }}
            slotProps={{
              loadingOverlay: {
                variant: "circular-progress",
                noRowsVariant: "circular-progress",
              },
              baseIconButton: {
                size: "small",
                "data-testid": "progressbar",
              },
            }}
          />
        </Stack>
      )}
    </Box>
  );
}
