"use client";

import { useState } from "react";
import { DriveExportButton } from "@/components/timesheet/DriveExportButton";

const LINK_CLASSES =
  "h-12 rounded-md border-2 border-brand-red px-6 py-3 text-lg font-semibold text-brand-red hover:bg-brand-red hover:text-brand-white";

/**
 * The export buttons under a timesheet. The month-split checkbox applies to both the timesheet PDF
 * download and Export to Drive, so the two always produce the same files.
 */
export function TimesheetExportActions({
  timesheetId,
  spansTwoMonths,
}: {
  timesheetId: string;
  spansTwoMonths: boolean;
}) {
  const [checked, setChecked] = useState(false);
  const split = spansTwoMonths && checked;

  return (
    <div className="mt-6 flex flex-wrap gap-4">
      <div className="flex flex-col gap-2">
        <a href={`/api/timesheets/${timesheetId}/pdf/detailed${split ? "?split=true" : ""}`} className={LINK_CLASSES}>
          Download Timesheet PDF
        </a>
        {spansTwoMonths && (
          <label className="flex items-center gap-2 text-base text-brand-gray">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="h-5 w-5"
            />
            Split into two PDFs at the month (this week crosses a month boundary)
          </label>
        )}
      </div>
      <a href={`/api/timesheets/${timesheetId}/pdf/summary`} className={LINK_CLASSES}>
        Download Summary PDF
      </a>
      <a href={`/api/timesheets/${timesheetId}/excel`} className={LINK_CLASSES}>
        Download Excel
      </a>
      <DriveExportButton timesheetId={timesheetId} split={split} />
    </div>
  );
}
