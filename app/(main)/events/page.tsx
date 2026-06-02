"use client";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useLoadingStore } from "@/lib/stores/useLoadingStore";
import {
  createEvent,
  deleteEvent,
  getEvents,
  getEventsByUser,
  updateEvent,
} from "@/services/events.service";
import Button from "@/ui/Button";
import Card from "@/ui/Card";
import Form, { FormField } from "@/ui/Form";
import Modal from "@/ui/Modal";
import SectionLayout from "@/ui/SectionLayout";
import { format } from "date-fns";
import { PlusIcon, SquarePen, Trash } from "lucide-react";
import { useEffect, useState } from "react";

interface EventPayload {
  event_id: number;
  name: string;
  venue: string;
  dateSchedule: string;
  user_id: number;
}

interface Event {
  event_id: number;
  name: string;
  venue: string;
  date_schedule: string;
  user_id: number;
}

const fields: FormField[] = [
  {
    name: "name",
    label: "Event Name",
    type: "text",
    placeholder: "Enter event name",
  },
  {
    name: "venue",
    label: "Venue",
    type: "textarea",
    placeholder: "Enter venue",
  },
  {
    name: "dateSchedule",
    label: "Event Date",
    type: "dateSchedule",
    placeholder: "Select event date",
  },
];

export default function EventsPage() {
  const initialValues = {
    event_id: 0,
    name: "",
    venue: "",
    dateSchedule: "",
  };
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const user = useAuthStore((state) => state.user);
  const [showGuests, setShowGuests] = useState(false);
  const [error, setError] = useState("");
  const [events, setEvents] = useState([]);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [viewDetails, setViewDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { startLoading, stopLoading } = useLoadingStore();

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value, user_id: user?.id }));
  };

  const clearValues = () => {
    setValues(initialValues);
  };
  const handleSubmitEvent = async (e: React.SubmitEvent) => {
    startLoading(isEditing ? "Updating event.." : "Saving event...");
    e.preventDefault();
    console.log(values);
    try {
      setLoading(true);
      const eventData = isEditing
        ? await updateEvent(values as EventPayload)
        : await createEvent(values as EventPayload);
      console.log("Event created:", eventData);
      fetchEvents();
      setIsOpenModal(false);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const fetchEvents = async () => {
    startLoading("Fetching events...");
    try {
      setLoading(true);
      const data = await getEventsByUser(user?.id as Number);
      setEvents(data);
      console.log("Fetched events:", data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };
  const handleAddEvent = () => {
    clearValues();
    setIsOpenModal(true);
    setIsEditing(false);
  };

  useEffect(() => {
    if (!user) return;
    fetchEvents();
  }, [user]);

  const addEventDetailsSection = (
    <div className="div-panel">
      <h1 className="heading-secondary">
        Let's get started with planning your events!
      </h1>
      <div className="max-w-md mx-auto">
        <Form
          fields={fields}
          values={values}
          onChange={handleChange}
          onSubmit={handleSubmitEvent}
          submitText="Login"
          footer={
            <Button className="btn-primary w-full" disabled={loading}>
              {isEditing ? "Update Event" : "Save Event"}
            </Button>
          }
        />
      </div>
    </div>
  );

  const viewEventDetailsSection = (
    <div>
      <h1 className="heading-secondary">Event Details:</h1>
      <div className="max-w-md mx-auto">
        <Form
          fields={fields}
          values={values}
          onChange={handleChange}
          isDisabled={viewDetails}
        />
      </div>
    </div>
  );

  const handleViewEventDetails = (event: Event) => {
    console.log(
      "🚀 ~ handleViewEventDetails ~ handleViewEventDetails:",
      handleViewEventDetails,
    );

    setValues({
      event_id: event.event_id,
      name: event.name,
      venue: event.venue,
      dateSchedule: event.date_schedule,
    });
    setViewDetails(true);
  };

  const handleEditEvent = () => {
    setIsOpenModal(true);
    setIsEditing(true);
  };

  const handleDeleteEvent = async () => {
     startLoading("Deleting event...");
    console.log(values);
    try {
      setLoading(true);
      const data = await deleteEvent(values.event_id);
      console.log(data);
      fetchEvents();
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
      setIsDeleting(false);
      stopLoading();
    }
  };
  const cardButtons = (event: Event) => (
    <div>
      <Button
        className="btn-icon-primary"
        onClick={(e) => {
          e.stopPropagation();
          setValues({
            event_id: event.event_id,
            name: event.name,
            venue: event.venue,
            dateSchedule: event.date_schedule,
          });
          handleEditEvent();
        }}
        disabled={loading}
        icon={<SquarePen size={12} />}
      />

      <Button
        className="btn-icon-danger"
        onClick={(e) => {
          e.stopPropagation();
          setValues({
            event_id: event.event_id,
            name: event.name,
            venue: event.venue,
            dateSchedule: event.date_schedule,
          });
          setIsDeleting(true);
        }}
        disabled={loading}
        icon={<Trash size={12} />}
      />
    </div>
  );

  const deleteModalSection = (
    <div className="div-panel">
      <p className="paragraph-primary">{`Are you sure you want to delete event ${values.name}?`}</p>
      <div className="div-footer">
        <Button
          className="btn-danger"
          onClick={handleDeleteEvent}
          disabled={loading}
        >
          YES
        </Button>
        <Button
          className="btn-primary"
          disabled={loading}
          onClick={(e) => {
            e.stopPropagation();
            setIsDeleting(false);
          }}
        >
          NO
        </Button>
      </div>
    </div>
  );

  return (
    <div className="div-panel">
      <h1 className="heading-secondary">Start planning your events now!</h1>

      {loading && !events ? (
        <p>Loading events...</p>
      ) : events?.length > 0 ? (
        <div>
          <div>
            <Button
              className="btn-secondary w-40"
              onClick={handleAddEvent}
              disabled={loading}
              icon={<PlusIcon />}
            >
              Add Event
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {events.map((event: Event) => (
              <Card
                key={event.event_id}
                title={event.name}
                subtitle={event.venue}
                onClick={() => handleViewEventDetails(event)}
                floating
                icon={cardButtons(event)}
              >
                {format(
                  new Date(event.date_schedule),
                  "MMMM d, yyyy 'at' h:mm a",
                )}
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full items-center justify-center">
          <p className="paragraph-primary">No upcoming events.</p>
          <Button
            className="btn-secondary w-40"
            onClick={handleAddEvent}
            disabled={loading}
            icon={<PlusIcon />}
          >
            Add Event
          </Button>
        </div>
      )}
      <Modal
        isOpen={isDeleting}
        onClose={() => setIsDeleting(false)}
        title="Delete event"
      >
        {deleteModalSection}
      </Modal>
      <Modal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        title="Event Details"
      >
        {addEventDetailsSection}
      </Modal>

      <Modal
        isOpen={viewDetails}
        onClose={() => setViewDetails(false)}
        title="Event Details"
      >
        {viewEventDetailsSection}
      </Modal>
    </div>
  );
}
