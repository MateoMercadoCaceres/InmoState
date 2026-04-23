import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface CheckBadgeProps {
  size?: number;
  color?: string;
  checkColor?: string;
}

const CheckBadge: React.FC<CheckBadgeProps> = ({
  size = 200,
  color = '#23A559',
  checkColor = '#FFFFFF',
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      {/* Badge verde con bordes scalloped */}
      <Path
        d="M 100.00,8.00 L 118.12,32.39 L 146.00,20.33 L 149.50,50.50 L 179.67,54.00 L 167.61,81.88 L 192.00,100.00 L 167.61,118.12 L 179.67,146.00 L 149.50,149.50 L 146.00,179.67 L 118.12,167.61 L 100.00,192.00 L 81.88,167.61 L 54.00,179.67 L 50.50,149.50 L 20.33,146.00 L 32.39,118.12 L 8.00,100.00 L 32.39,81.88 L 20.33,54.00 L 50.50,50.50 L 54.00,20.33 L 81.88,32.39 Z"
        fill={color}
      />

      {/* Check blanco */}
      <Path
        d="M 64 115 L 88 140 L 135 73"
        fill="transparent"
        stroke={checkColor}
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default CheckBadge;