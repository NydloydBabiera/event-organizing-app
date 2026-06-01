"use client";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import Button from "@/ui/Button";
import Form, { FormField } from "@/ui/Form";
import SectionLayout from "@/ui/SectionLayout";
import { useState } from "react";

export default function EventsPage() {
  const [values, setValues] = useState({
    name: "",
    venue: "",
    date: "",
    eventDateRange: {
      from: "",
      to: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const user = useAuthStore((state) => state.user);
  const [showGuests, setShowGuests] = useState(false);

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
      name: "dateRange",
      label: "Event Date",
      type: "date-range",
    },
  ];

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(values);
  };
  const handleShowGuests = () => {
    setShowGuests(true);
  }

//   const eventDetailsSection = (
//     <div className="div-panel">
//       <h1 className="heading-secondary">
//         Let's get started with planning your events!
//       </h1>
//       <div className="max-w-md mx-auto">
//         <Form
//           fields={fields}
//           values={values}
//           onChange={handleChange}
//           onSubmit={() => {}}
//           submitText="Login"
//           footer={
//             <Button
//               className="btn-primary w-full"
//               disabled={loading}
//             >
//               Add Guests
//             </Button>
//           }
//         />
//       </div>
//     </div>
//   );

//   const guestListSection = (
//     <div className="rounded-2xl border shadow-xl p-5 justify-center items-center content-center">
//       <h1 className="heading-secondary">
//         Guest Lists
//       </h1>
//       <div className="max-w-md mx-auto">
        
//       </div>
//     </div>
//   );

  return(
    <div className="div-panel">
      <h1 className="heading-secondary">
        Let's get started with planning your events!
      </h1>
      <div className="max-w-md mx-auto">
        <Form
          fields={fields}
          values={values}
          onChange={handleChange}
          onSubmit={() => {}}
          submitText="Login"
          footer={
            <Button
              className="btn-primary w-full"
              disabled={loading}
            >
              Create Event
            </Button>
          }
        />
      </div>
    </div>
  )
//    <SectionLayout left={eventDetailsSection} right={showGuests && (guestListSection)} />;
}
