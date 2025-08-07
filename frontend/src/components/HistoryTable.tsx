import React, { useState } from "react";
import { AuctionItem } from "../types";

export default function HistoryTable({ items }: { items: AuctionItem[] }) {
  const [filter, setFilter] = useState("");
  const [section, setSection] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = items.filter((item) => {
    let ok = true;
    if (filter) ok = item.title.toLowerCase().includes(filter.toLowerCase());
    if (ok && section) ok = item.section === section;
    if (ok && dateFrom) ok = item.found_at >= dateFrom;
    if (ok && dateTo) ok = item.found_at <= dateTo;
    return ok;
  });

  return (
    <div>
      <div>
        <input
          placeholder="Keyword"
          value={filter}
          onChange={e => setFilter(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <select value={section} onChange={e => setSection(e.target.value)} style={{ marginRight: 8 }}>
          <option value="">Section...</option>
          <option value="Live">Live</option>
          <option value="Upcoming">Upcoming</option>
        </select>
        <input
          type="date"
          value={dateFrom}
          onChange={e => setDateFrom(e.target.value)}
        />
        <span> – </span>
        <input
          type="date"
          value={dateTo}
          onChange={e => setDateTo(e.target.value)}
        />
      </div>
      <table border={1} cellPadding={4} style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Value</th>
            <th>Min Bid</th>
            <th>Description</th>
            <th>Section</th>
            <th>Keywords</th>
            <th>Found At</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(item => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.value}</td>
              <td>{item.min_bid}</td>
              <td>{item.description}</td>
              <td>{item.section}</td>
              <td>{item.keywords}</td>
              <td>{item.found_at.replace("T", " ").slice(0, 16)}</td>
              <td>
                <a href={item.link} target="_blank" rel="noreferrer">🔗</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!filtered.length && <div>No items found.</div>}
    </div>
  );
}