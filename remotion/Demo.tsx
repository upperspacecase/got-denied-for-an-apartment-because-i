"use client";

import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const ACCENT = "#1E5BFF";
const INK = "#0B0D12";
const PAPER = "#FFFFFF";
const SUBTLE = "#E5E7EB";
const MUTED = "#6B7280";

const TYPED_FIRST = "Jordan";
const TYPED_LAST = "Rivera";
const TYPED_EMAIL = "jordan@studio.co";

function useTyped(text: string, start: number, end: number) {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const count = Math.floor(progress * text.length);
  return text.slice(0, count);
}

export const DemoComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Timeline (in frames @ 30fps, total 180 = 6s loop)
  // 0-30:   fade in form
  // 30-55:  type first name
  // 55-85:  type last name
  // 85-115: type email
  // 115-135: click button
  // 135-180: PDF generates + slides up

  const firstName = useTyped(TYPED_FIRST, 30, 55);
  const lastName = useTyped(TYPED_LAST, 55, 85);
  const email = useTyped(TYPED_EMAIL, 85, 115);

  const formOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const buttonPress = spring({
    frame: frame - 118,
    fps,
    config: { damping: 10, stiffness: 200 },
    durationInFrames: 10,
  });
  const buttonScale = frame >= 118 && frame < 128 ? 1 - buttonPress * 0.05 : 1;

  // PDF starts forming around frame 125
  const pdfProgress = interpolate(frame, [125, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pdfTranslate = interpolate(pdfProgress, [0, 1], [40, 0]);
  const pdfOpacity = pdfProgress;

  // progress bar fill during generation
  const progressFill = interpolate(frame, [118, 160], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showCaret = Math.floor(frame / 8) % 2 === 0;

  // focused field indicator
  const focusedField =
    frame < 55 ? "first" : frame < 85 ? "last" : frame < 118 ? "email" : "none";

  return (
    <AbsoluteFill
      style={{
        background: "#F6F7F9",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: 48,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            background: PAPER,
            border: `1px solid ${SUBTLE}`,
            borderRadius: 18,
            boxShadow: "0 30px 80px rgba(11, 13, 18, 0.08)",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* window bar */}
          <div
            style={{
              height: 44,
              borderBottom: `1px solid ${SUBTLE}`,
              display: "flex",
              alignItems: "center",
              paddingLeft: 18,
              gap: 8,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                background: "#FF5F57",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                background: "#FEBC2E",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                background: "#28C840",
              }}
            />
            <div
              style={{
                marginLeft: 24,
                background: "#F3F4F6",
                borderRadius: 6,
                padding: "4px 14px",
                fontSize: 13,
                color: MUTED,
              }}
            >
              gotdenied.app / create
            </div>
          </div>

          {/* split: form | pdf */}
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 0,
            }}
          >
            {/* FORM */}
            <div
              style={{
                padding: "56px 56px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
                opacity: formOpacity,
                borderRight: `1px solid ${SUBTLE}`,
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: INK,
                  letterSpacing: "-0.02em",
                }}
              >
                Create proof of income
              </div>
              <div style={{ fontSize: 15, color: MUTED, marginTop: -12 }}>
                We pull 24 months of deposits, 1099s, and returns into one PDF.
              </div>

              <Field
                label="First name"
                value={firstName}
                focused={focusedField === "first"}
                showCaret={showCaret && focusedField === "first"}
              />
              <Field
                label="Last name"
                value={lastName}
                focused={focusedField === "last"}
                showCaret={showCaret && focusedField === "last"}
              />
              <Field
                label="Email"
                value={email}
                focused={focusedField === "email"}
                showCaret={showCaret && focusedField === "email"}
              />

              {/* progress bar (only visible during generation) */}
              {frame >= 118 && frame < 165 && (
                <div style={{ marginTop: 8 }}>
                  <div
                    style={{
                      fontSize: 12,
                      color: MUTED,
                      marginBottom: 8,
                      letterSpacing: 0.2,
                    }}
                  >
                    Generating report · {Math.round(progressFill)}%
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: "#EEF0F3",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${progressFill}%`,
                        background: ACCENT,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* button */}
              <button
                style={{
                  marginTop: 8,
                  background: ACCENT,
                  color: "white",
                  border: "none",
                  padding: "16px 22px",
                  borderRadius: 12,
                  fontSize: 16,
                  fontWeight: 600,
                  transform: `scale(${buttonScale})`,
                  boxShadow:
                    frame >= 118 && frame < 128
                      ? "0 4px 10px rgba(30, 91, 255, 0.18)"
                      : "0 8px 24px rgba(30, 91, 255, 0.28)",
                }}
              >
                {frame >= 165 ? "Download Income Report" : "Create Proof of Income"}
              </button>
            </div>

            {/* PDF PREVIEW */}
            <div
              style={{
                padding: "56px 56px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#FAFBFC",
              }}
            >
              <div
                style={{
                  width: "86%",
                  aspectRatio: "8.5 / 11",
                  background: PAPER,
                  border: `1px solid ${SUBTLE}`,
                  borderRadius: 6,
                  boxShadow: "0 20px 50px rgba(11,13,18,0.10)",
                  opacity: pdfOpacity,
                  transform: `translateY(${pdfTranslate}px)`,
                  padding: "28px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {/* report header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <div>
                    <div
                      style={{ fontSize: 14, fontWeight: 700, color: INK }}
                    >
                      Verified Income Report
                    </div>
                    <div style={{ fontSize: 9, color: MUTED }}>
                      {TYPED_FIRST} {TYPED_LAST} · Prepared Apr 2026
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      color: MUTED,
                      border: `1px solid ${SUBTLE}`,
                      padding: "3px 7px",
                      borderRadius: 4,
                    }}
                  >
                    REPORT #4921
                  </div>
                </div>

                <div
                  style={{
                    height: 1,
                    background: SUBTLE,
                    margin: "6px 0",
                  }}
                />

                {/* income summary block */}
                <div>
                  <div
                    style={{
                      fontSize: 9,
                      textTransform: "uppercase",
                      color: MUTED,
                      letterSpacing: 0.6,
                      marginBottom: 6,
                    }}
                  >
                    24-Month Income Summary
                  </div>
                  <SummaryRow label="Gross Deposits" value="$284,140" />
                  <SummaryRow label="1099 Reported" value="$268,500" />
                  <SummaryRow label="Average Monthly" value="$11,839" />
                  <SummaryRow label="Rent-to-Income (at $3,800)" value="32.1%" emphasize />
                </div>

                {/* bar chart */}
                <div style={{ marginTop: 6 }}>
                  <div
                    style={{
                      fontSize: 9,
                      textTransform: "uppercase",
                      color: MUTED,
                      letterSpacing: 0.6,
                      marginBottom: 6,
                    }}
                  >
                    Monthly Deposits (Last 12 mo)
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      gap: 4,
                      height: 60,
                    }}
                  >
                    {[10, 13, 9, 14, 11, 16, 12, 15, 13, 18, 14, 17].map(
                      (h, i) => {
                        const reveal = interpolate(
                          frame,
                          [145 + i * 1.5, 155 + i * 1.5],
                          [0, 1],
                          {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          }
                        );
                        return (
                          <div
                            key={i}
                            style={{
                              flex: 1,
                              height: `${h * 3 * reveal}px`,
                              background: ACCENT,
                              opacity: 0.85,
                              borderRadius: 2,
                            }}
                          />
                        );
                      }
                    )}
                  </div>
                </div>

                {/* source docs */}
                <div style={{ marginTop: 6 }}>
                  <div
                    style={{
                      fontSize: 9,
                      textTransform: "uppercase",
                      color: MUTED,
                      letterSpacing: 0.6,
                      marginBottom: 6,
                    }}
                  >
                    Source Documents Attached
                  </div>
                  <DocRow label="Chase Business — 24mo statements" />
                  <DocRow label="1099-NEC (2024, 2025)" />
                  <DocRow label="Form 1040 + Schedule C" />
                </div>

                <div style={{ flex: 1 }} />
                <div
                  style={{
                    fontSize: 8,
                    color: MUTED,
                    textAlign: "center",
                    borderTop: `1px solid ${SUBTLE}`,
                    paddingTop: 8,
                  }}
                >
                  Verified by gotdenied.app · Landlord-ready format
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Field: React.FC<{
  label: string;
  value: string;
  focused: boolean;
  showCaret: boolean;
}> = ({ label, value, focused, showCaret }) => {
  return (
    <div>
      <div
        style={{
          fontSize: 12,
          color: "#6B7280",
          marginBottom: 6,
          letterSpacing: 0.2,
        }}
      >
        {label}
      </div>
      <div
        style={{
          height: 44,
          border: `1px solid ${focused ? ACCENT : SUBTLE}`,
          borderRadius: 10,
          padding: "0 14px",
          display: "flex",
          alignItems: "center",
          fontSize: 15,
          color: INK,
          background: "#FFFFFF",
          boxShadow: focused ? "0 0 0 4px rgba(30, 91, 255, 0.12)" : "none",
          transition: "all 120ms",
        }}
      >
        {value}
        {showCaret && (
          <span
            style={{
              display: "inline-block",
              width: 2,
              height: 18,
              background: INK,
              marginLeft: 2,
            }}
          />
        )}
      </div>
    </div>
  );
};

const SummaryRow: React.FC<{
  label: string;
  value: string;
  emphasize?: boolean;
}> = ({ label, value, emphasize }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      fontSize: 11,
      padding: "4px 0",
      borderBottom: "1px dashed #EEF0F3",
      color: INK,
    }}
  >
    <span style={{ color: MUTED }}>{label}</span>
    <span
      style={{
        fontWeight: emphasize ? 700 : 600,
        color: emphasize ? ACCENT : INK,
      }}
    >
      {value}
    </span>
  </div>
);

const DocRow: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontSize: 10,
      color: INK,
      padding: "3px 0",
    }}
  >
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
        stroke={ACCENT}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14 2v6h6" stroke={ACCENT} strokeWidth="2" />
    </svg>
    {label}
  </div>
);
