"use client";

import { useAuthStore, useEventStore } from "@/lib/stores/useAuthStore";
import { getEvents, getEventsByUser } from "@/services/events.service";
import { getGuestsByEvent } from "@/services/guest.service";
import Button from "@/ui/Button";
import Card from "@/ui/Card";
import DataTable from "@/ui/DataTable";
import Modal from "@/ui/Modal";
import { format } from "date-fns";
import { ArrowLeft, FolderKanban, PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Event {
  event_id: number;
  name: string;
  venue: string;
  date_schedule: string;
  user_id: number;
}

export default function GuestPage() {
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);
  const [showGuests, setShowGuests] = useState(false);
  const [guests, setGuests] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const setEvent = useEventStore.getState().setEvent;
  const columns = [
    { key: "name", title: "Name" },
    { key: "type", title: "Type" },
  ];
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  console.log("🚀 ~ GuestPage ~ user:", user?.id);
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getEventsByUser(user?.id as Number);
      setEvents(data);
      console.log("Fetched events:", data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGuests = async (eventId: number) => {
    try {
      setLoading(true);
      const data = await getGuestsByEvent(eventId);
      setGuests(data.guests);
      console.log("Fetched guests:", data);
    } catch (error) {
      console.error("Error fetching guests:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(!user) return;
    fetchEvents();
  }, [user]);

  const handleShowGuests = (event: Event) => {
    setSelectedEvent(event);
    setEvent(event);
    setShowGuests((prev) => !prev);
    fetchGuests(event.event_id);
  };

  const handleAddGuest = async () => {
    router.push("/guest/addGuest");
  };

  return (
    <div>
      <div className="div-panel">
        <h1 className="heading-secondary">Manage your guest lists </h1>
        {loading && !events ? (
          <p>Loading events...</p>
        ) : events?.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-4">
            {events.map((event: Event) => (
              <Card
                key={event.event_id}
                title={event.name}
                subtitle={event.venue}
                onClick={() => handleShowGuests(event)}
                footer={
                  <button className="text-blue-500">
                    Click to view guest list
                  </button>
                }
                floating
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col h-full items-center justify-center">
            <p className="paragraph-primary">
              You don't have any events created yet.
            </p>
            <Button
              className="btn-secondary w-40 text-center"
              onClick={() => {
                router.push("/events");
              }}
              disabled={loading}
              icon={<ArrowLeft />}
            >
              Go to event
            </Button>
          </div>
        )}
      </div>

      <Modal
        isOpen={showGuests}
        onClose={() => setShowGuests(false)}
        title={`Guest List for ${selectedEvent?.name}`}
      >
        <div className="div-panel">
          <DataTable columns={columns} data={guests} />
          <div className="div-footer">
            <Button
              className="btn-secondary"
              onClick={handleAddGuest}
              disabled={loading}
              icon={<FolderKanban />}
            >
              Manage Guest
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
