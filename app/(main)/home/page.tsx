"use client";
import { api } from "@/lib/api/api";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { getEvents } from "@/services/events.service";
import Button from "@/ui/Button";
import ContentWidget from "@/ui/ContentWidget";
import SectionLayout from "@/ui/SectionLayout";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Event {
  id: number;
  name: string;
  venue: string;
  date: string;
}

export default function HomePage() {
  const user = useAuthStore((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);
  const router = useRouter();

  const fetchEvents = async () => {
    setLoading(true);

    try {
      const data = await getEvents();
      setEvents(data.events);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const leftSection = (
    <div className=" justify-center items-center content-center">
      <h1 className="text-4xl font-bold mb-4 heading-secondary">
        Plan your events now {user ? `, ${user.name}` : "Guest"}!
      </h1>
      <p className="paragraph-primary">
        Take control of your events with our Self Event Planner — an all-in-one
        platform designed to help individuals and organizations create,
        organize, and manage events effortlessly. From planning upcoming
        activities to tracking scheduled events, our application streamlines the
        entire event management process. Create detailed event schedules,
        monitor important dates, manage attendees, and stay organized with an
        intuitive and user-friendly interface. Whether you're planning a small
        gathering, a corporate meeting, or a large-scale event, our platform
        helps ensure every event is well-organized and successfully executed.
      </p>
    </div>
  );
  const rightSection = (
    <div className="content-center items-center justify-center">
      <h2 className="heading-secondary items-center">Your Upcoming Events</h2>
      {loading && !events ? (
        <p>Loading events...</p>
      ) : events?.length > 0 ? (
        <ul className="space-y-4">
          {events.map((event: Event) => (
            <li key={event.id} className="bg-white p-4 rounded-lg shadow">
              <h3 className="text-xl font-bold">{event.name}</h3>
              <p className="text-gray-600">{event.venue}</p>
              <p className="text-gray-600">
                {new Date(event.date).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col h-full items-center justify-center">
          <p className="text-text-secondary">No upcoming events.</p>
          <Button
            className="btn-secondary w-50"
            onClick={() => {router.push("/events")}}
            disabled={loading}
          >
            Create Event
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-58px)] border border-red-500 flex items-center justify-center">
      <SectionLayout left={leftSection} right={rightSection}></SectionLayout>
    </div>
  );
}
