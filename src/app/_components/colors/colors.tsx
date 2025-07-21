"use client";

import React, { useEffect, useState } from "react";
import { getLuminance  } from "color2k";

// Helper: Get a readable text color for given background
const getTextColor = (backgroundColor: string): string =>
    getLuminance(backgroundColor) < 0.5 ? "#dddddd" : "#333333";

// Component: One color display box
const ColorBox: React.FC<{ name: string; color: string }> = ({
  name,
  color,
}) => (
  <div
    className="w-96 h-60 flex flex-col items-center justify-center text-center uppercase m-2 rounded-xl shadow"
    style={{
      backgroundColor: color,
      color: getTextColor(color),
    }}
  >
    <span className="font-semibold text-lg">{name}</span>
    <span className="text-sm">{color}</span>
  </div>
);

// Utility: Read all CSS variables from :root with prefix
const getRootCssVariables = (prefix = "--clb-c-"): Record<string, string> => {
  const rootStyles = getComputedStyle(document.documentElement);
  const variables: Record<string, string> = {};

  Array.from(document.styleSheets).forEach((styleSheet) => {
    try {
      const rules = styleSheet.cssRules;
      Array.from(rules).forEach((rule) => {
        if (
          rule instanceof CSSStyleRule &&
          rule.selectorText === ":root"
        ) {
          Array.from(rule.style).forEach((property) => {
            if (property.startsWith(prefix)) {
              const value = rootStyles
                .getPropertyValue(property)
                .trim();
              variables[property.replace(prefix, "")] = value;
            }
          });
        }
      });
    } catch (error) {
      // Cross-origin protection
      console.warn("Could not access stylesheet rules:", error);
    }
  });

  return variables;
};

// Main Component
export const Colors: React.FC = () => {
  const [clbColors, setClbColors] = useState<Record<string, string>>({});

  useEffect(() => {
    const colors = getRootCssVariables("--clb-c-");
    setClbColors(colors);
  }, []);

  return (
    <div className="flex flex-wrap justify-center p-4" dir="ltr">
      {Object.entries(clbColors).map(([name, color]) => (
        <ColorBox key={name} name={name} color={color} />
      ))}
    </div>
  );
};
