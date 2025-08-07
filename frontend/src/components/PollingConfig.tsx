import React, { useState } from "react";
import { Setting } from "../types";
import { setSetting } from "../api";

export default function PollingConfig({
  settings,
  onChange,
}: {
  settings: Setting[];
  onChange: () => void;
}) {
  const current = settings.find((s) => s.key === "poll_interval")?.value || "60";
  const [value, setValue] = useState(current);

  const handleSave = async () => {
    await setSetting("poll_interval", value);
    onChange();
  };

  return (
    <div>
      <h2>Polling Interval (minutes)</h2>
      <input
        type="number"
        min={1}
        max={1440}
        value={value}
        onChange={(e) => setValue(e.target.value.replace(/[^0-9]/g, ""))}
        style={{ width: 80 }}
      />
      <button onClick={handleSave}>Save</button>
      <div>
        <small>How often to check for new items. Default: 60 min.</small>
      </div>
    </div>
  );
}