import React, { useState } from "react";
import { Setting } from "../types";
import { setSetting } from "../api";

export default function WebhookConfig({
  settings,
  onChange,
}: {
  settings: Setting[];
  onChange: () => void;
}) {
  const current = settings.find((s) => s.key === "webhook_url")?.value || "";
  const [value, setValue] = useState(current);

  const handleSave = async () => {
    await setSetting("webhook_url", value);
    onChange();
  };

  return (
    <div>
      <h2>Discord Webhook</h2>
      <input
        type="text"
        style={{ width: 400 }}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Discord webhook URL"
      />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}