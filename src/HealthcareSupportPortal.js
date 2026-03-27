import { useEffect, useMemo, useState } from "react";

import CareBot from "./components/CareBot";
import HeaderSection from "./components/HeaderSection";
import SubmittedPanel from "./components/SubmittedPanel";
import SupportForm from "./components/SupportForm";
import { createT } from "./i18n/translations";

const defaultFormData = {
  category: "patient-support",
  fullName: "",
  language: "en",
  phone: "",
  email: "",
  urgency: "low",
  age: "",
  location: "",
  availability: "",
  skills: "",
  subject: "",
  message: "",
};

export default function HealthcareSupportPortal() {
  const [theme, setTheme] = useState("dark");
  const [formData, setFormData] = useState(defaultFormData);
  const [submittedData, setSubmittedData] = useState(null);

  const t = useMemo(() => createT(formData.language), [formData.language]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  const categoryLabels = useMemo(
    () => ({
      "patient-support": t("patientSupport"),
      volunteer: t("volunteer"),
      contact: t("contact"),
    }),
    [t]
  );

  const urgencyLabels = useMemo(
    () => ({
      low: t("low"),
      medium: t("medium"),
      high: t("high"),
    }),
    [t]
  );

  const faqs = useMemo(
    () => [
      {
        q: "What are the OPD timings?",
        a: "OPD timings can vary by department and day. Please contact the desk using the “Contact” form with your department name for the exact schedule.",
        followups: [
          {
            q: "Do timings differ on weekends/holidays?",
            a: "Often yes. Share the date and department in the Contact form so we can confirm the correct hours.",
          },
          {
            q: "Is OPD open for walk-ins?",
            a: "Many departments allow walk-ins, but some prefer appointments. Use the appointment FAQ or contact the desk to confirm.",
          },
        ],
      },
      {
        q: "How do I book an appointment?",
        a: "Use the “Contact” form to request an appointment. Include department/doctor (if known), preferred date/time, and your phone number.",
        followups: [
          {
            q: "What details should I provide?",
            a: "Patient name, age (optional), reason for visit, preferred slot, and any previous registration/ID (if you have one).",
          },
          {
            q: "Can I reschedule or cancel?",
            a: "Yes. Send an updated message via the Contact form with your original details and the new preferred slot.",
          },
        ],
      },
      {
        q: "What should I do in an emergency?",
        a: "For emergencies, do not wait for online support—call local emergency services or go to the nearest emergency department immediately.",
        followups: [
          {
            q: "What counts as an emergency?",
            a: "Severe chest pain, trouble breathing, heavy bleeding, seizures, sudden weakness, loss of consciousness, or severe allergic reactions—seek immediate care.",
          },
          {
            q: "Should I still submit the form?",
            a: "You can submit after you’re safe, but urgent medical issues must be handled by emergency services first.",
          },
        ],
      },
      {
        q: "What documents should I carry?",
        a: "Carry a government ID, any previous prescriptions, test reports, discharge summaries, and current medication list (if available).",
        followups: [
          {
            q: "Do I need originals or copies?",
            a: "Bring originals if possible, plus copies/photos for quick reference.",
          },
          {
            q: "What if I don’t have old records?",
            a: "That’s okay—share whatever you know (symptoms, duration, current meds). The clinician can proceed.",
          },
        ],
      },
      {
        q: "Can I get test reports online?",
        a: "It depends on the lab/hospital policy. Use the “Contact” form and mention your test date and phone number to check online availability and delivery options.",
        followups: [
          {
            q: "How long do reports usually take?",
            a: "Timelines vary by test type. Share the test name/date in the Contact form for an accurate estimate.",
          },
          {
            q: "Can someone else collect my report?",
            a: "Often yes with authorization and ID. Confirm requirements through the Contact form.",
          },
        ],
      },
      {
        q: "How do I request patient support?",
        a: "Choose “Patient Support”, add the patient details + concern, then submit. We’ll review and reach out on the phone number you provide.",
        followups: [
          {
            q: "What details should I include?",
            a: "Symptoms/issue, since when, any medications/allergies, preferred contact time, and your location (if relevant).",
          },
          {
            q: "Is this an emergency service?",
            a: "No. If it’s an emergency, contact local emergency services or visit the nearest hospital immediately.",
          },
        ],
      },
      {
        q: "How do I register as a volunteer?",
        a: "Select “Volunteer”, share your contact info, availability, and skills, then submit. We’ll contact you with next steps.",
        followups: [
          {
            q: "What kind of skills are useful?",
            a: "First aid, event support, patient guidance, language help, logistics, or general coordination—share anything you’re comfortable with.",
          },
          {
            q: "Can I volunteer on weekends only?",
            a: "Yes—add your preferred days/times in the Availability field.",
          },
        ],
      },
      {
        q: "Is email required?",
        a: "No. Email is optional. Phone is required so we can reach you quickly.",
        followups: [
          {
            q: "Will my information be shared publicly?",
            a: "No—this is for support coordination only and is shown locally in the Submitted panel for your current session.",
          },
        ],
      },
      {
        q: "How do I contact the desk for general queries?",
        a: "Choose “Contact”, add a subject (optional) and message, then submit. We’ll respond using your phone (and email if provided).",
        followups: [
          {
            q: "What should I write in the message?",
            a: "Include your question, any reference info (appointment date, department), and what outcome you need.",
          },
        ],
      },
    ],
    []
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formData);
    setFormData((prev) => ({ ...defaultFormData, language: prev.language }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <HeaderSection t={t} theme={theme} setTheme={setTheme} />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <SupportForm
            t={t}
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
          />
          <SubmittedPanel
            t={t}
            submittedData={submittedData}
            categoryLabels={categoryLabels}
            urgencyLabels={urgencyLabels}
          />
        </div>
      </div>

      <CareBot t={t} faqs={faqs} />
    </div>
  );
}

