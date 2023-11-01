"use client";
import React, { FC, SVGAttributes } from "react";
import { SvgIcon } from "./icon.types";



// eslint-disable-next-line react/display-name
export const BaseIcon: FC<SVGAttributes<SVGElement>> = ({
  color = "currentColor",
  width= 24,
  height = 24,
  children,
  updateViewBox,
  strokeWidth = '1.5',
  ...rest
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={updateViewBox ? `0 0 ${width} ${height}` : '0 0 24 24'}
      fill="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
      stroke={`${color}`}
    >
      {children}
    </svg>
  );

};

export default BaseIcon;
