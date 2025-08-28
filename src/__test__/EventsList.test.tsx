/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EventsList from "../components/event/EventsList";
import "@testing-library/jest-dom";

// --- Test data & utilities ---
type EventType = {
  id: number;
  title: string;
  event_type: string;
  event_date_time: string;
  event_location: string;
};

const buildEvent = (overrides: Partial<EventType> = {}): EventType => ({
  id: 1,
  title: "Concert Night",
  event_type: "Concert",
  event_date_time: "2025-08-24T18:30:00.000Z",
  event_location: "Main Hall",
  ...overrides,
});

let mockStoreEvents: EventType[] = [];
const navigateMock = vi.fn();
const dispatchMock = vi.fn();

// --- Mocks ---
vi.mock("react-router", () => ({
  __esModule: true,
  useNavigate: () => navigateMock,
}));

vi.mock("../app/hooks", () => ({
  __esModule: true,
  useAppSelector: (selector: any) => selector({ events: mockStoreEvents }),
  useAppDispatch: () => dispatchMock,
}));

const getEventsListMock = vi.fn();
vi.mock("../services/eventsServices", () => ({
  __esModule: true,
  getEventsList: () => getEventsListMock(),
}));

// Mock thunk: fetchEvents(list) returns an action-like object with payload=list
const fetchEventsMock = vi.fn((list: EventType[]) => ({
  type: "events/fetch/fulfilled",
  payload: list,
}));
vi.mock("../services/eventsSlice", () => ({
  __esModule: true,
  fetchEvents: (list: EventType[]) => fetchEventsMock(list),
}));

// Mock DataGrid so tests are simple and reliable
vi.mock("@mui/x-data-grid", () => {
  const DataGrid = ({
    rows = [],
    columns = [],
    loading = false,
    onRowClick = () => {},
  }: any) => (
    <div data-testid="grid">
      {loading && (
        <div
          role="progressbar"
          aria-label="loading"
          data-testid="progressbar"
        />
      )}
      <table>
        <thead>
          <tr>
            {columns.map((c: any) => (
              <th key={c.field}>{c.headerName ?? c.field}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row: any) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.title}</td>
              <td>{row.event_type}</td>
              <td>{row.event_date_time}</td>
              <td>{row.event_location}</td>
              <td>
                <button
                  type="button"
                  onClick={() => onRowClick({ row })}
                  aria-label={`open-row-${row.id}`}
                >
                  Open
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return {
    __esModule: true,
    DataGrid,
    gridClasses: {},
  };
});

// --- Lifecycle ---
beforeEach(() => {
  vi.clearAllMocks();
  mockStoreEvents = [];
  dispatchMock.mockReset();
  getEventsListMock.mockReset();
  fetchEventsMock.mockClear();
  navigateMock.mockReset();
});

// --- Tests ---
describe("<EventsList /> with events in store", () => {
  beforeEach(() => {
    const ev = buildEvent();
    mockStoreEvents = [ev];
    render(<EventsList />);
  });

  it("renders the event id and title", () => {
    const ev = mockStoreEvents[0];
    expect(screen.getByText(String(ev.id))).toBeInTheDocument();
    expect(screen.getByText(ev.title)).toBeInTheDocument();
  });

  it("renders the event type and datetime", () => {
    const ev = mockStoreEvents[0];
    expect(screen.getByText(ev.event_type)).toBeInTheDocument();
    expect(screen.getByText(ev.event_date_time)).toBeInTheDocument();
  });

  it("renders the event location", () => {
    const ev = mockStoreEvents[0];
    expect(screen.getByText(ev.event_location)).toBeInTheDocument();
  });

  it("navigates to details when clicking row", async () => {
    const ev = mockStoreEvents[0];
    await userEvent.click(
      screen.getByRole("button", { name: `open-row-${ev.id}` })
    );
    expect(navigateMock).toHaveBeenCalledWith(`/events/${ev.id}`);
  });

  it("does not call service or thunk when store has events", () => {
    expect(getEventsListMock).not.toHaveBeenCalled();
    expect(fetchEventsMock).not.toHaveBeenCalled();
  });
});

describe("<EventsList /> fetch path (empty store)", () => {
  const fetched = [buildEvent({ id: 42, title: "Fetched Event" })];

  beforeEach(() => {
    mockStoreEvents = []; // force fetch path
    getEventsListMock.mockReset().mockResolvedValueOnce(fetched);
    dispatchMock.mockReset().mockImplementation((action) => action); // thunk pass-through
    fetchEventsMock.mockClear();
    render(<EventsList />);
  });

  it("shows a loader while fetching", async () => {
    expect(await screen.queryByTestId("progressbar")).toBeInTheDocument();
  });

  it("renders fetched row title and id", async () => {
    expect(await screen.findByText("Fetched Event")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("calls service once and dispatches fetchEvents with payload", () => {
    expect(getEventsListMock).toHaveBeenCalledTimes(1);
    expect(fetchEventsMock).toHaveBeenCalledWith(fetched);
  });

  it("hides the loader after data is shown", async () => {
    await waitForElementToBeRemoved(() => screen.queryByTestId("progressbar"));
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
  });
});

describe("<EventsList />", () => {
  it('navigates to "/events/add" when clicking "Dodaj wydarzenie"', async () => {
    mockStoreEvents = [buildEvent()];
    render(<EventsList />);

    await userEvent.click(
      screen.getByRole("button", { name: /dodaj wydarzenie/i })
    );
    expect(navigateMock).toHaveBeenCalledWith("/events/add");
  });

  it("shows an error alert if fetching fails", async () => {
    mockStoreEvents = [];
    getEventsListMock.mockRejectedValueOnce(new Error("Boom"));

    dispatchMock.mockImplementation((a) => a);

    render(<EventsList />);

    // Alert is shown with the error message
    expect(await screen.findByTestId("alert")).toBeInTheDocument();

    // Grid should not render rows in error state
    expect(screen.queryByTestId("grid")).not.toBeInTheDocument();
  });
});
