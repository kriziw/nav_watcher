import React, { useState } from "react";
import { Setting } from "../types";
import { setSetting } from "../api";

export default function PruneConfig({
  settings,
  onChange,
}: {
  settings: Setting[];
  onChange: () => void;
}) {
  const enabled = settings.find((s) => s.key === "prune_enabled")?.value === "true";
  const limit = settings.find((s) => s.key === "prune_limit")?.value || "1000";
  const [checked, setChecked] = useState(enabled);
  const [value, setValue] = useState(limit);

  const handleSave = async () => {
    await setSetting("prune_enabled", checked ? "true" : "false");
    await setSetting("prune_limit", value);
    onChange();
  };

  return (
    <div>
      <h2>Auto-Prune History</h2>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        Enable auto-prune
      </label>
      {checked && (
        <>
          <input
            type="number"
            min={10}
            max={10000}
            value={value}
            onChange={(e) => setValue(e.target.value.replace(/[^0-9]/g, ""))}
            style={{ width: 80, marginLeft: 8 }}
          />
          <span>Max entries to keep</span>
        </>
      )}
      <button onClick={handleSave} style={{ marginLeft: 10 }}>
        Save
      </button>
    </div>
  );
}