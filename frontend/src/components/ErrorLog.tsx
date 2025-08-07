import React from "react";
import { ErrorLog } from "../types";

export default function ErrorLogComponent({
  errors,
  onClear,
}: {
  errors: ErrorLog[];
  onClear: () => void;
}) {
  return (
    <div>
      <button onClick={onClear}>Clear errors</button>
      <table border={1} cellPadding={4} style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Time</th>
            <th>Message</th>
            <th>Context</th>
          </tr>
        </thead>
        <tbody>
          {errors.map(e => (
            <tr key={e.id}>
              <td>{e.created_at.replace("T", " ").slice(0, 16)}</td>
              <td style={{ color: "#900" }}>{e.message}</td>
              <td>{e.context}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!errors.length && <div>No errors found.</div>}
    </div>
  );
}