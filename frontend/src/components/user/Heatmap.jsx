import React, { useEffect, useMemo, useState } from "react";

const PALETTE = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

const generateActivityData = (startDate, endDate) => {
  const days = [];
  const current = new Date(startDate);
  const end = new Date(endDate);

  current.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  while (current <= end) {
    const count = Math.floor(Math.random() * 25);
    days.push({
      date: current.toISOString().split("T")[0],
      count,
    });
    current.setDate(current.getDate() + 1);
  }

  return days;
};

const getColorForCount = (count, maxCount) => {
  if (!count || maxCount <= 0) return PALETTE[0];
  const level = Math.min(
    PALETTE.length - 1,
    Math.ceil((count / maxCount) * (PALETTE.length - 1)),
  );
  return PALETTE[level];
};

export const HeatMapProfile = ({ daysCount = 120 }) => {
  const [activityData, setActivityData] = useState([]);

  const { startDate, endDate } = useMemo(() => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - daysCount);
    return { startDate: start, endDate: end };
  }, [daysCount]);

  useEffect(() => {
    setActivityData(generateActivityData(startDate, endDate));
  }, [startDate, endDate]);

  const maxCount = useMemo(
    () => activityData.reduce((max, item) => Math.max(max, item.count), 0),
    [activityData],
  );

  const totalContributions = useMemo(
    () => activityData.reduce((sum, item) => sum + item.count, 0),
    [activityData],
  );

  return (
    <div className="card bg-dark border-secondary-subtle text-light">
      <div className="card-body p-3 p-md-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <h4 className="h6 fw-semibold mb-1">Recent Contributions</h4>
            <p className="small text-secondary mb-0">
              {totalContributions} contributions in the last {daysCount} days
            </p>
          </div>

          <div className="d-flex align-items-center gap-1 small text-secondary">
            <span className="me-1">Less</span>
            {PALETTE.map((hex) => (
              <span
                key={hex}
                className="rounded-1 border border-secondary-subtle d-inline-block"
                style={{ width: 12, height: 12, backgroundColor: hex }}
              />
            ))}
            <span className="ms-1">More</span>
          </div>
        </div>

        <div className="overflow-auto pb-1">
          <div
            className="d-flex flex-wrap gap-1"
            style={{ minWidth: "560px" }}
            role="img"
            aria-label="Contribution heatmap"
          >
            {activityData.map((day) => (
              <span
                key={day.date}
                title={`${day.date}: ${day.count} contributions`}
                className="rounded-1 border border-secondary-subtle d-inline-block"
                style={{
                  width: 14,
                  height: 14,
                  backgroundColor: getColorForCount(day.count, maxCount),
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMapProfile;
