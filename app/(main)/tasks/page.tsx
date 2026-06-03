"use client";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useLoadingStore } from "@/lib/stores/useLoadingStore";
import { getEvents, getEventsByUser } from "@/services/events.service";
import {
  addTask,
  deleteTask,
  getTaskByEvent,
  updateTask,
  updateTaskStatus,
} from "@/services/tasks.service";
import Button from "@/ui/Button";
import Card from "@/ui/Card";
import Form, { FormField } from "@/ui/Form";
import Modal from "@/ui/Modal";
import SectionLayout from "@/ui/SectionLayout";
import { format } from "date-fns";
import {
  ArrowLeft,
  CircleCheck,
  PlusIcon,
  SquarePen,
  Trash,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Event {
  event_id: number;
  name: string;
  venue: string;
  date_schedule: string;
  user_id: number;
}

interface Task {
  task_id: number;
  name: string;
  description: string;
  event_id: number;
  isDone: boolean;
}

const fields: FormField[] = [
  {
    name: "name",
    label: "Task Name",
    type: "text",
    placeholder: "Enter task name",
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    placeholder: "Enter task description",
  },
];

export default function TasksPage() {
  const initialValues = {
    task_id: 0,
    event_id: 0,
    name: "",
    description: "",
    isDone: false,
  };
  const [values, setValues] = useState(initialValues);
  const user = useAuthStore((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");
  const router = useRouter();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const { startLoading, stopLoading } = useLoadingStore();
  const [taskLists, setTaskLists] = useState([]);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdateTaskStatus, setIsUpdateTaskStatus] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    startLoading("Fetching events...");
    try {
      const data = await getEventsByUser(user?.id as Number);
      console.log("🚀 ~ fetchEvents ~ data:", data);
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const fetchEventsTasks = async (event: Event) => {
    setLoading(true);
    setSelectedEvent(event);
    startLoading("Fetching tasks...");
    try {
      const data = await getTaskByEvent(event?.event_id as number);
      console.log("🚀 ~ fetchEventsTasks ~ data:", data);
      setTaskLists(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  useEffect(() => {
    if (!user) return;
    fetchEvents();
  }, [user]);

  const leftSection = (
    <div className="justify-center items-center content-center">
      <h1 className="text-4xl font-bold mb-4 heading-secondary">Your events</h1>
      {loading && !events ? (
        <p>Loading events...</p>
      ) : events?.length > 0 ? (
        <div className="div-panel">
          <div className="grid gap-3 md:grid-cols-3">
            {events.map((event: Event) => (
              <Card
                key={event.event_id}
                title={event.name}
                subtitle={event.venue}
                onClick={async () => await fetchEventsTasks(event)}
                floating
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
            onClick={() => {
              router.push("/events");
            }}
            disabled={loading}
            icon={<ArrowLeft />}
          >
            Create and event
          </Button>
        </div>
      )}
    </div>
  );

  const handleDeleteEvent = async () => {
    startLoading("Deleting task...");
    console.log(values);
    try {
      setLoading(true);
      const data = await deleteTask(values.task_id);
      console.log(data);
      fetchEvents();
      fetchEventsTasks(selectedEvent as Event);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
      setIsDeleting(false);
      stopLoading();
    }
  };

  const handleUpdateTaskStatus = async () => {
    startLoading("Updating task status...");
    console.log(values);
    try {
      setLoading(true);
      const data = await updateTaskStatus(values.task_id, !values.isDone);
      console.log(data);
      fetchEvents();
      fetchEventsTasks(selectedEvent as Event)
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
      setIsUpdateTaskStatus(false);
      stopLoading();
    }
  };

  const deleteModalSection = (
    <div className="div-panel">
      <p className="paragraph-primary">{`Are you sure you want to delete task ${values.name}?`}</p>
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

  const updateTaskStatusSection = (
    <div className="div-panel">
      <p className="paragraph-primary">
        {!values.isDone ? "Finish task " : "Unfinish task "}
        {values.name}?
      </p>
      <div className="div-footer">
        <Button
          className="btn-primary"
          onClick={handleUpdateTaskStatus}
          disabled={loading}
        >
          YES
        </Button>
        <Button
          className="btn-danger"
          disabled={loading}
          onClick={(e) => {
            e.stopPropagation();
            setIsUpdateTaskStatus(false);
          }}
        >
          NO
        </Button>
      </div>
    </div>
  );

  const cardButtons = (task: Task) => (
    <div>
      <Button
        className="btn-icon-primary"
        onClick={(e) => {
          e.stopPropagation();
          setValues({
            task_id: task.task_id,
            event_id: task.event_id,
            name: task.name,
            description: task.description,
            isDone: task.isDone,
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
            task_id: task.task_id,
            event_id: task.event_id,
            name: task.name,
            description: task.description,
            isDone: task.isDone,
          });
          setIsDeleting(true);
        }}
        disabled={loading}
        icon={<Trash size={12} />}
      />

      <Button
        className={task.isDone ? "btn-icon-primary" : "btn-icon-danger"}
        onClick={(e) => {
          e.stopPropagation();
          setValues({
            task_id: task.task_id,
            event_id: task.event_id,
            name: task.name,
            description: task.description,
            isDone: task.isDone,
          });
          setIsUpdateTaskStatus(true);
        }}
        disabled={loading}
        icon={<CircleCheck size={12} />}
      />
    </div>
  );
  const handleAddEvent = () => {
    clearValues();
    setIsOpenModal(true);
    setIsEditing(false);
  };
  const rightSection = (
    <div className="content-center items-center justify-center">
      {loading && !taskLists ? (
        <p>Loading events...</p>
      ) : taskLists?.length > 0 ? (
        <div className="div-panel">
          <h2 className="heading-secondary items-center">{`Task list for ${selectedEvent?.name}`}</h2>
          <Button
            className="btn-secondary"
            onClick={handleAddEvent}
            disabled={loading}
            icon={<PlusIcon />}
          >
            Add Task
          </Button>
          {taskLists.map((task: Task) => (
            <Card
              key={task.task_id}
              title={task.name}
              subtitle={task.description}
              //   onClick={async () => await fetchEventsTasks(event)}
              floating
              icon={cardButtons(task)}
            ></Card>
          ))}
        </div>
      ) : selectedEvent ? (
        <div className="flex flex-col h-full items-center justify-center">
          <p className="text-text-secondary">No tasks added.</p>
          <Button
            className="btn-secondary w-50"
            onClick={() => setIsOpenModal(true)}
            disabled={loading}
            icon={<PlusIcon />}
          >
            Add Task
          </Button>
        </div>
      ) : (
        <div>
          <p className="paragraph-primary">Select an event to populate the tasks</p>
        </div>
      )}
    </div>
  );
  const handleEditEvent = () => {
    setIsOpenModal(true);
    setIsEditing(true);
  };

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
      event_id: selectedEvent?.event_id as number,
    }));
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
      const taskData = isEditing
        ? await updateTask(values as Task)
        : await addTask(values as Task);
      console.log("Event created:", taskData);
      fetchEvents();
      setIsOpenModal(false);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
      stopLoading();
      clearValues();
      fetchEventsTasks(selectedEvent as Event);
    }
  };

  const addTasksSection = (
    <div className="div-panel">
      <div className="max-w-md mx-auto">
        <Form
          fields={fields}
          values={values}
          onChange={handleChange}
          onSubmit={handleSubmitEvent}
          submitText="Login"
          footer={
            <Button className="btn-primary w-full" disabled={loading}>
              {isEditing ? "Update Task" : "Save Task"}
            </Button>
          }
        />
      </div>
    </div>
  );
  return (
    <div>
      <SectionLayout left={leftSection} right={rightSection}></SectionLayout>
      <Modal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        title={isEditing ? "Update Task" : "Add Task"}
      >
        {addTasksSection}
      </Modal>
      <Modal
        isOpen={isDeleting}
        onClose={() => setIsDeleting(false)}
        title="Delete event"
      >
        {deleteModalSection}
      </Modal>
      <Modal
        isOpen={isUpdateTaskStatus}
        onClose={() => setIsUpdateTaskStatus(false)}
        title="Update task status"
      >
        {updateTaskStatusSection}
      </Modal>
    </div>
  );
}
