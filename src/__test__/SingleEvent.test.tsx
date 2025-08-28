/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ReactNode } from "react";
import dayjs from "dayjs";
import SingleEvent from "../components/event/SingleEvent";
import "@testing-library/jest-dom";

// --- Mocks ---

// Mutable store for events so each test can set it
let mockEvents: any[] = [];

// Mock Redux hooks
vi.mock("../app/hooks", () => {
  return {
    __esModule: true,
    useAppSelector: (selector: any) => selector({ events: mockEvents }),
  };
});

const mockedUseParams = vi.fn();
const mockedNavigate = vi.fn();

// Mock react-router
vi.mock("react-router", () => {
  return {
    __esModule: true,
    useParams: () => mockedUseParams(),
    useNavigate: () => mockedNavigate,
  };
});

// Make GridItem minimal so we can assert on its content reliably
vi.mock("./GridItem", () => {
  return {
    __esModule: true,
    default: ({ title, content }: { title: string; content: ReactNode }) => (
      <div data-testid="grid-item">
        <div>{title}</div>
        <div>{content}</div>
      </div>
    ),
  };
});

// --- Helpers ---

const buildEvent = (overrides: Partial<any> = {}) => ({
  id: 1,
  title: "Testowe wydarzenie",
  image: "C:\\fakepath\\poster.jpg",
  event_date_time: "2026-08-24T18:30",
  event_location: "Katowice",
  event_type: "Kultura",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  contact_phone: "123456789",
  contact_email: "test@test.com",
  ...overrides,
});

beforeEach(() => {
  vi.clearAllMocks();
  mockEvents = [];
  mockedUseParams.mockReturnValue({ id: "1" });
});

const setup = async () => {
  const ev = buildEvent();
  mockEvents = [ev];
  mockedUseParams.mockReturnValue({ id: String(ev.id) });

  render(<SingleEvent />);

  await waitForElementToBeRemoved(() =>
    screen.queryByTestId("progressbar")
  ).catch(() => {});
  return ev;
};

// --- Tests ---

describe("SingleEvent logic", () => {
  it("shows and hides loader", async () => {
    mockEvents = [];
    render(<SingleEvent />);

    // Loader is visible initially
    await screen.findByTestId("progressbar");

    // Loader disappears after data resolves
    const ev = buildEvent();
    mockEvents = [ev];
    render(<SingleEvent />);
    await waitForElementToBeRemoved(() => screen.queryByTestId("progressbar"));
  });

  it('navigates back to "/events" when clicking Back', async () => {
    mockEvents = [buildEvent()];
    render(<SingleEvent />);

    await waitForElementToBeRemoved(() => screen.queryByTestId("progressbar"));

    const backBtn = screen.getByRole("button", { name: /back/i });
    await userEvent.click(backBtn);

    expect(mockedNavigate).toHaveBeenCalledWith("/events");
  });

  it("shows an error alert when the event is not found", async () => {
    mockEvents = [buildEvent({ id: 2 })];
    mockedUseParams.mockReturnValue({ id: "999" });

    const { asFragment } = render(<SingleEvent />);
    expect(asFragment()).toMatchSnapshot();

    await waitForElementToBeRemoved(() => screen.queryByTestId("progressbar"));

    expect(screen.getByTestId("alert")).toBeInTheDocument();
  });
});

describe("SingleEvent fields", () => {
  it.each([
    [
      "Data wydarzenia",
      (ev: any) => dayjs(ev.event_date_time).format("DD/MM/YYYY HH:mm"),
    ],
    ["Miejsce wydarzenia", (ev: any) => ev.event_location],
    ["Typ wydarzenia", (ev: any) => ev.event_type],
    ["Opis wydarzenia", (ev: any) => ev.description],
    ["Telefon kontaktowy", (ev: any) => ev.contact_phone],
    ["Email kontaktowy", (ev: any) => ev.contact_email],
  ])('renders "%s" and its value', async (label, getValue) => {
    const ev = await setup();

    // title is shown
    expect(screen.getByText(ev.title)).toBeInTheDocument();

    // label and value for each row
    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText(getValue(ev))).toBeInTheDocument();
  });
});
