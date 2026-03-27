import { languageLabels } from "../i18n/translations";

export default function SubmittedPanel({ t, submittedData, categoryLabels, urgencyLabels }) {
  if (!submittedData) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-6">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        {t("submittedPanelTitle")}
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
        {t("submittedPanelDesc")}
      </p>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {t("submittedDetails")}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {t("recordedForReview")}
            </p>
          </div>
          <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
            {categoryLabels[submittedData.category]}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("name")}
            </p>
            <p className="mt-1 font-medium text-slate-900 dark:text-white">
              {submittedData.fullName}
            </p>
          </div>

          <div className="rounded-xl bg-white p-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("contactLabel")}
            </p>
            <p className="mt-1 break-words">
              <span className="font-medium text-slate-900 dark:text-white">
                {t("phoneLabel")}:
              </span>{" "}
              {submittedData.phone}
            </p>
            <p className="mt-1 break-words">
              <span className="font-medium text-slate-900 dark:text-white">
                {t("emailLabel")}:
              </span>{" "}
              {submittedData.email || t("notProvided")}
            </p>
          </div>

          <div className="rounded-xl bg-white p-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("preference")}
            </p>
            <p className="mt-1">
              <span className="font-medium text-slate-900 dark:text-white">
                {t("languageLabel")}:
              </span>{" "}
              {languageLabels[submittedData.language] || "English"}
            </p>
            <p className="mt-1">
              <span className="font-medium text-slate-900 dark:text-white">
                {t("urgency")}:
              </span>{" "}
              {urgencyLabels[submittedData.urgency]}
            </p>
          </div>

          <div className="rounded-xl bg-white p-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("extraDetails")}
            </p>

            {submittedData.category === "patient-support" ? (
              <>
                <p className="mt-1">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {t("ageLabel")}:
                  </span>{" "}
                  {submittedData.age || t("notShared")}
                </p>
                <p className="mt-1">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {t("locationLabel")}:
                  </span>{" "}
                  {submittedData.location || t("notShared")}
                </p>
              </>
            ) : null}

            {submittedData.category === "volunteer" ? (
              <>
                <p className="mt-1">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {t("availabilityLabel")}:
                  </span>{" "}
                  {submittedData.availability || t("notShared")}
                </p>
                <p className="mt-1">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {t("skillsLabel")}:
                  </span>{" "}
                  {submittedData.skills || t("notShared")}
                </p>
              </>
            ) : null}

            {submittedData.category === "contact" ? (
              <p className="mt-1">
                <span className="font-medium text-slate-900 dark:text-white">
                  {t("subjectLabel")}:
                </span>{" "}
                {submittedData.subject || t("notShared")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-white p-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("message")}
          </p>
          <div className="carebot-scroll mt-1 max-h-28 overflow-auto pr-1">
            <p className="whitespace-pre-wrap break-words">{submittedData.message}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

