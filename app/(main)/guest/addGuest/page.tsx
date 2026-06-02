"use client";
import { useEventStore } from "@/lib/stores/useAuthStore";
import { useLoadingStore } from "@/lib/stores/useLoadingStore";
import {
  addGuestToEvent,
  deleteGuest,
  getGuestsByEvent,
  GuestPayload,
  updateGuest,
} from "@/services/guest.service";
import Button from "@/ui/Button";
import DataTable from "@/ui/DataTable";
import Form, { FormField } from "@/ui/Form";
import Modal from "@/ui/Modal";
import { PlusIcon, SquarePen, Trash } from "lucide-react";
import { useEffect, useState } from "react";

const fields: FormField[] = [
  {
    name: "name",
    label: "Guest name",
    type: "text",
    placeholder: "Enter guest name",
  },
  {
    name: "type",
    label: "Guest Type",
    type: "select",
    options: [
      {
        label: "VIP",
        value: "VIP",
      },
      {
        label: "Family",
        value: "FAMILY",
      },
      {
        label: "FRIEND",
        value: "FRIEND",
      },
    ],
  },
];
interface Guest {
  guest_id: number;
  name: string;
  type: string;
}

export default function AddGuestPage() {
  const event = useEventStore((state) => state.event);
  const [loading, setLoading] = useState(false);
  const [guests, setGuests] = useState([]);
  const [values, setValues] = useState({
    guest_id: 0,
    name: "",
    type: "",
  });
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { startLoading, stopLoading } = useLoadingStore();

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
      event_id: event?.event_id,
    }));
  };

  const fetchGuests = async () => {
    startLoading("Fetching guests...");
    try {
      setLoading(true);
      if (!event?.event_id) return;
      const data = await getGuestsByEvent(event?.event_id);
      console.log("🚀 ~ fetchGuests ~ data:", data);
      setGuests(data.guests);
    } catch (error) {
      console.error("Error fetching guests:", error);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const handleSubmitEvent = async () => {
    startLoading(isEditing ? "Updating guest..." : "Saving guest...");
    try {
      setLoading(true);
      const data = isEditing
        ? await updateGuest(values)
        : await addGuestToEvent(values);
      console.log("Guest added:", data);
      fetchGuests();
    } catch (error) {
      console.error("Error adding guest:", error);
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const addGuestDetailsSection = (
    <div>
      <div className="max-w-md mx-auto">
        <Form
          fields={fields}
          values={values}
          onChange={handleChange}
          onSubmit={handleSubmitEvent}
          submitText="Login"
          footer={
            <Button className="btn-primary w-full" disabled={loading}>
              {isEditing ? "Update Guest" : "Save Guest"}
            </Button>
          }
        />
      </div>
    </div>
  );

  const handleAddGuest = async () => {
    // Implement add guest functionality here
    setIsOpenModal(true);
  };
  const handleEdit = (guest: GuestPayload) => {
    setIsOpenModal(true);
    setValues(guest);
    setIsEditing(true);
  };

  const handleDelete = (guest: GuestPayload) => {
    setIsDeleting(true);
    setValues(guest);
  };

  const handleDeleteEvent = async () => {
    console.log(values);
    startLoading("Deleting guest...");
    try {
      setLoading(true);
      const data = await deleteGuest(values.guest_id);
      console.log(data);
      fetchGuests();
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
      setIsDeleting(false);
      stopLoading();
    }
  };

  const deleteModalSection = (
    <div className="div-panel">
      <p className="paragraph-primary">{`Are you sure you want to delete ${values.name}?`}</p>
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

  const columns = [
    { key: "name", title: "Name" },
    { key: "type", title: "Type" },
    {
      key: "actions",
      title: "Actions",
      render: (row: any) => (
        <div className="table-cell-actions">
          <Button
            className="btn-icon-primary"
            icon={<SquarePen size={16} onClick={() => handleEdit(row)} />}
          />
          <Button
            className="btn-icon-danger"
            icon={<Trash size={16} onClick={() => handleDelete(row)} />}
          />
        </div>
      ),
    },
  ];
  useEffect(() => {
    fetchGuests();
  }, [event]);

  return (
    <div>
      <div className="div-panel">
        <h1 className="heading-secondary">Guest List for {event?.name}</h1>
        <Button
          className="btn-secondary"
          onClick={handleAddGuest}
          disabled={loading}
          icon={<PlusIcon />}
        >
          Add Guest
        </Button>
        <DataTable columns={columns} data={guests} />
      </div>
      <Modal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        title="Guest Details"
      >
        {addGuestDetailsSection}
      </Modal>
      <Modal
        isOpen={isDeleting}
        onClose={() => setIsDeleting(false)}
        title="Delete guest"
      >
        {deleteModalSection}
      </Modal>
    </div>
  );
}
