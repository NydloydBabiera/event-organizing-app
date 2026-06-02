"use client";
import { api } from "@/lib/api/api";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { getEvents } from "@/services/events.service";
import Button from "@/ui/Button";
import Card from "@/ui/Card";
import ContentWidget from "@/ui/ContentWidget";
import SectionLayout from "@/ui/SectionLayout";
import { format, isThisWeek } from "date-fns";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Event {
  event_id: number;
  name: string;
  venue: string;
  date: string;
  date_schedule: string;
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
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const thisWeekEvents = events
    .filter((event: Event) => isThisWeek(new Date(event.date_schedule)))
    .slice(0, 3);

  const isEmpty = thisWeekEvents.length === 0;
  console.log("🚀 ~ HomePage ~ isEmpty:", isEmpty);

  const leftSection = (
    <div>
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
    <div className="div-panel">
      {loading && !events ? (
        <p>Loading events...</p>
      ) : !isEmpty ? (
        <div className="">
          <h2 className="heading-secondary items-center">
            Your Upcoming Events This Week
          </h2>
          {events
            .filter((event: Event) => isThisWeek(new Date(event.date_schedule)))
            .slice(0, 3)
            .map((event: Event) => (
              <Card
                key={event.event_id}
                title={event.name}
                subtitle={event.venue}
                floating
              >
                {format(
                  new Date(event.date_schedule),
                  "MMMM d, yyyy 'at' h:mm a",
                )}
              </Card>
            ))}
        </div>
      ) : (
        <div className="flex flex-col h-full items-center justify-center">
          <p className="text-text-secondary">No upcoming events.</p>
          <Button
            className="btn-secondary w-50"
            onClick={() => {
              router.push("/events");
            }}
            disabled={loading}
          >
            Create Event
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-58px)]  flex items-center justify-center">
      <SectionLayout left={leftSection} right={rightSection} />
    </div>
  );
}
